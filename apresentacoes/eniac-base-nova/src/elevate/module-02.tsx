import {
  ArrowRight, BookOpen, BrainCircuit, CircleHelp, Clock3, Database, FileCheck2, FileQuestion, Files, FileSearch,
  FileText, GitBranch, History, Layers, ListChecks, ListFilter, LockKeyhole, MessageSquare, Network, PanelsTopLeft,
  ScanText, Search, ShieldAlert, SlidersHorizontal, TextCursor, UserRound, Wrench,
} from 'lucide-react';
import { Columns, Demo, Diagram, Edge, Flow, Items, Matrix, Node, Note, Panel, Quote } from './Primitives';
import { modulePages } from './Series';

const lessons = [
  ['2.1','Por que fornecer conhecimento externo?','Dados privados, atualização e grounding.',LockKeyhole],
  ['2.2','O que RAG acrescenta ao LLM?','Recuperação, geração e estratégias de adaptação.',BrainCircuit],
  ['2.3','Um RAG do início ao fim','Da política de home office à resposta com fonte.',FileCheck2],
  ['2.4','Dois pipelines: preparar e consultar','Ingestão, consulta e localização de falhas.',Network],
] as const;
const headings = {
  '2.1.1':'O problema: o LLM não conhece meus dados',
  '2.1.2':'Conhecimento aprendido e informação fornecida',
  '2.1.3':'Atualização do conhecimento e data cutoff',
  '2.1.4':'Responder com evidências: grounding',
  '2.2.1':'Da base disponível à recuperação de informação',
  '2.2.2':'Selecionar evidências, não uma resposta pronta',
  '2.2.3':'O que RAG acrescenta à geração',
  '2.2.4':'Prompt engineering, fine-tuning e RAG',
  '2.2.5':'Exemplo complementar: devolução de equipamentos',
  '2.3.1':'Preparar a política e receber a pergunta',
  '2.3.2':'Dos candidatos ao contexto selecionado',
  '2.3.3':'Montar o prompt e conferir a resposta',
  '2.3.4':'Quando a evidência não sustenta uma resposta',
  '2.3.5':'Exemplo complementar: cancelamento de reserva',
  '2.3.6':'Template, instruções e origem das evidências',
  '2.4.1':'Os dois grandes fluxos de um sistema RAG',
  '2.4.2':'Ingestão: preparar e publicar conhecimento',
  '2.4.3':'Consulta: encontrar evidências e montar a resposta',
  '2.4.4':'Por que separar os dois fluxos?',
  '2.4.5':'Arquitetura consolidada',
};
const {opening,page} = modulePages(2,lessons,headings);
const chat = 'http://localhost:5173/laboratorio#chat';
const ingest = 'http://localhost:5173/laboratorio#ingestao';
const budgetQuery = 'Qual é o valor máximo de reembolso para um monitor comprado para home office?';
const eligibility = 'Funcionários elegíveis podem solicitar reembolso para monitor, teclado, mouse ou cadeira ergonômica.';
const cap = 'O valor total de reembolso está limitado a R$ 1.200 a cada período de 24 meses.';

const ingestSteps = [
  {icon:Files,title:'Fontes'}, {icon:ScanText,title:'Loading / parsing'}, {icon:Wrench,title:'Limpeza'},
  {icon:FileText,title:'Chunking'}, {icon:BookOpen,title:'Metadados'}, {icon:Layers,title:'Representar'},
  {icon:Database,title:'Indexar'}, {icon:Search,title:'Base pesquisável',tone:'teal' as const},
];

