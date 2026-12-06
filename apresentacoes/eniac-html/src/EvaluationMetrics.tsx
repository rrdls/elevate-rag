import { ArrowRight, Check, CircleX } from 'lucide-react';
import type { Slide } from './SlideView';

export function EvaluationMetrics({ slide }: { slide: Slide }) {
  const l = slide.lines;
  const description = (index: number) => l[index].split(': ').slice(1).join(': ');
  return <div className="evaluation-metrics">
    <div className="evaluation-reference"><p>Referência do exemplo: <strong>{'{A}'}</strong> · só na avaliação</p><span>EXEMPLO DIDÁTICO</span></div>
    <div className="evaluation-outcomes">
      <section className="panel tinted evaluation-outcome">
        <header><h2>Candidate Recall@k</h2><span>RECUPERAÇÃO</span></header>
        <p>{description(0)}</p>
        <div className="evaluation-example"><div className="letter-set"><strong>A</strong><span>B</span><span>C</span></div><b><Check size={28} aria-hidden="true"/>Acerto</b></div>
      </section>
      <ArrowRight className="evaluation-selection-arrow" size={34} aria-label="Dos candidatos à seleção final"/>
      <section className="panel evaluation-outcome">
        <header><h2>Hit@3</h2><span>SELEÇÃO FINAL</span></header>
        <p>{description(1)}</p>
        <div className="evaluation-example"><div className="letter-set"><span>B</span></div><b className="evaluation-error"><CircleX size={28} aria-hidden="true"/>Erro final</b></div>
      </section>
    </div>
    <div className="evaluation-diagnostics">
      <section className="panel"><header><h2>Hit de roteamento</h2><span>PROPOSTA</span></header><p>{description(5)}</p></section>
      <section className="panel"><header><h2>F1 · classes e pares de atributos</h2><span>PROPOSTA</span></header><p>{description(6).replace(' [Manning et al., 2008].', '.')}</p><span className="evaluation-credit">[Manning et al., 2008]</span></section>
    </div>
    <div className="evaluation-operation">{l.slice(7,11).map(line => {
      const [title, text] = line.split(': ');
      return <section key={title}><h3>{title}</h3><p>{text}</p></section>;
    })}</div>
  </div>;
}
