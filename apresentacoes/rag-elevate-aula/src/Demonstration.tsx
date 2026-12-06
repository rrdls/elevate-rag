import { useId, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, CircleCheck, FileText, RotateCcw } from 'lucide-react';
import { byId, corpus, fuse, scenarios } from './content/payment';

const number = (value: number, digits = 0) => value.toLocaleString('pt-BR', { maximumFractionDigits: digits, minimumFractionDigits: digits });
const dollars = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });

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

const groundingQuestion = 'Qual é a configuração de timeout e retry do Payment Service?';
const groundingEvidence = 'Payment Service v2.1 · Timeout de 5 segundos. Até 3 tentativas em falhas transitórias, com 2 segundos de intervalo. Sem retry automático nas operações de estorno.';
const groundedAnswer = 'O timeout é de 5 segundos. Para falhas transitórias, são permitidas até 3 tentativas com intervalo de 2 segundos. Estornos não têm retry automático.';
const ungroundedAnswer = 'O Payment Service geralmente usa timeout de 30 segundos, até 3 tentativas e exponential backoff.';

function Grounding() {
  const [grounded, setGrounded] = useState(0);
  const [copyState, setCopyState] = useState('');
  const prompt = grounded ? `Responda com base na documentação a seguir.\n\n${groundingEvidence}\n\n${groundingQuestion}` : groundingQuestion;
  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopyState('Copiado');
    } catch {
      setCopyState('Selecione o texto do prompt para copiar.');
    }
  }
  return <Lab className="grounding-lab" caption="Respostas ilustrativas. Nenhum LLM foi executado.">
    <div className="lab-live lesson-data">
      <Segments values={['Sem contexto', 'Com contexto']} selected={grounded} onChange={value => { setGrounded(value); setCopyState(''); }} name="Evidência fornecida" />
      <div className="grounding-grid">
        <section className="lab-box"><FileText size={35} aria-hidden="true" /><h3>Prompt enviado ao LLM</h3>
          {grounded ? <p>{groundingEvidence}</p> : <p>{groundingQuestion}</p>}
          <button className="study-reset no-print" onClick={copyPrompt}>Copiar prompt para demonstração</button><p aria-live="polite">{copyState}</p>
        </section>
        <section className="lab-box node-active"><h3>Resposta ilustrativa</h3><p>{grounded ? groundedAnswer : ungroundedAnswer}</p>
          <strong>{grounded ? 'Fundamentada no trecho exibido' : 'Sem apoio documental'}</strong>
        </section>
      </div>
    </div>
    <div className="print-only grounding-grid">
      <section className="lab-box"><h3>Sem documentação</h3><p>{ungroundedAnswer}</p><strong>Sem apoio documental</strong></section>
      <section className="lab-box node-active"><h3>Com documentação v2.1</h3><p>{groundingEvidence}</p><strong>Resposta apoiada no trecho exibido</strong></section>
    </div>
  </Lab>;
}

function Cost() {
  const [full, setFull] = useState(100000);
  const [selected, setSelected] = useState(2000);
  const [queries, setQueries] = useState(1000);
  const [price, setPrice] = useState("2");
  const priceNumber = Math.max(0, Number(price) || 0);
  const month = queries * 30 * priceNumber / 1e6;
  return <Lab caption="Preço hipotético por milhão de tokens. Só entrada documental, sem saída, cache, recuperação, embeddings ou infraestrutura.">
    <div className="lab-two">
      <div className="lab-controls">
        <Range label="Tokens da documentação completa" value={full} min={10000} max={1000000} step={10000} onChange={setFull} />
        <Range label="Tokens dos trechos relevantes" value={selected} min={500} max={10000} step={500} onChange={setSelected} />
        <Range label="Consultas por dia" value={queries} min={100} max={10000} step={100} onChange={setQueries} />
        <label className="lab-input"><strong>Preço de entrada (US$ por milhão)</strong><input type="number" value={price} min={0} step="any" onChange={e => setPrice(e.currentTarget.value)} /></label>
      </div>
      <div className="lab-stats">
        <Stat label="Documentação completa / mês" value={dollars(month * full)} />
        <Stat label="Trechos relevantes / mês" value={dollars(month * selected)} />
        <Stat label="Economia mensal estimada" value={dollars(month * (full - selected))} detail={`${number((1 - selected / full) * 100, 1)}% menos tokens documentais`} />
      </div>
    </div>
  </Lab>;
}

