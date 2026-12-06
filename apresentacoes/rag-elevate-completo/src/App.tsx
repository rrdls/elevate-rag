import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowLeft, ArrowRight, Grid2X2, Maximize, MessageSquareText, Printer, X, Play } from 'lucide-react';
import { deck as slides, modules } from './content/deck';
import { nextSlide, slideFromHash } from './navigation.mjs';
import { SlideView } from './SlideView';
import { sourceModules } from './content/course-source';

const initialState = (module: number, key: string) => sourceModules[module - 1]?.states[key];
const sectionLinks = slides.filter((slide, index) => slide.course &&
  (slides[index - 1]?.section !== slide.section || slides[index - 1]?.module !== slide.module));


export function App() {
  const count = slides.length;
  const [current, setCurrent] = useState(() => slideFromHash(location.hash, count));
  const [notes, setNotes] = useState(false);
  const [overview, setOverview] = useState(false);
  const [clean, setClean] = useState(false);
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const requestedPrint = new URLSearchParams(location.search).has('print');
  const [browserPrint, setBrowserPrint] = useState(false);
  const [courseState, setCourseState] = useState<Record<string, Record<string, unknown>>>({});
  const print = requestedPrint || browserPrint;
  const active = slides[current - 1];
  const preset = active.course?.blocks.find(block => block.preset)?.preset;
  const stateKey = preset ? `tela-${active.id}` : `modulo-${active.module}`;
  function updateState(key: string, next: unknown) {
    setCourseState(previous => {
      const state = previous[stateKey] ?? {};
      const value = typeof next === 'function' ? (next as (value: unknown) => unknown)(state[key] ?? preset?.[key] ?? initialState(active.module, key)) : next;
      return { ...previous, [stateKey]: { ...state, [key]: value } };
    });
  }
  useEffect(() => {
    const before = () => flushSync(() => setBrowserPrint(true));
    const after = () => setBrowserPrint(false);
    addEventListener('beforeprint', before);
    addEventListener('afterprint', after);
    return () => { removeEventListener('beforeprint', before); removeEventListener('afterprint', after); };
  }, []);
  function go(n: number) {
    setCurrent(n); location.hash = `slide=${n}`;
  }
  useEffect(() => {
    document.fonts.load('400 24px "JetBrains Mono Variable"');
    const hash = () => setCurrent(slideFromHash(location.hash, count));
    const resize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    const fullscreen = () => { if (!document.fullscreenElement) setClean(false); resize(); };
    addEventListener('hashchange', hash); addEventListener('resize', resize); document.addEventListener('fullscreenchange', fullscreen);
    return () => { removeEventListener('hashchange', hash); removeEventListener('resize', resize); document.removeEventListener('fullscreenchange', fullscreen); };
  }, [count]);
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
      <a className="app-brand" href="#slide=1" aria-label="Ir à capa"><span className="brand-mark" />Elevate<span className="app-divider" />RAG</a>
      <span className="app-caption">{modules[slides[current - 1].module]?.name ?? "Tech Leads Club"}</span>
      <div className="toolbar">
        <button onClick={() => setOverview(v => !v)} aria-label="Visão geral" title="Visão geral (G)"><Grid2X2 size={19} /></button>
        <button onClick={() => setNotes(v => !v)} aria-label="Roteiro de fala" aria-pressed={notes} title="Roteiro (N)"><MessageSquareText size={19} /></button>
        <button onClick={() => window.print()} aria-label="Imprimir PDF" title="Imprimir PDF"><Printer size={19} /></button>
        <button className="present-button" onClick={() => { setClean(true); setNotes(false); document.documentElement.requestFullscreen?.().catch(() => {}); }}><Play size={16} fill="currentColor" />Apresentar</button>
      </div>
    </header>
    <main className="stage" aria-label="Apresentação">
      {(print ? slides : [active]).map(slide => <div key={slide.id} className={`slide-slot ${slide.id === current ? 'current' : ''}`} aria-hidden={!print && slide.id !== current} style={{ width: 1600 * scale, height: 900 * scale }}>
        <div className="slide-scale" style={{ transform: `scale(${scale})` }}><SlideView slide={slide} total={count} state={!print && slide.course ? courseState[stateKey] ?? {} : undefined} update={updateState} /></div>
      </div>)}
      {notes && <aside className="notes no-print" aria-label="Notas do apresentador"><div className="flex items-center justify-between"><span className="eyebrow">ROTEIRO · {String(current).padStart(2, '0')}</span><button onClick={() => setNotes(false)} aria-label="Fechar roteiro"><X size={18} /></button></div><h2>{slides[current - 1].title}</h2>{slides[current - 1].notes.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</aside>}
    </main>
    <nav className="bottom-bar no-print" aria-label="Navegação dos slides">
      <span className="keyboard-hint">← → navegar <span>·</span> N roteiro <span>·</span> G visão geral</span>
      <div className="pager"><button onClick={() => go(Math.max(1, current - 1))} disabled={current === 1} aria-label="Slide anterior"><ArrowLeft size={20} /></button><span aria-live="polite">{String(current).padStart(2, '0')} <span>/ {count}</span></span><button onClick={() => go(Math.min(count, current + 1))} disabled={current === count} aria-label="Próximo slide"><ArrowRight size={20} /></button></div>
      <button onClick={() => { setClean(v => !v); }} className="quiet-button" aria-label="Alternar controles"><Maximize size={17} /></button>
      <div className="progress-track"><div style={{ width: `${current / count * 100}%` }} /></div>
    </nav>
    {clean && <button className="exit-present no-print" onClick={() => { setClean(false); document.exitFullscreen?.().catch(() => {}); }} aria-label="Sair da apresentação"><X size={20} /></button>}
    {overview && <div className="overview no-print" role="dialog" aria-modal="true" aria-label="Visão geral dos slides"><div className="overview-head"><h2>Visão geral <span>{count} slides</span></h2><button onClick={() => setOverview(false)} aria-label="Fechar visão geral"><X size={24} /></button></div><nav className="overview-modules" aria-label="Ir ao módulo">{modules.slice(1).map((module, index) => <button key={module.name} onClick={() => { const opening = slides.find(slide => slide.module === index + 1); if (opening) go(opening.id); setOverview(false); }}>Módulo {index + 1} · {module.short}</button>)}</nav><nav className="course-index" aria-label="Ir à seção">{sectionLinks.filter(s => s.module === active.module).map(s =>
      <button type="button" key={s.id} onClick={() => { go(s.id); setOverview(false); }}>{/^\d/.test(s.section) ? `${s.section} · ${s.title}` : s.title}</button>
    )}</nav><div className="overview-grid">{slides.map(s => <button key={s.id} className={current === s.id ? 'selected' : ''} onClick={() => { go(s.id); setOverview(false); }}><span>{String(s.id).padStart(2, '0')}</span><strong>{s.title}</strong></button>)}</div></div>}
  </div>;
}
