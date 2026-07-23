/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import axios from 'axios';
import { Course, Roadmap, Category } from '../types';
import { INITIAL_COURSES, INITIAL_ROADMAPS, INITIAL_CATEGORIES } from '../data';
import { SCHOLARSHIPS } from '../scholarshipsData';

const STRAPI_URL = 
  (typeof process !== 'undefined' && (process.env.VITE_STRAPI_URL || process.env.VITE_STRAPI_API_URL)) ||
  ((import.meta as any).env?.VITE_STRAPI_URL || (import.meta as any).env?.VITE_STRAPI_API_URL) || 
  'http://localhost:1337';

const STRAPI_TOKEN = 
  (typeof process !== 'undefined' && process.env.VITE_STRAPI_API_TOKEN) ||
  (import.meta as any).env?.VITE_STRAPI_API_TOKEN || 
  '';

// Create a pre-configured Axios instance
export const strapiApi = axios.create({
  baseURL: `${STRAPI_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
    ...(STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {})
  }
});

// Image URL Helper - Prepends Strapi URL to relative media paths
export const getStrapiMedia = (url?: string): string => {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  return `${STRAPI_URL}${url}`;
};

// Flatten Strapi's verbose data structure
export const flattenStrapi = (data: any): any => {
  if (data === null || data === undefined) return null;
  if (Array.isArray(data)) return data.map(item => flattenStrapi(item));
  if (data.data !== undefined) return flattenStrapi(data.data);
  if (data.attributes !== undefined) {
    const flattenedAttributes = flattenStrapi(data.attributes);
    return { id: data.id, ...flattenedAttributes };
  }
  if (typeof data === 'object') {
    if (data.url && typeof data.url === 'string') {
      return getStrapiMedia(data.url);
    }
    const result: any = {};
    for (const key in data) {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        result[key] = flattenStrapi(data[key]);
      }
    }
    return result;
  }
  return data;
};

// Generic Fetch function
export const fetchFromStrapi = async (endpoint: string, fallback: any = null) => {
  try {
    const response = await strapiApi.get(endpoint);
    return flattenStrapi(response.data);
  } catch (error) {
    console.warn(`[Strapi Fallback] Failed to fetch ${endpoint}. Serving static data. Error:`, (error as Error).message);
    return fallback;
  }
};

// Normalize Course Data to match frontend types
export const normalizeStrapiCourse = (item: any): Course => {
  const modules = Array.isArray(item?.modules) ? item.modules : [];
  const formattedModules = modules.length > 0 ? modules.map((module: any, idx: number) => ({
    id: String(module?.id || idx),
    title: module?.title || `Module ${idx + 1}`,
    lessons: Array.isArray(module?.lessons) ? module.lessons.map((lesson: any, lIdx: number) => ({
      id: String(lesson?.id || lIdx),
      title: lesson?.title || `Lesson ${lIdx + 1}`,
      duration: lesson?.duration || 'Flexible',
      videoUrl: lesson?.videoUrl || '',
      content: lesson?.content || item?.description || 'Content coming soon',
      quiz: Array.isArray(lesson?.quiz) ? lesson.quiz : []
    })) : []
  })) : [];

  return {
    id: String(item?.courseId ?? item?.documentId ?? item?.id ?? item?.title ?? 'course'),
    title: item?.title || 'Untitled Course',
    description: item?.description || 'Description pending',
    category: item?.category || 'General',
    instructor: item?.instructor || 'Aspireya Team',
    duration: item?.duration || 'Flexible',
    difficulty: (item?.difficulty as 'Easy' | 'Medium' | 'Hard') || 'Easy',
    rating: Number(item?.rating ?? 5),
    studentsCount: Number(item?.studentsCount ?? 0),
    image: item?.image || '',
    gradient: item?.gradient || 'from-purple-600 via-indigo-600 to-cyan-500',
    modules: formattedModules,
    projects: Array.isArray(item?.projects) ? item.projects : []
  };
};

export const getCourseById = async (courseId: string): Promise<Course> => {
  // 1. Try querying by courseId (UID)
  let data = await fetchFromStrapi(`/courses?filters[courseId][$eq]=${courseId}&populate=*`);
  if (Array.isArray(data) && data.length > 0) return normalizeStrapiCourse(data[0]);

  // 2. Try querying by documentId (Strapi v5)
  data = await fetchFromStrapi(`/courses?filters[documentId][$eq]=${courseId}&populate=*`);
  if (Array.isArray(data) && data.length > 0) return normalizeStrapiCourse(data[0]);

  // 3. Fallback to querying by numeric ID
  if (!isNaN(Number(courseId))) {
    const idData = await fetchFromStrapi(`/courses/${courseId}?populate=*`);
    if (idData && !idData.error) return normalizeStrapiCourse(idData);
  }

  // 4. Fallback to existing static array for legacy migrated courses that might not be synced yet
  const staticCourse = INITIAL_COURSES.find(c => c.id === courseId);
  if (staticCourse) return staticCourse;

  throw new Error('Course not found');
};

export const normalizeStrapiCategory = (item: any): Category => ({
  id: String(item?.id ?? item?.name ?? 'category').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  name: item?.name || 'Category',
  icon: item?.icon || 'Cpu',
  gradient: item?.gradient || 'from-purple-600 to-indigo-600',
  coursesCount: Number(item?.coursesCount ?? 0)
});

export const normalizeStrapiRoadmap = (item: any): Roadmap => ({
  id: String(item?.id ?? item?.title ?? 'roadmap'),
  title: item?.title || 'Untitled Roadmap',
  description: item?.description || '',
  category: item?.category || 'General',
  gradient: item?.gradient || 'from-purple-600 to-indigo-600',
  steps: Array.isArray(item?.steps) ? item.steps.map((step: any, idx: number) => ({
    id: String(step?.id || idx),
    title: step?.title || `Step ${idx + 1}`,
    description: step?.description || '',
    topics: Array.isArray(step?.topics) ? step.topics : [],
    resources: Array.isArray(step?.resources) ? step.resources : [],
    status: step?.status || 'unlocked'
  })) : []
});

// ==========================================
// REUSABLE API FUNCTIONS
// ==========================================

export const getBanner = async () => {
  const data = await fetchFromStrapi('/banner?populate=*', null);
  if (!data) return null;
  return Array.isArray(data) ? data[0] : data;
};

export const getCategories = async () => {
  const data = await fetchFromStrapi('/categories?populate=*');
  if (data && !data.error && Array.isArray(data) && data.length > 0) {
    return data.map(normalizeStrapiCategory);
  }
  return INITIAL_CATEGORIES;
};

export const getCourses = async () => {
  const data = await fetchFromStrapi('/courses?populate=*');
  if (data && !data.error && Array.isArray(data) && data.length > 0) {
    return data.map(normalizeStrapiCourse);
  }
  return INITIAL_COURSES;
};

export const getRoadmaps = async () => {
  const data = await fetchFromStrapi('/roadmaps?populate=*');
  if (data && !data.error && Array.isArray(data) && data.length > 0) {
    return data.map(normalizeStrapiRoadmap);
  }
  return INITIAL_ROADMAPS;
};

export const getScholarships = async () => {
  const data = await fetchFromStrapi('/scholarships?populate=*');
  if (data && !data.error && Array.isArray(data) && data.length > 0) {
    return data;
  }
  return SCHOLARSHIPS;
};

export const getAboutSection = async () => {
  const data = await fetchFromStrapi('/about-section?populate=*');
  return data || null;
};

export const getFeatures = async () => {
  const data = await fetchFromStrapi('/features?populate=*');
  return Array.isArray(data) ? data : [];
};

export const getSiteConfig = async () => {
  const data = await fetchFromStrapi('/site-configuration?populate=*');
  return data || null;
};

export const getBlogs = async () => {
  return await fetchFromStrapi('/blogs?populate=*', []);
};

export const getJobs = async () => {
  return await fetchFromStrapi('/jobs?populate=*', []);
};

export const getEvents = async () => {
  return await fetchFromStrapi('/events?populate=*', []);
};

export const getFAQs = async () => {
  return await fetchFromStrapi('/faqs?populate=*', []);
};

export const getTestimonials = async () => {
  return await fetchFromStrapi('/testimonials?populate=*', []);
};

// ==========================================
// STUBS FOR SANITYPANEL.TSX
// ==========================================
export type StrapiConfig = { apiUrl: string; apiToken: string; useLocalFallback: boolean; };
export const getSavedStrapiConfig = (): StrapiConfig => ({ apiUrl: STRAPI_URL, apiToken: STRAPI_TOKEN, useLocalFallback: true });
export const saveStrapiConfig = (config: any) => {};
export const clearStrapiConfig = () => {};
export const testStrapiConnection = async (config: any) => true;

export const normalizeStrapiScholarship = (item: any) => item;
export const normalizeStrapiBlog = (item: any) => item;
export const normalizeStrapiJob = (item: any) => item;
export const normalizeStrapiEvent = (item: any) => item;
export const normalizeStrapiFaq = (item: any) => item;
export const normalizeStrapiTestimonial = (item: any) => item;
export const STRAPI_SCHEMAS = {};

