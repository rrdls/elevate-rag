import { useState } from 'react';
import { Activity, BookOpen, BrainCircuit, ChartBar, Database, FileCheck2, Files, FileText, Filter, GitBranch, GitMerge, Image, Layers, ListChecks, MessageSquare, Network, ScanText, Search, ShieldCheck, SlidersHorizontal, Workflow } from 'lucide-react';
import { Diagram, Edge, Node, Note, Panel, Quote } from './Primitives';
import { Code, Compare, Practice, Sheet, Steps } from './Teaching';
import { modulePages } from './Series';

const lessons = [
  ['7.1','Escolher a menor evolução necessária','Baseline e falha observável.',SlidersHorizontal],
  ['7.2','Transformações da consulta','Rewrite, multi-query e HyDE.',MessageSquare],
  ['7.3','Decomposição e dependências entre buscas','Independência, multi-hop e iteração.',GitBranch],
  ['7.4','Expandir e comprimir o contexto','Bloco pai, vizinhos e seleção.',Layers],
  ['7.5','Roteamento e múltiplas fontes','Routing, federação, SQL e API.',Workflow],
  ['7.6','Recuperação hierárquica','Da área à passagem.',BookOpen],
  ['7.7','Graph RAG e relações explícitas','Entidades, relações e evidências.',Network],
  ['7.8','Agentic RAG','Observação e decisão de ferramenta.',BrainCircuit],
  ['7.9','Adaptive, Self-RAG e Corrective RAG','Esforço, reflexão e correção.',Activity],
  ['7.10','RAG multimodal','Imagem, diagrama, tabela e texto.',Image],
  ['7.11','Composição e encerramento do projeto','Evolução medida e justificada.',FileCheck2],
] as const;
const headings = {
  '7.1.1': "Partir de uma falha, não de um nome de arquitetura",
  '7.1.2': "Evoluir o módulo responsável pela falha",
  '7.2.1': "Reescrever sem mudar a intenção",
  '7.2.2': "Multi-query: várias formulações da mesma necessidade",
  '7.2.3': "HyDE: hipótese para buscar fontes reais",
  '7.2.4': "Reescrita: condições que não podem desaparecer",
  '7.3.1': "Decompor necessidades independentes",
  '7.3.2': "Quando a próxima busca depende da descoberta anterior",
  '7.3.3': "Descobertas sucessivas e referências entre documentos",
  '7.4.1': "Comprimir sem apagar a exceção",
  '7.4.2': "Expandir: retornar o pai ou recuperar vizinhos",
  '7.5.1': "Escolher a operação compatível com a fonte",
  '7.5.2': "Routing: decidir onde buscar",
  '7.5.3': "Federação: reunir evidências de fontes diferentes",
  '7.5.4': "Fontes estruturadas: SQL, API e lookup",
  '7.6.1': "Hierarquia como mapa, com risco de excluir a evidência",
  '7.6.2': "Exemplo complementar: do assunto à passagem",
  '7.7.1': "Relações explícitas: quando um grafo acrescenta valor",
  '7.7.2': "Domínios em que as relações fazem parte do pedido",
  '7.8.1': "Agente: decidir a próxima ferramenta com base na observação",
  '7.8.2': "Controles: limites, ferramentas e rastreio",
  '7.9.1': "Adaptação: escolher o esforço conforme a pergunta",
  '7.9.2': "Self-RAG: reconhecer o método e o limite da analogia",
  '7.9.3': "Correção limitada quando falta evidência",
  '7.9.4': "Correção: preservar a necessidade de equipamento usado",
  '7.10.1': "Quando o texto sozinho não contém a evidência",
  '7.10.2': "Tabelas e estratégias de representação",
  '7.11.1': "Fechar o ciclo com uma hipótese avaliada",
  '7.11.2': "Encerrar demonstrando a evolução do projeto",
  '7.11.3': "Composição entre fontes: o mesmo caso de incidente e runbook",
};
const {opening,page}=modulePages(7,lessons,headings);
const incident='Qual é o status do incidente INC-9218 e qual runbook devo utilizar?';

