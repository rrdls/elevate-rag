import { useId, useState } from 'react';
import { ArrowRight, BookOpen, BrainCircuit, Database, FileText, Files, GitMerge, Hash, Layers, ListChecks, MessageSquare, Search } from 'lucide-react';
import { Columns, Diagram, Edge, Items, Node, Note, Panel, Quote } from './Primitives';
import { Code, Compare, Sheet } from './Teaching';
import { modulePages } from './Series';

const recording = '/gravacao/capitulo-4#';
const sources = {
  embeddings: recording+'4-1-representacoes-e-embeddings',
  cosine: recording+'4-2-similaridade-busca-vetorial-e-armazenamento',
  lexical: recording+'4-3-busca-lexical-e-bm25',
  hybrid: recording+'4-4-busca-hibrida-e-fusao-de-rankings',
  comparison: recording+'4-5-comparacao-pratica-dos-mecanismos-de-busca',
};

const lessons = [
  ['4.1','Similaridade semântica','Recuperação de informações com base na proximidade de significado, mesmo quando os textos utilizam palavras diferentes.',BrainCircuit,sources.embeddings],
  ['4.2','Similaridade lexical','Recuperação baseada na correspondência de termos, considerando sua frequência, raridade e distribuição nos documentos.',Hash,sources.lexical],
  ['4.3','Busca híbrida','Combinação de mecanismos de recuperação para aproveitar sinais complementares de relevância.',GitMerge,sources.hybrid],
] as const;
const {opening,page}=modulePages(4,lessons,{});

const remoteQuery = 'Como conectar de casa?';
const sampleEmbedding = '[0.12, -0.83, 0.29, …, 0.41]';
const vpnQuery = 'Como corrigir o erro VPN-403 ao conectar de casa?';
const corpus = {
  D1: {title:'VPN-403 e acesso remoto', text:'VPN-403: o cliente VPN rejeitou o certificado. Renove o certificado para recuperar o acesso remoto.'},
  D2: {title:'Guia de acesso remoto', text:'Para usar a rede corporativa fora do escritório, configure o cliente VPN.'},
  D3: {title:'Erro VPN-404', text:'O erro VPN-404 ocorre quando o servidor VPN está indisponível.'},
  D4: {title:'Referência do erro VPN-403', text:'VPN-403: o cliente VPN não abriu a sessão.'},
} as const;

function SemanticMap() {
  return <Diagram height={330} label="Mapa conceitual. A frase conectar de casa aparece perto de acessar a rede fora do escritório. O texto sobre despesas de hotel aparece em outra região.">
    <rect x={1} y={1} width={1486} height={325} rx={22} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={2}/>
    <text x={75} y={50} className="e-svg-small">Espaço vetorial · representação ilustrativa em 2D</text>
    <path d="M46 291 H1440 M46 291 V28" fill="none" stroke="#94A3B8" strokeWidth={2}/>
    <ellipse cx={438} cy={169} rx={336} ry={108} fill="#E7F1F1" stroke="#0F766E" strokeDasharray="7 7" opacity=".83"/>
    <ellipse cx={1119} cy={157} rx={225} ry={85} fill="#EFF6FF" stroke="#245585" strokeDasharray="7 7" opacity=".83"/>
    <path d="M260 134 L346 203" fill="none" stroke="#0F766E" strokeWidth={2} strokeDasharray="5 5"/>
    <circle cx={260} cy={134} r={8} fill="#0F766E"/>
    <text x={278} y={139} fill="#0F172A" fontSize={24} fontWeight={690}>conectar de casa</text>
    <circle cx={346} cy={203} r={8} fill="#0F766E"/>
    <text x={364} y={210} fill="#0F172A" fontSize={24} fontWeight={690}>acessar a rede fora do escritório</text>
    <circle cx={1018} cy={151} r={8} fill="#245585"/>
    <text x={1036} y={158} fill="#0F172A" fontSize={24} fontWeight={690}>despesas de hotel</text>
  </Diagram>;
}

const anglePresets = [[0,'Mesma direção'],[90,'Ortogonal'],[180,'Direções opostas']] as const;
function cosineAt(angle:number) {
  if (angle===90) return 0;
  return Math.cos(angle*Math.PI/180);
}
function formatCosine(angle:number) {
  return cosineAt(angle).toLocaleString('pt-BR',{maximumFractionDigits:2}).replace('-','−');
}
function describeAngle(angle:number) {
  return anglePresets.find(([degrees])=>degrees===angle)?.[1] ?? (angle<90?'Ângulo agudo':'Ângulo obtuso');
}

function AngleSketch({angle}: {angle:number}) {
  const arrowA=useId();
  const arrowB=useId();
  const radians=angle*Math.PI/180;
  const x0=250;
  const y0=189;
  const length=125;
  const arcRadius=44;
  const x=x0+length*cosineAt(angle);
  const y=y0-length*Math.sin(radians);

  return <svg className="e-vector-sketch" viewBox="0 0 500 231" role="img"
    aria-label={`Vetores A e B a ${angle} graus. ${describeAngle(angle)}. Cosseno ${formatCosine(angle)}.`}>
    <defs>
      <marker id={arrowA} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={4} markerHeight={4} orient="auto">
        <path d="M1 1 L9 5 1 9" fill="none" stroke="#0F172A" strokeWidth={1.7}/>
      </marker>
      <marker id={arrowB} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={5} markerHeight={5} orient="auto">
        <path d="M1 1 L9 5 1 9" fill="none" stroke="#0F766E" strokeWidth={1.7}/>
      </marker>
    </defs>
    <path d="M45 189 H455 M250 213 V38" fill="none" stroke="#CBD5E1" strokeWidth={2}/>
    {angle===90
      ? <path d="M250 168 H271 V189" fill="none" stroke="#0F766E" strokeWidth={2}/>
      : angle>0 && <path d={`M${x0+arcRadius} ${y0} A${arcRadius} ${arcRadius} 0 0 0 ${x0+arcRadius*cosineAt(angle)} ${y0-arcRadius*Math.sin(radians)}`} fill="none" stroke="#0F766E" strokeWidth={2.5}/>}
    <line x1={x0} y1={y0} x2={x0+length} y2={y0} stroke="#0F172A" strokeWidth={5} markerEnd={`url(#${arrowA})`}/>
    <line x1={x0} y1={y0} x2={x} y2={y} stroke="#0F766E" strokeWidth={angle===0?3:4}
      strokeDasharray={angle===0?'8 5':undefined} markerEnd={`url(#${arrowB})`}/>
    <circle cx={x0} cy={y0} r={5} fill="#0F172A"/>
    <text x={x0+length+12} y={y0+24} fill="#0F172A" fontSize={22} fontWeight={750}>A</text>
    <text x={x} y={y-15} fill="#0F766E" fontSize={22} fontWeight={750} textAnchor="middle">B</text>
  </svg>;
}

