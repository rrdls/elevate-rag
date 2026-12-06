import { Arrow, Card, Code, Figure, Matrix, Node, Pair, Quote, Rows, Track, Tracks } from '../Lesson';
import { Quiz } from '../Quiz';
import type { Lesson } from './types';

function slide(section: string, title: string, scene: Lesson['scene'], notes: string, refs: number[], lead = '', kind = 'lesson'): Lesson {
  return { module: 2, section, title, scene, notes, refs, lead, kind };
}

function Architecture() {
  return <Figure height={523} label="Pipeline de indexação e pipeline de consulta. O índice produzido na indexação é acessado pelo recuperador.">
    <rect x="2" y="2" width="1484" height="202" rx="21" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
    <rect x="2" y="286" width="1484" height="232" rx="21" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
    <text x="24" y="44" fill="#0F766E" fontWeight="700">Indexação · na preparação da base</text>
    <text x="24" y="329" fill="#0F766E" fontWeight="700">Consulta · a cada pergunta</text>
    <Node x={24} y={75} w={290} h={106} title="Fontes" subtitle="PDF · Markdown · APIs" />
    <Arrow d="M314 128 H361" />
    <Node x={373} y={75} w={305} h={106} title="Ingestão e parsing" subtitle="Extração e normalização" />
    <Arrow d="M678 128 H725" />
    <Node x={737} y={75} w={305} h={106} title="Registros" subtitle="Chunks + metadados" />
    <Arrow d="M1042 128 H1089" />
    <Node x={1101} y={75} w={358} h={106} title="Índice" subtitle="Lexical, vetorial ou híbrido" tone="teal" />
    <Arrow d="M1280 181 V246 H424 V358" auxiliary />
    <text x="889" y="235" textAnchor="middle" fill="#0F766E" fontSize="22" fontWeight="650">Índice consultado pelo recuperador</text>
    <Node x={24} y={370} w={214} h={114} title="Pergunta" />
    <Arrow d="M238 427 H281" />
    <Node x={293} y={370} w={257} h={114} title="Recuperação" subtitle="Trechos encontrados" tone="dark" />
    <Arrow d="M550 427 H593" />
    <Node x={605} y={370} w={267} h={114} title="Augmentação" subtitle="Contexto no prompt" />
    <Arrow d="M872 427 H915" />
    <Node x={927} y={370} w={209} h={114} title="Geração" subtitle="LLM" />
    <Arrow d="M1136 427 H1179" />
    <Node x={1191} y={370} w={268} h={114} title="Resposta" subtitle="Com referências" tone="teal" />
  </Figure>;
}

function QuerySequence() {
  const people = [[116, 'Usuário'],[418, 'Aplicação'],[737, 'Retriever'],[1047, 'Índice'],[1368, 'LLM']] as const;
  const events = [
    [116,418,114,'Pergunta sobre retry'],
    [418,737,166,'Buscar evidências'],
    [737,1047,218,'Consultar o índice'],
    [1047,737,270,'Trechos candidatos'],
    [737,418,322,'Trechos selecionados'],
    [418,1368,374,'Prompt com pergunta, trechos e instruções'],
    [1368,418,426,'Resposta gerada'],
    [418,116,478,'Resposta e fontes'],
  ] as const;
  return <Figure height={507} label="Sequência da consulta em oito mensagens entre usuário, aplicação, retriever, índice e LLM">
    {people.map(([x, title]) => <g key={title}>
      <Node x={x-105} y={0} w={210} h={60} title={title} tone={title==='Aplicação'?'dark':'neutral'} />
      <line x1={x} x2={x} y1="64" y2="495" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 7" />
    </g>)}
    {events.map(([from,to,y,text]) => <g key={text}>
      <Arrow d={`M${from} ${y} H${to+(from<to?-10:10)}`} auxiliary={from>to} />
      <rect x={(from+to-text.length*11)/2-5} y={y-34} width={text.length*11+10} height="29" fill="#FFFFFF" />
      <text x={(from+to)/2} y={y-10} textAnchor="middle" fill="#0F172A" fontSize="22">{text}</text>
    </g>)}
  </Figure>;
}

