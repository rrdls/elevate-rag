import { useId, type ReactNode } from 'react';
import { ArrowRight, type LucideIcon } from 'lucide-react';

export type Tone = 'neutral' | 'teal' | 'blue' | 'dark' | 'warn';

export function Panel({ icon: Icon, title, tone = 'neutral', children }: {
  icon: LucideIcon; title: string; tone?: Tone; children: ReactNode;
}) {
  return <section className={`e-panel e-${tone}`}><h3><Icon size={32} strokeWidth={1.7} aria-hidden />{title}</h3>{children}</section>;
}

export function Columns({ children, columns = 2 }: { children: ReactNode; columns?: 2 | 3 }) {
  return <div className={`e-columns e-columns-${columns}`}>{children}</div>;
}

export function Items({ items }: { items: readonly { icon: LucideIcon; text: ReactNode }[] }) {
  return <ul className="e-items">{items.map(({ icon: Icon, text }, i) => <li key={i}><Icon size={27} strokeWidth={1.65} aria-hidden />{text}</li>)}</ul>;
}

export function Quote({ children }: { children: ReactNode }) {
  return <blockquote className="e-quote">{children}</blockquote>;
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="e-note">{children}</p>;
}

type Stage = { icon: LucideIcon; title: string; description?: string; tone?: Tone };

export function Flow({ steps, label }: { steps: Stage[]; label?: string }) {
  return <ol className="e-flow" aria-label={label}>{steps.map(({ icon: Icon, title, description, tone = 'neutral' }, i) =>
    <li key={title}>{i > 0 && <ArrowRight className="e-flow-arrow" size={30} strokeWidth={1.8} aria-hidden />}
      <div className={`e-flow-box e-${tone}`}>
        <Icon size={35} strokeWidth={1.6} aria-hidden />
        <strong>{title}</strong>
        {description && <span>{description}</span>}
      </div>
    </li>
  )}</ol>;
}

export function Diagram({ height, label, children }: { height: number; label: string; children: ReactNode }) {
  return <svg className="e-diagram" viewBox={`0 0 1488 ${height}`} role="img" aria-label={label}>{children}</svg>;
}

export function Edge({ d, dashed, arrow = true }: { d: string; dashed?: boolean; arrow?: boolean }) {
  const id = useId();
  const color = dashed ? '#0F766E' : '#475569';
  return <g aria-hidden>
    {arrow && <defs><marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 1 L9 5 1 9" fill="none" stroke={color} strokeWidth="1.5" /></marker></defs>}
    <path d={d} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dashed ? '9 7' : undefined} markerEnd={arrow ? `url(#${id})` : undefined} />
  </g>;
}

const palette = {
  neutral: ['#F8FAFC', '#CBD5E1', '#0F172A'], teal: ['#E7F1F1', '#0F766E', '#0F172A'],
  blue: ['#EFF6FF', '#93C5FD', '#0F172A'], dark: ['#0F172A', '#0F172A', '#FFFFFF'],
  warn: ['#FFF7ED', '#E8B987', '#78350F'],
};

export function Node({ x, y, w, h, icon: Icon, lines, tone = 'neutral' }: {
  x: number; y: number; w: number; h: number; icon: LucideIcon; lines: string[]; tone?: Tone;
}) {
  const [background, border, text] = palette[tone];
  return <g data-diagram-node>
    <rect x={x} y={y} width={w} height={h} rx="16" fill={background} stroke={border} strokeWidth="2" />
    <Icon x={x+19} y={y+(h-28)/2} size={28} color={tone==='dark'?'#9FDADE':'#0F766E'} strokeWidth={1.7} aria-hidden />
    <text x={x+62} y={y+h/2+8-(lines.length-1)*15} fill={text} fontSize="24" fontWeight="670">
      {lines.map((line,i)=><tspan key={line} x={x+62} dy={i ? 30 : 0}>{line}</tspan>)}
    </text>
  </g>;
}

export function Bars({ values }: { values: readonly (readonly [string, number])[] }) {
  return <div className="e-bars">{values.map(([name, value], i) => <div key={name}>
    <strong>{name}</strong><div aria-hidden><span style={{ width: `${value}%` }} className={i===0?'primary':''} /></div><output>{value.toLocaleString('pt-BR')}%</output>
  </div>)}</div>;
}

export function Matrix({ headers, rows }: { headers: string[]; rows: ReactNode[][] }) {
  return <table className="e-matrix">
    <thead><tr>{headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead>
    <tbody>{rows.map(([key,...fields],i)=><tr key={i}><th scope="row">{key}</th>{fields.map((value,j)=><td key={j}>{value}</td>)}</tr>)}</tbody>
  </table>;
}

export function Demo({ title, task, observation, limit, href }: { title: string; task: string; observation: string; limit: string; href: string }) {
  return <section className="e-demo">
    <div className="e-demo-summary">
      <h3>{title}</h3>
      <a href={href} target="_blank" rel="noreferrer">Abrir laboratório <ArrowRight size={23} aria-hidden/></a>
    </div>
    <dl><div><dt>Faça</dt><dd>{task}</dd></div><div><dt>Observe</dt><dd>{observation}</dd></div><div><dt>Limite da demonstração</dt><dd>{limit}</dd></div></dl>
  </section>;
}
