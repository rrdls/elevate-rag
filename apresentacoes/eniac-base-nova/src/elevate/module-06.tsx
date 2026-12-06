import { useState } from 'react';
import { Activity, BrainCircuit, ChartBar, CircleHelp, Database, FileCheck2, FileText, Files, Filter, GitBranch, ListChecks, MessageSquare, Search } from 'lucide-react';
import { Columns, Diagram, Edge, Node, Note, Panel, Quote } from './Primitives';
import { Code, Compare, Practice, Sheet, Steps } from './Teaching';
import { modulePages } from './Series';

const lessons = [
  ['6.1','O que precisa ser avaliado?','Critérios, referências e objetos.',CircleHelp],
  ['6.2','Relevância e métricas de recuperação','Precisão, cobertura e ranking.',ChartBar],
  ['6.3','Qualidade da resposta e das citações','Afirmações, fatos e evidências.',FileCheck2],
  ['6.4','Construir um golden dataset','Casos representativos e referências.',Database],
  ['6.5','Humanos, automação e juiz LLM','Escolha e validação do avaliador.',BrainCircuit],
  ['6.6','Diagnosticar a etapa que falhou','Trace e investigação.',GitBranch],
  ['6.7','Baseline, experimentos e regressões','Compare mudanças identificadas.',ListChecks],
  ['6.8','Avaliação em produção','Sinais e atualização do dataset.',Activity],
] as const;
const headings = {
  '6.1.1': "Critérios e referências, não impressão de qualidade",
  '6.1.2': "Avaliar recuperação, contexto e resposta",
  '6.2.1': "Definir o que é relevante",
  '6.2.3': "Avaliar dentro do corte: Precision@K e Recall@K",
  '6.2.4': "Ranking e MRR: quão cedo aparece o primeiro relevante?",
  '6.2.5': "Referência, relevância graduada e aplicabilidade",
  '6.2.6': "Precisão e cobertura em duas configurações",
  '6.3.1': "Relevância: atender ao que foi pedido",
  '6.3.2': "Correção: comparar com fatos de referência",
  '6.3.3': "Suporte: verificar cada afirmação no contexto",
  '6.3.4': "Completude: incluir as informações necessárias",
  '6.3.5': "Citações: existir não é sustentar",
  '6.4.1': "Um caso de teste com referências explícitas",
  '6.4.2': "Representar necessidades e dificuldades diferentes",
  '6.4.3': "Avaliar abstenção e resposta quando há suporte",
  '6.4.4': "Analisar por categoria e manter a distribuição adequada",
  '6.5.1': "Revisão humana com uma rubrica",
  '6.5.2': "Automatizar o que tem contrato verificável",
  '6.5.3': "Juiz LLM: entrada, critério e justificativa",
  '6.5.4': "Combinar métodos conforme a responsabilidade",
  '6.5.5': "Rubrica com exemplos de níveis",
  '6.5.6': "Contrato estruturado: comparação determinística",
  '6.5.7': "Suporte e validação do juiz",
  '6.5.8': "Mapa detalhado dos objetos de avaliação",
  '6.6.1': "Localizar a falha antes de mudar o prompt",
  '6.6.2': "Trace e árvore de diagnóstico",
  '6.6.3': "Um caso completo: a versão correta não chegou ao modelo",
  '6.6.4': "Casos complementares: extração e elegibilidade",
  '6.6.5': "Presença na base não é presença no contexto",
  '6.6.6': "Evidência insuficiente e condição de fronteira",
  '6.7.1': "Fixar baseline antes de acrescentar componentes",
  '6.7.2': "Um experimento: hipótese, mudança e medidas",
  '6.7.3': "Regressões e critérios para aceitar a mudança",
  '6.7.4': "Exemplo complementar: identificar e medir uma versão",
  '6.7.5': "Isolar representação, ranking e geração",
  '6.7.6': "Caso complementar: recuperação, contexto e resposta",
  '6.7.7': "Comparação de sistemas e custo da qualidade",
  '6.8.1': "Sinais de produção não são ground truth",
  '6.8.2': "Atualizar o dataset com casos reais revisados",
};
const {opening,page: chapterPage}=modulePages(6,lessons,headings);
const page: typeof chapterPage = (...args) => {
  const slide=chapterPage(...args);
  if (args[0]==='6.2.2') slide.source=chapterPage('6.2.1','','',null,'').source;
  return slide;
};
const context='O limite de reembolso é R$ 1.200 por período de 24 meses.';
const ranks=[['D2',true],['D5',false],['D4',true],['D1',false],['D9',true],['D7',true]] as const;
const percentage=(ratio:number)=> (ratio*100).toLocaleString('pt-BR',{maximumFractionDigits:1})+'%';
function Cut({top}: {top:number}) {
  const hits=ranks.slice(0,top).filter(([,relevant])=>relevant).length;
  return <Columns>
    <Panel title="Ranking fixo · referência D2, D4, D7, D9" icon={Search}>
      <Sheet headers={['Rank','ID','Relevância','No corte']} rows={ranks.map(([id,isRelevant],i)=>[
        String(i+1),id,isRelevant?'Relevante':'Não relevante',i<top?'Incluído':'Fora',
      ])}/>
    </Panel>
    <Panel title={`Corte K = ${top}`} icon={Filter} tone="teal">
      <dl className="e-vector-values"><div><dt>Precision@{top}</dt><dd>{hits}/{top} · {percentage(hits/top)}</dd></div><div><dt>Recall@{top}</dt><dd>{hits}/4 · {percentage(hits/4)}</dd></div></dl>
      <p>Precision divide pelos itens no corte. Recall divide pelos quatro relevantes de referência.</p>
    </Panel>
  </Columns>;
}
function CutLab() {
  const [top,setTop]=useState(3);
  return <>
    <div className="e-live"><div className="e-segment" aria-label="Corte de avaliação">{[3,5,6].map(k=><button type="button" key={k} aria-pressed={k===top} onClick={()=>setTop(k)}>K = {k}</button>)}</div><div aria-live="polite"><Cut top={top}/></div></div>
    <div className="e-paper"><Cut top={3}/></div>
    <Note>O ranking permanece fixo. Ampliar o corte pode aumentar recall, e precision pode subir ou descer.</Note>
  </>;
}
function Trace() {
  return <Diagram height={345} label="BM25 e Vector são entradas paralelas para fusion. D8 sobe para primeiro no rerank e o contexto recebe D8 e D2.">
    <Node x={9} y={30} w={318} h={90} icon={Search} lines={['BM25','D8 · D2 · D5']}/>
    <Node x={9} y={211} w={318} h={90} icon={Database} lines={['Vector','D2 · D9 · D8']}/>
    <Edge d="M327 75 H379 V144 H420"/><Edge d="M327 256 H379 V185 H420"/>
    <Node x={433} y={119} w={316} h={92} icon={GitBranch} lines={['Fusion','D2 · D8 · D9 · D5']}/>
    <Edge d="M749 165 H780"/>
    <Node x={793} y={119} w={316} h={92} icon={ListChecks} lines={['Rerank','D8 · D2 · D9 · D5']} tone="dark"/>
    <Edge d="M1109 165 H1140"/>
    <Node x={1153} y={119} w={320} h={92} icon={FileText} lines={['Contexto','D8 · D2']} tone="teal"/>
  </Diagram>;
}