const runbook='RUNBOOK-PAYMENTS-04';
const preserved='Funcionários temporários possuem limite de R$ 600.';
type Branch = readonly [label:string, detail:string];
function Parallel({mode}: {mode:'multi'|'decompose'}) {
  const multiple=mode==='multi';
  const branches:Branch[]=multiple
    ? [['Query 1','Busca 1'],['Query 2','Busca 2'],['Query 3','Busca 3']]
    : [['Regra do Brasil','Buscar BR'],['Regra de Portugal','Buscar PT']];
  return <Diagram height={365} label={multiple?'Uma necessidade gera alternativas; a busca de cada alternativa alimenta a fusão.':'A decomposição separa as regras de Brasil e Portugal; as buscas alimentam uma síntese.'}>
    <Node x={14} y={124} w={296} h={90} icon={GitBranch} lines={multiple?['Gerar várias','formulações']:['Decompor','a pergunta']} tone="dark"/>
    <path d={multiple?'M310 169 H349 V49 M349 169 V289':'M310 169 H349 V109 M349 169 V229'} fill="none" stroke="#475569" strokeWidth="3" strokeLinejoin="round"/>
    <path d={multiple?'M1009 49 V289':'M1009 109 V229'} fill="none" stroke="#475569" strokeWidth="3"/>
    {branches.map(([name,result],i)=>{
      const y=(multiple?49:109)+i*120;
      return <g key={name}>
        <Edge d={`M349 ${y} H390`}/>
        <Node x={403} y={y-38} w={269} h={76} icon={MessageSquare} lines={multiple?[name]:name.split(/ (?=Brasil|Portugal)/)}/>
        <Edge d={`M672 ${y} H717`}/>
        <Node x={730} y={y-38} w={223} h={76} icon={Search} lines={[result]}/>
        <Edge d={`M953 ${y} H1009`} arrow={false}/>
      </g>;
    })}
    <Edge d="M1009 169 H1060"/>
    <Node x={1073} y={124} w={395} h={90} icon={GitMerge} lines={multiple?['Fundir resultados','e deduplicar']:['Reunir evidências','e sintetizar']} tone="teal"/>
  </Diagram>;
}
function OutputRouter({adaptive=false}: {adaptive?:boolean}) {
  const outputs=adaptive
    ? [['Texto fornecido','LLM direto',BrainCircuit],['Política interna','RAG documental',FileText],['Comparar países','Decomposição',GitBranch],['Descobrir dependência','Busca iterativa',Workflow]] as const
    : [['Políticas','Busca documental',FileText],['Métricas','SQL',Database],['Ticket','API de chamados',Search],['Entidades','Grafo de conhecimento',Network]] as const;
  return <Diagram height={450} label={adaptive?'Uma consulta é classificada e pode seguir por quatro níveis de esforço.':'O roteador escolhe fontes para políticas, métricas, tickets ou entidades.'}>
    <Node x={7} y={179} w={210} h={80} icon={MessageSquare} lines={['Query']}/>
    <Edge d="M217 219 H269"/>
    <Node x={282} y={179} w={333} h={80} icon={GitBranch} lines={[adaptive?'Classificar':'Router']} tone="dark"/>
    <path d="M615 219 H681 M681 53 V377" stroke="#475569" strokeWidth="3" fill="none"/>
    {outputs.map(([label,name,Icon],i)=>{
      const y=53+i*108;
      return <g key={name}>
        <Edge d={`M681 ${y} H1002`}/>
        <text x={702} y={y-11} className="e-svg-small">{label}</text>
        <Node x={1015} y={y-39} w={455} h={78} icon={Icon} lines={[name]} tone={i===3?'teal':'neutral'}/>
      </g>;
    })}
  </Diagram>;
}
function RelationChain() {
  return <Diagram height={245} label="Produto A usa Payments API, que pertence à Finance Platform, liderada por Ana.">
    <Node x={9} y={76} w={242} h={94} icon={Files} lines={['Produto A']}/>
    <Edge d="M251 123 H351"/>
    <text x={302} y={109} className="e-svg-small" textAnchor="middle">usa</text>
    <Node x={364} y={76} w={280} h={94} icon={Workflow} lines={['Payments API']}/>
    <Edge d="M644 123 H774"/>
    <text x={709} y={109} className="e-svg-small" textAnchor="middle">pertence a</text>
    <Node x={787} y={76} w={302} h={94} icon={Network} lines={['Finance Platform']}/>
    <Edge d="M1089 123 H1234"/>
    <text x={1158} y={109} className="e-svg-small" textAnchor="middle">liderada por</text>
    <Node x={1247} y={76} w={227} h={94} icon={BookOpen} lines={['Ana']} tone="teal"/>
  </Diagram>;
}
const actions=[
  ['Consultar ticket','get_ticket("INC-9218")','service = Payments API\nstatus = OPEN'],
  ['Buscar documentação','search_documents("Payments API incident runbook")',runbook],
  ['Responder com as duas fontes','Evidências: INC-9218 e RUNBOOK-PAYMENTS-04','INC-9218 está aberto e afeta a Payments API. O runbook aplicável é RUNBOOK-PAYMENTS-04.'],
] as const;
function ActionState({step}: {step:number}) {
  const [title,action,result]=actions[step];
  return <Compare cards={[
    [title,<Code>{action}</Code>,Workflow],
    [step===2?'Resposta conceitual':'Observação',<Code>{result}</Code>,step===2?FileCheck2:Search],
  ]}/>;
}
function AgentLab() {
  const [step,setStep]=useState(0);
  return <>
    <Quote>{incident}</Quote>
    <div className="e-live"><div className="e-segment" aria-label="Etapas do caso">{actions.map(([title],i)=><button type="button" key={title} onClick={()=>setStep(i)} aria-pressed={step===i}>{title}</button>)}</div><div aria-live="polite"><ActionState step={step}/></div></div>
    <div className="e-paper"><Sheet headers={['Etapa','Ação','Observação']} rows={actions.map(([title,action,result])=>[title,action,result])}/></div>
    <Note>Caso fictício. O resultado do ticket fornece o argumento da próxima busca.</Note>
  </>;
}
function IncidentComposition() {
  return <Diagram height={377} label="A consulta é decomposta. Primeiro consulta a API e obtém Payments API. O serviço permite reescrever a consulta ao runbook e ambas as evidências se reúnem no contexto.">
    <Node x={19} y={18} w={300} h={85} icon={MessageSquare} lines={['Pergunta','INC-9218']}/>
    <Edge d="M319 61 H400"/>
    <Node x={413} y={18} w={312} h={85} icon={GitBranch} lines={['Decompor','e rotear']}/>
    <Edge d="M725 61 H800"/>
    <Node x={813} y={18} w={306} h={85} icon={Database} lines={['Consultar','Incident API']} tone="dark"/>
    <Edge d="M1119 61 H1173"/>
    <Node x={1186} y={18} w={282} h={85} icon={FileCheck2} lines={['OPEN','Payments API']} tone="teal"/>
    <Edge d="M1327 103 V146 H169 V198" dashed/>
    <text x={747} y={135} textAnchor="middle" className="e-svg-small">O serviço retornado vira argumento da busca documental</text>
    <Node x={19} y={211} w={300} h={85} icon={Search} lines={['Reescrever busca','pelo runbook']}/>
    <Edge d="M319 253 H365"/>
    <Node x={378} y={211} w={313} h={85} icon={Files} lines={['Busca híbrida','e candidatos']}/>
    <Edge d="M691 253 H737"/>
    <Node x={750} y={211} w={327} h={85} icon={ListChecks} lines={['Reranking','e compressão']}/>
    <Edge d="M1077 253 H1123"/>
    <Node x={1136} y={211} w={332} h={85} icon={Layers} lines={['Montar contexto','API + runbook']} tone="teal"/>
    <Edge d="M1400 103 V186 H1360 V198" dashed/>
  </Diagram>;
}

