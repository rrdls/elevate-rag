import type { ReactNode } from 'react';

export type CourseSlide = {
  id: number;
  title: string;
  notes: string;
  section?: string;
  accent?: string;
  lead?: string;
  body: ReactNode;
  source?: string;
  layout?: 'cover' | 'profile' | 'index' | 'opening';
};

export type CoursePage = Omit<CourseSlide, 'id'>;
