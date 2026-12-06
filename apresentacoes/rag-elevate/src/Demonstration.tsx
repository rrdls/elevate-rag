import { useId, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, CircleCheck, FileText, RotateCcw } from 'lucide-react';
import { byId, corpus, fuse, scenarios } from './content/payment';

const number = (value: number, digits = 0) => value.toLocaleString('pt-BR', { maximumFractionDigits: digits, minimumFractionDigits: digits });
const dollars = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function Lab({ children, caption, className = '' }: { children: ReactNode; caption: string; className?: string }) {
  return <div className={`lesson-lab ${className}`}>{children}<p className="lab-caption">{caption}</p></div>;
}

function Range({ label, value, min, max, step = 1, suffix = '', digits = 0, onChange }: {
  label: string; value: number; min: number; max: number; step?: number; suffix?: string; digits?: number; onChange: (value: number) => void;
}) {
  const id = useId();
  return <div className="lab-range"><span><label htmlFor={id}><strong>{label}</strong></label><output htmlFor={id}>{number(value, digits)}{suffix}</output></span>
    <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={event => onChange(event.currentTarget.valueAsNumber)} />
  </div>;
}

function Stat({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return <div className="lab-stat"><span>{label}</span><strong>{value}</strong>{detail && <small>{detail}</small>}</div>;
}

function Segments({ values, selected, onChange, name }: { values: readonly string[]; selected: number; onChange: (index: number) => void; name: string }) {
  return <div className="lab-segments" role="group" aria-label={name}>{values.map((value, index) => <button type="button" key={value} aria-pressed={index === selected} onClick={() => onChange(index)}>{value}</button>)}</div>;
}

function Grounding() {
  const [grounded, setGrounded] = useState(1);
  return <Lab className="grounding-lab" caption="Simulação didática com respostas ilustrativas. Nenhum LLM foi executado.">
    <Segments values={['Sem contexto', 'Com contexto']} selected={grounded} onChange={setGrounded} name="Evidência fornecida" />
    <div className="grounding-grid">
      <section className="lab-box"><FileText size={35} aria-hidden="true" /><h3>Evidência na entrada</h3>{grounded ? <p>Payment Service v2.1 · Timeout de 5 segundos. Até 3 tentativas em falhas transitórias, com 2 segundos de intervalo. Sem retry automático nas operações de estorno.</p> : <p>Apenas a pergunta. Nenhum trecho da documentação foi fornecido.</p>}</section>
      <section className="lab-box node-active"><h3>Resposta ilustrativa</h3>{grounded ? <p>O timeout é de 5 segundos. Para falhas transitórias, são permitidas até 3 tentativas com intervalo de 2 segundos. Estornos não têm retry automático.</p> : <p>O Payment Service geralmente usa timeout de 30 segundos, até 3 tentativas e exponential backoff.</p>}
      <strong>{grounded ? 'Fundamentada no trecho exibido' : 'Sem apoio documental'}</strong></section>
    </div>
  </Lab>;
}

function Cost() {
  const [full, setFull] = useState(110000);
  const [selected, setSelected] = useState(2000);
  const [queries, setQueries] = useState(1000);
  const [price, setPrice] = useState(2);
  const month = queries * 30 * price / 1e6;
  return <Lab caption="Preço hipotético por milhão de tokens. Só entrada documental, sem saída, cache, recuperação, embeddings ou infraestrutura.">
    <div className="lab-two">
      <div className="lab-controls">
        <Range label="Tokens da documentação completa" value={full} min={20000} max={220000} step={1000} onChange={setFull} />
        <Range label="Tokens dos trechos relevantes" value={selected} min={500} max={20000} step={500} onChange={setSelected} />
        <Range label="Consultas por dia" value={queries} min={100} max={5000} step={100} onChange={setQueries} />
        <Range label="Preço de entrada (US$ por milhão)" value={price} min={0.5} max={10} step={0.5} digits={1} onChange={setPrice} />
      </div>
      <div className="lab-stats">
        <Stat label="Documentação completa / mês" value={dollars(month * full)} />
        <Stat label="Trechos relevantes / mês" value={dollars(month * selected)} />
        <Stat label="Redução de tokens dos documentos" value={`${number((1 - selected / full) * 100, 1)}%`} />
      </div>
    </div>
  </Lab>;
}

const querySteps = [
  { name: 'Consulta', text: 'O backend recebe a pergunta e a encaminha ao recuperador.', detail: ['Qual é a política de retry do Payment Service?'] },
  { name: 'Recuperação', text: 'A busca seleciona passagens específicas da documentação.', detail: ['D1 · Até 3 tentativas em falhas transitórias.', 'D2 · Intervalo de 2 segundos.', 'D3 · Estornos sem retry automático.'] },
  { name: 'Augmentação', text: 'O backend combina instrução, evidências e pergunta.', detail: ['Instrução · Fundamente a resposta nestes trechos.', 'Evidências · D1, D2 e D3, versão 2.1.', 'Pergunta · Qual é a política de retry?'] },
  { name: 'Geração', text: 'O gerador recebe a entrada e formula uma resposta.', detail: ['Falhas transitórias admitem até 3 tentativas, com 2 segundos de intervalo. Operações de estorno não têm retry automático.'] },
  { name: 'Resposta', text: 'A aplicação entrega a resposta e pode preservar as referências.', detail: ['Limite de 3 tentativas, intervalo de 2 segundos e exceção de estorno.', 'Fonte · Payment Service v2.1, D1–D3.'] },
];

function Query() {
  const [step, setStep] = useState(0);
  const current = querySteps[step];
  return <Lab caption="Simulação do fluxo de dados. Nenhum modelo ou mecanismo de busca foi executado.">
    <Segments values={querySteps.map(item => item.name)} selected={step} onChange={setStep} name="Etapa do pipeline" />
    <div className="lab-box query-stage" aria-live="polite"><h3>{step + 1} · {current.name}</h3><p>{current.text}</p><ul>{current.detail.map(line => <li key={line}>{line}</li>)}</ul></div>
    <div className="lab-arrows no-print"><button disabled={!step} onClick={() => setStep(step - 1)}><ArrowLeft size={20} />Anterior</button><button disabled={step === querySteps.length - 1} onClick={() => setStep(step + 1)}>Próxima etapa<ArrowRight size={20} /></button></div>
  </Lab>;
}

const chunkText = 'O Payment Service possui timeout de 5 segundos. Em caso de falha transitória, permite até 3 tentativas. O intervalo entre tentativas é de 2 segundos. O circuit breaker é ativado após 5 falhas consecutivas.';
const words = chunkText.split(' ');

function Chunk() {
  const [size, setSize] = useState(12);
  const [overlap, setOverlap] = useState(3);
  const chunks: string[][] = [];
  for (let start = 0; start < words.length; start += size - overlap) {
    chunks.push(words.slice(start, start + size));
    if (start + size >= words.length) break;
  }
  const indexed = chunks.reduce((count, item) => count + item.length, 0);
  return <Lab caption={`Exemplo por palavras · ${words.length} na origem · ${chunks.length} segmentos · ${indexed} palavras ao somar todos os recortes.`}>
    <div className="lab-two chunk-lab">
      <div className="lab-controls">
        <Range label="Tamanho do chunk" value={size} min={8} max={20} onChange={value => { setSize(value); setOverlap(Math.min(overlap, value - 3)); }} />
        <Range label="Sobreposição" value={overlap} min={0} max={Math.min(8, size - 3)} onChange={setOverlap} />
        <div className="lab-box"><h3>Documento original</h3><p>{chunkText}</p></div>
      </div>
      <div className="chunk-results" tabIndex={0} aria-label="Chunks resultantes">{chunks.map((chunk, index) => <div key={index}><code>CHUNK {index + 1}</code><p>{index > 0 && overlap > 0 && <mark>{chunk.slice(0, overlap).join(' ')}</mark>} {chunk.slice(index === 0 ? 0 : overlap).join(' ')}</p></div>)}</div>
    </div>
  </Lab>;
}

function Vector() {
  const [angle, setAngle] = useState(35);
  const [lengthA, setLengthA] = useState(1);
  const [lengthB, setLengthB] = useState(1);
  const [unit, setUnit] = useState(false);
  const id = useId();
  const rad = angle * Math.PI / 180;
  const a = unit ? 1 : lengthA;
  const b = unit ? 1 : lengthB;
  const cosine = Math.cos(rad);
  const dot = a * b * cosine;
  const x = 335 + b * 72 * cosine;
  const y = 240 - b * 72 * Math.sin(rad);
  const ax = 335 + a * 72;
  const distance = Math.hypot(a - b * cosine, b * Math.sin(rad));
  return <Lab caption="Vetores geométricos simulados. Fixe o ângulo, varie as magnitudes e depois normalize ambos.">
    <div className="lab-two vector-lab">
      <div className="lab-controls">
        <Range label="Ângulo entre os vetores" value={angle} min={0} max={180} suffix="°" onChange={setAngle} />
        <Range label="Magnitude de A" value={lengthA} min={0.5} max={3} step={0.1} digits={1} onChange={setLengthA} />
        <Range label="Magnitude de B" value={lengthB} min={0.5} max={3} step={0.1} digits={1} onChange={setLengthB} />
        <label className="lab-checkbox"><input type="checkbox" checked={unit} onChange={event => setUnit(event.currentTarget.checked)} /> Normalizar vetores</label>
      </div>
      <div className="vector-canvas">
        <svg viewBox="0 0 650 275" role="img" aria-label={`Vetores com ângulo de ${angle} graus e normas ${a} e ${b}`}>
          <defs>
            <marker id={id + 'a'} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#0f766e" /></marker>
            <marker id={id + 'b'} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#2563eb" /></marker>
          </defs>
          <path d="M50 240 H610 M335 18 V258" stroke="#cbd5e1" strokeWidth="2" />
          <line x1={ax} y1={240} x2={x} y2={y} stroke="#64748b" strokeWidth="2" strokeDasharray="7 6" />
          {angle > 0 && <path d={`M 369 240 A 34 34 0 0 0 ${335 + 34 * cosine} ${240 - 34 * Math.sin(rad)}`} stroke="#64748b" strokeWidth="2" fill="none" />}
          <line x1={335} y1={240} x2={ax} y2={240} stroke="#0f766e" strokeWidth="4" markerEnd={`url(#${id}a)`} />
          <line x1={335} y1={240} x2={x} y2={y} stroke="#2563eb" strokeWidth="4" markerEnd={`url(#${id}b)`} />
          <text x={ax + 14} y={260} fill="#0f766e">A</text>
          <text x={x + 12} y={Math.max(y - 8, 24)} fill="#1d4ed8">B</text>
        </svg>
        <div className="vector-stats"><Stat label="Cosseno" value={number(cosine, 3)} /><Stat label="Distância" value={number(distance, 3)} /><Stat label="Produto escalar" value={number(dot, 3)} /></div>
      </div>
    </div>
  </Lab>;
}

const tokens = (text: string): string[] => text.toLowerCase().match(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu) ?? [];
const parsed = corpus.map(chunk => tokens(`${chunk.service} ${chunk.text}`));
const averageLength = parsed.reduce((sum, doc) => sum + doc.length, 0) / parsed.length;

function Bm25() {
  const [query, setQuery] = useState('PAY-042');
  const [k, setK] = useState(1.2);
  const [b, setB] = useState(0.75);
  const idf = [...new Set(tokens(query))].map(term => {
    const df = parsed.filter(doc => doc.includes(term)).length;
    return [term, Math.log1p((parsed.length - df + 0.5) / (df + 0.5))] as const;
  });
  const ranks = parsed.map((doc, index) => {
    const score = idf.reduce((sum, [term, weight]) => {
      const frequency = doc.filter(item => item === term).length;
      return frequency ? sum + weight * frequency * (k + 1) / (frequency + k * (1 - b + b * doc.length / averageLength)) : sum;
    }, 0);
    return { chunk: corpus[index], score };
  }).filter(item => item.score > 0).sort((a, b) => b.score - a.score);
  return <Lab caption="Cálculo local, com análise simples dos termos e IDF positiva. Scores dependem do corpus e do analisador.">
    <div className="lab-two">
      <div className="lab-controls">
        <label className="lab-input"><strong>Consulta</strong><input value={query} maxLength={90} onChange={event => setQuery(event.currentTarget.value)} /></label>
        <Range label="k₁ · Saturação da frequência" value={k} min={0.2} max={3} step={0.1} digits={1} onChange={setK} />
        <Range label="b · Normalização de comprimento" value={b} min={0} max={1} step={0.05} digits={2} onChange={setB} />
      </div>
      <div className="rank-list bm-ranking" aria-live="polite"><h3>Ranking lexical</h3>{ranks.slice(0, 5).map(({ chunk, score }) => <p key={chunk.id}><code>{chunk.id}</code><span>{chunk.title}</span><strong>{number(score, 3)}</strong></p>)}{ranks.length === 0 && <p>Nenhum termo da consulta corresponde aos oito trechos.</p>}</div>
    </div>
  </Lab>;
}

function TopK() {
  const [k, setK] = useState(3);
  const [size, setSize] = useState(500);
  return <Lab caption="Estimativa para chunks uniformes. Reserve espaço adicional para instruções, pergunta, metadados e geração.">
    <div className="lab-two topk-lab">
      <div className="lab-controls"><Range label="Top-K · limite de trechos" value={k} min={1} max={15} onChange={setK} /><Range label="Tokens por trecho" value={size} min={100} max={1500} step={50} onChange={setSize} /></div>
      <Stat label="Orçamento documental estimado" value={`${number(k * size)} tokens`} detail={`${k} trechos × ${number(size)} tokens`} />
    </div>
    <div className="topk-blocks" aria-hidden="true">{Array.from({ length: k }, (_, item) => <span key={item}>{item + 1}</span>)}</div>
  </Lab>;
}

function Retrieval() {
  const [scenario, setScenario] = useState(0);
  const [method, setMethod] = useState(2);
  const [k, setK] = useState(3);
  const [service, setService] = useState(true);
  const [version, setVersion] = useState(true);
  const current = scenarios[scenario];
  function eligible(id: string) {
    const item = byId.get(id);
    return item && (!service || item.service === 'Payment Service') && (!version || item.version === '2.1');
  }
  function reset() {
    setScenario(0); setMethod(2); setK(3); setService(true); setVersion(true);
  }
  const lexical = current.lexical.filter(eligible);
  const dense = current.dense.filter(eligible);
  const ranking = (method === 0 ? lexical : dense).map(id => ({ id, score: null as number | null }));
  const results = (method === 2 ? fuse([lexical, dense]).map(([id, score]) => ({ id, score })) : ranking).slice(0, k);
  const matched = results.filter(item => current.evidence.includes(item.id)).length;
  return <Lab className="retrieval-lab" caption="Simulação com rankings lexical e denso predefinidos. Pré-filtros, RRF, Top-K e cobertura são calculados localmente.">
    <div className="lab-two">
      <div className="lab-controls">
        <label className="lab-input"><strong>Consulta</strong><select value={scenario} onChange={event => setScenario(Number(event.currentTarget.value))}>{scenarios.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}</select></label>
        <p className="active-query">{current.question}</p>
        <Segments values={['Lexical', 'Densa', 'Híbrida']} selected={method} onChange={setMethod} name="Estratégia de recuperação" />
        <Range label="Top-K" value={k} min={1} max={5} onChange={setK} />
        <label className="lab-checkbox"><input type="checkbox" checked={service} onChange={event => setService(event.currentTarget.checked)} /> Somente Payment Service</label>
        <label className="lab-checkbox"><input type="checkbox" checked={version} onChange={event => setVersion(event.currentTarget.checked)} /> Somente versão 2.1</label>
      </div>
      <div className="retrieval-results" aria-live="polite">
        <div className="retrieval-summary"><strong>Cobertura · {matched}/{current.evidence.length} evidências</strong><button className="no-print" onClick={reset} aria-label="Reiniciar laboratório"><RotateCcw size={21} /></button></div>
        {results.map(({ id, score }, index) => {
          const chunk = byId.get(id)!;
          return <div className="retrieval-hit" key={id}><code>{index + 1}º · {id}</code><div><strong>{chunk.title}</strong><small>{chunk.service} · {chunk.version}</small></div><div>{current.evidence.includes(id) && <CircleCheck size={24} aria-label="Evidência esperada" />}{score !== null && <code>{number(score, 5)}</code>}</div></div>;
        })}
      </div>
    </div>
  </Lab>;
}

const labs = { grounding: Grounding, cost: Cost, query: Query, chunk: Chunk, vector: Vector, bm25: Bm25, topk: TopK, retrieval: Retrieval };
type LabName = keyof typeof labs;
export function isDemonstration(name: string): name is LabName {
  return Object.hasOwn(labs, name);
}

export function Demonstration({ name }: { name: LabName }) {
  const Component = labs[name];
  return <Component />;
}
