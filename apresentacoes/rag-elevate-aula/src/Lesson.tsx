import { useId, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

type Tone = 'neutral' | 'teal' | 'blue' | 'dark' | 'warn';

export function Card({ label, tone = 'neutral', children }: { label: string; tone?: Tone; children: ReactNode }) {
  return <section className={`study-card tone-${tone}`}><h3>{label}</h3><div>{children}</div></section>;
}

export function Pair({ children }: { children: ReactNode }) {
  return <div className="study-pair">{children}</div>;
}

export function Tracks({ children }: { children: ReactNode }) {
  return <div className="study-tracks">{children}</div>;
}

export function Track({ label, steps, active = -1 }: { label?: string; steps: ReactNode[]; active?: number }) {
  return <section className="study-track">
    {label && <h3>{label}</h3>}
    <ol>{steps.map((step, i) => <li key={i}>
      {i > 0 && <ArrowRight aria-hidden="true" size={29} />}
      <div className={i === active ? 'tone-teal' : 'tone-neutral'}>{step}</div>
    </li>)}</ol>
  </section>;
}

export function Rows({ entries, active = -1 }: { entries: readonly (readonly [ReactNode, ReactNode])[]; active?: number }) {
  return <dl className="study-rows">{entries.map(([label, text], i) =>
    <div key={i} className={i === active ? 'tone-teal' : ''}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>;
}

export function Matrix({ columns, rows }: { columns: string[]; rows: ReactNode[][] }) {
  return <table className="study-table">
    <thead><tr>{columns.map(c => <th scope="col" key={c}>{c}</th>)}</tr></thead>
    <tbody>{rows.map(([label, ...values], i) => <tr key={i}><th scope="row">{label}</th>{values.map((v, j) => <td key={j}>{v}</td>)}</tr>)}</tbody>
  </table>;
}

export function Code({ lines, mark = [] }: { lines: string[]; mark?: number[] }) {
  return <pre className="study-code"><code>{lines.map((line, i) =>
    <span key={i} className={mark.includes(i + 1) ? 'code-mark' : undefined}>{line || ' '}</span>)}</code></pre>;
}

export function Quote({ children }: { children: ReactNode }) {
  return <blockquote className="study-quote">{children}</blockquote>;
}

export function Figure({ label, height = 440, children }: { label: string; height?: number; children: ReactNode }) {
  return <svg className="study-figure" viewBox={`0 0 1488 ${height}`} role="img" aria-label={label}>{children}</svg>;
}

export function Arrow({ d, auxiliary = false, color }: { d: string; auxiliary?: boolean; color?: string }) {
  const end = useId();
  const stroke = color ?? (auxiliary ? '#0F766E' : '#475569');
  return <g aria-hidden="true">
    <defs><marker id={end} viewBox="0 0 12 12" refX="11" refY="6" markerWidth="5" markerHeight="5" orient="auto"><path d="M 1 1 L 11 6 L 1 11" fill="none" stroke={stroke} strokeWidth="1.8" /></marker></defs>
    <path d={d} fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={auxiliary ? '9 8' : undefined} markerEnd={`url(#${end})`} />
  </g>;
}

const fill: Record<Tone, string> = { neutral: '#F8FAFC', teal: '#E7F1F1', blue: '#EFF6FF', dark: '#0F172A', warn: '#FFF7ED' };
const stroke: Record<Tone, string> = { neutral: '#CBD5E1', teal: '#0F766E', blue: '#2563EB', dark: '#0F172A', warn: '#B45309' };

export function Node({ x, y, w, h, title, subtitle, tone = 'neutral' }: {
  x: number; y: number; w: number; h: number; title: string; subtitle?: string; tone?: Tone;
}) {
  const dark = tone === 'dark';
  return <g>
    <rect x={x} y={y} width={w} height={h} rx="16" fill={fill[tone]} stroke={stroke[tone]} strokeWidth="2" />
    <text x={x + w / 2} y={y + h / 2 + (subtitle ? -7 : 8)} textAnchor="middle" fontWeight="700" fill={dark ? '#fff' : '#0F172A'}>{title}</text>
    {subtitle && <text x={x + w / 2} y={y + h / 2 + 23} textAnchor="middle" fontSize="22" fill={dark ? '#ABCDD0' : '#475569'}>{subtitle}</text>}
  </g>;
}

export function Bars({ entries, max, unit = '', highlight = -1 }: {
  entries: readonly (readonly [string, number])[]; max?: number; unit?: string; highlight?: number;
}) {
  const domain = max ?? Math.max(...entries.map(([, value]) => value));
  return <div className="study-bars">{entries.map(([label, value], i) => <div key={label} className={i === highlight ? 'bar-highlight' : ''}>
    <div><strong>{label}</strong><output>{value.toLocaleString('pt-BR')}{unit && ` ${unit}`}</output></div>
    <div aria-hidden="true"><span style={{ width: `${value / domain * 100}%` }} /></div>
  </div>)}</div>;
}
