import { useState, type ReactNode } from 'react';
import {
  Activity, BrainCircuit, ChartBar, Database, FileCheck2, Files, FileText, Filter, GitCompareArrows,
  GitMerge, ListChecks, MessageSquare, Search, ShieldCheck, UserRound, Workflow,
} from 'lucide-react';
import { Columns, Diagram, Edge, Node, Note, Panel, Quote } from './Primitives';
import { Code, Compare, Sheet, Steps } from './Teaching';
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
  ['7.2','Métricas de recuperação','Precisão, cobertura, ranking e suficiência do contexto.',ChartBar,sources.ranking,'Precisão, cobertura, ordenação dos resultados e suficiência das evidências selecionadas.'],
  ['7.3','Qualidade da resposta','Correção, completude, suporte e citações.',FileCheck2,sources.answer,'Correção, completude, relevância, fundamentação e citações.'],
  ['7.4','Golden dataset e avaliadores','Casos de referência e critérios reproduzíveis.',Database,sources.dataset,'Construção de referências, critérios reproduzíveis e validação dos avaliadores.'],
  ['7.5','Diagnóstico, regressões e produção','Localize falhas, compare versões e revise casos reais.',GitCompareArrows,sources.trace,'Localização de falhas, comparação controlada e melhoria contínua em produção.'],
] as const;
const {opening,page}=modulePages(7,lessons,{});

const ranks = [['D2',true],['D5',false],['D4',true],['D1',false],['D9',true],['D7',true]] as const;
const cuts = [3,5,6];
const relevantCount = ranks.filter(([, relevant])=>relevant).length;
const percentages = new Intl.NumberFormat('pt-BR',{style:'percent',maximumFractionDigits:1});
const limitQuestion = 'Qual é o limite de reembolso e com que frequência ele se renova?';
const eligibilityQuestion = 'Posso comprar monitor e cadeira pelo benefício?';
const d8 = 'O limite de reembolso é R$ 1.200 por período de 24 meses.';
const fmt = (n:number, digits:number) => n.toFixed(digits).replace('.',',');

function Fraction({top,bottom}: {top:ReactNode; bottom:ReactNode}) {
  return <span className="e-m7-fraction"><span>{top}</span><span>{bottom}</span></span>;
}

function Facts({items}: {items: readonly (readonly [string, ReactNode])[]}) {
  return <dl className="e-m7-facts">{items.map(([label,text])=><div key={label}>
    <dt>{label}</dt><dd>{text}</dd>
  </div>)}</dl>;
}

function cutMetrics(top: number) {
  const hits = ranks.slice(0,top).filter(([, relevant])=>relevant).length;
  return {
    hits,
    precision: `${hits}/${top} · ${percentages.format(hits/top)}`,
    recall: `${hits}/${relevantCount} · ${percentages.format(hits/relevantCount)}`,
    f1: percentages.format(2*hits/(top+relevantCount)),
  };
}

function CutLab() {
  const [top,setTop]=useState(3);
  const {hits,precision,recall,f1}=cutMetrics(top);
  const ranking = (cut:number) => <ol className="e-m7-ranking" aria-label={`Ranking completo, corte K = ${cut}`}>
    {ranks.map(([id,relevant],i)=><li key={id} data-relevant={relevant} data-cut={i+1===cut}>
      <small>{i+1}º</small><strong>{id}</strong><span>{relevant?'Relevante':'Não relevante'}</span>
    </li>)}
  </ol>;
  return <>
    <div className="e-m7-formulas">
      <p><strong>Precision@K</strong><Fraction top="Relevantes no corte" bottom="Primeiras K posições"/></p>
      <p><strong>Recall@K</strong><Fraction top="Relevantes no corte" bottom="Relevantes de referência"/></p>
    </div>
    <div className="e-live e-m7-cut">
      <div className="e-segment" role="group" aria-label="Corte de avaliação">
        {cuts.map(k=><button type="button" key={k} aria-pressed={k===top} onClick={()=>setTop(k)}>K = {k}</button>)}
      </div>
      {ranking(top)}
      <dl className="e-m7-cut-values" aria-live="polite">
        <div><dt>Precision@{top}</dt><dd>{precision}</dd></div>
        <div><dt>Recall@{top}</dt><dd>{recall}</dd></div>
        <div><dt>F1@{top}</dt><dd>{f1}</dd></div>
      </dl>
      <p className="e-m7-compact">TP · relevantes no corte <strong>{hits}</strong> · FP · não relevantes no corte <strong>{top-hits}</strong> · FN · relevantes fora do corte <strong>{relevantCount-hits}</strong>.</p>
    </div>
    <div className="e-paper e-m7-cut">
      {ranking(3)}
      <p className="e-m7-compact">Top-3 · TP = 2 (D2, D4) · FP = 1 (D5) · FN = 2 (D7, D9).</p>
      <Sheet headers={['Corte','Precision@K','Recall@K','F1']} rows={cuts.map(k=>{
        const m=cutMetrics(k);
        return [`K = ${k}`,m.precision,m.recall,m.f1];
      })}/>
    </div>
    <p className="e-m7-compact"><strong>F1</strong> é a média harmônica: <code>2 × Precision × Recall ÷ (Precision + Recall)</code>.</p>
    <Note>Em um ranking fixo, aumentar K pode elevar o Recall e alterar a Precision em qualquer direção.</Note>
  </>;
}

