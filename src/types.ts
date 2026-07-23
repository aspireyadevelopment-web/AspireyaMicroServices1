/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  emailNotificationsEnabled?: boolean;
  smsNotificationsEnabled?: boolean;
  points: number;
  streak: number;
  completedLessons: string[]; // lessonIds
  completedCourses: string[]; // courseIds
  bookmarks: string[]; // courseIds
  enrolledCourses?: string[]; // courseIds
  enrollmentDetails?: Record<string, any>; // courseId -> details
  certificates: Certificate[];
  badges: Badge[];
  role: 'student' | 'admin';
  createdAt: string;
  smtpSettings?: {
    host: string;
    port: string;
    user: string;
    pass: string;
    from?: string;
  };
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  unlockedAt: string;
}

export interface Certificate {
  id: string;
  courseId: string;
  courseTitle: string;
  studentName: string;
  issuedAt: string;
  verificationCode: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl?: string;
  pdfNotes?: string;
  content: string; // Markdown/HTML content
  assignment?: string;
  quiz?: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct option
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  instructor: string;
  duration: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  rating: number;
  studentsCount: number;
  image: string;
  gradient: string;
  modules: Module[];
  projects: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  gradient: string;
  coursesCount: number;
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  topics: string[];
  resources: string[];
  status: 'locked' | 'unlocked' | 'completed';
}

export interface Roadmap {
  id: string;
  title: string;
  description: string;
  category: string;
  gradient: string;
  steps: RoadmapStep[];
}

export interface CodingProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  description: string;
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  hints: string[];
  defaultCode: {
    javascript?: string;
    python?: string;
    cpp?: string;
  };
  solution: string;
  discussion: {
    id: string;
    user: string;
    avatar: string;
    content: string;
    date: string;
    likes: number;
  }[];
}

export interface ForumThread {
  id: string;
  title: string;
  author: string;
  avatar: string;
  content: string;
  category: string;
  date: string;
  likes: number;
  replies: ForumReply[];
  tags: string[];
}

export interface ForumReply {
  id: string;
  author: string;
  avatar: string;
  content: string;
  date: string;
  likes: number;
}