export const module07 = [
  opening,
  page('7.1','Comece pelo que a avaliação mostrou','a avaliação mostrou',<>
    <Steps titles={['Baseline','Medir por caso','Localizar falha','Testar mudança']} icons={[Database,ListChecks,Search,SlidersHorizontal]}/>
    <Note>Preserve o baseline quando ele recupera a política correta e responde adequadamente. Uma evolução precisa atacar uma limitação observada.</Note>
  </>,'Retome os experimentos do Módulo 6. Advanced RAG reúne padrões de intervenção.'),
  page('7.1.1','Associe cada falha à investigação','falha à investigação',<Sheet headers={['Limitação observada','Primeira investigação']} rows={[
    ['“E em Portugal?” depende da conversa','Tornar a query autocontida.'],['Comparação Brasil/Portugal','Decompor e reunir fatos diferentes.'],
    ['A próxima busca depende de uma descoberta','Planejar dependência e limite de passos.'],
    ['Política e uso mensal em fontes diferentes','Escolher documentos e fonte estruturada.'],
    ['Cadeira retorna ergonomia em vez de reembolso','Conferir cobertura e ordem dos candidatos.'],
  ]} note="Uma rodada, um fluxo fixo ou uma composição de fontes pode resolver o caso. Compare a menor mudança com o baseline."/>,'A necessidade define a técnica. Informação distribuída, por si só, não exige um agente.'),
  page('7.1.1','O baseline fornece a referência de comparação','referência de comparação',<>
    <Steps titles={['Query','Retrieval','Contexto','Prompt','LLM','Resposta']} icons={[MessageSquare,Search,Layers,FileText,BrainCircuit,FileCheck2]}/>
    <Note>Identifique a falha desse fluxo antes de modificar seus componentes.</Note>
  </>,'Mostre a arquitetura simples e compare sua qualidade e custo com a hipótese de evolução.'),
  page('7.1.2','Mude o módulo responsável pela falha','responsável pela falha',<Sheet headers={['Módulo','Decisão']} rows={[
    ['Query processing','O que buscar? Rewrite, alternativas ou subperguntas.'],
    ['Retrieval','Onde e como buscar? Lexical, Dense, híbrido ou fonte especializada.'],
    ['Ranking','Quais candidatos merecem prioridade?'],
    ['Context construction','O que selecionar, expandir ou comprimir?'],
    ['Generation','Como usar, citar ou declarar ausência de evidência?'],
  ]} note="Preserve configuração e trace. Meça benefício, custo e novas falhas introduzidas pela mudança."/>,'Ativar tudo junto dificulta atribuir o resultado a um componente.'),
  page('7.2','Torne a pergunta dependente autocontida','dependente autocontida',<Practice title="Pergunta que depende do histórico" task="Escolha RAG com reescrita da pergunta. Faça uma pergunta de home office e uma continuação dependente dela." see="Compare mensagem original, consulta autocontida e evidência recuperada." scope="A etapa usa LLM e pode consumir créditos. Confira país, valores e restrições na saída." target="chat"/>,'Mostre como o histórico fornece referência para interpretar “E em Portugal?”.'),
  page('7.2','Veja as variações da mesma necessidade','variações da mesma necessidade',<Practice title="RAG com múltiplas consultas" task="Consulte auxílio para comprar monitor. Abra consultas executadas e a fusão." see="Compare alternativas, buscas BM25 e a saída RRF." scope="Mais consultas podem aumentar custo e latência. A atividade usa variantes da mesma intenção." target="chat"/>,'Compare multi-query com decomposição na aula seguinte.'),
  page('7.2','Observe a hipótese usada pelo HyDE','hipótese usada pelo HyDE',<Practice title="Hipótese para recuperar fontes" task="Escolha HyDE e inspecione o texto hipotético, a busca dense e os trechos recuperados." see="Identifique quais documentos podem sustentar a resposta." scope="O fluxo usa modelos externos e pode consumir créditos. A hipótese serve somente como entrada da busca." target="chat"/>,'Separe a hipótese de busca e as fontes da geração.'),
  page('7.2.1','Reescreva a pergunta preservando o país','preservando o país',<>
    <Compare cards={[
      ['Na conversa','Após falar sobre reembolso de monitor: “E em Portugal?”',MessageSquare],
      ['Consulta autocontida','Qual é o limite de reembolso para monitor para funcionários em Portugal?',Search],
    ]}/>
    <Steps titles={['Query original','Reescrever','Query autocontida','Buscar']} icons={[MessageSquare,BrainCircuit,FileText,Search]}/>
    <Note>Confira a consulta efetiva. Reescrita pode aproximar vocabulário mantendo intenção e condições.</Note>
  </>,'Converse sobre o risco de retirar “usado” da pergunta sobre equipamento.'),
  page('7.2.2','Multi-query amplia as formulações disponíveis','amplia as formulações disponíveis',<>
    <Parallel mode="multi"/>
    <Quote>“recuperar acesso” · “redefinir credenciais” · “problema de login”</Quote>
    <Note>No projeto, BM25 executa a original e até três alternativas distintas em sequência. RRF consolida os candidatos.</Note>
  </>,'As três trilhas representam a combinação, sem indicar número fixo ou paralelismo. Mais resultados podem trazer ruído.'),
  page('7.2.3','HyDE busca documentos reais a partir de uma hipótese','a partir de uma hipótese',<>
    <Steps titles={['Query','LLM','Documento hipotético','Embedding','Busca vetorial','Documentos reais']} icons={[MessageSquare,BrainCircuit,FileText,Layers,Search,Files]}/>
    <Panel icon={FileText} title="Texto hipotético para busca"><p>Erros de certificado em VPN podem ocorrer quando o certificado do cliente está expirado ou quando a cadeia de confiança não é válida…</p></Panel>
    <Note>O índice retorna chunks reais. Cite e use como evidência somente as fontes recuperadas e verificadas.</Note>
  </>,'O texto gerado é uma hipótese didática sem validação factual.'),
  page('7.2.4','A reescrita precisa manter as condições','manter as condições',<>
    <Quote>Eu queria saber, se não for muito difícil, considerando que comecei há pouco tempo, qual é exatamente aquele limite para compra de cadeira?</Quote>
    <Compare cards={[
      ['Reformulação a revisar','“Limite de reembolso para compra de cadeira ergonômica”. O tempo de empresa desapareceu; “ergonômica” foi acrescentado.',Search,'warn'],
      ['Outro detalhe que muda o pedido','“Posso comprar equipamento usado?” precisa preservar “usado” até a evidência.',Filter],
    ]}/>
  </>,'Uma condição implícita pode importar. Evite presumir detalhes não presentes no histórico.'),
  page('7.3','Uma pergunta pode pedir evidências distintas','pedir evidências distintas',<Practice title="RAG com decomposição" task="Pergunte por limite e condições do benefício. Inspecione as subperguntas." see="Relacione cada consulta e evidência a uma parte da resposta." scope="O preset divide e busca com BM25. O agente e as dependências multi-hop são abordagens separadas." target="chat"/>,'A decomposição precisa preservar todos os fatos do pedido original.'),
  page('7.3.1','Decomponha necessidades independentes','necessidades independentes',<>
    <Parallel mode="decompose"/>
    <Note>Recupere a política de Brasil e Portugal. Inclua aprovação se fizer parte da pergunta. A síntese usa o que foi encontrado.</Note>
  </>,'Decomposição trata necessidades distintas. Multi-query oferece outras formulações da mesma necessidade.'),
  page('7.3.2','Uma descoberta fornece a próxima consulta','fornece a próxima consulta',<>
    <Steps titles={['INC-8492','Payments API','Finance Platform','Diretor responsável']} icons={[FileText,Workflow,Network,BookOpen]}/>
    <Note>Quando o argumento depende do resultado anterior, preserve a fonte de cada descoberta. Uma cadeia multi-hop pode usar plano fixo.</Note>
  </>,'O caso é diferente de resolver Brasil e Portugal de forma independente.'),
  page('7.3.2','Busque outra vez quando faltar suporte','quando faltar suporte',<Sheet headers={['Etapa da rodada','Decisão']} rows={[
    ['Consulta e busca','Recuperar evidências para a pergunta.'],
    ['Resposta intermediária e avaliação','Inspecionar se a evidência é suficiente no fluxo iterativo do projeto.'],
    ['Suficiente','Gerar ou finalizar a resposta com o que foi encontrado.'],
    ['Insuficiente','Construir outra consulta ou abster quando atingir o limite.'],
  ]} note="Limite passos e evite consultas repetidas. Seguir uma referência como SEC-42 é outra forma de navegar."/>,'Recuperar mais de uma evidência na mesma rodada não demonstra iteração.'),
  page('7.3.3','Três descobertas no caso INC-8429','no caso INC-8429',<>
    <Quote>Qual equipe precisa aprovar uma alteração no sistema responsável pelo incidente INC-8429?</Quote>
    <Sheet headers={['Consulta','Descoberta']} rows={[
      ['Buscar INC-8429','Sistema = Identity API.'],
      ['Buscar owner da Identity API','Equipe = IAM Platform.'],
      ['Consultar a política de mudanças do IAM Platform','Aprovação = Security Architecture.'],
    ]} note="Um documento pode dizer “Consulte Security Standard SEC-42”. Siga a referência e confira a passagem."/>
  </>,'Cada descoberta fornece o argumento seguinte. Preserve a fonte de cada ligação.'),
  page('7.4','Comprima sem reescrever a fonte','sem reescrever a fonte',<Practice title="Compressão de contexto" task="Escolha RAG com compressão de contexto. Compare candidatos com os trechos selecionados." see="Confira se a redução preservou condições e exceções." scope="O app seleciona trechos literais por sinais lexicais." target="chat"/>,'O compressor do projeto é extrativo. A transformação também tem custo.'),
  page('7.4','Veja qual bloco acompanha o chunk','bloco acompanha o chunk',<Practice title="Expansão para o bloco pai" task="Escolha expansão para o bloco pai e consulte uma regra com condições." see="Compare o chunk encontrado com o bloco expandido enviado." scope="O pai é o bloco estrutural de origem. Hierarquia de busca e documento inteiro são outros escopos possíveis." target="chat"/>,'Na expansão, a unidade localizada conduz ao seu bloco de origem.'),
  page('7.4','Recupere o que veio antes e depois','o que veio antes e depois',<Practice title="Chunks vizinhos" task="Escolha RAG com chunks vizinhos. Inspecione os trechos que entraram no resultado." see="Compare o conteúdo adjacente e a suficiência da evidência final." scope="O app expande para vizinhos no mesmo documento e página." target="chat"/>,'A continuidade pode depender do bloco adjacente, além do chunk que pontuou mais alto.'),
  page('7.4.1','A compressão precisa manter a exceção','manter a exceção',<>
    <Steps titles={['Query','Retrieval','Documento','Comprimir contexto','Trechos relevantes','LLM']} icons={[MessageSquare,Search,FileText,Filter,Files,BrainCircuit]}/>
    <Compare cards={[
      ['Regra geral','O limite é R$ 1.200.',FileText],
      ['Exceção',preserved,FileCheck2],
    ]}/>
    <Note>Confira os offsets e a evidência antes e depois. A redução de texto precisa preservar a condição de R$ 600.</Note>
  </>,'A compressão lexicamente extrativa pode reduzir ruído e custo de geração. Observe também seu custo de execução.'),
  page('7.4.2','Busque no filho e devolva o pai associado','pai associado',<>
    <Steps titles={['Query','Buscar nos filhos','Filho localizado','Retornar bloco pai']} icons={[MessageSquare,Search,FileText,Layers]}/>
    <Panel icon={Layers} title="Seção 4 · Política completa de reembolso" tone="teal"><div className="e-terms">{['Child 1 · Equipamentos elegíveis','Child 2 · Limite financeiro','Child 3 · Exceções','Child 4 · Processo de aprovação'].map(value=><span key={value}>{value}</span>)}</div></Panel>
    <Note>No projeto, o pai é um bloco de origem. O score herdado do filho continua sendo o score daquele filho.</Note>
  </>,'A unidade de recuperação pode ser menor que a unidade devolvida à geração.'),
  page('7.4.2','Amplie o fragmento aos chunks vizinhos','aos chunks vizinhos',<>
    <Steps titles={['Query','Localizar chunk 84','Expandir vizinhança','Chunks 83–85','Contexto']} icons={[MessageSquare,Search,Layers,Files,FileText]}/>
    <Compare cards={[
      ['Chunk 84','O limite máximo é R$ 1.200.',FileText],
      ['Chunk 85','Funcionários temporários possuem limite diferente.',FileCheck2],
    ]}/>
    <Note>Vizinhos respeitam documento e página. Mais texto disputa espaço dentro do Top-K e do orçamento em caracteres.</Note>
  </>,'Inspecione os candidatos e o conteúdo realmente enviado depois da expansão.'),
  page('7.5','Direcione a busca ao domínio adequado','ao domínio adequado',<Practice title="Roteamento por regras" task="Compare perguntas de RH e TI no preset RAG com roteamento por regras." see="Observe o domínio escolhido antes de BM25 e os documentos elegíveis." scope="O preset usa regras locais de domínio documental. SQL e API são demos separados." target="chat"/>,'Uma resposta mal roteada pode ser inadequada mesmo com um mecanismo de busca bem configurado.'),
  page('7.5.1','Use a operação que corresponde à fonte','corresponde à fonte',<Sheet headers={['Pergunta','Fonte ou operação']} rows={[
    ['Qual é a política?','Busca documental.'],['Quantos pedidos foram cancelados?','Agregação SQL.'],
    ['Qual o status de INC-8472?','API ou lookup por ID.'],['Quem é responsável pela equipe?','Cadastro ou relações documentadas.'],
  ]} note="Leve ao contexto o resultado, sua origem e condições de acesso e aplicabilidade."/>,'Fontes estruturadas podem fornecer fatos sem transformar tudo em texto vetorizado.'),
  page('7.5.2','O roteador escolhe onde buscar','onde buscar',<>
    <OutputRouter/>
    <Note>“Quantos” pode sugerir SQL. Teste a decisão da rota. No chat, as regras escolhem domínios documentais.</Note>
  </>,'O grafo de opções é conceitual. SQL e API têm demos próprios e não aparecem como ferramentas do chat.'),
  page('7.5.3','Federação reúne resultados de fontes diferentes','de fontes diferentes',<>
    <Quote>{incident}</Quote>
    <Steps titles={['Consultar API','Identificar serviço','Buscar runbook','Agregar contexto']} icons={[Database,Search,FileText,GitMerge]}/>
    <Note>No caso fictício, a busca documental precisa do serviço retornado. Operações independentes podem ser paralelas.</Note>
  </>,'Uma federação pode reunir busca documental, SQL, APIs e grafo. Contagens, status e scores BM25/cosseno têm contratos diferentes. Compare custo e falhas por fonte.'),
  page('7.5.4','SQL agrega. A API localiza pelo ID.','A API localiza pelo ID.',<Compare cards={[
    ['Pedidos Enterprise em agosto',<><Code>{'SELECT COUNT(*)\nFROM orders\nWHERE plan = \'enterprise\'\n  AND status = \'cancelled\'\n  AND ...'}</Code><p>Retorno ilustrativo: <strong>184</strong>.</p></>,Database],
    ['Status do chamado',<Code>{'GET /tickets/INC-8472\n\n{\n  "id": "INC-8472",\n  "status": "RESOLVED"\n}'}</Code>,Search],
  ]}/>,'O SQL é um esboço não executável. Verifique o período, o contrato da fonte e a atualização dos registros de API.'),
  page('7.5.4','O identificador pode levar direto ao registro','direto ao registro',<Sheet headers={['Identificador','Registro correspondente']} rows={[
    ['customer_id','Cliente'],['sku','Produto'],['ticket_id','Chamado'],
  ]} note="Lookup é uma operação por chave. Os exemplos desta aula são conceituais."/>,'O acesso e a origem continuam relevantes para cada registro retornado.'),
  page('7.6','Use a hierarquia para localizar a passagem','para localizar a passagem',<>
    <Compare cards={[
      ['Recuperação hierárquica','Escolha documento ou seção e depois procure seus chunks.',BookOpen],
      ['Expansão para pai','Localize primeiro o chunk filho e depois traga o bloco que o contém.',Layers],
    ]}/>
    <Note>O resumo orienta em qual parte procurar. A passagem original sustenta a resposta.</Note>
  </>,'Compare a ordem das duas estratégias.'),
  page('7.6.1','Uma decisão inicial pode excluir a evidência','excluir a evidência',<>
    <Steps titles={['Query','Buscar em resumos','Escolher documento','Buscar dentro dele','Chunks']} icons={[MessageSquare,Search,BookOpen,Search,Files]}/>
    <Note>Se o resumo omitir a devolução de notebook, a busca pode escolher inventário e perder a política que informa o prazo.</Note>
    <Note>O demo separado usa dois níveis e resumos manuais. A referência a milhões de chunks ilustra escala.</Note>
  </>,'Avalie as decisões intermediárias da hierarquia. Mais volume não prova qualidade ou desempenho.'),
  page('7.6.2','Da área à passagem sobre hospedagem','passagem sobre hospedagem',<>
    <Quote>Qual é o limite para hotel em viagem internacional?</Quote>
    <Steps titles={['Área · Viagens','Política Internacional','Seção · Hospedagem','Chunk · Limite de hotel']} icons={[BookOpen,FileText,Layers,Search]}/>
    <Note>O caminho indica onde ler. O valor precisa estar na passagem original.</Note>
  </>,'Uma rota inicial incorreta pode excluir a evidência, mesmo que o restante do mecanismo funcione.'),
  page('7.7','Quando a pergunta depende de relações explícitas','relações explícitas',<>
    <RelationChain/>
    <Note>As entidades são os nós. As relações são as arestas rotuladas. Cada ligação precisa de evidência de origem.</Note>
  </>,'Graph RAG de conhecimento representa relações, diferente de um grafo ANN/HNSW que organiza vizinhos vetoriais.'),
  page('7.7.1','Do subgrafo à evidência de origem','à evidência de origem',<>
    <Steps titles={['Query','Extrair entidades','Buscar no grafo','Subgrafo relevante','Contexto','LLM']} icons={[MessageSquare,ScanText,Search,Network,Files,BrainCircuit]}/>
    <Compare cards={[
      ['Construção e manutenção','Curar ou extrair relações, resolver entidades, atualizar e verificar cada elo.',Network],
      ['Escopo do demo','Grafo curado ligado a passagens. A implementação de Microsoft GraphRAG e integração no chat são outros escopos.',FileCheck2],
    ]}/>
    <Note>Uma ligação errada pode sustentar uma cadeia navegável e incorreta. FAQs independentes podem dispensar um grafo.</Note>
  </>,'A demonstração não extrai relações automaticamente e não instala um grafo no chat.'),
  page('7.7.2','Relações em organizações e sistemas','organizações e sistemas',<>
    <Steps label="Organização" titles={['Pessoa','Equipe','Departamento','Diretor']} icons={[BookOpen,Network,Layers,BookOpen]}/>
    <Sheet headers={['Entidade','Relação','Entidade ligada']} rows={[
      ['Serviço','depende de','Banco'],['Serviço','roda em','Cluster'],
    ]} note="Um verbo identifica a relação entre entidades, como dependência e implantação."/>
  </>,'Confira se os elos permanecem atualizados na origem.'),
  page('7.7.2','Relações na cadeia de produto e na pesquisa','na pesquisa',<Sheet headers={['Domínio','Entidades e relações']} rows={[
    ['Produtos','Produto contém componente; componente é ligado ao fornecedor.'],
    ['Pesquisa','Paper A cita Paper B; autoria e afiliação ligam paper, autor e instituição.'],
  ]} note="Citação liga dois papers distintos. A qualidade depende de origem, atualização e resolução de entidades."/>,'O grafo tem valor quando as conexões fazem parte da pergunta.'),
  page('7.8','A próxima ação depende do que foi observado','do que foi observado',<>
    <Steps titles={['Pergunta','Agente escolhe ferramenta','Executar','Observar resultado','Decidir ou parar']} icons={[MessageSquare,BrainCircuit,Workflow,Search,Filter]}/>
    <Note>Retrieval é uma ferramenta possível. Defina autorização, orçamento e condições de parada.</Note>
  </>,'O agente ajuda nos casos em que os passos não estão todos definidos. Um plano fixo também pode resolver o incidente.'),
  page('7.8.1','Siga as ferramentas no caso INC-9218','no caso INC-9218',<AgentLab/>,'Caso fictício compartilhado. A própria aplicação precisa validar ferramentas e argumentos.'),
  page('7.8.1','Uma observação decide se é hora de parar','se é hora de parar',<Sheet headers={['Decisão','Opções e efeitos']} rows={[
    ['Qual ação executar?','Busca vetorial, SQL, API ou busca web entre as ferramentas autorizadas.'],
    ['Evidência suficiente?','Responder com a evidência verificada.'],
    ['Evidência insuficiente?','Escolher nova ação se houver orçamento ou declarar falta de suporte.'],
  ]} note="O status da API e o runbook precisam sustentar a conclusão. Duas fontes, por si só, não validam a resposta."/>,'No fluxo conceitual, a decisão retorna ao agente após a observação.'),
  page('7.8.2','A aplicação limita a autoridade do agente','limita a autoridade do agente',<Sheet headers={['Controle','Finalidade']} rows={[
    ['Ferramentas e argumentos permitidos','Validar a autoridade de cada ação.'],['Passos e timeout','Limitar a duração da investigação.'],
    ['Ações repetidas','Interromper ciclos sem progresso.'],['Tokens e custo','Controlar consumo por etapa e orçamento global.'],
    ['Trace','Depurar decisões, argumentos, observações e resultados.'],['Parada e abstenção','Lidar com evidência insuficiente.'],
  ]} note="Avalie as rotas no dataset. O conjunto de controles da implementação deve ser inspecionado."/>,'JSON válido, ferramenta permitida e conclusão correta são verificações independentes.'),
  page('7.9','Busque, avalie e tente corrigir','avalie e tente corrigir',<Practice title="RAG com correção limitada" task="Abra rodadas, consultas executadas e avaliação de suficiência." see="Observe se houve outra busca ou se o fluxo parou." scope="A analogia local usa juiz LLM e no máximo duas iterações. CRAG e Self-RAG são métodos publicados distintos." target="chat"/>,'Nem toda pergunta precisa acionar correção. A rodada adicional depende da avaliação.'),
  page('7.9.1','A pergunta orienta o esforço de busca','orienta o esforço de busca',<>
    <OutputRouter adaptive/>
    <Note>Meça escolha, resultado e recursos. O classifier pode errar. O demo separado pode usar uma chamada LLM, enquanto o chat escolhe presets manualmente.</Note>
  </>,'Os caminhos são exemplos. O demo adaptativo não mede a qualidade do método publicado.'),
  page('7.9.2','O Self-RAG publicado usa reflexão aprendida','reflexão aprendida',<>
    <Compare cards={[
      ['Self-RAG publicado','Treinamento e tokens especiais de reflexão orientam recuperação e geração.',BrainCircuit],
      ['Analogia didática','Regras e prompts podem ilustrar decisões e revisão do contexto.',FileText],
    ]}/>
    <Note>A autoavaliação pode errar. Preserve avaliação externa. <a className="e-source-inline" href="https://arxiv.org/abs/2310.11511" target="_blank" rel="noreferrer">Artigo Self-RAG</a></Note>
  </>,'Um loop de prompts não reproduz o treinamento do artigo. Self-RAG não é requisito do projeto final.'),
  page('7.9.3','A evidência decide se o fluxo tenta corrigir','tenta corrigir',<>
    <Steps titles={['Query','Retrieval','Avaliar recuperação']} icons={[MessageSquare,Search,ListChecks]}/>
    <Compare cards={[
      ['Evidência suficiente','Use o contexto para gerar a resposta.',FileCheck2],
      ['Evidência insuficiente','Reformule, teste outro mecanismo ou fonte permitida. Pare no limite ou declare insuficiência.',Workflow,'warn'],
    ]}/>
    <Note>O preset executa uma analogia local limitada. A estratégia publicada inclui outras fontes. <a className="e-source-inline" href="https://arxiv.org/abs/2401.15884" target="_blank" rel="noreferrer">Artigo Corrective RAG</a></Note>
  </>,'O juiz pode errar. O preset não habilita web nem troca arbitrária de fonte.'),
  page('7.9.4','Preserve “usado” também na segunda busca','na segunda busca',<>
    <Quote>Qual é a política para equipamento usado?</Quote>
    <Compare cards={[
      ['Candidatos sem a regra','Guia de equipamentos novos, Política de inventário e Manual de compras. Nenhum trata da regra pedida.',Files,'warn'],
      ['Correções a testar','Reformular, usar BM25, consultar outra fonte, ampliar Top-K ou pedir esclarecimento.',Workflow],
    ]}/>
    <Note>Registre tentativas e fontes autorizadas. Se continuar sem evidência, declare insuficiência.</Note>
  </>,'Preserve a restrição de equipamento usado. As opções listadas são conceituais, além do preset local.'),
  page('7.10','Encontre a evidência fora do texto','fora do texto',<>
    <Quote>“Conecte o cabo conforme a Figura 7.”</Quote>
    <Compare cards={[
      ['O que o texto fornece','Uma referência à figura.',FileText],
      ['O que falta encontrar','O diagrama que explica a conexão. A figura precisa voltar ao contexto junto de sua origem.',Image],
    ]}/>
  </>,'O exemplo da Figura 7 é conceitual. Figuras e tabelas podem conter informação ausente do texto corrido.'),
  page('7.10.1','Preserve o vínculo entre modalidade e fonte','entre modalidade e fonte',<>
    <Steps label="Da fonte ao contexto" titles={['Imagens, diagramas e tabelas','Representar','Receber query','Recuperar','Contexto multimodal']} icons={[Image,Layers,MessageSquare,Search,Files]}/>
    <Compare cards={[
      ['Representação multimodal','Modelo e sinais compatíveis entre modalidades, com validação.',Image],
      ['Descrição ligada ao original','Indexe a descrição e volte ao elemento no PDF. Em tabelas textuais, parsing e busca textual também são opções.',FileText],
    ]}/>
    <Note>Preserve arquivo, página, elemento, legenda, parágrafo e exceções relacionados.</Note>
  </>,'O demo usa descrições e associações manuais. OCR, visão aprendida, áudio e vídeo não fazem parte deste fluxo. Outros formatos dependem da aplicação.'),
  page('7.10.2','Conserve plano, país e valor ao recuperar','plano, país e valor',<>
    <Sheet headers={['Plano','Brasil','Portugal']} rows={ [['Basic','500','400'],['Pro','1.200','900']]} note="Mantenha juntos o nome do plano, o cabeçalho do país e o valor de cada célula."/>
  </>,'O valor de Pro no Brasil é 1.200 e em Portugal é 900. Basic tem 500 e 400, respectivamente.'),
  page('7.10.2','Represente a imagem e a tabela conforme sua estrutura','conforme sua estrutura',<>
    <Steps label="Imagem com descrição" titles={['Imagem','Descrição textual','Índice textual']} icons={[Image,FileText,Database]}/>
    <Steps label="Tabela com relações" titles={['Tabela','Representação estruturada','Recuperar']} icons={[Files,Layers,Search]}/>
    <Note>O demo liga descrições manuais ao elemento original. A tabela exige preservar a relação entre coluna, linha e valor.</Note>
  </>,'Compare busca por descrição, busca sobre estrutura e representação multimodal aprendida.'),
  page('7.11','Evolua a arquitetura depois de medir','depois de medir',<Practice title="Escolha uma mudança justificada" task="Compare baseline e candidato em uma falha observada. Abra resultados por caso e exporte o relatório." see="Observe ganho, regressão e custo nas mesmas condições." scope="Use o mesmo snapshot e as referências ACME. Os números teóricos são hipotéticos." target="comparacao"/>,'A apresentação de fechamento se apoia nas evidências da execução do projeto.'),
  page('7.11.1','Feche o ciclo com uma hipótese testada','com uma hipótese testada',<>
    <Steps titles={['Baseline','Avaliar','Identificar falha','Escolher padrão','Implementar','Reavaliar']} icons={[Database,ChartBar,Search,SlidersHorizontal,Workflow,ListChecks]}/>
    <Note>Registre problema, mudança e comparação. Preserve a versão de referência para reavaliar.</Note>
  </>,'O resultado por caso deve justificar a evolução.'),
  page('7.11.2','Apresente a evolução do projeto em três etapas','em três etapas',<Sheet headers={['Etapa','O que mostrar']} rows={[
    ['1 · Baseline e casos','Execute perguntas do dataset. Identifique vocabulário, histórico, IDs, posição ou condições perdidas.'],
    ['2 · Mudança motivada','Teste rewrite, lexical/híbrido, ranking/seleção ou expansão/compressão de acordo com a falha.'],
    ['3 · Inspeção e comparação','Configuração solicitada e efetiva, consultas, candidatos e scores, contexto, resposta e avaliação.'],
  ]} note="Verifique casos sem resposta, regressões, qualidade, tokens e latência. O orçamento do projeto é medido em caracteres."/>,'Use medidas reais com unidades explícitas. Menos tokens após compressão não garante menor latência total, pois a transformação também custa.'),
  page('7.11.3','O serviço descoberto orienta a busca do runbook','orienta a busca do runbook',<>
    <IncidentComposition/>
    <Note>Caso fictício. Payments API vem do ticket INC-9218 e define o argumento da consulta documental.</Note>
  </>,'O original lista decomposição, routing, API, rewrite, busca híbrida, candidatos, reranking, compressão e assembly. O desenho explicita a dependência entre fontes.'),
  page('7.11.3','Reúna status e procedimento com suas origens','procedimento com suas origens',<>
    <Compare cards={[
      ['Retorno da Incident API',<Code>{'{\n  "status": "OPEN",\n  "service": "Payments API"\n}'}</Code>,Database],
      ['Busca depois da observação',<><Code>Payments API incident response runbook</Code><p>Retorno: <strong>RUNBOOK-PAYMENTS-04</strong>.</p></>,Search],
    ]}/>
    <Panel icon={FileText} title="Contexto ilustrativo" tone="teal"><p>Incidente INC-9218 · OPEN · Payments API.</p><p>RUNBOOK-PAYMENTS-04 · 1. verificar… 2. isolar… 3. …</p></Panel>
  </>,'A passagem do runbook está abreviada e não contém um procedimento executável. Demos separados não são integrações do chat.'),
  page('7.11.3','Gere a resposta usando as duas fontes','usando as duas fontes',<>
    <Steps titles={['Contexto com API e runbook','LLM','Resposta com evidência']} icons={[Layers,BrainCircuit,FileCheck2]}/>
    <Quote>O incidente INC-9218 continua aberto e afeta a Payments API. O procedimento aplicável é o RUNBOOK-PAYMENTS-04, que orienta…</Quote>
    <Note>Caso fictício. Verifique o status na API e o procedimento no runbook. Meça o que essa composição muda em relação ao baseline.</Note>
  </>,'Encerre ligando as técnicas à hipótese avaliada. A composição é um exemplo de arquitetura, não um requisito universal.'),
];
