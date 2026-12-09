import {
  ArrowRight, BookOpen, BrainCircuit, Clock3, Database, FileCheck2, Files,
  FileText, Layers, ListChecks, ListFilter, MessageSquare, Network, PanelsTopLeft,
  ScanText, Search, ShieldAlert, SlidersHorizontal,
} from 'lucide-react';
import { IngestionFlow } from './Diagrams';
import { Columns, Demo, Diagram, Edge, Flow, Matrix, Node, Note, Panel, Quote } from './Primitives';
import { modulePages } from './Series';

const lessons = [
  ['2.1','O conceito de Retrieval-Augmented Generation','Conhecimento externo, geração aumentada por recuperação e fundamentação das respostas.',Network,
    '/capitulo-2#2-7-o-conceito-de-retrieval-augmented-generation', 'Como combinar o conhecimento aprendido pelo modelo com informações recuperadas de fontes externas.'],
  ['2.2','Os dois grandes fluxos de um sistema RAG','Preparação do conhecimento, recuperação de evidências e diagnóstico das etapas da arquitetura.',Database,
    '/capitulo-2#2-9-os-dois-grandes-fluxos-de-um-sistema-rag', 'A ingestão prepara o conhecimento. A consulta recupera evidências. Essa separação facilita a manutenção e o diagnóstico.'],
] as const;
const {opening,page} = modulePages(2,lessons,{});
const ingest = 'http://localhost:5173/laboratorio#ingestao';
const question = 'Qual é o prazo para devolução dos equipamentos corporativos após o desligamento?';
const policy = 'RH-OFFBOARDING-04';
const deadline = <><strong>cinco dias úteis</strong> após o <strong>encerramento do vínculo</strong></>;

function Definitions({entries}: {entries: readonly (readonly [string, string])[]}) {
  return <dl className="e-m2-definitions">
    {entries.map(([label, definition]) => <div key={label}><dt>{label}</dt><dd>{definition}</dd></div>)}
  </dl>;
}

