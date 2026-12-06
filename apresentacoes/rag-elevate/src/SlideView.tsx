import { useId, type ReactNode } from 'react';
import { ArrowRight, BookOpen, Braces, ChartNoAxesColumn, CircleCheck, Clock3, Database, ExternalLink, FileText, GraduationCap, Layers, MessageSquare, Scissors, Search, UsersRound } from 'lucide-react';
import { deck, modules, type Slide } from './content/deck';
import { byId, corpus, fuse, retryRankings } from './content/payment';
import { Demonstration, isDemonstration } from './Demonstration';

const icons = { file: FileText, search: Search, database: Database, layers: Layers, message: MessageSquare, chart: ChartNoAxesColumn, check: CircleCheck, clock: Clock3, scissors: Scissors };
type IconName = keyof typeof icons;
const site = 'https://www.linkedin.com/in/rrdls/';
const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;
const getModuleName = (mod: number) => `Módulo ${String(mod).padStart(2, '0')}`;

function TechLeadsLogo() {
  return <div className="tlc-logo"><img src={asset('tech-leads-club.png')} alt="Tech Leads Club" width="643" height="122" /></div>;
}

function Frame({ slide, total, children }: { slide: Slide; total: number; children: ReactNode }) {
  const { module: index, section, reference } = slide;
  return <article className={`slide rag-slide kind-${slide.kind}`} data-slide={slide.id} data-kind={slide.kind} data-module={index} aria-label={`Slide ${slide.id}: ${slide.title}`}>
    <div className="slide-header"><span><i />Elevate <b>· Tech Leads Club</b></span><span>{index > 0 ? `${getModuleName(index)} · ${modules[index].short}` : 'Aula de RAG'}</span></div>
    {children}
    <footer className="slide-footer"><div>{section && <span>{section} · </span>}{reference ? <a href={reference.url} target="_blank" rel="noreferrer">{reference.label} ↗</a> : index > 0 ? modules[index].name : 'Renato Ramos · Elevate'}</div><span>{String(slide.id).padStart(2, '0')} / {total}</span></footer>
  </article>;
}

function Panel({ item, active = false }: { item: string[]; active?: boolean }) {
  const [name, detail, icon = 'file'] = item;
  const Icon = icons[icon as IconName] ?? FileText;
  return <div className={`lesson-node${active ? ' node-active' : ''}`} data-panel>
    <Icon size={40} strokeWidth={1.65} aria-hidden="true" />
    <h3>{name}</h3>
    <p>{detail}</p>
  </div>;
}

function Flow({ items }: { items: string[][] }) {
  return <div className="lesson-flow">
    {items.map((item, index) => <div className="flow-slot" key={item[0]}>
      <Panel item={item} active={index === items.length - 1} />
      {index < items.length - 1 && <ArrowRight size={28} aria-hidden="true" className="node-arrow" />}
    </div>)}
  </div>;
}

function Table({ items }: { items: string[][] }) {
  const [headers, ...rows] = items;
  return <table className="lesson-table"><thead><tr>{headers.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map(([label, ...values]) => <tr key={label}><th scope="row">{label}</th>{values.map((value, index) => <td key={index}>{value}</td>)}</tr>)}</tbody>
  </table>;
}

function Agenda() {
  return <div className="agenda-list">{modules.slice(1).map((mod, index) => {
    const start = deck.find(slide => slide.module === index + 1)?.id;
    return <a key={mod.name} href={`#slide=${start}`}><span className="agenda-index">0{index + 1}</span><span><strong>{mod.name}</strong><small>{mod.topics.join(' · ')}</small></span><b>{mod.minutes} min</b><ArrowRight size={25} aria-hidden="true" /></a>;
  })}</div>;
}

function Architecture() {
  const arrow = useId();
  return <div className="architecture">
    <h3>01 · Ingestão e indexação</h3>
    <Flow items={[
      ['Fontes', 'Documentos e metadados', 'file'],
      ['Preparação', 'Parsing e divisão em trechos', 'scissors'],
      ['Representação', 'Vetores dos trechos', 'chart'],
      ['Índice', 'Vetores ligados ao texto e à origem', 'database'],
    ]} />
    <div className="index-link">
      <h3>02 · Recuperação e geração</h3>
      <svg viewBox="0 0 1488 78" aria-hidden="true">
        <defs><marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor" /></marker></defs>
        <path d="M 1302 0 V 38 H 536 V 75" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="8 5" markerEnd={`url(#${arrow})`} />
        <text x="919" y="25" textAnchor="middle" fill="currentColor">Índice consultado na recuperação</text>
      </svg>
    </div>
    <Flow items={[
      ['Pergunta', 'Entrada do usuário', 'message'],
      ['Recuperação', 'Busca e ranqueia trechos', 'search'],
      ['Augmentação', 'Monta pergunta e evidências', 'layers'],
      ['Geração', 'Produz a resposta', 'check'],
    ]} />
  </div>;
}

