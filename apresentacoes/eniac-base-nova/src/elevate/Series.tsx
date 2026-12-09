import { ArrowRight, BookOpen } from 'lucide-react';
import type { ReactNode } from 'react';
import type { CoursePage, Lesson } from './types';

export const seriesTitles = [
  'Fundamentos de LLMs',
  'Arquitetura RAG: do contexto à resposta',
  'Ingestão, Parsing e Chunking',
  'Embeddings, representação e mecanismos de busca',
  'Retrieval e Estratégias de Recuperação',
  'Arquiteturas Avançadas',
  'Avaliação de Sistemas RAG',
];

export function LessonIndex({lessons, mode='module'}: {lessons: readonly Lesson[]; mode?: 'module' | 'agenda' | 'print'}) {
  const grid = mode==='agenda' || (mode==='module' && lessons.length>4);
  return <div className={`e-lesson-index e-lesson-index-${mode}${grid?' e-lesson-index-grid':''}`}>
    {lessons.map(([id,name,description,Icon])=>
      <a key={id} href={`#secao=${id}`}>
        <Icon size={mode==='module'?34:mode==='agenda'?26:20} aria-hidden/>
        <span><strong>{id} {name}</strong>{mode!=='print' && description && <small>{description}</small>}</span>
        {mode!=='print' && <ArrowRight size={mode==='module'?25:21} aria-hidden/>}
      </a>
    )}
  </div>;
}

const slug = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

export function withSectionOpenings(pages: CoursePage[]) {
  let lessons: readonly Lesson[] = [];
  let moduleSource: string | undefined;
  const opened = new Set<string>();
  return pages.flatMap(page=>{
    if (page.layout==='opening') {
      lessons = page.lessons ?? [];
      moduleSource = page.source;
    }
    const lesson = lessons.find(([number])=>number===page.lesson?.[0]);
    if (!lesson || opened.has(lesson[0])) return [page];

    const [number,title,description,Icon,sourceSlug,subtitle = description] = lesson;
    opened.add(number);
    if (page.opensSection) return [page];
    const opening: CoursePage = {
      title,
      module: page.module,
      section: number,
      lesson: [number,title],
      layout: 'section-opening',
      source: moduleSource && new URL(sourceSlug?.startsWith('/') ? sourceSlug : `#${sourceSlug ?? slug(number+' '+title)}`, moduleSource).href,
      notes: subtitle,
      body: <div className="e-section-opening">
        <p className="e-section-kicker"><Icon size={28} strokeWidth={1.7} aria-hidden/> Seção {number}</p>
        <p className="e-section-title">{title}</p>
        <p className="e-section-description">{subtitle}</p>
      </div>,
    };
    return [opening,page];
  });
}

export function modulePages(number: number, lessons: readonly Lesson[], headings: Record<string,string>) {
  const base = `http://localhost:5173/gravacao/capitulo-${number}`;
  const title = seriesTitles[number-1];
  const opening: CoursePage = {
    title, layout: 'opening', module: number, source: base, lessons,
    notes: 'Apresente a sequência das aulas deste módulo na ordem do percurso de gravação.',
    body: <div className="e-opening e-module-opening">
      <p className="e-kicker"><BookOpen size={28} aria-hidden/> Módulo {String(number).padStart(2,'0')}</p>
      <p className="e-opening-title">{title}</p>
      <LessonIndex lessons={lessons}/>
    </div>,
  };
  function page(section: string, title: string, accent: string, body: ReactNode, notes: string, lead?: string, sourceAnchor?: string): CoursePage {
    const id=section.split(' ')[0];
    const lesson=lessons.find(([num])=>id===num||id.startsWith(num+'.'));
    const heading=headings[id];
    const lessonSource=lesson?.[4] ?? (lesson && '#' + slug(lesson[0]+' '+lesson[1]));
    const anchor=sourceAnchor ?? (heading && slug(id+' '+heading));
    const source=new URL(anchor?.startsWith('/') ? anchor : lessonSource ?? '',base);
    if (anchor && !anchor.startsWith('/')) source.hash += '/' + anchor;
    return { module:number,section,lesson:lesson && [lesson[0], lesson[1]],title,accent,body,notes,lead,source:source.href };
  }
  return { opening, page };
}
