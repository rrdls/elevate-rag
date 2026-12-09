import {
  ArrowRight, BookOpen, BrainCircuit, Braces, ChartBar, Code2,
  Database, ExternalLink, Files, FileText,
  GraduationCap, History, Layers, ListChecks, Network,
  PanelsTopLeft, ScanText, Search, ShieldCheck, SlidersHorizontal, TextCursor, type LucideIcon,
  UserRound, UsersRound, Wrench,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Autoregression, ContextTradeoff, TrainAndInfer } from './Diagrams';
import { TokenLab } from './Labs';
import { LessonIndex, withSectionOpenings } from './Series';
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
  ['1.2','Janela de contexto','O que cabe em uma chamada, como o histórico entra e qual é o impacto do contexto.',PanelsTopLeft,'/capitulo-1#1-3-janela-de-contexto'],
  ['1.3','Principais limitações de LLMs','Acesso à informação, limites da chamada e confiança na resposta.',ShieldCheck,'/capitulo-1#1-6-principais-limitacoes-de-llms'],
] as const;

const modules: readonly (readonly [string, LucideIcon, boolean?])[] = [
  ['Fundamentos de LLMs',BrainCircuit], ['Arquitetura RAG: do contexto à resposta',Network],
  ['Ingestão, Parsing e Chunking',Files], ['Embeddings, representação e mecanismos de busca',Database],
  ['Retrieval e Estratégias de Recuperação',Search],
  ['Arquiteturas Avançadas',Network,true],
  ['Avaliação de Sistemas RAG',ChartBar,true],
];

const asset = (name: string) => `${import.meta.env.BASE_URL}elevate/${name}`;
function Cover() {
  return <div className="e-cover">
    <span className="e-kicker">Aula 11 · Turma 3</span>
    <p className="e-cover-title">Retrieval-Augmented<br/><em>Generation (RAG)</em></p>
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
  const [expanded,setExpanded] = useState<number | null>(null);
  const entries = modules.map(([title,Icon,complementary],index)=>{
    const number = index+1;
    const opening = deck.find(slide=>(slide.module ?? 1)===number && slide.layout==='opening');
    return { title, Icon, number, complementary, lessons:opening?.lessons ?? [], href:number===1?'#slide=4':`#modulo=${number}` };
  });
  return <>
    <ol className="e-agenda e-live">
      {entries.map(({title,Icon,number,complementary,lessons,href})=>{
        const isOpen = expanded===number;
        const panel = `e-agenda-module-${number}`;
        return <li key={number} data-complementary={complementary}>
          <div className="e-agenda-row">
            <button type="button" className="e-agenda-toggle"
              aria-controls={panel} aria-expanded={isOpen} aria-label={complementary?`${title} · módulo complementar`:undefined}
              onClick={()=>setExpanded(isOpen?null:number)}>
              <span>{String(number).padStart(2,'0')}</span><Icon size={30} strokeWidth={1.65} aria-hidden/>
              <strong>{title}</strong>
            </button>
            <a className="e-agenda-module" href={href} aria-label={`Abrir módulo: ${title}`}>
              <ArrowRight size={27} aria-hidden/>
            </a>
          </div>
          <div className="e-agenda-panel" id={panel} hidden={!isOpen}>
            <LessonIndex lessons={lessons} mode="agenda"/>
          </div>
        </li>;
      })}
    </ol>
    <div className="e-paper">
      <ol className="e-agenda-print">{entries.map(({title,Icon,number,complementary,lessons,href})=>
        <li key={number} data-complementary={complementary}>
          <h3><a href={href}><Icon size={24} aria-hidden/>{String(number).padStart(2,'0')} · {title}</a></h3>
          <LessonIndex lessons={lessons} mode="print"/>
        </li>
      )}</ol>
    </div>
  </>;
}

function ModuleOpening() {
  return <div className="e-opening">
    <p className="e-kicker"><BookOpen size={28} aria-hidden/> Módulo 01</p>
    <p className="e-opening-title">Fundamentos de <em>LLMs</em></p>
    <p className="e-opening-lead">Como o modelo usa padrões aprendidos e o contexto atual para gerar uma resposta token a token.</p>
    <LessonIndex lessons={lessons}/>
  </div>;
}

export const opening: CoursePage[] = [
  {title:'Retrieval-Augmented Generation (RAG)',layout:'cover',body:<Cover/>,notes:'Apresente a trilha de RAG do Elevate.'},
  {title:'Renato Ramos',layout:'profile',body:<Profile/>,notes:'Apresente sua atuação em PLN, LLMs e no grupo de IA do Tech Leads Club.'},
  {title:'Percurso do curso',accent:'curso',layout:'index',body:<Agenda/>,notes:'Mostre a sequência da trilha. Os módulos marcados em âmbar são complementares para o tempo de aula disponível.'},
  {title:'Fundamentos de LLMs',layout:'opening',body:<ModuleOpening/>,source:base,lessons,notes:'O primeiro módulo apresenta o funcionamento de LLMs, a janela de contexto e as principais limitações do modelo.'},
];

