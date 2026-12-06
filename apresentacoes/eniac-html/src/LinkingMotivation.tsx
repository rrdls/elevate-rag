import { ArrowLeft, ArrowRight, FileText, MessageSquareText, Network, TriangleAlert } from 'lucide-react';
import type { Slide } from './SlideView';

export function LinkingRationale({ slide }: { slide: Slide }) {
  const l=slide.lines;
  return <div className="body-stack rationale-body">
    <p className="bridge-task"><strong>Vinculação de entidades (Entity Linking)</strong>{l[0].slice(l[0].indexOf(':'))}</p>
    <div className="rationale-grid">
      <section className="panel rationale-panel">
        <span className="eyebrow">01 · POTENCIAL</span>
        <MessageSquareText size={48} strokeWidth={1.4} aria-hidden="true"/>
        <h2>{l[1]}</h2>
        <p>{l[2]}</p>
        <div className="rationale-visual rationale-text" aria-hidden="true"><FileText size={36} strokeWidth={1.4}/><span>Descrição</span><ArrowRight size={24}/><div><i/><i/><i/></div></div>
        <span className="rationale-label">{l[3]}</span>
      </section>
      <div className="rationale-connector"><span>mas</span><ArrowRight size={30} strokeWidth={1.6} aria-hidden="true"/></div>
      <section className="panel rationale-panel rationale-limit">
        <span className="eyebrow">02 · LIMITE</span>
        <TriangleAlert size={48} strokeWidth={1.4} aria-hidden="true"/>
        <h2>{l[4]}</h2>
        <p>{l[5]}</p>
        <div className="rationale-distinction"><span>Texto plausível</span><b aria-hidden="true">≠</b><span>Serviço compatível</span></div>
      </section>
      <div className="rationale-connector"><span>por isso</span><ArrowRight size={30} strokeWidth={1.6} aria-hidden="true"/></div>
      <section className="panel rationale-panel rationale-graph">
        <span className="eyebrow">03 · PROPOSTA</span>
        <Network size={48} strokeWidth={1.4} aria-hidden="true"/>
        <h2>{l[7]}</h2>
        <p>{l[8]}</p>
        <div className="rationale-catalog"><span>Catálogo</span><span>Relações</span><span>Consultas</span></div>
        <p className="rationale-condition">{l[9]}</p>
      </section>
    </div>
    <div className="rationale-synthesis"><Network size={28} strokeWidth={1.5} aria-hidden="true"/><strong>{l[11]}</strong></div>
  </div>;
}

export function LinkingMotivation({ slide }: { slide: Slide }) {
  const l=slide.lines;
  return <div className="body-stack linking-bridge">
    <p className="bridge-task"><strong>{l[0].slice(0,l[0].indexOf(':'))}</strong>{l[0].slice(l[0].indexOf(':'))}</p>
    <div className="bridge-complementarity">
      <section className="panel bridge-panel bridge-language">
        <div className="bridge-heading"><MessageSquareText size={32} strokeWidth={1.5} aria-hidden="true"/><h2>{l[2]}</h2></div>
        <p className="bridge-role">{l[3]}</p>
        <span className="bridge-example-label">Exemplo didático</span>
        <div className="bridge-description"><FileText size={29} strokeWidth={1.5} aria-hidden="true"/><p>Torneira <mark>cromada</mark><br/><mark>de mesa</mark> para <mark>lavatório</mark>.</p></div>
        <p className="bridge-missing">{l[8]}</p>
        <div className="bridge-limit"><h3>Limite nesta tarefa</h3><p>{l[10]}</p></div>
      </section>
      <div className="bridge-exchange" aria-label="O grafo oferece opções; as escolhas do modelo orientam a consulta">
        <div><span>{l[6]}</span><ArrowLeft size={62} strokeWidth={1.5} aria-hidden="true"/></div>
        <div><ArrowRight size={62} strokeWidth={1.5} aria-hidden="true"/><span>{l[7]}</span></div>
      </div>
      <section className="panel bridge-panel bridge-catalog">
        <div className="bridge-heading"><Network size={32} strokeWidth={1.5} aria-hidden="true"/><h2>{l[4]}</h2></div>
        <p className="bridge-role">{l[5]}</p>
        <div className="bridge-catalog-label"><span>TORNEIRA</span><span>Opções de acionamento</span></div>
        <div className="bridge-options">
          {['Sensor de presença','Fechamento automático','Alavanca'].map(label=><div key={label}><span aria-hidden="true"/>{label}</div>)}
        </div>
        <p className="bridge-source">{l[9]}</p>
        <p className="bridge-catalog-limit">{l[11]}</p>
      </section>
    </div>
  </div>;
}