const queryQuestion = 'Qual é a política de retry do Payment Service?';
const querySteps = [
  { name: 'Consulta', text: 'O backend recebe a pergunta do usuário.', detail: ['{ "question": "' + queryQuestion + '" }'] },
  { name: 'Recuperação', text: 'O índice devolve os dois registros.', detail: ['payment-001 · Timeout de 5 segundos.', 'payment-002 · Até 3 tentativas, com intervalo de 2 segundos.'] },
  { name: 'Augmentation', text: 'O contexto chega ao modelo junto à instrução e à pergunta.', detail: ['Instrução · Responda com base no contexto fornecido.', '[1] Timeout de 5 segundos.', '[2] Até 3 tentativas, com intervalo de 2 segundos.', 'Pergunta · ' + queryQuestion] },
  { name: 'Geração', text: 'O LLM sintetiza os dois trechos.', detail: ['Até 3 tentativas, com intervalo de 2 segundos entre elas. O timeout configurado é de 5 segundos. [1][2]'] },
  { name: 'Resposta', text: 'O backend entrega a resposta com as referências.', detail: ['Resposta · Até 3 tentativas, com intervalo de 2 segundos. Timeout de 5 segundos.', 'payment-001 · payment-service.md · Timeout', 'payment-002 · payment-service.md · Retry'] },
];