function IndexedQuery() {
  return <Diagram height={390} label="A busca consulta o índice para recuperar candidatos. O ranking e a seleção levam ao contexto final.">
    <Node x={530} y={8} w={408} h={77} icon={Database} lines={['Índice preparado']} tone="teal"/>
    <Edge d="M734 85 V106 H609 V132" dashed/>
    <Node x={0} y={145} w={205} h={104} icon={MessageSquare} lines={['Query']}/>
    <Edge d="M205 197 H245"/>
    <Node x={258} y={145} w={248} h={104} icon={ScanText} lines={['Processar']}/>
    <Edge d="M506 197 H545"/>
    <Node x={558} y={145} w={174} h={104} icon={Search} lines={['Busca']} tone="dark"/>
    <Edge d="M732 197 H771"/>
    <Node x={784} y={145} w={237} h={104} icon={Files} lines={['Candidatos']}/>
    <Edge d="M1021 197 H1060"/>
    <Node x={1073} y={145} w={398} h={104} icon={ListChecks} lines={['Ranking / reranking']}/>
    <Edge d="M1272 249 V264 H915 V281"/>
    <Node x={744} y={294} w={342} h={85} icon={ListFilter} lines={['Seleção']}/>
    <Edge d="M1086 336 H1125"/>
    <Node x={1138} y={294} w={333} h={85} icon={PanelsTopLeft} lines={['Contexto final']} tone="teal"/>
  </Diagram>;
}

function Consolidated() {
  return <Diagram height={435} label="O fluxo de ingestão publica conhecimento no índice. Durante a consulta, o retriever lê esse índice e a aplicação usa o contexto selecionado para montar o prompt e gerar resposta com citações.">
    <text x="17" y="34" className="e-svg-label">Offline · Ingestão</text>
    <Node x={17} y={55} w={250} h={100} icon={Files} lines={['Carregar','e extrair']}/>
    <Edge d="M267 105 H303"/><Node x={316} y={55} w={264} h={100} icon={ScanText} lines={['Limpar','e segmentar']}/>
    <Edge d="M580 105 H616"/><Node x={629} y={55} w={390} h={100} icon={Layers} lines={['Metadados e','representação']}/>
    <Edge d="M1019 105 H1055"/><Node x={1068} y={55} w={403} h={100} icon={Database} lines={['Indexar e publicar','no Knowledge Store']} tone="teal"/>
    <Edge d="M1270 155 V199 H416 V241" dashed/>
    <text x="836" y="187" className="e-svg-small" textAnchor="middle">Conhecimento publicado</text>
    <text x="17" y="230" className="e-svg-label">Online · Consulta</text>
    <Node x={17} y={254} w={228} h={103} icon={MessageSquare} lines={['Processar','a pergunta']}/>
    <Edge d="M245 305 H281"/><Node x={294} y={254} w={244} h={103} icon={Search} lines={['Recuperar','candidatos']}/>
    <Edge d="M538 305 H574"/><Node x={587} y={254} w={258} h={103} icon={ListFilter} lines={['Ordenar e','selecionar']}/>
    <Edge d="M845 305 H881"/><Node x={894} y={254} w={255} h={103} icon={FileText} lines={['Montar','o prompt']}/>
    <Edge d="M1149 305 H1185"/><Node x={1198} y={254} w={273} h={103} icon={BrainCircuit} lines={['Gerar resposta','com citações']} tone="dark"/>
    <Edge d="M131 357 V396 H1021 V371" dashed/>
    <text x="564" y="386" className="e-svg-small" textAnchor="middle">Pergunta incluída no prompt</text>
  </Diagram>;
}