function BranchConnector({ merge = false }: { merge?: boolean }) {
  const arrow = useId();
  return <svg className="branch-connector" viewBox="0 0 56 306" aria-hidden="true">
    <defs><marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="currentColor" /></marker></defs>
    {merge ? <><path d="M1 73 H27 V233 H1" /><path d="M27 153 H55" markerEnd={`url(#${arrow})`} /></> :
      <><path d="M1 153 H27 V73 H55" markerEnd={`url(#${arrow})`} /><path d="M27 153 V233 H55" markerEnd={`url(#${arrow})`} /></>}
  </svg>;
}

function Hybrid() {
  return <div className="hybrid-graph">
    <Panel item={['Consulta', 'Código técnico e descrição do problema', 'message']} />
    <BranchConnector />
    <div className="hybrid-branches">
      <Panel item={['Busca lexical', 'Ranking por correspondência de termos', 'search']} />
      <Panel item={['Busca semântica', 'Ranking por proximidade vetorial', 'layers']} />
    </div>
    <BranchConnector merge />
    <Panel item={['Fusão', 'Uma lista ordenada para a seleção', 'check']} active />
  </div>;
}

function Rrf() {
  const ranks = fuse(retryRankings);
  return <div className="rrf-content">
    <div className="equation"><code>RRF(d) = soma de 1 / (c + posição)</code><span>Uma contribuição por ranking que contém d · posições começam em 1 · c = 60 neste exemplo</span></div>
    <div className="rrf-lists">
      {retryRankings.map((list, index) => <div key={index} className="rank-list"><h3>{index === 0 ? 'Ranking lexical' : 'Ranking semântico'}</h3>{list.map((id, rank) => <p key={id}><code>{rank + 1}º · {id}</code><span>{byId.get(id)?.title}</span></p>)}</div>)}
      <div className="rank-list node-active"><h3>Ranking híbrido</h3>{ranks.map(([id, score]) => <p key={id}><code>{id}</code><span>{score.toFixed(5).replace('.', ',')}</span></p>)}</div>
    </div>
    <p className="notice">Rankings de entrada hipotéticos. Para D1, 1/63 + 1/61 ≈ 0,03227.</p>
  </div>;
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
  const items = slide.items ?? [];
  if (isDemonstration(slide.kind)) return <Demonstration name={slide.kind} />;
  switch (slide.kind) {
    case 'agenda': return <Agenda />;
    case 'flow':
    case 'closing': return <Flow items={items} />;
    case 'compare': return <div className="lesson-compare">{items.map((item, index) => <Panel key={item[0]} item={item} active={index === 1} />)}</div>;
    case 'question': return <><blockquote className="lesson-question">{slide.lead}</blockquote><div className="lesson-bands">{items.map(([label, line]) => <p key={label}><strong>{label}</strong><span>{line}</span></p>)}</div></>;
    case 'bands':
    case 'exercise': return <div className="lesson-bands">{items.map(([label, line], index) => <p key={label}><small>{String(index + 1).padStart(2, '0')}</small><strong>{label}</strong><span>{line}</span></p>)}</div>;
    case 'table': return <Table items={items} />;
    case 'code': return <pre className="lesson-code"><code>{items[0].join('\n')}</code></pre>;
    case 'bars': {
      const max = Math.max(...items.map(([, value]) => Number(value)));
      return <div className="lesson-bars">{items.map(([label, value]) => <div key={label}><div className="bar-label"><strong>{label}</strong><code>{Number(value).toLocaleString('pt-BR')} tokens</code></div><div className="bar-track"><div style={{ width: `${100 * Number(value) / max}%` }} /></div></div>)}</div>;
    }
    case 'position': return <div className="position-figure"><h3>Mesma evidência em posições diferentes</h3>{[0, 3, 6].map((highlight, index) => <div className="position-line" key={highlight}><strong>{['Início', 'Meio', 'Fim'][index]}</strong><div>{Array.from({ length: 7 }, (_, item) => <span key={item} className={item === highlight ? 'evidence-chunk' : ''}>{item === highlight ? 'Evidência' : 'Trecho'}</span>)}</div></div>)}</div>;
    case 'architecture': return <Architecture />;
    case 'hybrid': return <Hybrid />;
    case 'bmformula': return <BmFormula />;
    case 'rrf': return <Rrf />;
    case 'corpus': return <Table items={[['ID', 'Trecho fictício', 'Serviço · versão'], ...corpus.map(chunk => [chunk.id, chunk.text, `${chunk.service} · ${chunk.version}`])]} />;
    default: throw new Error(`Slide sem layout: ${slide.kind}`);
  }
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
  const split = slide.title.lastIndexOf(' ');
  return <Frame slide={slide} total={total}>
    <h1 className="slide-title">{slide.title.slice(0, split)} <em>{slide.title.slice(split + 1)}</em></h1>
    <div className="slide-body lesson-body">
      {slide.kind !== 'question' && <p className="lesson-lead">{slide.lead}</p>}
      <SlideBody slide={slide} />
      {slide.takeaway && <p className="notice">{slide.takeaway}</p>}
    </div>
  </Frame>;
}
