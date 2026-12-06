import type { ReactNode } from 'react';

export type Lesson = {
  module: number;
  kind: string;
  section: string;
  title: string;
  lead: string;
  notes: string;
  refs?: number[];
  takeaway?: string;
  scene?: ReactNode;
  reference?: { label: string; url: string };
};

export type Slide = Lesson & { id: number };
