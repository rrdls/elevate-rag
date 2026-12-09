import {
  ArrowRight, BookOpen, BrainCircuit, Braces, ChartBar, Database, ExternalLink, Files,
  GraduationCap, Network, Search, type LucideIcon, UsersRound,
} from 'lucide-react';
import { useState } from 'react';
import { LessonIndex, withSectionOpenings } from './Series';
import type { CoursePage, CourseSlide } from './types';
import { moduleOne, moduleOneLessons, moduleOneSource } from './module-01';
import { module02 } from './module-02';
import { module03 } from './module-03';
import { module04 } from './module-04';
import { module05 } from './module-05';
import { module06 } from './module-06';
import { module07 } from './module-07';

const modules: readonly (readonly [string, LucideIcon, boolean?])[] = [
  ['Fundamentos de LLMs',BrainCircuit], ['Arquitetura RAG: do contexto à resposta',Network],
  ['Ingestão, Parsing e Chunking',Files], ['Embeddings, representação e mecanismos de busca',Database],
  ['Retrieval e Estratégias de Recuperação',Search],
  ['Arquiteturas Avançadas',Network,true],
  ['Avaliação de Sistemas RAG',ChartBar,true],
];

const asset = (name: string) => `${import.meta.env.BASE_URL}elevate/${name}`;
function Cover() {
  return <div className="e-cover">
    <span className="e-kicker">Aula 11 · Turma 3</span>
    <p className="e-cover-title">Retrieval-Augmented<br/><em>Generation (RAG)</em></p>
    <div className="e-logo"><img src={asset('tech-leads-club.png')} alt="Tech Leads Club" width="643" height="122"/></div>
  </div>;
}

function Profile() {
  return <div className="profile-layout e-profile">
    <div className="profile-copy">
      <span className="e-kicker">Sobre mim</span>
      <p className="e-profile-name">Renato <em>Ramos</em></p>
      <p className="e-profile-role">Pesquisador de Inteligência Artificial</p>
      <div className="profile-affiliation"><GraduationCap size={34} aria-hidden/><span>Mestrando em Ciência da Computação<br/><strong>Universidade Federal de Santa Catarina (UFSC)</strong></span></div>
      <div className="profile-affiliation"><Braces size={33} aria-hidden/><span>Processamento de Linguagem Natural (PLN)<br/><strong>Grandes modelos de linguagem (LLMs)</strong></span></div>
      <div className="profile-affiliation"><UsersRound size={33} aria-hidden/><span>Integrante do grupo de IA <strong>· Tech Leads Club</strong></span></div>
      <a className="profile-linkedin" href="https://www.linkedin.com/in/rrdls/" target="_blank" rel="noreferrer"><ExternalLink size={25} aria-hidden/>linkedin.com/in/rrdls</a>
    </div>
    <div className="e-portrait"><img src={asset('instructor.png')} alt="Retrato de Renato Ramos" width="400" height="400"/></div>
  </div>;
}

function Agenda() {
  const [expanded,setExpanded] = useState<number | null>(null);
  const entries = modules.map(([title,Icon,complementary],index)=>{
    const number = index+1;
    const opening = deck.find(slide=>(slide.module ?? 1)===number && slide.layout==='opening');
    return { title, Icon, number, complementary, lessons:opening?.lessons ?? [], href:number===1?'#slide=4':`#modulo=${number}` };
  });
  return <>
    <ol className="e-agenda e-live">
      {entries.map(({title,Icon,number,complementary,lessons,href})=>{
        const isOpen = expanded===number;
        const panel = `e-agenda-module-${number}`;
        return <li key={number} data-complementary={complementary}>
          <div className="e-agenda-row">
            <button type="button" className="e-agenda-toggle"
              aria-controls={panel} aria-expanded={isOpen} aria-label={complementary?`${title} · módulo complementar`:undefined}
              onClick={()=>setExpanded(isOpen?null:number)}>
              <span>{String(number).padStart(2,'0')}</span><Icon size={30} strokeWidth={1.65} aria-hidden/>
              <strong>{title}</strong>
            </button>
            <a className="e-agenda-module" href={href} aria-label={`Abrir módulo: ${title}`}>
              <ArrowRight size={27} aria-hidden/>
            </a>
          </div>
          <div className="e-agenda-panel" id={panel} hidden={!isOpen}>
            <LessonIndex lessons={lessons} mode="agenda"/>
          </div>
        </li>;
      })}
    </ol>
    <div className="e-paper">
      <ol className="e-agenda-print">{entries.map(({title,Icon,number,complementary,lessons,href})=>
        <li key={number} data-complementary={complementary}>
          <h3><a href={href}><Icon size={24} aria-hidden/>{String(number).padStart(2,'0')} · {title}</a></h3>
          <LessonIndex lessons={lessons} mode="print"/>
        </li>
      )}</ol>
    </div>
  </>;
}

function ModuleOpening() {
  return <div className="e-opening">
    <p className="e-kicker"><BookOpen size={28} aria-hidden/> Módulo 01</p>
    <p className="e-opening-title">Fundamentos de <em>LLMs</em></p>
    <p className="e-opening-lead">Como o modelo usa padrões aprendidos e o contexto atual para gerar uma resposta token a token.</p>
    <LessonIndex lessons={moduleOneLessons}/>
  </div>;
}

export const opening: CoursePage[] = [
  {title:'Retrieval-Augmented Generation (RAG)',layout:'cover',body:<Cover/>,notes:'Apresente a trilha de RAG do Elevate.'},
  {title:'Renato Ramos',layout:'profile',body:<Profile/>,notes:'Apresente sua atuação em PLN, LLMs e no grupo de IA do Tech Leads Club.'},
  {title:'Percurso do curso',accent:'curso',layout:'index',body:<Agenda/>,notes:'Mostre a sequência da trilha. Os módulos marcados em âmbar são complementares para o tempo de aula disponível.'},
  {title:'Fundamentos de LLMs',layout:'opening',body:<ModuleOpening/>,source:moduleOneSource,lessons:moduleOneLessons,notes:'O primeiro módulo apresenta o funcionamento de LLMs, a janela de contexto e as principais limitações do modelo.'},
];

export const deck: CourseSlide[] = withSectionOpenings([...opening, ...moduleOne, ...module02, ...module03, ...module04, ...module05, ...module06, ...module07]).map((slide,index)=>({...slide,id:index+1}));