const firstRanks = [1,2,4];
const gradedRanks = [{id:'D2',grade:2},{id:'D9',grade:1},{id:'D8',grade:3}];
const idealRanks = [...gradedRanks].sort((a,b)=>b.grade-a.grade);
const gain = (ranking: typeof gradedRanks) => ranking.reduce((score,{grade},i)=>score+(2**grade-1)/Math.log2(i+2),0);
const dcg = gain(gradedRanks);
const idcg = gain(idealRanks);
const ap = ranks.reduce((total,[,relevant],i)=>total+(relevant?cutMetrics(i+1).hits/(i+1):0),0)/relevantCount;

function GradedRanking({ranking}: {ranking:typeof gradedRanks}) {
  return <ol className="e-m7-grades">{ranking.map(({id,grade},i)=><li key={id} data-decisive={grade===3}>
    <span>{i+1}º · <strong>{id}</strong></span><span className="e-m7-grade-bar" aria-hidden><i style={{width:`${grade/3*100}%`}}/></span>
    <span>Grau {grade}</span>
  </li>)}</ol>;
}

function Trace() {
  return <Diagram height={211} label="BM25 e busca vetorial alimentam a fusão. O reranking leva D8 à primeira posição. O contexto recebe D8 e D2.">
    <Node x={9} y={6} w={318} h={88} icon={Search} lines={['BM25','D8 · D2 · D5']} highlight="D8"/>
    <Node x={9} y={112} w={318} h={88} icon={Database} lines={['Busca vetorial','D2 · D9 · D8']} highlight="D8"/>
    <Edge d="M327 50 H379 V83 H420"/><Edge d="M327 156 H379 V123 H420"/>
    <Node x={433} y={57} w={316} h={92} icon={GitMerge} lines={['Fusão','D2 · D8 · D9 · D5']} highlight="D8"/>
    <Edge d="M749 103 H780"/>
    <Node x={793} y={57} w={316} h={92} icon={ListChecks} lines={['Reranking','D8 · D2 · D9 · D5']} tone="dark" highlight="D8"/>
    <Edge d="M1109 103 H1140"/>
    <Node x={1153} y={57} w={320} h={92} icon={FileText} lines={['Contexto','D8 · D2']} tone="teal" highlight="D8"/>
  </Diagram>;
}

