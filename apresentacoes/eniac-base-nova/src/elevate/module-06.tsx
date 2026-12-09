import { useState, type ReactNode } from 'react';
import {
  ArrowRight, BookOpen, BrainCircuit, Database, FileCheck2, Files, FileText, Filter, GitBranch, GitMerge, Image, Layers,
  ListChecks, MessageSquare, Network, Search, ShieldCheck, Table2, Workflow,
} from 'lucide-react';
import { Columns, Diagram, Edge, Node, Note, Panel, Quote } from './Primitives';
import { Code, Compare, Sheet, Steps } from './Teaching';
import { modulePages } from './Series';

const recording = '/gravacao/capitulo-7#';
const sources = {
  baseline: recording+'7-1-escolher-a-menor-evolucao-necessaria',
  queries: recording+'7-2-transformacoes-da-consulta',
  multiHop: recording+'7-3-decomposicao-e-dependencias-entre-buscas',
  context: recording+'7-4-expandir-e-comprimir-o-contexto',
  routing: recording+'7-5-roteamento-e-multiplas-fontes',
  hierarchy: recording+'7-6-recuperacao-hierarquica',
  graph: recording+'7-7-graph-rag-e-relacoes-explicitas',
  agent: recording+'7-8-agentic-rag',
  adaptive: recording+'7-9-adaptive-self-rag-e-corrective-rag',
  multimodal: recording+'7-10-rag-multimodal',
  closing: recording+'7-11-composicao-e-encerramento-do-projeto',
};
const lessons = [
  ['6.1','Quando evoluir o RAG','Da falha observada à mudança que vale testar.',Workflow,sources.baseline],
  ['6.2','Transformações da consulta','Reescrita, múltiplas consultas, HyDE e buscas em etapas.',Search,sources.queries,'Reescrita, expansão, múltiplas formulações, HyDE e buscas em etapas.'],
  ['6.3','Expansão e compressão','Preserve regras, exceções e estrutura no contexto.',Layers,sources.context,'Recupere unidades específicas e preserve regras, exceções e relações no contexto final.'],
  ['6.4','Roteamento e fontes','Combinar documentos, registros, grafos e informação multimodal.',Network,sources.routing,'Combinar documentos, registros, relações e evidências multimodais.'],
  ['6.5','Agentes e recuperação adaptativa','Decidir a próxima ação e verificar a evidência.',BrainCircuit,sources.agent,'Decidir a próxima ação, adequar o esforço de recuperação e verificar as evidências.'],
] as const;
const {opening,page}=modulePages(6,lessons,{});

const incident='Qual é o status do incidente INC-9218 e qual runbook devo utilizar?';
const runbook='RUNBOOK-PAYMENTS-04';

function Decomposition() {
  const branches=[['Limite no Brasil','Buscar BR'],['Limite em Portugal','Buscar PT']] as const;
  return <Diagram height={269} label="A pergunta é decomposta em duas buscas independentes, uma para o Brasil e outra para Portugal. As evidências reunidas permitem comparar os limites.">
    <Node x={14} y={105} w={296} h={90} icon={GitBranch} lines={['Decompor','a pergunta']} tone="dark"/>
    <path d="M310 150 H349 V75 M349 150 V225" fill="none" stroke="#475569" strokeWidth="3"/>
    <path d="M1029 75 V225" fill="none" stroke="#475569" strokeWidth="3"/>
    {branches.map(([name,action],index)=>{
      const y=75+index*150;
      return <g key={name}>
        <Edge d={`M349 ${y} H390`}/>
        <Node x={403} y={y-39} w={305} h={78} icon={MessageSquare} lines={[name]}/>
        <Edge d={`M708 ${y} H752`}/>
        <Node x={765} y={y-39} w={208} h={78} icon={Search} lines={[action]}/>
        <Edge d={`M973 ${y} H1029`} arrow={false}/>
      </g>;
    })}
    <Edge d="M1029 150 H1081"/>
    <Node x={1094} y={105} w={375} h={90} icon={GitMerge} lines={['Reunir evidências','e comparar os limites']} tone="teal"/>
  </Diagram>;
}

function SourceRouter() {
  const outputs=[
    ['Política','Busca documental',FileText],
    ['Métrica','Consulta SQL',Database],
    ['Ticket','API de chamados',Search],
    ['Relação','Grafo de conhecimento',Network],
  ] as const;
  return <Diagram height={397} label="O roteador escolhe a fonte e a operação para políticas, métricas, tickets ou relações.">
    <Node x={17} y={161} w={210} h={78} icon={MessageSquare} lines={['Consulta']}/>
    <Edge d="M227 200 H269"/>
    <Node x={282} y={161} w={320} h={78} icon={GitBranch} lines={['Roteador']} tone="dark"/>
    <path d="M602 200 H680 M680 50 V350" stroke="#475569" strokeWidth="3" fill="none"/>
    {outputs.map(([label,title,Icon],index)=>{
      const y=50+index*100;
      return <g key={label}>
        <Edge d={`M680 ${y} H1002`}/>
        <text x={708} y={y-10} className="e-svg-small">{label}</text>
        <Node x={1015} y={y-38} w={455} h={76} icon={Icon} lines={[title]} tone={index===3?'teal':'neutral'}/>
      </g>;
    })}
  </Diagram>;
}

