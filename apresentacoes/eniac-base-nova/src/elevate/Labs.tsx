import { useId, useState } from 'react';
import { BrainCircuit, FileText, History, ListChecks, MessageSquare, Play, RotateCcw, TextCursor } from 'lucide-react';
import { Bars, Columns, Flow, Note, Panel } from './Primitives';

const steps: { token: string; candidates: [string, number][] }[] = [
  { token: 'A', candidates: [['A',70],['Brasília',20],['É',5],['Atualmente',3],['outros',2]] },
  { token: ' capital', candidates: [['capital',94],['cidade',3],['resposta',1],['sede',1],['outros',1]] },
  { token: ' do', candidates: [['do',96],['brasileira',2],['federal',1],['é',.5],['outros',.5]] },
  { token: ' Brasil', candidates: [['Brasil',97],['país',1],['Estado',.5],['território',.5],['outros',1]] },
  { token: ' é', candidates: [['é',95],['fica',2],['se',1],['atualmente',1],['outros',1]] },
  { token: ' Brasília', candidates: [['Brasília',92],['São',3],['Rio',2],['uma',1],['outros',2]] },
  { token: '.', candidates: [['.',90],[',',5],['!',2],['?',1],['outros',2]] },
];

export function TokenLab() {
  const [step, setStep] = useState(0);
  const next = steps[step];
  const answer = steps.slice(0, step);
  return <div className="e-stack">
    <Flow steps={[{icon:MessageSquare,title:'Contexto atual'},{icon:BrainCircuit,title:'Possíveis tokens'},{icon:ListChecks,title:'Escolha'},{icon:History,title:'Contexto atualizado',tone:'teal'}]} />
    <div className="e-live">
      <Columns>
        <Panel icon={MessageSquare} title="Contexto neste passo">
          <p>Qual é a capital do Brasil?</p>
          <p className="e-transcript" aria-live="polite">{answer.length ? answer.map(({token}, i)=><span className={i===step-1?'e-last-token':undefined} key={i}>{token}</span>) : 'Resposta ainda vazia'}</p>
          <p className="e-secondary">{step} de {steps.length} tokens gerados</p>
        </Panel>
        <Panel icon={TextCursor} title={next ? 'Possibilidades para o próximo token' : 'Sequência concluída'} tone="teal">
          {next ? <Bars values={next.candidates} /> : <p>A simulação termina aqui. Uma geração real pode parar por um marcador de fim ou por um limite configurado.</p>}
        </Panel>
      </Columns>
      <div className="e-actions">
        <button type="button" onClick={()=>setStep(step+1)} disabled={!next}><Play size={21} aria-hidden/>Gerar próximo token</button>
        <button type="button" aria-label="Reiniciar geração" onClick={()=>setStep(0)}><RotateCcw size={21} aria-hidden/>Reiniciar</button>
      </div>
    </div>
    <div className="e-paper">
      <Panel icon={TextCursor} title="Sequência predefinida" tone="teal"><p>{steps.map(({token})=><code key={token}>{token.trim()}</code>)}</p><p>Na sexta etapa, “Brasília” tem 92%. Na sétima, “.” tem 90%.</p></Panel>
    </div>
    <Note>Simulação predefinida. As probabilidades medem possíveis continuações, e não a veracidade da resposta.</Note>
  </div>;
}

const fmt = (value: number) => value.toLocaleString('pt-BR');

export function ContextLab() {
  const slider = useId();
  const [documents,setDocuments] = useState(12000);
  const limit = 20000;
  const total = 8000 + documents;
  const difference = limit - total;
  const used = Math.max(total, limit);
  const entries = [
    ['Instruções',1000,'#869EB8'], ['Histórico',4000,'#A9C1DB'], ['Documentos',documents,'#0F766E'],
    ['Pergunta',500,'#526D88'], ['Reserva para resposta',2500,'#2563EB'],
  ] as const;
  return <div className="e-stack e-budget">
    <div className="e-budget-count"><strong>{fmt(total)}</strong><span> / 20.000 tokens · limite hipotético</span></div>
    <div className="e-budget-track" role="img" aria-label={`Janela hipotética: ${fmt(total)} tokens somados, limite de 20.000`}>
      {entries.map(([name,n,color])=><span key={name} style={{width:`${100*n/used}%`,background:color}} />)}
      {difference<0 && <i style={{left:`${100*limit/used}%`}} aria-hidden />}
    </div>
    <dl>{entries.map(([name,n,color])=><div key={name}><dt><i style={{background:color}} />{name}</dt><dd>{fmt(n)}</dd></div>)}</dl>
    <div className="e-live"><label htmlFor={slider}><FileText size={26} aria-hidden /> Quantidade de tokens de documentos</label>
      <input id={slider} type="range" min="0" max="27000" step="500" value={documents} onChange={e=>setDocuments(e.currentTarget.valueAsNumber)} />
    </div>
    <p className={`e-status ${difference<0?'e-warn':'e-teal'}`} role="status">{difference<0
      ? `${fmt(-difference)} tokens além do limite`
      : `${fmt(difference)} tokens livres, além da reserva para a resposta`}</p>
    <Note>Se não couber, remova, resuma ou selecione conteúdo, divida a tarefa ou recupere documentos relevantes.</Note>
  </div>;
}