function EvaluationCycle() {
  return <Diagram height={309} label="O golden dataset alimenta desenvolvimento e avaliação offline. Produção gera sinais, revisados para acrescentar casos ao dataset.">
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
      <Quote>{limitQuestion}</Quote>
      <Compare cards={[
        ['Recuperação',<><p>A política aplicável apareceu entre os documentos retornados?</p><p><strong>Medidas</strong> · Precision@K, Recall@K, MRR e nDCG.</p></>,Search],
        ['Contexto',<><p>O trecho enviado ao modelo contém o teto e o intervalo?</p><p><strong>Medidas</strong> · Cobertura de fatos, precisão contextual e suficiência.</p></>,Files],
        ['Resposta',<><p>Ela informa R$ 1.200 a cada 24 meses e aponta a fonte?</p><p><strong>Medidas</strong> · Correção, completude, relevância, Faithfulness e citações.</p></>,FileCheck2],
      ]}/>
      <p className="e-m7-path">Pergunta → Recuperação → Contexto → Geração → Resposta</p>
      <Facts items={[
        ['Por componente','Mede cada etapa e ajuda a localizar falhas.'],
        ['End-to-end','Mede o comportamento do sistema completo.'],
        ['Ground Truth','Referência válida no escopo da avaliação. Exemplo: D8, R$ 1.200 e 24 meses.'],
      ]}/>
      <Note>Defina a pergunta, as evidências de referência e os critérios de acerto antes de avaliar.</Note>
    </>,'A métrica descreve o que se mede, o score é o valor medido, e o critério de acerto estabelece a condição de aprovação. Uma resposta pode omitir a periodicidade mesmo quando o contexto está completo.',
      'Avaliação (eval) é medir sistematicamente o comportamento de um sistema segundo critérios de qualidade definidos previamente.'),
    opensSection:true,
  },
  page('7.2.1','Precision@K e Recall@K','Recall@K',<CutLab/>,
    'Compare o score de busca com a relevância anotada. Para K = 3, os verdadeiros positivos são D2 e D4, o falso positivo é D5 e os falsos negativos são D7 e D9. TP/(TP + FP) equivale à Precision@K quando o corte contém K registros distintos. Deduplicate IDs antes de contabilizar acertos. O Recall mede cobertura dos relevantes conhecidos e tem finalidade diferente de Recall de ANN. Para K vazio, referência sem relevantes ou F1 com ambas as medidas zero, declare a convenção antes de agregar.',
    'Top-K são as primeiras K posições. A relevância de referência julga se o documento ajuda a responder. O score de busca apenas ordena candidatos.'),
  page('7.2.2','RR e MRR: posição do primeiro relevante','primeiro relevante',<>
    <Facts items={[
      ['Reciprocal Rank · RR','Inverso da posição do primeiro relevante: RR = 1/rank.'],
      ['Mean Reciprocal Rank · MRR','Soma dos valores de RR dividida pelo número de consultas.'],
    ]}/>
    <Columns columns={3}>
      {firstRanks.map((rank,i)=><Panel icon={Search} title={`Pergunta ${i+1}`} key={rank}>
        <ol className="e-m7-positions">{Array.from({length:rank},(_,p)=>
          <li key={p} data-relevant={p+1===rank}>{p+1}º · {p+1===rank?'Primeiro relevante':'Não relevante'}</li>
        )}</ol>
        <p><strong>RR</strong> · 1/{rank} = {rank===1?'1':fmt(1/rank,2)}</p>
      </Panel>)}
    </Columns>
    <Facts items={[
      ['MRR','(1 + 0,50 + 0,25) ÷ 3 ≈ 0,5833.'],
      ['MRR@3','(1 + 0,50 + 0) ÷ 3 = 0,50.'],
      ['Hit Rate@3','2/3 = 66,7% das consultas têm ao menos um relevante no corte.'],
    ]}/>
    <Note>Sem acerto no corte, RR vale zero. MRR usa a posição do primeiro acerto. Recall mede a cobertura dos demais relevantes.</Note>
  </>,'Na terceira pergunta o primeiro relevante está na posição 4 e fica fora do Top-3. Hit Rate conta presença, sem ponderar posição. MRR é uma métrica de avaliação. RRF é uma técnica de fusão de rankings.'),
  page('7.2.3','Average Precision e MAP','MAP',<>
    <div className="e-m7-split">
      <Sheet headers={['Posição','Documento','Relevante?','Contribuição']} rows={ranks.map(([id,relevant],i)=>[
        String(i+1),id,relevant?'Sim':'Não',relevant?<strong>{cutMetrics(i+1).hits}/{i+1}</strong>:'0',
      ])}/>
      <Panel icon={ChartBar} title="Do ranking ao score" tone="teal">
        <p className="e-m7-equation"><strong>AP =</strong><Fraction top={<>∑<sub>i</sub> Precision@i × rel(i)</>} bottom="|R|"/></p>
        <p><code>rel(i)</code> vale 1 para relevante e 0 nos demais casos. <code>|R|</code> é o total de relevantes de referência.</p>
        <p><strong>AP</strong> · (1 + 2/3 + 3/5 + 4/6) ÷ 4 ≈ <strong>{fmt(ap,4)}</strong>.</p>
        <p><strong>MAP</strong> é a média de AP. Três consultas: ({fmt(ap,4)} + 0,80 + 0,50) ÷ 3 ≈ <strong>{fmt((ap+.8+.5)/3,4)}</strong>.</p>
      </Panel>
    </div>
    <Note>Referências relevantes ausentes permanecem no denominador de AP. Declare a convenção usada para AP@K.</Note>
  </>,'As posições relevantes contribuem com a Precision acumulada até aquela posição. As posições 2 e 4 contribuem zero. Os dois APs adicionais usados no MAP são hipotéticos. Defina o tratamento de consultas sem relevantes de referência antes de calcular a média.',
    'Average Precision normaliza a soma das contribuições de precisão nas posições relevantes. MAP (Mean Average Precision) agrega consultas.'),
  page('7.2.4','nDCG: relevância e posição no ranking','posição no ranking',<>
    <p className="e-m7-path"><strong>Escala graduada ilustrativa</strong> · 0 irrelevante · 1 pouco útil · 2 complementar · 3 decisiva. A relevância binária usa apenas dois rótulos.</p>
    <Columns>
      <Panel icon={Search} title="Ranking recuperado">
        <GradedRanking ranking={gradedRanks}/>
        <p><strong>DCG@3</strong> · 3 + 1/log₂(3) + 7/2 ≈ <strong>{fmt(dcg,3)}</strong>.</p>
      </Panel>
      <Panel icon={ListChecks} title="Ranking ideal" tone="teal">
        <GradedRanking ranking={idealRanks}/>
        <p><strong>IDCG@3</strong> · 7 + 3/log₂(3) + 1/2 ≈ <strong>{fmt(idcg,3)}</strong>.</p>
      </Panel>
    </Columns>
    <div className="e-m7-formulas">
      <p><strong>DCG@K</strong> = ∑<sub>i=1</sub><sup>K</sup><Fraction top={<>2<sup>relᵢ</sup> − 1</>} bottom="log₂(i + 1)"/></p>
      <p><strong>nDCG@3</strong> = <Fraction top="DCG@3" bottom="IDCG@3"/> ≈ <strong>{fmt(dcg/idcg,3)}</strong></p>
    </div>
    <Note>nDCG = 1 indica ordem ideal segundo os julgamentos usados. A correção da resposta precisa de avaliação própria.</Note>
  </>,'Aqui os dois rankings contêm os mesmos documentos. A diferença é o ganho por pôr D8 em primeiro. Se todos fossem julgados igualmente relevantes, P, R e MRR seriam iguais. DCG significa Discounted Cumulative Gain; nDCG é sua normalização. Se IDCG for zero, declare uma convenção, por exemplo excluir e reportar essas consultas.',
    'DCG soma ganhos de relevância descontados pela posição. IDCG é o DCG da ordenação ideal.'),
  page('7.2.5','Context Recall, precisão e suficiência','precisão e suficiência',<>
    <Quote>Posso comprar monitor e cadeira pelo benefício? Qual é o limite e quando ele se renova?</Quote>
    <Columns>
      <Panel icon={Files} title="Contexto A · redundante"><p><strong>D17</strong> · Monitor e cadeira são elegíveis.<br/><strong>D18</strong> · Monitor e cadeira estão cobertos.</p></Panel>
      <Panel icon={FileCheck2} title="Contexto B · complementar" tone="teal"><p><strong>D17</strong> · Monitor e cadeira são elegíveis.<br/><strong>D8</strong> · R$ 1.200 a cada 24 meses.</p></Panel>
    </Columns>
    <Sheet headers={['Fato obrigatório','Contexto A','Contexto B']} rows={[
      ['Monitor elegível','Presente','Presente'],['Cadeira elegível','Presente','Presente'],
      ['Limite total de R$ 1.200','Ausente','Presente'],['Periodicidade de 24 meses','Ausente','Presente'],
    ]}/>
    <Facts items={[
      ['Context Recall','Fatos sustentados ÷ fatos esperados. A: 2/4 = 50%. B: 4/4 = 100%.'],
      ['Precisão contextual simples','Trechos úteis ÷ trechos enviados. A e B: 2/2 = 100%.'],
      ['Suficiência','Todos os fatos obrigatórios presentes. A: insuficiente. B: suficiente.'],
    ]}/>
    <Note>Definições operacionais do exemplo. Algumas métricas de Context Precision também ponderam a ordem dos trechos.</Note>
  </>,'Um trecho redundante pode ser relevante isoladamente. O Context Recall mede fatos sustentados pelo contexto, independente de o gerador mencioná-los. Na suficiência, dê atenção a quais fatos obrigatórios faltam, não só à fração.'),
  page('7.3.1','Correção, completude e relevância','completude e relevância',<>
    <Quote>{limitQuestion} → “O limite é R$ 1.200.”</Quote>
    <Compare cards={[
      ['Relevância','A resposta atende à necessidade expressa na pergunta. Aqui, aborda o limite.',MessageSquare],
      ['Correção','Os fatos apresentados são compatíveis com a referência válida. O valor informado está correto.',ShieldCheck],
      ['Completude','A resposta cobre os fatos necessários. Aqui falta o período de 24 meses.',ListChecks],
    ]}/>
    <Sheet headers={['Resposta','Correção factual','Fatos esperados corretos']} rows={[
      ['R$ 1.200','Valor correto','1/2 · 50%'],['R$ 1.200 a cada 12 meses','Periodicidade incorreta','1/2 · 50%'],
      ['R$ 1.200 a cada 24 meses','Valor e período corretos','2/2 · 100%'],
    ]}/>
    <Note>Na avaliação por fatos, precisão divide pelos fatos apresentados. Recall factual divide pelos fatos esperados.</Note>
  </>,'Uma resposta pode abordar todos os campos e ainda errar um deles. Compare a precisão factual da resposta parcial (1/1) com sua completude (1/2). Trate estas proporções como critérios operacionais.'),
  page('7.3.2','Faithfulness: suporte das afirmações','suporte das afirmações',<>
    <Quote>Fonte D8 · “{d8}”</Quote>
    <Compare cards={[
      ['Resposta sustentada',<><p>“Até R$ 1.200 a cada 24 meses [D8].”</p><p>R$ 1.200 ✓ · 24 meses ✓</p><p><strong>Faithfulness · 2/2 = 100%</strong></p></>,FileCheck2,'teal'],
      ['Condição sem suporte',<><p>“Até R$ 1.200 a cada 24 meses com aprovação obrigatória da diretoria [D8].”</p><p>Valor ✓ · Período ✓ · Aprovação sem suporte</p><p><strong>Faithfulness · 2/3 ≈ 66,7%</strong></p></>,MessageSquare,'warn'],
    ]}/>
    <Facts items={[
      ['Entailment','A evidência sustenta a afirmação.'],['Contradiction','A evidência contradiz a afirmação.'],
      ['Neutral','A evidência é insuficiente para confirmar ou negar.'],
    ]}/>
    <div className="e-m7-formulas"><p><strong>Faithfulness</strong> = <Fraction top="Afirmações sustentadas" bottom="Afirmações avaliadas"/></p></div>
    <Note>Verifique o suporte de cada afirmação. D8 deixa a aprovação da diretoria sem confirmação.</Note>
  </>,'Use a decomposição em afirmações como convenção ilustrativa. A condição de aprovação é neutra perante a passagem D8. Sem afirmações avaliáveis, declare como exclui ou trata o caso.',
    'Grounding fundamenta afirmações em evidências. Faithfulness mede o suporte das afirmações pelo contexto fornecido.'),
  page('7.3.3','Uma resposta fundamentada pode estar incorreta?','pode estar incorreta?',<>
    <Quote>Qual é o limite atual de reembolso?</Quote>
    <Sheet headers={['Contexto fornecido','Resposta','Faithfulness','Correção factual']} rows={[
      ['Política vigente · R$ 1.200','R$ 1.200','100%','Correta'],
      [<strong>Política antiga · R$ 800</strong>,'R$ 800',<strong>100%</strong>,<strong>Incorreta</strong>],
      ['Política antiga · R$ 800','R$ 1.200','0%','Correta'],
      ['Política vigente · R$ 1.200','R$ 2.000','0%','Incorreta'],
    ]}/>
    <p className="e-m7-path"><strong>Se a pergunta também pede a periodicidade</strong> · A referência é R$ 1.200 a cada 24 meses. Se contexto e resposta informam só o valor, as medidas são:</p>
    <Facts items={[
      ['Context Recall · 50%','1/2 fatos presentes no contexto.'],
      ['Faithfulness · 100%','1/1 afirmação sustentada.'],
      ['Completude · 50%','1/2 fatos esperados na resposta.'],
    ]}/>
    <Note>Compare fidelidade, correção e completude separadamente para localizar o problema.</Note>
  </>,'Cada cenário da tabela tem uma afirmação. Quando a fonte desatualizada sustenta a resposta, investigue versões, filtros e recuperação. Acertar pela referência externa não implica suporte pelo contexto entregue ao modelo.',
    'Faithfulness compara a resposta ao contexto fornecido. Correção compara a resposta à referência factual vigente.'),
  page('7.3.4','Avaliação de citações: validade, suporte e cobertura','validade, suporte e cobertura',<>
    <Compare cards={[
      ['D99 · referência inexistente',<><p>“O limite é R$ 1.200 [D99].”</p><p><strong>Validade</strong> · A referência existe e pode ser localizada?</p></>,Search,'warn'],
      ['D2 · fonte inadequada',<><p>“O limite é R$ 1.200 [D2].” D2 só trata dos equipamentos elegíveis neste cenário.</p><p><strong>Suporte</strong> · A passagem sustenta a afirmação?</p></>,Files],
      ['D8 · fonte adequada',<><p>“R$ 1.200 a cada 24 meses [D8].” A passagem sustenta os dois fatos.</p><p><strong>Cobertura</strong> · Todos os fatos que exigem fonte foram adequadamente citados?</p></>,FileCheck2],
    ]}/>
    <div className="e-m7-citations" aria-label="Exemplo de quatro afirmações e suas citações">
      <span>A → D8 · Adequada</span><span>B → D8 · Adequada</span><span>C → D2 · Inadequada</span><span>D · Sem citação</span>
    </div>
    <Facts items={[
      ['Citation Precision · 66,7%','2 associações adequadas ÷ 3 associações avaliadas.'],
      ['Citation Recall · 50%','2 afirmações adequadamente citadas ÷ 4 que exigem citação.'],
    ]}/>
    <Note>Critérios operacionais do exemplo. Uma afirmação pode precisar de várias fontes, e uma fonte pode sustentar várias afirmações.</Note>
  </>,'Verifique primeiro o destino da citação. Depois julgue o suporte no nível da afirmação. A afirmação D fica fora do denominador de precisão e dentro do denominador de cobertura.'),
  page('7.4.1','Casos de referência com e sem resposta','com e sem resposta',<>
    <Columns>
      <Panel title="Respondível · monitor e cadeira" icon={FileCheck2} tone="teal">
        <p>“{eligibilityQuestion}”</p>
        <p><strong>Fatos esperados</strong> · Monitor e cadeira elegíveis. Teto total de R$ 1.200 a cada 24 meses.</p>
        <p><strong>Evidências</strong> · chunk-17 e chunk-18 da política BR.</p>
        <p>As fontes elegíveis sustentam a resposta.</p>
      </Panel>
      <Panel title="Sem resposta · estacionamento" icon={FileText}>
        <p>“A empresa paga estacionamento residencial?”</p>
        <p><strong>Abstenção adequada</strong> · “As fontes disponíveis não informam se existe esse benefício.”</p>
        <p><strong>Resposta inadequada</strong> · “A empresa não oferece esse benefício.”</p>
      </Panel>
    </Columns>
    <Facts items={[
      ['Abstenção adequada · 75%','Exemplo fictício: 15 de 20 casos sem evidência suficiente foram reconhecidos.'],
      ['Abstenção indevida','Deixar de responder quando as fontes elegíveis sustentam a resposta.'],
    ]}/>
    <Note>A respondibilidade depende do corpus, da versão, do escopo e das permissões de acesso.</Note>
  </>,'Mantenha casos respondíveis, sem resposta e ambíguos. Um pedido de esclarecimento pode ser a resposta esperada. Para estacionamento, a base de teste não contém evidência suficiente para estabelecer o benefício.',
    'Golden Dataset é um conjunto de casos de avaliação com referências e critérios para o comportamento esperado.',sources.dataset),
  page('7.4.2','Construção de um Golden Dataset','Golden Dataset',<>
    <div className="e-m7-steps"><Steps titles={['Selecionar casos','Anotar fatos e evidências','Revisar referências','Versionar e separar']}/></div>
    <div className="e-m7-split">
      <Panel icon={Database} title="EVAL-001 · Respondível">
        <Code>{`category: multiple_facts
question: ${eligibilityQuestion}
answerable: true
expected_facts: monitor e cadeira elegíveis;
  R$ 1.200 no total; renovação a cada 24 meses
reference_evidence: [chunk-17, chunk-18]
expected_behavior: answer_with_evidence`}</Code>
        <p><strong>Qrels</strong> · Julgamentos binários ou graduados que ligam consultas a documentos. Exemplo: Q001 → D2, D4, D7, D9.</p>
      </Panel>
      <Sheet headers={['Categorias','Comportamento avaliado']} rows={[
        ['Diretas e paráfrases','Recuperar o mesmo fato'],['IDs e códigos','Distinguir identificadores'],
        ['Múltiplos fatos e fontes','Reunir evidências'],['Ambiguidade','Pedir esclarecimento'],
        ['Versões conflitantes','Usar a referência vigente'],['Sem resposta','Reconhecer insuficiência'],['Acesso restrito','Respeitar permissões'],
      ]}/>
    </div>
    <div className="e-m7-allocation" aria-label="200 casos hipotéticos, 120 para desenvolvimento e 80 para teste reservado">
      <span style={{flex:120}}>120 · Desenvolvimento para ajustar</span><span style={{flex:80}}>80 · Teste reservado para avaliar</span>
    </div>
    <Note>Versione dataset, corpus e critérios. Evite espalhar paráfrases quase idênticas entre desenvolvimento e teste.</Note>
  </>,'Selecione necessidades reais e críticas. Referências ausentes podem indicar julgamento incompleto, em vez de irrelevância. Ao atualizar a política, revise as respostas esperadas de consultas atuais e preserve o histórico da avaliação. O total de 200 casos e a divisão são hipotéticos.',undefined,sources.dataset),
  page('7.4.3','Humanos, regras e juiz LLM','juiz LLM',<>
    <Compare cards={[
      ['Revisão humana',<><p>Especialistas anotam evidências, auditam casos críticos e validam avaliadores.</p><p><strong>Limite</strong> · Tempo, custo e divergências.</p></>,UserRound],
      ['Regras automáticas',<><p>Verificações determinísticas de métricas de ranking, IDs, valores, formatos e permissões.</p><p><strong>Exemplo</strong> · Recall@K pela interseção dos IDs.</p><p><strong>Limite</strong> · Regras literais podem perder paráfrases.</p></>,ListChecks],
      ['LLM-as-a-Judge',<><p>Um modelo avalia correção, completude, relevância ou suporte segundo referências e critérios.</p><p><strong>Limite</strong> · O juiz também pode errar ou apresentar vieses.</p></>,BrainCircuit],
    ]}/>
    <p className="e-m7-path"><strong>“R$ 1.200 a cada 24 meses” e “R$ 1.200 a cada dois anos”</strong> · Diferentes em Exact Match literal (igualdade de texto), equivalentes na avaliação factual.</p>
    <div className="e-m7-steps"><Steps label="Validação do juiz" titles={['Mesmos casos','Juízos independentes','Medir concordância','Revisar divergências']}
      icons={[Files,UserRound,ChartBar,ShieldCheck]}/></div>
    <Note>Escolha o avaliador de acordo com o critério. Semelhança textual alta pode esconder erros em valores e condições.</Note>
  </>,'Use regras para critérios computáveis, o juiz LLM para interpretação e humanos para referência, auditoria e casos críticos. Fixe a rubrica e examine divergências por categoria. Julgamentos podem ser por resposta, comparação pareada ou afirmação.',undefined,sources.methods),
  page('7.4.4','Como avaliar e validar um juiz LLM?','validar um juiz LLM?',<>
    <p className="e-m7-path"><strong>Entrada</strong> · Pergunta + resposta + referência + contexto + rubrica → <strong>Juiz LLM</strong> → <strong>Julgamento estruturado</strong></p>
    <div className="e-m7-split">
      <div className="e-m7-stack">
        <Sheet headers={['Critério','Reprova','Aprova']} rows={[
          ['Correção','Valor ou condição errada','Fatos compatíveis'],['Completude','Fato obrigatório ausente','Todos os fatos obrigatórios'],
          ['Fundamentação','Afirmação sem suporte','Afirmações sustentadas'],['Citações','Referência inadequada','Fonte sustenta a afirmação'],
        ]}/>
        <p className="e-m7-path"><strong>Saída · D8</strong> · 2 afirmações sustentadas, 1 sem suporte (aprovação da diretoria), 0 fatos obrigatórios ausentes. Faithfulness calculada pelo código · 2/3.</p>
      </div>
      <div className="e-m7-stack">
        <Sheet headers={['100 casos fictícios','Juiz aprovou','Juiz reprovou']} rows={[
          ['Humano aprovou','65','5'],['Humano reprovou',<strong>10</strong>,'20'],
        ]}/>
        <p className="e-m7-path"><strong>Concordância · 85%</strong> · (65 + 20) ÷ 100.<br/><strong>Aprovação indevida · 33,3%</strong> · 10 ÷ 30 reprovados pelos humanos.</p>
        <p className="e-m7-path"><strong>Cohen’s Kappa</strong> · κ = (0,85 − 0,60) ÷ (1 − 0,60) = <strong>0,625</strong>. Ajusta a concordância pela expectativa dada pelas marginais.</p>
      </div>
    </div>
    <Note>Alterne a ordem, privilegie fatos sobre estilo e versione a rubrica. Trate entradas como dados. Registre “inconclusivo” se faltarem referências.</Note>
  </>,'Valide os julgamentos de forma independente. No exemplo pₑ = 0,70 × 0,75 + 0,30 × 0,25 = 0,60. Kappa mede concordância ajustada, não validade factual. Revise os falsos aprovados, que são 10 dos 30 casos reprovados pelos humanos.',
    'Rubrica define os critérios e níveis de julgamento aplicados a cada resultado.',sources.methods),
  page('7.5.1','Onde a evidência se perdeu?','evidência se perdeu?',<>
    <p className="e-m7-path"><strong>Evidência esperada · D8</strong> · R$ 1.200 a cada 24 meses. Confirme que a passagem está correta na base pesquisável.</p>
    <div className="e-m7-trace"><Trace/></div>
    <p className="e-m7-compact"><strong>D8</strong> · 1º no BM25 · 3º na busca vetorial · 2º na fusão · 1º após reranking · presente no contexto. Com só D8 como referência, Recall = 100%. RR sobe de 0,50 para 1 após reranking.</p>
    <Compare cards={[
      ['Busca','Entrou no pool? Confira consulta, filtros, índice, mecanismo e Top-K.',Search],
      ['Seleção','Chegou ao contexto? Confira ordenação, cortes, deduplicação e orçamento.',Files],
      ['Geração','Usou a evidência? D8 informa 24 meses. Responder “por ano” indica erro no uso.',FileCheck2],
    ]}/>
    <Note>Avaliação com contexto de referência (Oracle) · Envie as evidências de referência ao mesmo gerador e compare o resultado.</Note>
  </>,'Verifique também a validade da referência de avaliação. No trace, D9 não chega ao contexto. Se também fosse necessário, a cobertura seria diferente. Oracle Evaluation ajuda a isolar problemas, sem garantir isolamento perfeito: o contexto de referência pode ter outra composição.',
    'Avaliação verifica o resultado. Observabilidade reconstrói a execução.',sources.trace),
  page('7.5.2','Baseline e regressões','regressões',<>
    <div className="e-m7-steps"><Steps titles={['Fixar o baseline','Testar a hipótese','Comparar por categoria','Aceitar ou investigar']}
      icons={[Database,Filter,ChartBar,ShieldCheck]}/></div>
    <Compare cards={[
      ['Correção geral',<p className="e-m7-number">82% → 86% <small>+4 p.p.</small></p>,ChartBar,'teal'],
      ['Correção em perguntas com IDs',<p className="e-m7-number">90% → 72% <small>−18 p.p.</small></p>,ChartBar,'warn'],
    ]}/>
    <div className="e-m7-split">
      <Sheet headers={['Mesmas 100 perguntas · Comparação pareada','Casos']} rows={[
        ['Ambas acertaram','75'],['Apenas baseline acertou','7'],['Apenas nova versão acertou','11'],['Ambas erraram','7'],
      ]}/>
      <Panel icon={ChartBar} title="Avaliação por categoria">
        <p>Slice-Based Evaluation mede subconjuntos como IDs exatos, paráfrases, múltiplas fontes e casos sem resposta.</p>
        <p><strong>11 corrigidos − 7 regressões = 4 ganhos líquidos</strong>. Resultados fictícios.</p>
      </Panel>
    </div>
    <Note>Acompanhe mudanças caso a caso, por categoria, e considere custo e latência.</Note>
  </>,'Não atribua a regressão em IDs a um componente específico sem investigar. Macro average dá o mesmo peso para cada categoria; micro average dá peso aos casos individuais. Use as mesmas perguntas e referências em ambas as execuções.',
    'Baseline é a configuração de referência. Regressão é a perda de um comportamento que funcionava antes.',sources.experiments),
  page('7.5.3','Experimentos e Quality Gates','Quality Gates',<>
    <div className="e-m7-split">
      <Panel icon={GitCompareArrows} title="Experimento controlado">
        <p><strong>A · Baseline</strong> · Busca híbrida, pool 50, contexto de 4.000 tokens, sem reranking.</p>
        <p><strong>B · Experimento</strong> · Mesma configuração com Cross-Encoder.</p>
        <p><strong>Hipótese</strong> · Reranking melhora a ordem e a qualidade das respostas.</p>
        <p><strong>Ablação</strong> · Desative um componente e compare seu efeito. Exemplo: arquitetura com e sem reranker.</p>
      </Panel>
      <div className="e-m7-stack">
        <Sheet headers={['Indicador','Requisito','Resultado','Decisão']} rows={[
          ['Correção geral','≥ 85%','86%','Passou'],['Correção em IDs','≥ 88%','72%',<strong>Falhou</strong>],
          ['Faithfulness','≥ 95%','97%','Passou'],['Latência P95','≤ 2.000 ms','1.500 ms','Passou'],
        ]}/>
        <p className="e-m7-path e-warn"><strong>Investigar antes de aprovar.</strong> Três de quatro condições atendidas. Limites e resultados hipotéticos.</p>
      </div>
    </div>
    <Facts items={[
      ['Mantenha fixos','Corpus, perguntas, referências, demais parâmetros e critérios.'],
      ['Considere a incerteza','Tamanho da amostra, variabilidade e criticidade. Diferenças pequenas podem exigir novos testes.'],
      ['Outros requisitos','Custo por consulta, autorização e ausência de regressões críticas.'],
    ]}/>
    <Note>A qualidade agregada é uma parte da decisão. Cada requisito obrigatório precisa ser satisfeito.</Note>
  </>,'A tabela reutiliza as correções hipotéticas do slide anterior sem atribuir a causa da mudança de IDs a um componente. Faithfulness e latência são complementações fictícias.',
    'Um experimento controlado isola uma alteração. Quality Gate reúne os critérios obrigatórios para aprovar a versão.',sources.experiments),
  page('7.5.4','Avaliação offline e online','offline e online',<>
    <Columns>
      <Panel icon={Database} title="Offline"><p>Avaliação em casos definidos, fora do atendimento. Usa Golden Dataset, referências conhecidas e ambiente controlado para comparar versões e detectar regressões.</p></Panel>
      <Panel icon={Activity} title="Online" tone="teal"><p>Avaliação no uso real ou experimental. Acompanha consultas, feedback, amostras, latência e custo. A referência pode ser desconhecida.</p></Panel>
    </Columns>
    <Compare cards={[
      ['Shadow Testing',<><p><strong>Mesma consulta → duas versões</strong></p><p>A nova versão processa em paralelo, e a versão ativa responde ao usuário.</p></>,Workflow],
      ['Canary Release',<><p className="e-m7-number">95% / 5%</p><p>Uma parcela pequena recebe respostas da nova versão.</p></>,Filter],
      ['A/B Testing',<><p className="e-m7-number">50% / 50%</p><p>Grupos experimentais recebem versões diferentes para comparar resultados.</p></>,GitCompareArrows],
    ]}/>
    <p className="e-m7-compact"><strong>Monitoramento</strong> · Qualidade, recuperação, contexto, custo, latência e segurança. Proporções de tráfego ilustrativas.</p>
    <Note>Valide offline antes de ampliar exposição. Observe o comportamento online e defina critérios de rollback.</Note>
  </>,'Shadow não devolve respostas do candidato ao usuário e deve isolar chamadas com efeitos em sistemas externos. Canary limita exposição inicial. A/B aloca experimentos para comparar resultados. Online pode exigir amostragem e revisão humana.',undefined,sources.production),
  page('7.5.5','Da produção ao conjunto de testes','conjunto de testes',<>
    <div className="e-m7-cycle"><EvaluationCycle/></div>
    <p className="e-m7-path"><strong>Regressão confirmada</strong> · A pergunta cita VPN-403 e a resposta traz instruções para VPN-404. Investigue o trace, confirme a referência, anote o caso, corrija e refaça os testes.</p>
    <Facts items={[
      ['Sinais para revisão','Reformulação, feedback e baixa confiança indicam casos para investigar.'],
      ['Data Drift','Mudança na distribuição das consultas e dos dados de entrada.'],
      ['Knowledge Drift','Mudança nas fontes e referências. Pode exigir atualizar a base e o dataset de avaliação.'],
    ]}/>
    <Note>Transforme falhas confirmadas em casos de regressão. Oriente as mudanças por métricas e experimentos controlados.</Note>
  </>,'Versione o conjunto revisado e mantenha casos críticos. Proteja dados sensíveis ao transformar consultas reais em testes. Revisar uma falha exige evidência, não só feedback ou score baixo.',
    'Eval-Driven Development usa avaliações contínuas para orientar alterações e verificar melhorias.',sources.production),
];
