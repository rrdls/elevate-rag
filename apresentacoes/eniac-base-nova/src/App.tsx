import { useEffect, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Grid2X2, Maximize, MessageSquareText, Printer, X, Play, FileX2 } from 'lucide-react';
import slides from './content/deck.json';
import { nextSlide, slideFromHash } from './navigation.mjs';
import { SlideView, type Slide } from './SlideView';
import { pdfSlides } from './pdf-visibility.mjs';
import './pdf-visibility.css';

type ViewerSlide = { id: number; title: string; notes: string; hiddenInPdf?: boolean };

export function PresentationViewer<T extends ViewerSlide>({ deck, brand, brandHref = '#slide=1', brandLabel = 'Ir à capa', caption, renderSlide, source, resolveHash }: {
  deck: T[]; brand: ReactNode; caption: ReactNode;
  brandHref?: string; brandLabel?: string;
  renderSlide: (slide: T, total: number) => ReactNode; source?: (slide: T) => string | undefined; resolveHash?: (hash: string) => number | undefined;
}) {
  const slides = deck;
  const count = slides.length;
  const [current, setCurrent] = useState(() => resolveHash?.(location.hash) ?? slideFromHash(location.hash, count));
  const [notes, setNotes] = useState(false);
  const [overview, setOverview] = useState(false);
  const [clean, setClean] = useState(false);
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const print = new URLSearchParams(location.search).has('print');
  const lastPdfSlide = pdfSlides(slides).at(-1)?.id;
  const sourceUrl = source?.(slides[current - 1]);
  function go(n: number) {
    setCurrent(n); location.hash = `slide=${n}`;
  }
  useEffect(() => {
    document.fonts.load('400 24px "JetBrains Mono Variable"');
    const hash = () => setCurrent(resolveHash?.(location.hash) ?? slideFromHash(location.hash, count));
    const resize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    const fullscreen = () => { if (!document.fullscreenElement) setClean(false); resize(); };
    addEventListener('hashchange', hash); addEventListener('resize', resize); document.addEventListener('fullscreenchange', fullscreen);
    return () => { removeEventListener('hashchange', hash); removeEventListener('resize', resize); document.removeEventListener('fullscreenchange', fullscreen); };
  }, [count, resolveHash]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.target as HTMLElement).closest('input,textarea,select,[contenteditable="true"]') || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') { setClean(false); setOverview(false); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); return; }
      if (e.key === ' ' && (e.target as HTMLElement).closest('button,a,[role="button"]')) return;
      if (e.key.toLowerCase() === 'n') { setNotes(v => !v); return; }
      if (e.key.toLowerCase() === 'g') { setOverview(v => !v); return; }
      const n = nextSlide(current, e.key, count);
      if (n !== current || [' ', 'Home', 'End', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown'].includes(e.key)) {
        e.preventDefault(); go(n);
      }
    }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [current]);
  const scale = Math.max(0.1, Math.min((size.width - (clean ? 0 : 64) - (notes && size.width >= 1100 ? 380 : 0)) / 1600, (size.height - (clean ? 0 : 196)) / 900));
  return <div className={`app ${clean ? 'clean' : ''} ${print ? 'print-view' : ''}`}>
    <header className="app-header no-print">
      <a className="app-brand" href={brandHref} aria-label={brandLabel}><span className="brand-mark" />{brand}</a>
      {caption}
      <div className="toolbar">
        <button onClick={() => setOverview(v => !v)} aria-label="Visão geral" title="Visão geral (G)"><Grid2X2 size={19} /></button>
        <button onClick={() => setNotes(v => !v)} aria-label="Roteiro de fala" aria-pressed={notes} title="Roteiro (N)"><MessageSquareText size={19} /></button>
        <button onClick={() => window.print()} aria-label="Imprimir PDF" title="Imprimir PDF"><Printer size={19} /></button>
        <button className="present-button" onClick={() => { setClean(true); setNotes(false); document.documentElement.requestFullscreen?.().catch(() => {}); }}><Play size={16} fill="currentColor" />Apresentar</button>
      </div>
    </header>
    <main className="stage" aria-label="Apresentação">
      {slides.map(slide => <div key={slide.id} data-hidden-in-pdf={slide.hiddenInPdf === true} data-last-pdf-slide={slide.id === lastPdfSlide} className={`slide-slot ${slide.id === current ? 'current' : ''}`} aria-hidden={print ? slide.hiddenInPdf === true : slide.id !== current} style={{ width: 1600 * scale, height: 900 * scale }}>
        <div className="slide-scale" style={{ transform: `scale(${scale})` }}>{renderSlide(slide, count)}</div>
      </div>)}
      {notes && <aside className="notes no-print" aria-label="Notas do apresentador"><div className="flex items-center justify-between"><span className="eyebrow">ROTEIRO · {String(current).padStart(2, '0')}</span><button onClick={() => setNotes(false)} aria-label="Fechar roteiro"><X size={18} /></button></div><h2>{slides[current - 1].title}</h2>{slides[current - 1].notes.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}{sourceUrl && <a href={sourceUrl} target="_blank" rel="noreferrer">Ver seção na plataforma ↗</a>}</aside>}
    </main>
    <nav className="bottom-bar no-print" aria-label="Navegação dos slides">
      <span className="keyboard-hint">← → navegar <span>·</span> N roteiro <span>·</span> G visão geral</span>
      <div className="pager"><button onClick={() => go(Math.max(1, current - 1))} disabled={current === 1} aria-label="Slide anterior"><ArrowLeft size={20} /></button><span aria-live="polite">{String(current).padStart(2, '0')} <span>/ {count}</span></span><button onClick={() => go(Math.min(count, current + 1))} disabled={current === count} aria-label="Próximo slide"><ArrowRight size={20} /></button></div>
      <button onClick={() => { setClean(v => !v); }} className="quiet-button" aria-label="Alternar controles"><Maximize size={17} /></button>
      <div className="progress-track"><div style={{ width: `${current / count * 100}%` }} /></div>
    </nav>
    {clean && <button className="exit-present no-print" onClick={() => { setClean(false); document.exitFullscreen?.().catch(() => {}); }} aria-label="Sair da apresentação"><X size={20} /></button>}
    {overview && <div className="overview no-print" role="dialog" aria-modal="true" aria-label="Visão geral dos slides"><div className="overview-head"><h2>Visão geral <span>{count} slides</span></h2><button onClick={() => setOverview(false)} aria-label="Fechar visão geral"><X size={24} /></button></div><div className="overview-grid">{slides.map(s => <button key={s.id} className={current === s.id ? 'selected' : ''} onClick={() => { go(s.id); setOverview(false); }}><span>{String(s.id).padStart(2, '0')}</span><strong>{s.title}</strong>{s.hiddenInPdf && <span className="pdf-visibility-overview"><FileX2 size={15} aria-hidden="true" />Oculto no PDF</span>}</button>)}</div></div>}
  </div>;
}

export function App({ deck = slides, compact = false }: { deck?: Slide[]; compact?: boolean } = {}) {
  return <PresentationViewer deck={deck} brand={<>ENIAC<span className="app-divider" />SINAPI</>}
    caption={<a className="app-caption" href={compact ? './' : './eniac-12min.html'}>{compact ? '12 minutos · Ver completa' : 'Completa · Ver versão de 12 minutos'}</a>}
    renderSlide={(slide, total) => <SlideView slide={slide} total={total} compact={compact} />} />;
}
