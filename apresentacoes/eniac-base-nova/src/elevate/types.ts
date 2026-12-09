import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export type Lesson = readonly [number: string, title: string, description: string, icon: LucideIcon, sourceSlug?: string, sectionSubtitle?: string];

export type CourseSlide = {
  id: number;
  title: string;
  notes: string;
  section?: string;
  lesson?: readonly [number: string, title: string];
  lessons?: readonly Lesson[];
  module?: number;
  hiddenInPdf?: boolean;
  opensSection?: boolean;
  accent?: string;
  lead?: string;
  body: ReactNode;
  source?: string;
  layout?: 'cover' | 'profile' | 'index' | 'opening' | 'section-opening';
};

export type CoursePage = Omit<CourseSlide, 'id'>;
