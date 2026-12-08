import { useState } from 'react';
import { Activity, BookOpen, ChartBar, Database, Files, FileText, Filter, Hash, Layers, ListChecks, MessageSquare, ScanText, Search, ShieldCheck } from 'lucide-react';
import { Columns, Diagram, Edge, Items, Node, Note, Panel, Quote } from './Primitives';
import { Code, Compare, Practice, Sheet, Steps } from './Teaching';
import { modulePages } from './Series';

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
  ['5.2','Consulta e filtros','Prepare a consulta e defina o conjunto elegível.',ScanText,sources.query],
  ['5.3','Candidatos, scores e reranking','Recupere, corte e refine a ordem dos candidatos.',ListChecks,sources.scores],
  ['5.4','Seleção de contexto','Escolha evidências aplicáveis e suficientes.',Layers,sources.context],
  ['5.5','Rastreio e avaliação','Diagnostique a execução e compare mudanças.',Activity,sources.evaluation],
] as const;
const {opening,page}=modulePages(5,lessons,{});

const scenario='Qual é o limite atual para compra de cadeira ergonômica no Brasil?';
const answer='Cadeiras ergonômicas são elegíveis e o limite total de reembolso no Brasil é de R$ 1.200 a cada 24 meses.';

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
    <Node x={1008} y={113} h={76} w={465} icon={Layers} lines={['Vetor da consulta']}/>
    <Node x={1008} y={213} h={76} w={465} icon={Filter} lines={['Filtros: Brasil e política vigente']} tone="teal"/>
  </Diagram>;
}

