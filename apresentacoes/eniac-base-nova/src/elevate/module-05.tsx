import { useState } from 'react';
import { Activity, ArrowRight, BookOpen, BrainCircuit, ChartBar, Database, Files, FileText, Filter, Hash, Layers, ListChecks, MessageSquare, ScanText, Search, ShieldCheck } from 'lucide-react';
import { Columns, Diagram, Edge, Items, Node, Note, Panel, Quote } from './Primitives';
import { Compare, Practice, Sheet, Steps } from './Teaching';
import { modulePages } from './Series';
import { ContextWindowBar, HnswSketch, IvfSketch, NeighborSketch, TraceWaterfall } from './RetrievalDiagrams';

const recording = '/gravacao/capitulo-5#';
const sources = {
  query: recording+'5-1-preparar-a-consulta-e-gerar-candidatos',
  filters: recording+'5-2-elegibilidade-filtros-e-seguranca',
  scores: recording+'5-3-pool-top-k-scores-e-thresholds',
  reranking: recording+'5-4-reranking-ordenar-evidencias-disponiveis',
  context: recording+'5-5-montar-um-contexto-util-e-suficiente',
  trace: recording+'5-6-tipos-de-pergunta-e-pipeline-completo',
  evaluation: recording+'5-7-operacao-latencia-custo-e-escala',
};

const lessons = [
  ['5.1','Pipeline de recuperação','Da pergunta ao contexto final.',Search,sources.trace],
  ['5.2','Consulta e filtros','Transformação da pergunta em consultas executáveis e definição do conjunto de informações elegíveis.',ScanText,sources.query],
  ['5.3','Candidatos, scores e reranking','Recuperação inicial de candidatos, interpretação de scores, critérios de corte e refinamento da ordenação.',ListChecks,sources.scores],
  ['5.4','Seleção de contexto','Seleção de evidências relevantes, complementares e suficientes dentro do orçamento disponível.',Layers,sources.context],
  ['5.5','Rastreio e avaliação','Observabilidade da execução, diagnóstico de falhas e comparação de qualidade, custo e latência.',Activity,sources.evaluation],
] as const;
const {opening,page}=modulePages(5,lessons,{});

const scenario='Qual é o limite atual para compra de cadeira ergonômica no Brasil?';
const answer='A cadeira ergonômica é elegível. O limite total compartilhado entre os equipamentos é de R$ 1.200 a cada 24 meses.';

const pool = [
  {id:'D17', title:'Itens elegíveis', score:93, tokens:800},
  {id:'D51', title:'Guia de ergonomia', score:88, tokens:1000},
  {id:'D82', title:'Limite vigente no Brasil', score:81, tokens:1200},
  {id:'D18', title:'Trecho sobreposto a D17', score:69, tokens:1500},
  {id:'D21', title:'FAQ sobre o limite total', score:62, tokens:900},
] as const;
const after=[['D82',97],['D17',91],['D21',83],['D51',61],['D18',32]] as const;
const decimal=(value:number)=> (value/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});

function QuerySignals() {
  return <Diagram height={300} label="O processamento da pergunta gera texto lexical, um vetor da consulta e condições de filtro.">
    <Node x={18} y={108} h={86} w={240} icon={MessageSquare} lines={['Pergunta','do usuário']}/>
    <Edge d="M258 151 H340"/>
    <Node x={353} y={108} h={86} w={412} icon={ScanText} lines={['Processar a consulta']} tone="dark"/>
    <Edge d="M765 151 H886 V50 H995"/><Edge d="M886 151 H995"/><Edge d="M886 151 V251 H995"/>
    <Node x={1008} y={12} h={76} w={465} icon={Hash} lines={['Texto lexical','cadeira ergonômica, reembolso']}/>
    <Node x={1008} y={113} h={76} w={465} icon={Layers} lines={['Vetor da consulta','[0.18, −0.79, 0.31, …]']}/>
    <Node x={1008} y={213} h={76} w={465} icon={Filter} lines={['Filtros: Brasil e política vigente']} tone="teal"/>
  </Diagram>;
}

const defaultTopK = 3;
const exampleThreshold = 85;

function TopKChart({topK}: {topK:number}) {
  const aboveThreshold=pool.filter(({score})=>score>=exampleThreshold);
  const combined=pool.slice(0,topK).filter(({score})=>score>=exampleThreshold);
  const ids=(docs: readonly {id:string}[])=>docs.map(({id})=>id).join(' · ');
  return <>
    <div className="e-top-k-chart" aria-label="Candidatos ordenados por score de cosseno de zero a um">
      <div className="e-top-k-heading"><strong>K = {topK}</strong><strong>{topK} de {pool.length} candidatos retornados pelo Top-K</strong></div>
      <div className="e-top-k-axis" aria-hidden>
        <span>0</span><strong>0,85</strong><span>1</span>
      </div>
      {pool.map(({id,title,score},index)=>{
        const returned=index<topK;
        return <div className="e-top-k-row" key={id} data-document={id}>
          <span className="e-top-k-document"><strong>{index+1}º · {id}</strong><small>{title}</small></span>
          <div className="e-top-k-track" aria-hidden>
            <span className={returned?'retained':'outside'} style={{width:`${score}%`}}/>
          </div>
          <strong>{decimal(score)}</strong><span>{returned?'Retornado':'Fora do Top-K'}</span>
        </div>;
      })}
    </div>
    <div className="e-m5-pairs e-m5-triplet e-m5-cut-results">
      <p><strong>Top-{topK}</strong> · {ids(pool.slice(0,topK))}</p>
      <p><strong>Threshold ≥ 0,85</strong> · {ids(aboveThreshold)}</p>
      <p><strong>Ambos os cortes</strong> · {ids(combined)}</p>
    </div>
  </>;
}
function TopKLab() {
  const [topK,setTopK]=useState(defaultTopK);
  return <>
    <div className="e-live e-window-lab e-m5-top-k">
      <label>Top-K <input type="range" min={1} max={pool.length} value={topK} onChange={e=>setTopK(Number(e.currentTarget.value))}/></label>
      <div aria-live="polite"><TopKChart topK={topK}/></div>
    </div>
    <div className="e-paper e-m5-top-k"><TopKChart topK={defaultTopK}/></div>
    <p className="e-secondary">K menor reduz trabalho posterior e pode perder evidências. K maior pode elevar custo e ruído.</p>
    <Note>D82 informa o limite, mas fica fora com 0,85. O corte é hipotético. Avalie quantidade e pontuação no seu corpus.</Note>
  </>;
}

