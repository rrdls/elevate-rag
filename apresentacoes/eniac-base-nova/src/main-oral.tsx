import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, BookOpen, Download, Presentation } from 'lucide-react';
import script from '../compacta/ROTEIRO-ORAL-SEM-LIMITE.md?raw';
import scriptUrl from '../compacta/ROTEIRO-ORAL-SEM-LIMITE.md?url';
import './oral-page.css';

// Render the approved source directly: no second editable copy of the speech.
const [preamble, ...blocks] = script.trim().split(/\n(?=## )/);
const [title, ...introduction] = preamble.trim().split(/\n\s*\n/);
const sections = blocks.map(block => {
  const headingEnd = block.indexOf('\n');
  const heading = headingEnd === -1 ? block.trim() : block.slice(0, headingEnd).trim();
  const speech = headingEnd === -1 ? '' : block.slice(headingEnd + 1).trim();
  const match = heading.match(/^## (\d{2}) — (.+)$/);
  if (!match) throw new Error(`Título de roteiro não reconhecido: ${heading}`);
  const paragraphs = speech ? speech.split(/\n\s*\n/) : [];
  return { number: match[1], title: match[2], paragraphs, id: `fala-${match[1]}` };
});

function Index() {
  return <nav aria-label="Índice do roteiro">{sections.map(section =>
    <a key={section.id} href={`#${section.id}`}><span>{section.number}</span>{section.title}</a>
  )}</nav>;
}

function OralPage() {
  return <>
    <a className="oral-skip" href="#conteudo">Ir para o roteiro</a>
    <header className="oral-header">
      <a className="oral-brand" href="#inicio"><BookOpen size={23} aria-hidden="true" />ENIAC <span>· Roteiro oral</span></a>
      <div className="oral-actions">
        <a href={scriptUrl} download="ROTEIRO-ORAL-SEM-LIMITE.md" aria-label="Baixar roteiro oral em Markdown"><Download size={18} aria-hidden="true" /><span>Baixar texto</span></a>
        <a href="./eniac-12min.html" target="_blank" rel="noopener noreferrer"><Presentation size={18} aria-hidden="true" /><span>Apresentação</span></a>
      </div>
    </header>
    <div className="oral-layout" id="inicio">
      <aside className="oral-sidebar"><p className="oral-eyebrow">Índice · {sections.length} telas</p><Index /></aside>
      <main className="oral-reader" id="conteudo">
        <div className="oral-intro">
          <p className="oral-eyebrow">Preparação da apresentação · sem limite de tempo</p>
          <h1>{title.replace(/^# /, '')}</h1>
          {introduction.map((p, i) => <p key={i}>{p}</p>)}
          <details className="oral-mobile-index"><summary>Ir para uma tela</summary><Index /></details>
        </div>
        {sections.map(section => <section className="oral-section" id={section.id} key={section.id} aria-labelledby={`titulo-${section.number}`}>
          <div className="oral-section-meta"><span className="oral-eyebrow">Slide {section.number}</span><a href={`./eniac-12min.html#slide=${Number(section.number)}`} target="_blank" rel="noopener noreferrer">Ver slide <ArrowUpRight size={17} aria-hidden="true" /></a></div>
          <h2 id={`titulo-${section.number}`}>{section.title}</h2>
          <div className="oral-speech">{section.paragraphs.map((p, i) => p.startsWith('*') && p.endsWith('*')
            ? <p className="oral-cue" key={i}><em>{p.slice(1, -1)}</em></p>
            : <p key={i}>{p}</p>)}</div>
        </section>)}
        <footer className="oral-footer"><a href="#inicio">Voltar ao início ↑</a><span>As notas da tecla N continuam na versão curta.</span></footer>
      </main>
    </div>
  </>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><OralPage /></React.StrictMode>);
