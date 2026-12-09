import { useId, useState } from 'react';
import { ArrowRight, BookOpen, BrainCircuit, Database, FileText, GitMerge, Hash, Layers, ListChecks, MessageSquare, Search } from 'lucide-react';
import { Columns, Diagram, Edge, Items, Node, Note, Panel, Quote } from './Primitives';
import { Code, Compare } from './Teaching';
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
  ['4.1','Similaridade semântica','Do texto ao vetor e à comparação por direção.',BrainCircuit,sources.embeddings],
  ['4.2','Similaridade lexical','Termos, identificadores e pontuação com BM25.',Hash,sources.lexical],
  ['4.3','Busca híbrida','Sinais complementares e fusão de rankings.',GitMerge,sources.hybrid],
] as const;
const {opening,page}=modulePages(4,lessons,{});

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
    <Note>Se B mudar de comprimento e continuar apontando na mesma direção, o cosseno fica igual.</Note>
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
const combined = [...scores].sort((a,b)=>b[1]-a[1]).map(([id])=>id);

function Ranking({items}: {items:DocumentId[]}) {
  return <ol className="e-ranking e-vpn-ranking">{items.map(id=><li key={id} data-document={id}><strong>{id}</strong> · {corpus[id].title}</li>)}</ol>;
}
function FusionLists({channel}: {channel:'both'|'lexical'|'semantic'}) {
  return <Compare cards={[
    ['Lexical · BM25',<Ranking items={lexical}/>,Hash,channel==='semantic'?'neutral':'blue'],
    ['Semântica',<Ranking items={semantic}/>,Layers,channel==='lexical'?'neutral':'blue'],
    [channel==='both'?'Ranking combinado':'Lista do canal',<Ranking items={channel==='both'?combined:channel==='lexical'?lexical:semantic}/>,ListChecks],
  ]}/>;
}
function FusionLab() {
  const [channel,setChannel]=useState<'both'|'lexical'|'semantic'>('both');
  return <>
    <div className="e-live">
      <div className="e-segment" role="group" aria-label="Rankings incluídos">
        {([['both','Ambos'],['lexical','Só BM25'],['semantic','Só semântica']] as const).map(([id,label])=>
          <button type="button" key={id} aria-pressed={channel===id} onClick={()=>setChannel(id)}>{label}</button>)}
      </div>
      <div aria-live="polite"><FusionLists channel={channel}/></div>
    </div>
    <div className="e-paper"><FusionLists channel="both"/></div>
    <Note><strong>Reciprocal Rank Fusion (RRF)</strong> soma contribuições por posição. D1 está em 2º nos dois canais e fica no topo com <strong>1/(60+2) + 1/(60+2)</strong>.</Note>
  </>;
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

export const module04 = [
  opening,
  page('4.1.1','Do texto ao vetor','texto ao vetor',<>
    <div className="e-embedding-transform">
      <Panel icon={FileText} title="Texto de entrada"><p>{corpus.D2.text}</p></Panel>
      <ArrowRight size={34} strokeWidth={1.8} aria-hidden/>
      <Panel icon={BrainCircuit} title="Modelo de embedding" tone="dark"><p>Transforma o texto em coordenadas aprendidas.</p></Panel>
      <ArrowRight size={34} strokeWidth={1.8} aria-hidden/>
      <Panel icon={Layers} title="Vetor de saída" tone="teal"><Code>[0.12, -0.83, 0.29, …, 0.41]</Code></Panel>
    </div>
    <Note>Vetor ilustrativo. A dimensão é o número de valores produzidos pelo modelo.</Note>
  </>,'Mostre o texto de entrada e leia alguns valores de saída. O exemplo mostra o formato de um embedding, sem representar uma execução medida.'),
  page('4.1.1','O que acompanha o vetor','acompanha o vetor',<Columns>
    <Panel icon={Database} title="Registro ilustrativo">
      <Code>{'id: "D2"\nvetor: [0.12, -0.83, 0.29, …, 0.41]\ntexto: "'+corpus.D2.text+'"\nmetadados: { fonte: "Guia de acesso remoto" }'}</Code>
    </Panel>
    <Panel icon={BookOpen} title="O papel de cada campo" tone="teal"><Items items={[
      {icon:Hash,text:'ID identifica o trecho.'},{icon:Layers,text:'Vetor permite comparar representações.'},
      {icon:FileText,text:'Texto contém a evidência original.'},{icon:BookOpen,text:'Metadados ajudam a localizar a fonte.'},
    ]}/></Panel>
  </Columns>,'Use o D2 que acabou de virar vetor. O registro é um esquema didático. Em uma implementação, o texto e os metadados podem ser armazenados junto do vetor ou acessados pelo ID.',
    undefined,sources.cosine),
  page('4.1.2','Textos diferentes, sentidos próximos','sentidos próximos',<>
    <SemanticMap/>
    <Note>Mapa 2D ilustrativo. A proximidade depende de como o modelo representa cada texto.</Note>
  </>,'A consulta usa “conectar de casa” e o guia D2 diz “acessar a rede fora do escritório”. Aponte a ideia compartilhada com vocabulário diferente. O desenho não é a projeção de vetores reais.'),
  page('4.1.2','O cosseno compara a direção dos vetores','direção dos vetores',<CosineLab/>,
    'Fixe o vetor A e gire B. Compare 0°, 90° e 180° com seus cossenos 1, 0 e −1. Use o marcador de ângulo reto para introduzir ortogonalidade. O cosseno é definido para vetores não nulos e depende da direção. Um score de similaridade não mede certeza factual.',
    undefined,sources.cosine),
  page('4.1.3','Pergunta e trecho no mesmo espaço','no mesmo espaço',<>
    <Compare cards={[
      ['Pergunta',<p>“Como conectar de casa?” vira um vetor de consulta.</p>,MessageSquare],
      ['Trecho',<p>O guia D2 tem um vetor criado com uma representação compatível.</p>,Layers],
    ]}/>
    <Note>Para comparar os vetores, use o mesmo espaço. Ter o mesmo número de dimensões, por si só, é insuficiente.</Note>
  </>,'Use o mesmo modelo ou codificadores de consulta e documento treinados para o mesmo espaço. Siga os formatos de entrada e a métrica recomendada. A troca do modelo pode exigir gerar novos vetores para o corpus.'),
  page('4.2.1','Termos e identificadores exatos','identificadores exatos',<>
    <Quote>{vpnQuery}</Quote>
    <Compare cards={[
      ['D4 · Código procurado',<p><strong>VPN-403</strong>{corpus.D4.text.slice('VPN-403'.length)}</p>,Hash,'teal'],
      ['D3 · Código parecido',<p>O erro <strong>VPN-404</strong>{corpus.D3.text.split('VPN-404')[1]}</p>,FileText],
    ]}/>
    <Note>A busca lexical compara termos da pergunta com termos dos documentos.</Note>
  </>,'Mostre que os dois documentos mencionam VPN e erro, mas identificam ocorrências distintas. Códigos, versões e nomes podem depender de correspondência exata. O exemplo é fictício.'),
  page('4.2.2','Como o analisador prepara a consulta','prepara a consulta',<>
    <div className="e-embedding-transform">
      <Panel icon={MessageSquare} title="Consulta"><p>Erro VPN-403</p></Panel>
      <ArrowRight size={34} strokeWidth={1.8} aria-hidden/>
      <Panel icon={Hash} title="Analisador lexical" tone="dark"><p>Separa termos e aplica as regras de normalização.</p></Panel>
      <ArrowRight size={34} strokeWidth={1.8} aria-hidden/>
      <Panel icon={ListChecks} title="Termos do exemplo" tone="teal"><Code>erro · vpn-403</Code></Panel>
    </div>
    <Note>Neste exemplo, o analisador preserva o código como um termo. Outra regra pode separá-lo em partes.</Note>
  </>,'Compare caixa e pontuação antes e depois. Mostre que o hífen pode carregar informação. O índice e a consulta precisam produzir termos que possam corresponder. Radicais, formas base e remoção de palavras frequentes dependem do analisador.'),
  page('4.2.3','O que conta no BM25','conta no BM25',<>
    <Columns columns={3}>
      <Panel icon={Hash} title="Frequência"><p>Repetir um termo no documento pode aumentar a pontuação, com ganho cada vez menor.</p></Panel>
      <Panel icon={Search} title="Raridade" tone="teal"><p>No corpus do exemplo, <strong>VPN</strong> aparece nos quatro documentos. O código <strong>VPN-403</strong> aparece só em D1 e D4.</p></Panel>
      <Panel icon={FileText} title="Comprimento"><p>O tamanho do documento entra no cálculo. A referência curta D4 concentra o código procurado.</p></Panel>
    </Columns>
    <Note>As contagens ilustram os sinais. O ranking do exemplo é didático.</Note>
  </>,'Compare a incidência de VPN como termo independente e de VPN-403 como código preservado pelo analisador. Aponte saturação de frequência, raridade no corpus e ajuste pelo comprimento.'),
  page('4.3.1','Uma consulta, dois sinais','dois sinais',<>
    <Quote>{vpnQuery}</Quote>
    <HybridFlow/>
    <Note><strong>VPN-403</strong> é o sinal lexical. <strong>Conectar de casa</strong> pode corresponder a <strong>acesso remoto</strong>.</Note>
  </>,'Percorra os dois caminhos com a mesma consulta. O lexical encontra o identificador. A representação semântica aproxima a paráfrase. As duas listas chegam à fusão.'),
  page('4.3.2','RRF combina posições nas listas','posições nas listas',<FusionLab/>,
    'Mostre cada canal e depois combine. Neste exemplo, cada posição contribui com 1/(60 + posição). D1 recebe duas contribuições de 1/(60+2), enquanto D4 e D2 vêm em primeiro em canais diferentes e empatam após a fusão. A demonstração mantém a ordem de entrada no empate. Os rankings são ilustrativos.'),
  page('4.3.3','Qual resultado atende à consulta?','atende à consulta?',<>
    <Quote>{vpnQuery}</Quote>
    <Columns columns={3}>
      <Panel icon={Hash} title="Lexical · D4"><p>{corpus.D4.text}</p><p>Encontra o código exato e descreve o sintoma.</p></Panel>
      <Panel icon={BrainCircuit} title="Semântica · D2"><p>{corpus.D2.text}</p><p>Encontra o assunto de acesso remoto.</p></Panel>
      <Panel icon={GitMerge} title="Híbrida · D1" tone="teal"><p>{corpus.D1.text}</p><p>Reúne o código, o contexto e a ação corretiva.</p></Panel>
    </Columns>
    <Note>Neste cenário ilustrativo, D1 aparece nos dois rankings e contém o trecho que responde à pergunta.</Note>
  </>,'Compare o primeiro resultado de cada canal sobre a mesma consulta. D4 confirma o código, D2 explica acesso remoto e D1 reúne o erro e uma ação de correção. Confira sempre o trecho para decidir se ele atende à pergunta.',
    undefined,sources.comparison),
];
