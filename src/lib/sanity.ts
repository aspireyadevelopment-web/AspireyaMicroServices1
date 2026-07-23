/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createClient, type SanityClient } from '@sanity/client';

export interface SanityConfig {
  projectId: string;
  dataset: string;
  apiVersion: string;
  token?: string;
  useCdn: boolean;
}

const DEFAULT_CONFIG: SanityConfig = {
  projectId: '',
  dataset: 'production',
  apiVersion: '2026-07-13',
  token: '',
  useCdn: true,
};

// Load saved config from localStorage
export function getSavedSanityConfig(): SanityConfig {
  const saved = localStorage.getItem('aspireya_sanity_config');
  if (saved) {
    try {
      return { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
    } catch (e) {
      console.error('Error parsing Sanity config from localStorage:', e);
    }
  }
  return DEFAULT_CONFIG;
}

// Save config to localStorage
export function saveSanityConfig(config: SanityConfig): void {
  localStorage.setItem('aspireya_sanity_config', JSON.stringify(config));
}

// Clear config
export function clearSanityConfig(): void {
  localStorage.removeItem('aspireya_sanity_config');
}

// Create and return client instance (if configured)
export function getSanityClient(): SanityClient | null {
  const config = getSavedSanityConfig();
  if (!config.projectId) {
    return null;
  }
  return createClient({
    projectId: config.projectId,
    dataset: config.dataset,
    apiVersion: config.apiVersion || '2026-07-13',
    token: config.token || undefined,
    useCdn: config.useCdn,
  });
}

// Check connection by performing a test query
export async function testSanityConnection(config: SanityConfig): Promise<boolean> {
  if (!config.projectId) return false;
  try {
    const tempClient = createClient({
      projectId: config.projectId,
      dataset: config.dataset,
      apiVersion: config.apiVersion || '2026-07-13',
      token: config.token || undefined,
      useCdn: true,
    });
    // Simple query to verify project existence
    await tempClient.fetch('*[_type == "course"][0...1]');
    return true;
  } catch (error) {
    console.error('[Sanity Connection Test Failed]:', error);
    throw error;
  }
}

/**
 * Beautiful copy-paste schema templates for the user to set up Sanity CMS
 * in their local workspace after running "npm create sanity@latest".
 */
export const SANITY_SCHEMAS = {
  course: `// schemas/course.js
export default {
  name: 'course',
  title: 'Guided Course',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Course Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'id',
      title: 'Course ID (slug)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: Rule => Rule.required()
    },
    {
      name: 'description',
      title: 'Short Description',
      type: 'text',
      validation: Rule => Rule.required()
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Artificial Intelligence', value: 'Artificial Intelligence' },
          { title: 'Machine Learning', value: 'Machine Learning' },
          { title: 'Web Development', value: 'Web Development' },
          { title: 'App Development', value: 'App Development' },
          { title: 'System Design', value: 'System Design' },
          { title: 'DevOps & Cloud', value: 'DevOps & Cloud' }
        ]
      },
      validation: Rule => Rule.required()
    },
    {
      name: 'instructor',
      title: 'Instructor Name',
      type: 'string'
    },
    {
      name: 'duration',
      title: 'Duration (e.g., "12 Hours")',
      type: 'string'
    },
    {
      name: 'difficulty',
      title: 'Difficulty Level',
      type: 'string',
      options: {
        list: ['Easy', 'Medium', 'Hard']
      }
    },
    {
      name: 'image',
      title: 'Course Cover Image URL',
      type: 'url'
    },
    {
      name: 'gradient',
      title: 'CSS Gradient class (e.g. "from-purple-600 via-pink-600 to-indigo-800")',
      type: 'string'
    },
    {
      name: 'modules',
      title: 'Course Modules',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'module' }] }]
    }
  ]
}`,

  module: `// schemas/module.js
export default {
  name: 'module',
  title: 'Course Module',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Module Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'lessons',
      title: 'Lessons',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'lesson' }] }]
    }
  ]
}`,

  lesson: `// schemas/lesson.js
export default {
  name: 'lesson',
  title: 'Lesson',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Lesson Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'duration',
      title: 'Duration (e.g., "25 mins")',
      type: 'string'
    },
    {
      name: 'videoUrl',
      title: 'Video Embed URL (YouTube/Vimeo)',
      type: 'url'
    },
    {
      name: 'content',
      title: 'Lesson Markdown Content',
      type: 'text',
      description: 'Supports extensive markdown content with headers, images, code sections, etc.'
    }
  ]
}`,

  blog: `// schemas/blog.js
export default {
  name: 'blog',
  title: 'Blog Post',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Blog Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: Rule => Rule.required()
    },
    {
      name: 'excerpt',
      title: 'Excerpt (Short summary)',
      type: 'text',
      validation: Rule => Rule.required()
    },
    {
      name: 'content',
      title: 'Rich Content / Markdown',
      type: 'text',
      validation: Rule => Rule.required()
    },
    {
      name: 'coverImage',
      title: 'Cover Image URL',
      type: 'url'
    },
    {
      name: 'author',
      title: 'Author Name',
      type: 'string'
    },
    {
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime'
    },
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }]
    }
  ]
}`,

  job: `// schemas/job.js
export default {
  name: 'job',
  title: 'Career Job Listing',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Job Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'company',
      title: 'Company Name',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string'
    },
    {
      name: 'type',
      title: 'Job Type',
      type: 'string',
      options: {
        list: ['Full-time', 'Part-time', 'Internship', 'Contract']
      }
    },
    {
      name: 'salary',
      title: 'Salary Range',
      type: 'string'
    },
    {
      name: 'description',
      title: 'Job Description',
      type: 'text'
    },
    {
      name: 'requirements',
      title: 'Requirements List',
      type: 'array',
      of: [{ type: 'string' }]
    },
    {
      name: 'applyUrl',
      title: 'Application Link',
      type: 'url'
    }
  ]
}`,

  scholarship: `// schemas/scholarship.js
export default {
  name: 'scholarship',
  title: 'Scholarship Opportunity',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Scholarship Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'id',
      title: 'Scholarship ID (slug)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: Rule => Rule.required()
    },
    {
      name: 'department',
      title: 'Welfare Department',
      type: 'string'
    },
    {
      name: 'category',
      title: 'Caste Category',
      type: 'string',
      options: {
        list: ['OBC', 'SC', 'ST', 'EBC', 'Minority', 'Girls', 'All']
      }
    },
    {
      name: 'platform',
      title: 'Portal Platform',
      type: 'string',
      options: {
        list: ['MahaDBT', 'National Scholarship Portal (NSP)', 'AICTE Portal', 'State Government']
      }
    },
    {
      name: 'eligibility',
      title: 'Eligibility Criteria',
      type: 'text'
    },
    {
      name: 'incomeLimit',
      title: 'Family Income Limit',
      type: 'string'
    },
    {
      name: 'benefits',
      title: 'Financial Benefits',
      type: 'text'
    },
    {
      name: 'requiredDocuments',
      title: 'Required Documents',
      type: 'array',
      of: [{ type: 'string' }]
    },
    {
      name: 'portalUrl',
      title: 'Apply Portal URL',
      type: 'url'
    }
  ]
}`,

  event: `// schemas/event.js
export default {
  name: 'event',
  title: 'Event Listing',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Event Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text'
    },
    {
      name: 'date',
      title: 'Event Date & Time',
      type: 'datetime'
    },
    {
      name: 'location',
      title: 'Location (or Zoom Link)',
      type: 'string'
    },
    {
      name: 'image',
      title: 'Banner Image URL',
      type: 'url'
    },
    {
      name: 'registerUrl',
      title: 'Registration Link',
      type: 'url'
    }
  ]
}`,

  faq: `// schemas/faq.js
export default {
  name: 'faq',
  title: 'FAQ Item',
  type: 'document',
  fields: [
    {
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'answer',
      title: 'Answer Text',
      type: 'text',
      validation: Rule => Rule.required()
    },
    {
      name: 'category',
      title: 'FAQ Category',
      type: 'string'
    }
  ]
}`,

  testimonial: `// schemas/testimonial.js
export default {
  name: 'testimonial',
  title: 'Student Testimonial',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Student Name',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'role',
      title: 'Role / Designation',
      type: 'string'
    },
    {
      name: 'company',
      title: 'Placed Company / College',
      type: 'string'
    },
    {
      name: 'quote',
      title: 'Quote Description',
      type: 'text',
      validation: Rule => Rule.required()
    },
    {
      name: 'rating',
      title: 'Rating Stars (1-5)',
      type: 'number'
    },
    {
      name: 'avatar',
      title: 'Avatar Image URL',
      type: 'url'
    }
  ]
}`,

  banner: `// schemas/banner.js
export default {
  name: 'banner',
  title: 'Homepage Banner Settings',
  type: 'document',
  fields: [
    {
      name: 'heroTitle',
      title: 'Hero Display Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'heroSubtitle',
      title: 'Hero Subtitle',
      type: 'text'
    },
    {
      name: 'heroCtaText',
      title: 'CTA Button Text',
      type: 'string'
    },
    {
      name: 'heroCtaUrl',
      title: 'CTA Button Link',
      type: 'string'
    },
    {
      name: 'announcementText',
      title: 'Dynamic Marquee Announcement Text',
      type: 'string'
    }
  ]
}`
};
