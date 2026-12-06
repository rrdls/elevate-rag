import {
  ArrowRight, BookOpen, BrainCircuit, Braces, CircleHelp, Clock3, Code2,
  Coins, Database, ExternalLink, FileCheck2, FileQuestion, FileSearch, Files, FileText,
  Fingerprint, GitBranch, GraduationCap, History, Layers, ListChecks, MessageSquare, Network,
  PanelsTopLeft, ScanText, Search, ShieldAlert, SlidersHorizontal, TextCursor, type LucideIcon,
  UserRound, UsersRound, Wrench,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { AttentionIllustration, Autoregression, DocumentIllustration, FluencyAndEvidence, Plausibility, PromptEvidence, Tradeoff, TrainAndInfer } from './Diagrams';
import { ContextLab, TokenLab } from './Labs';
import { Bars, Columns, Flow, Items, Note, Panel, Quote } from './Primitives';
import type { CoursePage, CourseSlide } from './types';
import { module02 } from './module-02';
import { module03 } from './module-03';
import { module04 } from './module-04';
import { module05 } from './module-05';
import { module06 } from './module-06';
import { module07 } from './module-07';

const base = 'http://localhost:5173/gravacao/capitulo-1';
const lessons = [
  ['1.1','O que é um Large Language Model','Definição, treinamento, tokens e geração de respostas.',BrainCircuit,'1-1-o-que-e-um-large-language-model'],
  ['1.2','Contexto, histórico e custos','Dimensionamento do contexto, custo, latência e relevância.',PanelsTopLeft,'1-2-contexto-historico-e-custos'],
  ['1.3','Alucinações, evidência e rastreabilidade','Causas de erro e origem das afirmações.',ShieldAlert,'1-3-alucinacoes-evidencia-e-rastreabilidade'],
] as const;

const modules: readonly (readonly [string, LucideIcon])[] = [
  ['Fundamentos de LLMs',BrainCircuit], ['Arquitetura RAG: do contexto à resposta',Network],
  ['Ingestão, Parsing e Chunking',Files], ['Embeddings, representação e mecanismos de busca',Database],
  ['Retrieval e Estratégias de Recuperação',Search], ['Avaliação de Sistemas RAG',ListChecks],
  ['Arquiteturas Avançadas de RAG',Layers],
];

const asset = (name: string) => `${import.meta.env.BASE_URL}elevate/${name}`;
function Cover() {
  return <div className="e-cover">
    <span className="e-kicker">Aula do Elevate</span>
    <p className="e-cover-title">Retrieval-Augmented<br/><em>Generation</em></p>
    <p className="e-cover-description">Fundamentos de LLMs e arquitetura RAG</p>
    <div className="e-author"><strong>Renato Ramos</strong><span>Pesquisador de Inteligência Artificial</span></div>
    <div className="e-logo"><img src={asset('tech-leads-club.png')} alt="Tech Leads Club" width="643" height="122"/></div>
  </div>;
}

function Profile() {
  return <div className="profile-layout e-profile">
    <div className="profile-copy">
      <span className="e-kicker">Sobre mim</span>
      <p className="e-profile-name">Renato <em>Ramos</em></p>
      <p className="e-profile-role">Pesquisador de Inteligência Artificial</p>
      <div className="profile-affiliation"><GraduationCap size={34} aria-hidden/><span>Mestrando em Ciência da Computação<br/><strong>Universidade Federal de Santa Catarina (UFSC)</strong></span></div>
      <div className="profile-affiliation"><Braces size={33} aria-hidden/><span>Processamento de Linguagem Natural (PLN)<br/><strong>Grandes modelos de linguagem (LLMs)</strong></span></div>
      <div className="profile-affiliation"><UsersRound size={33} aria-hidden/><span>Integrante do grupo de IA <strong>· Tech Leads Club</strong></span></div>
      <a className="profile-linkedin" href="https://www.linkedin.com/in/rrdls/" target="_blank" rel="noreferrer"><ExternalLink size={25} aria-hidden/>linkedin.com/in/rrdls</a>
    </div>
    <div className="e-portrait"><img src={asset('instructor.png')} alt="Retrato de Renato Ramos" width="400" height="400"/></div>
  </div>;
}

function Agenda() {
  return <ol className="e-agenda">{modules.map(([title,Icon],i) => {
    const loaded = deck.some(slide => (slide.module ?? 1) === i+1);
    const content = <><span>{String(i+1).padStart(2,'0')}</span><Icon size={30} strokeWidth={1.65} aria-hidden/><strong>{title}</strong>{loaded&&<ArrowRight size={27} aria-hidden/>}</>;
    return <li key={title}>{loaded ? <a href={i===0?"#slide=4":`#modulo=${i+1}`}>{content}</a> : <div>{content}</div>}</li>;
  })}</ol>;
}

function ModuleOpening() {
  return <div className="e-opening">
    <p className="e-kicker"><BookOpen size={28} aria-hidden/> Módulo 01</p>
    <p className="e-opening-title">Fundamentos de <em>LLMs</em></p>
    <p className="e-opening-lead">Como o modelo usa padrões aprendidos e o contexto atual para gerar uma resposta token a token.</p>
    <div className="e-lesson-index">{lessons.map(([number,title,description,Icon],i)=>
      <a key={number} href={`#slide=${moduleStarts[i]}`}><Icon size={36} aria-hidden/><span><strong>{number} {title}</strong><small>{description}</small></span><ArrowRight size={27} aria-hidden/></a>
    )}</div>
  </div>;
}

export const opening: CoursePage[] = [
  {title:'Retrieval-Augmented Generation',layout:'cover',body:<Cover/>,notes:'Apresente a trilha de RAG do Elevate.'},
  {title:'Renato Ramos',layout:'profile',body:<Profile/>,notes:'Apresente sua atuação em PLN, LLMs e no grupo de IA do Tech Leads Club.'},
  {title:'Percurso do curso',accent:'curso',layout:'index',body:<Agenda/>,notes:'Mostre a ordem dos sete módulos do percurso. Esta apresentação acompanha o primeiro.'},
  {title:'Fundamentos de LLMs',layout:'opening',body:<ModuleOpening/>,source:base,notes:'O primeiro módulo reúne três aulas: modelo e geração, contexto e orçamento, alucinações e rastreabilidade.'},
];

const sourceSlug = (title:string) => title.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const sourceTitles: Record<string,string> = {
  '1.1.1':'Treinamento e inferência', '1.1.2':'Tokens e tokenização', '1.1.3':'Predição do próximo token',
  '1.2.1':'Uma janela finita para cada chamada', '1.2.2':'O que pode entrar no contexto?', '1.2.3':'Limite de tokens e reserva para a resposta',
  '1.2.3.1':'Custo','1.2.3.2':'Latência','1.2.3.3':'Qualidade','1.2.4':'Equilíbrio entre custo, latência e qualidade',
  '1.3.1':'Uma resposta plausível pode não ter suporte','1.3.2':'Ausência de informação','1.3.3':'Contexto insuficiente',
  '1.3.4':'Ambiguidade','1.3.5':'Conflito entre informações','1.3.6':'Instruções ajudam, mas não criam evidência','1.3.7':'Rastreabilidade: de onde veio a afirmação?',
};

function page(section: string, title: string, accent: string, body: ReactNode, notes: string, lead?: string): CoursePage {
  const lesson = lessons.find(([s]) => section===s || section.startsWith(s+'.'));
  const firstSection = section.split(' ')[0];
  const specificTitle = sourceTitles[firstSection];
  const sectionHash = specificTitle ? '/' + sourceSlug(firstSection + ' ' + specificTitle) : '';
  return { section, title, accent, body, notes, lead, source: lesson ? `${base}#${lesson[4]}${sectionHash}` : base };
}

const tokenCandidates = [['Brasília',92],['São',3],['Rio',2],['uma',1],['outros',2]] as const;
const question = 'Qual é a política ACME-RH-482 sobre viagens internacionais?';

const moduleOne: CoursePage[] = [
  page('1.1','O que é um Large Language Model','Large Language Model',<>
    <Quote>Modelo treinado com grandes volumes de texto para aprender padrões de linguagem.</Quote>
    <Columns>
      <Panel icon={BrainCircuit} title="“Grande” em quê?" tone="teal"><Items items={[{icon:Database,text:'Dados'},{icon:SlidersHorizontal,text:'Parâmetros'},{icon:Code2,text:'Computação'}]}/></Panel>
      <Panel icon={BookOpen} title="Processamento de Linguagem Natural"><p>Como computadores processam e geram linguagem humana.</p></Panel>
    </Columns>
  </>,'Comece pela definição da apresentação da seção. Aponte os três aspectos de escala e situe LLMs no PLN.'),
  page('1.1','2017 · Transformer','Transformer',<>
    <div className="e-feature">
      <AttentionIllustration/>
      <div><h3>Arquitetura baseada em atenção</h3><p>Base para muitos LLMs.</p>
        <a href="https://arxiv.org/abs/1706.03762" target="_blank" rel="noreferrer">Attention Is All You Need · Vaswani e colaboradores <ExternalLink size={24} aria-hidden/></a></div>
    </div>
    <Note>PLN e atenção já existiam antes.</Note>
  </>,'Apresente o marco de 2017 como no material de gravação. O crédito em tela leva ao artigo citado no site.'),
  page('1.1','O que um LLM permite fazer?','permite fazer?',<Columns columns={3}>
    <Panel icon={FileSearch} title="Trabalhar com informação"><Items items={[{icon:CircleHelp,text:'Responder perguntas'},{icon:FileText,text:'Resumir documentos'},{icon:BookOpen,text:'Explicar conceitos'}]}/></Panel>
    <Panel icon={ScanText} title="Transformar e organizar texto" tone="blue"><Items items={[{icon:MessageSquare,text:'Traduzir textos'},{icon:ScanText,text:'Extrair informações'},{icon:Layers,text:'Classificar textos'}]}/></Panel>
    <Panel icon={MessageSquare} title="Produzir e interagir" tone="teal"><Items items={[{icon:Code2,text:'Escrever código'},{icon:TextCursor,text:'Produzir em diferentes estilos'},{icon:UsersRound,text:'Manter uma conversa'}]}/></Panel>
  </Columns>,'Percorra os três grupos e os nove exemplos do resumo de 1.1.'),
  page('1.1.1','Treinamento e inferência','inferência',<><TrainAndInfer/><Note>Enviar informação em um prompt é parte da inferência. Os parâmetros continuam os do modelo treinado.</Note></>,
    'Compare as duas faixas. No treinamento, os parâmetros mudam para aprender padrões. Na inferência, o modelo já treinado usa esses parâmetros para produzir a resposta. Retome por que isso importa para dados privados e atualizados.'),
  page('1.1.2','Tokens e tokenização','tokenização',<>
    <div className="e-tokenization"><Quote>processamento de linguagem</Quote><ArrowRight size={42} aria-hidden/><div>{['process','amento',' de',' linguagem'].map(value=><code key={value}>{JSON.stringify(value)}</code>)}<span>Exemplo ilustrativo · os espaços fazem parte dos tokens</span></div></div>
    <Columns>
      <Panel icon={ScanText} title="O tokenizer" tone="teal"><p>Divide o texto em tokens e associa cada um a um ID numérico.</p><p><strong>3 palavras, 4 tokens</strong> nesta divisão ilustrativa.</p></Panel>
      <Panel icon={TextCursor} title="O que pode ser um token?"><div className="e-terms">{['Palavra inteira','Trecho de palavra','Pontuação','Espaço ou sequência de caracteres','Símbolo','Parte de código'].map(t=><span key={t}>{t}</span>)}</div></Panel>
    </Columns>
    <Note>A divisão depende do tokenizer.</Note>
  </>,'Aponte onde entram os espaços. O site não atribui IDs específicos a esse exemplo. O ponto é a associação de cada recorte a um ID, com uma quantidade de tokens diferente da de palavras.'),
  page('1.1.3','Predição do próximo token','próximo token',<>
    <Quote>A capital do Brasil é</Quote>
    <Columns>
      <Panel icon={ListChecks} title="Candidatos para a continuação" tone="teal"><Bars values={tokenCandidates}/></Panel>
      <Panel icon={BrainCircuit} title="Estimativa e escolha"><p>O modelo usa o contexto atual para estimar possíveis próximos tokens.</p><p>A estratégia pode escolher o mais provável ou amostrar.</p></Panel>
    </Columns>
    <Note>92% indica uma continuação provável neste exemplo, e não certeza factual. “Outros” reúne os candidatos não listados.</Note>
  </>,'Mostre os cinco valores hipotéticos da fonte. Diferencie probabilidade de continuação de certeza factual. Um token pode ser palavra, trecho de palavra ou pontuação.'),
  page('1.1.3','Um token atualiza o contexto seguinte','contexto seguinte',<><Autoregression/><Note>O exemplo acrescenta “Brasília” e depois “.”. O ponto final, por si só, não determina a parada.</Note></>,
    'Percorra o ciclo autorregressivo e siga a seta de retorno ao contexto. Uma geração real pode parar por marcador de fim ou por limite configurado.'),
  page('1.1.3','Uma resposta, um token por vez','token por vez',<TokenLab/>,
    'Demonstração associada à seção na página da aula. Avance e mostre como a pergunta do usuário e os tokens já gerados formam o contexto de cada nova previsão. O exercício é predefinido.'),
  page('1.2.1 · 1.2.2','Uma janela finita por chamada','janela finita',<>
    <Columns>
      <Panel icon={PanelsTopLeft} title="O que pode entrar no contexto?" tone="teal"><Items items={[
        {icon:ListChecks,text:'Instruções de sistema'},{icon:UserRound,text:'Prompt do usuário'},
        {icon:History,text:'Histórico da conversa'},{icon:BookOpen,text:'Exemplos'},
      ]}/></Panel>
      <Panel icon={Layers} title="Outras partes da mesma chamada"><Items items={[
        {icon:Files,text:'Documentos'},{icon:Wrench,text:'Resultados de ferramentas'},
        {icon:Search,text:'Dados recuperados de sistemas externos'},{icon:TextCursor,text:'Parte da resposta em geração'},
      ]}/></Panel>
    </Columns>
    <Note>Entrada e reserva precisam caber nos limites aplicáveis. Os detalhes variam conforme o modelo e a API.</Note>
  </>,'Na gravação, 1.2.2 integra a apresentação de 1.2.1. Liste as oito fontes e explique que alguns sistemas compartilham um limite total, enquanto outros têm limites relacionados.','A janela limita quantos tokens cabem em uma chamada.'),
  page('1.2.3','Limite de tokens e reserva para a resposta','reserva para a resposta',<ContextLab/>,
    'Mostre custo, latência e qualidade como os três impactos examinados a seguir. No estado inicial são 20.000 tokens, incluindo 2.500 reservados. Mova o controle de documentos acima e abaixo de 12.000.','Entrada + espaço reservado para a resposta ≤ limite de tokens.'),
  page('1.2.3.1','Custo · o total de uma chamada','uma chamada',<Columns>
    <Panel icon={Coins} title="Exemplo de consumo">
      <dl className="e-metrics">{[['System prompt','500'],['Histórico','2.000'],['Documentos','10.000'],['Pergunta','100'],['Resposta','1.500']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </Panel>
    <Panel icon={ListChecks} title="Total hipotético" tone="teal"><p className="e-big-value">14.100 tokens</p><p>12.600 de entrada + 1.500 de saída.</p><p>As tarifas de entrada e saída podem ser diferentes.</p></Panel>
  </Columns>, 'Entrada e saída são processadas e muitas APIs cobram pelo consumo. Este exemplo calcula tokens, sem aplicar um preço de API.'),
  page('1.2.3.1','Custo · mesmo resultado, contextos diferentes','contextos diferentes',<>
    <Columns>
      <Panel icon={Files} title="Aplicação A"><p className="e-big-value">200 páginas</p><p>Enviadas em todas as perguntas.</p></Panel>
      <Panel icon={Search} title="Aplicação B" tone="teal"><p className="e-big-value">3 trechos</p><p>Selecionados antes de chamar o LLM.</p></Panel>
    </Columns>
    <Note>Se ambas respondem corretamente, B pode ser mais eficiente. Avalie também o custo da busca.</Note>
  </>,'Compare as duas formas de montar contexto preservando a condição da fonte: ambas precisam responder corretamente.'),
  page('1.2.3.2','Latência ao longo da resposta','resposta',<>
    <Flow label="Latência ao longo da resposta" steps={[
      {icon:MessageSquare,title:'Receber pergunta'},{icon:Files,title:'Preparar contexto'},{icon:BrainCircuit,title:'Chamar modelo',tone:'dark'},
      {icon:TextCursor,title:'Gerar tokens'},{icon:FileCheck2,title:'Retornar resposta',tone:'teal'},
    ]}/>
    <Note>Mais contexto ou uma resposta maior pode aumentar o tempo. Meça o fluxo na aplicação real.</Note>
  </>,'O tempo depende do modelo, da infraestrutura e da implementação. Em uma aplicação interativa, alguns segundos a mais podem afetar a experiência. As caixas mostram etapas, sem representar duração.'),
  page('1.2.3.3','Qualidade · selecione o contexto suficiente','contexto suficiente',<>
    <Quote>Qual é o prazo para solicitar reembolso de viagem internacional?</Quote>
    <Columns>
      <Panel icon={FileCheck2} title="Pode responder à pergunta" tone="teal"><p>Documento 1 · Política de viagens</p><DocumentIllustration/></Panel>
      <Panel icon={Files} title="Outros documentos da base">
        <p>Manual de benefícios, política de férias, manual de segurança, catálogo de equipamentos e política de contratação.</p><p>… 500 · Relatório financeiro antigo.</p>
      </Panel>
    </Columns>
    <Note>Preserve as regras, condições e exceções que mudam a resposta.</Note>
  </>,'Explique por que informação desnecessária, repetida ou conflitante pode atrapalhar apesar de caber na janela. A política de viagens é o trecho potencialmente relevante.'),
  page('1.2.4','Equilíbrio entre custo, latência e qualidade','qualidade',<><Tradeoff/><Note>Reduzir custo ou tempo só faz sentido se a resposta continuar atendendo à tarefa.</Note></>,
    'Apresente o gráfico como relação de compromisso entre objetivos. O site não fornece uma fórmula nem promete que métricas sempre crescem juntas.'),
  page('1.3.1','Uma resposta plausível pode não ter suporte','suporte',<>
    <Quote>{question}</Quote>
    <Columns>
      <Panel icon={MessageSquare} title="Resposta hipotética, sem acesso à fonte" tone="warn"><p>Viagens internacionais precisam de aprovação do gestor e do departamento financeiro com antecedência mínima de <strong>15 dias</strong>.</p></Panel>
      <Panel icon={FileQuestion} title="Por que parece convincente?"><Items items={[{icon:TextCursor,text:'Vocabulário corporativo'},{icon:ListChecks,text:'Processo razoável'},{icon:Fingerprint,text:'Detalhes específicos'},{icon:FileText,text:'Estrutura coerente'}]}/></Panel>
    </Columns>
    <Note>Exemplo fictício. A política ACME-RH-482 pode nem existir.</Note>
  </>,'Use a resposta hipotética com as duas aprovações e 15 dias. Peça que a turma identifique o que precisaria consultar para verificar a resposta.','Alucinação: afirmação plausível sem suporte factual adequado.'),
  page('1.3.1','O que a pergunta já pressupõe?','pressupõe?',<>
    <Quote>Segundo a política ACME-RH-482, qual é o prazo para…</Quote>
    <Columns columns={3}>
      <Panel icon={FileQuestion} title="Existência"><p>A política existe.</p></Panel>
      <Panel icon={ListChecks} title="Regra"><p>A política possui uma regra para o caso.</p></Panel>
      <Panel icon={Clock3} title="Prazo" tone="warn"><p>Existe algum prazo aplicável.</p></Panel>
    </Columns>
    <Note>Mesmo com evidência insuficiente, o modelo ainda pode completar o padrão.</Note>
  </>,'Aponte as três suposições da própria pergunta. O modelo estima continuações condicionadas ao contexto.'),
  page('1.3.1','Da pergunta à continuação plausível','continuação plausível',<><Plausibility/><Note>Fluxo conceitual. A pergunta sobre informação suficiente representa a análise da evidência, e não um verificador embutido.</Note></>,
    'Passe pelo fluxo do site. Sem evidência adequada, o modelo ainda precisa prever uma continuação. Padrões plausíveis podem produzir uma resposta convincente e sem sustentação.'),
  page('1.3.1','Fluência, evidência e avaliação','evidência e avaliação',<>
    <FluencyAndEvidence/>
    <Note>Sistemas que dependem de factualidade precisam de controle, evidência e avaliação.</Note>
  </>,'Feche a seção com o diagrama de comparação: fluência e confiança não garantem factualidade.'),
  page('1.3.2','Ausência de informação','informação',<>
    <Quote>Qual o número do contrato assinado entre nossa empresa e o fornecedor XPTO em março?</Quote>
    <Columns>
      <Panel icon={ShieldAlert} title="Identificador inventado" tone="warn"><p><code>CT-2025-0318</code></p><p>O modelo não acessou o sistema de contratos.</p></Panel>
      <Panel icon={MessageSquare} title="Resposta de insuficiência" tone="teal"><p>“Não tenho informações suficientes para determinar o número do contrato.”</p></Panel>
    </Columns>
  </>,'Use o identificador fictício original. O modelo nem sempre declara espontaneamente que lhe falta informação.'),
  page('1.3.3','Contexto insuficiente','insuficiente',<>
    <Quote>Qual é o SLA do plano Enterprise?</Quote>
    <Columns>
      <Panel icon={FileText} title="Trecho fornecido"><p>Os clientes do plano Enterprise possuem SLA específico. Consulte o Anexo B para os valores aplicáveis.</p></Panel>
      <Panel icon={FileQuestion} title="Evidência ausente" tone="warn"><p>O Anexo B está fora do contexto.</p><p>O trecho não sustenta um valor de SLA.</p></Panel>
    </Columns>
  </>,'Diferencie um documento presente de evidência suficiente. A afirmação baseada em um número seria uma extrapolação.'),
  page('1.3.4','Ambiguidade · qual plano Pro?','plano Pro?',<>
    <Quote>Quanto custa o plano Pro?</Quote>
    <Panel icon={CircleHelp} title="O que falta especificar?" tone="blue">
      <div className="e-terms">{['Produto','Região','Moeda','Cobrança mensal ou anual','Período'].map(t=><span key={t}>{t}</span>)}</div>
    </Panel>
    <Note>Se a interpretação altera a resposta, esclareça a pergunta antes de assumir um significado.</Note>
  </>,'Diferentes interpretações podem levar a respostas diferentes. Ambiguidade, por si só, não implica alucinação.'),
  page('1.3.5','Conflito entre informações','informações',<>
    <Columns><Panel icon={FileText} title="Documento A"><p className="e-big-value">R$ 500</p></Panel>
    <Panel icon={FileText} title="Documento B" tone="blue"><p className="e-big-value">R$ 800</p></Panel></Columns>
    <Panel icon={History} title="O que resolve a divergência?"><div className="e-terms">{['Versão mais recente','Vigência','A quem se aplica','Possível revogação'].map(t=><span key={t}>{t}</span>)}</div></Panel>
    <Note>Exemplo fictício. A comparação dos valores não estabelece qual documento prevalece.</Note>
  </>,'Cheque metadados, versão, vigência e pessoas às quais a política se aplica. Documentos presentes não garantem correção.'),
  page('1.3.6','Instruções ajudam, mas a evidência vem da fonte','evidência vem da fonte',<>
    <Quote>Responda apenas com base no contexto. Se não houver informação suficiente, diga isso explicitamente. Não invente fatos.</Quote>
    <PromptEvidence/>
  </>,'Leia as três instruções e siga as duas relações do desenho. Melhorar o comportamento por prompting e buscar informação são responsabilidades diferentes.'),
  page('1.3.7','Rastreabilidade · de onde veio a afirmação?','veio a afirmação?',<>
    <Quote>A empresa possui 90 dias para contestar a cobrança.</Quote>
    <Columns>
      <Panel icon={GitBranch} title="Possíveis origens"><Items items={[
        {icon:BrainCircuit,text:'Parâmetros do modelo'},{icon:FileText,text:'Documento fornecido'},
        {icon:FileQuestion,text:'Interpretação incorreta'},{icon:History,text:'Padrão semelhante aprendido'},
        {icon:CircleHelp,text:'Suposição'},
      ]}/></Panel>
      <Panel icon={FileCheck2} title="Atribuição verificável" tone="teal"><p>Indique a fonte e a passagem que sustenta a afirmação.</p><p>Confira se a fonte existe e se a passagem de fato dá suporte à resposta.</p></Panel>
    </Columns>
  </>,'Use o exemplo dos 90 dias para perguntar qual origem pode ser conferida. A presença de uma citação não garante que ela sustente a afirmação.'),
  page('1.3.7','Uma resposta com evidência verificável','evidência verificável',<>
    <Quote>“A resposta é X, com base nestas evidências.”</Quote>
    <Flow steps={[{icon:MessageSquare,title:'Afirmação'},{icon:Files,title:'Fonte'},{icon:FileCheck2,title:'Passagem que sustenta a resposta',tone:'teal'}]}/>
    <p className="e-secondary">Jurídico · financeiro · compliance · suporte técnico · políticas corporativas · pesquisa</p>
  </>,'Conclua com os seis domínios citados na seção. Volte à pergunta “de onde veio a afirmação?” e indique que o Módulo 2 vai tratar do caminho do contexto à resposta.'),
];

export const deck: CourseSlide[] = [...opening, ...moduleOne, ...module02, ...module03, ...module04, ...module05, ...module06, ...module07].map((slide,index)=>({...slide,id:index+1}));
const moduleStarts = lessons.map(([section])=>deck.find(slide=>slide.section?.startsWith(section))?.id ?? 4);