function Agreement() {
  return <Diagram height={300} label="Especialistas e juiz avaliam os mesmos cem exemplos de forma independente e suas decisões são comparadas.">
    <Node x={25} y={101} w={285} h={95} icon={Files} lines={['100 exemplos']}/>
    <Edge d="M310 148 H385 V63 H500"/><Edge d="M385 148 V233 H500"/>
    <Node x={513} y={19} w={387} h={88} icon={ListChecks} lines={['Revisão humana']}/>
    <Node x={513} y={189} w={387} h={88} icon={BrainCircuit} lines={['Juiz LLM']}/>
    <Edge d="M900 63 H977 V130 H1055"/><Edge d="M900 233 H977 V165 H1055"/>
    <Node x={1068} y={101} w={395} h={95} icon={ChartBar} lines={['Comparar','concordância']} tone="teal"/>
  </Diagram>;
}
function EvaluationCycle() {
  return <Diagram height={365} label="Golden dataset, desenvolvimento, avaliação offline, produção, logs e feedback e novos casos; os casos revisados voltam ao dataset.">
    <Node x={24} y={21} w={405} h={84} icon={Database} lines={['Golden dataset']} tone="teal"/>
    <Edge d="M429 63 H528"/>
    <Node x={541} y={21} w={405} h={84} icon={BrainCircuit} lines={['Desenvolvimento']}/>
    <Edge d="M946 63 H1045"/>
    <Node x={1058} y={21} w={405} h={84} icon={ListChecks} lines={['Avaliação offline']}/>
    <Edge d="M1260 105 V218"/>
    <Node x={1058} y={231} w={405} h={84} icon={Activity} lines={['Produção']} tone="dark"/>
    <Edge d="M1058 273 H959"/>
    <Node x={541} y={231} w={405} h={84} icon={FileText} lines={['Logs e feedback']}/>
    <Edge d="M541 273 H442"/>
    <Node x={24} y={231} w={405} h={84} icon={FileCheck2} lines={['Revisar novos casos']}/>
    <Edge d="M226 231 V118" dashed/>
  </Diagram>;
}

