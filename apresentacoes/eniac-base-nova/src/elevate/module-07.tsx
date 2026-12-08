import { useState } from 'react';
import {
  Activity, BrainCircuit, ChartBar, Database, FileCheck2, Files, FileText, Filter, GitCompareArrows,
  GitMerge, ListChecks, MessageSquare, Search, ShieldCheck, UserRound, Workflow,
} from 'lucide-react';
import { Columns, Diagram, Edge, Items, Node, Note, Panel, Quote } from './Primitives';
import { Compare, Sheet, Steps } from './Teaching';
import { modulePages } from './Series';

const recording = '/gravacao/capitulo-6#';
const sources = {
  objects: recording+'6-1-o-que-precisa-ser-avaliado',
  ranking: recording+'6-2-relevancia-e-metricas-de-recuperacao',
  answer: recording+'6-3-qualidade-da-resposta-e-das-citacoes',
  dataset: recording+'6-4-construir-um-golden-dataset',
  methods: recording+'6-5-humanos-automacao-e-juiz-llm',
  trace: recording+'6-6-diagnosticar-a-etapa-que-falhou',
  experiments: recording+'6-7-baseline-experimentos-e-regressoes',
  production: recording+'6-8-avaliacao-em-producao',
};
const lessons = [
  ['7.1','O que avaliar','Recuperação, contexto e resposta têm critérios próprios.',Workflow,sources.objects],
  ['7.2','Métricas de recuperação','Cobertura, precisão e posição no ranking.',ChartBar,sources.ranking],
  ['7.3','Qualidade da resposta','Correção, completude, suporte e citações.',FileCheck2,sources.answer],
  ['7.4','Golden dataset e avaliadores','Casos de referência e critérios reproduzíveis.',Database,sources.dataset],
  ['7.5','Diagnóstico, regressões e produção','Localize falhas, compare versões e revise casos reais.',GitCompareArrows,sources.trace],
] as const;
const {opening,page}=modulePages(7,lessons,{});

const ranks = [['D2',true],['D5',false],['D4',true],['D1',false],['D9',true],['D7',true]] as const;
const cuts = [3,5,6];
const relevantCount = ranks.filter(([, relevant])=>relevant).length;
const percentages = new Intl.NumberFormat('pt-BR',{style:'percent',maximumFractionDigits:1});
function cutMetrics(top: number) {
  const hits = ranks.slice(0,top).filter(([, relevant])=>relevant).length;
  return [`${hits}/${top} · ${percentages.format(hits/top)}`,`${hits}/${relevantCount} · ${percentages.format(hits/relevantCount)}`];
}

function CutLab() {
  const [top,setTop]=useState(3);
  const [precision,recall]=cutMetrics(top);
  return <>
    <div className="e-live">
      <div className="e-segment" role="group" aria-label="Corte de avaliação">
        {cuts.map(k=><button type="button" key={k} aria-pressed={k===top} onClick={()=>setTop(k)}>K = {k}</button>)}
      </div>
      <Columns>
        <Panel title="Ranking · referência D2, D4, D7 e D9" icon={Search}>
          <Sheet headers={['Posição','Documento','Relevância','No corte']} rows={ranks.map(([id,relevant],index)=>[
            String(index+1),id,relevant?'Relevante':'Não relevante',index<top?'Incluído':'Fora',
          ])}/>
        </Panel>
        <Panel title={`Corte K = ${top}`} icon={Filter} tone="teal">
          <dl className="e-vector-values" aria-live="polite">
            <div><dt>Precision@{top}</dt><dd>{precision}</dd></div>
            <div><dt>Recall@{top}</dt><dd>{recall}</dd></div>
          </dl>
          <p><strong>Precision</strong> divide pelos itens no corte. <strong>Recall</strong> divide pelos quatro relevantes de referência.</p>
        </Panel>
      </Columns>
    </div>
    <div className="e-paper">
      <Quote>Ranking · D2 → D5 → D4 → D1 → D9 → D7</Quote>
      <Sheet headers={['Corte','Precision@K','Recall@K']} rows={cuts.map(k=>[`K = ${k}`,...cutMetrics(k)])}/>
    </div>
    <Note>Os relevantes de referência são D2, D4, D7 e D9. Aumentar K pode elevar a cobertura e alterar a precisão.</Note>
  </>;
}

