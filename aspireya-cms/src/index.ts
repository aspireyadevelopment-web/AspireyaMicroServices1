import type { Core } from '@strapi/strapi';
import fs from 'fs';
import path from 'path';

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    console.log('🚀 [Bootstrap] Checking if Strapi CMS needs to be seeded...');
    
    try {
      // Import the hardcoded data from the seed script (CommonJS style)
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const seedData = require(path.join(__dirname, '../../scripts/seed.js'));
      const { COURSES, CATEGORIES, ROADMAPS, SCHOLARSHIPS } = seedData;

      // 1. Seed Categories
      if (CATEGORIES) {
        console.log('📦 [Bootstrap] Checking Categories...');
        for (const cat of CATEGORIES) {
          const existing = await strapi.db.query('api::category.category').findOne({ where: { name: cat.name } });
          if (!existing) {
            await strapi.entityService.create('api::category.category', {
              data: { ...cat, publishedAt: new Date() },
            });
          }
        }
      }

      // 2. Seed Courses
      if (COURSES) {
        console.log('📦 [Bootstrap] Checking Courses...');
        for (const course of COURSES) {
          const existing = await strapi.db.query('api::course.course').findOne({ where: { title: course.title } });
          if (!existing) {
            await strapi.entityService.create('api::course.course', {
              data: { ...course, publishedAt: new Date() },
            });
          }
        }
      }

      // 3. Seed Roadmaps
      if (ROADMAPS) {
        console.log('📦 [Bootstrap] Checking Roadmaps...');
        for (const roadmap of ROADMAPS) {
          const existing = await strapi.db.query('api::roadmap.roadmap').findOne({ where: { title: roadmap.title } });
          if (!existing) {
            await strapi.entityService.create('api::roadmap.roadmap', {
              data: { ...roadmap, publishedAt: new Date() },
            });
          }
        }
      }

      // 4. Seed Scholarships
      if (SCHOLARSHIPS) {
        console.log('📦 [Bootstrap] Checking Scholarships...');
        for (const scholarship of SCHOLARSHIPS) {
          const existing = await strapi.db.query('api::scholarship.scholarship').findOne({ where: { title: scholarship.title } });
          if (!existing) {
            await strapi.entityService.create('api::scholarship.scholarship', {
              data: { ...scholarship, publishedAt: new Date() },
            });
          }
        }
      }

      // Seed About Section
      const existingAbout = await strapi.db.query('api::about-section.about-section').findOne();
      if (!existingAbout) {
        console.log('📦 [Bootstrap] Seeding About Section...');
        await strapi.entityService.create('api::about-section.about-section', {
          data: {
            title: 'About Aspireya Node',
            content: 'A highly modern, 3D interactive, free programming platform built for creators.',
            mission: 'Aspireya is an open-source initiative designed to reconstruct how technical curriculums are distributed globally. By eliminating high paywalls, we provide comprehensive learning modules in Artificial Intelligence, Prompt Architectures, High-Concurrency Web Development, and Distributed System Design.',
            vision: 'We believe that education must feel tactile, responsive, and immersive. Our interactive 3D particle brain simulations and algorithmic compilers enable students to instantly execute, compile, and refine computational logic without heavy container overhead.',
            publishedAt: new Date()
          }
        });
      }

      // Seed Features
      const existingFeatures = await strapi.db.query('api::feature.feature').count();
      if (existingFeatures === 0) {
        console.log('📦 [Bootstrap] Seeding Features...');
        const features = [
          { title: 'Learn', description: 'Engage with guided instructionals, videos, markdown files, and comprehensive quizzes.', icon: 'BookOpen' },
          { title: 'Build', description: 'Solve algorithmic challenges in real sandboxes and earn verified milestone credentials.', icon: 'Code' },
          { title: 'Inspire', description: 'Collaborate inside developer forums, review classmate codes, and share projects.', icon: 'Users' }
        ];
        for (const feature of features) {
          await strapi.entityService.create('api::feature.feature', {
            data: { ...feature, publishedAt: new Date() }
          });
        }
      }

      // Seed Site Configuration
      const existingSiteConfig = await strapi.db.query('api::site-configuration.site-configuration').findOne();
      if (!existingSiteConfig) {
        console.log('📦 [Bootstrap] Seeding Site Configuration...');
        await strapi.entityService.create('api::site-configuration.site-configuration', {
          data: {
            siteName: 'Aspireya Network',
            contactEmail: 'developer@node.edu',
            contactPhone: '+1-555-0199',
            githubUrl: 'https://github.com',
            twitterUrl: 'https://twitter.com',
            publishedAt: new Date()
          }
        });
      }

      console.log('✨ [Bootstrap] CMS Seed Check Complete.');
    } catch (error) {
      console.error('❌ [Bootstrap Error] Failed to seed database:', error);
    }
  }
};
