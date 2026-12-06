import slides from './slides.json';

import { module1 } from './module1';
import { module2 } from './module2';
import { module3 } from './module3';
import { module4 } from './module4';
import type { Lesson, Slide } from './types';
export type { Slide } from './types';

const baseline: Slide[] = slides;
const lessons: Lesson[] = [
  ...baseline.filter(s => s.module === 0),
  baseline.find(s => s.module === 1 && s.kind === 'divider')!,
  ...module1,
  baseline.find(s => s.module === 2 && s.kind === 'divider')!,
  ...module2,
  baseline.find(s => s.module === 3 && s.kind === 'divider')!,
  ...module3,
  baseline.find(s => s.module === 4 && s.kind === 'divider')!,
  ...module4,
];
export const deck = lessons.map((lesson, index) => ({ ...lesson, id: index + 1 }));
export const modules = [
  { name: 'Abertura', short: 'Abertura', minutes: 0, topics: [] },
  { name: 'Limitações e desafios dos LLMs', short: 'Limites dos LLMs', minutes: 20, topics: ['Conhecimento paramétrico', 'Contexto e grounding', 'Custo, latência e ruído'] },
  { name: 'Introdução ao RAG e arquitetura', short: 'Arquitetura RAG', minutes: 15, topics: ['Retrieval, Augmentation e Generation', 'Indexação e consulta', 'Decisões de arquitetura'] },
  { name: 'Preparação e indexação dos dados', short: 'Indexação', minutes: 25, topics: ['Ingestão e metadados', 'Chunking e embeddings', 'Similaridade e armazenamento'] },
  { name: 'Estratégias de recuperação de informações', short: 'Recuperação', minutes: 20, topics: ['Busca lexical, densa e híbrida', 'Fusão de rankings', 'Top-K e filtros'] },
];