function CosineLab() {
  const [angle,setAngle]=useState(45);
  return <>
    <div className="e-live e-window-lab">
      <div className="e-angle-controls">
        <label>Ângulo entre A e B <input type="range" min={0} max={180} value={angle}
          aria-valuetext={angle+' graus'} onChange={e=>setAngle(Number(e.currentTarget.value))}/></label>
        <div className="e-segment" role="group" aria-label="Ângulos de referência">
          {anglePresets.map(([degrees])=><button key={degrees} type="button" aria-pressed={angle===degrees}
            onClick={()=>setAngle(degrees)}>{degrees}°</button>)}
        </div>
      </div>
      <div className="e-angle-result" aria-live="polite">
        <Columns>
          <Panel icon={BrainCircuit} title="Direção dos vetores"><AngleSketch angle={angle}/></Panel>
          <Panel icon={Layers} title={describeAngle(angle)} tone="teal">
            <dl className="e-vector-values">
              <div><dt>Ângulo</dt><dd>{angle}°</dd></div>
              <div><dt>Cosseno</dt><dd>{formatCosine(angle)}</dd></div>
            </dl>
          </Panel>
        </Columns>
      </div>
    </div>
    <div className="e-paper">
      <Compare cards={anglePresets.map(([degrees,label])=>[label,
        <><AngleSketch angle={degrees}/><p><strong>{degrees}° · cosseno {formatCosine(degrees)}</strong></p></>,Layers])}/>
    </div>
    <div className="e-cosine-definition">
      <div className="e-cosine-equation" role="math" aria-label="Cosseno de A e B igual ao produto escalar de A e B dividido pelo produto das normas de A e B">
        <span>cos(A, B) =</span>
        <span className="e-cosine-fraction"><span>A · B</span><span>‖A‖ × ‖B‖</span></span>
      </div>
      <p><strong>A · B</strong> · produto escalar, a soma dos produtos das coordenadas correspondentes.<br/>
        <strong>‖A‖ e ‖B‖</strong> · normas euclidianas, os comprimentos dos vetores.</p>
    </div>
    <Note>De −1 a 1, independentemente do comprimento. O score mede similaridade vetorial, sem indicar chance de acerto.</Note>
  </>;
}

type DocumentId = keyof typeof corpus;
const lexical: DocumentId[] = ['D4','D1','D3'];
const semantic: DocumentId[] = ['D2','D1'];
const rrfConstant = 60;
const scores = new Map<DocumentId,number>();
for (const ranking of [lexical,semantic]) {
  ranking.forEach((id,index)=>scores.set(id,(scores.get(id)??0)+1/(rrfConstant+index+1)));
}
const sortedScores = [...scores].sort((a,b)=>b[1]-a[1]);
const combined = sortedScores.map(([id,score],index)=>({
  id,score,
  position:sortedScores.findIndex(([,otherScore])=>otherScore===score)+1,
  tied:score===sortedScores[index-1]?.[1] || score===sortedScores[index+1]?.[1],
}));

function Ranking({items}: {items:DocumentId[]}) {
  return <ol className="e-ranking e-vpn-ranking">{items.map(id=>
    <li key={id} data-document={id} data-highlight={id==='D1' || undefined}><strong>{id}</strong> · {corpus[id].title}</li>)}</ol>;
}

function FusedRanking() {
  return <ol className="e-ranking e-vpn-ranking e-fused-ranking">
    {combined.map(({id,score,position,tied})=>
      <li key={id} data-document={id} data-highlight={id==='D1' || undefined}>
        <span><strong>{position}º · {id}</strong> · {corpus[id].title}</span>
        <span className="e-rrf-value">{lexicalNumber(score,6)}{tied && <small>empate</small>}</span>
      </li>)}
  </ol>;
}

function FusionLists({channel}: {channel:'both'|'lexical'|'semantic'}) {
  return <Compare cards={[
    ['Lexical · BM25',<Ranking items={lexical}/>,Hash,channel==='semantic'?'neutral':'blue'],
    ['Semântica',<Ranking items={semantic}/>,Layers,channel==='lexical'?'neutral':'blue'],
    [channel==='both'?'Ranking combinado · RRF':'Lista do canal',
      channel==='both'?<FusedRanking/>:<Ranking items={channel==='lexical'?lexical:semantic}/>,ListChecks],
  ]}/>;
}
function FusionLab() {
  const [channel,setChannel]=useState<'both'|'lexical'|'semantic'>('both');
  return <>
    <div className="e-rrf-math">
      <div className="e-bm25-equation" role="math" aria-label="RRF de d é a soma, para cada ranking r que contém d, de um dividido por k mais a posição de d em r">
        <span>RRF(d) =</span>
        <span className="e-bm25-sum">∑<sub>r: d ∈ r</sub></span>
        <span className="e-cosine-fraction"><span>1</span><span>k + rank<sub>r</sub>(d)</span></span>
      </div>
      <p><strong>d</strong> · documento <strong>r</strong> · ranking de um mecanismo<br/>
        <strong>rank<sub>r</sub>(d)</strong> · posição de d na lista, a partir de 1. Listas sem d contribuem com zero.<br/>
        <strong>k</strong> · parâmetro que controla a influência das posições. Aqui, k = {rrfConstant}.</p>
    </div>
    <div className="e-live e-rrf-rankings">
      <div className="e-segment" role="group" aria-label="Rankings incluídos">
        {([['both','Ambos'],['lexical','Só BM25'],['semantic','Só semântica']] as const).map(([id,label])=>
          <button type="button" key={id} aria-pressed={channel===id} onClick={()=>setChannel(id)}>{label}</button>)}
      </div>
      <div aria-live="polite"><FusionLists channel={channel}/></div>
    </div>
    <div className="e-paper e-rrf-rankings"><FusionLists channel="both"/></div>
    <div className="e-rrf-parameters">
      <p><strong>D1 · 1/(60 + 2) + 1/(60 + 2) ≈ {lexicalNumber(scores.get('D1') ?? 0,6)}</strong></p>
      <p><strong>k menor</strong> valoriza as primeiras posições. <strong>k maior</strong> reduz a diferença relativa e pode favorecer presença em várias listas.</p>
    </div>
    <Note>Scores calculados sobre rankings ilustrativos. Um candidato pode acumular contribuições de várias listas.</Note>
  </>;
}

