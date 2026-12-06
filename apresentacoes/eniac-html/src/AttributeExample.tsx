import { ArrowRight, Check, Minus } from 'lucide-react';
import data from './content/attribute-example.json';
import type { Slide } from './SlideView';
import { FaucetIllustration } from './FaucetExample';

export function AttributeExtraction({ slide, compact = false }: { slide: Slide; compact?: boolean }) {
  return <div className="body-stack rich-attributes-body">
    <p className="attribute-context">{slide.lines[2]}</p>
    <div className="rich-attributes-layout">
      <div className="panel attribute-description">
        <span className="example-status">{slide.lines[0]}</span>
        <FaucetIllustration />
        <p>Torneira <strong>cromada</strong>,<br />de <strong>mesa</strong>, para <strong>lavatório</strong>,<br />com <strong>sensor de presença</strong>.</p>
        <p className="attribute-omission">{slide.lines[8]}</p>
      </div>
      <div className="attribute-mapping" role="table" aria-label="Da descrição aos quatro pares de atributos">
        <div className="attribute-map-row attribute-map-head" role="row">{['Trecho da entrada',compact ? 'Atributo' : 'Chave do ramo','Opções · amostra','Valor extraído'].map(t => <span role="columnheader" key={t}>{t}</span>)}</div>
        {data.attributes.map(a => <div className="attribute-map-row" role="row" key={a.key}>
          <span role="cell">“{a.evidence}”</span><code role="cell">{a.key}</code>
          <div role="cell" className="attribute-option-sample">{a.options.map(o => <span key={o} className={o === a.value ? 'selected' : ''}>{o}</span>)}</div>
          <strong role="cell"><ArrowRight size={23} aria-hidden="true" />{a.value}</strong>
        </div>)}
        <p className="attribute-combinations">{slide.lines[7]}</p>
      </div>
    </div>
    <p className="caption">{slide.lines[9]}</p>
  </div>;
}

export function AttributeScoring({ slide }: { slide: Slide }) {
  return <div className="body-stack rich-score-body">
    <div className="attribute-score-context"><strong>{slide.lines[0]}</strong><span>{slide.lines[1]}</span></div>
    <table className="attribute-score-table">
      <thead><tr><th>Serviço</th>{data.attributes.map(a => <th key={a.key}>{a.label}</th>)}<th>Pontos</th></tr></thead>
      <tbody>{data.candidates.map(c => {
        const attrs = c.attributes as Record<string, string>;
        const score = data.attributes.filter(a => attrs[a.key] === a.value).length;
        return <tr key={c.code}><th scope="row"><code>{c.code}</code></th>{data.attributes.map(a => {
          const matches = attrs[a.key] === a.value;
          return <td key={a.key}><span className={matches ? 'attribute-match' : 'attribute-difference'}>{matches ? <Check size={22} aria-label="Coincide"/> : <Minus size={22} aria-label="Difere"/>}{attrs[a.key]}</span></td>;
        })}<td><strong className="attribute-score-value">{score}</strong></td></tr>;
      })}</tbody>
    </table>
    <p className="attribute-score-rule">{slide.lines[5]}</p>
    <div className="notice attribute-score-limit">{slide.lines[6]}</div>
    <p className="attribute-global-cut">{slide.lines[7]}</p>
    <p className="caption">{slide.lines[8]}</p>
  </div>;
}