function Rerank() {
  const row=(index:number)=> 52+index*67;
  return <Diagram height={393} label="Os mesmos cinco IDs mudam de ordem. D82, que traz o limite vigente, passa da terceira para a primeira posição.">
    <text x={42} y={29} className="e-svg-label">Ordem inicial · cosseno</text>
    <text x={985} y={29} className="e-svg-label">Nova ordem · score do reranker</text>
    {pool.map(({id},index)=>{
      const target=after.findIndex(([key])=>key===id);
      return <Edge key={id} d={`M510 ${row(index)+27} C700 ${row(index)+27} 780 ${row(target)+27} 964 ${row(target)+27}`} dashed={id==='D82'}/>;
    })}
    {[pool.map(({id,score})=>[id,score] as const),after].map((list,side)=>list.map(([id,score],index)=>{
      const x=side?978:38;
      return <g key={`${side}-${id}`}>
        <rect x={x} y={row(index)} width={472} height={54} rx={12} fill={id==='D82'?'#E7F1F1':'#F8FAFC'} stroke={id==='D82'?'#0F766E':'#CBD5E1'} strokeWidth={2}/>
        <text x={x+22} y={row(index)+35} fontSize={24} fontWeight={680} fill="#0F172A">{index+1} · {id}</text>
        <text x={x+443} y={row(index)+35} fontSize={24} fontWeight={680} fill="#334155" textAnchor="end">{decimal(score)}</text>
      </g>;
    }))}
  </Diagram>;
}

const selected = pool.filter(({id})=>id==='D17' || id==='D82' || id==='D21');
const allTokens = pool.reduce((sum,{tokens})=>sum+tokens,0);
const selectedTokens = selected.reduce((sum,{tokens})=>sum+tokens,0);
const contextBudget = 4000;
const formatNumber=(value:number)=>value.toLocaleString('pt-BR');
const stageTimes = [
  ['Embedding',40],['Busca vetorial',30],['BM25',20],['Fusão',5],['Reranking',200],
] as const;
const longestStage = Math.max(...stageTimes.map(([,ms])=>ms));
const totalTime = stageTimes.reduce((sum,[,ms])=>sum+ms,0);

function EncoderFlow({input,model,output}: {input:string; model:string; output:string}) {
  return <div className="e-m5-encoder-flow">
    <span>{input}</span><ArrowRight size={22} aria-hidden/>
    <span>{model}</span><ArrowRight size={22} aria-hidden/>
    <strong>{output}</strong>
  </div>;
}

