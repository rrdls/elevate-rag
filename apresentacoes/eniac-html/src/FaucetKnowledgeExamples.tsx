import { useId, type ReactNode } from 'react';
import { ArrowRight, Database, FileText } from 'lucide-react';
import type { Slide } from './SlideView';
import { FaucetIllustration } from './FaucetExample';
import example from './content/faucet-walkthrough.json';
import './faucet-knowledge-examples.css';

function StepHeading({ number, children }: { number: number; children: ReactNode }) {
  return <h2 className="fk-step-heading"><span>{number}</span>{children}</h2>;
}

export function FaucetFlowExample({ slide }: { slide: Slide }) {
  const transferMarker = `faucet-transfer-${useId().replace(/:/g, '')}`;
  const context = [
    { label: 'Classe SINAPI', value: example.class, detail: 'Instalações hidrossanitárias' },
    { label: 'Grupo funcional', value: example.functional_group_label },
    { label: 'Caderno técnico', value: example.document_display },
    { label: 'Família normalizada', value: example.family },
  ];
  return <div className="fk-flow" aria-label={`${slide.title}: exemplo didático completo da torneira`}>
    <p className="fk-example-status">Dados reais do grafo; escolhas do LLM ilustradas.</p>
    <section className="fk-input" aria-label="Entrada do exemplo, sem código de referência">
      <FileText size={32} strokeWidth={1.6} aria-hidden="true" />
      <div><span className="fk-input-label">Descrição de entrada <span className="fk-input-credit">· [CAIXA, 2026]</span></span><p>{example.description}</p></div>
      <FaucetIllustration />
    </section>
    <div className="fk-context-group">
      <p className="fk-llm-context">LLM · passos 1–5 · opções e contexto consultados no grafo</p>
      <div className="fk-context">
      {context.map((item, index) => <section className="fk-context-card" key={item.label}>
        <StepHeading number={index + 1}>{item.label}</StepHeading>
        <p className={index === 0 || index === 3 ? 'fk-context-code' : ''}>{item.value}</p>
        {item.detail && <p className="fk-context-detail">{item.detail}</p>}
        {index < context.length - 1 && <ArrowRight className="fk-context-arrow" size={26} strokeWidth={1.7} aria-hidden="true" />}
      </section>)}
      </div>
    </div>
    <svg className="fk-context-transfer" viewBox="0 0 1488 28" aria-hidden="true">
      <defs><marker id={transferMarker} markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5 Z" fill="var(--teal)" /></marker></defs>
      <path d="M1335 1 V14 H256 V26" fill="none" stroke="var(--teal)" strokeWidth="1.8" markerEnd={`url(#${transferMarker})`} />
    </svg>
    <div className="fk-operations">
      <section className="fk-panel fk-attributes">
        <StepHeading number={5}>Atributos do texto</StepHeading>
        <dl>{example.attributes.map(attribute => <div key={attribute.key}>
          <dt>{attribute.label}</dt><dd>{attribute.value === 'LAVATORIO' ? 'LAVATÓRIO' : attribute.value}</dd>
        </div>)}</dl>
        <ArrowRight className="fk-operation-arrow" size={28} strokeWidth={1.7} aria-hidden="true" />
      </section>
      <section className="fk-panel fk-retrieval">
        <StepHeading number={6}>Recuperação no grafo</StepHeading>
        <p className="fk-retrieval-summary"><Database size={25} strokeWidth={1.7} aria-hidden="true" />{example.verified_retrieval.candidate_count_before_cut} candidatos · amostra de 3</p>
        <table aria-label="Amostra dos candidatos recuperados, não o ranking completo">
          <thead><tr><th>Serviço</th><th>Coincidências</th></tr></thead>
          <tbody>{example.verified_retrieval.selected_sample_not_full_ranking.map(candidate => <tr key={candidate.code} className={candidate.code === example.verified_retrieval.highlighted_service ? 'fk-highlight-row' : undefined}>
            <td><code>{candidate.code}</code></td><td>{candidate.score}</td>
          </tr>)}</tbody>
        </table>
        <ArrowRight className="fk-operation-arrow" size={28} strokeWidth={1.7} aria-hidden="true" />
      </section>
      <section className="fk-panel fk-selection">
        <StepHeading number={7}>Seleção final</StepHeading>
        <span className="fk-selection-status">Saída ilustrada</span>
        <code className="fk-selected-code">{example.illustrative_selection.join(' · ')}</code>
        <p>Escolha didática do LLM.</p>
      </section>
    </div>
  </div>;
}

