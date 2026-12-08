import {
  BookOpen, BrainCircuit, Database, FileCheck2, Files,
  FileText, Layers, ListChecks, ListFilter, MessageSquare, Network, PanelsTopLeft,
  ScanText, Search, ShieldAlert, Wrench,
} from 'lucide-react';
import { Columns, Demo, Diagram, Edge, Flow, Node, Note, Panel, Quote } from './Primitives';
import { modulePages } from './Series';

const lessons = [
  ['2.1','O conceito de Retrieval-Augmented Generation','Compare a geração direta com RAG e acompanhe um exemplo de resposta com evidência.',Network,
    '/capitulo-2#2-7-o-conceito-de-retrieval-augmented-generation'],
  ['2.2','Os dois grandes fluxos de um sistema RAG','Como a ingestão prepara a base, a consulta usa o índice e a separação ajuda a localizar falhas.',Database,
    '/capitulo-2#2-9-os-dois-grandes-fluxos-de-um-sistema-rag'],
] as const;
const {opening,page} = modulePages(2,lessons,{});
const ingest = 'http://localhost:5173/laboratorio#ingestao';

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
  page('2.2.1','Dois fluxos de um sistema RAG','sistema RAG',<>
    <Columns><Panel icon={Database} title="Offline · ingestão" tone="teal"><p>Prepara e publica a base quando documentos chegam ou mudam e quando a base é reconstruída ou sincronizada.</p></Panel><Panel icon={Search} title="Online · query"><p>Consulta a base preparada durante a interação com o usuário.</p></Panel></Columns>
    <Note>A ingestão pode acessar fontes remotas e rodar continuamente, sem reprocessar toda a base a cada pergunta.</Note>
  </>,'Distinga offline como etapa de preparação, e não como ausência de conexão.'),
  page('2.2.2','Ingestão · preparar e publicar conhecimento','publicar conhecimento',<>
    <Flow steps={ingestSteps}/>
    <Panel icon={ShieldAlert} title="Falhas antes da busca"><p>Arquivo ausente, tabela corrompida ou regra fragmentada exigem revisar a preparação.</p><p>Preserve origem, identidade e atualização ao publicar no índice.</p></Panel>
  </>,'O passo de representação pode produzir embeddings ou outro sinal pesquisável.',undefined,'2-9-1-fluxo-de-ingestao'),
  page('2.2.2','Preparar é diferente de consultar','de consultar',<Demo title="Prévia e publicação" task="Envie um arquivo de ensaio e gere a prévia. Confira os chunks antes de usar Publicar no índice." observation="O arquivo só fica pesquisável depois de publicado." limit="A publicação muda o índice local. Use um arquivo de ensaio adequado para demonstração." href={ingest}/>,'A demonstração usa a interface de ingestão do laboratório.',undefined,'2-9-1-fluxo-de-ingestao'),
  page('2.2.3','Consulta · dos candidatos ao contexto final','ao contexto final',<>
    <IndexedQuery/><Note>Ranking ordena candidatos. Reranking é uma segunda ordenação opcional.</Note>
  </>,'Rastreie do processamento da pergunta à seleção dos trechos. Depois, a aplicação combina a pergunta com o contexto final no prompt para o modelo gerar a resposta, como mostra a arquitetura consolidada.',undefined,'2-9-2-fluxo-de-consulta'),
  page('2.2.4','Localize a falha por etapa','por etapa',<Columns columns={3}>
    <Panel icon={Files} title="O arquivo ficou fora da base"><p>Verifique ingestão e publicação.</p></Panel>
    <Panel icon={Search} title="O índice tem o arquivo, mas a busca não o traz" tone="blue"><p>Verifique a busca, o ranking e os filtros.</p></Panel>
    <Panel icon={FileCheck2} title="O trecho chegou ao modelo, mas a resposta errou" tone="teal"><p>Verifique como o modelo usou a evidência.</p></Panel>
  </Columns>,'A separação permite localizar o problema antes de alterar dados, recuperação ou prompt.',undefined,'2-9-3-por-que-separar-os-dois-fluxos'),
  page('2.2.5','Arquitetura consolidada do RAG','do RAG',<><Consolidated/><Note>O próximo módulo acompanha a extração e a organização de documentos. A busca é aprofundada a partir das representações.</Note></>,
    'Mostre como os dois fluxos se conectam pelo conhecimento publicado. Nem todo componente é necessário no baseline. O capítulo 3 trata da preparação e o 4 das representações e mecanismos de busca.'),
];