function IndexedQuery() {
  return <Diagram height={382} label="A busca consulta o índice para recuperar candidatos. O ranking e a seleção levam ao contexto final.">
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
  return <Diagram height={408} label="O fluxo de ingestão publica conhecimento no índice. Durante a consulta, o retriever lê esse índice e a aplicação usa o contexto selecionado para montar o prompt e gerar resposta com citações.">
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
  page('2.1.1','Geração sem RAG','RAG',<>
    <Diagram height={140} label="A pergunta vai diretamente ao LLM, que gera a resposta.">
      <g transform="translate(0 -92)">
        <Node x={76} y={100} w={350} h={124} icon={MessageSquare} lines={['Pergunta']}/>
        <Edge d="M426 162 H556"/>
        <Node x={569} y={100} w={350} h={124} icon={BrainCircuit} lines={['LLM']} tone="dark"/>
        <Edge d="M919 162 H1049"/>
        <Node x={1062} y={100} w={350} h={124} icon={FileCheck2} lines={['Resposta']}/>
      </g>
    </Diagram>
    <Quote>{question}</Quote>
    <div className="e-m2-inline e-warn"><strong>Resposta hipotética</strong><span>“Os equipamentos devem ser devolvidos em até <strong>30 dias</strong> após o desligamento.” A política da empresa não foi consultada.</span></div>
    <Definitions entries={[
      ['Atualização','O treinamento pode não incluir mudanças recentes.'],
      ['Dados privados','O modelo pode desconhecer políticas internas.'],
      ['Fundamentação','Uma resposta plausível pode divergir da fonte.'],
    ]}/>
    <Note>Compreender a pergunta não significa conhecer a informação específica para respondê-la.</Note>
  </>,'Use a política fictícia para separar capacidade linguística de acesso a fatos. A geração direta pode bastar quando o prompt contém a informação ou a tarefa dispensa consulta externa.',
    'Na geração direta, o LLM usa o que aprendeu no treinamento e as informações do prompt, sem recuperação externa.','2-7-1-antes-de-rag'),
  page('2.1.2','Conhecimento paramétrico e não paramétrico','não paramétrico',<>
    <Columns>
      <Panel icon={BrainCircuit} title="Conhecimento paramétrico">
        <p>Codificado implicitamente nos pesos aprendidos durante o treinamento.</p>
        <p><strong>Exemplo</strong> · Padrões da linguagem e relações entre conceitos.</p>
      </Panel>
      <Panel icon={Database} title="Conhecimento não paramétrico" tone="teal">
        <p>Mantido em fontes externas que o sistema pode consultar durante a execução.</p>
        <p><strong>Exemplo</strong> · Política corporativa {policy}.</p>
      </Panel>
    </Columns>
    <Matrix headers={['Onde muda','Paramétrico','Não paramétrico']} rows={[
      ['Atualização','Ajuste dos pesos com treinamento','Atualização da fonte e da base pesquisável'],
    ]}/>
    <div className="e-m2-transition">
      <span>Política antiga <strong>10 dias úteis</strong></span><ArrowRight aria-hidden/><span>Política vigente <strong>5 dias úteis</strong></span>
      <small>Exemplo fictício · Atualização na fonte e na base</small>
    </div>
    <Note>RAG fornece conhecimento durante a inferência. Atualizar a base pode dispensar novo treinamento do LLM.</Note>
  </>,'Retome treinamento e inferência. Explique que os pesos não funcionam como registros explícitos de um banco. Na política fictícia, publique a nova versão da fonte na base pesquisável para recuperar o prazo atualizado.',
    'O LLM usa relações aprendidas durante o treinamento e pode receber informações externas durante a execução.'),
  page('2.1.3','Retrieval-Augmented Generation (RAG)','(RAG)',<>
    <Diagram height={350} label="A pergunta orienta a busca em fontes externas. O contexto recuperado e a pergunta se encontram no prompt final, que o LLM usa para gerar a resposta.">
      <Node x={191} y={15} w={314} h={83} icon={Database} lines={['Conhecimento','externo']}/>
      <Edge d="M348 98 V141" dashed/>
      <Node x={10} y={154} w={187} h={112} icon={MessageSquare} lines={['Pergunta']}/>
      <Edge d="M197 210 H230"/>
      <Node x={243} y={154} w={210} h={112} icon={Search} lines={['Retrieval']} tone="dark"/>
      <Edge d="M453 210 H486"/>
      <Node x={499} y={154} w={255} h={112} icon={Files} lines={['Contexto','recuperado']} tone="teal"/>
      <Edge d="M754 210 H787"/>
      <Node x={800} y={154} w={242} h={112} icon={PanelsTopLeft} lines={['Prompt','aumentado']}/>
      <Edge d="M1042 210 H1075"/>
      <Node x={1088} y={154} w={139} h={112} icon={BrainCircuit} lines={['LLM']} tone="dark"/>
      <Edge d="M1227 210 H1260"/>
      <Node x={1273} y={154} w={205} h={112} icon={FileCheck2} lines={['Resposta']} tone="teal"/>
      <Edge d="M103 266 V341 H921 V279" dashed/>
      <text x="514" y="327" className="e-svg-small" textAnchor="middle">A pergunta também entra no prompt</text>
    </Diagram>
    <div className="e-m2-acronym"><Definitions entries={[
      ['Retrieval · Recuperação','O retriever localiza informações potencialmente relevantes em fontes externas.'],
      ['Augmented · Aumentada','O contexto recuperado reúne as evidências que enriquecem o prompt.'],
      ['Generation · Geração','O generator (LLM) formula a resposta com a pergunta, as instruções e as evidências.'],
    ]}/></div>
    <Note>A recuperação fornece as evidências. A geração as usa para formular uma resposta.</Note>
  </>,'Mostre a arquitetura convencional de recuperação antes da geração, incluindo as duas entradas do prompt. RAG combina componentes e pode organizar essas etapas de outras formas.',
    'RAG é uma abordagem que combina recuperação de informações externas com geração por um modelo de linguagem.','2-7-2-com-rag'),
  page('2.1.4','De onde saiu o prazo de devolução?','prazo de devolução?',<>
    <Quote>{question}</Quote>
    <Columns columns={3}>
      <Panel icon={FileText} title="Trecho recuperado">
        <p><code>{policy}</code></p>
        <p>Todos os <strong>equipamentos corporativos</strong> deverão ser devolvidos em até {deadline}.</p>
      </Panel>
      <Panel icon={PanelsTopLeft} title="Prompt aumentado">
        <p><strong>Instruções</strong><br/>Use as evidências. Se forem insuficientes, informe a limitação.</p>
        <p><strong>Contexto</strong><br/>{policy} e o trecho completo à esquerda.</p>
        <p><strong>Pergunta</strong><br/>Qual é o prazo de devolução após o desligamento?</p>
      </Panel>
      <Panel icon={FileCheck2} title="Resposta" tone="teal">
        <p>Os <strong>equipamentos corporativos</strong> devem ser devolvidos em até {deadline}.</p>
        <p><strong>Fonte</strong> · {policy}</p>
      </Panel>
    </Columns>
    <Note>Política fictícia. A resposta preserva valor, unidade e condições da evidência, com referência à fonte.</Note>
  </>,'Mostre o trecho, o prompt enriquecido com a evidência e a resposta. Aponte a identidade da fonte, a unidade em dias úteis e o encerramento do vínculo como início da contagem.',
    undefined,'2-7-3-exemplo'),
  page('2.1.5','Grounding: o que sustenta a resposta?','sustenta a resposta?',<>
    <Quote><code>{policy}</code> · O prazo é de {deadline}.</Quote>
    <Columns columns={3}>
      <Panel icon={FileCheck2} title="Fundamentada" tone="teal">
        <p>“O prazo é de {deadline}.”</p><p>Preserva a evidência.</p>
      </Panel>
      <Panel icon={Clock3} title="Incorreta" tone="warn">
        <p>“O prazo é de <strong>cinco dias corridos</strong> após o desligamento.”</p><p>Altera a unidade do prazo.</p>
      </Panel>
      <Panel icon={ShieldAlert} title="Sem suporte" tone="warn">
        <p>“O prazo é de cinco dias úteis, <strong>mediante aprovação do gestor</strong>.”</p><p>Acrescenta uma condição.</p>
      </Panel>
    </Columns>
    <Definitions entries={[
      ['Groundedness · Fundamentação','A evidência sustenta a afirmação?'],
      ['Correção factual','A afirmação corresponde à referência vigente?'],
      ['Rastreabilidade','É possível verificar a origem da informação?'],
    ]}/>
    <Note>RAG pode reduzir alucinações. Verifique se a fonte citada sustenta a afirmação e indique quando a evidência for insuficiente.</Note>
  </>,'Uma resposta pode ser fiel a uma política antiga e errar sobre a regra vigente. Se faltar evidência, informe a limitação, responda só o que estiver sustentado ou recupere novamente.',
    'Grounding é fundamentar as afirmações do modelo em evidências de referência.'),
  page('2.1.6','Quando utilizar RAG?','RAG?',<>
    <Columns columns={3}>
      <Panel icon={Files} title="Contexto direto (Long Context)">
        <p>Envia os documentos ao LLM.</p><p><strong>Uso típico</strong> · Coleções que cabem no contexto.</p>
      </Panel>
      <Panel icon={Search} title="RAG" tone="teal">
        <p>Busca evidências sob demanda.</p><p><strong>Uso típico</strong> · Bases extensas, privadas, dinâmicas ou com exigência de referências.</p>
      </Panel>
      <Panel icon={SlidersHorizontal} title="Fine-Tuning">
        <p>Treinamento adicional que ajusta os pesos.</p><p><strong>Uso típico</strong> · Tarefas, formatos e comportamentos específicos.</p>
      </Panel>
    </Columns>
    <div className="e-m2-transition">
      <span>Base completa <strong>10.000.000 tokens</strong><small>10.000 documentos × 1.000 tokens</small></span>
      <ArrowRight aria-hidden/>
      <span>Trechos recuperados <strong>2.000 tokens</strong><small>5 chunks × 400 tokens · Exemplo hipotético</small></span>
    </div>
    <Definitions entries={[
      ['Benefícios do RAG','Acesso a fontes atualizadas, seleção contextual e rastreabilidade.'],
      ['Limitações do RAG','Depende das fontes e do pipeline. Pode adicionar custo e latência.'],
      ['Prompt Engineering','Organiza instruções, exemplos e contexto. Pode combinar com as três abordagens.'],
    ]}/>
    <Note>As abordagens podem se complementar. Com RAG, os trechos selecionados precisam cobrir a pergunta.</Note>
  </>,'Compare requisitos de escala, atualização e referências. Os números ilustram a redução de volume ao selecionar trechos da base, sem pressupor redução financeira proporcional ou preservação automática da qualidade.',
    'Compare onde está o conhecimento, como ele muda e quando é preciso citar fontes.'),
  page('2.2.1','Dois fluxos de um sistema RAG','sistema RAG',<>
    <Columns>
      <Panel icon={Database} title="Offline · Ingestão" tone="teal">
        <p>Obtém, prepara, representa e publica informações para recuperação posterior.</p>
        <p className="e-m2-path">Fontes <ArrowRight aria-hidden/> Preparação <ArrowRight aria-hidden/> Base pesquisável</p>
        <p><strong>Quando</strong> · Entrada, atualização, sincronização ou reconstrução da base.</p>
      </Panel>
      <Panel icon={Search} title="Online · Consulta">
        <p>Interpreta a pergunta, recupera e seleciona evidências e gera a resposta.</p>
        <p className="e-m2-path">Pergunta <ArrowRight aria-hidden/> Recuperação <ArrowRight aria-hidden/> Resposta</p>
        <p><strong>Quando</strong> · Durante o atendimento da consulta.</p>
      </Panel>
    </Columns>
    <Definitions entries={[
      ['Reutilização','Uma base preparada atende várias consultas.'],
      ['Eficiência','Evita repetir a ingestão a cada pergunta.'],
      ['Atualização','A base pode evoluir de forma independente do LLM.'],
      ['Diagnóstico','Ajuda a localizar falhas de preparação ou consulta.'],
    ]}/>
    <Note>Offline e online descrevem responsabilidades. A ingestão pode usar fontes remotas e executar continuamente.</Note>
  </>,'A saída da ingestão é a base pesquisável usada pelo fluxo online. Explique por que as duas etapas podem evoluir e executar em ritmos distintos.'),
  page('2.2.2','Ingestão: preparar e publicar conhecimento','publicar conhecimento',<>
    <IngestionFlow/>
    <div className="e-m2-tables"><Matrix headers={['Etapa','Responsabilidade']} rows={[
      ['Fontes e loading','Acessar e carregar as informações originais.'],
      ['Parsing','Interpretar o formato e extrair o conteúdo.'],
      ['Limpeza e normalização','Corrigir ruídos e padronizar o conteúdo preservando o significado.'],
      ['Chunking','Dividir o conteúdo em unidades de recuperação.'],
      ['Metadados','Preservar identidade, origem, estrutura e versão.'],
      ['Representação','Produzir formatos pesquisáveis, como termos ou embeddings.'],
      ['Indexação e publicação','Organizar as representações e disponibilizar os registros para consulta.'],
    ]}/></div>
    <Note>Carregar o arquivo é só o primeiro passo. Uma tabela corrompida ou uma regra fragmentada pode comprometer a busca.</Note>
  </>,'Use a política de desligamento como exemplo: PDF, texto extraído, trecho sobre devolução e registro pesquisável. Aponte origem, identidade e atualização na publicação.',
    'Ingestão transforma fontes em unidades de conhecimento organizadas e disponíveis para recuperação.','2-9-1-fluxo-de-ingestao'),
  page('2.2.3','Fonte, Knowledge Store e índice','Knowledge Store e índice',<>
    <Columns columns={3}>
      <Panel icon={FileText} title="Fonte original">
        <p>Mantém o conteúdo original em PDF, wiki, sistema ou banco.</p>
        <p><strong>Exemplo</strong> · politica-desligamento.pdf</p>
      </Panel>
      <Panel icon={Database} title="Knowledge Store" tone="teal">
        <p>Armazena os registros preparados.</p>
        <p><code>chunk-002</code> de {policy}<br/><strong>Texto</strong> · Até cinco dias úteis<br/><strong>Metadados</strong> · Origem, seção e versão</p>
      </Panel>
      <Panel icon={Search} title="Índice" tone="blue">
        <p>Organiza representações para localizar registros.</p>
        <p><strong>Lexical</strong> · Associa termos a registros.<br/><strong>Vetorial</strong> · Organiza embeddings.</p>
      </Panel>
    </Columns>
    <div className="e-m2-store-flows">
      <div className="e-m2-inline e-teal"><strong>Preparação</strong><span>Fonte → Preparar e publicar → Store e índice</span></div>
      <div className="e-m2-inline e-blue"><strong>Recuperação</strong><span>Consulta → Índice → Registros → Evidência</span></div>
    </div>
    <Definitions entries={[
      ['Mecanismos de busca','Lexical usa termos. Vetorial usa embeddings. Híbrida combina sinais. Estruturada consulta registros diretamente.'],
      ['Modelo de embedding e LLM','O modelo de embedding gera vetores aprendidos para busca. O LLM usa as evidências para responder.'],
    ]}/>
    <Note>Store e índice podem compartilhar o mesmo sistema. RAG admite recuperação sem embeddings ou banco vetorial.</Note>
  </>,'Diferencie o conjunto de informações de referência, onde os registros são mantidos e como são localizados. Use o exemplo lógico de registro, pois o armazenamento e o índice não precisam ficar em bancos separados.',
    'A base de conhecimento (Knowledge Base) é o conjunto organizado de informações de referência do sistema.'),
  page('2.2.4','Preparar é diferente de consultar','de consultar',<>
    <Demo title="Prévia e publicação" task="Envie um arquivo de ensaio e gere a prévia. Confira os chunks antes de usar Publicar no índice." observation="O arquivo só fica pesquisável depois de publicado." limit="A publicação muda o índice local. Use um arquivo de ensaio adequado para demonstração." href={ingest}/>
    <Flow label="Estados do documento no laboratório" steps={[
      {icon:Files,title:'Arquivo carregado',description:'Original disponível. Ainda fora da busca.'},
      {icon:ScanText,title:'Prévia processada',description:'Texto, chunks e metadados visíveis. Ainda fora da busca.'},
      {icon:Database,title:'Conteúdo publicado',description:'Registros disponíveis para recuperação.',tone:'teal'},
    ]}/>
    <Note>Confira regras, valores e condições na prévia. Após publicar, faça uma busca para verificar o documento.</Note>
  </>,'Use um arquivo de ensaio. Mostre o que já se pode inspecionar na prévia e execute uma consulta de verificação após publicar. A existência de uma prévia é uma escolha do laboratório.',
    undefined,'2-9-1-fluxo-de-ingestao'),
  page('2.2.5','Consulta: dos candidatos ao contexto final','ao contexto final',<>
    <IndexedQuery/>
    <Definitions entries={[
      ['Query','Representa a necessidade de informação.'],
      ['Processamento','Prepara a consulta e suas restrições.'],
      ['Busca / retriever','Localiza informações potencialmente relevantes.'],
      ['Candidatos','Resultados disponíveis para refinamento.'],
      ['Ranking / reranking','Ordenação e reavaliação opcional da ordem.'],
      ['Seleção','Escolhe as evidências úteis e suficientes.'],
      ['Contexto final','Reúne as informações destinadas ao prompt.'],
    ]}/>
    <p className="e-secondary e-m2-example"><strong>Exemplo fictício</strong> · Prazo → Política de desligamento · Entrega → Checklist de devolução · Credenciais → Guia de acessos</p>
    <Note>Para responder ao prazo, use a política. Inclua o checklist se a pergunta pedir a entrega. Respeite o orçamento de contexto.</Note>
  </>,'Apresente os três candidatos: política de desligamento, checklist de devolução e guia de acessos. A política responde ao prazo. A mudança na pergunta muda quais trechos são úteis.',
    'A consulta seleciona evidências para a geração da resposta.','2-9-2-fluxo-de-consulta'),
  page('2.2.6','Localize a falha por etapa','por etapa',<>
    <Columns>
      <Panel icon={Files} title="Ingestão">
        <p>A política existe na fonte, mas ficou fora da base pesquisável ou foi preparada incorretamente.</p>
        <p><strong>Investigue</strong> · Loading, parsing, chunking e indexação.</p>
      </Panel>
      <Panel icon={Search} title="Recuperação" tone="blue">
        <p>A política está na base. A busca trouxe o guia de acessos e deixou a política fora dos candidatos.</p>
        <p><strong>Investigue</strong> · Processamento, filtros e mecanismos de busca.</p>
      </Panel>
      <Panel icon={ListFilter} title="Seleção" tone="blue">
        <p>A política entrou no pool, mas foi descartada antes de chegar ao prompt.</p>
        <p><strong>Investigue</strong> · Ranking, reranking, cortes, orçamento e seleção.</p>
      </Panel>
      <Panel icon={FileCheck2} title="Geração" tone="teal">
        <p>A fonte dizia <strong>cinco dias úteis</strong>. A resposta trocou por <strong>cinco dias corridos</strong>.</p>
        <p><strong>Investigue</strong> · Montagem do prompt, instruções e uso da evidência.</p>
      </Panel>
    </Columns>
    <Note>Identifique a primeira etapa em que a informação foi perdida, alterada ou utilizada incorretamente.</Note>
  </>,'Compare o mesmo documento ao longo da execução. Verifique se existe na base, entrou nos candidatos, chegou ao prompt e sustentou a resposta.',
    'Uma resposta incorreta pode ter origem na preparação, na recuperação, na seleção ou na geração.','2-9-3-por-que-separar-os-dois-fluxos'),
  page('2.2.7','Arquitetura consolidada do RAG','do RAG',<>
    <Consolidated/>
    <Definitions entries={[
      ['M03 · Ingestão','Preparação e organização.'],
      ['M04 · Busca','Representação e busca.'],
      ['M05 · Retrieval','Recuperação, refinamento e seleção.'],
      ['M06 · Estratégias','Arquiteturas avançadas.'],
      ['M07 · Avaliação','Medição e melhoria.'],
    ]}/>
    <p className="e-secondary e-m2-example"><strong>Cuidados</strong> · Respeite permissões. Use conteúdo recuperado como evidência, siga as instruções do sistema e cite as fontes usadas.</p>
    <Note>A qualidade depende da preparação das fontes, da recuperação e do uso correto das evidências pelo modelo.</Note>
  </>,'Mostre a ligação entre o conhecimento publicado e a recuperação e a passagem da pergunta ao prompt aumentado. Uma arquitetura simples pode começar com poucos componentes e evoluir conforme os requisitos.'),
];
