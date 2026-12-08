import {
  BookOpen, BrainCircuit, CircleHelp, Database, FileCheck2, Files, FileSearch,
  FileText, Layers, ListChecks, ListFilter, MessageSquare, Network, PanelsTopLeft,
  ScanText, Search, ShieldAlert, SlidersHorizontal, TextCursor, Wrench,
} from 'lucide-react';
import { Columns, Demo, Diagram, Edge, Flow, Items, Matrix, Node, Note, Panel, Quote } from './Primitives';
import { modulePages } from './Series';

const lessons = [
  ['2.1','O conceito de Retrieval-Augmented Generation','Compare a geração direta com RAG e acompanhe um exemplo de resposta com evidência.',Network,
    '/capitulo-2#2-7-o-conceito-de-retrieval-augmented-generation'],
  ['2.2','O que RAG acrescenta ao LLM?','Recuperação, geração e estratégias de adaptação.',BrainCircuit],
  ['2.3','Um RAG do início ao fim','Da política de home office à resposta com fonte.',FileCheck2],
  ['2.4','Dois pipelines: preparar e consultar','Ingestão, consulta e localização de falhas.',Network],
] as const;
const headings = {
  '2.2.1':'Da base disponível à recuperação de informação',
  '2.2.2':'Selecionar evidências, não uma resposta pronta',
  '2.2.4':'Prompt engineering, fine-tuning e RAG',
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
  page('2.1.1','Antes de RAG','RAG',<>
    <Diagram height={365} label="A pergunta vai diretamente ao LLM, que gera a resposta.">
      <Node x={76} y={100} w={350} h={124} icon={MessageSquare} lines={['Pergunta']}/>
      <Edge d="M426 162 H556"/>
      <Node x={569} y={100} w={350} h={124} icon={BrainCircuit} lines={['LLM']} tone="dark"/>
      <Edge d="M919 162 H1049"/>
      <Node x={1062} y={100} w={350} h={124} icon={FileCheck2} lines={['Resposta']}/>
    </Diagram>
  </>,'Siga a pergunta até o modelo e depois a resposta. Retome o que o modelo aprendeu durante o treinamento. No próximo slide, a aplicação também busca informações para a chamada.',
    'A pergunta vai direto ao modelo, que gera a resposta com base no que recebeu e no que aprendeu.','2-7-1-antes-de-rag'),
  page('2.1.2','Com RAG','RAG',<>
    <Diagram height={385} label="A pergunta orienta a busca em fontes externas. O contexto recuperado e a pergunta se encontram no prompt final, que o LLM usa para gerar a resposta.">
      <Node x={191} y={15} w={314} h={83} icon={Database} lines={['Conhecimento','externo']}/>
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
    <Note>Retrieval recupera a informação. Augmented generation usa essa informação para gerar a resposta.</Note>
  </>,'A pergunta orienta a busca e também chega ao prompt final. A arquitetura pode fornecer o contexto antes ou durante a geração. Aponte as duas entradas do prompt e o papel do modelo na resposta.',
    'RAG recupera informações relevantes de fontes externas e as usa como contexto antes ou durante a geração.','2-7-2-com-rag'),
  page('2.1.3','De onde saiu o prazo de devolução?','prazo de devolução?',<>
    <Quote>Qual é o prazo para devolução de equipamentos após o desligamento?</Quote>
    <Columns columns={3}>
      <Panel icon={FileText} title="Trecho recuperado">
        <p><strong>RH-OFFBOARDING-04</strong></p>
        <p>Todos os equipamentos corporativos deverão ser devolvidos em até cinco dias úteis após o encerramento do vínculo.</p>
      </Panel>
      <Panel icon={PanelsTopLeft} title="Prompt final">
        <p><strong>Instrução</strong><br/>Use o contexto para responder.</p>
        <p><strong>Contexto</strong><br/>Trecho recuperado da política.</p>
        <p><strong>Pergunta</strong><br/>Prazo de devolução após o desligamento.</p>
      </Panel>
      <Panel icon={FileCheck2} title="Resposta" tone="teal">
        <p>Os equipamentos devem ser devolvidos em até <strong>cinco dias úteis</strong> após o <strong>encerramento do vínculo</strong>.</p>
      </Panel>
    </Columns>
    <Note>Exemplo fictício de política corporativa.</Note>
  </>,'Mostre o que o retrieval encontrou, depois a instrução, o trecho e a pergunta que compõem o prompt. Feche com a resposta gerada pelo LLM. Preserve a unidade em dias úteis e o encerramento do vínculo como evento que inicia a contagem.',
    undefined,'2-7-3-exemplo'),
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
  page('2.2.4','Prompt engineering, fine-tuning e RAG','fine-tuning e RAG',<Matrix headers={['Abordagem','O que muda','Exemplo da fonte']} rows={[
    ['Prompt engineering','Instruções e exemplos no contexto. Few-shot demonstra o comportamento esperado.','Responder em português, objetivamente ou em JSON.'],
    ['Fine-tuning','Parâmetros por treinamento adicional.','Adaptar estilo, classificação recorrente ou comportamento especializado.'],
    ['RAG','Informação recuperada para a geração.','Consultar preço vigente ou política privada.'],
  ]}/>,'Diferencie comportamento e informação vigente. Few-shot é prompting; fine-tuning altera parâmetros.'),
  page('2.2.4','Instruções, exemplos e evidências podem coexistir','podem coexistir',<Columns>
    <Panel icon={SlidersHorizontal} title="Exemplo de instruções"><Items items={[{icon:MessageSquare,text:'Responda em português.'},{icon:TextCursor,text:'Utilize linguagem objetiva.'},{icon:CircleHelp,text:'Declare quando a informação for insuficiente.'},{icon:FileCheck2,text:'Cite o documento utilizado.'}]}/></Panel>
    <Panel icon={Layers} title="Composição possível" tone="teal"><div className="e-terms">{['Modelo especializado','System prompt','Exemplos few-shot','Contexto recuperado via RAG'].map(s=><span key={s}>{s}</span>)}</div></Panel>
  </Columns>,'Os quatro componentes podem servir à mesma aplicação e não são passos consecutivos de treinamento. Pedir citações não comprova suporte.'),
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