function Query() {
  const [step, setStep] = useState(0);
  const current = querySteps[step];
  return <Lab caption="Simulação do fluxo de dados com registros fictícios.">
    <div className="lab-live lesson-data">
      <Segments values={querySteps.map(item => item.name)} selected={step} onChange={setStep} name="Etapa do pipeline" />
      <div className="lab-box query-stage" aria-live="polite"><h3>{step + 1} · {current.name}</h3><p>{current.text}</p><ul>{current.detail.map(line => <li key={line}>{line}</li>)}</ul></div>
      <div className="lab-arrows no-print"><button disabled={!step} onClick={() => setStep(step - 1)}><ArrowLeft size={20} />Anterior</button>
        {step < querySteps.length - 1 ? <button onClick={() => setStep(step + 1)}>Próxima etapa<ArrowRight size={20} /></button> : <button onClick={() => setStep(0)}>Reiniciar<RotateCcw size={20} /></button>}
      </div>
    </div>
    <dl className="print-only study-rows">{querySteps.map((item, index) => <div key={item.name}><dt>{item.name}</dt><dd>{index===0 ? queryQuestion : item.detail.join(' · ')}</dd></div>)}</dl>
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
        <Range label="Tamanho do chunk" value={size} min={5} max={25} onChange={value => { setSize(value); setOverlap(Math.min(overlap, value - 1)); }} />
        <Range label="Sobreposição" value={overlap} min={0} max={Math.min(10, size - 1)} onChange={setOverlap} />
        <div className="lab-box"><h3>Documento original</h3><p>{chunkText}</p></div><button className="study-reset no-print" onClick={() => { setSize(12); setOverlap(3); }}>Restaurar parâmetros</button>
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
  const scale = Math.min(133, 217 / Math.max(a, b));
  const x = 335 + b * scale * cosine;
  const y = 240 - b * scale * Math.sin(rad);
  const ax = 335 + a * scale;
  const distance = Math.hypot(a - b * cosine, b * Math.sin(rad));
  return <Lab caption="Vetores geométricos simulados. Fixe o ângulo, varie as magnitudes e depois normalize ambos.">
    <div className="lab-two vector-lab">
      <div className="lab-controls">
        <Range label="Ângulo entre os vetores" value={angle} min={0} max={180} step={5} suffix="°" onChange={setAngle} />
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
  const capacity = 16000, reserved = 4000, budget = capacity - reserved;
  const tokens = k * size;
  const remaining = budget - tokens;
  const docsWidth = Math.min(tokens, budget) / capacity * 100;
  return <Lab caption="Estimativa com tamanho médio por trecho. A reserva inclui instruções, histórico, pergunta e saída.">
    <div className="lab-two topk-lab">
      <div className="lab-controls"><Range label="Top-K · limite de trechos" value={k} min={1} max={20} onChange={setK} /><Range label="Tokens por trecho" value={size} min={100} max={2000} step={100} onChange={setSize} /></div>
      <div className="budget-stats"><Stat label="Tokens recuperados" value={`${number(tokens)} tokens`} detail={`${k} trechos × ${number(size)} tokens`} /><Stat label="Orçamento para documentos" value="12.000 tokens" /></div>
    </div>
    <div className={`budget-bar ${remaining < 0 ? 'budget-over' : ''}`} aria-label="Ocupação da janela de 16.000 tokens"><span style={{width:'25%'}}>Reserva · 4.000</span><span style={{width:`${docsWidth}%`}} aria-hidden="true" /></div>
    <div className="budget-status" aria-live="polite"><span>Documentos · {number(tokens)} tokens</span><strong>{remaining >= 0 ? `${number(remaining)} tokens restantes` : `Excede o orçamento em ${number(-remaining)} tokens`}</strong></div>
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
  const lexical = current.lexical.filter(([id]) => eligible(id));
  const dense = current.dense.filter(([id]) => eligible(id));
  const selected = method === 2 ? fuse([lexical.map(([id]) => id), dense.map(([id]) => id)]) : method === 0 ? lexical : dense;
  const results = selected.slice(0, k);
  const matched = results.filter(([id]) => current.evidence.includes(id)).length;
  return <Lab className="retrieval-lab" caption="Simulação com rankings lexical e denso predefinidos. Pré-filtros, RRF, Top-K e cobertura são calculados localmente.">
    <div className="lab-two">
      <div className="lab-controls">
        <label className="lab-input"><strong>Consulta</strong><select aria-label="Consulta" value={scenario} onChange={event => setScenario(Number(event.currentTarget.value))}>{scenarios.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}</select></label>
        <p className="active-query">{current.question}</p>
        <Segments values={['Lexical', 'Densa', 'Híbrida']} selected={method} onChange={setMethod} name="Estratégia de recuperação" />
        <Range label="Top-K" value={k} min={1} max={8} onChange={setK} />
        <label className="lab-checkbox"><input type="checkbox" checked={service} onChange={event => setService(event.currentTarget.checked)} /> Somente Payment Service</label>
        <label className="lab-checkbox"><input type="checkbox" checked={version} onChange={event => setVersion(event.currentTarget.checked)} /> Somente versão 2.1</label>
      </div>
      <div className="retrieval-results" aria-live="polite">
        <div className="retrieval-summary"><strong>Cobertura · {matched}/{current.evidence.length} evidências</strong><button className="no-print" onClick={reset} aria-label="Reiniciar laboratório"><RotateCcw size={21} /></button></div>
        <div className="retrieval-scroll" tabIndex={0} aria-label="Trechos recuperados">{results.map(([id, score], index) => {
          const chunk = byId.get(id)!;
          return <div className="retrieval-hit" key={id}><code>{index + 1}º · {id}</code><div><strong>{chunk.title}</strong><small>{chunk.service} · {chunk.version}</small><p>{chunk.text}</p></div><div>{current.evidence.includes(id) && <CircleCheck size={24} aria-label="Evidência esperada" />}<code>{number(score, method === 2 ? 5 : 2)}</code></div></div>;
        })}{results.length === 0 && <p>Nenhum candidato elegível.</p>}</div>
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