export const module05 = [
  opening,
  {
    ...page('5.1','Pipeline de recuperação','recuperação',<>
      <Quote>{scenario}</Quote>
      <Steps label="Da pergunta ao contexto" titles={['Consulta','Processamento e filtros','Busca','Pool de candidatos','Reranking opcional','Seleção de contexto','Contexto final']}
        icons={[MessageSquare,Filter,Search,Files,ListChecks,Layers,BookOpen]}/>
      <div className="e-m5-pairs">
        <p><strong>Processamento e filtros</strong> · preparam a consulta e restringem os registros elegíveis.</p>
        <p><strong>Busca e pool</strong> · pesquisam um índice ou fonte e reúnem os candidatos.</p>
        <p><strong>Reranking</strong> · reavalia a relevância dos candidatos disponíveis.</p>
        <p><strong>Seleção de contexto</strong> · escolhe as evidências que serão enviadas ao LLM.</p>
      </div>
      <Note>Neste módulo, busca é a pesquisa sobre uma fonte. Recuperação abrange também o refinamento e a seleção, conforme a arquitetura.</Note>
    </>,'Use retrieval para nomear a obtenção, o refinamento e a seleção de evidências neste módulo. Outras ferramentas usam busca e recuperação como sinônimos. Pipeline é uma sequência organizada de etapas. A arquitetura pode omitir reranking ou usar outro plano de filtragem. Siga a pergunta sobre cadeira ergonômica.',
    'Retrieval é localizar e recuperar informações potencialmente relevantes. O pipeline organiza as etapas desse processo.'),
    opensSection:true,
  },
  page('5.1','Similaridade não garante relevância','não garante relevância',<>
    <Quote>{scenario}</Quote>
    <Compare cards={[
      ['D51 · Guia de ergonomia',<><p>Cadeiras ergonômicas devem possuir apoio lombar e ajustes de altura.</p><p><strong>Cosseno 0,88</strong> · assunto relacionado, limite ausente.</p></>,BookOpen],
      ['D82 · Limite vigente no Brasil',<><p>O limite total de reembolso é de R$ 1.200 a cada 24 meses.</p><p><strong>Cosseno 0,81</strong> · contém a informação sobre o limite.</p></>,FileText],
    ]}/>
    <div className="e-m5-table">
      <Sheet headers={['Conceito','Pergunta']} rows={[
        ['Similaridade','As representações estão próximas?'],['Relevância','A informação ajuda a responder?'],
        ['Aplicabilidade','A política vale para esta situação?'],['Vigência','Está válida na data consultada?'],
        ['Suficiência','As evidências reunidas sustentam a resposta?'],
      ]}/>
    </div>
    <Note>Os documentos e scores são ilustrativos. Recupere evidências úteis, aplicáveis e suficientes.</Note>
  </>,'D51 tem maior cosseno, mas não traz o limite. D82 cobre o valor e o período. Pode ser preciso confirmar a elegibilidade da cadeira e o escopo do limite compartilhado. A semelhança ajuda a buscar, a relevância depende da pergunta, e a suficiência se avalia no conjunto.',
    'Um documento pode ser semelhante à consulta e ainda deixar de fora a evidência necessária.'),
  page('5.2.1','Da pergunta à consulta executada','consulta executada',<>
    <Quote>{scenario}</Quote>
    <QuerySignals/>
    <div className="e-m5-pairs">
      <p><strong>Termos</strong> · cadeira ergonômica, limite, reembolso.</p>
      <p><strong>Filtros</strong> · <code>country = BR</code> e política vigente na data consultada.</p>
    </div>
    <div className="e-m5-rewriting">
      <strong>Query Rewriting · reescrita da consulta</strong>
      <p>Contexto anterior · limite de reembolso de equipamentos no Brasil.</p>
      <p>“E em Portugal?” → “Qual é o limite de reembolso de equipamentos em Portugal?”</p>
    </div>
    <Note>A consulta executada pode ter outra formulação. Preserve a intenção e as restrições da pergunta.</Note>
  </>,'A pergunta expressa a necessidade. O sistema prepara os termos, o vetor ilustrativo e as condições estruturadas. No exemplo conversacional, o contexto anterior resolve a referência aos equipamentos e o país muda para Portugal. Permissões vêm da sessão autenticada.',
    'Query representa a necessidade de busca. Query processing prepara a consulta para execução.',sources.query),
  page('5.2.2','Filtros: aplicabilidade, vigência e autorização','aplicabilidade, vigência e autorização',<>
    <Columns columns={3}>
      <Panel icon={Filter} title="Aplicabilidade"><p>Define o escopo da pergunta, como país, produto, público ou departamento.</p><p>No exemplo, <code>country = BR</code>.</p></Panel>
      <Panel icon={FileText} title="Vigência"><p>Usa versão, status ou intervalo de validade. “Atual” pede a versão válida na data consultada.</p></Panel>
      <Panel icon={ShieldCheck} title="Autorização" tone="teal"><p>Usa grupos e permissões da sessão autenticada. Um tenant é uma unidade lógica de isolamento, como uma empresa cliente.</p></Panel>
    </Columns>
    <div className="e-m5-pairs">
      <p><strong>Versões fictícias</strong> · 2023–2024: v1 → 2025: v2 → desde 2026: v3.</p>
      <p>A pergunta sobre 2024 seleciona v1. A pergunta atual pode selecionar v3.</p>
    </div>
    <Note>Autorização é uma restrição de segurança. Mantenha documentos sem permissão fora do reranker, do prompt e dos resultados.</Note>
  </>,'A política pode ser aplicável, vigente e ainda assim inacessível à pessoa. Use mecanismos confiáveis de autorização. Confira a qualidade dos metadados antes de concluir que a base não tem evidência.',
    'Filtros são condições estruturadas que restringem quais registros são elegíveis para a busca ou para seu resultado.',sources.filters),
  page('5.2.2','Filtros obrigatórios e preferências de ranking','preferências de ranking',<>
    <Compare cards={[
      ['Hard filter · restrição obrigatória','Exclui registros incompatíveis. Exemplos: país BR, vigência na data e permissão concedida.',Filter],
      ['Boosting · preferência de ranking','Favorece fontes oficiais, documentos recentes ou títulos correspondentes. Outros registros podem continuar elegíveis.',ListChecks],
    ]}/>
    <div className="e-m5-table">
      <Sheet headers={['Registro hipotético','País','Tipo','Resultado']} rows={[
        ['A','BR','Política oficial','Elegível e favorecido'],['B','BR','Guia complementar','Elegível'],
        ['C','PT','Política oficial','Excluído pelo país'],
      ]}/>
    </div>
    <p className="e-m5-inline-code"><strong>Metadados de A</strong> · <code>{'{ country: "BR", version: 3, status: "active", tenant_id: "empresa-a" }'}</code></p>
    <Note>O filtro <code>country = BR</code> depende do valor cadastrado. Padronize BR, Brasil ou Brazil. A permissão exige uma restrição obrigatória.</Note>
  </>,'Os registros A, B e C são hipotéticos e independentes do corpus da cadeira. O país exclui C mesmo que seja oficial. Boosting favorece A entre os elegíveis e mantém B. Permissão é obrigatória e vem da autorização efetiva.',
    'Algumas condições determinam a elegibilidade. Outras influenciam a ordem entre os registros elegíveis.',sources.filters),
  page('5.2.3','Pre-filtering versus Post-filtering','Pre-filtering versus Post-filtering',<>
    <Columns columns={3}>
      <Panel icon={Database} title="Recorte de candidatos autorizados"><Items items={[
        {icon:FileText,text:'1 · D31 · Portugal'},{icon:FileText,text:'2 · D17 · Brasil vigente'},
        {icon:FileText,text:'3 · D40 · Brasil antigo'},{icon:FileText,text:<strong>4 · D82 · Brasil vigente</strong>},
        {icon:FileText,text:'5 · D21 · Brasil vigente'},
      ]}/></Panel>
      <Panel icon={Filter} title="Pre-filtering · antes" tone="teal">
        <p>Filtra os registros elegíveis antes de selecionar os resultados.</p>
        <p><strong>Saída</strong> · D17, <strong>D82</strong> e D21.</p>
      </Panel>
      <Panel icon={Search} title="Post-filtering · depois">
        <p>Aplica o filtro aos três resultados inicialmente recuperados.</p>
        <p><strong>Saída</strong> · só D17.</p>
      </Panel>
    </Columns>
    <p className="e-m5-rewriting"><strong>Overfetching</strong> · Recupere cinco, filtre e mantenha até três. Neste recorte, sobram D17, D82 e D21.</p>
    <Note>Filtrar após o corte pode deixar resultados elegíveis de fora. O plano efetivo depende do mecanismo.</Note>
  </>,'Todos os candidatos já estão autorizados. O filtro mostrado é de país e vigência. Overfetching aumenta o conjunto antes da filtragem posterior, mas pode custar mais e, em outras coleções, ainda retornar poucos elegíveis.',
    'Filtro · Brasil e política vigente. Top-K = 3.',
    sources.filters+'/5-2-2-pre-filter-e-post-filter-nao-sao-equivalentes'),
  page('5.3.1','Da coleção ao pool de candidatos','pool de candidatos',<>
    <Columns>
      <Panel icon={Filter} title="Da base ao contexto · quantidades hipotéticas">
        <ol className="e-m5-funnel">{[
          ['Base de conhecimento','100.000 chunks'],['Elegíveis após filtros','12.000 chunks'],['Pool de candidatos','50 chunks'],
          ['Candidatos priorizados','10 chunks'],['Contexto final','4 chunks'],
        ].map(([label,count],index)=><li key={label} style={{width:100-index*6+'%'}}><span>{label}</span><strong>{count}</strong></li>)}</ol>
      </Panel>
      <Panel icon={ListChecks} title="Pool híbrido · união por identidade" tone="teal">
        <p><strong>Lexical</strong> · D1, <b>D2</b>, D3, <b>D4</b>.</p>
        <p><strong>Vetorial</strong> · <b>D2</b>, <b>D4</b>, D5, D6.</p>
        <p><strong>Pool distinto</strong> · D1, D2, D3, D4, D5, D6.</p>
        <p>D2 e D4 aparecem nos dois canais. A fusão pode ordenar a união.</p>
      </Panel>
    </Columns>
    <Note>A busca inicial precisa equilibrar eficiência e cobertura. As próximas etapas trabalham com os candidatos disponíveis.</Note>
  </>,'O funil mostra contagens hipotéticas e suas larguras não são proporcionais. A união por identidade remove a dupla contagem de D2 e D4, sem definir a ordem final. Relacione a ordem à fusão estudada no módulo 4.',
    'Candidato é uma unidade recuperada. O pool reúne os candidatos disponíveis para refinamento e seleção.',sources.scores),
  page('5.3.1','Busca exata e busca aproximada','exata e busca aproximada',<>
    <Columns>
      <Panel icon={Search} title="Busca exata · Exact Nearest Neighbor Search">
        <p>Encontra os vizinhos exatos pela métrica. A força bruta compara todos os vetores elegíveis.</p>
        <NeighborSketch exact/>
        <p><strong>Resultado</strong> · D17, D51, <strong>D82</strong>.</p>
      </Panel>
      <Panel icon={Database} title="Busca aproximada · ANN" tone="teal">
        <p>Approximate Nearest Neighbor Search explora parte do espaço. Pode deixar de fora vizinhos exatos.</p>
        <NeighborSketch exact={false}/>
        <p><strong>Resultado possível</strong> · D17, D51, D18. D82 ficou de fora.</p>
      </Panel>
    </Columns>
    <p className="e-m5-rewriting"><strong>Recall ANN@3</strong> · 2 vizinhos em comum ÷ 3 vizinhos exatos = <strong>66,7%</strong>. A referência é a busca exata.</p>
    <Note>Pontos e listas são ilustrativos. Avalie se a busca mais eficiente ainda recupera as evidências necessárias.</Note>
  </>,'Os dois desenhos usam os mesmos pontos. A exploração seletiva é conceitual, e outros algoritmos podem explorar de outra forma. O recall ANN compara vizinhos retornados com a busca exata, sem usar rótulos de relevância para a pergunta.',
    undefined,'/gravacao/capitulo-4#4-2-similaridade-busca-vetorial-e-armazenamento'),
  page('5.3.1','Índices aproximados: HNSW e IVF','HNSW e IVF',<>
    <Columns>
      <Panel icon={Layers} title="HNSW · Hierarchical Navigable Small World">
        <p>Grafo hierárquico de vetores. Navega pelas camadas esparsas e refina a busca na camada mais densa.</p>
        <HnswSketch/>
        <p className="e-secondary"><code>M</code> · conectividade. <code>efConstruction</code> · esforço de construção. <code>efSearch</code> · amplitude da exploração.</p>
      </Panel>
      <Panel icon={Database} title="IVF · Inverted File Index" tone="teal">
        <p>Organiza vetores em listas associadas a centroides. A consulta seleciona grupos e explora suas listas.</p>
        <IvfSketch/>
        <p className="e-secondary"><code>nlist</code> · quantidade de listas. <code>nprobe</code> · listas exploradas nesta busca.</p>
      </Panel>
    </Columns>
    <Note>Explorar mais pode melhorar a cobertura dos vizinhos e aumentar a latência. Os nomes dos parâmetros variam por implementação.</Note>
  </>,'Mostre que A, C e F reaparecem nas camadas inferiores. A rota destacada ilustra uma passagem das camadas de navegação até o refinamento local. No IVF, a figura tem quatro listas e a consulta explora duas. Não é resultado de execução nem tutorial de configuração. As duas estratégias reorganizam o trabalho da busca de maneiras diferentes.',
    'Índices aproximados organizam os vetores para reduzir a quantidade de comparações na consulta.',
    '/gravacao/capitulo-4#4-2-similaridade-busca-vetorial-e-armazenamento'),
  page('5.3.2','O que o score mede','score mede',<>
    <Columns columns={3}>
      <Panel icon={Layers} title="Similaridade vetorial"><p className="e-big-value">0,81</p><p>O cosseno compara a direção dos vetores da consulta e do trecho.</p></Panel>
      <Panel icon={Hash} title="BM25"><p className="e-big-value">18,3</p><p>Pontua a correspondência de termos usando frequência, raridade e comprimento.</p></Panel>
      <Panel icon={ListChecks} title="Reranker" tone="teal"><p className="e-big-value">0,97</p><p>Estima a relevância do par consulta e trecho segundo o critério do ranqueador.</p></Panel>
    </Columns>
    <div className="e-m5-pairs e-m5-triplet">
      <p><strong>Similaridade</strong> · maior costuma indicar mais proximidade.</p>
      <p><strong>Distância</strong> · menor costuma indicar mais proximidade.</p>
      <p><strong>Relevância estimada</strong> · interprete pela função ou pelo modelo.</p>
    </div>
    <Note>Scores ilustrativos, em escalas próprias. Um score de 0,97 não equivale a 97% de chance de acerto.</Note>
  </>,'Conecte à seção de fusão do módulo 4. Alguns mecanismos transformam distância em score crescente. Verifique a ordenação, a métrica e a escala do backend antes de comparar valores.',
    'Score é um valor numérico que expressa um critério de similaridade, distância ou relevância.',sources.scores),
  page('5.3.3','Top-K e Score Threshold','Score Threshold',<TopKLab/>,
    'Comece com K = 3. D82 entra no Top-3, mas o corte hipotético de 0,85 o remove. Reduza K a 2, mantendo o limiar fixo. Aumente para cinco e compare o tamanho do Top-K com a lista que também atende ao limiar. A próxima demonstração de reranking usa os cinco candidatos originais sem esse corte. O limiar não é uma recomendação universal.',
    'Top-K limita às primeiras K posições. Score threshold é um limite para aceitar ou descartar candidatos.',
    sources.scores+'/5-3-3-combinar-quantidade-e-corte'),
  page('5.3.4','Bi-Encoder versus Cross-Encoder','versus Cross-Encoder',<>
    <Columns>
      <Panel icon={Layers} title="Bi-Encoder · codificação independente">
        <EncoderFlow input="Consulta" model="Encoder" output="Embedding da consulta"/>
        <EncoderFlow input="Documento" model="Encoder" output="Embedding do trecho"/>
        <p><strong>Dois embeddings → similaridade → score</strong></p>
        <p className="e-secondary">Os vetores dos documentos podem vir do índice.</p>
      </Panel>
      <Panel icon={BrainCircuit} title="Cross-Encoder · codificação conjunta" tone="teal">
        <EncoderFlow input="Consulta + documento" model="Encoder conjunto" output="Score de relevância"/>
        <p>Considera interações entre tokens. O score do par é calculado durante a busca.</p>
      </Panel>
    </Columns>
    <div className="e-m5-table">
      <Sheet headers={['Característica','Bi-Encoder','Cross-Encoder']} rows={[
        ['Processamento','Independente','Conjunto'],['Saída usada','Embeddings','Score de relevância'],
        ['Pré-computação','Vetor do documento','Score depende do par'],
        ['Uso típico','Busca inicial','Reranking'],['Custo em coleções grandes','Menor por consulta','Maior para avaliar todos os pares'],
      ]}/>
    </div>
    <Note>Outras formas de reranking incluem regras, Learning to Rank e LLMs. O refinamento opera sobre o pool.</Note>
  </>,'O Bi-Encoder faz a comparação de representações que já podem estar indexadas. O Cross-Encoder recebe os dois textos juntos e atribui score ao par. É usual usar o primeiro para recuperar rapidamente e o segundo em um conjunto pequeno. Métodos pointwise, pairwise e listwise diferem na unidade reavaliada.',
    'Reranking reavalia candidatos recuperados com um novo critério de relevância.',sources.reranking),
  page('5.3.4','Reranking muda a ordem do pool','muda a ordem do pool',<>
    <div className="e-m5-rerank"><Rerank/></div>
    <p className="e-m5-rewriting"><strong>Two-stage Retrieval</strong> · Retriever → Pool de candidatos → Reranker → Ranking refinado.</p>
    <div className="e-m5-pairs">
      <p><strong>Fusão por RRF</strong> · combina posições de vários mecanismos.</p>
      <p><strong>Reranking</strong> · reavalia o mesmo pool com outro critério.</p>
    </div>
    <Note>D82 sobe de 3º para 1º. O reranker usa o pool disponível e pode aumentar o custo ou piorar a ordenação.</Note>
  </>,'Os cinco candidatos originais foram usados sem o threshold hipotético do slide anterior. Os scores são ilustrativos e vêm de mecanismos diferentes. D82 contém o limite e foi priorizado no cenário. O reranker não traz de volta documentos que faltaram no pool.',
    'Exemplo ilustrativo com cinco candidatos. O Top-3 anterior era outro corte.',sources.reranking),
  page('5.4.1','Seleção de evidências complementares','evidências complementares',<>
    <Columns columns={3}>
      <Panel icon={FileText} title="D82 · Limite vigente" tone="teal"><p><strong>R$ 1.200 no total a cada 24 meses</strong> na política do Brasil.</p><p>Valor e periodicidade.</p></Panel>
      <Panel icon={ListChecks} title="D17 · Itens elegíveis"><p>A cadeira ergonômica aparece entre os itens cobertos.</p><p>Elegibilidade.</p></Panel>
      <Panel icon={BookOpen} title="D21 · FAQ"><p>Esclarece que o teto vale para o conjunto dos equipamentos.</p><p>Condição de limite compartilhado.</p></Panel>
    </Columns>
    <div className="e-m5-pairs">
      <p><strong>D18 · redundante</strong> · repete parte de D17.</p>
      <p><strong>D51 · baixa utilidade</strong> · fala de ergonomia, sem o limite.</p>
    </div>
    <p className="e-secondary"><strong>Complementaridade</strong> reúne informações diferentes. <strong>Redundância</strong> repete o que já está disponível. <strong>Deduplicação</strong> identifica e trata duplicatas.</p>
    <Note>Priorize o conjunto. Antes de retirar um trecho parecido, confira se ele acrescenta condições.</Note>
  </>,'Um trecho relevante isoladamente pode ser redundante depois de outro selecionado. D21 confirma o escopo do teto neste exemplo e pode ser dispensável se outra evidência já explicitar a condição. Confira o que sobra após deduplicar.',
    'Seleção de contexto escolhe quais informações recuperadas entram no prompt do LLM.',sources.context),
  page('5.4.1','MMR: relevância versus diversidade','relevância versus diversidade',<>
    <div className="e-m5-mmr">
      <div className="e-m5-mmr-examples">
        <p><strong>D17 · já selecionado</strong><br/>Itens elegíveis</p>
        <p><strong>D18 · redundante</strong><br/>Repete parte de D17</p>
        <p><strong>D82 · complementar</strong><br/>Informa o limite vigente</p>
      </div>
      <div className="e-m5-math" role="math" aria-label="MMR de d igual a lambda vezes a similaridade de q e d menos um menos lambda vezes a maior similaridade entre d e um elemento s do conjunto S">
        MMR(d) = λ × sim(q,d) − (1 − λ) × max<sub>s ∈ S</sub> sim(d,s)
      </div>
      <p className="e-secondary"><strong>q</strong> · consulta. <strong>d</strong> · candidato. <strong>S</strong> · já selecionados. A primeira similaridade mede relevância. A segunda é a maior semelhança com S.</p>
      <div className="e-m5-table">
        <Sheet headers={['Candidato','Similaridade com a consulta','Similaridade com D17','MMR']} rows={[
          ['D18','0,90','0,95','−0,025'],['D82','0,83','0,30',<strong>0,265 · selecionado</strong>],
        ]}/>
      </div>
      <p><strong>Exemplo hipotético · λ = 0,5.</strong> λ perto de 1 prioriza relevância. Perto de 0, prioriza novidade.</p>
    </div>
    <Note>Repita a seleção a cada novo trecho. Com o conjunto vazio, comece pelo mais relevante. MMR reduz redundância e a suficiência ainda precisa ser verificada.</Note>
  </>,'Os scores são hipotéticos e independentes do ranking anterior. Com D17 selecionado, D18 recebe 0,5 × 0,90 − 0,5 × 0,95 = −0,025. D82 recebe 0,5 × 0,83 − 0,5 × 0,30 = 0,265. D82 ganha por acrescentar informação apesar da menor similaridade individual. MMR é uma opção arquitetural e pode usar medidas distintas de relevância e redundância.',
    'Maximal Marginal Relevance (MMR) equilibra relevância para a consulta e novidade em relação aos trechos já selecionados.',sources.context),
  page('5.4.2','Seleção dentro do orçamento','dentro do orçamento',<>
    <ContextWindowBar/>
    <Columns>
      <Panel icon={Files} title={formatNumber(allTokens)+' tokens recuperados'}>
        <div className="e-m5-table">
          <Sheet headers={['Trecho','Tokens','Contexto']} rows={pool.map(({id,title,tokens})=>
            [id+' · '+title,formatNumber(tokens),selected.some(chunk=>chunk.id===id)?'Entra':'Fica de fora'])}/>
        </div>
      </Panel>
      <Panel icon={Filter} title={'Orçamento de '+formatNumber(contextBudget)+' tokens'} tone="teal">
        <p><strong>{formatNumber(selectedTokens)} tokens</strong> enviados em D82, D17 e D21.</p>
        <div className="e-m5-progress" role="img" aria-label="72,5 por cento do orçamento utilizado">
          <span style={{width:selectedTokens/contextBudget*100+'%'}}/>
        </div>
        <p><strong>72,5% utilizado</strong> · saldo de {formatNumber(contextBudget-selectedTokens)} tokens.</p>
        <p className="e-secondary">Recuperado é o conjunto disponível. Enviado é o recorte selecionado para o prompt.</p>
      </Panel>
    </Columns>
    <Note>Inclua evidência suficiente e evite tokens desnecessários. Contextos longos podem dificultar o uso de evidências no meio (Lost in the Middle).</Note>
  </>,'A janela total de 12.000 inclui instruções, histórico, pergunta, evidências e reserva de saída. A aplicação destinou 4.000 às evidências. Com 2.900 selecionados, sobram 1.100 e o restante do pool fica de fora. O laboratório mede o orçamento em caracteres. O efeito de posição depende do modelo e da tarefa.',
    'Orçamento de contexto é a parte da janela reservada pela aplicação para incluir evidências no prompt.',
    sources.context+'/5-5-3-caber-no-limite-e-ainda-ser-suficiente'),
  page('5.4.3','Quando a evidência é suficiente?','evidência é suficiente?',<>
    <Compare cards={[
      ['Evidências suficientes',<><p>D17 · elegibilidade. D82 · limite e periodicidade. D21 · teto compartilhado.</p><p>“{answer}”</p></>,FileText,'teal'],
      ['Evidências insuficientes',<><p>Apenas D17 · cadeira elegível.</p><p>“A cadeira ergonômica é elegível, mas as fontes disponíveis não permitem informar o limite vigente.”</p></>,Search,'warn'],
    ]}/>
    <div className="e-m5-table">
      <Sheet headers={['Informação necessária','Contexto completo','Contexto parcial']} rows={[
        ['Elegibilidade','Presente','Presente'],['Valor','Presente','Ausente'],
        ['Periodicidade','Presente','Ausente'],['Condição do limite total','Presente','Ausente'],
      ]}/>
    </div>
    <Note>Se faltar evidência, diga qual informação falta, responda ao que está sustentado ou faça uma nova recuperação.</Note>
  </>,'Compare a cobertura dos dois conjuntos. A passagem de elegibilidade é relevante, mas sustenta só parte da resposta. Acionar nova recuperação depende do fluxo da aplicação e abre caminho para as estratégias adaptativas do módulo 6.',
    'Suficiência é ter, no conjunto de evidências, as informações necessárias para sustentar a resposta solicitada.',
    sources.trace+'/5-6-2-permitir-falta-de-evidencia-suficiente'),
  page('5.5.1','Observabilidade em sistemas RAG','em sistemas RAG',<>
    <Columns columns={3}>
      <Panel icon={FileText} title="Logs"><p>Eventos registrados. Exemplo: D82 descartado pelo orçamento.</p></Panel>
      <Panel icon={ChartBar} title="Métricas"><p>Medidas quantitativas, como latência e quantidade de candidatos.</p></Panel>
      <Panel icon={Activity} title="Traces" tone="teal"><p>Percurso registrado de uma execução. Um span representa uma unidade de trabalho.</p></Panel>
    </Columns>
    <p className="e-secondary"><strong>Trace · recorte sequencial da recuperação.</strong> Abaixo do span pai, cada operação é um span filho.</p>
    <TraceWaterfall stages={stageTimes} total={totalTime}/>
    <Note>Tempos hipotéticos deste recorte. Registre IDs, configuração, decisões e tempos com o mínimo de dados sensíveis.</Note>
  </>,'Logs descrevem eventos. Métricas quantificam comportamento. Traces correlacionam operações da mesma execução. Um span tem início e fim e pode ter filhos. O recorte simulado soma 295 ms em série e exclui processamento inicial, seleção e geração. D82 descartado neste cartão é um exemplo de evento, não um resultado do laboratório.',
    'Observabilidade é compreender o comportamento interno do sistema pelos sinais produzidos durante a execução.',sources.evaluation),
  page('5.5.1','Onde a evidência se perdeu?','evidência se perdeu?',<>
    <Quote>Evidência esperada · D82, limite vigente no Brasil.</Quote>
    <ol className="e-m5-diagnosis" aria-label="Sequência de verificações, com ações para cada resposta negativa">
      {[
        ['Está na base pesquisável?','Ingestão, parsing, chunking e indexação.'],
        ['Entrou no pool?','Consulta, filtros, busca, ANN, Top-K e threshold.'],
        ['Chegou ao contexto final?','Reranking, cortes, deduplicação, orçamento e seleção.'],
        ['Foi usada corretamente?','Montagem do prompt, geração e uso das fontes.'],
      ].map(([question,investigate],index)=><li key={question}>
        <h3>{question}</h3>
        <span className="e-m5-yes">{index===3?'Sim · resposta sustentada neste ponto':'Sim → próxima etapa'}</span>
        <p><strong>Não · investigue</strong><br/>{investigate}</p>
      </li>)}
    </ol>
    <div className="e-m5-pairs e-m5-triplet">
      <p><strong>D82 fora do pool</strong> · investigue a recuperação.</p>
      <p><strong>D82 no pool, mas descartado</strong> · investigue cortes posteriores.</p>
      <p><strong>D82 no contexto, prazo incorreto</strong> · investigue o uso da fonte.</p>
    </div>
    <Note>Localize a primeira perda antes de mudar o modelo de embedding ou outro componente.</Note>
  </>,'Faça as quatro verificações na ordem. Um caso pode ter mais de uma causa. A primeira perda observada ajuda a localizar a fronteira da falha. Compare a evidência esperada com o que foi enviado e com o que sustenta a resposta.',
    'Procure a primeira etapa em que a evidência deixa de estar disponível ou de ser usada corretamente.',sources.trace),
  page('5.5.1','Encontre a perda no trace','perda no trace',<>
    <Steps titles={['Consulta e filtros','Pool','Ordem após rerank','Descartes','Contexto enviado']}
      icons={[MessageSquare,Files,ListChecks,Filter,Layers]}/>
    <div className="e-m5-trace-labels">
      <span>Consulta executada e filtros</span><span>IDs, scores e posições</span><span>Novos scores e posições</span><span>Motivo da exclusão</span><span>Evidências e tokens</span>
    </div>
    <Practice title="Rastreie o trecho do limite" task={scenario+' Execute a consulta no corpus de ensaio e abra “O que foi configurado e o que foi executado?”.'}
      see="Siga o ID da passagem do limite. Veja se ela ficou fora do pool, caiu no ranking ou foi descartada antes do contexto."
      scope="Use os IDs reais exibidos na execução. Os IDs D17 e D82 dos exemplos são didáticos." target="chat"/>
    <Note>Compare a configuração pedida com a efetiva. Siga a evidência pelo ID real para localizar a perda.</Note>
  </>,'Confirme consulta, preset e filtros efetivos. Abra os candidatos, compare a ordem e confira o contexto usado. O trace é o da execução local. Proteja conteúdo e dados sensíveis ao registrar sinais para diagnóstico.',
    undefined,sources.trace+'/5-6-4-do-pool-a-resposta-inspecionar-o-trace'),
  page('5.5.2','Latência e custo por etapa','custo por etapa',<>
    <Columns>
      <Panel icon={Activity} title="Exemplo sequencial · tempos hipotéticos">
        <dl className="e-retrieval-timing">{stageTimes.map(([name,ms])=><div key={name}>
          <dt>{name}</dt><dd>{ms} ms</dd><span aria-hidden><i style={{width:`${100*ms/longestStage}%`}}/></span>
        </div>)}</dl>
      </Panel>
      <Panel icon={ChartBar} title="Onde investigar" tone="teal">
        <p><strong>{totalTime} ms</strong> no recorte. Reranking usa <strong>67,8%</strong> do tempo sequencial.</p>
        <p><strong>Série</strong> · 40 + 30 + 20 + 5 + 200 = 295 ms.<br/><strong>Paralelo</strong> · max(40 + 30, 20) + 5 + 200 = 275 ms.</p>
        <p className="e-secondary">BM25 concorre com embedding e busca vetorial. Estimativa sem overhead ou contenção.</p>
      </Panel>
    </Columns>
    <div className="e-m5-pairs">
      <p><strong>Pool e Cross-Encoder pointwise</strong> · 20, 50 ou 100 candidatos geram 20, 50 ou 100 pares. Batching pode agrupar a avaliação.</p>
      <p><strong>P50</strong> · mediana. <strong>P95</strong> e <strong>P99</strong> · aproximadamente 95% e 99% das execuções ficam até esses valores.</p>
    </div>
    <Note>Meça recuperação, seleção e geração separadamente, além da latência de ponta a ponta.</Note>
  </>,'Compare soma sequencial com caminho crítico concorrente. O exemplo não contabiliza seleção e geração. Em Cross-Encoder pointwise, mais candidatos geram mais pares. Vários pares podem ser processados no mesmo lote ou em paralelo. Custo inclui recursos computacionais e financeiros, como chamadas, tokens, memória e infraestrutura.',
    'Latência é o tempo da operação. Custo são os recursos computacionais ou financeiros consumidos.',
    sources.evaluation+'/5-7-1-latencia-e-custo-de-ponta-a-ponta'),
  page('5.5.3','Baseline: compare uma mudança por vez','compare uma mudança por vez',<>
    <Steps label="Teste controlado" titles={['Mesmas perguntas','Evidências de referência','Uma mudança','Compare os resultados']}
      icons={[MessageSquare,FileText,Filter,ChartBar]}/>
    <p className="e-m5-rewriting"><strong>Hipótese</strong> · Um pool de 50 candidatos encontra a evidência esperada em mais perguntas que o pool de 20.</p>
    <div className="e-m5-table">
      <Sheet headers={['Indicador · 100 perguntas hipotéticas','Baseline A · pool 20','Experimento B · pool 50','Variação']} rows={[
        ['Evidência no pool','82%','94%','+12 p.p.'],
        ['Evidências suficientes no contexto','76%','88%','+12 p.p.'],
        ['Respostas corretas e sustentadas','72%','85%','+13 p.p.'],
        ['Latência média','300 ms','520 ms','+73,3%'],
      ]}/>
    </div>
    <Note>Mantenha corpus, perguntas, referências, modelos e critérios. Garanta 50 candidatos na entrada e pese o ganho de qualidade contra a latência.</Note>
  </>,'Os resultados são hipotéticos. Um caso no trace formula a hipótese; as mesmas cem perguntas ajudam a estimar o efeito por etapa. Aqui aumentar o pool melhorou indicadores de qualidade e aumentou a latência. A decisão depende dos requisitos de qualidade, custo e desempenho. O módulo 7 detalha a avaliação.',
    'Baseline é a configuração de referência para medir o efeito de uma alteração no sistema.',
    sources.evaluation+'/5-7-4-da-execucao-a-avaliacao'),
];