const hypotheticalScores = [['D1',12,0.95],['D2',20,0.40],['D3',8,0.90]] as const;
function FusionScales() {
  return <div className="e-fusion-scales">
    <Compare cards={[
      ['BM25 · exemplo 18,30','Pontua relevância lexical. A escala varia com a consulta e a coleção.',Hash,'neutral'],
      ['Cosseno · exemplo 0,95','Mede similaridade entre direções. Intervalo de −1 a 1.',Layers],
    ]}/>
    <div className="e-direct-sum">
      <p><strong>Soma direta</strong> <span>Scores hipotéticos, independentes do corpus de VPN.</span></p>
      <Sheet headers={['Documento','BM25','Cosseno','Soma direta']} rows={hypotheticalScores.map(([id,bm25,cosine])=>[
        id,lexicalNumber(bm25,2),lexicalNumber(cosine,2),
        id==='D2'?<strong>{lexicalNumber(bm25+cosine,2)} · 1º</strong>:lexicalNumber(bm25+cosine,2),
      ])}/>
      <p>D2 fica em primeiro pela magnitude do BM25, mesmo com o menor cosseno.</p>
    </div>
    <Compare cards={[
      ['Fusão por scores','Normaliza ou calibra para tornar os scores comparáveis. A combinação pode usar pesos.',ListChecks,'neutral'],
      ['Fusão por rankings','Combina as posições nas listas. O RRF é um exemplo.',GitMerge],
    ]}/>
  </div>;
}

function HybridFlow() {
  return <Diagram height={352} label="A consulta alimenta buscas lexical e semântica. As listas convergem na fusão, que gera o ranking combinado.">
    <Node x={12} y={127} w={205} h={90} icon={MessageSquare} lines={['Consulta']}/>
    <Edge d="M217 172 H255 V86 H290"/><Edge d="M255 172 V257 H290"/>
    <Node x={303} y={42} w={257} h={88} icon={Hash} lines={['Busca lexical']}/>
    <Node x={303} y={213} w={257} h={88} icon={Search} lines={['Busca','semântica']}/>
    <Edge d="M560 86 H606"/><Edge d="M560 257 H606"/>
    <Node x={619} y={42} w={276} h={88} icon={FileText} lines={['Ranking lexical']}/>
    <Node x={619} y={213} w={276} h={88} icon={Layers} lines={['Ranking','semântico']}/>
    <Edge d="M895 86 H938 V156 H973"/><Edge d="M895 257 H938 V188 H973"/>
    <Node x={986} y={127} w={175} h={90} icon={GitMerge} lines={['Fusão']} tone="dark"/>
    <Edge d="M1161 172 H1212"/>
    <Node x={1225} y={127} w={248} h={90} icon={ListChecks} lines={['Ranking','combinado']} tone="teal"/>
  </Diagram>;
}

function ContrastiveEffect() {
  return <svg className="e-contrastive-effect" viewBox="0 0 650 290" role="img"
    aria-label="A âncora está à esquerda. Uma seta mostra o exemplo positivo se aproximando da âncora. Outra mostra o exemplo negativo se afastando. Esquema ilustrativo.">
    <path d="M88 32 V254" fill="none" stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 6"/>
    <circle cx={88} cy={143} r={10} fill="#0F172A"/>
    <text x={88} y={178} textAnchor="middle" className="e-svg-label">Âncora</text>
    <text x={172} y={44} className="e-svg-label">Positivo se aproxima</text>
    <circle cx={365} cy={88} r={8} fill="#F8FAFC" stroke="#0F766E" strokeWidth={3}/>
    <Edge d="M352 88 H180"/>
    <circle cx={164} cy={88} r={9} fill="#0F766E"/>
    <text x={172} y={205} className="e-svg-label">Negativo se afasta</text>
    <circle cx={365} cy={246} r={8} fill="#F8FAFC" stroke="#245585" strokeWidth={3}/>
    <Edge d="M378 246 H566"/>
    <circle cx={582} cy={246} r={9} fill="#245585"/>
  </svg>;
}

const semanticScores = [['D2', '0,91'], ['D1', '0,85'], ['D3', '0,49']] as const;

function CompatibleEmbeddings() {
  return <Diagram height={292} label="O mesmo modelo processa a consulta e o documento em duas entradas separadas. Os dois vetores compatíveis são comparados pelo cosseno. Score ilustrativo de 0,91.">
    <Node x={5} y={13} w={423} h={113} icon={MessageSquare} lines={['Pergunta do usuário','Como conectar de casa?']}/>
    <Node x={5} y={141} w={423} h={145} icon={FileText} lines={[
      'Trecho D2','Para usar a rede corporativa','fora do escritório, configure','o cliente VPN.',
    ]}/>
    <Edge d="M428 69 H455"/><Edge d="M428 213 H455"/>
    <Node x={468} y={25} w={263} h={88} icon={BrainCircuit} lines={['Modelo de','embedding']} tone="dark"/>
    <Node x={468} y={169} w={263} h={88} icon={BrainCircuit} lines={['Modelo de','embedding']} tone="dark"/>
    <Edge d="M731 69 H763"/><Edge d="M731 213 H763"/>
    <Node x={776} y={25} w={272} h={88} icon={Layers} lines={['Vetor','da consulta']} tone="blue"/>
    <Node x={776} y={169} w={272} h={88} icon={Layers} lines={['Vetor','do documento']} tone="blue"/>
    <Edge d="M1048 69 H1090 V116 H1142"/>
    <Edge d="M1048 213 H1090 V155 H1142"/>
    <Node x={1155} y={78} w={328} h={116} icon={ListChecks} lines={['Similaridade','de cosseno',semanticScores[0][1]+' · ilustrativo']} tone="teal"/>
  </Diagram>;
}