export const module02 = [
  opening,
  page('2.1','Por que fornecer conhecimento externo?','conhecimento externo',<>
    <Columns><Panel icon={BrainCircuit} title="O que veio do treinamento"><p>Padrões de linguagem e representações incorporados ao modelo.</p></Panel><Panel icon={Files} title="O que vem da aplicação" tone="teal"><p>Dados privados e informações atualizadas que entram como evidência.</p></Panel></Columns>
    <Note>A resposta depende do acesso à fonte que sustenta a afirmação.</Note>
  </>,'Retome a geração e a plausibilidade do Módulo 1. Introduza o caso dos dados privados.'),
  page('2.1.1','A pergunta depende da política da empresa','política da empresa',<>
    <Quote>Qual é o limite atual de reembolso para equipamentos de home office?</Quote>
    <Columns><Panel icon={FileText} title="Política RH-042 · ACME" tone="teal"><p>Até <strong>R$ 1.200</strong> para equipamentos de home office a cada <strong>24 meses</strong>.</p></Panel><Panel icon={CircleHelp} title="Sem acesso ao documento"><p>O modelo pode reconhecer a falta de informação, dar uma resposta genérica ou produzir um valor plausível sem suporte.</p></Panel></Columns>
    <Note>Exemplo fictício. O conhecimento geral sobre RH não comprova a regra da ACME.</Note>
  </>,'Preserve valor, intervalo e o fato de a política não estar disponível na primeira tentativa.'),
  page('2.1.1','Uma pergunta sobre dados do usuário','dados do usuário',<>
    <Quote>Quanto gastei com restaurantes no mês passado?</Quote>
    <Flow steps={[{icon:MessageSquare,title:'Pergunta do usuário'},{icon:Database,title:'Consultar as transações'},{icon:FileCheck2,title:'Fornecer os dados da consulta',tone:'teal'}]}/>
  </>,'O aplicativo precisa consultar as transações e disponibilizá-las. A competência do modelo em lidar com a pergunta é diferente do acesso ao extrato.'),
  page('2.1.2','Conhecimento aprendido e informação fornecida','informação fornecida',<>
    <Columns><Panel icon={BrainCircuit} title="Conhecimento paramétrico"><p>Padrões incorporados aos parâmetros do modelo durante o treinamento.</p></Panel><Panel icon={Files} title="Informação fornecida em runtime" tone="teal"><p>Conteúdo incluído no contexto da chamada, como a política RH-042.</p></Panel></Columns>
    <Matrix headers={['Componente','Responsabilidade']} rows={[
      ['Fonte externa','Disponibilizar fatos, documentos e informações atualizadas.'],
      ['Aplicação','Consultar a fonte apropriada e incluir os dados necessários no contexto.'],
      ['LLM','Interpretar, sintetizar, explicar e gerar texto.'],
    ]}/>
  </>,'A inferência usa a política no contexto sem atualizar pesos. A regra precisa estar nas chamadas que dependem dela.'),
  page('2.1.2','A aplicação conecta modelo e fonte','modelo e fonte',<>
    <Diagram height={244} label="Fonte externa e LLM alimentam a aplicação, que entrega a resposta.">
      <Node x={25} y={12} w={330} h={86} icon={Database} lines={['Fonte externa']}/>
      <Node x={25} y={137} w={330} h={86} icon={BrainCircuit} lines={['LLM']} tone="dark"/>
      <Edge d="M355 55 H475 V95 H578"/>
      <Edge d="M355 180 H475 V140 H578"/>
      <Node x={591} y={70} w={336} h={94} icon={Wrench} lines={['Aplicação']}/>
      <Edge d="M927 117 H1063"/>
      <Node x={1076} y={70} w={386} h={94} icon={FileCheck2} lines={['Resposta']} tone="teal"/>
    </Diagram>
    <Panel icon={Files} title="Fontes possíveis"><div className="e-terms">{['Documentação','Políticas internas','Manuais','Contratos','Tickets','Catálogos','Bancos de dados','CRMs','ERPs','Wikis','E-mails','APIs','Sistemas internos'].map(text=><span key={text}>{text}</span>)}</div></Panel>
  </>,'O site coloca o LLM como capacidade de linguagem e a fonte como conhecimento atualizado; a aplicação coordena como os dados chegam à resposta.'),
  page('2.1.3','Os dados mudam depois do treinamento','depois do treinamento',<>
    <Flow steps={[{icon:Files,title:'Dados disponíveis no treinamento'},{icon:BrainCircuit,title:'Treinamento',tone:'dark'},{icon:FileCheck2,title:'Modelo pronto'},{icon:History,title:'Novos eventos, políticas e produtos',description:'Com a passagem do tempo',tone:'blue'}]}/>
    <Columns><Panel icon={Clock3} title="Antes do corte"><p>O conjunto pode conter lacunas e erros.</p></Panel><Panel icon={History} title="Depois do corte" tone="teal"><p>Eventos posteriores ficam fora daquele conjunto. Uma fonte atual pode entrar no contexto.</p></Panel></Columns>
  </>,'Defina data cutoff como corte temporal do conjunto de treino. Nem todo fato anterior foi aprendido. A passagem do tempo não atualiza automaticamente os parâmetros.'),
  page('2.1.3','Qual é o preço vigente do plano Enterprise?','plano Enterprise?',<>
    <Columns><Panel icon={History} title="Valor no treinamento"><p className="e-big-value">R$ 999</p><p>por mês</p></Panel><Panel icon={Database} title="Valor atualizado pela empresa" tone="teal"><p className="e-big-value">R$ 1.299</p><p>por mês</p></Panel></Columns>
    <Note>Exemplo fictício. A aplicação precisa consultar a fonte vigente e manter a base preparada atualizada.</Note>
  </>,'A nova informação entra no contexto sem alterar pesos. RAG depende da atualização da fonte e da preparação da base.'),
  page('2.1.3','Outras informações que mudam','mudam',<Matrix headers={['Fonte','Mudança ilustrativa']} rows={[
    ['Catálogo de produtos','Preço, disponibilidade, descrição e especificações.'],
    ['Documentação técnica','Uma função presente na versão 2.0 pode ter sido removida da 3.0.'],
    ['Legislação','Normas podem ser alteradas ou revogadas.'],
    ['Políticas internas','Reembolso passa de R$ 800 em 2025 a R$ 1.200 em 2026.'],
    ['Tickets',<code>OPEN → IN_PROGRESS → RESOLVED</code>],
  ]}/>,'Projete os cinco tipos de mudança preservados do modal.'),
  page('2.1.4','Grounding · responder com evidências','evidências',<>
    <Quote>Qual é o prazo da política FIN-028 para prestação de contas após uma viagem?</Quote>
    <Columns><Panel icon={CircleHelp} title="Sem acesso à fonte" tone="warn"><p>“O prazo é de <strong>10 dias úteis</strong>.”</p><p className="e-secondary">Resposta hipotética, sem fonte.</p></Panel><Panel icon={FileCheck2} title="Com a política FIN-028" tone="teal"><p>A prestação de contas deve ser enviada em até <strong>7 dias corridos após o retorno</strong> da viagem.</p></Panel></Columns>
    <Note>Exemplo fictício de política corporativa.</Note>
  </>,'Grounding fundamenta a geração nas informações do contexto. Compare dias úteis com corridos e preserve o momento inicial da contagem. O exemplo FIN-028 é fictício.'),
  page('2.1.4','A evidência muda o caminho da resposta','caminho da resposta',<div className="e-stack">
    <Flow label="Sem evidência específica" steps={[{icon:MessageSquare,title:'Pergunta'},{icon:BrainCircuit,title:'LLM',tone:'dark'},{icon:FileQuestion,title:'Resposta baseada nos pesos'}]}/>
    <Flow label="Com a fonte recuperada" steps={[{icon:MessageSquare,title:'Pergunta'},{icon:Search,title:'Recuperar política'},{icon:FileText,title:'Política FIN-028',tone:'teal'},{icon:BrainCircuit,title:'LLM',tone:'dark'},{icon:FileCheck2,title:'Resposta com evidência',tone:'teal'}]}/>
    <Note>Confira o prazo e as condições na fonte. A interpretação pode falhar mesmo com o trecho disponível.</Note>
  </div>,'Compare as instruções exibidas no modal: “Responda usando o que você sabe” e “Responda utilizando estas evidências”.'),
  page('2.2','A primeira resposta apoiada em documentos','em documentos',<Demo title="Home office no Brasil" task="Carregue o corpus ACME. No chat, escolha Busca lexical · BM25 e pergunte o limite de home office no Brasil." observation="Abra as evidências e relacione os trechos com a resposta extrativa e as fontes." limit="O preset inicial não chama um LLM. Os valores ACME são fictícios. Geração com modelo exige autorização e pode consumir créditos." href={chat}/>,'Abra a demonstração pelo link do projeto, na mesma rota indicada no site. Qualquer autorização de geração pertence à interface do laboratório.'),
  page('2.2.1','Da base disponível ao retrieval','retrieval',<>
    <Columns><Panel icon={Files} title="Base pequena · hipótese"><Items items={[
      {icon:FileText,text:'politica-ferias.pdf'},{icon:FileText,text:'politica-viagens.pdf'},{icon:FileText,text:'politica-reembolso.pdf'},
      {icon:FileText,text:'politica-seguranca.pdf'},{icon:FileText,text:'politica-home-office.pdf'},
    ]}/></Panel><Panel icon={Database} title="Exemplo em escala" tone="teal"><p className="e-big-value">50.000 documentos</p><p><strong>10 milhões de páginas</strong></p></Panel></Columns>
    <Note>Retrieval recupera informações úteis para a consulta. A pergunta orienta a seleção.</Note>
  </>,'Compare os cinco arquivos com os números hipotéticos da coleção grande.'),
  page('2.2.2','Quais documentos ajudam a acessar a rede?','acessar a rede?',<>
    <Quote>Como faço para acessar a rede corporativa de casa?</Quote>
    <Matrix headers={['Documento','Conteúdo','Seleção no exemplo']} rows={[
      ['A','Redefinição de senha','Complemento possível'],
      ['B','Reembolso de viagens','Fora da seleção'],
      ['C','Troca de notebook','Fora da seleção'],
      ['D','Configuração de VPN','Resultado provável'],
    ]}/>
    <Note>Base: [A, B, C, D] · Resultado provável: [D] · Com complemento útil: [D, A]</Note>
  </>,'A VPN responde à necessidade principal. A redefinição de senha pode complementar, conforme a necessidade.'),
  page('2.2.2','A evidência sustenta a resposta','sustenta a resposta',<>
    <Quote>Posso receber reembolso por um monitor de R$ 900?</Quote>
    <Columns><Panel icon={FileText} title="Regra recuperada · exemplo fictício" tone="teal"><p>Até R$ 1.200 para equipamentos de home office a cada 24 meses.</p></Panel><Panel icon={BrainCircuit} title="Aplicar a regra"><p>Avaliar elegibilidade, saldo e intervalo. O preço de R$ 900 é só uma das condições.</p></Panel></Columns>
    <Note>A recuperação encontra a regra. O modelo formula a resposta para o caso consultado.</Note>
  </>,'A frase de resposta sobre o monitor pode não estar armazenada. O preço abaixo do teto não prova que o reembolso é devido.'),
  page('2.2.3','O que RAG acrescenta à geração','à geração',<>
    <Diagram height={405} label="A pergunta orienta retrieval. A fonte externa alimenta a recuperação. Os trechos recuperados são combinados com a pergunta no prompt, que entra no LLM para gerar a resposta.">
      <Node x={191} y={15} w={314} h={83} icon={Database} lines={['Conhecimento','externo']} />
      <Edge d="M348 98 V141" dashed/>
      <Node x={10} y={154} w={187} h={112} icon={MessageSquare} lines={['Pergunta']}/>
      <Edge d="M197 210 H230"/>
      <Node x={243} y={154} w={210} h={112} icon={Search} lines={['Retrieval']} tone="dark"/>
      <Edge d="M453 210 H486"/>
      <Node x={499} y={154} w={255} h={112} icon={Files} lines={['Contexto','recuperado']} tone="teal"/>
      <Edge d="M754 210 H787"/>
      <Node x={800} y={154} w={242} h={112} icon={PanelsTopLeft} lines={['Prompt final']}/>
      <Edge d="M1042 210 H1075"/>
      <Node x={1088} y={154} w={139} h={112} icon={BrainCircuit} lines={['LLM']} tone="dark"/>
      <Edge d="M1227 210 H1260"/>
      <Node x={1273} y={154} w={205} h={112} icon={FileCheck2} lines={['Resposta']} tone="teal"/>
      <Edge d="M103 266 V341 H921 V279" dashed/>
      <text x="514" y="327" className="e-svg-small" textAnchor="middle">A pergunta também entra no prompt</text>
    </Diagram>
    <Note>Retrieval encontra informação externa. A geração usa os trechos recuperados no contexto.</Note>
  </>,'Mostre a diferença entre recuperar evidências e gerar texto. Os pesos continuam os mesmos durante a inferência.'),
  page('2.2.4','Prompt engineering, fine-tuning e RAG','fine-tuning e RAG',<Matrix headers={['Abordagem','O que muda','Exemplo da fonte']} rows={[
    ['Prompt engineering','Instruções e exemplos no contexto. Few-shot demonstra o comportamento esperado.','Responder em português, objetivamente ou em JSON.'],
    ['Fine-tuning','Parâmetros por treinamento adicional.','Adaptar estilo, classificação recorrente ou comportamento especializado.'],
    ['RAG','Informação recuperada para a geração.','Consultar preço vigente ou política privada.'],
  ]}/>,'Diferencie comportamento e informação vigente. Few-shot é prompting; fine-tuning altera parâmetros.'),
  page('2.2.4','Instruções, exemplos e evidências podem coexistir','podem coexistir',<Columns>
    <Panel icon={SlidersHorizontal} title="Exemplo de instruções"><Items items={[{icon:MessageSquare,text:'Responda em português.'},{icon:TextCursor,text:'Utilize linguagem objetiva.'},{icon:CircleHelp,text:'Declare quando a informação for insuficiente.'},{icon:FileCheck2,text:'Cite o documento utilizado.'}]}/></Panel>
    <Panel icon={Layers} title="Composição possível" tone="teal"><div className="e-terms">{['Modelo especializado','System prompt','Exemplos few-shot','Contexto recuperado via RAG'].map(s=><span key={s}>{s}</span>)}</div></Panel>
  </Columns>,'Os quatro componentes podem servir à mesma aplicação e não são passos consecutivos de treinamento. Pedir citações não comprova suporte.'),
  page('2.2.5','Exemplo complementar · devolução de equipamentos','devolução de equipamentos',<>
    <Quote>Qual é o prazo para devolução de equipamentos após o desligamento?</Quote>
    <Columns><Panel icon={FileText} title="Contexto no prompt"><p>RH-OFFBOARDING-04 · Todos os equipamentos corporativos devem ser devolvidos em até cinco dias úteis após o encerramento do vínculo.</p></Panel><Panel icon={FileCheck2} title="Resposta com prazo e condição" tone="teal"><p>Os equipamentos devem ser devolvidos em até <strong>cinco dias úteis</strong> após o <strong>encerramento do vínculo</strong>.</p></Panel></Columns>
    <Note>Exemplo fictício. A instrução pede que a resposta use o contexto fornecido.</Note>
  </>,'Preserve o prazo de cinco dias úteis e o evento que inicia a contagem.'),
  page('2.3','Acompanhe a pergunta até a resposta','até a resposta',<Demo title="Do corpus à resposta" task="Execute a consulta de home office. Abra os resultados da busca e o fluxo configurado/executado." observation="Acompanhe consulta, candidatos, contexto selecionado e resposta." limit="A execução do projeto é real. A reserva desta aula pertence a outro cenário didático." href={chat}/>,'Mostre que resultado recuperado pode não ser evidência efetivamente enviada.'),
  page('2.3','O que a geração recebe?','geração recebe?',<Demo title="Contexto da execução" task="Após consultar o corpus, abra o contexto da execução. Para testar geração, autorize o modelo na interface." observation="Compare trechos enviados, resposta e fontes. Localize condições que a resposta precisa preservar." limit="A resposta extrativa difere de uma geração com LLM. Uma citação, por si só, não comprova suporte." href={chat}/>,'O site cita OpenRouter como opção de geração. O slide apenas liga ao laboratório.'),
  page('2.3.1','Do PDF da política ao índice','ao índice',<>
    <Flow steps={[{icon:FileText,title:'PDF'},{icon:ScanText,title:'Parser'},{icon:TextCursor,title:'Texto'},{icon:Layers,title:'Chunks'},{icon:BookOpen,title:'Metadados'},{icon:BrainCircuit,title:'Representação'},{icon:Database,title:'Índice',tone:'teal'}]}/>
    <Panel icon={FileText} title="RH-HOME-OFFICE-2026.pdf · Seção 4 — Equipamentos"><p>{eligibility}</p><p>{cap}</p></Panel>
  </>,'O baseline fictício de 50 mil documentos serve para observar as etapas e as interfaces antes de comparar evoluções.','Baseline fictício · escala ilustrativa de 50 mil documentos'),
  page('2.3.1','Separe os trechos, mantenha a origem','mantenha a origem',<>
    <Columns><Panel icon={Files} title="Dois chunks da seção"><p><strong>Elegibilidade.</strong> {eligibility}</p><p><strong>Limite e período.</strong> {cap}</p></Panel><Panel icon={BookOpen} title="Metadados" tone="teal"><pre className="e-pre">{'{\n  "document": "RH-HOME-OFFICE-2026.pdf",\n  "section": "Equipamentos",\n  "department": "RH"\n}'}</pre></Panel></Columns>
    <Quote>{budgetQuery}</Quote>
  </>,'Ao montar contexto, mantenha elegibilidade, limite total e período juntos na evidência enviada.'),
  page('2.3.2','Dos candidatos ao contexto selecionado','contexto selecionado',<Columns>
    <Panel icon={ListChecks} title="Ranking hipotético"><ol className="e-ranking">{['RH-HOME-OFFICE-2026 / Equipamentos','FAQ-Reembolsos','Política-Compras','Guia-Onboarding','Política-Viagens'].map(s=><li key={s}>{s}</li>)}</ol></Panel>
    <Panel icon={FileCheck2} title="Contexto enviado" tone="teal"><p><strong>RH-HOME-OFFICE-2026</strong></p><p>{eligibility}</p><p>{cap}</p></Panel>
  </Columns>,'O ranking inclui FAQ, política de compras e outros candidatos. O contexto deste exemplo é formado pela passagem da política.'),
  page('2.3.3','Montar o prompt · context assembly','context assembly',<>
    <Matrix headers={['Parte','Conteúdo do exemplo']} rows={[
      ['Instruções','Você é um assistente de RH. Responda somente com as fontes, informe insuficiência e inclua a fonte utilizada.'],
      ['Evidência',<>RH-HOME-OFFICE-2026.pdf · Equipamentos. {eligibility} {cap}</>],
      ['Pergunta',budgetQuery],
    ]}/><Note>A instrução orienta como agir. A evidência fornece os dados usados na resposta.</Note>
  </>,'A seção exibe o prompt preenchido. Leia as três partes e localize a origem de cada uma.'),
  page('2.3.3','Conferir a resposta e a fonte','a fonte',<>
    <Quote>O valor máximo é de R$ 1.200 no total de reembolsos para equipamentos de home office em 24 meses. Monitores estão entre os equipamentos elegíveis.</Quote>
    <Columns><Panel icon={FileText} title="Fonte citada" tone="teal"><p>RH-HOME-OFFICE-2026.pdf · seção “Equipamentos”</p></Panel><Panel icon={ListChecks} title="O que conferir"><p>Elegibilidade do monitor, limite total e período de 24 meses.</p></Panel></Columns>
  </>,'Volte à fonte anterior e confira uma condição por vez. Uma citação não é prova automática.','Resposta esperada · exemplo fictício'),
  page('2.3.4','Quando a evidência é insuficiente','insuficiente',<>
    <Quote>A empresa paga estacionamento residencial para funcionários remotos?</Quote>
    <Columns><Panel icon={Files} title="Políticas recuperadas"><p>Home Office e Transporte. As fontes do exemplo não tratam de estacionamento residencial.</p></Panel><Panel icon={MessageSquare} title="Resposta que delimita a evidência" tone="teal"><p>Não encontrei nas fontes recuperadas informação que confirme esse reembolso para funcionários remotos.</p></Panel></Columns>
    <Note>“Até R$ 250 mensais” seria um valor sem suporte. A lacuna também não prova que o benefício é proibido.</Note>
  </>,'Apresente a abstenção como resposta de insuficiência. Confira o comportamento de geração mesmo quando há uma instrução explícita.'),
  page('2.3.5','Exemplo complementar · cancelamento de reserva','cancelamento de reserva',<>
    <Quote>Qual é o prazo para cancelar uma reserva sem multa?</Quote>
    <Columns><Panel icon={Files} title="Candidatos"><ol className="e-ranking">{['politica-cancelamento.md','regras-reservas.md','faq-clientes.md'].map(s=><li key={s}>{s}</li>)}</ol></Panel><Panel icon={FileCheck2} title="Passagem e resposta" tone="teal"><p>A reserva pode ser cancelada sem multa até <strong>48 horas antes do horário previsto para check-in</strong>.</p><p className="e-secondary">Fonte: politica-cancelamento.md</p></Panel></Columns>
  </>,'O prompt combina a passagem, a pergunta e instruções de escopo, abstenção e citação. Preserve o horário de check-in como referência das 48 horas.'),
  page('2.3.6','Template · contexto e pergunta em runtime','em runtime',<Columns>
    <Panel icon={FileText} title="Template"><pre className="e-pre">{'Você é um assistente interno da ACME.\nResponda somente com as fontes fornecidas.\nSe faltarem informações, declare isso.\n\nFONTES:\n{context}\n\nPERGUNTA:\n{question}'}</pre></Panel>
    <Panel icon={Files} title="Trechos com origem" tone="teal"><p><strong>Política de Home Office.</strong> Limite de R$ 1.200 a cada 24 meses. Seção 4.2.</p><p><strong>FAQ de Reembolsos.</strong> A solicitação deve incluir a nota fiscal.</p></Panel>
  </Columns>,'Em runtime, preencha contexto e questão. “Responda em até três parágrafos” é instrução; “O limite de reembolso é R$ 1.200” é evidência.'),
  page('2.4','Preparar é diferente de consultar','de consultar',<Demo title="Prévia e publicação" task="Envie um arquivo de ensaio e gere a prévia. Confira os chunks antes de usar Publicar no índice." observation="O arquivo só fica pesquisável depois de publicado." limit="A publicação muda o índice local. Use um arquivo de ensaio adequado para demonstração." href={ingest}/>,'A demonstração usa a interface de ingestão do laboratório.'),
  page('2.4.1','Dois fluxos de um sistema RAG','sistema RAG',<>
    <Columns><Panel icon={Database} title="Offline · ingestão" tone="teal"><p>Prepara e publica a base na chegada, alteração ou sincronização de documentos.</p></Panel><Panel icon={Search} title="Online · query"><p>Consulta a base preparada durante a interação com o usuário.</p></Panel></Columns>
    <Note>A ingestão pode acessar fontes remotas e rodar continuamente, sem reprocessar toda a base a cada pergunta.</Note>
  </>,'Distinga offline como etapa de preparação, e não como ausência de conexão.'),
  page('2.4.2','Ingestão · preparar e publicar conhecimento','publicar conhecimento',<>
    <Flow steps={ingestSteps}/>
    <Panel icon={ShieldAlert} title="Falhas antes da busca"><p>Arquivo ausente, tabela corrompida ou regra fragmentada exigem revisar a preparação.</p><p>Preserve origem, identidade e atualização ao publicar no índice.</p></Panel>
  </>,'O passo de representação pode produzir embeddings ou outro sinal pesquisável.'),
  page('2.4.3','Consulta · dos candidatos ao contexto final','ao contexto final',<>
    <IndexedQuery/><Note>Ranking ordena candidatos. Reranking é uma segunda ordenação opcional.</Note>
  </>,'O fluxo de consulta mostrado termina na seleção do contexto. A montagem do prompt e a geração foram acompanhadas em 2.3.'),
  page('2.4.4','Localize a falha por etapa','por etapa',<Columns columns={3}>
    <Panel icon={Files} title="O arquivo ficou fora da base"><p>Verifique ingestão e publicação.</p></Panel>
    <Panel icon={Search} title="O índice tem o arquivo, mas a busca não o traz" tone="blue"><p>Verifique recuperação e suas condições.</p></Panel>
    <Panel icon={FileCheck2} title="O trecho apareceu, mas a resposta errou" tone="teal"><p>Confira seleção, contexto enviado e uso da evidência.</p></Panel>
  </Columns>,'A separação permite localizar o problema antes de alterar dados, recuperação ou prompt.'),
  page('2.4.5','Arquitetura consolidada do RAG','do RAG',<><Consolidated/><Note>O próximo módulo acompanha a extração e a organização de documentos. A busca é aprofundada a partir das representações.</Note></>,
    'Mostre como os dois fluxos se conectam pelo conhecimento publicado. Nem todo componente é necessário no baseline. O capítulo 3 trata da preparação e o 4 das representações e mecanismos de busca.'),
];
