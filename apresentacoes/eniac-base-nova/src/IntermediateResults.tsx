import data from './content/stage-results.json';
import type { Slide } from './SlideView';

const percent = (score: number) => `${(score * 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;

export function StageResults({ slide }: { slide: Slide }) {
  // Consolidation is checked by the content compiler, not inferred from k15.
  const models = data.models.map(model => data.runs.find(run => run.model === model)!);
  return <div className="body-stack">
    <p className="lead">{slide.lines[0]}</p>
    <table className="data-table stage-data stage-comparison" aria-label="Resultados das quatro etapas nos dois modelos, iguais em k 5, 10 e 15">
      <thead><tr><th scope="col">Etapa</th><th scope="col">Métrica</th>{models.map(run => <th key={run.model} scope="col">{run.model}</th>)}</tr></thead>
      <tbody>{data.stages.map((stage, index) => <tr key={stage.label}><td>{stage.label}</td><td>{stage.metric}</td>{models.map(run => <td key={run.model}>{percent(run.stages[index].score)}</td>)}</tr>)}</tbody>
    </table>
    <p className="caption">{slide.lines[1]}<br/>{slide.lines[2]}</p>
  </div>;
}

export function AttributeResults({ slide }: { slide: Slide }) {
  return <div className="body-stack">
    <p className="lead">{slide.lines[0]}</p>
    <table className="data-table attribute-comparison" aria-label="F1 de atributos e denominadores nos dois modelos, em k 5, 10 e 15">
      <thead><tr><th scope="col">Modelo</th><th scope="col">k</th><th scope="col">F1 geral</th><th scope="col">n</th><th scope="col">F1 condicional</th><th scope="col">n</th></tr></thead>
      <tbody>{data.runs.map((run, index) => <tr key={`${run.model}-${run.k}`} className={index === 3 ? 'model-boundary' : undefined}>
        {index % 3 === 0 && <th scope="rowgroup" rowSpan={3}>{run.model}</th>}
        <td>{run.k}</td><td className="result-score">{percent(run.attributes.general.score)}</td><td className="result-n">{run.attributes.general.n}</td>
        <td className="result-score">{percent(run.attributes.conditional.score)}</td><td className="result-n">{run.attributes.conditional.n}</td>
      </tr>)}</tbody>
    </table>
    <p className="caption">{slide.lines[1]}</p>
  </div>;
}