function RelationChain() {
  return <Diagram height={177} label="Produto A usa Payments API, que pertence à Finance Platform, liderada por Ana.">
    <Node x={9} y={65} w={242} h={94} icon={Files} lines={['Produto A']}/>
    <Edge d="M251 112 H351"/>
    <text x={302} y={98} className="e-svg-small" textAnchor="middle">usa</text>
    <Node x={364} y={65} w={280} h={94} icon={Workflow} lines={['Payments API']}/>
    <Edge d="M644 112 H774"/>
    <text x={709} y={98} className="e-svg-small" textAnchor="middle">pertence a</text>
    <Node x={787} y={65} w={302} h={94} icon={Network} lines={['Finance Platform']}/>
    <Edge d="M1089 112 H1234"/>
    <text x={1158} y={98} className="e-svg-small" textAnchor="middle">liderada por</text>
    <Node x={1247} y={65} w={227} h={94} icon={BookOpen} lines={['Ana']} tone="teal"/>
  </Diagram>;
}

const actions=[
  {label:'Consultar ticket', input:'get_ticket("INC-9218")', output:'Serviço: Payments API. Status: aberto.'},
  {label:'Buscar runbook', input:'search_documents("Payments API incident runbook")', output:'Documento encontrado: '+runbook+'.'},
  {label:'Responder com fontes', input:'Evidências: INC-9218 e '+runbook, output:'INC-9218 está aberto e afeta a Payments API. O runbook aplicável é '+runbook+'.'},
] as const;

function IncidentLab() {
  const [step,setStep]=useState(0);
  const action=actions[step];
  return <>
    <Quote>{incident}</Quote>
    <div className="e-live">
      <div className="e-segment" role="group" aria-label="Etapas do incidente fictício">
        {actions.map(({label},index)=><button type="button" key={label} aria-pressed={step===index} onClick={()=>setStep(index)}>{label}</button>)}
      </div>
      <div className="e-incident-state" aria-live="polite">
        <Compare cards={[
          [action.label,<Code>{action.input}</Code>,Workflow],
          [step===2?'Resposta':'Observação',step===0?<>Serviço: <em>Payments API</em>. Status: aberto.</>:action.output,step===2?FileCheck2:Search],
        ]}/>
        {step===1 && <p className="e-m6-small">Argumento extraído da primeira etapa · <em>Payments API</em></p>}
      </div>
    </div>
    <div className="e-paper">
      <Sheet headers={['Etapa','Ação ou entrada','Observação']} rows={actions.map(({label,input,output},i)=>[label,
        i===1?<>search_documents(“<em>Payments API</em> incident runbook”)</>:input,
        i===0?<>Serviço: <em>Payments API</em>. Status: aberto.</>:output,
      ])}/>
    </div>
    <Facts items={[
      ['Após o ticket','Status e serviço encontrados. Runbook pendente.'],
      ['Após buscar o runbook','Status, serviço e runbook disponíveis. Pode responder.'],
    ]}/>
    <Note>Caso fictício. Valide o resultado intermediário. Se faltar o runbook, procure fonte autorizada ou informe o que ficou sem resposta.</Note>
  </>;
}


