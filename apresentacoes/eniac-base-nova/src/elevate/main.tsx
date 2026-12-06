import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/jetbrains-mono';
import '../styles.css';
import './elevate.css';
import { PresentationViewer } from '../App';
import { deck } from './deck';
import type { CourseSlide } from './types';

function SlideView({ slide, total }: { slide: CourseSlide; total: number }) {
  const opening = ['cover','profile','opening'].includes(slide.layout ?? '');
  const start = slide.accent ? slide.title.lastIndexOf(slide.accent) : -1;
  return <article className="slide e-slide" data-course-slide={slide.id} data-section={slide.section} aria-label={`Slide ${slide.id} · ${slide.title}`}>
    <header className="slide-header"><span><i/>Elevate <b>· Tech Leads Club</b></span><span>{slide.id>=4?'Módulo 01 · Fundamentos de LLMs':'Trilha de RAG'}</span></header>
    {opening ? <><h1 className="sr-only">{slide.title}</h1>{slide.body}</> : <>
      <h1 className="slide-title">{start>=0 ? <>{slide.title.slice(0,start)}<em>{slide.accent}</em>{slide.title.slice(start+slide.accent!.length)}</> : slide.title}</h1>
      <div className="slide-body e-body">{slide.lead && <p className="e-lead">{slide.lead}</p>}{slide.body}</div>
    </>}
    <footer className="slide-footer"><div>{slide.section ? `${slide.section} · Fundamentos de LLMs` : 'Renato Ramos · Elevate'}</div><span>{String(slide.id).padStart(2,'0')} / {total}</span></footer>
  </article>;
}

createRoot(document.getElementById('root')!).render(<StrictMode>
  <PresentationViewer deck={deck} brand={<>Elevate<span className="app-divider"/>RAG</>}
    caption={<span className="app-caption">Percurso do curso · Módulo 1</span>}
    source={slide=>slide.source} renderSlide={(slide,total)=><SlideView slide={slide} total={total}/>} />
</StrictMode>);