export const module06 = [
  opening,
  page('6.1','Avalie com critérios e referências','critérios e referências',<>
    <Quote>Qual é o limite de reembolso?</Quote>
    <Compare cards={[
      ['Referência',<p className="e-big-value">R$ 1.200</p>,FileCheck2,'teal'],
      ['Resposta fluente, valor trocado',<p className="e-big-value">R$ 1.500</p>,MessageSquare,'warn'],
    ]}/>
    <Note>Defina o que conta como acerto antes de comparar versões.</Note>
  </>,'O trace mostrou passos e resultados. Agora vamos julgar cada etapa usando perguntas e referências.'),
  page('6.1.1','Escolha casos que representem a aplicação','representem a aplicação',<Sheet headers={['Componente da avaliação','Decisão']} rows={[
    ['Critérios','Especifique o que conta como valor correto, condição completa ou evidência suficiente.'],
    ['Referência','Use fontes adequadas, perguntas representativas, variações e casos difíceis.'],
    ['Comparação','Identifique as versões e mantenha condições equivalentes.'],
    ['Revisão','Use especialistas para referências e casos críticos.'],
  ]} note="Uma demonstração isolada ajuda a observar um caso. Uma avaliação reproduzível exige critérios e condições registrados."/>,'Relacione fluência e correção ao caso anterior.'),
  page('6.1.2','Recuperação, contexto e resposta têm critérios próprios','têm critérios próprios',<>
    <Steps label="Preparação" titles={['Fontes','Parsing','Chunking','Indexação']} icons={[FileText,Search,Filter,Database]}/>
    <Steps label="Consulta e geração" titles={['Retrieval','Ranking','Contexto','LLM','Resposta']} icons={[Search,ListChecks,FileText,BrainCircuit,FileCheck2]}/>
    <Note>Recuperação mede evidências e posições. Contexto mede aplicabilidade, suficiência e ruído. Resposta mede atendimento, correção, suporte, completude e citações.</Note>
  </>,'Encontrar um item não comprova que ele chegou ao contexto. Médias por estágio não estabelecem causalidade sozinhas.'),
  page('6.2','A unidade muda a interpretação da métrica','interpretação da métrica',<Practice title="Compare dois perfis locais" task="Com ACME publicado, compare dois perfis. Abra métricas e casos individuais." see="Relacione precision, recall e MRR aos documentos relevantes do golden dataset." scope="A interface mede documentos. Avaliar chunks ou fatos exige outra unidade de referência." target="comparacao"/>,'Localize a unidade e o corte antes de interpretar o percentual.'),
  page('6.2.1','Defina o que é relevante para a pergunta','relevante para a pergunta',<Sheet headers={['Evidência','Papel no caso de home office','Como julgar']} rows={[
    ['C17','Regra','Contém a resposta diretamente.'],
    ['C18','Exceção','Traz uma condição que pode mudar a resposta.'],
    ['C44','Procedimento','Explica como executar o pedido.'],
    ['C81','Menção a home office','O assunto sozinho pode ser insuficiente.'],
  ]} note="Defina unidade, estágio, aplicabilidade, público e vigência. Neste exemplo, a decisão é relevante ou não relevante."/>,'A regra e a exceção precisam aparecer na referência quando exigidas pela pergunta.'),
  page('6.2.2','Precision e recall usam denominadores diferentes','denominadores diferentes',<>
    <Compare cards={[
      ['Referência · 4 relevantes',<Code>D1, D4, D8, D10</Code>,FileCheck2],
      ['Recuperação · 5 retornados',<Code>D1, D2, D4, D7, D8</Code>,Search],
    ]}/>
    <Sheet headers={['Métrica','Cálculo','Resultado']} rows={[
      ['Precision','3 relevantes retornados ÷ 5 retornados','60%'],
      ['Recall','3 relevantes retornados ÷ 4 de referência','75%'],
    ]} note="D1, D4 e D8 foram encontrados. D2 e D7 são ruído; D10 ficou de fora."/>
  </>,'Um único resultado correto pode dar precision 100% com baixo recall. Retorno vazio exige convenção. Sem referência relevante, as métricas documentais são não aplicáveis no projeto.'),
  page('6.2.3','Mude K sem trocar o ranking','sem trocar o ranking',<CutLab/>,'Compare os mesmos seis itens nos três cortes. Se retornarem menos de K resultados, declare a verdadeira convenção do denominador.'),
  page('6.2.3','Como o corte muda precision e recall','muda precision e recall',<Sheet headers={['K','Precision@K','Recall@K']} rows={[
    ['3','2/3 ≈ 66,7%','2/4 = 50%'],['5','3/5 = 60%','3/4 = 75%'],['6','4/6 ≈ 66,7%','4/4 = 100%'],
  ]} note="O corte delimita o conjunto disponível ao próximo estágio. Registre unidade, estágio, referência e convenção para retornos curtos."/>,'A tabela consolida os três estados da atividade.'),
  page('6.2.4','Quando aparece o primeiro relevante?','o primeiro relevante?',<>
    <Sheet headers={['Query','Primeiro relevante','Reciprocal rank']} rows={[
      ['Q1','Rank 1','1'],['Q2','Rank 2','0,5'],['Q3','Rank 4','0,25'],
    ]}/>
    <Quote>MRR = (1 + 0,5 + 0,25) ÷ 3 ≈ 0,583</Quote>
    <Note>Sem relevante no conjunto avaliado, RR = 0. Um relevante em rank 47 fica fora de Top-5.</Note>
  </>,'O projeto usa documentos únicos dentro de K. MRR mede a posição média recíproca do primeiro acerto; não mede cobertura de todas as evidências.'),
  page('6.2.5','Relevância pode ter níveis','pode ter níveis',<Sheet headers={['Nível','Rubrica ilustrativa']} rows={[
    ['0','Irrelevante'],['1','Parcialmente relevante'],['2','Relevante'],['3','Altamente relevante'],
  ]} note="O grau depende da pergunta e da aplicabilidade da fonte. Avaliadores podem revisar público e vigência."/>,'C17, C18 e C44 contribuem de formas diferentes. C81 apenas menciona o tema. A escala é uma referência humana, diferente da similaridade do banco.'),
  page('6.2.6','Duas configurações, duas coberturas','duas coberturas',<>
    <Compare cards={[
      ['A · 2 retornados, 2 relevantes',<><p className="e-big-value">Precision 100%</p><p>Recall 40%</p></>,Search],
      ['B · 10 retornados, 5 relevantes',<><p className="e-big-value">Recall 100%</p><p>Precision 50%</p></>,Search],
    ]}/>
    <Note>Referência com cinco relevantes. Observe condições que ficaram de fora, espaço, ruído e custo.</Note>
  </>,'Compare A como 2/2 e 2/5, B como 5/10 e 5/5. Escolha pelo objetivo.'),
  page('6.3','Abra a citação e verifique a frase','verifique a frase',<Practice title="Confira o trecho citado" task="Abra uma fonte citada e compare o trecho com cada afirmação da resposta." see="Separe existência, localização literal e suporte ao que foi dito." scope="O teste literal de citação do projeto cobre um contrato específico. A avaliação de suporte lê o significado da passagem." target="chat"/>,'Mostre que encontrar um documento relevante não basta para assegurar toda a resposta.'),
  page('6.3.1','A resposta traz o valor pedido?','traz o valor pedido?',<>
    <Quote>Qual é o limite de reembolso?</Quote>
    <Compare cards={[
      ['Histórico da política','A política foi criada em 2022, passou por três revisões e cobre equipamentos de trabalho remoto. Falta o limite.',FileText,'warn'],
      ['Atende à pergunta','O limite de reembolso é de R$ 1.200 a cada 24 meses.',FileCheck2],
    ]}/>
    <Note>Se a pergunta também pedir equipamentos, inclua a lista pedida.</Note>
  </>,'O exemplo fictício separa assunto relacionado de atendimento ao pedido.'),
  page('6.3.2','Compare os fatos com a referência','com a referência',<>
    <Quote>Referência · R$ 1.200 a cada 24 meses.</Quote>
    <Sheet headers={['Resposta','Valor e intervalo','Conferência']} rows={[
      ['A','R$ 1.200 a cada 24 meses','Valor e intervalo corretos.'],
      ['B','R$ 1.500 a cada 24 meses','Valor incorreto.'],
      ['C','R$ 1.200 a cada 12 meses','Intervalo incorreto.'],
    ]}/>
  </>,'Omissão é uma dimensão de completude. A correção compara os fatos afirmados com a referência.'),
  page('6.3.3','Verifique o suporte de cada afirmação','suporte de cada afirmação',<>
    <Quote>{context}</Quote>
    <Sheet headers={['Afirmação gerada','Suporte na passagem']} rows={[
      ['C1 · Limite de R$ 1.200','Sim'],['C2 · Período de 24 meses','Sim'],['C3 · Aprovação obrigatória do diretor','Sem suporte'],
    ]} note="A medida didática marca 2 de 3 afirmações sustentadas, cerca de 66,7%."/>
  </>,'A afirmação C3 pode ser verdadeira em outra fonte; este contexto não a sustenta. Acerto por coincidência não valida o retrieval.'),
  page('6.3.4','A resposta cobriu os fatos necessários?','cobriu os fatos necessários?',<Sheet headers={['Fato esperado','Presente na resposta']} rows={[
    ['F1 · R$ 1.200','Sim'],['F2 · 24 meses','Sim'],['F3 · Monitor','Ausente'],['F4 · Teclado','Ausente'],['F5 · Mouse','Ausente'],['F6 · Cadeira ergonômica','Ausente'],
  ]} note="A resposta traz valor e período, 2 de 6 fatos. A contagem pressupõe um pedido que inclui equipamentos."/>,'Os fatos podem ter importâncias distintas. Defina o critério de completude antes da comparação.'),
  page('6.3.5','A citação sustenta só parte da frase','sustenta só parte da frase',<>
    <Compare cards={[
      ['Resposta com Fonte 1','O limite é R$ 1.200 e o benefício pode ser utilizado a cada 24 meses. [Fonte 1]',FileText],
      ['Passagem citada','O limite é R$ 1.200.',FileCheck2],
    ]}/>
    <Steps titles={['Resposta','Abrir fonte','Ler passagem','Verificar suporte']} icons={[FileText,Search,FileText,FileCheck2]}/>
    <Note>O valor pode ser conferido na Fonte 1. O período exige outra evidência.</Note>
  </>,'Separe existência, validade literal e suporte de cada afirmação.'),
  page('6.4','Leia as referências de um teste','referências de um teste',<Practice title="Perguntas com e sem resposta" task="Publique ACME e abra os casos de uma comparação. Identifique perguntas diretas, paráfrases, códigos e casos sem resposta." see="Confira a referência de documentos e o comportamento de abstenção esperado." scope="O laboratório usa dez perguntas fixas de ACME." target="comparacao"/>,'Perguntas e referências precisam representar as dificuldades da aplicação. O app não oferece editor genérico de dataset.'),
  page('6.4.1','Cada caso precisa de referências explícitas','referências explícitas',<Compare cards={[
    ['rag-eval-001 · caso respondível',<Code>{'category: home-office\ndifficulty: medium\nanswerable: true\ncountry: BR\nlanguage: pt-BR\n\nPergunta: Posso comprar monitor e\ncadeira usando o benefício?'}</Code>,Database],
    ['Fatos e unidades',<><p><strong>Fatos esperados.</strong> Monitor e cadeira ergonômica elegíveis, limite total de R$ 1.200 e intervalo de 24 meses.</p><p><strong>Chunks relevantes.</strong> <code>chunk-17</code> e <code>chunk-18</code>.</p></>,FileCheck2],
  ]}/>,'Dados de um JSON conceitual. Documento e chunk são unidades diferentes. O app usa casos fixos ACME.'),
  page('6.4.2','Diversifique as dificuldades do dataset','dificuldades do dataset',<Sheet headers={['Caso','Falha que pode revelar']} rows={[
    ['Direta','Perda da regra explícita.'],['Paráfrase ou erro','Dependência de vocabulário.'],['ID/código','Ocorrência incorreta.'],['Múltiplas evidências','Perda de condições, exceção ou complemento.'],
    ['Conflito de versões','Vigência ou escopo errado.'],['Ambiguidade','Resposta que inventa em vez de esclarecer.'],['Sem resposta','Resposta apesar de suporte insuficiente.'],
  ]}/>,'A categoria ajuda a testar uma dificuldade. Ela não prescreve uma arquitetura.'),
  page('6.4.2','Uma compra pode exigir mais de um trecho','mais de um trecho',<>
    <Quote>Monitor de R$ 1.000 e cadeira de R$ 400 no mesmo benefício.</Quote>
    <Compare cards={[
      ['Elegibilidade','Confirme os dois equipamentos na política.',FileText],
      ['Limite total','Os R$ 1.400 da compra excedem os R$ 1.200 disponíveis no exemplo.',FileCheck2],
    ]}/>
    <Note>O caso exige evidências sobre itens e sobre o limite total.</Note>
  </>,'Exemplo ilustrativo que testa cobertura de múltiplas evidências.'),
  page('6.4.3','Teste a abstenção e as falsas recusas','abstenção e as falsas recusas',<Compare cards={[
    ['rag-eval-002 · caso sem resposta',<Code>{'category: unknown\ndifficulty: medium\nanswerable: false\n\nA empresa paga estacionamento residencial?\n\nexpected_behavior: abstain\nrelevant_chunks: []'}</Code>,Database],
    ['Critérios','Abster-se com suporte insuficiente e responder quando há evidência. Casos ambíguos podem exigir esclarecimento.',FileCheck2],
  ]}/>,'Ausência de suporte na base e inexistência do benefício são julgamentos diferentes.'),
  page('6.4.4','A composição do dataset afeta a média','afeta a média',<Sheet headers={['Categoria','Casos ilustrativos']} rows={[
    ['Perguntas diretas','200'],['Paráfrases','150'],['IDs/códigos','100'],['Multi-documento','100'],['Ambíguas','50'],['Sem resposta','100'],['Conflito de versão','50'],
  ]} note="Confira a distribuição e os casos críticos. A média global depende de composição e pesos."/>,'Revise referências e dados sensíveis antes de incorporar casos. Um conjunto dominado por casos fáceis pode produzir uma leitura otimista.'),
  page('6.5','Compare decisões do juiz com a referência','do juiz com a referência',<Practice title="Valide o juiz LLM" task="Com orçamento e autorização, habilite o juiz na comparação e inspecione resultados por caso." see="Compare os julgamentos com as referências e com revisão humana." scope="O juiz consome créditos. Os indicadores do laboratório são booleanos e a rubrica da aula usa 0 a 2." target="comparacao"/>,'Escolha quem avalia segundo o critério.'),
  page('6.5.1','A rubrica dá critérios comuns aos revisores','critérios comuns aos revisores',<Sheet headers={['Critério','Referência do julgamento']} rows={[
    ['Correctness','Fatos corretos em relação à referência.'],
    ['Completude','Informação necessária para o pedido.'],
    ['Faithfulness','Afirmações sustentadas pelo contexto fornecido.'],
  ]} note="Escala didática: 0 falha, 1 atendimento parcial, 2 atendimento. Inclua exemplos e resolva divergências."/>, 'Especialistas avaliam nuances e aplicabilidade. Priorize casos críticos e a qualidade da referência.'),
  page('6.5.2','Automatize contratos verificáveis','contratos verificáveis',<Sheet headers={['Avaliação','O que se pode automatizar']} rows={[
    ['Recuperação','Calcular métricas com query, resultados e relevância de referência.'],
    ['Campo estruturado','Comparar valor esperado e retornado, como status=RESOLVED.'],
    ['Linguagem natural','Aplicar critérios semânticos quando diferentes redações podem ser válidas.'],
  ]} note="A avaliação precisa corresponder ao critério. Sobreposição de palavras não comprova igualdade de sentido."/>,'Separe verificação determinística de avaliação de significado.'),
  page('6.5.3','O juiz recebe a referência adequada ao critério','referência adequada ao critério',<>
    <Steps titles={['Pergunta, resposta e referência','Aplicar critério','Resultado estruturado','Justificativa']} icons={[FileText,ListChecks,BrainCircuit,FileCheck2]}/>
    <Compare cards={[
      ['Corretude no exemplo',<><p>Pergunta: qual é o limite de reembolso?</p><p>Referência: R$ 1.200. Resposta: R$ 1.500.</p></>,FileText],
      ['Saída ilustrativa · 0 a 2',<Code>{'{\n  "score": 0,\n  "reason": "O valor contradiz a referência."\n}'}</Code>,BrainCircuit],
    ]}/>
    <Note>Para suporte, envie o contexto fornecido. O demo retorna supported, correct, complete e reason.</Note>
  </>,'O juiz varia com estilo e prompt. Compare com avaliação humana. Poucos acordos não demonstram confiabilidade geral.'),
  page('6.5.4','Combine métodos no relatório','métodos no relatório',<>
    <Steps titles={['Dataset','Sistema RAG','Resultados, contexto e resposta','Avaliar por critério','Relatório']} icons={[Database,BrainCircuit,FileText,ListChecks,FileCheck2]}/>
    <Sheet headers={['Objeto','Método']} rows={[
      ['Recuperação','Precision, recall e MRR com referência de relevância.'],
      ['Contexto','Conferir relevância, suficiência e ruído.'],
      ['Resposta','Regras quando verificáveis, juiz validado e revisão humana.'],
    ]}/>
    <Note>Registre o que foi medido, com qual método e referência. Casos críticos podem exigir especialistas.</Note>
  </>,'Diferencie o relatório de métricas automáticas e a revisão de significado.'),
  page('6.5.5','A mesma escala pode medir três coisas','medir três coisas',<Sheet headers={['Critério','0 · Falha','1 · Parcial','2 · Atende']} rows={[
    ['Correctness','Incorreta','Parcialmente correta','Totalmente correta'],
    ['Completeness','Informações essenciais ausentes','Parcialmente completa','Completa'],
    ['Faithfulness','Afirmações sem suporte','Parcialmente sustentada','Totalmente sustentada'],
  ]} note="Escala didática 0–2. Dê exemplos que delimitem os níveis e use a referência de cada critério."/>,'No demo os indicadores são booleanos. Delimite 0 e 1 de faithfulness com exemplos da rubrica antes da anotação.'),
  page('6.5.6','Um status permite comparação determinística','comparação determinística',<>
    <Quote>Qual é o status do ticket INC-8429?</Quote>
    <Compare cards={[
      ['Valor esperado',<Code>RESOLVED</Code>,FileCheck2],
      ['Saída estruturada',<Code>{'{\n  "status": "RESOLVED"\n}'}</Code>,FileText],
    ]}/>
  </>,'Compare o campo de um contrato estruturado. Uma explicação em linguagem natural pode ter várias redações válidas.'),
  page('6.5.7','Valide o juiz nos mesmos casos','nos mesmos casos',<>
    <Agreement/>
    <Note>Compare as avaliações dos mesmos casos. Em suporte, confronte cada afirmação da resposta com o contexto efetivamente enviado.</Note>
    <Note>Exemplo ilustrativo. Domínio, estilo, prompt e vieses podem afetar o resultado.</Note>
  </>,'Análise local de concordância não garante confiabilidade no restante do domínio.'),
  page('6.5.8','Três objetos alimentam o relatório','alimentam o relatório',<>
    <Steps label="Execução sob avaliação" titles={['Golden dataset','Sistema RAG','Recuperação, contexto e resposta']}/>
    <Compare cards={[
      ['Documentos recuperados','Precision@K, Recall@K, Ranking e MRR.',Search],
      ['Contexto final','Relevância, suficiência e ruído.',FileText],
      ['Resposta gerada','Atendimento, correção, suporte, completude e citações.',FileCheck2],
    ]}/>
    <Note>O relatório vincula cada medida à etapa e à sua referência.</Note>
  </>,'Use medidas que correspondam à responsabilidade de cada estágio.'),
  page('6.6','Localize a primeira perda no trace','primeira perda no trace',<Practice title="Em qual etapa a evidência saiu?" task="Abra lista, filtros, reranking, descartes e contexto depois de consultar." see="Diferencie ausência da fonte, ausência no pool, posição baixa e exclusão do contexto." scope="O resultado é um recorte consultado da base. A ingestão precisa ser confirmada separadamente." target="chat"/>,'Não mude o prompt antes de localizar onde a evidência sumiu.'),
  page('6.6.1','Onde procurar a causa do erro','a causa do erro',<Sheet headers={['Etapa','O que verificar','Exemplo']} rows={[
    ['Fonte e ingestão','Informação existe e entrou no índice?','Política disponível e nunca ingerida.'],
    ['Parsing e chunks','Relações e condições preservadas?','Tabela separou plano e limite.'],
    ['Busca e filtros','Resultado elegível no pool?','País incorreto exclui a política.'],
    ['Ranking','Posição dentro do corte?','Rank 17 em um corte de cinco.'],
    ['Contexto','Passagem suficiente foi enviada?','Versão antiga ou exceção perdida.'],
    ['Geração','Interpretou e citou a evidência?','“Acima de R$ 5.000” vira “a partir de R$ 5.000”.'],
  ]}/>,'A falha também pode estar nas instruções do prompt. Confirme a passagem realmente enviada antes de mudar modelo ou prompt.'),
  page('6.6.2','Trace de Portugal · siga os IDs','siga os IDs',<>
    <Quote>“limite monitor portugal” · country = PT</Quote>
    <Trace/>
    <Note>D8 sobe da segunda para a primeira posição no reranking. D9 e D5 ficam fora do contexto. O exemplo registra ordens, sem scores ou motivos de descarte.</Note>
  </>,'Os canais BM25 e Vector aparecem como entradas paralelas da fusão.'),
  page('6.6.2','Cada resposta orienta o próximo diagnóstico','orienta o próximo diagnóstico',<Sheet headers={['Pergunta em ordem','Se não','Se sim']} rows={[
    ['A informação existe na fonte?','Conhecimento ausente','Verifique ingestão'],
    ['Foi ingerida corretamente?','Falha de ingestão','Verifique recuperação'],
    ['O chunk correto foi recuperado?','Falha de recuperação','Verifique ranking'],
    ['Está dentro do corte?','Falha de ranking','Verifique contexto'],
    ['Foi enviado ao LLM?','Falha de contexto','Verifique geração'],
    ['A resposta usa bem a evidência?','Falha de geração','Revise referência e critérios'],
  ]} note="Investigue a primeira perda observável. Revise a referência se o trace ainda não explicar a diferença."/>,'Siga os ramos na ordem, sem concluir causa antes de conferir a evidência.'),
  page('6.6.3','A política vigente foi recuperada e ficou fora','ficou fora',<Sheet headers={['Estágio','Offboarding']} rows={[
    ['Fonte vigente','OFFBOARDING-2026: 5 dias úteis após desligamento.'],
    ['Ingestão','Versão vigente indexada.'],
    ['Retrieval Top-5','2024 em primeiro, 2026 em segundo.'],
    ['Contexto Top-1','Só OFFBOARDING-2024.'],
    ['Resposta obtida','10 dias.'],
  ]} note="Teste aplicabilidade, ranking e seleção. Confira o trace da mudança."/>,'O diagnóstico preserva a distinção entre disponibilidade, recuperação e envio ao modelo.'),
  page('6.6.4','Parsing e metadados podem falhar antes da busca','antes da busca',<Compare cards={[
    ['Relação perdida',<><p>Basic = 500, Pro = 1.000, Enterprise = 5.000.</p><Code>{'Basic Pro Enterprise\n500 1000 5000'}</Code></>,FileText,'warn'],
    ['Atributo perdido',<Code>{'Documento correto: country = BR\nNo índice: country = null\nFiltro executado: country = BR'}</Code>,Filter,'warn'],
  ]}/>,'No primeiro caso, a extração perde a associação linha–valor. No segundo, o atributo incorreto afeta elegibilidade.'),
  page('6.6.5','Descubra a primeira fronteira que exclui a fonte','primeira fronteira que exclui a fonte',<Sheet headers={['Fronteira','Exemplo']} rows={[
    ['Ingestão','Documento fora da base.'],
    ['Recuperação','Documento existe, mas a busca não o retorna.'],
    ['Seleção de contexto','Documento no rank 2. Só ranks 1, 3 e 4 foram enviados.'],
  ]}/>,'Esses estados exigem verificações em estágios distintos.'),
  page('6.6.6','O tema certo pode vir sem o valor','sem o valor',<Compare cards={[
    ['Passagem relacionada','O plano Enterprise possui SLA diferenciado.',Search],
    ['Evidência necessária','SLA Enterprise = 99,99%.',FileCheck2],
  ]}/>,'O assunto sozinho não resolve o pedido.'),
  page('6.6.6','Acima de R$ 5.000 exclui a igualdade','exclui a igualdade',<>
    <Quote>Despesas ACIMA de R$ 5.000 precisam de aprovação.</Quote>
    <Compare cards={[
      ['Pergunta','Uma despesa de exatamente R$ 5.000 precisa de aprovação?',CircleHelp],
      ['Limite da afirmação','“Sim” não é sustentado por esta regra. A igualdade fica fora da condição “acima”.',FileCheck2],
    ]}/>
    <Note>Se houver outras regras para essa despesa, consulte suas fontes.</Note>
  </>,'Diferencie evidência insuficiente e interpretação errada de um operador.'),
  page('6.7','Compare perfis no mesmo snapshot','no mesmo snapshot',<Practice title="Mesmo snapshot, mesmas perguntas" task="Comece com dois perfis iguais e altere uma configuração. Execute novamente." see="Compare parâmetros, métricas, duração e casos. Exporte o relatório." scope="A tela usa um snapshot. Comparar reindexações e modelos de embedding exige os demos separados." target="comparacao"/>,'Identifique baseline e configuração efetiva antes de interpretar as diferenças.'),
  page('6.7','Observe uma regressão por caso','regressão por caso',<Practice title="Demonstrar regressão de contexto" task="Use Demonstrar regressão de contexto e execute a comparação local." see="Compare a média, os casos e o efeito do orçamento de 1 caractere no contexto." scope="O exemplo induz uma falha controlada e roda sem créditos." target="comparacao"/>,'O experimento é didático e não é um benchmark universal.'),
  page('6.7.1','Fixe a versão de referência','versão de referência',<>
    <Sheet headers={['Registrar','Para controlar']} rows={[
      ['Corpus, snapshot e dataset','Informação publicada e conjunto de perguntas.'],
      ['Modelo, chunking, filtros e K','Representação, elegibilidade e cortes.'],
      ['Prompt e geração','Entrada efetiva e modo de resposta.'],
    ]}/>
    <Steps label="Composição possível" titles={['Processar query','Filtrar','BM25 e Dense','Fundir pool','Reranking','Deduplicar e selecionar']} icons={[Search,Filter,Database,GitBranch,ListChecks,FileText]}/>
    <Note>Teste lexical, vetorial e híbrido conforme o tipo de pergunta. Se o candidato existe, mas tem posição baixa, teste refinamento.</Note>
  </>,'O desenho inclui componentes opcionais. Um mecanismo simples pode atender ao caso.'),
  page('6.7.2','Teste uma mudança com as mesmas perguntas','com as mesmas perguntas',<>
    <Quote>Hipótese · Dense sozinho perde evidência para IDs. Testar um canal lexical com fusão.</Quote>
    <Sheet headers={['Etapa','O que medir']} rows={[
      ['Pool','Cobertura da referência no corte inicial.'],['Ranking','Posição dos relevantes e MRR.'],['Contexto','Evidência necessária, tokens e ruído.'],['Resposta','Correção, suporte, completude e citações.'],['Sistema','Latência e custo.'],
    ]}/>
  </>,'Use as mesmas perguntas e referências. Uma comparação com várias mudanças mede o sistema, sem identificar um componente causal.'),
  page('6.7.2','O mesmo K afeta várias medidas','afeta várias medidas',<Sheet headers={['K','Recall','Precision','Tokens','Correctness']} rows={[
    ['3','68%','82%','2.100','74%'],['5','79%','75%','3.200','82%'],['10','91%','61%','5.900','84%'],['20','96%','43%','10.800','80%'],
  ]} note="Dados hipotéticos. Aumentar K muda o corte. Confira unidade, dataset, snapshot e configuração efetiva."/>,'F1 lexical e correctness medem objetos diferentes. Validade literal de citação e judge não substituem conferência de suporte.'),
  page('6.7.3','A média pode esconder uma regressão em IDs','regressão em IDs',<>
    <Compare cards={[
      ['Antes','Correctness geral 82% · IDs 90%.',ChartBar],
      ['Depois','Correctness geral 86% · IDs 72%.',ChartBar,'warn'],
    ]}/>
    <Steps label="Decisão" titles={['Executar dataset','Comparar baseline','Conferir limites','Aceitar ou investigar']} icons={[Database,ChartBar,Filter,GitBranch]}/>
    <Note>Antes de aceitar, confira casos críticos, sem resposta, referências, restrições do juiz, custo e latência.</Note>
  </>,'Valores ilustrativos. Uma melhora média não exime de investigar a piora no segmento de IDs.'),
  page('6.7.4','Identifique e meça o baseline','meça o baseline',<Columns>
    <Panel icon={Database} title="Configuração ilustrativa"><Code>{'Embedding A\nBusca vetorial\nTop-K = 5\nSem reranking\nPrompt v1'}</Code></Panel>
    <Panel icon={ChartBar} title="Medições de referência" tone="teal"><Sheet headers={['Métrica','Baseline']} rows={[
      ['Recall@5','71%'],['Precision@5','63%'],['Answer Correctness','76%'],['Faithfulness','84%'],['Latência p50','1,8 s'],
    ]}/></Panel>
  </Columns>,'Compare o embedding B com o A sobre a mesma versão lógica de corpus e as mesmas perguntas. O índice precisa corresponder ao modelo usado.'),
  page('6.7.5','Isole representação, ranking e geração','ranking e geração',<Sheet headers={['Mudança','O que manter ou observar','Exemplo']} rows={[
    ['Embedding A → B','Mesmo corpus, chunking, Top-K e reranker. Reindexe para o novo espaço.','Recall@5: 71% → 79%.'],
    ['Reranking','Mesmo conjunto disponível. Observe a ordem.','Recall@50 = 96% nos dois. MRR: 0,59 → 0,82.'],
    ['Prompt A → B','Contexto idêntico.','Compare a resposta sob o mesmo suporte.'],
  ]} note="Um ganho de recall sozinho não mede todas as dimensões."/>,'Os valores são hipotéticos. Isole as condições que permitem atribuir uma mudança.'),
  page('6.7.6','Recuperação do caso de reembolso','caso de reembolso',<>
    <Quote>Qual é o limite de reembolso para monitor e com que frequência posso solicitar?</Quote>
    <Compare cards={[
      ['Referência','R$ 1.200 a cada 24 meses. Evidências esperadas: C17 e C18.',FileCheck2],
      ['Retorno em ordem',<Code>C17 ✓ · C52 ✗ · C18 ✓ · C81 ✗ · C90 ✗</Code>,Search],
    ]}/>
    <Note>Precision = 2/5 = 40%. Recall = 2/2 = 100%.</Note>
  </>,'O ranking inclui todos os relevantes e também três itens fora da referência.'),
  page('6.7.6','O contexto mantém os fatos e também ruído','fatos e também ruído',<Sheet headers={['Trecho enviado','Conteúdo']} rows={[
    ['C17','Monitor, teclado, mouse e cadeira ergonômica são elegíveis.'],
    ['C18','Limite total de R$ 1.200 por período de 24 meses.'],
    ['C52','Política de viagens internacionais.'],
  ]} note="C17 e C18 sustentam o pedido. C52 introduz um assunto diferente no contexto."/>,'A suficiência do contexto e seu ruído precisam de medidas próprias.'),
  page('6.7.6','A mesma evidência permite avaliar três respostas','avaliar três respostas',<Sheet headers={['Resposta','O que foi dito','Conferência']} rows={[
    ['A','Monitor elegível. R$ 1.200 a cada 24 meses.','Condições presentes.'],
    ['B','O limite é R$ 1.200.','Período ausente.'],
    ['C','R$ 1.200 a cada 24 meses, com aprovação prévia do diretor.','Aprovação sem suporte.'],
  ]} note="Correção, completude e suporte registram falhas diferentes."/>,'A ausência de suporte não confirma que a aprovação seja falsa.'),
  page('6.7.7','Dois sistemas sobre 1.000 consultas','1.000 consultas',<Compare cards={[
    ['Sistema A',<Code>{'Vector Search\nEmbedding A\nTop-K = 5'}</Code>,Search],
    ['Sistema B',<Code>{'Hybrid Search\nEmbedding A\nTop-K = 10\nReranker'}</Code>,GitBranch],
  ]}/>,'Dataset ilustrativo. K e componentes variam ao mesmo tempo, então esta é uma comparação de sistemas completos.'),
  page('6.7.7','Compare a qualidade e o custo de cada sistema','custo de cada sistema',<Sheet headers={['Métrica','Sistema A','Sistema B']} rows={[
    ['Recall no respectivo K','72% @5','91% @10'],['MRR','0,64','0,82'],['Answer Correctness','76%','87%'],
    ['Faithfulness','86%','92%'],['Média de chunks no contexto','5','5'],['Latência','1,5 s','2,1 s'],
  ]} note="Exemplo hipotético. Compare casos, qualidade, custo e latência sob o contrato de cada sistema."/>,'O contraste não isola a influência de um componente.'),
  page('6.8','Produção fornece novos casos para avaliar','novos casos para avaliar',<>
    <Steps titles={['Avaliar offline','Observar produção','Revisar casos','Testar novamente']} icons={[ListChecks,Activity,FileText,ChartBar]}/>
    <Note>Preserve as referências e critérios, mesmo quando as perguntas reais motivam a atualização do dataset.</Note>
  </>,'O ciclo offline continua depois de publicar o sistema.'),
  page('6.8.1','Sinais operacionais orientam a investigação','orientam a investigação',<Sheet headers={['Sinal','Exemplos']} rows={[
    ['Busca','Consulta sem resultados ou com score baixo.'],['Uso','Perguntas repetidas, reformuladas ou respostas rejeitadas.'],['Operação','Fallback e latência elevada.'],
  ]} note="Revise a fonte e a evidência; proteja dados sensíveis antes de transformar logs em casos rotulados."/>,'Logs ou feedback registram sinais, não referências verificadas.'),
  page('6.8.2','Atualize o dataset com casos revisados','com casos revisados',<>
    <EvaluationCycle/>
    <Quote>“Empresa paga cadeira?” pode revelar uma variação ausente no teste formal sobre equipamentos.</Quote>
    <Note>Revise a pergunta e suas evidências, versionando o caso e reexecutando os testes. O Módulo 7 usa essa avaliação para escolher uma evolução de arquitetura.</Note>
  </>,'Ampliar o conjunto de testes não muda automaticamente os pesos do modelo.'),
];
