import { useState } from 'react';
import {
  BookOpen, BrainCircuit, Database, FileCheck2, Files, FileText, Filter, GitBranch, GitMerge, Image, Layers,
  ListChecks, MessageSquare, Network, Search, ShieldCheck, Table2, Workflow,
} from 'lucide-react';
import { Columns, Diagram, Edge, Items, Node, Note, Panel, Quote } from './Primitives';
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
  ['6.2','Transformações da consulta','Reescrita, múltiplas consultas, HyDE e buscas em etapas.',Search,sources.queries],
  ['6.3','Expansão e compressão','Preserve regras, exceções e estrutura no contexto.',Layers,sources.context],
  ['6.4','Roteamento e fontes','Combinar documentos, registros, grafos e informação multimodal.',Network,sources.routing],
  ['6.5','Agentes e recuperação adaptativa','Decidir a próxima ação e verificar a evidência.',BrainCircuit,sources.agent],
] as const;
const {opening,page}=modulePages(6,lessons,{});

const incident='Qual é o status do incidente INC-9218 e qual runbook devo utilizar?';
const runbook='RUNBOOK-PAYMENTS-04';

function Decomposition() {
  const branches=[['Limite no Brasil','Buscar BR'],['Limite em Portugal','Buscar PT']] as const;
  return <Diagram height={305} label="A pergunta é decomposta em duas buscas independentes, uma para o Brasil e outra para Portugal. As evidências reunidas permitem comparar os limites.">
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
  return <Diagram height={408} label="O roteador escolhe a fonte e a operação para políticas, métricas, tickets ou relações.">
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
  return <Diagram height={212} label="Produto A usa Payments API, que pertence à Finance Platform, liderada por Ana.">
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
          [step===2?'Resposta':'Observação',action.output,step===2?FileCheck2:Search],
        ]}/>
      </div>
    </div>
    <div className="e-paper">
      <Sheet headers={['Etapa','Ação ou entrada','Observação']} rows={actions.map(({label,input,output})=>[label,input,output])}/>
    </div>
    <Note>Caso fictício. O serviço retornado pelo ticket vira o argumento da busca pelo runbook.</Note>
  </>;
}