function Facts({items}:{items:readonly (readonly [string,ReactNode])[]}) {
  return <dl className="e-m6-facts">{items.map(([label,text])=><div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>;
}

const monitorQuestion='Qual é o limite de reembolso para monitor em Portugal?';
const staffRule='O limite geral é de R$ 1.200. Para funcionários temporários, o limite é de R$ 600.';
const variants = [
  {text:'limite para compra de monitor em Portugal', docs:['D4','D7','D2']},
  {text:'teto de reembolso de tela externa em Portugal', docs:['D7','D9','D4']},
];
const rrfConstant = 60;
const rrfRows = [...new Set(variants.flatMap(({docs})=>docs))].map(id=>{
  const positions = variants.map(({docs})=>docs.indexOf(id)+1);
  const score = positions.reduce((sum,pos)=>sum+(pos?1/(rrfConstant+pos):0),0);
  return {id,positions,score};
}).sort((a,b)=>b.score-a.score);
const decimal = (n:number,digits=6) => n.toFixed(digits).replace('.',',');

function RaptorTree() {
  const chunks = [150,382,614,874,1106,1338];
  return <Diagram height={148} label="Seis chunks levam a dois resumos de grupo, que são agrupados e resumidos em um nível superior.">
    <g fill="none" stroke="#64748B" strokeWidth="2">
      <path d="M150 115 V99 H614 V115 M382 115 V82 M874 115 V99 H1338 V115 M1106 115 V82"/>
      <path d="M382 48 V40 H1106 V48 M744 40 V31"/>
    </g>
    <g textAnchor="middle" fontSize="21" fontWeight="680" fill="#0F172A">
      <rect x="606" y="1" width="276" height="32" rx="7" fill="#E7F1F1"/><text x="744" y="24">Resumo geral</text>
      {[382,1106].map((x,i)=><g key={x}><rect x={x-130} y="48" width="260" height="34" rx="7" fill="#E7F1F1"/><text x={x} y="72">Resumo do grupo {i+1}</text></g>)}
      {chunks.map((x,i)=><g key={x}><rect x={x-78} y="115" width="156" height="32" rx="7" fill="#F8FAFC" stroke="#CBD5E1"/><text x={x} y="138">Chunk {i+1}</text></g>)}
    </g>
  </Diagram>;
}

function AgentCycle() {
  return <Diagram height={254} label="O agente seleciona uma ferramenta, observa o resultado e atualiza o estado. Com evidências suficientes, responde. Se faltar evidência e ainda for possível avançar, volta a decidir. Ao atingir um limite, responde parcialmente ou se abstém.">
    <Node x={11} y={17} w={248} h={80} icon={MessageSquare} lines={['Pergunta','e objetivo']}/>
    <Edge d="M259 57 H291"/>
    <Node x={304} y={17} w={300} h={80} icon={BrainCircuit} lines={['Agente escolhe','a próxima ação']} tone="dark"/>
    <Edge d="M604 57 H636"/>
    <Node x={649} y={17} w={340} h={80} icon={Workflow} lines={['Executar ferramenta','permitida']}/>
    <Edge d="M989 57 H1021"/>
    <Node x={1034} y={17} w={433} h={80} icon={ListChecks} lines={['Observar resultado','e atualizar o estado']}/>
    <Edge d="M1250 97 V117"/>
    <Node x={1034} y={130} w={433} h={74} icon={Filter} lines={['Evidências suficientes?']} tone="teal"/>
    <Edge d="M1034 167 H986"/>
    <Node x={650} y={130} w={323} h={74} icon={FileCheck2} lines={['Sim · Gerar resposta']} tone="teal"/>
    <Edge d="M1130 204 V222 H455 V110" dashed/>
    <Edge d="M455 222 H243 V197" dashed/>
    <rect x="11" y="130" width="464" height="54" rx="9" fill="#FFF7ED" stroke="#E8B987"/>
    <text x="243" y="153" className="e-svg-small" textAnchor="middle">Limite ou falta de progresso</text>
    <text x="243" y="175" className="e-svg-small" textAnchor="middle">Responder em parte ou se abster</text>
    <text x="792" y="246" className="e-svg-small" textAnchor="middle">Não · tentar outra ação dentro dos limites</text>
  </Diagram>;
}

function CableSketch() {
  return <svg className="e-m6-cable" viewBox="0 0 450 82" role="img" aria-label="Figura 7 fictícia. Um cabo liga a porta A ao conector B.">
    <rect x="4" y="11" width="116" height="59" rx="8" fill="#E7F1F1" stroke="#0F766E" strokeWidth="2"/>
    <rect x="330" y="11" width="116" height="59" rx="8" fill="#E7F1F1" stroke="#0F766E" strokeWidth="2"/>
    <path d="M120 40 H184 Q198 40 206 29 T234 29 Q246 40 264 40 H330" stroke="#0F766E" strokeWidth="5" fill="none"/>
    <g fontSize="20" fontWeight="700" textAnchor="middle" fill="#0F172A"><text x="62" y="47">Porta A</text><text x="388" y="47">Conector B</text></g>
  </svg>;
}

export const module06 = [
  {...opening,source:'http://localhost:5173/gravacao/capitulo-7'},
  {
    ...page('6.1','Quando evoluir o RAG','evoluir o RAG',<>
      <div className="e-m6-steps"><Steps label="Da falha à mudança avaliada" titles={['Trace do baseline','Localizar a perda','Mudar uma etapa','Comparar qualidade e custo']}
        icons={[ListChecks,Search,Workflow,Filter]}/></div>
      <Compare cards={[
        ['A busca perdeu uma restrição','Revise a consulta executada. Teste reescrita, decomposição ou correção da consulta.',Filter],
        ['O contexto perdeu a exceção','Teste ampliar ou refinar o contexto. Repita a mesma pergunta para verificar.',Layers],
      ]}/>
      <Sheet headers={['Problema observado','Dimensão da arquitetura']} rows={[
        ['A consulta não representa a intenção','6.2 · Transformações da consulta'],
        ['Evidências incompletas ou extensas','6.3 · Expansão e compressão'],
        ['Conhecimento distribuído ou não textual','6.4 · Roteamento e fontes'],
        ['A próxima ação depende dos resultados','6.5 · Agentes e recuperação adaptativa'],
      ]}/>
      <Note>Compare qualidade, custo e latência com o baseline usando as mesmas perguntas.</Note>
    </>,'Confirme consulta, filtros, candidatos e contexto antes de escolher uma técnica. Uma arquitetura simples basta quando atende aos requisitos. O Módulo 7 detalha como avaliar a mudança.',
      'RAG avançado adiciona mecanismos de consulta, recuperação, contexto ou controle para atender necessidades específicas.'),
    opensSection:true,
  },
  page('6.2.1','Reescrita e expansão da consulta','expansão da consulta',<>
    <Columns>
      <Panel icon={MessageSquare} title="Query Rewriting">
        <p>Reformula a consulta para explicitar o que precisa ser recuperado.</p>
        <p><strong>Histórico</strong> · “Qual é o limite de reembolso para monitor no Brasil?”</p>
        <p><strong>Na conversa</strong> · “E em Portugal?”<br/><strong>Na busca</strong> · “{monitorQuestion}”</p>
      </Panel>
      <Panel icon={Search} title="Query Expansion" tone="teal">
        <p>Acrescenta termos ou conceitos relacionados para ampliar a busca.</p>
        <p><strong>Consulta</strong> · Reembolso de monitor.</p>
        <p><strong>Expansão</strong> · Monitor, tela externa, equipamento de home office.</p>
      </Panel>
    </Columns>
    <p className="e-m6-band e-warn"><strong>Query Drift · Desvio da intenção</strong> · “E para funcionários <strong>temporários</strong>?” muda de sentido se a reescrita buscar o limite para funcionários <strong>efetivos</strong>.</p>
    <Note>Preserve país, público, códigos e valores. Aplique filtros estruturados e permissões independentemente da transformação textual.</Note>
  </>,'A reescrita completa a referência ao histórico, preservando o assunto e atualizando o país. Expansão usa termos relacionados, que podem ter escopos diferentes. Confira o efeito sobre o que foi recuperado.',
    'Query Transformation modifica, enriquece ou decompõe consultas para melhorar a recuperação.'),
  page('6.2.2','Multi-Query: múltiplas formulações e fusão','múltiplas formulações e fusão',<>
    <Quote>{monitorQuestion}</Quote>
    <div className="e-m6-multi">
      <div className="e-m6-stack">
        {variants.map(({text,docs},i)=><div className="e-m6-variant" key={text}>
          <strong>Variante Q{i+1}</strong><span>“{text}”</span><div>{docs.map((id,p)=><span key={id} data-shared={id==='D4'||id==='D7'}>{p+1}º · {id}</span>)}</div>
        </div>)}
        <p className="e-m6-band"><strong>União por identidade</strong> · D4, D7, D2 e D9. Remove repetições. A ordem vem da fusão.</p>
      </div>
      <ArrowRight size={30} aria-hidden/>
      <div className="e-m6-stack">
        <Sheet headers={['Ranking RRF','Q1','Q2','Score']} rows={rrfRows.map(({id,positions,score})=>[id,...positions.map(p=>p||'—'),decimal(score)])}/>
        <p className="e-m6-band"><strong>c = 60</strong> · D7: 1/62 + 1/61 ≈ {decimal(rrfRows[0].score)}.<br/>Fusão → Reranking → Seleção.</p>
      </div>
    </div>
    <Facts items={[
      ['Multi-Query','Varia a formulação da mesma necessidade de informação.'],
      ['Busca híbrida','Varia o mecanismo. Duas formulações × dois mecanismos = quatro buscas lógicas.'],
    ]}/>
    <Note>Rankings hipotéticos. Mais variantes podem ampliar a cobertura, mas aumentam o trabalho de busca, fusão e reranking.</Note>
  </>,'Faça uma busca por variante. Explique a remoção de repetições no pool e as contribuições por posição, retomando RRF no módulo 4. Preservar país e outras condições é necessário em todas as variantes.',
    'Multi-Query Retrieval executa várias formulações da mesma necessidade e combina os resultados.'),
  page('6.2.3','HyDE: da hipótese às fontes','hipótese às fontes',<>
    <div className="e-m6-steps"><Steps titles={['Pergunta','Documento hipotético','Embedding','Busca vetorial','Fontes recuperadas']}
      icons={[MessageSquare,BrainCircuit,Layers,Search,Files]}/></div>
    <Compare cards={[
      ['Texto hipotético · LLM generativo','“Uma política de equipamentos pode especificar teto, período e funcionários elegíveis.”',FileText],
      ['Fonte para a resposta','“O limite total de reembolso é de R$ 1.200 por período de 24 meses.” Política aplicável fictícia.',FileCheck2],
    ]}/>
    <Facts items={[
      ['Busca vetorial convencional',<><code>v = E(q)</code> · E codifica a consulta q.</>],
      ['HyDE',<><code>h = G(q)</code> · <code>v = E(h)</code>. G gera a hipótese h. E usa um modelo compatível com o índice.</>],
    ]}/>
    <Note>Compare com vetores de documentos reais. Se a hipótese disser R$ 2.000 e a fonte disser R$ 1.200, fundamente a resposta na fonte.</Note>
  </>,'Gao et al. (2023) propõem gerar um documento hipotético e usá-lo para orientar a busca densa. A hipótese pode introduzir desvio. O texto da hipótese é um artefato de busca e pode conter fatos incorretos.',
    'HyDE (Hypothetical Document Embeddings) gera um documento hipotético e usa seu embedding para recuperar fontes reais.'),
  page('6.2.4','Query Decomposition e Multi-Hop','Multi-Hop',<>
    <p className="e-m6-band"><strong>Buscas independentes</strong> · Compare os limites de reembolso do Brasil (R$ 1.200) e de Portugal (€ 900).</p>
    <div className="e-m6-decomp"><Decomposition/></div>
    <div className="e-m6-steps"><Steps label="Buscas dependentes · o serviço descoberto orienta a próxima busca"
      titles={['INC-9218','Consultar ticket','Payments API','Buscar runbook',runbook]} icons={[FileText,Search,Workflow,Search,BookOpen]}/></div>
    <Facts items={[
      ['Multi-Query','Várias formulações da mesma informação.'],['Decomposição','Várias informações complementares.'],
      ['Multi-Hop','Uma descoberta fornece argumento ou condição da próxima busca.'],
    ]}/>
    <Note>Paralelize buscas independentes quando possível. Valide os resultados intermediários das buscas dependentes.</Note>
  </>,'Os valores por país são fictícios. Compare valores e moedas sem inferir equivalência econômica. Um workflow pode executar as buscas dependentes sem um agente.',
    'Query Decomposition divide uma pergunta em partes complementares. Multi-Hop usa resultados de uma etapa para orientar buscas posteriores.',sources.multiHop),
  page('6.3.1','Expansão e compressão do contexto','compressão do contexto',<>
    <Quote>Qual é o limite para temporários? “{staffRule}”</Quote>
    <Columns>
      <Panel icon={Filter} title="Contextual Compression" tone="teal">
        <p>Reduz o contexto preservando as informações necessárias.</p>
        <p><strong>Extrativa</strong> · Seleciona as frases originais da regra e da exceção.</p>
        <p><strong>Abstrativa</strong> · “Teto padrão: R$ 1.200. Temporários: R$ 600.” Valide valores e condições.</p>
      </Panel>
      <Panel icon={Layers} title="Context Expansion">
        <p>Acrescenta contexto relacionado. Pode recuperar a seção pai ou trechos vizinhos.</p>
        <p>O teto geral de R$ 1.200 só fica interpretável para temporários quando a regra específica de R$ 600 acompanha o contexto.</p>
      </Panel>
    </Columns>
    <div className="e-m6-volume" aria-label="Volumes hipotéticos de 200, 2.000 e 500 tokens. Escala comum até 2.000 tokens.">
      {([['Chunk recuperado',200],['Seção pai expandida',2000],['Contexto comprimido',500]] as const).map(([title,value])=><div key={title}>
        <strong>{title}</strong><span aria-hidden><i style={{width:`${value/20}%`}}/></span><span>{value.toLocaleString('pt-BR')} tokens</span>
      </div>)}
    </div>
    <Note>Volumes hipotéticos. De 2.000 para 500 tokens, a redução é de 75%. Compare o contexto final com a fonte.</Note>
  </>,'A compressão abstrativa produz uma nova formulação e pode alterar sentido, números ou condições. A combinação ilustrada gera um contexto final 2,5 vezes maior que o chunk inicial e quatro vezes menor que a seção expandida.',
    'Unidade de recuperação é o que a busca localiza. Unidade de geração é o que o LLM recebe. Seus tamanhos podem ser diferentes.'),
  page('6.3.2','Parent-Child e Neighbor Expansion','Neighbor Expansion',<>
    <Columns>
      <Panel icon={Layers} title="Parent-Child Retrieval" tone="teal">
        <p>A busca encontra C2. A relação <code>parent_id</code> permite subir para a seção P1.</p>
        <div className="e-m6-parent"><strong>P1 · Limites e condições</strong><br/>R$ 1.200 em geral. R$ 600 para temporários.</div>
        <div className="e-m6-children"><span>C1 · Limite geral</span><strong>↑ C2 · Temporários</strong><span>C3 · Condições</span></div>
        <p><strong>Offline</strong> · Prepare unidades e relações. <strong>Online</strong> · Conte a seção pai uma vez se vários filhos apontarem para ela.</p>
      </Panel>
      <Panel icon={Files} title="Neighbor Expansion">
        <p>A busca encontra C5. A posição permite recuperar trechos adjacentes.</p>
        <div className="e-m6-neighbors"><span>C4 · Limite geral</span><strong>← C5 · R$ 600 →</strong><span>C6 · Procedimento</span></div>
        <p>C4 + C5 + C6 podem passar por seleção ou compressão. <strong>Sentence Window</strong> usa a mesma ideia com sentenças vizinhas.</p>
      </Panel>
    </Columns>
    <Facts items={[
      ['Relação hierárquica','Parent-Child amplia para a seção pai.'],
      ['Proximidade sequencial','Vizinhança expande sob demanda. Overlap repete conteúdo durante a ingestão.'],
    ]}/>
    <Note>Amplie só o necessário para interpretar a passagem. Preserve documento, versão, origem e permissões.</Note>
  </>,'Os identificadores são ilustrativos. Em Parent-Child, a busca costuma operar sobre unidades menores. Em expansão sequencial, use a posição ou os IDs de vizinhança dentro do escopo autorizado.',undefined,sources.context),
  page('6.3.3','Recuperação hierárquica e RAPTOR','RAPTOR',<>
    <div className="e-m6-steps"><Steps label="Top-Down · do geral ao específico" titles={['Política de viagens','Hospedagem','Limites por diária','Passagem original']}
      icons={[BookOpen,Layers,Search,FileCheck2]}/></div>
    <p className="e-m6-reverse"><strong>Bottom-Up</strong> · Contexto mais amplo ← Seção pai ← Passagem recuperada</p>
    <p className="e-m6-band"><strong>RAPTOR</strong> · Recursive Abstractive Processing for Tree-Organized Retrieval. Agrupa chunks relacionados e resume os grupos recursivamente.</p>
    <RaptorTree/>
    <Note>Hierarquias documentais usam títulos e seções. RAPTOR cria níveis de abstração que podem ser consultados. Confira exceções e vincule resumos às fontes.</Note>
  </>,'Relacione Bottom-Up com Parent-Child. No RAPTOR publicado por Sarthi et al. (2024), a construção agrupa e resume repetidamente de baixo para cima. A árvore de seis chunks ilustra a ideia, e não uma regra de tamanho ou ramificação.',
    'Hierarchical Retrieval usa níveis de organização para navegar entre representações gerais e passagens específicas.',sources.hierarchy),
  page('6.4.1','Query Routing e Federated Retrieval','Federated Retrieval',<>
    <div className="e-m6-router"><SourceRouter/></div>
    <Facts items={[
      ['Regras','Um ID como INC-9218 sugere a API de incidentes.'],
      ['Similaridade','Compare a consulta com as descrições das fontes.'],
      ['LLM','Escolhe fontes e argumentos pelas descrições e pela necessidade de informação.'],
    ]}/>
    <p className="e-m6-band"><strong>Federação</strong> · Status de INC-9218 pela API + runbook pela busca documental → evidências com origem, escopo e identidade → contexto.</p>
    <Note>Integre fatos complementares sem comparar diretamente escalas de scores. Aplique autorização em cada rota.</Note>
  </>,'Roteamento seleciona uma ou mais rotas. Federação pode recuperar e integrar fatos de sistemas distintos. No exemplo, o ticket dá o estado atual e o documento dá a orientação. Falhas, permissões e escopo de cada fonte continuam relevantes.',
    'Query Routing direciona a consulta para fontes ou mecanismos adequados. Federated Retrieval recupera e integra resultados de fontes diferentes.'),
  page('6.4.2','Dados estruturados: SQL e APIs','SQL e APIs',<>
    <div className="e-m6-structured">
      <Panel icon={Database} title="Text-to-SQL">
        <p>Traduz linguagem natural para SQL. “Quantas solicitações de reembolso foram aprovadas no Brasil em novembro de 2026?”</p>
        <div className="e-m6-sql">
          <Sheet headers={['ID','País','Status','Data']} rows={[
            ['101','BR','approved','04/11/2026'],['102','PT','approved','08/11/2026'],
            ['103','BR','rejected','—'],['104','BR','approved','18/11/2026'],
          ]}/>
          <Code>{`SELECT COUNT(*) AS total
FROM reimbursements
WHERE country = 'BR'
  AND status = 'approved'
  AND approval_date >= '2026-11-01'
  AND approval_date < '2026-12-01';`}</Code>
        </div>
        <p><strong>Pergunta + esquema → SQL → Validação → Banco → 2 solicitações</strong></p>
      </Panel>
      <Panel icon={Search} title="Consulta por API" tone="teal">
        <p>“Qual é o status do incidente INC-9218?”</p>
        <Code>{'get_ticket("INC-9218")'}</Code>
        <p><strong>id</strong> · INC-9218<br/><strong>service</strong> · Payments API<br/><strong>status</strong> · open</p>
        <p>Pergunta → Operação validada → API → Resultado estruturado.</p>
      </Panel>
    </div>
    <Facts items={[
      ['Documentos','Regras e orientações.'],['SQL','Filtros, agregações e relações.'],['API','Registros operacionais e estado atual.'],
    ]}/>
    <Note>Exemplos fictícios. Valide consultas e argumentos. Restrinja credenciais, operações e registros conforme a autorização.</Note>
  </>,'Os IDs 101 e 104 são os únicos aprovados no Brasil no intervalo. Recuperar os K resultados mais similares não garante contar todos os registros. Valide o esquema, a autorização e o SQL fora do modelo, e separe leitura de operações com efeitos.',
    'Contagens exatas e estados operacionais exigem filtros, agregação ou consulta direta aos registros.',sources.routing),
  page('6.4.3','Graph RAG: recuperação por relações','recuperação por relações',<>
    <Quote>Quem lidera a área responsável pela API usada pelo Produto A?</Quote>
    <div className="e-m6-relations"><RelationChain/></div>
    <Facts items={[
      ['S1 · usa','Produto A usa Payments API.'],['S2 · pertence a','Payments API pertence à Finance Platform.'],
      ['S3 · liderada por','Finance Platform é liderada por Ana.'],
    ]}/>
    <p className="e-m6-band"><strong>Resposta fictícia</strong> · Ana, conforme S1, S2 e S3. Cada aresta aponta para uma passagem de suporte.</p>
    <Note>Combine caminhos por relações com busca por similaridade quando útil. Confira se cada relação é válida, vigente e autorizada.</Note>
  </>,'Em G = (V, E), V é o conjunto de nós e E o de arestas. Identifique produto, serviço, área e pessoa no caminho de três ligações. S1, S2 e S3 são referências fictícias, não documentos do corpus.',
    'Um grafo de conhecimento representa entidades como nós e relações como arestas. Graph RAG usa essas relações para recuperar evidências.',sources.graph),
  page('6.4.4','Graph RAG: construção e recuperação','construção e recuperação',<>
    <div className="e-m6-steps"><Steps label="Offline · da fonte ao grafo" titles={['Documentos e registros','Extrair entidades e relações','Resolver identidades','Construir grafo e ligar fontes']}
      icons={[Files,Filter,GitMerge,Network]}/></div>
    <div className="e-m6-split">
      <p className="e-m6-band"><strong>Triplas extraídas</strong><br/>(Produto A, usa, Payments API)<br/>(Payments API, pertence a, Finance Platform)</p>
      <p className="e-m6-band"><strong>Entity Resolution</strong> identifica referências à mesma entidade. Confirme se Payments API, payments-api e PAY-001 são o mesmo serviço.</p>
    </div>
    <div className="e-m6-steps"><Steps label="Online · do caminho às evidências" titles={['Identificar entidade inicial','Explorar relações','Recuperar passagens de suporte','Compor contexto']}
      icons={[Search,Network,Files,Layers]}/></div>
    <Facts items={[
      ['Local · GraphRAG da Microsoft','Entidades específicas, relações próximas e evidências associadas.'],
      ['Global · GraphRAG da Microsoft','Resumos de comunidades para perguntas abrangentes. Exemplo: principais riscos nos incidentes.'],
    ]}/>
    <Note>Vincule relações a passagens verificáveis e mantenha identidades, relações e permissões atualizadas.</Note>
  </>,'Mostre que os nós representam entidades estáveis, e que a extração associa relações às passagens de origem. A busca local e global são modalidades da abordagem Microsoft GraphRAG, não requisitos de todas as arquiteturas de grafo.',
    undefined,sources.graph),
  page('6.4.5','Multimodal RAG: imagens e tabelas','imagens e tabelas',<>
    <Columns>
      <Panel icon={Image} title="Figura 7 · esquema fictício">
        <p>“Conecte o cabo conforme a Figura 7.”</p><CableSketch/>
        <p>Imagem → Descrição → Embedding → Busca → Imagem original.</p>
      </Panel>
      <Panel icon={Table2} title="Qual é o valor do plano Pro em Portugal?" tone="teal">
        <Sheet headers={['Plano','Brasil','Portugal']} rows={[
          ['Basic','500','400'],[<strong>Pro</strong>,'1.200',<strong className="e-m6-cell">900</strong>],
        ]}/>
        <p>A célula responde à pergunta se linha e coluna forem preservadas. Dados tabulares também admitem recuperação estruturada.</p>
      </Panel>
    </Columns>
    <Facts items={[
      ['Descrição','Indexa texto ligado ao elemento visual.'],['Embedding multimodal','Usa representações compatíveis de texto e imagem.'],
      ['Página visual','Indexa a página como elemento visual.'],['Extração estruturada','Preserva células e suas relações.'],
    ]}/>
    <Note>Preserve arquivo, página, elemento e posição quando relevante. Volte à modalidade original para conferir os detalhes da resposta.</Note>
  </>,'Ler só a referência à Figura 7 não revela a ligação do cabo. Uma descrição pode guiar a busca com perda de detalhes. Mantenha a tabela como no material original, que não especifica moeda.',
    'Multimodal RAG recupera e utiliza evidências de diferentes modalidades, como texto, imagens e diagramas.',sources.multimodal),
  page('6.5.1','Agentic RAG: arquitetura e ciclo de execução','arquitetura e ciclo de execução',<>
    <div className="e-m6-agent"><AgentCycle/></div>
    <Facts items={[
      ['Ferramentas','Busca, SQL, API e expansão de contexto.'],
      ['Tool Calling','O modelo solicita uma ferramenta usando nome e argumentos estruturados.'],
      ['Estado','Evidências, ações realizadas e necessidades pendentes.'],
      ['Parada','Suficiência, falta de progresso ou limite de execução.'],
    ]}/>
    <p className="e-m6-band"><strong>Workflow</strong> · A aplicação define operações e dependências. <strong>Agente</strong> · O modelo seleciona ações durante o ciclo de decisão, execução e observação.</p>
    <Note>Valide ferramentas, argumentos e permissões fora do modelo. Trate resultados como dados e separe leitura de alterações.</Note>
  </>,'ReAct intercala etapas de resolução com ações e observações. Um workflow pode ter ramificações e ferramentas, mesmo sem delegar a decisão ao modelo. Ao atingir um limite, use apenas o que foi sustentado.',
    'Em Agentic RAG, um agente usa o modelo para escolher ações de recuperação, observar resultados e ajustar a execução.',sources.agent),
  page('6.5.2','O agente escolhe a próxima ação','próxima ação',<IncidentLab/>,
    'Realce Payments API, observado na primeira etapa e usado como argumento na segunda. O mesmo caso pode ser implementado como workflow. O caráter agentic depende de quem escolhe a próxima operação. Quando o runbook não aparecer, verifique versão e aplicabilidade das alternativas autorizadas, sem exceder os limites.',
    undefined,sources.agent),
  page('6.5.3','Adaptive-RAG: escolha do esforço de recuperação','esforço de recuperação',<>
    <p className="e-m6-band"><strong>Pergunta → Classificador treinado de complexidade → Seleção da rota → Resposta</strong></p>
    <Columns columns={3}>
      <Panel icon={MessageSquare} title="Direta"><p>LLM sem busca externa.</p><p>“O que significa API?”</p><p><strong>30%</strong> · US$ 0,003 por consulta</p></Panel>
      <Panel icon={Search} title="Simples"><p>Busca → Contexto → LLM.</p><p>“Qual é o limite atual de reembolso?”</p><p><strong>50%</strong> · US$ 0,010 por consulta</p></Panel>
      <Panel icon={GitBranch} title="Iterativa" tone="teal"><p>Busca → Resultado → Nova busca → LLM.</p><p>“Qual runbook devo usar no INC-9218?”</p><p><strong>20%</strong> · US$ 0,040 por consulta</p></Panel>
    </Columns>
    <p className="e-m6-band"><strong>Custo médio hipotético</strong> · 0,30 × 0,003 + 0,50 × 0,010 + 0,20 × 0,040 = <strong>US$ 0,0139</strong>. Sempre iterativa: <strong>US$ 0,0400</strong>.</p>
    <Note>Perguntas curtas podem depender de fatos privados ou atuais. Dispense a busca só se os requisitos de fundamentação permitirem.</Note>
  </>,'Jeong et al. (2024) usam um classificador aprendido para decidir o nível de esforço. Custos e distribuição são fictícios. O cálculo exclui o classificador e o impacto de erros de roteamento.',
    'Adaptive-RAG usa as características da consulta para escolher a estratégia de recuperação.',sources.adaptive),
  page('6.5.4','Self-RAG: recuperação e reflexão aprendida','recuperação e reflexão aprendida',<>
    <p className="e-m6-band"><strong>Treinamento específico</strong> · Dados com julgamentos de reflexão → Modelo treinado para gerar conteúdo e tokens especiais.<br/><strong>Inferência</strong> · Pergunta → Decidir recuperar → Passagens, se necessário → Gerar e avaliar segmentos → Continuar.</p>
    <Facts items={[
      ['Retrieve','É preciso recuperar passagens?'],['IsRel','A passagem é relevante?'],['IsSup','A passagem sustenta a geração?'],['IsUse','A resposta é útil?'],
    ]}/>
    <Columns>
      <Panel icon={Search} title="IsRel · relevância">
        <p>“Qual é o limite de reembolso?”</p><p><strong>D51</strong> · Recomendações de ergonomia. Não responde ao limite.</p>
        <p><strong>D82</strong> · R$ 1.200 a cada 24 meses. Evidência relevante.</p>
      </Panel>
      <Panel icon={FileCheck2} title="IsSup · suporte" tone="teal">
        <p>“R$ 1.200 a cada 24 meses” · Sustentada por D82.</p><p>“R$ 1.200 por ano” · Contradiz a periodicidade.</p>
        <p>Julgamentos ilustrativos.</p>
      </Panel>
    </Columns>
    <Note>No Self-RAG publicado, a reflexão é aprendida com tokens especiais. Um workflow de autorrevisão pode fazer verificações externas via prompts.</Note>
  </>,'Asai et al. integram os sinais de reflexão à geração do modelo treinado. As quatro categorias são tokens, não nomes de ferramentas. Os exemplos de passagem e respostas ilustram julgamentos, sem alegar execução do modelo.',
    'Self-Reflective Retrieval-Augmented Generation integra recuperação sob demanda, geração e julgamentos aprendidos.',sources.adaptive),
  page('6.5.5','Corrective RAG: avaliação e correção','avaliação e correção',<>
    <p className="e-m6-band"><strong>Pergunta → Busca inicial → Retrieval Evaluator</strong> · O avaliador define uma ação conforme a qualidade das evidências.</p>
    <div className="e-m6-crag" aria-label="Limiar hipotético. Inadequada de zero a menos de 0,40; ambígua de 0,40 a menos de 0,80; adequada de 0,80 a 1. Score 0,55 está na faixa ambígua.">
      <div style={{flex:4}}><strong>Inadequada</strong><span>[0; 0,40) · Mudar fonte ou estratégia</span></div>
      <div style={{flex:4}}><strong>Ambígua</strong><span>[0,40; 0,80) · Manter e complementar</span></div>
      <div style={{flex:2}}><strong>Adequada</strong><span>[0,80; 1] · Refinar e usar</span></div>
      <span className="e-m6-score" style={{left:'55%'}}>0,55</span>
    </div>
    <Columns>
      <Panel icon={Search} title="Recuperação inicial"><p>Pergunta sobre o limite de reembolso para cadeira ergonômica. D17 e D18 falam de elegibilidade, D51 de ergonomia. Falta o limite monetário.</p></Panel>
      <Panel icon={FileCheck2} title="Recuperação complementar" tone="teal"><p>Buscar a política de limites. <strong>D8</strong> fornece R$ 1.200 por período de 24 meses. Reunir evidências → Gerar resposta fundamentada.</p></Panel>
    </Columns>
    <Note>Faixas e score hipotéticos. Pare com evidências suficientes ou ao atingir os limites de execução. Um score de recuperação pode não ser calibrado.</Note>
  </>,'O CRAG publicado usa um avaliador, refinamento e busca complementar na web. Uma aplicação corporativa inspirada nele pode recorrer a uma fonte interna autorizada. O score 0,55 ilustra uma política adaptada, não os limiares do artigo. Uma correção muda a consulta ou a estratégia de recuperação.',
    'Corrective RAG avalia as evidências recuperadas e seleciona uma ação para corrigir buscas inadequadas ou insuficientes.',sources.adaptive),
  page('6.5.6','Adapte, verifique e corrija a busca','corrija a busca',<>
    <Columns columns={3}>
      <Panel icon={GitBranch} title="Adaptive-RAG"><p><strong>Qual esforço usar?</strong></p><p>Um classificador treinado escolhe a rota de recuperação.</p><p><strong>Momento</strong> · Antes da recuperação.</p></Panel>
      <Panel icon={BrainCircuit} title="Self-RAG"><p><strong>Devo recuperar? Há suporte?</strong></p><p>Tokens especiais integram recuperação, geração e reflexão aprendida.</p><p><strong>Momento</strong> · Durante recuperação e geração.</p></Panel>
      <Panel icon={Workflow} title="Corrective RAG" tone="teal"><p><strong>As evidências são adequadas?</strong></p><p>O avaliador de recuperação aciona refinamento ou busca complementar.</p><p><strong>Momento</strong> · Após a busca inicial.</p></Panel>
    </Columns>
    <div className="e-m6-steps"><Steps label="Composição possível" titles={['Classificar e escolher','Recuperar evidências','Avaliar suficiência','Corrigir ou gerar']}
      icons={[Filter,Search,ListChecks,Workflow]}/></div>
    <p className="e-m6-reverse">← Se houver evidência insuficiente, a correção pode acionar nova recuperação. Um agente pode selecionar ações quando necessário.</p>
    <p className="e-m6-small"><strong>Parada</strong> · Evidência suficiente · ausência de progresso · máximo de iterações · orçamento · timeout.</p>
    <Note>Compare cada evolução com o baseline nas mesmas perguntas. O Módulo 07 mede qualidade, custo, latência e segurança.</Note>
  </>,'Os métodos podem inspirar componentes de uma arquitetura composta. O nome Self-RAG é reservado ao mecanismo com treino e tokens de reflexão. Ao esgotar o orçamento, explique a insuficiência. As decisões sobre acesso e execução pertencem à aplicação.',
    undefined,sources.adaptive),
];