function VectorSearchFlow() {
  return <Diagram height={262} label="Offline, o modelo transforma chunks em vetores organizados no índice. Online, o modelo transforma a pergunta em vetor. A busca consulta o índice, compara vetores e retorna um ranking.">
    <text x={12} y={26} className="e-svg-label">Offline · Ingestão</text>
    <Node x={12} y={42} w={288} h={79} icon={Files} lines={['Chunks dos','documentos']}/>
    <Edge d="M300 82 H324"/>
    <Node x={337} y={42} w={310} h={79} icon={BrainCircuit} lines={['Modelo de','embedding']} tone="dark"/>
    <Edge d="M647 82 H673"/>
    <Node x={686} y={42} w={334} h={79} icon={Database} lines={['Índice vetorial']} tone="teal"/>
    <text x={1040} y={72} className="e-svg-small">Organiza os vetores para</text>
    <text x={1040} y={99} className="e-svg-small">recuperar candidatos com eficiência.</text>
    <Edge d="M853 121 V170"/>
    <text x={12} y={165} className="e-svg-label">Online · Consulta</text>
    <Node x={12} y={183} w={288} h={79} icon={MessageSquare} lines={['Pergunta','do usuário']}/>
    <Edge d="M300 223 H324"/>
    <Node x={337} y={183} w={310} h={79} icon={BrainCircuit} lines={['Modelo de','embedding']} tone="dark"/>
    <Edge d="M647 223 H673"/>
    <Node x={686} y={183} w={334} h={79} icon={Search} lines={['Busca por','similaridade']} tone="blue"/>
    <Edge d="M1020 223 H1051"/>
    <Node x={1064} y={183} w={412} h={79} icon={ListChecks} lines={['Ranking de candidatos']} tone="teal"/>
  </Diagram>;
}

const lexicalDocuments = Object.entries(corpus).map(([id, {text}])=>{
  const terms: string[] = text.toLowerCase().match(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu) ?? [];
  return {id,terms};
});
const lexicalTerms = ['vpn','vpn-403','vpn-404','certificado','servidor','sessão'];
const invertedIndex = new Map(lexicalTerms.map(term=>[
  term, lexicalDocuments.filter(doc=>doc.terms.includes(term)).map(doc=>doc.id),
]));
const lexicalCode = 'vpn-403';
const k1 = 1.2;
const b = 0.75;
const documentCount = lexicalDocuments.length;
const avgdl = lexicalDocuments.reduce((total,doc)=>total+doc.terms.length,0)/documentCount;
const df = invertedIndex.get(lexicalCode)?.length ?? 0;

function bm25Idf(documentFrequency: number) {
  return Math.log1p((documentCount-documentFrequency+0.5)/(documentFrequency+0.5));
}

const idf = bm25Idf(df);

function bm25Frequency(frequency: number, lengthRatio: number) {
  return frequency*(k1+1)/(frequency+k1*(1-b+b*lengthRatio));
}

const bm25Example = lexicalDocuments.flatMap(({id,terms})=>{
  const tf = terms.filter(term=>term===lexicalCode).length;
  return tf ? [{id,tf,length:terms.length,score:idf*bm25Frequency(tf,terms.length/avgdl)}] : [];
}).sort((a,b)=>b.score-a.score);
const lexicalNumber = (value: number, digits: number)=>value.toLocaleString('pt-BR',{
  minimumFractionDigits:digits,maximumFractionDigits:digits,
});

const abbreviatedDocuments = [
  ['D1','VPN-403, certificado, acesso remoto.'],
  ['D2','VPN, rede corporativa, acesso remoto.'],
  ['D3','VPN-404, servidor indisponível.'],
  ['D4','VPN-403, cliente VPN, falha na sessão.'],
] as const;

function InvertedIndexExample() {
  const candidates=invertedIndex.get(lexicalCode) ?? [];
  return <>
    <div className="e-inverted-index">
      <Columns>
        <Panel icon={Files} title="Documentos · conteúdo simplificado">
          <ul className="e-postings">{abbreviatedDocuments.map(([id,text])=>
            <li key={id} data-match={candidates.includes(id) || undefined}><strong>{id}</strong><span>{text}</span></li>)}</ul>
        </Panel>
        <Panel icon={Database} title="Índice invertido · recorte">
          <dl className="e-postings">{lexicalTerms.map(term=>
            <div key={term} data-match={term===lexicalCode || undefined}><dt><code>{term}</code></dt><dd>{invertedIndex.get(term)?.join(', ')}</dd></div>)}</dl>
        </Panel>
      </Columns>
    </div>
    <ol className="e-index-query" aria-label="Da consulta aos candidatos">
      {['Consulta “VPN-403”','Análise lexical','Termo vpn-403','Índice invertido',`Candidatos ${candidates.join(' e ')}`].map((label,index)=>
        <li key={label}>{index>0 && <ArrowRight size={25} aria-hidden/>}<span>{label}</span></li>)}
    </ol>
    <p className="e-secondary">O índice também pode guardar frequências e posições dos termos.</p>
    <Note>O índice localiza os candidatos. O BM25 atribui scores para ordená-los.</Note>
  </>;
}

function SaturationChart() {
  const baseline=143;
  const x=(tf: number)=>44+tf*14.7;
  const y=(tf: number)=>baseline-bm25Frequency(tf,1)*47;
  const curve=Array.from({length:101},(_,index)=>[x(index/5),y(index/5)].join(',')).join(' ');
  const examples=[[1,'A'],[5,'B'],[20,'C']] as const;
  return <figure className="e-bm25-visual e-tf-example">
    <svg className="e-tf-chart" viewBox="0 0 375 193" role="img"
      aria-label={'Contribuição da frequência de VPN nos documentos hipotéticos. '+examples.map(([tf,name])=>
        `${name}: ${tf} ocorrências, contribuição ${lexicalNumber(bm25Frequency(tf,1),2)}.`).join(' ')}>
      <text x={10} y={19} className="e-tf-axis">Contribuição TF</text>
      <path d="M44 31 V143 H349" fill="none" stroke="#94A3B8" strokeWidth="2"/>
      <polyline points={curve} fill="none" stroke="#0F766E" strokeWidth="3.5"/>
      {examples.map(([tf,name])=><g key={name}>
        <path d={`M${x(tf)} ${y(tf)} V${baseline}`} fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4"/>
        <circle cx={x(tf)} cy={y(tf)} r={5} fill="#0F766E" stroke="white" strokeWidth={2}/>
        <text x={tf===20?x(tf):x(tf)+10} y={y(tf)+(tf===1?18:-12)} textAnchor={tf===20?'end':'start'} className="e-tf-point">
          {name} · {lexicalNumber(bm25Frequency(tf,1),2)}
        </text>
        <text x={x(tf)} y={165} textAnchor="middle" className="e-tf-axis">{tf}</text>
      </g>)}
      <text x={193} y={189} textAnchor="middle" className="e-tf-axis">Ocorrências de VPN</text>
    </svg>
    <figcaption>k₁ = {lexicalNumber(k1,1)} · 30 termos cada (média) · sem IDF</figcaption>
  </figure>;
}

