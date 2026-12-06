import type { ReactNode } from 'react';
import { ArrowRight, BookOpen, Braces, ExternalLink, GraduationCap, UsersRound } from 'lucide-react';
import { deck, modules, type Slide } from './content/deck';
import { SourceBlocks } from './SourceBlocks';

const site = 'https://www.linkedin.com/in/rrdls/';
const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;
const getModuleName = (mod: number) => `Módulo ${String(mod).padStart(2, '0')}`;

function TechLeadsLogo() {
  return <div className="tlc-logo"><img src={asset('tech-leads-club.png')} alt="Tech Leads Club" width="643" height="122" /></div>;
}

function Frame({ slide, total, children }: { slide: Slide; total: number; children: ReactNode }) {
  const { module: index, section, reference } = slide;
  return <article id={`slide=${slide.id}`} className={`slide rag-slide kind-${slide.kind}${slide.course ? " course-slide" : ""}`} data-slide={slide.id} data-kind={slide.kind} data-module={index} aria-label={`Slide ${slide.id}: ${slide.title}`}>
    <div className="slide-header"><span><i />Elevate <b>· Tech Leads Club</b></span><span>{index > 0 ? `${getModuleName(index)} · ${modules[index].short}` : 'Aula de RAG'}</span></div>
    {children}
    <footer className="slide-footer"><div>{section && <span>{section} · </span>}{slide.course?.totalParts && slide.course.totalParts > 1 ? <span>{slide.course.part}/{slide.course.totalParts} · </span> : null}{reference ? <a href={reference.url} target="_blank" rel="noreferrer">{reference.label} ↗</a> : index > 0 ? modules[index].name : 'Renato Ramos · Elevate'}</div><span>{String(slide.id).padStart(2, '0')} / {total}</span></footer>
  </article>;
}

function Agenda() {
  return <div className="agenda-list">{modules.slice(1).map((mod, index) => {
    const start = deck.find(slide => slide.module === index + 1)?.id;
    return <a key={mod.name} href={`#slide=${start}`}><span className="agenda-index">0{index + 1}</span><span><strong>{mod.name}</strong><small>{mod.topics.join(' · ')}</small></span><b>{mod.minutes} min</b><ArrowRight size={25} aria-hidden="true" /></a>;
  })}</div>;
}

export function SlideView({ slide, total, state, update }: { slide: Slide; total: number; state?: Record<string, unknown>; update?: (key: string, next: unknown) => void }) {
  if (slide.course) {
    const course = slide.course;
    const split = slide.title.lastIndexOf(' ');
    return <Frame slide={slide} total={total}>
      <h1 className="slide-title">{split === -1 ? <em>{slide.title}</em> : <>{slide.title.slice(0, split)} <em>{slide.title.slice(split + 1)}</em></>}</h1>
      <div className="slide-body">
        {course.subtopics?.length ? <ul className="course-subtopics">{course.subtopics.map(item => <li key={item}>{item}</li>)}</ul> : null}
        <SourceBlocks module={slide.module} blocks={course.blocks} columnBreak={course.columnBreak} label={slide.title} state={state} update={update} />
      </div>
    </Frame>;
  }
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
  if (slide.kind === 'agenda') return <Frame slide={slide} total={total}>
    <h1 className="slide-title">O percurso da <em>aula</em></h1>
    <div className="slide-body lesson-body"><p className="lesson-lead">{slide.lead}</p><Agenda /></div>
  </Frame>;
  throw new Error(`Layout ausente para ${slide.kind}`);
}