function Decision() {
  return <Figure height={502} label="Quatro perguntas de decisão levam a código ou SQL, fine-tuning, prompt, contexto direto ou RAG">
    {[
      ['Pode resolver de forma determinística?', 'Código, SQL ou API', true],
      ['O objetivo é adaptar o comportamento?', 'Prompting ou fine-tuning', true],
      ['Precisa de conhecimento externo?', 'LLM + prompt', false],
      ['O conteúdo é pequeno e já está disponível?', 'Contexto direto ou Long Context', true],
    ].map(([q, route, yes],i) => {
      const y=8+i*100;
      return <g key={String(q)}>
        <Node x={28} y={y} w={632} h={62} title={String(q)} />
        <Arrow d={`M660 ${y+31} H896`} />
        <text x="778" y={y+21} textAnchor="middle" fill="#475569" fontSize="23">{yes?'Sim':'Não'}</text>
        <Node x={909} y={y} w={548} h={62} title={String(route)} tone="blue" />
        <Arrow d={`M344 ${y+62} V${y+93}`} />
        <text x="365" y={y+88} fontSize="23" fill="#475569">{yes?'Não':'Sim'}</text>
      </g>;
    })}
    <Node x={28} y={408} w={632} h={82} title="Considere RAG" subtitle="Recuperação dinâmica de conhecimento" tone="teal" />
  </Figure>;
}

const approaches = ['RAG','Contexto direto / Long Context','Fine-tuning','Código ou consulta convencional'];
const challenge = [
  { prompt: 'Responder sobre 15.000 páginas internas atualizadas diariamente.', choices: approaches, correct: 0, why: 'A pergunta determina quais documentos atualizados precisam ser recuperados.' },
  { prompt: 'Resumir um contrato de 12 páginas enviado pelo usuário.', choices: approaches, correct: 1, why: 'O documento necessário já está disponível para a tarefa.' },
  { prompt: 'Classificar chamados por taxonomia corporativa após prompting insuficiente.', choices: approaches, correct: 2, why: 'A tarefa pede adaptação ao padrão de classificação.' },
  { prompt: 'Calcular os impostos de um pedido usando regras matemáticas conhecidas.', choices: approaches, correct: 3, why: 'O valor segue operações determinísticas.' },
  { prompt: 'Responder sobre decisões arquiteturais registradas em centenas de ADRs.', choices: approaches, correct: 0, why: 'Cada pergunta pode exigir um conjunto diferente de ADRs.' },
];
const retryQuestion = 'Qual é a política de retry do Payment Service?';
const files = [
  ['payment-service.md','Timeout de 5 s e até 3 tentativas'],
  ['inventory-service.md','Gestão e reserva de estoque'],
  ['payment-retry-policy.md','Intervalo de 2 s entre tentativas'],
  ['customer-api.md','Cadastro e autenticação'],
  ['payment-deployment.md','Implantação do serviço'],
] as const;

