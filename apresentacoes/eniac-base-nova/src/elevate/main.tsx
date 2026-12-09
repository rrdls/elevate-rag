import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/jetbrains-mono';
import '../styles.css';
import './elevate.css';
import { PresentationViewer } from '../App';
import { deck } from './deck';
import type { CourseSlide } from './types';
import { seriesTitles } from './Series';

const moduleOf = (slide: CourseSlide) => slide.module ?? 1;
const courseIndexHash = '#percurso';
const params = new URLSearchParams(location.search);
const printModule = params.has('print') ? Number(params.get('modulo')) : 0;
const visibleDeck = printModule > 0 ? deck.map(s=>({...s,hiddenInPdf:moduleOf(s)!==printModule})) : deck;
const resolveHash = (hash: string) => {
  if (hash === courseIndexHash) return deck.find(slide => slide.layout === 'index')?.id;
  const match = hash.match(/^#(modulo|secao)=(.+)$/);
  if (!match) return undefined;
  const slide = match[1]==='modulo' ? deck.find(s=>moduleOf(s)===Number(match[2])) : deck.find(s=>s.lesson?.[0]===match[2] || s.section?.split(' · ').includes(match[2]));
  return slide?.id;
};

function SlideView({ slide }: { slide: CourseSlide; total: number }) {
  const module = moduleOf(slide);
  const chapterSlides = deck.filter(s=>moduleOf(s)===module);
  const numberInModule = chapterSlides.findIndex(s=>s.id===slide.id)+1;
  const seriesTitle = seriesTitles[module-1];
  const footerLabel = slide.layout==='cover' ? 'Elevate' : slide.lesson?.join(' · ') ?? 'Renato Ramos · Elevate';
  const opening = ['cover','profile','opening','section-opening'].includes(slide.layout ?? '');
  const start = slide.accent ? slide.title.lastIndexOf(slide.accent) : -1;
  const brand = <><i aria-hidden/>Elevate <b>· Tech Leads Club</b></>;
  return <article className="slide e-slide" data-course-slide={slide.id} data-module={module} data-section={slide.section} data-layout={slide.layout} aria-label={`Slide ${slide.id} · ${slide.title}`}>
    <header className="slide-header">
      <a className="e-home e-live" href={courseIndexHash} aria-label="Elevate · Tech Leads Club — ir para o percurso do curso">{brand}</a>
      <span className="e-paper">{brand}</span>
      <span>{slide.id>=4?`Módulo ${String(module).padStart(2,'0')} · ${seriesTitle}`:'Trilha de RAG'}</span>
    </header>
    {opening ? <><h1 className="sr-only">{slide.title}</h1>{slide.body}</> : <>
      <h1 className="slide-title">{start>=0 ? <>{slide.title.slice(0,start)}<em>{slide.accent}</em>{slide.title.slice(start+slide.accent!.length)}</> : slide.title}</h1>
      <div className="slide-body e-body">{slide.lead && <p className="e-lead">{slide.lead}</p>}{slide.body}</div>
    </>}
    <footer className="slide-footer"><div>{footerLabel}</div><span>{String(numberInModule).padStart(2,'0')} / {chapterSlides.length}</span></footer>
  </article>;
}

createRoot(document.getElementById('root')!).render(<StrictMode>
  <PresentationViewer deck={visibleDeck} resolveHash={resolveHash} brand={<>Elevate<span className="app-divider"/>RAG</>}
    brandHref={courseIndexHash} brandLabel="Ir para o percurso do curso"
    caption={<span className="app-caption">Percurso do curso · Elevate</span>}
    source={slide=>slide.source} renderSlide={(slide,total)=><SlideView slide={slide} total={total}/>} />
</StrictMode>);