function ThresholdChart({topK,threshold}: {topK:number; threshold:number}) {
  const count=pool.slice(0,topK).filter(({score})=>score>=threshold).length;
  return <div className="e-threshold-chart" aria-label={`K igual a ${topK} e limiar ${decimal(threshold)}. ${count} passam no corte.`}>
    <div className="e-threshold-heading"><strong>K = {topK}</strong><strong>Limiar = {decimal(threshold)}</strong><strong>{count} de {topK} passam</strong></div>
    {pool.map(({id,title,score},index)=>{
      const status=index>=topK ? 'Fora do Top-K' : score<threshold ? 'Abaixo do limiar' : 'Passa';
      const style=index>=topK ? 'outside' : score<threshold ? 'discarded' : 'retained';
      return <div className="e-threshold-row" key={id} data-document={id}>
        <span className="e-threshold-document"><strong>{index+1}º · {id}</strong><small>{title}</small></span>
        <div className="e-threshold-track" aria-hidden>
          <span className={style} style={{width:`${score}%`}}/>
          <span className="e-threshold-marker" style={{left:`${threshold}%`}}/>
        </div>
        <strong>{decimal(score)}</strong><span>{status}</span>
      </div>;
    })}
  </div>;
}
function ThresholdLab() {
  const [topK,setTopK]=useState<number>(pool.length);
  const [threshold,setThreshold]=useState(75);
  return <>
    <div className="e-live e-window-lab">
      <div className="e-threshold-controls">
        <label>Top-K <input type="range" min={1} max={pool.length} value={topK} onChange={e=>setTopK(Number(e.currentTarget.value))}/></label>
        <label>Limiar de score <input type="range" min={60} max={95} value={threshold} aria-valuetext={decimal(threshold)} onChange={e=>setThreshold(Number(e.currentTarget.value))}/></label>
      </div>
      <div aria-live="polite"><ThresholdChart topK={topK} threshold={threshold}/></div>
    </div>
    <div className="e-paper"><ThresholdChart topK={pool.length} threshold={75}/></div>
    <Note>Top-K limita posições. O limiar exige um score mínimo. Confira se D82, que traz o limite da política, passou.</Note>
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

export const module05 = [
  opening,
  {
    ...page('5.1','Pipeline de recuperação','recuperação',<>
      <Quote>{scenario}</Quote>
      <Steps label="Da pergunta ao contexto" titles={['Consulta','Filtros','Busca','Pool de candidatos','Reranking','Contexto final']}
        icons={[MessageSquare,Filter,Search,Files,ListChecks,Layers]}/>
    </>,'Mostre o percurso uma vez. O diagrama apresenta uma configuração com filtro antes da busca e uma etapa de reranking. Ao longo do módulo, siga a mesma pergunta sobre cadeira ergonômica. Os IDs, scores e tempos usados na aula são ilustrativos.'),
    opensSection:true,
  },
  page('5.2.1','Da pergunta à consulta executada','consulta executada',<>
    <Quote>{scenario}</Quote>
    <QuerySignals/>
  </>,'Compare a pergunta original com os sinais enviados à busca. Preserve o objeto da compra e as restrições de país e vigência. Uma reescrita pode ajudar quando habilitada, desde que mantenha a necessidade original. Permissões vêm da sessão autenticada.',
    undefined,sources.query),
  page('5.2.2','Aplicabilidade, vigência e acesso','vigência e acesso',<>
    <Columns columns={3}>
      <Panel icon={Filter} title="Aplicabilidade"><p>Use país e público da política. Nesta consulta, procure a regra de reembolso para o <strong>Brasil</strong>.</p></Panel>
      <Panel icon={FileText} title="Vigência"><p>Verifique a versão e o intervalo em que a regra vale. A expressão <strong>“atual”</strong> vira uma condição de data.</p></Panel>
      <Panel icon={ShieldCheck} title="Autorização" tone="teal"><p>Use o tenant e as permissões da sessão autenticada para restringir a recuperação e o contexto enviado ao modelo.</p></Panel>
    </Columns>
    <Note>Confira o metadado efetivo. Um filtro por <code>BR</code> pode excluir um documento cadastrado como <code>Brazil</code>.</Note>
  </>,'Diferencie aplicabilidade da política de autorização. Um trecho pode ser aplicável à pergunta e inacessível ao usuário. A aplicação deve proteger a evidência em toda a execução.',
    undefined,sources.filters),
  page('5.2.3','Filtro antes ou depois da busca','antes ou depois da busca',<>
    <Columns columns={3}>
      <Panel icon={Database} title="Recorte de candidatos autorizados"><Items items={[
        {icon:FileText,text:'1 · D31 · Portugal'},{icon:FileText,text:'2 · D17 · Brasil vigente'},
        {icon:FileText,text:'3 · D40 · Brasil antigo'},{icon:FileText,text:'4 · D82 · Brasil vigente'},
        {icon:FileText,text:'5 · D21 · Brasil vigente'},
      ]}/></Panel>
      <Panel icon={Filter} title="Filtrar antes" tone="teal">
        <p>Restrinja a busca a <strong>Brasil e vigentes</strong> e então peça os três melhores.</p>
        <p><strong>Resultado</strong> · D17, D82 e D21.</p>
      </Panel>
      <Panel icon={Search} title="Filtrar depois">
        <p>Peça os três melhores e aplique o filtro de aplicabilidade sobre essa lista.</p>
        <p><strong>Resultado</strong> · só D17.</p>
      </Panel>
    </Columns>
    <Note>Com o filtro tardio, D82 fica fora desse Top-3. O trecho traz o limite necessário para responder.</Note>
  </>,'Compare pre-filter e post-filter neste recorte para isolar o efeito da posição do filtro. A elegibilidade do exemplo é aplicabilidade por país e vigência. Todos os candidatos já passaram pela autorização. O plano real depende do backend.',
    undefined,sources.filters+'/5-2-2-pre-filter-e-post-filter-nao-sao-equivalentes'),
  page('5.3.1','Busca exata e busca aproximada','exata e busca aproximada',<>
    <Compare cards={[
      ['Busca vetorial exata',<><p>Compara a consulta com todos os vetores elegíveis.</p><p><strong>Primeiros candidatos</strong> · D17, D51, D82.</p></>,Search],
      ['Busca vetorial aproximada · ANN',<><p>Usa um índice para visitar parte do espaço vetorial.</p><p><strong>Resultados possíveis</strong> · D17, D51, D18.</p></>,Database],
    ]}/>
    <Note>O pool reúne os candidatos recuperados. Neste exemplo, a busca aproximada deixou D82 fora da lista.</Note>
  </>,'As listas são hipotéticas. A busca exata serve de referência para a métrica, mas o vizinho exato ainda pode ser insuficiente para responder. HNSW é um exemplo de índice de vizinhos aproximados. Avalie cobertura, memória e latência no corpus. Para os próximos exemplos, use o pool ilustrativo de cinco candidatos.',
    undefined,'/gravacao/capitulo-4#4-2-similaridade-busca-vetorial-e-armazenamento'),
  page('5.3.2','O que o score mede','score mede',<>
    <Columns columns={3}>
      <Panel icon={Layers} title="Similaridade vetorial"><p className="e-big-value">0,81</p><p>Com cosseno, compara a direção dos vetores da consulta e do trecho.</p></Panel>
      <Panel icon={Hash} title="BM25"><p className="e-big-value">18,3</p><p>Pontua a correspondência dos termos, considerando frequência, raridade e comprimento.</p></Panel>
      <Panel icon={ListChecks} title="Reranker" tone="teal"><p className="e-big-value">0,97</p><p>É a pontuação que a etapa de refinamento atribui ao par consulta e trecho.</p></Panel>
    </Columns>
    <Note>Os três valores são ilustrativos e usam escalas próprias. Interprete o score pelo mecanismo que o produziu.</Note>
  </>,'Retome o cosseno do Módulo 4. No canal vetorial do exemplo, 0,81 é a similaridade entre vetores. O score lexical e o do reranker respondem a cálculos diferentes. Use a evidência original e critérios de avaliação para interpretar o resultado.',
    undefined,sources.scores),
  page('5.3.3','Top-K e limiar de score','limiar de score',<ThresholdLab/>,
    'Comece com K igual a cinco e limiar 0,75. Reduza apenas K para dois e mostre D82 fora das posições escolhidas. Volte K para cinco e suba apenas o limiar para 0,82. D82 agora fica abaixo do score mínimo. Para a próxima demonstração, considere o pool completo de cinco candidatos.',
    undefined,sources.scores+'/5-3-3-combinar-quantidade-e-corte'),
  page('5.3.4','Reranking muda a ordem do pool','muda a ordem do pool',<>
    <Rerank/>
    <Note>Com os cinco candidatos disponíveis, D82 sobe de terceiro para primeiro porque traz o limite da política.</Note>
  </>,'Compare a ordem do retriever com a ordem do reranker. A reordenação opera sobre os IDs que recebeu. Um cross-encoder processa cada par em conjunto. O projeto também usa um reranker baseado em LLM em presets específicos. Cada método tem custo e escala próprios.',
    undefined,sources.reranking),
  page('5.4.1','Selecione evidências complementares','evidências complementares',<>
    <Columns columns={3}>
      <Panel icon={FileText} title="D82 · Limite vigente" tone="teal"><p><strong>R$ 1.200 no total a cada 24 meses</strong> na política do Brasil.</p></Panel>
      <Panel icon={ListChecks} title="D17 · Itens elegíveis"><p>A cadeira ergonômica aparece entre os itens cobertos.</p></Panel>
      <Panel icon={BookOpen} title="D21 · FAQ"><p>Esclarece que o teto vale para o conjunto dos equipamentos.</p></Panel>
    </Columns>
    <Note>D18 repete parte de D17. D51 é um guia de ergonomia. Priorize trechos que sustentem a resposta.</Note>
  </>,'Mostre como autoridade, vigência e complementaridade afetam a seleção. Um trecho vizinho pode trazer a exceção necessária. Cópias e versões obsoletas podem ocupar espaço sem acrescentar evidência útil.',
    undefined,sources.context),
  page('5.4.2','Seleção dentro do orçamento','dentro do orçamento',<Columns>
    <Panel icon={Files} title={formatNumber(allTokens)+' tokens recuperados'}>
      <Sheet headers={['Trecho','Tokens','Contexto']} rows={pool.map(({id,title,tokens})=>
        [id+' · '+title,formatNumber(tokens),selected.some(chunk=>chunk.id===id)?'Entra':'Fica de fora'])}/>
    </Panel>
    <Panel icon={Filter} title={'Orçamento de '+formatNumber(contextBudget)+' tokens'} tone="teal">
      <p className="e-big-value">{formatNumber(selectedTokens)}</p>
      <p>tokens selecionados em <strong>D82, D17 e D21</strong>.</p>
      <p>Os trechos cobrem limite, elegibilidade e a condição de reembolso total.</p>
    </Panel>
  </Columns>,'Some os cinco trechos. D82, D17 e D21 juntos ocupam 2.900 tokens. O orçamento é ilustrativo e se refere só aos documentos. O laboratório mede o orçamento de contexto em caracteres.',
    undefined,sources.context+'/5-5-3-caber-no-limite-e-ainda-ser-suficiente'),
  page('5.4.3','Quando a evidência é suficiente?','evidência é suficiente?',<>
    <Compare cards={[
      ['Elegibilidade e limite disponíveis',<Quote>{answer}</Quote>,FileText,'teal'],
      ['Só a elegibilidade chegou',<p>“A cadeira aparece entre os itens elegíveis. As fontes disponíveis são insuficientes para informar o limite vigente.”</p>,Search,'warn'],
    ]}/>
  </>,'Compare o que as duas respostas conseguem sustentar. Uma pergunta sobre valor pode exigir condições de país, vigência ou público. Se falta uma condição, a resposta deve explicitar a lacuna das fontes disponíveis.',
    undefined,sources.trace+'/5-6-2-permitir-falta-de-evidencia-suficiente'),
  page('5.5.1','Encontre a perda no trace','perda no trace',<>
    <Steps titles={['Consulta e filtros','Pool','Ordem após rerank','Descartes','Contexto enviado']}
      icons={[MessageSquare,Files,ListChecks,Filter,Layers]}/>
    <Practice title="Rastreie o trecho do limite" task={scenario+' Execute a consulta no corpus de ensaio e abra “O que foi configurado e o que foi executado?”.'}
      see="Siga o ID da passagem do limite. Veja se ela ficou fora do pool, caiu no ranking ou foi descartada antes do contexto."
      scope="Use os IDs reais exibidos na execução. Os IDs D17 e D82 dos exemplos são didáticos." target="chat"/>
  </>,'Confirme a consulta, o preset e os filtros efetivos. Abra os candidatos, compare a ordem e confira o contexto usado. Se a passagem não aparece, examine primeiro em qual etapa ela se perdeu. O trace é da execução local. Proteja conteúdo e dados sensíveis ao registrar sinais para diagnóstico.',
    undefined,sources.trace),
  page('5.5.2','Latência e custo por etapa','custo por etapa',<>
    <Columns>
      <Panel icon={Activity} title="Exemplo sequencial">
        <dl className="e-retrieval-timing">{stageTimes.map(([name,ms])=><div key={name}>
          <dt>{name}</dt><dd>{ms} ms</dd><span aria-hidden><i style={{width:`${100*ms/longestStage}%`}}/></span>
        </div>)}</dl>
      </Panel>
      <Panel icon={ChartBar} title="Onde investigar" tone="teal">
        <p className="e-big-value">{totalTime} ms</p>
        <p>O reranking usa 200 ms. Compare o efeito de aumentar o pool sobre cobertura, tempo e número de chamadas.</p>
      </Panel>
    </Columns>
    <Note>Tempos hipotéticos até o reranking. Meça à parte seleção e geração para obter a latência de ponta a ponta.</Note>
  </>,'Os cinco tempos somam 295 ms em sequência. Com etapas concorrentes, use o tempo decorrido. Considere chamadas de embedding, reranking, geração, tokens e infraestrutura para estimar custo. Em escala, meça memória, filtros, throughput e latência sobre as mesmas perguntas.',
    undefined,sources.evaluation+'/5-7-1-latencia-e-custo-de-ponta-a-ponta'),
  page('5.5.3','Compare uma mudança por vez','uma mudança por vez',<>
    <Steps label="Teste controlado" titles={['Mesmas perguntas','Evidências de referência','Uma mudança','Compare os resultados']}
      icons={[MessageSquare,FileText,Filter,ChartBar]}/>
    <Compare cards={[
      ['Hipótese','Um pool de 50 candidatos recupera o limite vigente em mais perguntas que um pool de 20.',Search],
      ['O que medir','Presença da evidência no pool, cobertura no contexto, resposta sustentada, latência e custo.',ListChecks],
    ]}/>
  </>,'Use referências verificadas e mantenha corpus, perguntas, filtros e demais parâmetros constantes. Aumente só o pool e compare cobertura e custo. Um caso no trace ajuda a formular a hipótese. A avaliação verifica o efeito em um conjunto de perguntas.',
    undefined,sources.evaluation+'/5-7-4-da-execucao-a-avaliacao'),
];