export const module2: Lesson[] = [
  { ...slide('2.1', 'O que é RAG?', <Figure height={446} label="Memória aprendida e documentos recuperados contribuem para uma resposta contextualizada">
    <Node x={44} y={105} w={355} h={110} title="Memória paramétrica" subtitle="Aprendida no treinamento" />
    <Node x={44} y={269} w={355} h={110} title="Memória externa" subtitle="Documentos e registros" tone="teal" />
    <Node x={477} y={269} w={312} h={110} title="Recuperação" subtitle="Evidências da consulta" tone="teal" />
    <Arrow d="M399 160 H1008 V203" />
    <Arrow d="M399 324 H464" />
    <Arrow d="M789 324 H842 V260 H895" />
    <Node x={908} y={214} w={200} h={100} title="Geração" tone="dark" />
    <Arrow d="M1108 264 H1170" />
    <Node x={1183} y={214} w={271} h={100} title="Resposta" subtitle="Contextualizada" tone="teal" />
    <text x="44" y="47" fontWeight="700" fill="#0F766E">Retrieval-Augmented Generation</text>
  </Figure>, 'RAG recupera conhecimento externo pertinente à consulta e o disponibiliza para a produção da resposta. O termo foi formalizado no trabalho de Lewis e colegas. Retome as duas fontes de conhecimento do primeiro módulo.', [12,182]),
    reference: {label:'Lewis et al. · NeurIPS 2020',url:'https://proceedings.neurips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html'} },
  slide('2.1.1', 'O que muda em relação ao LLM isolado', <Tracks>
    <Track label="LLM isolado" steps={['Pergunta','LLM','Resposta']} />
    <Track label="Com recuperação" steps={['Pergunta','Busca na base','Pergunta + trechos','LLM','Resposta com contexto']} active={2} />
  </Tracks>, 'Compare acesso à informação dinâmica, fontes privadas autorizadas, atualização do índice quando necessária e rastreabilidade via evidências. A pergunta também chega ao modelo por meio do prompt.', [15,17,19]),
  slide('2.1.2', 'O papel de cada componente', <Rows entries={[
    ['Busca vetorial','Uma opção para localizar evidências'], ['Banco vetorial','Armazena e busca vetores quando a arquitetura é vetorial'],
    ['Fine-tuning','Adapta o comportamento do modelo'], ['Contexto direto','Fornece conteúdo que a aplicação já tem em mãos'],
    ['RAG','Recupera conteúdo pertinente e usa o resultado para gerar a resposta']
  ]} />, 'Um sistema RAG também pode usar recuperação lexical, consultas estruturadas ou métodos híbridos. O padrão acrescenta responsabilidades à busca, montagem do contexto e geração.', [20,21,22,23]),
  slide('2.2', 'As três etapas do RAG', <Track steps={['Retrieval — recuperar evidências','Augmentation — montar a entrada','Generation — produzir a resposta']} active={0} />,
    'Avise que a consulta sobre retry atravessará as três etapas, e que será possível acompanhar cada informação até a resposta.', [25,27,28]),
  slide('2.2.1', 'Retrieval · quais trechos ajudam?', <><Quote>{retryQuestion}</Quote><div className="retrieval-doc-list">
    {files.map(([file,text],i) => <div key={file} className={i===0 || i===2 ? 'tone-teal' : 'tone-neutral'}><code>{file}</code><span>{text}</span><strong>{i===0 || i===2 ? 'Recuperado' : 'Fora da seleção'}</strong></div>)}
  </div></>, 'Os documentos de configuração e de política de tentativas fornecem evidência. Mostre que implantação e autenticação podem trazer termos parecidos e ainda assim ficar de fora. Recuperação pode usar consulta lexical, semântica, estruturada ou híbrida.', [36,38,39]),
  slide('2.2.2', 'Augmentation · o que entra no prompt?', <Rows entries={[
    ['Instruções','Use a documentação. Se faltar informação, declare a limitação.'],
    ['payment-service.md','Timeout de 5 s e máximo de 3 tentativas.'],
    ['payment-retry-policy.md','Intervalo de 2 s entre tentativas.'], ['Pergunta',retryQuestion]
  ]} active={0} />, 'Coloque instruções, evidências e pergunta na composição de entrada. Pode ser preciso selecionar, ordenar, eliminar duplicatas, identificar fontes e encaixar no orçamento do modelo.', [44,45,46]),
  slide('2.2.3', 'Generation · qual é a resposta?', <Pair>
    <Card label="Configuração do Payment Service" tone="teal"><Rows entries={[[ 'Máximo','3 tentativas' ], ['Intervalo','2 segundos'], ['Timeout','5 segundos']]} /></Card>
    <Card label="Fontes utilizadas"><p><code>payment-service.md</code></p><p><code>payment-retry-policy.md</code></p></Card>
  </Pair>, 'Peça que liguem cada número a um trecho da tela anterior. Explique por que uma resposta fundamentada pode incluir as fontes. O caso é fictício.', [49,50]),
  slide('2.2.4', 'Uma busca entrega o quê?', <Pair>
    <Card label="Busca tradicional"><Quote>Payment Service retry</Quote><p><code>payment-service.md</code></p><p><code>retry-policy.md</code></p><p><code>deployment.md</code></p></Card>
    <Card label="Aplicação RAG" tone="teal"><Quote>Qual é a política de retry?</Quote><p>Até 3 tentativas, com intervalo de 2 segundos e timeout de 5 segundos.</p><p className="study-micro">Com referências aos documentos usados.</p></Card>
  </Pair>, 'Compare uma lista de resultados a uma resposta sintetizada. Os resultados da busca ainda podem ser oferecidos ao usuário em uma aplicação RAG.', [53,54]),
  slide('2.3.1', 'Os dois pipelines da aplicação', <Architecture />,
    'A faixa superior prepara a base de forma agendada, manual ou reativa. A inferior executa a cada pergunta. A ligação tracejada é a consulta ao índice produzido acima.', [61,62]),
  slide('2.3.2', 'Como o documento vira um registro', <Tracks>
    <Track label="Preparar conteúdo" steps={['Fontes','Carregamento','Extração e normalização','Divisão em chunks']} />
    <Track label="Preparar busca" steps={['Chunks','Metadados','Representação opcional por embedding','Índice']} active={3} />
  </Tracks>, 'Diferencie loader e parser. Associe Text Splitter à divisão, Metadata Enrichment à origem/versão e Embedding Model à preparação opcional para busca semântica.', [65,66]),
  slide('2.3.2', 'Três registros de payment-service.md', <Matrix columns={['Seção original v2.1','ID do registro','Conteúdo associado']} rows={[
    ['Timeout','payment-001','Timeout padrão de 5 segundos.'],
    ['Retry','payment-002','Até 3 tentativas, com intervalo de 2 segundos.'],
    ['Circuit Breaker','payment-003','Ativado após 5 falhas consecutivas.'],
  ]} />, 'As três seções do mesmo Markdown originam três registros. Cada item mantém o serviço, a versão e a fonte. Para busca vetorial, também pode receber um embedding.', [70,72,75], 'Cada linha é uma unidade que pode ser recuperada.'),
  slide('2.3.2', 'O registro de retry', <Code lines={[
    '{', '  "id": "payment-002",', '  "content": "São permitidas até 3 tentativas, com intervalo de 2 segundos.",',
    '  "metadata": {', '    "service": "payment-service",', '    "version": "2.1",', '    "section": "Retry",', '    "source": "payment-service.md"', '  }', '}'
  ]} mark={[5,6,7,8]} />, 'Abra o registro. Mostre conteúdo indo ao contexto e metadados servindo à seleção, à localização da seção ou à referência. Este JSON é um exemplo fictício.', [74]),
  slide('2.3.3', 'O percurso de uma consulta', <QuerySequence />,
    'Acompanhe o usuário, a aplicação, o retriever, o índice e o LLM. Dentro da aplicação, destaque Query Handler, Context Builder, Prompt Builder e Response Handler. As setas tracejadas representam retornos no exemplo.', [78,80,81]),
  slide('2.3.4', 'Explore os dados em cada etapa', undefined,
    'Alternar as cinco etapas e apontar o dado que entra e o que sai. Este é um simulador de fluxo. O exemplo do módulo fundamenta 3 tentativas e 2 segundos.', [84], retryQuestion, 'query'),
  slide('2.3.5', 'As chamadas em tempo de consulta', <Code lines={[
    'def answer_question(question):','    documents = retriever.search(question)','    context = build_context(documents)',
    '    prompt = build_prompt(question=question, context=context)','    answer = llm.generate(prompt)','    return answer',
  ]} mark={[2,4,5]} />, 'Mostre quais linhas correspondem a Retrieval, Augmentation e Generation. As dependências são abstrações do exemplo original.', [87,88]),
  slide('2.3.5', 'As chamadas de preparação da base', <Code lines={[
    'def index_documents(source):','    documents = load_documents(source)','    chunks = split_documents(documents)',
    '    records = enrich_metadata(chunks)','    search_index.add(records)',
  ]} mark={[3,4,5]} />, 'A função altera o índice. A preparação específica do tipo de índice pode ser implementada dentro das dependências mostradas.', [89]),
  slide('2.3.6', 'Quando uma política muda', <><Tracks>
    <Track label="A fonte mudou" steps={['v2.1 · 3 tentativas, 2 s','Atualizar o documento','v2.2 · 5 tentativas, 3 s']} active={2} />
    <Track label="Processar e consultar" steps={['Reprocessar a alteração','Índice com v2.2','Próxima consulta','5 tentativas, 3 s']} active={3} />
  </Tracks><p className="study-micro">Indexação pode ser assíncrona. A consulta é sensível à latência.</p></>,
    'Compare frequência, entrada, saída e execução manual, agendada ou por eventos na indexação versus execução sob demanda na consulta. O novo estado vem do índice atualizado.', [92,95,96]),
  slide('2.3.7', 'Em que etapa a evidência se perde?', <Rows entries={[
    ['Fonte','Documento incorreto ou desatualizado'], ['Ingestão','O parser deixa uma informação de fora'], ['Indexação','O trecho fica mal organizado ou fragmentado'], ['Recuperação','O trecho certo não aparece'],
    ['Augmentation','A evidência é descartada ou mal organizada'], ['Geração','O modelo interpreta o contexto incorretamente']
  ]} />, 'Peça que a turma atribua um erro a uma etapa a partir de sua evidência. A qualidade depende do fluxo completo. A fonte já pode estar errada antes de entrar no sistema.', [101,103,104]),
  slide('2.4 · 2.4.4', 'Onde cada abordagem atua', <><Matrix columns={['Abordagem','Mecanismo','Como tratar fatos novos']} rows={[
    ['Fine-tuning','Ajusta parâmetros ou adiciona parâmetros treináveis','Pode exigir nova adaptação'],
    ['Long Context','Envia conteúdo já disponível em uma entrada longa','Atualiza a entrada'],
    ['RAG','Seleciona informação externa por consulta','Atualiza fonte e índice quando necessário'],
  ]} /><Track label="Exemplo de arquitetura combinada" steps={['Pergunta + documentação','Recuperador','Prompt com trechos','LLM adaptado','Formato corporativo']} active={3} /></>,
    'Recuperação dinâmica, janela extensa e especialização podem coexistir. Relacione mecanismo, alteração do modelo, finalidade e atualização. Mostre a pergunta entrando no prompt junto dos trechos.', [109,129,132,133]),
  slide('2.4.1', 'Adapte o comportamento do modelo', <Pair>
    <Card label="Chamado recebido"><Quote>O pagamento foi aprovado, mas o pedido permanece pendente.</Quote></Card>
    <Card label="Classificação na taxonomia interna" tone="teal"><Code lines={['{','  "category": "PAYMENT_INCONSISTENCY",','  "severity": "HIGH",','  "department": "PAYMENTS"','}']} /></Card>
  </Pair>, 'O fine-tuning pode ensinar um padrão de classificação com exemplos suficientes. Se uma política da documentação muda diariamente, isso coloca um problema diferente de atualização de fatos.', [114,116,117]),
  slide('2.4.2 · 2.4.3', 'Documento em mãos ou base para consultar?', <Figure height={485} label="Em Long Context, a pergunta e o documento completo entram no modelo. No RAG, a pergunta orienta o recuperador que consulta a coleção.">
    <text x="24" y="38" fill="#0F766E" fontWeight="700">Long Context</text>
    <Node x={24} y={62} w={371} h={72} title="Documento" subtitle="Arquitetura · 30 páginas" />
    <Node x={24} y={151} w={371} h={72} title="Pergunta" />
    <path d="M395 98 H474 V187 H395" stroke="#475569" fill="none" strokeWidth="3" />
    <Arrow d="M474 142 H720" />
    <Node x={737} y={91} w={365} h={102} title="LLM" subtitle="Documento inteiro + pergunta" />
    <Arrow d="M1102 142 H1165" />
    <Node x={1179} y={91} w={283} h={102} title="Análise" tone="teal" />
    <text x="24" y="277" fill="#0F766E" fontWeight="700">RAG</text>
    <Node x={24} y={299} w={371} h={72} title="20.000 documentos" />
    <Node x={24} y={394} w={371} h={72} title="Pergunta sobre o serviço" />
    <path d="M395 335 H474 V430 H395" stroke="#475569" fill="none" strokeWidth="3" />
    <Arrow d="M474 382 H560" />
    <Node x={576} y={331} w={329} h={102} title="Recuperador" subtitle="Seleciona trechos" tone="teal" />
    <Arrow d="M905 382 H958" />
    <Node x={974} y={331} w={204} h={102} title="LLM" subtitle="Trechos e pergunta" />
    <Arrow d="M1178 382 H1226" />
    <Node x={1242} y={331} w={220} h={102} title="Resposta" tone="teal" />
  </Figure>, 'Distingua a escala, a disponibilidade do conteúdo e o mecanismo de seleção. Use o documento de arquitetura completo e a base técnica fictícia de 20.000 documentos nos respectivos exemplos.', [121,122,127]),
  slide('2.5.1', 'Quando a recuperação agrega valor', <Rows entries={[
    ['Acesso','A informação necessária mora em fontes externas autorizadas.'], ['Escala e atualização','A coleção é grande ou muda frequentemente.'],
    ['Seleção','Cada consulta precisa de evidências diferentes.'], ['Rastro','A resposta precisa mostrar suas fontes.'],
    ['Especialização','O conteúdo é corporativo ou de domínio específico.']
  ]} />, 'RAG tem custo de indexação, atualização e recuperação. Escolha quando as condições dão valor a essas responsabilidades.', [136,139]),
  slide('2.5.2', 'Cálculo, consulta ou evidência documental?', <><Pair>
    <Card label="Desconto · cálculo determinístico"><Code lines={['def calculate_discount(amount, discount):','    return amount * (1 - discount)','calculate_discount(250, 0.15)  # 212.50']} /></Card>
    <Card label="Saldo · consulta parametrizada"><Code lines={['SELECT balance FROM accounts','WHERE customer_id = :customer_id;']} /><p>Parâmetro do exemplo: cliente 123.</p></Card>
  </Pair><Track label="Cancelamento depende de várias fontes" steps={['Pergunta sobre pagamento aprovado','Regras + cancelamento + estorno','Recuperar e combinar','Resposta com evidências']} active={2} /></>,
    'Mostre valor de R$ 212,50. O saldo atual do cliente vem de consulta convencional, que ainda pode fazer parte de um sistema mais amplo. A pergunta sobre cancelamento cai em várias fontes textuais.', [144,146,150,152,156,158]),
  slide('2.5.3', 'Escolha a abordagem pela tarefa', <Decision />,
    'Percorra a ordem da árvore. Em cada nó, peça um exemplo à turma. A árvore é uma heurística e o fluxo combinado anterior mostra que as técnicas também podem coexistir.', [161]),
  slide('2.5.4', 'Desafio de arquitetura', <Quiz questions={challenge} />,
    'Peça uma escolha por cenário antes de abrir o feedback. A taxonomia assume que prompting já foi insuficiente. Refaça o caminho na árvore quando houver divergência.', [163,164,165]),
  slide('2.6', 'Onde a seleção de evidências entra', <Matrix columns={['Área','Pergunta','Fontes']} rows={[
    ['Engenharia','Por que usamos Kafka nos pagamentos?','ADRs, APIs e código'],
    ['Atendimento','Em que condições posso pedir reembolso?','Políticas e manuais'],
    ['Conhecimento interno','Como solicitar acesso à produção?','Procedimentos internos'],
    ['Jurídico','Quais cláusulas definem responsabilidades?','Contratos e normas'],
    ['Pesquisa','Quais estudos avaliaram o método?','Artigos'],
    ['DevOps/SRE','O circuito de pagamentos continua aberto. Como agir?','Runbooks e incidentes']
  ]} />, 'Mantenha os seis casos em relação com o tipo de fonte. Em qual deles pode haver detalhe de versão ou restrição de acesso?', [168]),
  slide('2.3 · 2.6', 'Da base indexada à resposta', <Architecture />,
    'Recapitule os fluxos. Pergunte como transformar milhares de fontes em trechos recuperáveis. A resposta abre o módulo de ingestão, chunking e embeddings.', [172,173,178,182,186]),
];