function Trace() {
  return <Diagram height={324} label="BM25 e busca vetorial alimentam a fusão. O reranking põe D8 primeiro. O contexto recebe D8 e D2.">
    <Node x={9} y={27} w={318} h={88} icon={Search} lines={['BM25','D8 · D2 · D5']}/>
    <Node x={9} y={202} w={318} h={88} icon={Database} lines={['Busca vetorial','D2 · D9 · D8']}/>
    <Edge d="M327 71 H379 V139 H420"/><Edge d="M327 246 H379 V179 H420"/>
    <Node x={433} y={113} w={316} h={92} icon={GitMerge} lines={['Fusão','D2 · D8 · D9 · D5']}/>
    <Edge d="M749 159 H780"/>
    <Node x={793} y={113} w={316} h={92} icon={ListChecks} lines={['Reranking','D8 · D2 · D9 · D5']} tone="dark"/>
    <Edge d="M1109 159 H1140"/>
    <Node x={1153} y={113} w={320} h={92} icon={FileText} lines={['Contexto','D8 · D2']} tone="teal"/>
  </Diagram>;
}

function EvaluationCycle() {
  return <Diagram height={339} label="O golden dataset alimenta desenvolvimento e avaliação offline. Produção gera sinais, revisados para acrescentar casos ao dataset.">
    <Node x={24} y={19} w={405} h={84} icon={Database} lines={['Golden dataset']} tone="teal"/>
    <Edge d="M429 61 H528"/>
    <Node x={541} y={19} w={405} h={84} icon={BrainCircuit} lines={['Desenvolvimento']}/>
    <Edge d="M946 61 H1045"/>
    <Node x={1058} y={19} w={405} h={84} icon={ListChecks} lines={['Avaliação offline']}/>
    <Edge d="M1260 103 V203"/>
    <Node x={1058} y={216} w={405} h={84} icon={Activity} lines={['Produção']} tone="dark"/>
    <Edge d="M1058 258 H959"/>
    <Node x={541} y={216} w={405} h={84} icon={FileText} lines={['Logs e feedback']}/>
    <Edge d="M541 258 H442"/>
    <Node x={24} y={216} w={405} h={84} icon={FileCheck2} lines={['Revisar novos casos']}/>
    <Edge d="M226 216 V116" dashed/>
  </Diagram>;
}

