import slides from './slides.json';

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
  reference?: { label: string; url: string };
};

export const deck: Slide[] = slides;
export const modules = [
  { name: 'Abertura', short: 'Abertura', minutes: 0, topics: [] },
  { name: 'Limitações e desafios dos LLMs', short: 'Limites dos LLMs', minutes: 20, topics: ['Conhecimento paramétrico', 'Contexto e grounding', 'Custo, latência e ruído'] },
  { name: 'Introdução ao RAG e arquitetura', short: 'Arquitetura RAG', minutes: 15, topics: ['Retrieval, Augmentation e Generation', 'Indexação e consulta', 'Decisões de arquitetura'] },
  { name: 'Preparação e indexação dos dados', short: 'Indexação', minutes: 25, topics: ['Ingestão e metadados', 'Chunking e embeddings', 'Similaridade e armazenamento'] },
  { name: 'Estratégias de recuperação de informações', short: 'Recuperação', minutes: 20, topics: ['Busca lexical, densa e híbrida', 'Fusão de rankings', 'Top-K e filtros'] },
];
