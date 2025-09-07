export interface User {
  id: string;
  name: string;
  email: string;
  institution?: string;
  avatar?: string;
  createdAt: Date;
}

export interface StressAssessment {
  id: string;
  userId: string;
  category: StressCategory;
  responses: Record<string, any>;
  score: number;
  completedAt: Date;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  price?: number;
  category: string;
  link: string;
  featured: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export type StressCategory = 'exams' | 'career' | 'relationships' | 'health' | 'financial' | 'personal';

export interface QuestionnaireQuestion {
  id: string;
  question: string;
  type: 'scale' | 'multiple-choice' | 'text';
  options?: string[];
  required: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  social?: {
    linkedin?: string;
    twitter?: string;
  };
}