const sourceSlug = (title:string) => title.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const sourceTitles: Record<string,string> = {
  '1.1.1':'Treinamento e inferência', '1.1.2':'Tokens e tokenização', '1.1.3':'Predição do próximo token',
};

function page(section: string, title: string, accent: string, body: ReactNode, notes: string, lead?: string, sourceAnchor?: string): CoursePage {
  const lesson = lessons.find(([s]) => section===s || section.startsWith(s+'.'));
  const firstSection = section.split(' ')[0];
  const specificTitle = sourceTitles[firstSection];
  const sectionHash = specificTitle ? '/' + sourceSlug(firstSection + ' ' + specificTitle) : '';
  const source = lesson ? new URL(lesson[4].startsWith('/') ? lesson[4] : `#${lesson[4]}${sectionHash}`, base) : new URL(base);
  if (sourceAnchor) source.hash += '/' + sourceAnchor;
  return { section, lesson: lesson && [lesson[0], lesson[1]], title, accent, body, notes, lead, source: source.href };
}

const tokenCandidates = [['Brasília',92],['São',3],['Rio',2],['uma',1],['outros',2]] as const;

const moduleOne: CoursePage[] = [
  page('1.1','O que é um Large Language Model?','Large Language Model?',<>
    <Quote>Modelo treinado com grandes volumes de texto para aprender padrões de linguagem.</Quote>
    <Columns>
      <Panel icon={BookOpen} title="Processamento de Linguagem Natural"><p>Como computadores processam e geram linguagem humana.</p></Panel>
      <Panel icon={BrainCircuit} title="“Grande” em quê?" tone="teal"><Items items={[{icon:Database,text:'Dados'},{icon:SlidersHorizontal,text:'Parâmetros'},{icon:Code2,text:'Computação'}]}/></Panel>
    </Columns>
  </>,'Comece pela definição da apresentação da seção. Aponte os três aspectos de escala e situe LLMs no PLN.'),
  page('1.1.1','Treinamento e inferência','inferência',<><TrainAndInfer/><Note>Enviar informação em um prompt é parte da inferência. Os parâmetros continuam os do modelo treinado.</Note></>,
    'Compare as duas faixas. No treinamento, os parâmetros mudam para aprender padrões. Na inferência, o modelo já treinado usa esses parâmetros para produzir a resposta. Retome por que isso importa para dados privados e atualizados.'),
  page('1.1.2','Como o texto vira tokens','vira tokens',<>
    <div className="e-tokenization"><Quote>processamento de linguagem</Quote><ArrowRight size={42} aria-hidden/><div>{['process','amento',' de',' linguagem'].map(value=><code key={value}>{JSON.stringify(value)}</code>)}<span>Exemplo ilustrativo · os espaços fazem parte dos tokens</span></div></div>
    <Columns>
      <Panel icon={ScanText} title="O tokenizer" tone="teal"><p>Divide o texto em tokens e associa cada um a um ID numérico.</p><p><strong>3 palavras, 4 tokens</strong> nesta divisão ilustrativa.</p></Panel>
      <Panel icon={TextCursor} title="O que pode ser um token?"><div className="e-terms">{['Palavra inteira','Trecho de palavra','Pontuação','Espaço ou sequência de caracteres','Símbolo','Parte de código'].map(t=><span key={t}>{t}</span>)}</div></Panel>
    </Columns>
    <Note>A divisão depende do tokenizer.</Note>
  </>,'Aponte onde entram os espaços. O site não atribui IDs específicos a esse exemplo. O ponto é a associação de cada recorte a um ID, com uma quantidade de tokens diferente da de palavras.'),
  page('1.1.3','Como o LLM prevê o próximo token','próximo token',<>
    <Quote>A capital do Brasil é</Quote>
    <Columns>
      <Panel icon={ListChecks} title="Candidatos para a continuação" tone="teal"><Bars values={tokenCandidates}/></Panel>
      <Panel icon={BrainCircuit} title="Estimativa e escolha"><p>O modelo usa o contexto atual para estimar possíveis próximos tokens.</p><p>A estratégia pode escolher o mais provável ou amostrar.</p></Panel>
    </Columns>
    <Note>92% indica uma continuação provável neste exemplo, e não certeza factual. “Outros” reúne os candidatos não listados.</Note>
  </>,'Mostre os cinco valores hipotéticos da fonte. Diferencie probabilidade de continuação de certeza factual. Um token pode ser palavra, trecho de palavra ou pontuação.'),
  page('1.1.3','Cada token gerado entra no contexto','entra no contexto',<><Autoregression/><Note>O exemplo acrescenta “Brasília” e depois “.”. O ponto final, por si só, não determina a parada.</Note></>,
    'Percorra o ciclo autorregressivo e siga a seta de retorno ao contexto. Uma geração real pode parar por marcador de fim ou por limite configurado.'),
  page('1.1.3','Gere uma resposta token a token','token a token',<TokenLab/>,
    'Demonstração associada à seção na página da aula. Avance e mostre como a pergunta do usuário e os tokens já gerados formam o contexto de cada nova previsão. O exercício é predefinido.'),
  page('1.2.1','O que cabe na janela de contexto?','janela de contexto?',<>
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
  </>,'Defina a janela e percorra as oito fontes. Explique que alguns sistemas compartilham um limite total e outros têm limites relacionados de entrada e saída.',
    'A janela de contexto é o limite de tokens que o modelo consegue considerar em uma chamada.','1-3-1-o-que-pode-entrar-no-contexto'),
  page('1.2.2','Qual histórico chega ao modelo?','chega ao modelo?',<>
    <div className="e-history-flow"><Flow label="Do histórico salvo ao contexto da chamada" steps={[
      {icon:History,title:'Histórico salvo',description:'A aplicação guarda as mensagens.'},
      {icon:ListChecks,title:'Mensagens selecionadas',description:'A aplicação escolhe o que reenviar.'},
      {icon:PanelsTopLeft,title:'Contexto da chamada',description:'O modelo recebe as mensagens incluídas.',tone:'teal'},
    ]}/></div>
    <Note>O contexto vale para a chamada atual. Salvar ou reenviar uma mensagem não altera os pesos do modelo.</Note>
  </>,'Use o exemplo do Atlas na fala. No início da conversa, o usuário diz que o projeto se chama Atlas. Quando pergunta pelo nome mais tarde, a aplicação pode reenviar essa mensagem ou recuperar o nome de um armazenamento externo. Separadamente, expor ao modelo a política de férias de 28 dias permite usá-la na chamada atual. Para reutilizá-la, a aplicação precisa disponibilizá-la novamente.',
    'A aplicação pode guardar mais mensagens do que envia ao modelo.','1-3-3-janela-de-contexto-e-historico-de-conversa'),
  page('1.2.3','Impacto do contexto em custo, latência e qualidade','custo, latência e qualidade',<>
    <ContextTradeoff/>
    <Note>Selecione o menor contexto que ainda traga informação relevante e suficiente para responder.</Note>
  </>,'Compare os três efeitos. Mais tokens podem aumentar o custo e o tempo de processamento. Informação útil pode melhorar a resposta. Material desnecessário, repetido ou conflitante pode piorá-la.',
    undefined,'1-3-5-impacto-do-contexto-em-custo-latencia-e-qualidade'),
  page('1.3','Sete limitações de LLMs na prática','na prática',<>
    <Columns columns={3}>
      <Panel icon={Database} title="Acesso à informação">
        <p><strong>Conhecimento desatualizado</strong><br/><em>Data cutoff</em> é a data de corte dos dados de treino. Eventos posteriores ficam fora desse conjunto.</p>
        <p><strong>Dados privados</strong><br/>A aplicação precisa dar acesso às fontes internas.</p>
      </Panel>
      <Panel icon={PanelsTopLeft} title="Limites da chamada">
        <p><strong>Contexto limitado</strong><br/>É preciso selecionar o que enviar.</p>
        <p><strong>Custo</strong><br/>Mais tokens podem encarecer a chamada.</p>
        <p><strong>Latência</strong><br/>Preparar o contexto e gerar a resposta levam tempo.</p>
      </Panel>
      <Panel icon={ShieldCheck} title="Confiança na resposta" tone="teal">
        <p><strong>Alucinação</strong><br/>Uma resposta fluente pode trazer uma afirmação falsa.</p>
        <p><strong>Rastreabilidade</strong><br/>A fonte permite verificar se a evidência sustenta a afirmação.</p>
      </Panel>
    </Columns>
  </>,'Use a versão atual do serviço de pagamentos para mostrar por que a aplicação precisa de uma fonte interna e atualizada. Retome o equilíbrio da seção anterior. No exemplo de envio de 200 páginas ou três trechos, a seleção só vale se preservar o que sustenta a resposta. Feche com a afirmação “A empresa possui 90 dias para contestar a cobrança”. Peça a origem e pergunte se o trecho realmente sustenta o prazo.'),
];

export const deck: CourseSlide[] = withSectionOpenings([...opening, ...moduleOne, ...module02, ...module03, ...module04, ...module05, ...module06, ...module07]).map((slide,index)=>({...slide,id:index+1}));
