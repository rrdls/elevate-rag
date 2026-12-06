import { ArrowRight, BookOpen, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { CoursePage } from './types';

export const seriesTitles = [
  'Fundamentos de LLMs',
  'Arquitetura RAG: do contexto à resposta',
  'Ingestão, Parsing e Chunking',
  'Embeddings, representação e mecanismos de busca',
  'Retrieval e Estratégias de Recuperação',
  'Avaliação de Sistemas RAG',
  'Arquiteturas Avançadas de RAG',
];

type Lesson = readonly [number: string, title: string, description: string, icon: LucideIcon];

const slug = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

export function modulePages(number: number, lessons: readonly Lesson[], headings: Record<string,string>) {
  const base = `http://localhost:5173/gravacao/capitulo-${number}`;
  const title = seriesTitles[number-1];
  const opening: CoursePage = {
    title, layout: 'opening', module: number, source: base,
    notes: 'Apresente a sequência das aulas deste módulo na ordem do percurso de gravação.',
    body: <div className="e-opening e-module-opening">
      <p className="e-kicker"><BookOpen size={28} aria-hidden/> Módulo {String(number).padStart(2,'0')}</p>
      <p className="e-opening-title">{title}</p>
      <div className={`e-lesson-index${lessons.length>5?' e-lesson-index-grid':''}`}>{lessons.map(([id,name,description,Icon])=>
        <a key={id} href={`#secao=${id}`}><Icon size={34} aria-hidden/><span><strong>{id} {name}</strong>{description && <small>{description}</small>}</span><ArrowRight size={25} aria-hidden/></a>
      )}</div>
    </div>,
  };
  function page(section: string, title: string, accent: string, body: ReactNode, notes: string, lead?: string): CoursePage {
    const id=section.split(' ')[0];
    const lesson=lessons.find(([num])=>id===num||id.startsWith(num+'.'));
    const heading=headings[id];
    const link=lesson?`#${slug(lesson[0]+' '+lesson[1])}${heading?'/'+slug(id+' '+heading):''}`:'';
    return { module:number,section,title,accent,body,notes,lead,source:base+link };
  }
  return { opening, page };
}