export const module06 = [
  {...opening,source:'http://localhost:5173/gravacao/capitulo-7'},
  {
    ...page('6.1','Quando evoluir o RAG','evoluir o RAG',<>
      <Steps label="Da falha à mudança avaliada" titles={['Trace do baseline','Localizar a perda','Mudar uma etapa','Comparar qualidade e custo']}
        icons={[ListChecks,Search,Workflow,Filter]}/>
      <Compare cards={[
        ['A busca perdeu uma restrição','Revise a consulta executada e a evidência que ficou de fora.',Filter],
        ['O contexto perdeu a exceção','Ajuste a seleção ou a expansão e repita a mesma pergunta.',Layers],
      ]}/>
    </>,'Escolha o componente pela falha observada. No baseline, confirme primeiro consulta, filtro, candidatos e contexto. Compare com as mesmas perguntas. O Módulo 7 detalha como medir essa evolução.'),
    opensSection:true,
  },
  page('6.2.1','Reescrita e multi-query','multi-query',<>
    <Columns>
      <Panel icon={MessageSquare} title="Reescrever uma pergunta">
        <p><strong>Na conversa</strong> · “E em Portugal?”</p>
        <p><strong>Na busca</strong> · “Qual é o limite de reembolso para monitor em Portugal?”</p>
      </Panel>
      <Panel icon={Search} title="Buscar com várias formulações" tone="teal"><Items items={[
        {icon:MessageSquare,text:'“limite para compra de monitor em Portugal”'},
        {icon:FileText,text:'“teto de reembolso de tela externa em Portugal”'},
        {icon:GitMerge,text:'Busque cada formulação e funda as listas por identidade.'},
      ]}/></Panel>
    </Columns>
    <Note>Preserve país, público e outras condições da pergunta em cada variante.</Note>
  </>,'Reescrita torna explícita a referência que veio do histórico. Multi-query varia o vocabulário para a mesma necessidade. No projeto, a consulta original e até três alternativas distintas podem entrar na fusão. As chamadas extras podem aumentar latência e ruído.'),
  page('6.2.2','HyDE · da hipótese às fontes','hipótese às fontes',<>
    <Steps titles={['Pergunta','Documento hipotético','Embedding','Busca vetorial','Fontes recuperadas']}
      icons={[MessageSquare,BrainCircuit,Layers,Search,Files]}/>
    <Compare cards={[
      ['Texto hipotético','Uma política de equipamentos pode especificar teto, período e funcionários elegíveis.',FileText],
      ['Fonte para a resposta','Localize a política aplicável e verifique seus valores antes de responder.',FileCheck2],
    ]}/>
  </>,'HyDE gera uma descrição com o formato esperado de uma resposta, usa sua representação para recuperar fontes e responde com evidência verificada. O texto que ilustra a hipótese não contém uma política observada.'),
  page('6.2.3','Buscas independentes e em etapas','independentes e em etapas',<>
    <Decomposition/>
    <Note>Para consultar o runbook de um incidente, primeiro descubra o serviço no ticket. O resultado define a próxima busca.</Note>
  </>,'Comparar países permite buscar separadamente os fatos necessários. Em uma busca em etapas, o resultado anterior fornece um identificador ou uma restrição para a próxima busca. Registre a cadeia e confirme cada passagem.',
    undefined,sources.multiHop),
  page('6.3.1','Comprima e amplie o contexto','amplie o contexto',<>
    <Quote>Exemplo fictício · limite geral de R$ 1.200. Para temporários, o limite é de R$ 600.</Quote>
    <Columns>
      <Panel icon={Filter} title="Comprimir" tone="teal">
        <p>Extraia as frases relevantes e mantenha a regra com a exceção.</p>
      </Panel>
      <Panel icon={Layers} title="Expandir"><Items items={[
        {icon:BookOpen,text:'Pai: devolva a seção de origem do chunk recuperado.'},
        {icon:Files,text:'Vizinhos: inclua trechos anteriores ou posteriores que completem a regra.'},
      ]}/></Panel>
    </Columns>
    <Note>Compare o texto enviado à geração com a fonte e confira se o contexto cabe no orçamento.</Note>
  </>,'A compressão do projeto é extrativa. Preserve valores, negações e condições. Na expansão, pai se refere ao bloco estrutural de origem. A expansão de vizinhos no projeto usa o mesmo documento e página.'),
  page('6.3.2','Navegue pela hierarquia do documento','hierarquia do documento',<>
    <Steps label="Exemplo · encontrar a regra de hospedagem" titles={['Política de viagens','Hospedagem','Limites por diária','Passagem original']}
      icons={[BookOpen,Layers,Search,FileCheck2]}/>
    <Note>Ao restringir a busca a um ramo, verifique se outras seções podem conter exceções.</Note>
  </>,'A hierarquia pode funcionar como mapa para localizar a passagem. Uma classificação inicial errada pode excluir a evidência. Expandir para o pai depois de localizar um chunk é uma decisão diferente.',
    undefined,sources.hierarchy),
  page('6.4.1','Escolha e combine fontes','combine fontes',<>
    <SourceRouter/>
    <Note>O roteamento escolhe por onde buscar. A federação reúne resultados de várias fontes, preservando suas origens.</Note>
  </>,'Procure regras em documentos, agregue valores em SQL e localize um chamado pelo ID em uma API ou lookup. No projeto, roteamento por domínio é um preset. SQL e API aparecem em demonstrações distintas. Permissões e falhas de cada fonte continuam relevantes.'),
  page('6.4.2','Siga relações em Graph RAG','relações em Graph RAG',<>
    <Quote>Quem lidera a área responsável pela API usada pelo Produto A?</Quote>
    <RelationChain/>
    <Note>Exemplo fictício. Recupere as passagens que sustentam cada ligação antes de responder.</Note>
  </>,'Mostre entidades, direção das arestas e o caminho encontrado. Um grafo pode ajudar quando a pergunta depende de ligações explícitas. Registros e documentos de origem sustentam a resposta.',
    undefined,sources.graph),
  page('6.4.3','Evidências em imagens e tabelas','imagens e tabelas',<>
    <Compare cards={[
      ['Imagem ou diagrama',<><p>“Conecte o cabo conforme a Figura 7.”</p><p>Uma descrição ligada à figura ajuda a localizar o elemento original.</p></>,Image],
      ['Tabela',<Sheet headers={['Plano','Brasil','Portugal']} rows={ [['Basic','500','400'],['Pro','1.200','900']]}/>,Table2],
    ]}/>
    <Note>Preserve arquivo, página e elemento. Na tabela, mantenha ligados plano, país e valor.</Note>
  </>,'Buscar por descrições é uma opção. Outra usa representações multimodais compatíveis. O demo da plataforma usa descrição manual ligada ao PDF. Uma tabela textual também pode ser recuperada por parsing que preserve sua estrutura.',
    undefined,sources.multimodal),
  page('6.5.1','O agente escolhe a próxima ação','próxima ação',<IncidentLab/>,
    'Percorra seleção de ferramenta, argumento, observação e resposta. O ticket revela o serviço para a busca do runbook. Um fluxo programado também pode resolver este caso. Valide ferramentas permitidas, argumentos, orçamento e condição de parada na aplicação.',
    undefined,sources.agent),
  page('6.5.2','Adapte, verifique e corrija a busca','corrija a busca',<>
    <Columns columns={3}>
      <Panel icon={GitBranch} title="Adaptive RAG"><p>Classifique a pergunta e escolha o esforço adequado: resposta direta, busca simples ou busca em etapas.</p></Panel>
      <Panel icon={BrainCircuit} title="Self-RAG"><p>O método publicado usa treinamento e tokens de reflexão para orientar recuperação e geração.</p></Panel>
      <Panel icon={Workflow} title="Corrective RAG" tone="teal"><p>Avalie a qualidade da recuperação e acione uma correção quando a evidência for insuficiente.</p></Panel>
    </Columns>
    <Note>Defina quando tentar outra busca e quando parar. Compare a nova arquitetura com o baseline nas mesmas perguntas.</Note>
  </>,'Diferencie as três ideias. O preset de correção da plataforma usa um juiz e rodadas limitadas; é uma analogia didática. Controle ferramentas, tempo, custo e passos. Se faltar evidência ao parar, comunique a insuficiência. Feche retomando o caso de incidente e runbook, a origem de cada afirmação e o que será avaliado no próximo módulo.',
    undefined,sources.adaptive),
];
