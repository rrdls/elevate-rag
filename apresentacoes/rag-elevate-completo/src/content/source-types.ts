export type SourceValue = SourceNode | string | number;
export type SourceNode = {
  name: string;
  props: Record<string, unknown>;
  children: SourceValue[];
};
export type Reference = { title?: string; url?: string };
export type ModuleSource = {
  module: number;
  message: string;
  nodes: SourceNode[];
  states: Record<string, unknown>;
  snippets: { language: string; text: string; index: number; image?: string }[];
  widgets: Record<string, number>;
  resolutions: Record<string, Reference & {
    items?: Reference[];
    images?: { file: string; title: string; url: string }[];
  }>;
  counts: Record<string, number>;
};
export type BlockRef = {
  /** Índice do bloco no módulo original, antes da composição. */
  index: number;
  path?: number[];
  lines?: [number, number];
  rows?: [number, number];
  questions?: [number, number];
  reveal?: boolean;
  preset?: Record<string, unknown>;
};
export type CoursePage = {
  module: number;
  section: string;
  title: string;
  blocks: BlockRef[];
  part?: number;
  totalParts?: number;
  notes?: string;
  subtopics?: string[];
  heading?: number;
  columnBreak?: number;
};

export function nodeText(value: SourceValue): string {
  if (typeof value !== 'object') return String(value);
  if (value.name === 'math') return String(value.props.value ?? '');
  return value.children.map(nodeText).join(['text', 'title', 'label', 'caption', 'bold', 'italic'].includes(value.name) ? '' : ' ');
}