function FaucetInstanceGraph() {
  const marker = `faucet-knowledge-${useId().replace(/:/g, '')}`;
  return <svg className="fk-instance-graph" viewBox="0 0 900 300" role="img" aria-label="Subgrafo real: serviço 100854, do tipo ServicoSinapi, ligado por COMPONENTE à instância TORNEIRA, do tipo Componente, e por ACIONAMENTO a SENSOR DE PRESENÇA, do tipo ValorAtributo.">
    <defs><marker id={marker} markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="var(--teal)" /></marker></defs>
    <path d="M276 154 C340 154 340 64 580 64" className="fk-rdf-edge" markerEnd={`url(#${marker})`} />
    <path d="M276 154 C340 154 340 242 580 242" className="fk-rdf-edge" markerEnd={`url(#${marker})`} />
    <rect className="fk-predicate-background" x="334" y="46" width="218" height="36" rx="8" />
    <text className="fk-predicate" x="443" y="71" textAnchor="middle">{example.rdf.component_predicate}</text>
    <rect className="fk-predicate-background" x="334" y="224" width="218" height="36" rx="8" />
    <text className="fk-predicate" x="443" y="249" textAnchor="middle">{example.rdf.sensor_predicate}</text>
    <g className="fk-service-node">
      <rect x="16" y="110" width="260" height="88" rx="14" />
      <text className="fk-node-title" x="146" y="147" textAnchor="middle">Serviço {example.verified_retrieval.highlighted_service}</text>
      <text className="fk-node-type" x="146" y="178" textAnchor="middle">tipo: ServicoSinapi</text>
    </g>
    <g className="fk-value-node">
      <rect x="582" y="20" width="302" height="88" rx="14" />
      <text className="fk-node-title" x="733" y="57" textAnchor="middle">{example.family}</text>
      <text className="fk-node-type" x="733" y="88" textAnchor="middle">tipo: Componente</text>
    </g>
    <g className="fk-value-node">
      <rect x="582" y="198" width="302" height="88" rx="14" />
      <text className="fk-node-title fk-sensor-title" x="733" y="235" textAnchor="middle">SENSOR DE PRESENÇA</text>
      <text className="fk-node-type" x="733" y="266" textAnchor="middle">tipo: ValorAtributo</text>
    </g>
  </svg>;
}

export function FaucetOntologyExample({ slide }: { slide: Slide }) {
  return <div className="fk-ontology" aria-label={`${slide.title}: esquema e instâncias da torneira`}>
    <p className="fk-ontology-intro">O esquema declara o vocabulário; as instâncias registram serviços e suas relações.</p>
    <div className="fk-ontology-panels">
      <section className="fk-panel fk-schema-panel">
        <h2>TBox · esquema</h2>
        <p className="fk-schema-subtitle">Tipos de entidades e propriedades.</p>
        <div className="fk-schema-types" aria-label="Classes declaradas na ontologia">
          {['ServicoSinapi', 'Componente', 'ValorAtributo'].map(type => <div key={type}><code>{type}</code><span>owl:Class</span></div>)}
        </div>
        <div className="fk-schema-properties">
          <p><code>{example.rdf.component_predicate}</code><span>owl:ObjectProperty</span></p>
          <p><code>{example.rdf.sensor_predicate}</code><span>{example.rdf.sensor_predicate_type}</span></p>
        </div>
        <p className="fk-schema-limit">Sem acrescentar domínio ou alcance.</p>
      </section>
      <section className="fk-panel fk-instance-panel">
        <h2>ABox · instâncias</h2>
        <p className="fk-schema-subtitle">Subgrafo do serviço {example.verified_retrieval.highlighted_service}.</p>
        <FaucetInstanceGraph />
        <p className="fk-instance-note">Setas = relações armazenadas, não etapas do pipeline.</p>
      </section>
    </div>
    <p className="fk-ontology-caveat"><strong>INHI é uma categoria SINAPI:</strong> instância de <code>ClasseSinapi</code>, não uma classe OWL do serviço. Aqui, <code>TORNEIRA</code> também é uma instância.</p>
    <p className="fk-credit">Distinção TBox/ABox: [Herman, 2005]. Subgrafo e representação autoral; dados do serviço: [CAIXA, 2026].</p>
  </div>;
}