function DocumentFrequencyBars() {
  return <div className="e-bm25-visual e-df-example">
    <div className="e-df-head"><span>Termo</span><span>DF</span><span>Peso IDF</span></div>
    <ul className="e-df-bars" aria-label="Frequência documental e peso IDF no corpus">
      {lexicalTerms.slice(0,3).map(term=>{
        const count=invertedIndex.get(term)?.length ?? 0;
        return <li key={term}><code>{term}</code><span aria-hidden><i style={{width:count/documentCount*100+'%'}}/></span>
          <span><strong>{count}/{documentCount}</strong></span><strong>{lexicalNumber(bm25Idf(count),3)}</strong></li>;
      })}
    </ul>
    <small>DF · documentos com o termo. IDF · variante do Lucene.</small>
  </div>;
}

function DocumentLengthBars() {
  const maxLength=Math.max(...bm25Example.map(({length})=>length));
  return <div className="e-bm25-visual e-length-example">
    <ul className="e-length-bars" aria-label="Comprimento e frequência do termo VPN-403 em D4 e D1">
      {bm25Example.map(({id,length,tf})=>
        <li key={id}><strong>{id}</strong><span className="e-length-track" style={{width:length/maxLength*100+'%'}}><code>vpn-403</code></span>
          <span>{length} termos<br/><small>TF = {tf}</small></span></li>)}
    </ul>
    <small>Em destaque, a ocorrência de VPN-403.</small>
  </div>;
}

function BM25Calculation() {
  return <div className="e-bm25-calculation">
    <div className="e-bm25-equation" role="math" aria-label="BM25 de D e Q é a soma, para t em Q, do IDF de t vezes f de t e D vezes k um mais um, dividido por f de t e D mais k um vezes um menos b mais b vezes o comprimento de D sobre avgdl">
      <span>BM25(D, Q) =</span>
      <span className="e-bm25-sum">∑<sub>t ∈ Q</sub></span>
      <span className="e-bm25-idf">IDF(t)</span><span>×</span>
      <span className="e-cosine-fraction">
        <span><b className="e-bm25-tf">f(t,D)</b>(k<sub>1</sub> + 1)</span>
        <span><b className="e-bm25-tf">f(t,D)</b> + k<sub>1</sub>(1 − b + b × <b className="e-bm25-length">|D|/avgdl</b>)</span>
      </span>
    </div>
    <p className="e-bm25-legend"><strong>Q</strong> · consulta <strong>D</strong> · documento ou chunk <strong>t</strong> · termo da consulta<br/>
      <strong className="e-bm25-idf">IDF(t)</strong> · raridade <strong className="e-bm25-tf">f(t,D)</strong> · ocorrências de t em D <strong className="e-bm25-length">|D|</strong> · quantidade de termos <strong>avgdl</strong> · média da coleção</p>
    <Columns>
      <Panel icon={Hash} title="IDF · variante do Lucene">
        <div className="e-bm25-equation e-bm25-idf-equation" role="math" aria-label="IDF de t é o logaritmo natural de um mais N menos n de t mais 0,5 dividido por n de t mais 0,5">
          <span>IDF(t) = ln(1 +</span>
          <span className="e-cosine-fraction"><span>N − n(t) + 0,5</span><span>n(t) + 0,5</span></span><span>)</span>
        </div>
        <p><strong>N</strong> · total de documentos. <strong>n(t)</strong> · documentos com o termo.</p>
        <p><strong>k₁ = 1,2</strong> · controla a saturação de TF.<br/><strong>b = 0,75</strong> · controla o ajuste por comprimento.</p>
      </Panel>
      <Panel icon={ListChecks} title="Exemplo calculado · consulta VPN-403" tone="teal">
        <p>Minúsculas, hífen preservado e stop words mantidas.</p>
        <p>N = {documentCount} · DF = {df} · avgdl = {lexicalNumber(avgdl,2)} · IDF ≈ {lexicalNumber(idf,3)}</p>
        <Sheet headers={['Documento','TF','Termos','Score BM25']} rows={bm25Example.map(({id,tf,length,score},index)=>[
          id,tf,length,index===0?<strong>{lexicalNumber(score,3)}</strong>:lexicalNumber(score,3),
        ])}/>
        <p>Mesma TF. D4 fica em 1º pelo ajuste de comprimento.</p>
      </Panel>
    </Columns>
  </div>;
}

