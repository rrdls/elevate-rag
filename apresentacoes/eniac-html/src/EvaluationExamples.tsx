import { ArrowRight, FileSpreadsheet, ListChecks, Network } from 'lucide-react';
import type { Slide } from './SlideView';
import examples from './content/evaluation-examples.json';
import results from './content/results.json';
import './evaluation-examples.css';

export function SpreadsheetExamples({ slide }: {slide:Slide}) {
  return <div className="ee-sheets" aria-label={slide.title}>
    <p className="ee-intro">UBS Porte I · recortes reais das listas de materiais</p>
    <div className="ee-sheet-tables">{examples.spreadsheets.map(sheet=><section className="ee-sheet" key={sheet.file}>
      <header><FileSpreadsheet size={29} aria-hidden="true"/><h2>{sheet.discipline}</h2><span>{sheet.context}</span></header>
      <table><colgroup><col className="ee-number"/><col className="ee-description"/><col className="ee-quantity"/><col className="ee-unit"/></colgroup>
        <thead><tr><th>Nº</th><th>Descrição + item</th><th>Quantidade</th><th>Unidade</th></tr></thead>
        <tbody>{sheet.rows.map(row=><tr key={row.row}><td>{row.number}</td><td>{row.description} — {row.item}</td><td>{row.quantity.toLocaleString('pt-BR')}</td><td>{row.unit}</td></tr>)}</tbody>
      </table>
      <p className="ee-source">{sheet.file} · folha “{sheet.sheet}” · linhas {sheet.rows.map(r=>r.row).join(', ')}</p>
    </section>)}</div>
    <div className="ee-input-rule"><span>Seção + subseção + descrição + item</span><ArrowRight size={27} aria-hidden="true"/><strong>Texto de entrada</strong><p>Quantidade e unidade ficam nos metadados.</p></div>
    <p className="ee-credit">Vista preparada das linhas reais: descrição e item concatenados. Origens preservadas; não são códigos SINAPI já vinculados.</p>
  </div>;
}

export function GoldRecordExample({slide}:{slide:Slide}) {
  const g=examples.gold;
  return <div className="ee-gold" aria-label={slide.title}>
    <div className="ee-gold-input"><span>DESCRIÇÃO 0523 · REGISTRO REAL ANOTADO</span><p>{g.text}</p></div>
    <div className="ee-gold-panels">
      <section className="ee-gold-classification"><h2>Classificação</h2><code className="ee-schema-key">gold_classification</code>
        <dl><div><dt>Classe SINAPI</dt><dd>{g.classification.class}</dd></div><div><dt>Grupo funcional</dt><dd>{g.classification.group_display}</dd></div><div><dt>Caderno técnico</dt><dd>{g.classification.document_display}</dd></div><div><dt>Componente normalizado</dt><dd>{g.classification.component}</dd></div></dl>
      </section>
      <div className="ee-gold-details">
        <section className="ee-gold-attributes"><h2>Atributos</h2><code className="ee-schema-key">gold_extraction</code><div><code>DIMENSAO_NOMINAL</code><strong>100 MM</strong></div></section>
        <section className="ee-gold-services"><h2>Códigos aceitáveis</h2><code className="ee-schema-key">gold_disambiguation</code><ul>{g.services.map(service=><li key={service.code}><code>{service.code}</code><span>{service.application}</span></li>)}</ul><p>Aplicações dos serviços: [CAIXA, 2023].</p></section>
      </div>
    </div>
    <div className="ee-gold-rule"><ListChecks size={30} aria-hidden="true"/><p><strong>Uma descrição · um item de referência · três códigos alternativos.</strong><br/>O texto não especifica a posição de instalação; a anotação preserva as alternativas.</p></div>
    <p className="ee-credit">Registro do estudo, não resposta do modelo. Grupo/caderno em nomes legíveis; aplicações resumidas, não descrições oficiais integrais.</p>
  </div>;
}

export function StudyConclusions({slide}:{slide:Slide}) {
  const best=results.performance.find(r=>r.model==='Gemini 3.1 Flash Lite'&&r.k===15)!;
  const format=(n:number)=>n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
  return <div className="ee-conclusions" aria-label={slide.title}>
    <section className="ee-conclusion-result"><span className="ee-conclusion-label">RESULTADO DA VINCULAÇÃO</span><h2>Maior Hit@3 nos seis pares avaliados</h2><p>Dois modelos × três limites de candidatos, no recorte INHI/INEL.</p><div className="ee-conclusion-score"><strong>{format(best.graphHit)}%</strong><span>Hit@3 · proposta com grafo</span></div><div className="ee-conclusion-baseline"><b>{format(best.hybridHit)}%</b><span>comparador híbrido</span><strong>+{format(best.delta)} pp</strong></div><p className="ee-conclusion-condition">Gemini 3.1 Flash Lite · k = 15<br/>354 descrições · até 3 serviços finais</p></section>
    <div className="ee-conclusion-discussion"><section><Network size={35} aria-hidden="true"/><h2>Contribuição do trabalho</h2><p>Entity Linking a serviços SINAPI com interpretação por LLM, opções do grafo e registro das decisões intermediárias.</p><p>O registro permite localizar perdas nas etapas do método.</p></section><section><h2>Qualidade e consumo</h2><p>Maior Hit@3 com mais chamadas e tokens.</p><div className="ee-conclusion-cost"><strong>2,49–5,66×</strong><span>tokens da proposta em relação ao híbrido, nos seis pares.</span></div><p>Comparação de sistemas completos: não isola a contribuição causal da ontologia.</p></section></div>
  </div>;
}
