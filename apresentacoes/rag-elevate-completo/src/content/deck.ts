import slides from './slides.json';
import pages from './pages.json';
import type { CoursePage } from './source-types';

export type Slide = {
  id: number;
  module: number;
  kind: string;
  section: string;
  title: string;
  lead: string;
  notes: string;
  items?: string[][];
  takeaway?: string;
  course?: CoursePage;
  reference?: { label: string; url: string };
};

export function courseSlide(page: CoursePage, id: number): Slide {
  return {
    id, module: page.module, section: page.section, title: page.title, kind: 'course', lead: '',
    notes: page.notes ?? page.section,
    course: page,
  };
}

const beginnings = slides.filter(slide => ['cover', 'profile', 'agenda', 'divider'].includes(slide.kind));
export const deck: Slide[] = [
  ...beginnings.filter(slide => slide.module === 0),
  ...[1, 2, 3, 4].flatMap(module => [
    beginnings.find(slide => slide.module === module)!,
    ...(pages as CoursePage[]).filter(page => page.module === module).map(page => courseSlide(page, 0)),
  ]),
].map((slide, index) => ({...slide, id: index + 1}));
export const modules = [
  { name: 'Abertura', short: 'Abertura', minutes: 0, topics: [] },
  { name: 'Limitações e desafios dos LLMs', short: 'Limites dos LLMs', minutes: 20, topics: ['Conhecimento paramétrico', 'Contexto e grounding', 'Custo, latência e ruído'] },
  { name: 'Introdução ao RAG e arquitetura', short: 'Arquitetura RAG', minutes: 15, topics: ['Retrieval, Augmentation e Generation', 'Indexação e consulta', 'Decisões de arquitetura'] },
  { name: 'Preparação e indexação dos dados', short: 'Indexação', minutes: 25, topics: ['Ingestão e metadados', 'Chunking e embeddings', 'Similaridade e armazenamento'] },
  { name: 'Estratégias de recuperação de informações', short: 'Recuperação', minutes: 20, topics: ['Busca lexical, densa e híbrida', 'Fusão de rankings', 'Top-K e filtros'] },
];
