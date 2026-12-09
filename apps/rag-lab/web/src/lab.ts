export const modes = ['lexical', 'semantic', 'hybrid'] as const;
export type Mode = typeof modes[number];
export const labels: Record<Mode, string> = {lexical: 'Lexical', semantic: 'Semântica', hybrid: 'Híbrida'};
export const metrics: Record<Mode, string> = {lexical: 'BM25', semantic: 'Cosseno', hybrid: 'RRF'};

export type Hit = {id: string; rank: number; score: number; text: string; source: string; page?: number; section?: string};
export type Retrieval = {
  query: string; version: string | null; mode: Mode; rankings: Record<Mode, Hit[]>;
  states: Record<Mode, 'ok' | 'unavailable'>; context: Hit[];
};
export type Turn = {
  id: string; question: string; mode: Mode; query: string; answer: string;
  citations: string[]; sent?: string[]; retrieval: Retrieval | null; error: string | null;
};
export type Chat = {id: string; title: string};

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch('/api' + path, init);
  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new Error(typeof result?.detail === 'string' ? result.detail : 'O laboratório não conseguiu concluir a operação.');
  }
  return response.json();
}

export function sourceName(hit: Pick<Hit, 'source' | 'page' | 'section'>) {
  return [hit.source, hit.page ? 'p. ' + hit.page : null, hit.section].filter(Boolean).join(' · ');
}
