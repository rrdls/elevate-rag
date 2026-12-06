import { createElement, Fragment, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowDown, ArrowRight, ArrowRightLeft, BookOpen, Bot, Braces, Brain, Building2, CalendarClock,
  Check, ChevronLeft, ChevronRight, CircleAlert, CircleCheck, Clipboard, Cloud, Code, CodeXml,
  Database, FileCheck, FileCode, FileText, Fingerprint, FlaskConical, GitBranch, Globe,
  Headset, Layers, Link2, LockKeyhole, MessageSquareWarning, Minus, MoveHorizontal, Network,
  Repeat, RotateCcw, Ruler, Scale, Scissors, Search, Server, TriangleAlert, Unlink, User, X,
} from 'lucide-react';
import katex from 'katex';
import { evaluateModule, sourceModules, sourceNode } from './content/course-source';
import { nodeText, type BlockRef, type ModuleSource, type SourceNode, type SourceValue } from './content/source-types';

const assets = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;
const svgElements = new Set(['circle', 'ellipse', 'g', 'line', 'path', 'polygon', 'rect', 'text']);
const icons = {
  'arrow-down': ArrowDown, 'arrow-right': ArrowRight, 'arrow-right-left': ArrowRightLeft,
  'book-open': BookOpen, bot: Bot, braces: Braces, brain: Brain, 'building-2': Building2,
  'calendar-clock': CalendarClock, check: Check, 'chevron-left': ChevronLeft, 'chevron-right': ChevronRight,
  'alert-circle': CircleAlert, 'check-circle': CircleCheck, copy: Clipboard, cloud: Cloud,
  code: Code, 'code-xml': CodeXml, database: Database, 'file-check': FileCheck, 'file-code': FileCode,
  file: FileText, 'file-text': FileText, fingerprint: Fingerprint, 'flask-conical': FlaskConical,
  'git-branch': GitBranch, github: GitBranch, globe: Globe, headset: Headset, layers: Layers, link: Link2,
  'lock-keyhole': LockKeyhole, 'message-square-warning': MessageSquareWarning, minus: Minus,
  'move-horizontal': MoveHorizontal, network: Network, repeat: Repeat, 'rotate-ccw': RotateCcw,
  ruler: Ruler, scale: Scale, scissors: Scissors, search: Search, server: Server,
  'alert-triangle': TriangleAlert, unlink: Unlink, user: User, x: X,
};
const palette: Record<string, string> = {
  primary: '#0f766e', secondary: '#2563eb', neutral: '#475569', success: '#0f766e',
  warning: '#92400e', danger: '#b91c1c', info: '#1d4ed8', muted: '#526476',
  surface: '#f8fafc', background: '#fff', accent: '#0f766e', inverse: '#fff',
};
const surfaces: Record<string, string> = {
  'bg-accent': '#e7f1f1', 'bg-secondary': '#f1f5f9', 'bg-primary': '#fff',
  muted: '#f4f7f9', secondary: '#f1f5f9', surface: '#f8fafc', 'accent-soft': '#e7f1f1',
  info: '#eef4fe', success: '#e7f1f1', warning: '#fff5dc', danger: '#fef2f2',
};
const color = (value: unknown) => typeof value === 'string' ? palette[value] ?? (/^(#[\da-f]{3,8}|rgba?\(|currentColor$|transparent$)/i.test(value) ? value : undefined) : undefined;
const background = (value: unknown) => typeof value === 'string' ? surfaces[value] ?? color(value) : undefined;
const dimension = (value: unknown) => typeof value === 'string' && /^\d+(?:\.\d+)?(?:%|px)$/.test(value) ? value : typeof value === 'number' ? value : undefined;
const link = (u: unknown) => typeof u === 'string' && /^https?:\/\//i.test(u) ? u : undefined;
const getOptions = (v: unknown) => Array.isArray(v) ? v as { label: string; value: string }[] : [];
const styleOf = (node: SourceNode): CSSProperties => {
  const p = node.props;
  const base: CSSProperties = { color: color(p.color), textAlign: p.textAlign === 'center' ? 'center' : p.textAlign === 'end' ? 'right' : undefined };
  if (!['row', 'grid', 'box', 'pressable'].includes(node.name)) return base;
  return { ...base,
    gap: typeof p.gap === 'number' ? p.gap * 5 : undefined,
    alignItems: p.align === 'center' ? 'center' : p.align === 'start' ? 'flex-start' : undefined,
    justifyContent: p.justify === 'center' ? 'center' : p.justify === 'between' ? 'space-between' : undefined,
    flexWrap: p.wrap === 'wrap' ? 'wrap' : undefined,
    flex: typeof p.flex === 'number' ? p.flex : undefined,
    padding: typeof p.padding === 'number' ? p.padding * 4 : undefined,
    border: p.border === true ? '1px solid var(--line)' : undefined,
    borderRadius: p.radius === 'full' ? 999 : p.radius ? 9 : undefined,
    width: dimension(p.width ?? p.size),
    height: dimension(p.height ?? p.size),
    backgroundColor: background(p.background),
    gridTemplateColumns: node.name === 'grid' ? `repeat(${Math.min(4, Number(p.columns) || 2)}, minmax(0, 1fr))` : undefined,
  };
};

type Context = { source: ModuleSource; path: string; svg?: boolean; label?: string; ref?: BlockRef; root?: boolean };
const interactiveLabels: Record<string, string> = {
  'slider': 'Parâmetro', input: 'Valor numérico', select: 'Opções', 'segmented-control': 'Estado',
};
const inLine = new Set(['bold', 'italic', 'code', 'link', 'cite', 'math']);

function reference(n: SourceNode, context: Context) {
  const r = context.source.resolutions[String(n.props.__resolutionId)];
  if (n.name === 'link') return <a href={link(n.props.url ?? r?.url)} target="_blank" rel="noreferrer">{nodeText(n) || r?.title}</a>;
  if (n.name === 'cite') {
    const list = r?.items?.filter(item => link(item.url)) ?? [];
    if (list.length) return <cite>{list.map((item, i) => <a key={i} href={link(item.url)} target="_blank" rel="noreferrer">{item.title || 'Fonte'} ↗</a>)}</cite>;
    return r?.url ? <cite><a href={link(r.url)} target="_blank" rel="noreferrer">{r.title ?? 'Fonte'} ↗</a></cite> : null;
  }
  return <>{r?.images?.map(item => <figure className="source-photo" key={item.file}><img src={assets(item.file)} alt={item.title} /><figcaption><a href={link(item.url)} target="_blank" rel="noreferrer">{item.title || 'Ilustração da referência'} ↗</a></figcaption></figure>)}</>;
}

function codeBlock(n: SourceNode, ctx: Context) {
  const snippet = ctx.source.snippets[ctx.source.widgets[String(n.props.invocationId)]];
  if (!snippet) throw new Error('Bloco da fonte sem conteúdo');
  if (snippet.image) return <figure className="source-diagram"><img src={assets('curso/' + snippet.image)} alt={ctx.label ?? 'Diagrama do curso'} /></figure>;
  const lines = snippet.text.split('\n');
  const [from, to] = ctx.ref?.lines ?? [0, lines.length];
  return <div className="source-code">
    <div className="source-code-label">{snippet.language}{from > 0 || to < lines.length ? ` · linhas ${from + 1}–${to}` : ''}</div>
    <pre><code>{lines.slice(from, to).join('\n')}</code></pre>
  </div>;
}

function group(children: SourceValue[], ctx: Context, topLevel = false): ReactNode[] {
  let label = ctx.label;
  return children.map((child, index) => {
    const current = { ...ctx, path: `${ctx.path}-${index}`, label, ref: undefined, root: topLevel };
    if (typeof child === 'object' && !ctx.svg) {
      if (child.name === 'label' || (child.name === 'row' && child.children.some(item => typeof item === 'object' && item.name === 'label'))) {
        label = nodeText(child).trim();
      }
    }
    return <Fragment key={current.path}>{renderValue(child, current)}</Fragment>;
  });
}

function control(n: SourceNode, ctx: Context) {
  const p = n.props;
  const change = typeof p.onChange === 'function' ? p.onChange as (value: unknown) => void : () => {};
  const click = typeof p.onClick === 'function' ? p.onClick as () => void : () => {};
  const a11y = ctx.label || interactiveLabels[n.name] || 'Controle';
  if (n.name === 'slider') return <input type="range" aria-label={a11y} min={Number(p.min)} max={Number(p.max)} step={Number(p.step || 1)} value={Number(p.value)} onChange={e => change(e.currentTarget.valueAsNumber)} />;
  if (n.name === 'input') return <input type={p.inputType === 'number' ? 'number' : 'text'} aria-label={a11y} value={String(p.value ?? '')} onChange={e => change(e.currentTarget.value)} />;
  if (n.name === 'select') return <select aria-label={a11y} value={String(p.value)} onChange={e => change(e.currentTarget.value)}>{getOptions(p.options).map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select>;
  if (n.name === 'checkbox') return <label className="source-checkbox"><input type="checkbox" checked={p.checked === true} onChange={e => change(e.currentTarget.checked)} />{group(n.children, ctx)}</label>;
  if (n.name === 'segmented-control') return <div className="source-segments" role="group" aria-label={a11y}>{getOptions(p.options).map(o => <button type="button" key={o.value} aria-pressed={p.value === o.value} onClick={() => change(o.value)}>{o.label}</button>)}</div>;
  if (n.name === 'radio-group') return <div className="source-radios" role="group" aria-label={a11y}>{n.children.map(o => typeof o === 'object' && <label key={String(o.props.value)}><input type="radio" name={ctx.path} checked={p.value === o.props.value} onChange={() => change(o.props.value)} />{nodeText(o)}</label>)}</div>;
  return <button type="button" className={n.name === 'pressable' ? 'source-step' : 'source-action'} disabled={p.disabled === true} onClick={click}>{group(n.children, ctx)}</button>;
}

function renderValue(n: SourceValue, ctx: Context): ReactNode {
  if (typeof n !== 'object') return n;
  const {name, props: p, children} = n;
  if (name === 'fragment') return ctx.root && !ctx.svg ? <div className="source-fragment">{group(children, ctx, true)}</div> : group(children, ctx);
  if (ctx.svg) return svgElements.has(name) ? createElement(name, p, group(children, ctx)) : null;
  if (name === 'svg') return originalSvg(n, ctx);
  if (name === '__chatgptClientDefinedWidget') return codeBlock(n, ctx);
  if (['async-image', 'link', 'cite'].includes(name)) return reference(n, ctx);
  if (name === 'math') {
    const html = katex.renderToString(String(p.value), { displayMode: p.block === true, throwOnError: false, trust: false });
    return <span className={p.block ? 'source-equation' : 'source-inline-math'} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  if (['button', 'pressable', 'slider', 'input', 'select', 'checkbox', 'segmented-control', 'radio-group'].includes(name)) return control(n, ctx);
  if (name === 'icon') {
    const mapped = icons[String(p.name) as keyof typeof icons];
    return mapped ? createElement(mapped, { size: 23, 'aria-hidden': true, style: { color: color(p.color) ?? 'var(--teal)' } }) : null;
  }
  if (name === 'divider') return <hr className="source-divider" />;
  if (name === 'spacer') return <span className="source-spacer" />;
  if (name === 'table') {
    const [first, ...body] = children;
    const header = typeof first === 'object' && first.children.some(cell => typeof cell === 'object' && cell.props.header);
    const rows = header ? body : children;
    const [start, end] = ctx.ref?.rows ?? [0, rows.length];
    return <table className="source-table">
      {header && <thead>{renderValue(first, {...ctx, path: ctx.path + '-h'})}</thead>}
      <tbody>{group(rows.slice(start, end), ctx)}</tbody>
    </table>;
  }
  if (name === 'table-row') return <tr>{group(children, ctx)}</tr>;
  if (name === 'table-cell') return createElement(p.header ? 'th' : 'td', { style: { textAlign: p.align === 'end' ? 'right' : undefined } }, group(children, ctx));
  if (name === 'title') return <h3 className={['xl','2xl'].includes(String(p.size)) ? 'source-title-large' : ''} style={styleOf(n)}>{group(children, ctx)}</h3>;
  if (name === 'caption') return <span className="source-caption" style={styleOf(n)}>{group(children, ctx)}</span>;
  if (name === 'text') {
    const className = [p.preserveWhitespace === true ? 'source-preline' : '', p.size === 'sm' && !ctx.root ? 'source-text-small' : '', p.weight === 'medium' ? 'source-medium' : ''].join(' ');
    return createElement(ctx.root && !p.inline ? 'p' : 'span', {className, style: styleOf(n)}, group(children, ctx));
  }
  if (name === 'card' && ctx.root && ctx.ref?.index === 61 && ctx.source.module === 2) return <Architecture />;
  if (name === 'card' && ctx.root && ctx.ref?.index === 161 && ctx.source.module === 2) return <DecisionFlow />;
  if (name === 'card' && ctx.ref?.questions) return quiz(n, ctx);
  if (name === 'card' && ctx.root && ctx.ref?.index === 171 && ctx.source.module === 3) {
    return <div className="source-card source-embedding">{group(children, ctx)}<p className="source-interpretation">Cada número é uma coordenada calculada pelo modelo. O vetor inteiro representa o texto e pode ser comparado com outros vetores do mesmo espaço.</p></div>;
  }
  if (name === 'card' && ctx.root && special[String(ctx.source.module)]?.includes(ctx.ref?.index ?? -1)) return playground(n, ctx);
  if (name === 'list') return createElement(p.marker === 'number' || p.marker === 'ordered' ? 'ol' : 'ul', {className: 'source-list'}, group(children, ctx));
  const tag = { 'list-item': 'li', blockquote: 'blockquote', bold: 'strong', italic: 'em', code: 'code', label: 'span' }[name] ?? (inLine.has(name) ? 'span' : 'div');
  return createElement(tag, {className: `source-${name}`, style: styleOf(n)}, group(children, ctx));
}

const special: Record<string, number[]> = { '1': [78,110,136], '2': [84], '3': [105,212,274], '4': [79,222,266] };
function quiz(n: SourceNode, ctx: Context) {
  const [start, end] = ctx.ref!.questions!;
  const [heading, ...rest] = n.children;
  const questions = rest.filter(item => typeof item === 'object' && item.name === 'fragment');
  const commands = rest.filter(item => typeof item === 'object' && item.name === 'button');
  return <div className="source-game source-quiz">
    {!ctx.ref?.reveal && renderValue(heading, { ...ctx, root: false })}
    <div className="source-quiz-grid">{questions.slice(start, end).map((question, index) => <section key={index}>{renderValue(question, { ...ctx, path: `${ctx.path}-question-${start + index}`, root: false })}</section>)}</div>
    {!ctx.ref?.reveal && group(commands, ctx)}
  </div>;
}

function playground(n: SourceNode, ctx: Context) {
  const id = `${ctx.source.module}:${ctx.ref?.index}`;
  const kids = n.children;
  if (id === '1:110') return <div className="source-game source-game-cols"><div>{group(kids.slice(0, 8), ctx)}</div><div>{group(kids.slice(9), ctx)}</div></div>;
  if (id === '1:78') {
    const prompt = kids.findIndex(k => typeof k === 'object' && k.name === 'box');
    const arrow = kids.findIndex((k, i) => i > prompt && typeof k === 'object' && k.name === 'row' && k.children.some(c => typeof c === 'object' && c.props.name === 'arrow-down'));
    return <div className="source-game">{group(kids.slice(0, 2), ctx)}<div className="source-game-cols"><div>{group(kids.slice(2, arrow === -1 ? 5 : arrow), ctx)}</div><div>{group(kids.slice(arrow === -1 ? 5 : arrow + 1, -1), ctx)}</div></div>{renderValue(kids.at(-1)!, ctx)}</div>;
  }
  if (id === '2:84') return <div className="source-game source-pipeline">{group(kids, ctx)}</div>;
  if (id === '3:105') {
    const boxes = kids.slice(11, -2);
    return <div className="source-game source-game-cols source-chunking"><div>{group(kids.slice(0, 11), ctx)}</div>
      <div>{group(kids.slice(-2), ctx)}<div className="source-results" tabIndex={0} aria-label="Recortes do documento">{group(boxes, ctx)}</div></div></div>;
  }
  if (id === '3:274') return <div className="source-game source-game-cols"><div>{group(kids.slice(0, 3), ctx)}</div><div>{group(kids.slice(3), ctx)}</div></div>;
  if (id === '4:79') return <div className="source-game source-game-cols"><div>{group(kids.slice(0, 12), ctx)}</div><div>{group(kids.slice(13), ctx)}</div></div>;
  if (id === '4:266') {
    const divider = kids.findIndex(k => typeof k === 'object' && k.name === 'divider');
    const next = kids.findIndex((k, i) => i > divider && typeof k === 'object' && k.name === 'divider');
    return <div className="source-game source-retrieval"><div className="source-game-cols">
      <div>{group(kids.slice(0, divider), ctx)}{group(kids.slice(next + 2, -1), ctx)}</div>
      <div><div className="source-results" tabIndex={0} aria-label="Resultados da recuperação">{group(kids.slice(divider + 1, next), ctx)}</div>{renderValue(kids[next + 1], ctx)}</div>
    </div>{renderValue(kids.at(-1)!, ctx)}</div>;
  }
  return <div className="source-game">{group(kids, ctx)}</div>;
}

export function SourceBlocks({ module, blocks, columnBreak, state, update, label }: {
  module: number; blocks: BlockRef[]; columnBreak?: number; state?: Record<string, unknown>; update?: (key: string, next: unknown) => void; label: string;
}) {
  const source = sourceModules[module - 1];
  const hasRevealed = blocks.some(block => block.reveal);
  const overrides = hasRevealed ? Object.fromEntries(Object.keys(source.states).filter(key => /reveal/i.test(key)).map(key => [key, true])) : {};
  const presets = Object.assign({}, ...blocks.map(block => block.preset ?? {}));
  const nodes = state || hasRevealed || Object.keys(presets).length
    ? evaluateModule(module, { ...presets, ...state, ...overrides }, update ?? (() => {}))
    : source.nodes;
  const rendered = blocks.map((ref, i) => {
      const node = sourceNode(nodes, ref);
      if (!node) throw new Error(`Bloco M${module}.${ref.index} ausente`);
      const path = `m${module}-b${ref.index}-${i}`;
      return <div className="source-block" key={path} data-origin={`M${module}:${ref.index}`} data-source-type={node.name}>
        {renderValue(node, {source, path, ref, label, root: true})}
      </div>;
    });
  if (columnBreak) return <div className="source-columns">
    <div className="source-blocks">{rendered.slice(0, columnBreak)}</div>
    <div className="source-blocks">{rendered.slice(columnBreak)}</div>
  </div>;
  return <div className="source-blocks">{rendered}</div>;
}

function originalSvg(node: SourceNode, context: Context) {
  const viewBox = String(node.props.viewBox);
  const sourceId = context.path.match(/^m(\d+)-b(\d+)-/);
  const original = sourceId ? `${sourceId[1]}:${sourceId[2]}` : '';
  const cuts: Record<string, number[][]> = {
    '2:109': [[0, 108], [104, 211], [209, 350]],
    '3:12': [[0, 218], [185, 410]],
    '3:224': [[0, 188], [178, 365]],
    '3:301': [[0, 215], [189, 420]],
    '4:110': [[0, 172], [161, 390]],
    '4:147': [[0, 218], [187, 370]],
    '4:272': [[0, 197], [168, 340]],
  };
  const regions = cuts[original];
  if (!regions) return <figure className="source-diagram"><svg viewBox={viewBox} role="img" aria-label={context.label || 'Ilustração do material do curso'}>{group(node.children, { ...context, svg: true })}</svg></figure>;
  const [left, , width] = viewBox.split(/\s+/).map(Number);
  return <figure className="source-diagram-zoom" style={{gridTemplateColumns: `repeat(${regions.length}, minmax(0, 1fr))`}}>
    {regions.map(([from, to], i) => <svg className="source-diagram-panel" key={from} viewBox={`${left} ${from} ${width} ${to - from}`} role="img" aria-label={`${context.label} · parte ${i + 1}`}>{group(node.children, { ...context, path: context.path + '-recorte' + i, svg: true })}</svg>)}
  </figure>;
}

function Architecture() {
  return <div className="source-reflow">
    <h3>Arquitetura completa de um RAG convencional</h3>
    <h4>Indexing pipeline</h4>
    <div className="source-reflow-row">
      <span>PDFs · Markdown · APIs</span><ArrowRight /><span>Ingestão e processamento</span><ArrowRight />
      <span>Chunking + metadados</span><ArrowRight /><span>Preparação para busca</span><ArrowRight />
      <span className="source-reflow-focus">Índice de busca<small>Lexical, vetorial ou híbrido</small></span>
    </div>
    <h4>Query pipeline</h4>
    <div className="source-reflow-row">
      <span>Pergunta do usuário</span><ArrowRight /><span>Retriever<small>Consulta o índice de busca</small></span><ArrowRight />
      <span>Trechos recuperados</span><ArrowRight /><span>Construção do prompt<small>Pergunta + trechos</small></span><ArrowRight />
      <span>LLM</span><ArrowRight /><span className="source-reflow-focus">Resposta + referências</span>
    </div>
    <p className="source-caption">Arquitetura de referência para um RAG baseado em documentos. Outras implementações podem consultar fontes diretamente, sem um pipeline prévio de indexação.</p>
  </div>;
}

function DecisionFlow() {
  const steps=[
    ['Pode ser resolvido de forma determinística?', 'Sim', 'Código, SQL ou API', 'Não'],
    ['O objetivo é adaptar o comportamento?', 'Sim', 'Fine-tuning ou prompting', 'Não'],
    ['Precisa de conhecimento externo?', 'Não', 'LLM + Prompt pode ser suficiente', 'Sim'],
    ['O conteúdo é pequeno e já está disponível?', 'Sim', 'Long Context ou contexto direto', 'Não'],
  ];
  return <div className="source-reflow">
    <h3>Problema da aplicação</h3>
    <ol className="source-decisions">{steps.map(([question, yes, outcome, next]) =>
      <li key={question}><strong>{question}</strong><span className="source-branch">{yes} <ArrowRight aria-hidden="true" /></span><span>{outcome}</span><small>{next} ↓</small></li>
    )}</ol>
    <div className="source-reflow-focus source-consider"><strong>Considerar RAG</strong><span>Recuperação dinâmica de conhecimento</span></div>
    <p className="source-caption">Heurística para orientar uma decisão inicial. Soluções híbridas também são possíveis, e a escolha deve ser validada com testes.</p>
  </div>;
}
