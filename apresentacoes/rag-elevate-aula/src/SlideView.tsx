import type { ReactNode } from 'react';
import { ArrowRight, BookOpen, Braces, ExternalLink, GraduationCap, UsersRound } from 'lucide-react';
import { deck, modules, type Slide } from './content/deck';
import { Demonstration, isDemonstration } from './Demonstration';

const site = 'https://www.linkedin.com/in/rrdls/';
const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;
const getModuleName = (mod: number) => `Módulo ${String(mod).padStart(2, '0')}`;

function TechLeadsLogo() {
  return <div className="tlc-logo"><img src={asset('tech-leads-club.png')} alt="Tech Leads Club" width="643" height="122" /></div>;
}

function Frame({ slide, total, children }: { slide: Slide; total: number; children: ReactNode }) {
  const { module: index, section, reference } = slide;
  return <article className={`slide rag-slide kind-${slide.kind}`} data-slide={slide.id} data-kind={slide.kind} data-module={index} data-section={section} data-source-blocks={slide.refs?.join(",")} aria-label={`Slide ${slide.id}: ${slide.title}`}>
    <div className="slide-header"><span><i />Elevate <b>· Tech Leads Club</b></span><span>{index > 0 ? `${getModuleName(index)} · ${modules[index].short}` : 'Aula de RAG'}</span></div>
    {children}
    <footer className="slide-footer"><div>{section && <span>{section} · </span>}{reference ? <a href={reference.url} target="_blank" rel="noreferrer">{reference.label} ↗</a> : index > 0 ? modules[index].name : 'Renato Ramos · Elevate'}</div><span>{String(slide.id).padStart(2, '0')} / {total}</span></footer>
  </article>;
}

function Agenda() {
  return <div className="agenda-list">{modules.slice(1).map((mod, index) => {
    const start = deck.find(slide => slide.module === index + 1)?.id;
    return <a key={mod.name} href={`#slide=${start}`}><span className="agenda-index">0{index + 1}</span><span><strong>{mod.name}</strong><small>{mod.topics.join(' · ')}</small></span><b>{mod.minutes} min</b><ArrowRight size={25} aria-hidden="true" /></a>;
  })}</div>;
}

function BmFormula() {
  return <div className="bm-formula">
    <div className="equation">
      <div className="fraction-row"><span>BM25(q, d) = Σ IDF(t) ×</span><span className="fraction"><span>f(t, d) (k<sub>1</sub> + 1)</span><span>f(t, d) + k<sub>1</sub> (1 − b + b × |d| / avgdl)</span></span></div>
      <p>Some os termos t da consulta q. f é frequência, |d| é comprimento e avgdl é o comprimento médio.</p>
    </div>
    <div className="equation">
      <div className="fraction-row"><span>IDF(t) = ln(1 +</span><span className="fraction"><span>N − df(t) + 0,5</span><span>df(t) + 0,5</span></span><span>)</span></div>
      <p>N é o número de documentos. df(t) conta os documentos que contêm t.</p>
    </div>
    <p className="notice">k<sub>1</sub> controla a saturação da frequência. b controla a normalização pelo comprimento.</p>
  </div>;
}

function SlideBody({ slide }: { slide: Slide }) {
  if (slide.scene) return slide.scene;
  if (isDemonstration(slide.kind)) return <Demonstration name={slide.kind} />;
  if (slide.kind === 'agenda') return <Agenda />;
  if (slide.kind === 'bmformula') return <BmFormula />;
  throw new Error(`Slide sem composição: ${slide.kind}`);
}

export function SlideView({ slide, total }: { slide: Slide; total: number }) {
  if (slide.kind === 'cover') return <Frame slide={slide} total={total}>
    <div className="opening-cover">
      <span className="opening-label">Aula do Elevate</span>
      <h1>Retrieval-Augmented<br /><em>Generation</em></h1>
      <p>Da preparação dos dados à recuperação de evidências</p>
      <div className="opening-author"><strong>Renato Ramos</strong><span>Pesquisador de Inteligência Artificial</span></div>
      <TechLeadsLogo />
    </div>
  </Frame>;
  if (slide.kind === 'profile') return <Frame slide={slide} total={total}>
    <div className="profile-layout"><div className="profile-copy">
      <span className="opening-label">Sobre mim</span>
      <h1>Renato <em>Ramos</em></h1>
      <p className="profile-role">Pesquisador de Inteligência Artificial</p>
      <div className="profile-affiliation"><GraduationCap size={35} aria-hidden="true" /><span>Mestrando em Ciência da Computação<br /><strong>Universidade Federal de Santa Catarina (UFSC)</strong></span></div>
      <div className="profile-affiliation"><Braces size={33} aria-hidden="true" /><span>Processamento de Linguagem Natural (PLN)<br /><strong>Grandes modelos de linguagem (LLMs)</strong></span></div>
      <div className="profile-affiliation"><UsersRound size={34} aria-hidden="true" /><span>Integrante do grupo de IA <strong>· Tech Leads Club</strong></span></div>
      <a className="profile-linkedin" href={site} target="_blank" rel="noreferrer"><ExternalLink size={25} aria-hidden="true" />linkedin.com/in/rrdls</a>
    </div><div className="profile-image-frame">
      <div className="profile-image-decoration" />
      <img src={asset('instructor.png')} alt="Retrato de Renato Ramos" className="profile-image" width="400" height="400" />
      <span className="profile-image-rule" />
    </div></div>
  </Frame>;
  if (slide.kind === 'divider') {
    const mod = modules[slide.module];
    return <Frame slide={slide} total={total}><section className="module-opening">
      <div className="module-mark"><BookOpen size={30} aria-hidden="true" /><span>{getModuleName(slide.module)} de 04</span><span>{mod.minutes} min previstos</span></div>
      <h1>{mod.name}</h1>
      <p>{slide.lead}</p>
      <ul>{mod.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
    </section></Frame>;
  }
  const split = Math.max(0, slide.title.lastIndexOf(' '));
  return <Frame slide={slide} total={total}>
    <h1 className="slide-title">{split > 0 && <>{slide.title.slice(0, split)} </>}<em>{slide.title.slice(split > 0 ? split + 1 : 0)}</em></h1>
    <div className="slide-body lesson-body">
      {slide.kind !== 'question' && <p className="lesson-lead">{slide.lead}</p>}
      <SlideBody slide={slide} />
      {slide.takeaway && <p className="notice">{slide.takeaway}</p>}
    </div>
  </Frame>;
}