export const module04 = [
  opening,
  page('4.1.1','Embeddings: do texto ao vetor','do texto ao vetor',<>
    <div className="e-embedding-transform">
      <Panel icon={FileText} title="Texto de entrada"><p>{corpus.D2.text}</p></Panel>
      <ArrowRight size={34} strokeWidth={1.8} aria-hidden/>
      <Panel icon={BrainCircuit} title="Modelo de embedding" tone="dark"><p>Transforma o texto em uma representação vetorial aprendida.</p></Panel>
      <ArrowRight size={34} strokeWidth={1.8} aria-hidden/>
      <Panel icon={Layers} title="Vetor de saída" tone="teal"><Code>{sampleEmbedding}</Code></Panel>
    </div>
    <Compare cards={[
      ['Vetor','Sequência ordenada de valores numéricos.',Layers],
      ['Dimensionalidade','Quantidade de coordenadas. Em modelos reais, pode chegar a centenas ou milhares.',Hash,'neutral'],
    ]}/>
    <Note>Vetor ilustrativo. O significado é representado pelo conjunto das coordenadas. Cada dimensão pode ter uma interpretação difícil de isolar.</Note>
  </>,'Mostre o texto e leia alguns valores do vetor ilustrativo. Um modelo de embedding produz coordenadas para comparação. Um LLM de geração produz texto. Se for útil, mencione tokenização, encoder e pooling como etapas possíveis. Compare dimensionalidade, qualidade medida na tarefa e custo de memória sem supor que vetores maiores sempre recuperam melhor.',
    'Um embedding é uma representação numérica aprendida de uma informação, expressa como um vetor em um espaço de representação.'),
  page('4.1.1','Como o modelo aprende representações?','aprende representações?',<>
    <Columns>
      <Panel icon={FileText} title="Exemplos de treinamento">
        <Items items={[
          {icon:MessageSquare,text:<span><strong>Âncora · referência</strong><br/>{remoteQuery}</span>},
          {icon:FileText,text:<span><strong>Positivo · texto relacionado</strong><br/>{corpus.D2.text}</span>},
          {icon:FileText,text:<span><strong>Negativo · texto não relacionado</strong><br/>O limite de reembolso de hospedagem é de R$ 300 por diária.</span>},
        ]}/>
      </Panel>
      <Panel icon={Layers} title="Efeito desejado nos embeddings" tone="teal">
        <ContrastiveEffect/>
      </Panel>
    </Columns>
    <Note>O aprendizado contrastivo é uma das estratégias de treinamento. As relações aprendidas dependem dos dados e do objetivo.</Note>
  </>,'Durante o treinamento, o modelo aprende representações que favorecem relações úteis entre textos. Use os três exemplos para mostrar qual relação o objetivo recompensa. Os pontos e deslocamentos são ilustrativos. A definição descreve o efeito desejado segundo o critério de treinamento. Outros modelos podem empregar estratégias diferentes.',
    'Aprendizado contrastivo aproxima representações relacionadas e afasta exemplos negativos, conforme o objetivo de treinamento.'),
  page('4.1.1','Modelo de embedding versus LLM generativo','versus LLM generativo',<>
    <Columns>
      <Panel icon={Layers} title="Modelo de embedding">
        <div className="e-model-io">
          <p><strong>Entrada</strong><br/>{remoteQuery}</p>
          <ArrowRight size={30} aria-hidden/>
          <p><strong>Saída · vetor ilustrativo</strong><br/><code>[0.12, -0.83, …]</code></p>
        </div>
        <p className="e-secondary">Representa a informação para comparação e recuperação.</p>
      </Panel>
      <Panel icon={MessageSquare} title="LLM generativo" tone="teal">
        <div className="e-model-io">
          <p><strong>Entrada</strong><br/>Pergunta + contexto do trecho D2</p>
          <ArrowRight size={30} aria-hidden/>
          <p><strong>Saída · texto</strong><br/>Configure o cliente VPN.</p>
        </div>
        <p className="e-secondary">Usa o contexto disponível para gerar uma resposta.</p>
      </Panel>
    </Columns>
    <div className="e-model-comparison">
      <Sheet headers={['Característica','Modelo de embedding','LLM generativo']} rows={[
        ['Saída','Vetor numérico','Tokens que formam o texto'],
        ['Objetivo no RAG','Representação','Geração'],
        ['Etapa','Ingestão e recuperação','Geração da resposta'],
      ]}/>
    </div>
    <Note>O modelo de embedding ajuda a encontrar a informação. O LLM usa as evidências recuperadas para formular a resposta.</Note>
  </>,'Retome a previsão do próximo token do Módulo 1 e os dois fluxos do RAG do Módulo 2. Na ingestão, o modelo de embedding representa os trechos. Na recuperação, representa a pergunta para a comparação. Na geração, o LLM recebe a pergunta e o texto selecionado e produz tokens que formam a resposta. O vetor e a resposta são ilustrativos.',
    'Em um sistema RAG, modelos de embedding e LLMs generativos desempenham funções complementares de representação da informação e geração da resposta.'),
  page('4.1.2','Textos diferentes, sentidos próximos','sentidos próximos',<>
    <SemanticMap/>
    <p className="e-secondary"><strong>Espaço vetorial</strong> · Espaço matemático em que os vetores são organizados e comparados.</p>
    <Note>Textos relacionados tendem a ter maior similaridade segundo a métrica utilizada. O mapa 2D é ilustrativo.</Note>
  </>,'A consulta diz “conectar de casa” e o guia D2 diz “acessar a rede fora do escritório”. Aponte a ideia compartilhada com vocabulário diferente. A organização depende do modelo e da métrica. O esquema 2D não projeta vetores reais e outros textos podem ocupar regiões sobrepostas.',
    'Similaridade semântica é o grau de proximidade de significado entre informações.'),
  page('4.1.2','Similaridade de cosseno','cosseno',<CosineLab/>,
    'Compare 0°, 90° e 180° com cossenos 1, 0 e −1. Calcule com A = [1, 2] e B = [2, 1]. O produto escalar é 1 × 2 + 2 × 1 = 4 e as duas normas são √5. O cosseno é 4/5 = 0,8. Uma mudança de escala positiva preserva a direção e o cosseno. Para vetores unitários, cosseno e produto escalar coincidem. A interpretação de valores e cortes depende do modelo, da métrica e dos dados.',
    'Métrica que compara a direção de dois vetores não nulos pelo cosseno do ângulo entre eles.',sources.cosine),
  page('4.1.3','Consulta e documento no mesmo espaço vetorial','mesmo espaço vetorial',<>
    <CompatibleEmbeddings/>
    <p className="e-secondary">Cada entrada é processada separadamente. Os vetores e o score do exemplo são ilustrativos.</p>
    <Note>Ter a mesma quantidade de dimensões é insuficiente. Use o mesmo modelo ou encoders treinados para compartilhar um espaço de representação.</Note>
  </>,'Mostre os dois caminhos até o cosseno. Alguns modelos usam instruções ou formatos distintos para consultas e documentos. Siga o contrato do modelo e a métrica recomendada. Uma troca de modelo pode exigir novos embeddings para os documentos e reindexação. O score é hipotético e será reutilizado no ranking.',
    'Para comparar a consulta com o documento, seus embeddings precisam pertencer a um espaço de representação compatível.'),
  page('4.1.3','O que acompanha o vetor','acompanha o vetor',<>
    <Columns>
      <Panel icon={Database} title="Registro ilustrativo">
        <Code>{'id: "D2"\nvetor: '+sampleEmbedding+'\ntexto: "'+corpus.D2.text+'"\nmetadados: { fonte: "Guia de acesso remoto" }'}</Code>
      </Panel>
      <Panel icon={BookOpen} title="O papel de cada campo" tone="teal"><Items items={[
        {icon:Hash,text:'ID identifica a unidade de recuperação.'},
        {icon:Layers,text:'Vetor permite comparar o trecho com a consulta.'},
        {icon:FileText,text:'Texto contém a evidência original que pode ser enviada ao LLM.'},
        {icon:BookOpen,text:'Metadados ajudam a localizar, filtrar e rastrear a fonte.'},
      ]}/></Panel>
    </Columns>
    <Note>O embedding ajuda a encontrar a informação. O texto original fornece a evidência para a resposta.</Note>
  </>,'O registro é lógico. O texto e os metadados podem estar em outro sistema e ser recuperados pelo ID. O volume de memória depende da quantidade de vetores, das dimensões e do tipo numérico. O banco pode gerir registros e metadados, enquanto o índice organiza os vetores para a busca.',
    undefined,sources.cosine),
  page('4.1.3','Como funciona a busca vetorial?','busca vetorial?',<>
    <VectorSearchFlow/>
    <div className="e-semantic-examples">
      <p><strong>Consulta</strong> · {remoteQuery} <span>Scores hipotéticos</span></p>
      <Sheet headers={['Posição','Documento','Cosseno']} rows={semanticScores.map(([id, score], index)=>[
        (index+1)+'º',id+' — '+corpus[id].title,score,
      ])}/>
    </div>
    <Note>A métrica ordena os candidatos. Confira se o texto recuperado contém a evidência necessária.</Note>
  </>,'Na ingestão, o modelo representa os chunks e o índice organiza os vetores. Na consulta, um encoder compatível produz o vetor que o mecanismo usa para buscar e atribuir scores. No exemplo, o maior cosseno vem primeiro. Recupere o texto original pelo registro ou ID para verificar a evidência e montar o contexto que vai ao LLM. O ranking e os scores são ilustrativos.',
    'Busca vetorial recupera registros pela similaridade ou distância entre os vetores da consulta e do índice.',sources.cosine),
  page('4.2.1','Busca lexical: termos e identificadores exatos','termos e identificadores exatos',<>
    <Quote>{vpnQuery}</Quote>
    <Compare cards={[
      ['D4 · Código procurado',<p><strong>VPN-403</strong>{corpus.D4.text.slice('VPN-403'.length)}</p>,Hash,'teal'],
      ['D3 · Código parecido',<p>O erro <strong>VPN-404</strong>{corpus.D3.text.split('VPN-404')[1]}</p>,FileText],
    ]}/>
    <Compare cards={[
      ['Sinal semântico','Ambos tratam de problemas relacionados à VPN.',BrainCircuit,'neutral'],
      ['Sinal lexical','VPN-403 corresponde ao identificador procurado.',Hash,'neutral'],
    ]}/>
    <Note>Códigos, identificadores, nomes e expressões específicas podem ser sinais lexicais decisivos.</Note>
  </>,'Mostre que os dois documentos mencionam VPN e erro, mas identificam ocorrências distintas. Similaridade temática pode ser útil, e o identificador dá um sinal adicional de correspondência. A busca lexical compara os termos processados e pode recuperar documentos que correspondem a apenas parte da consulta. O exemplo é fictício.',
    'Busca lexical recupera informações pela correspondência entre termos da consulta e termos indexados nos documentos.',
    sources.lexical+'/4-3-1-identificadores-e-termos-exatos'),
  page('4.2.2','Análise lexical: do texto aos termos','do texto aos termos',<>
    <div className="e-lexical-analysis">
      <div className="e-embedding-transform">
        <Panel icon={MessageSquare} title="Consulta"><p><strong>O</strong> erro VPN-403</p></Panel>
        <ArrowRight size={34} strokeWidth={1.8} aria-hidden/>
        <Panel icon={Hash} title="Analisador lexical" tone="dark"><p>Separa e transforma os termos conforme as regras configuradas.</p></Panel>
        <ArrowRight size={34} strokeWidth={1.8} aria-hidden/>
        <Panel icon={ListChecks} title="Termos resultantes" tone="teal"><Code>erro · vpn-403</Code></Panel>
      </div>
      <Sheet headers={['Operação','Função','Exemplo']} rows={[
        ['Tokenização','Divide o texto em termos.','rede corporativa → rede, corporativa'],
        ['Normalização','Padroniza formas, como minúsculas.','VPN → vpn'],
        ['Filtro de stop words','Remove palavras selecionadas, como a, o e de.','“O” da consulta → removido'],
        ['Stemming / lematização','Reduz a radicais / busca a forma base.','Lematização · conectado → conectar'],
      ]}/>
      <div className="e-lexical-code-pair"><p><strong>Preservando</strong> · <code>erro · vpn-403</code></p>
        <p><strong>Separando</strong> · <code>erro · vpn · 403</code></p></div>
    </div>
    <Note>Aplique análise compatível a documentos e consultas. As operações dependem da configuração.</Note>
  </>,'Mostre que o filtro remove o artigo “o” depois da conversão para minúsculas. O exemplo preserva o hífen do código. Tokenização delimita unidades. Lowercasing é um exemplo de normalização. Remoção de palavras frequentes, stemming e lematização dependem da configuração e do idioma. Stemming reduz formas a radicais, que podem não corresponder a uma palavra. Lematização procura a forma lexical básica. A quebra de códigos muda quais termos podem corresponder.',
    'O analisador transforma textos em termos de indexação e busca por meio de tokenização e normalização.',
    sources.lexical+'/4-3-3-o-analisador-muda-o-que-corresponde'),
  page('4.2.2','Índice invertido: dos termos aos documentos','dos termos aos documentos',<InvertedIndexExample/>,
    'O analisador produz termos. O índice invertido organiza os documentos associados a cada termo e permite localizar candidatos pela lista correspondente. O recorte usa os documentos completos para as associações, mesmo quando a versão resumida omite palavras. O índice vetorial organiza vetores; o invertido organiza termos e documentos. Frequência e posição são campos opcionais. O BM25 atribui pontuações depois da identificação dos candidatos.',
    'O índice invertido associa cada termo aos registros em que ele aparece, sem percorrer documento por documento.',
    sources.lexical+'/4-3-2-do-documento-ao-indice-invertido'),
  page('4.2.3','BM25: os fatores de relevância lexical','fatores de relevância lexical',<>
    <div className="e-bm25-factors">
      <Columns columns={3}>
        <Panel icon={Hash} title="Frequência do termo (TF)">
          <p>Número de ocorrências do termo no documento.</p>
          <SaturationChart/>
          <p><strong>Saturação</strong> · mais ocorrências, ganhos cada vez menores.</p>
        </Panel>
        <Panel icon={Search} title="Frequência inversa de documentos (IDF)" tone="teal">
          <p>Peso inversamente relacionado à frequência documental do termo.</p>
          <DocumentFrequencyBars/>
          <p><strong>Raridade</strong> · quanto menor a DF, maior o peso IDF.</p>
        </Panel>
        <Panel icon={FileText} title="Normalização por comprimento">
          <p>Ajuste pelo comprimento em relação à média da coleção.</p>
          <DocumentLengthBars/>
          <p><strong>Mesmo TF</strong> · o termo pode contribuir mais no documento curto.</p>
        </Panel>
      </Columns>
    </div>
    <Note>BM25 combina frequência saturada, raridade e ajuste por comprimento para estimar relevância lexical.</Note>
  </>,'A, B e C são documentos hipotéticos de uma coleção com média de 30 termos. Cada um tem 30 termos. Na curva, passe de 1 para 5 e depois para 20 ocorrências de VPN. A contribuição passa de 1,00 para 1,77 e depois para 2,08, antes de aplicar o IDF. As barras de DF contam documentos que contêm o termo. O IDF de VPN-404 é maior, mas esse peso só entra no cálculo quando VPN-404 é um termo da consulta. D4 e D1 têm a mesma TF de VPN-403. Com os demais fatores iguais e b positivo, a mesma ocorrência no documento mais curto recebe maior contribuição.',
    'BM25 (Best Matching 25) é uma função de ranking que estima a relevância lexical de um documento para uma consulta.',
    sources.lexical+'/4-3-4-bm25-interpretar-o-ranking'),
  page('4.2.3','BM25: dos fatores ao score','dos fatores ao score',<>
    <BM25Calculation/>
    <Note>O score é a pontuação. O ranking ordena os candidatos por ela. O BM25 não tem escala universal nem mede probabilidade de acerto.</Note>
  </>,'A soma percorre os termos da consulta. Este exemplo usa só VPN-403, com os quatro textos completos, minúsculas, preservação do hífen e sem remoção de stop words. D1, D2, D3 e D4 têm 15, 12, 10 e 8 termos. O IDF é ln(2). Em D4, o fator de frequência ajustado é aproximadamente 1,134. Multiplicado pelo IDF, resulta em 0,786. D1 chega a 0,610. k₁ e b são valores configurados. A fórmula usa IDF na variante do Lucene, com o fator de frequência que contém k₁ + 1. Implementações podem produzir outros valores. Este ranking é da consulta curta, que é diferente da pergunta usada na busca híbrida.',
    'O BM25 soma as contribuições dos termos da consulta para pontuar cada documento.',
    sources.lexical+'/4-3-4-bm25-interpretar-o-ranking'),
  page('4.3.1','Busca híbrida: uma consulta, dois sinais','uma consulta, dois sinais',<>
    <Quote>{vpnQuery}</Quote>
    <HybridFlow/>
    <div className="e-hybrid-signals">
      <Compare cards={[
        ['Sinal lexical · BM25','VPN-403 corresponde ao identificador exato.',Hash,'neutral'],
        ['Sinal semântico · embeddings e cosseno','Conectar de casa se relaciona com acesso remoto à rede.',Layers],
      ]}/>
    </div>
    <Note>A fusão combina os resultados dos mecanismos em um ranking único.</Note>
  </>,'Percorra as duas buscas com a mesma pergunta. O canal lexical valoriza termos como o identificador. O semântico aproxima a paráfrase. Cada canal usa sua representação, índice e função de pontuação. A fusão recebe os resultados recuperados e gera o ranking combinado.',
    'Busca híbrida combina mecanismos de recuperação para explorar sinais complementares de relevância.',
    sources.hybrid+'/4-4-2-duas-buscas-e-uma-etapa-de-fusao'),
  page('4.3.1','Como combinar scores de mecanismos diferentes?','scores de mecanismos diferentes?',<>
    <FusionScales/>
    <Note>Um score numericamente maior em outro mecanismo pode estar em uma escala diferente.</Note>
  </>,'Use a tabela hipotética só para explicar magnitudes. Os números não foram medidos no corpus de VPN e não entram no exemplo de RRF. Em uma combinação por scores, a normalização transforma as pontuações para facilitar a comparação e a combinação. Calibração e pesos também são opções. A fusão por rankings se apoia nas posições, ignorando a magnitude original.',
    'A soma direta pode dar influência desproporcional ao mecanismo cujos scores têm magnitudes maiores.'),
  page('4.3.2','RRF: fusão pelas posições dos rankings','fusão pelas posições dos rankings',<FusionLab/>,
    'Mostre cada canal e combine. Cada posição gera uma contribuição por lista. D1 recebe duas contribuições de 1/(60+2). D4 e D2 têm exatamente 1/61, ambos ficam em segundo e o exemplo conserva a ordem das listas para exibi-los. A constante k é configurável. Na comparação entre o primeiro e o quinto, k = 1 dá 0,5000 e 0,1667, enquanto k = 60 dá 0,0164 e 0,0154. A constante do RRF controla a diferença relativa entre posições. Top-K controla quantos candidatos são recuperados. Os scores foram calculados a partir de rankings ilustrativos.',
    'Reciprocal Rank Fusion (RRF) soma contribuições pelas posições dos documentos nos rankings.',
    sources.hybrid+'/4-4-3-rrf-das-posicoes-a-lista-combinada'),
  page('4.3.3','Qual resultado atende à consulta?','atende à consulta?',<>
    <Quote>{vpnQuery}</Quote>
    <div className="e-hybrid-evidence">
      <Columns columns={3}>
        <Panel icon={Hash} title="Lexical · D4"><p>{corpus.D4.text}</p><p>Identifica o código e descreve o sintoma. A ação corretiva fica em aberto.</p></Panel>
        <Panel icon={BrainCircuit} title="Semântica · D2"><p>{corpus.D2.text}</p><p>Explica o acesso remoto de forma geral. A correção do VPN-403 fica em aberto.</p></Panel>
        <Panel icon={GitMerge} title="Híbrida · D1" tone="teal"><p>{corpus.D1.text}</p><p>Reúne o código, o contexto e a ação corretiva.</p></Panel>
      </Columns>
    </div>
    <div className="e-hybrid-tradeoffs">
      <p><strong>Benefícios</strong> · Sinais complementares podem melhorar a cobertura e a ordenação.</p>
      <p><strong>Limitações</strong> · Pode aumentar custo, latência e complexidade. O RRF descarta a magnitude dos scores e combina só candidatos presentes nas listas.</p>
    </div>
    <Note>D1 já aparecia em 2º nas duas listas. Neste exemplo, a fusão leva a evidência mais útil ao topo. Avalie o efeito na prática.</Note>
  </>,'Compare os primeiros colocados dos três rankings ilustrativos. D4 confirma o código e o sintoma. D2 explica o acesso remoto. D1 reúne o erro e a ação de correção. D1 já estava nos candidatos dos dois canais. A fusão só pode ordenar documentos presentes em alguma lista. No próximo módulo, filtros, reranking e seleção de contexto trabalham sobre os candidatos. Fusão reúne as listas; reranking reavalia candidatos com outro critério.',
    'Primeiro resultado de cada ranking ilustrativo.',sources.comparison),
];