export const module07 = [
  {...opening,source:'http://localhost:5173/gravacao/capitulo-6'},
  {
    ...page('7.1','O que avaliar','avaliar',<>
      <Quote>Qual é o limite de reembolso e com que frequência ele se renova?</Quote>
      <Compare cards={[
        ['Recuperação','A política aplicável apareceu entre os documentos retornados?',Search],
        ['Contexto','O trecho enviado ao modelo contém o teto e o intervalo?',Files],
        ['Resposta','Ela informa R$ 1.200 a cada 24 meses e aponta a fonte?',FileCheck2],
      ]}/>
      <Note>Defina a pergunta, a evidência de referência e o critério de acerto antes de comparar.</Note>
    </>,'Use a política fictícia para separar a descoberta da fonte, a montagem do contexto e a resposta. Uma resposta curta pode omitir a periodicidade mesmo com o trecho completo no prompt. Refaça o mesmo caso após a mudança.'),
    opensSection:true,
  },
  page('7.2.1','Precision@K e Recall@K','Recall@K',<CutLab/>,
    'Fixe a unidade de medida antes de rotular a relevância. Aqui são documentos distintos e a relevância é binária; em outras tarefas, use critérios graduados coerentes com o objetivo. Com referência incompleta, o recall mede cobertura dos relevantes conhecidos. Com o corte vazio ou sem relevantes na referência, explicite a convenção para a métrica correspondente. Compare mecanismos no mesmo K.'),
  page('7.2.2','MRR · posição do primeiro relevante','primeiro relevante',<>
    <Compare cards={[
      ['Pergunta 1','Primeiro relevante na posição 1 → 1/1 = 1',Search],
      ['Pergunta 2','Primeiro relevante na posição 2 → 1/2 = 0,50',Search],
      ['Pergunta 3','Primeiro relevante na posição 4 → 1/4 = 0,25',Search],
    ]}/>
    <Quote>MRR = (1 + 0,50 + 0,25) ÷ 3 ≈ 0,583</Quote>
    <Note>Pergunta sem acerto no ranking avaliado recebe zero. Use Recall@K para medir a cobertura dos demais relevantes.</Note>
  </>,'Mean Reciprocal Rank é a média dos recíprocos da posição do primeiro relevante por pergunta. Se usar um corte, declare-o. Quando a resposta exige várias evidências, acompanhe também cobertura.'),
  page('7.3.1','Correção, completude e relevância','completude e relevância',<>
    <Quote>“O limite é R$ 1.200.”</Quote>
    <Compare cards={[
      ['Relevância','A resposta trata do limite pedido.',MessageSquare],
      ['Correção','O valor coincide com a política de referência.',ShieldCheck],
      ['Completude','Faltou a frequência de renovação de 24 meses.',ListChecks],
    ]}/>
    <Note>Pergunta de avaliação · “Qual é o limite e com que frequência ele se renova?”</Note>
  </>,'Relevância julga se a resposta atende à intenção. Correção compara fatos com a referência e completude mede quanto do pedido foi coberto. Uma resposta pode conter o valor certo mas deixar uma condição essencial de fora.'),
  page('7.3.2','Suporte e citações','citações',<>
    <Quote>Fonte D8 · “O limite de reembolso é R$ 1.200 por período de 24 meses.”</Quote>
    <Compare cards={[
      ['Afirmação sustentada','“Até R$ 1.200 a cada 24 meses [D8].”',FileCheck2,'teal'],
      ['Citação sem suporte','“Até R$ 1.200 a cada 24 meses com aprovação obrigatória da diretoria [D8].” A fonte não traz essa condição.',MessageSquare,'warn'],
    ]}/>
    <Note>Verifique se o trecho citado sustenta cada afirmação associada a ele.</Note>
  </>,'Suporte ou faithfulness compara cada afirmação ao contexto fornecido. Valide o ID e o trecho da citação e sua ligação com a afirmação. A condição de aprovação do exemplo carece de suporte no contexto; para julgá-la incorreta é preciso uma referência que a contradiga.'),
  page('7.4.1','Casos de referência com e sem resposta','casos de referência',<>
    <Columns>
      <Panel title="Respondível · monitor e cadeira" icon={FileCheck2} tone="teal">
        <Items items={[
          {icon:MessageSquare,text:'“Posso comprar monitor e cadeira pelo benefício?”'},
          {icon:ListChecks,text:'Fatos esperados · ambos elegíveis, teto total de R$ 1.200 a cada 24 meses.'},
          {icon:Files,text:'Evidências · chunk-17 e chunk-18 da política BR.'},
        ]}/>
      </Panel>
      <Panel title="Sem resposta · estacionamento" icon={FileText}>
        <Items items={[
          {icon:MessageSquare,text:'“A empresa paga estacionamento residencial?”'},
          {icon:Search,text:'Evidência esperada · nenhuma na base de teste.'},
          {icon:ShieldCheck,text:'Comportamento esperado · informar que as fontes são insuficientes.'},
        ]}/>
      </Panel>
    </Columns>
    <Note>Inclua casos diretos, paráfrases, códigos, múltiplas fontes, ambiguidades e versões conflitantes.</Note>
  </>,'Golden dataset é um conjunto de casos revisados com referências explícitas. Registre ID, categoria, dificuldade, possibilidade de resposta, fatos, evidências, país e idioma. Separe abstenção correta de recusa quando há suporte. Para casos ambíguos, o comportamento esperado pode ser pedir esclarecimento. Analise por categoria e considere distribuição e criticidade.',undefined,sources.dataset),
  page('7.4.2','Humanos, regras e juiz LLM','juiz LLM',<>
    <Compare cards={[
      ['Revisão humana','Especialistas anotam referências e julgam casos ambíguos ou críticos.',UserRound],
      ['Regras automáticas','Calcule métricas de ranking e valide campos, formatos e IDs.',ListChecks],
      ['Juiz LLM','Julgue correção, relevância ou suporte com rubrica, evidências e saída estruturada.',BrainCircuit],
    ]}/>
    <Steps label="Validação do juiz" titles={['Mesmos casos','Juízos independentes','Medir concordância','Revisar divergências']}
      icons={[Files,UserRound,ChartBar,ShieldCheck]}/>
  </>,'A regra determinística funciona quando o contrato define campos ou valores que podem ser conferidos literalmente. Uma métrica de sobreposição de termos mede sobreposição, enquanto critérios semânticos exigem evidência e rubrica específicas. Compare o juiz a rótulos humanos e examine divergências por categoria. Registre modelo e versão da rubrica; mande casos críticos ou incertos para revisão humana.',undefined,sources.methods),
  page('7.5.1','Onde a evidência se perdeu?','evidência se perdeu?',<>
    <Trace/>
    <Compare cards={[
      ['Busca','A fonte entrou no pool de candidatos?',Search],
      ['Seleção','O trecho decisivo chegou ao contexto?',Files],
      ['Geração','A resposta usou corretamente o trecho?',FileCheck2],
    ]}/>
  </>,'No trace ilustrativo, D8 sobe com o reranking e chega ao contexto. Se o fato decisivo estiver em D9, o corte final o excluiu. Se já estiver em D8 e a resposta omitir o fato, examine a geração. Confira também consulta executada, filtros, snapshot, deduplicação e trecho efetivamente enviado.',undefined,sources.trace),
  page('7.5.2','Baseline e regressões','regressões',<>
    <Steps titles={['Fixar o baseline','Testar a hipótese','Comparar por categoria','Aceitar ou investigar']}
      icons={[Database,Filter,ChartBar,ShieldCheck]}/>
    <Compare cards={[
      ['Correção geral','82% → 86%',ChartBar,'teal'],
      ['Correção em perguntas com IDs','90% → 72%',ChartBar,'warn'],
    ]}/>
    <Note>Resultados ilustrativos. Use as mesmas perguntas e referências. Acompanhe também custo e latência.</Note>
  </>,'Identifique snapshot, dataset, unidade de avaliação, K, filtros, modelo, prompt e configuração do pipeline. Se a hipótese é que a busca densa perde IDs, acrescente lexical e fusão sob condições controladas. Compare pool, ranking, contexto, qualidade da resposta e custo. Alterar K junto com o mecanismo impede atribuir o ganho só ao mecanismo. Defina limites por categoria crítica antes de promover a versão.',undefined,sources.experiments),
  page('7.5.3','Da produção ao conjunto de testes','conjunto de testes',<>
    <EvaluationCycle/>
    <Note>Reformulação, feedback e baixa confiança apontam casos para revisão. Confirme a falha com evidências antes de rotular.</Note>
  </>,'No monitoramento, acompanhe por versão sinais de busca e resposta, latência e custo. Selecione casos, proteja dados sensíveis e revise o rótulo e as fontes vigentes. Adicione exemplos representativos ou críticos ao dataset e rerode a avaliação offline para medir regressões futuras.',undefined,sources.production),
];
