/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export {
  getSavedStrapiConfig,
  saveStrapiConfig,
  clearStrapiConfig,
  flattenStrapi,
  testStrapiConnection,
  fetchFromStrapi,
  normalizeStrapiCourse,
  normalizeStrapiCategory,
  normalizeStrapiRoadmap,
  normalizeStrapiScholarship,
  normalizeStrapiBlog,
  normalizeStrapiJob,
  normalizeStrapiEvent,
  normalizeStrapiFaq,
  normalizeStrapiTestimonial,
  STRAPI_SCHEMAS,
} from '../services/strapi';

export type { StrapiConfig } from '../services/strapi';
