import { useId, useState } from 'react';
import { ArrowRight, BookOpen, BrainCircuit, Database, Files, FileText, GitMerge, Hash, Layers, ListChecks, MessageSquare, Search } from 'lucide-react';
import { Columns, Diagram, Edge, Node, Note, Panel, Quote } from './Primitives';
import { Code, Compare, Practice, Sheet, Steps } from './Teaching';
import { modulePages } from './Series';

const lessons = [
  ['4.1','Representações e embeddings','Texto, posições e proximidade.',BrainCircuit],
  ['4.2','Similaridade, busca vetorial e armazenamento','Métricas, ranking e índice.',Database],
  ['4.3','Busca lexical e BM25','Termos, analisador e raridade.',Hash],
  ['4.4','Busca híbrida e fusão de rankings','Dois canais combinados.',GitMerge],
  ['4.5','Comparação prática dos mecanismos de busca','Um corpus e três consultas.',ListChecks],
] as const;
const headings = {
  '4.1.1':'Da consulta aos candidatos','4.1.2':'Sparse e dense: sinais diferentes','4.1.3':'Embedding: texto representado por um modelo','4.1.4':'Espaço vetorial não substitui a fonte','4.1.5':'Compatibilidade, escolha e validação do embedding',
  '4.2.1':'Direção, magnitude e distância','4.2.2':'Métrica e normalização fazem parte do contrato','4.2.3':'Da query ao ranking vetorial','4.2.4':'Top-K, score e threshold','4.2.5':'Busca exata, ANN e a intuição de HNSW','4.2.6':'O que o banco vetorial armazena',
  '4.3.1':'Identificadores e termos exatos','4.3.2':'Do documento ao índice invertido','4.3.3':'O analisador muda o que corresponde','4.3.4':'BM25: interpretar o ranking',
  '4.4.1':'Uma query pode carregar dois sinais','4.4.2':'Duas buscas e uma etapa de fusão','4.4.3':'RRF: das posições à lista combinada','4.4.4':'Uma identidade não é o mesmo que um conteúdo',
  '4.5.1':'Um corpus para três necessidades','4.5.2':'Identificador exato e paráfrase','4.5.3':'Consulta mista: inspecionar os três retornos','4.5.4':'Critérios e próximo passo',
};
const {opening,page}=modulePages(4,lessons,headings);

const clusters = [
  {x:252, fill:'#EFF6FF', color:'#245585', words:[['viagem',109,147],['hotel',231,225],['férias',307,116]]},
  {x:744, fill:'#E7F1F1', color:'#0F766E', words:[['notebook',599,137],['monitor',781,117],['teclado',728,242]]},
  {x:1236, fill:'#EAEDF3', color:'#334155', words:[['autenticação',1083,125],['senha',1178,241],['login',1329,161]]},
] as const;
function SemanticMap() {
  return <Diagram height={370} label="Mapa conceitual com três grupos: viagem, hotel e férias; notebook, monitor e teclado; autenticação, senha e login.">
    <rect x={1} y={1} width={1486} height={365} rx={22} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={2}/>
    <path d="M46 318 H1440 M46 318 V42" fill="none" stroke="#94A3B8" strokeWidth={2}/>
    {clusters.map(({x,fill,color,words})=><g key={x}>
      <ellipse cx={x} cy={173} rx={200} ry={119} fill={fill} stroke={color} strokeDasharray="7 7" opacity=".83"/>
      {words.map(([word,px,py])=><g key={word}><circle cx={px} cy={py} r={7} fill={color}/><text x={px+15} y={py+8} fill="#0F172A" fontSize={24} fontWeight={650}>{word}</text></g>)}
    </g>)}
  </Diagram>;
}

function VectorLine({x,y,color,label,labelX,labelY}: {x:number;y:number;color:string;label:string;labelX:number;labelY:number}) {
  const id=useId();
  return <g><defs><marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 1 L9 5 1 9" fill="none" stroke={color} strokeWidth={1.7}/></marker></defs>
    <line x1={174} y1={144} x2={x} y2={y} stroke={color} strokeWidth={4} markerEnd={`url(#${id})`}/>
    <text x={labelX} y={labelY} fill={color} fontSize={21} fontWeight={750}>{label}</text>
  </g>;
}
function VectorSketch({mode='same',length=77,reference=125}: {mode?:'same'|'right'|'opposite';length?:number;reference?:number}) {
  const b=mode==='same'?{x:174+length,y:144,labelX:177+length,labelY:128}:mode==='right'?{x:174,y:50,labelX:185,labelY:47}:{x:70,y:144,labelX:61,labelY:128};
  return <svg className="e-vector-sketch" viewBox="0 0 350 190" role="img" aria-label={`Vetores A e B com a mesma origem. ${mode==='same'?'Mesma direção.':mode==='right'?'Direções ortogonais.':'Direções opostas.'}`}>
    <path d="M30 144 H323 M174 174 V26" fill="none" stroke="#CBD5E1" strokeWidth={2}/>
    <VectorLine x={174+reference} y={144} color="#0F172A" label="A" labelX={171+reference} labelY={169}/>
    <VectorLine {...b} color="#0F766E" label="B"/>
    {mode==='right'&&<path d="M174 123 H195 V144" fill="none" stroke="#0F766E" strokeWidth={2}/>}
    <circle cx={174} cy={144} r={5} fill="#0F172A"/>
  </svg>;
}
function VectorState({magnitude}: {magnitude:number}) {
  const number=(value:number)=>value.toLocaleString('pt-BR');
  return <Columns>
    <Panel icon={BrainCircuit} title="A = [1; 0] · B = [m; 0]"><VectorSketch length={magnitude*48} reference={48}/></Panel>
    <Panel icon={Layers} title={`B = [${number(magnitude)}; 0]`} tone="teal">
      <dl className="e-vector-values"><div><dt>Cosseno</dt><dd>1</dd></div><div><dt>Produto escalar</dt><dd>{number(magnitude)}</dd></div><div><dt>Distância euclidiana</dt><dd>{number(Math.abs(1-magnitude))}</dd></div></dl>
    </Panel>
  </Columns>;
}
function VectorLab() {
  const [magnitude,setMagnitude]=useState(2);
  return <>
    <div className="e-live e-window-lab"><label>Magnitude de B <input type="range" min={0.5} max={2.5} step={0.5} value={magnitude} onChange={e=>setMagnitude(Number(e.currentTarget.value))}/></label><div aria-live="polite"><VectorState magnitude={magnitude}/></div></div>
    <div className="e-paper"><VectorState magnitude={2}/></div>
    <Note>A direção é a mesma em todo o intervalo. Com ambos os vetores unitários, cosseno e produto escalar coincidem.</Note>
  </>;
}

const rankRows = [['1','D7','0,91'],['2','D2','0,88'],['3','D9','0,84'],['4','D5','0,76'],['5','D1','0,72']];
function Ranking({items}: {items:string[]}) {
  return <ol className="e-ranking">{items.map(item=><li key={item}>{item}</li>)}</ol>;
}
const lexical=['D1','D2','D3'];
const dense=['D3','D1','D4'];
const combined=['D1','D3','D2','D4'];
function FusionLists({channel}: {channel:'both'|'lexical'|'dense'}) {
  return <Compare cards={[
    ['BM25',<Ranking items={lexical}/>,Hash,channel==='dense'?'neutral':'blue'],
    ['Dense',<Ranking items={dense}/>,Layers,channel==='lexical'?'neutral':'blue'],
    [channel==='both'?'RRF combinado':'Lista do canal',<Ranking items={channel==='both'?combined:channel==='lexical'?lexical:dense}/>,ListChecks],
  ]}/>;
}
function FusionLab() {
  const [channel,setChannel]=useState<'both'|'lexical'|'dense'>('both');
  return <>
    <div className="e-live e-window-lab">
      <div className="e-segment" aria-label="Listas usadas na comparação">
        {([['both','Ambos'],['lexical','Só BM25'],['dense','Só Dense']] as const).map(([id,label])=><button type="button" key={id} aria-pressed={channel===id} onClick={()=>setChannel(id)}>{label}</button>)}
      </div>
      <div aria-live="polite"><FusionLists channel={channel}/></div>
    </div>
    <div className="e-paper"><FusionLists channel="both"/></div>
    <Note>D1 e D3 contribuem nos dois canais. A posição em cada lista muda a sua contribuição ao RRF.</Note>
  </>;
}
function HybridFlow() {
  return <Diagram height={352} label="A query alimenta buscas lexical e vetorial; os candidatos convergem na fusão, que ordena os resultados.">
    <Node x={12} y={127} w={205} h={90} icon={MessageSquare} lines={['Query']}/>
    <Edge d="M217 172 H255 V86 H290"/><Edge d="M255 172 V257 H290"/>
    <Node x={303} y={42} w={257} h={88} icon={Hash} lines={['Busca lexical']}/>
    <Node x={303} y={213} w={257} h={88} icon={Search} lines={['Busca vetorial']}/>
    <Edge d="M560 86 H606"/><Edge d="M560 257 H606"/>
    <Node x={619} y={42} w={276} h={88} icon={FileText} lines={['Candidatos','lexicais']}/>
    <Node x={619} y={213} w={276} h={88} icon={Layers} lines={['Candidatos','vetoriais']}/>
    <Edge d="M895 86 H938 V156 H973"/><Edge d="M895 257 H938 V188 H973"/>
    <Node x={986} y={127} w={175} h={90} icon={GitMerge} lines={['Fusão']} tone="dark"/>
    <Edge d="M1161 172 H1212"/>
    <Node x={1225} y={127} w={248} h={90} icon={ListChecks} lines={['Ranking','combinado']} tone="teal"/>
  </Diagram>;
}

export const module04 = [
  opening,
  page('4.1','A mesma busca compara pergunta e documentos','pergunta e documentos',<Practice title="Documentos e pergunta no mesmo espaço" task="Com ACME publicado, selecione Busca semântica · Dense e peça ajuda para comprar um monitor." see="Compare o vocabulário da pergunta, os trechos retornados e seus scores." scope="Dense usa embeddings externos e pode consumir créditos. O projeto não projeta os vetores reais em 2D." target="chat"/>,'Retome a preparação no capítulo 3. Neste módulo, os vetores permitem comparar a pergunta e unidades recuperáveis.'),
  page('4.1.1','O mecanismo retorna candidatos ordenados','candidatos ordenados',<>
    <Diagram height={285} label="A consulta e o corpus alimentam o mecanismo de busca, que retorna candidatos ordenados.">
      <Node x={36} y={16} w={331} h={93} icon={MessageSquare} lines={['Query']}/>
      <Node x={36} y={156} w={331} h={93} icon={Database} lines={['Corpus']}/>
      <Edge d="M367 63 H476 V109 H544"/><Edge d="M367 203 H476 V156 H544"/>
      <Node x={557} y={85} w={397} h={95} icon={Search} lines={['Mecanismo de busca']} tone="dark"/>
      <Edge d="M954 132 H1056"/>
      <Node x={1069} y={85} w={380} h={95} icon={ListChecks} lines={['Resultados ordenados']} tone="teal"/>
    </Diagram>
    <Note>A query expressa a necessidade. O corpus é a base pesquisável. A geração recebe as evidências selecionadas.</Note>
  </>,'Uma paráfrase e um código exato exigem sinais diferentes.'),
  page('4.1.2','O mesmo texto pode ter representações diferentes','representações diferentes',<>
    <Quote>VPN senha VPN</Quote>
    <Compare cards={[
      ['Sparse · posições por termo',<><Code>[2, 1, 0, 0]</Code><p>Posições na ordem VPN, senha, férias, reembolso.</p></>,Hash],
      ['Dense · coordenadas aprendidas',<><Code>[0.18, -0.42, 0.71, 0.05, -0.12, ...]</Code><p>O modelo distribui informação pelas dimensões.</p></>,BrainCircuit],
    ]}/>
    <Note>Vetores ilustrativos. O sparse é uma contagem didática e o dense exemplifica o formato de saída.</Note>
  </>,'Leia a frase e acompanhe a contagem. As coordenadas dense do exemplo não foram medidas.'),
  page('4.1.2','Sparse e dense enfatizam sinais diferentes','sinais diferentes',<Sheet headers={['Característica','Sparse','Dense']} rows={[
    ['Dimensionalidade','Frequentemente muito alta','Geralmente fixa e menor'],
    ['Zeros','Muitas posições zeradas','Normalmente menos zeros'],
    ['Termos explícitos','Frequentes no exemplo lexical','Dimensões aprendidas'],
    ['Sinal típico','Correspondência exata · TF-IDF','Proximidade semântica · embeddings'],
  ]} note="O desempenho depende do corpus e da consulta. Os canais podem ser complementares."/>,'A comparação caracteriza os exemplos lexicais e dense da aula.'),
  page('4.1.3','Embedding · veja o texto virar vetor','texto virar vetor',<>
    <div className="e-embedding-transform">
      <Panel icon={FileText} title="Texto de entrada"><p>Política para reembolso de notebook</p></Panel>
      <ArrowRight size={34} strokeWidth={1.8} aria-hidden/>
      <Panel icon={BrainCircuit} title="Modelo de embedding" tone="dark"><p>Mapeia o texto para coordenadas aprendidas.</p></Panel>
      <ArrowRight size={34} strokeWidth={1.8} aria-hidden/>
      <Panel icon={Layers} title="Vetor de saída" tone="teal"><Code>[0.12, -0.83, 0.29, …, 0.41]</Code></Panel>
    </div>
    <Note>Exemplo ilustrativo. A dimensão é o número de coordenadas que o modelo produz e o índice espera.</Note>
  </>,'O vetor mostrado ilustra o formato e não é uma saída medida. Mais dimensões por si só não demonstram melhor busca.'),
  page('4.1.4','Espaço vetorial e proximidade semântica','proximidade semântica',<>
    <SemanticMap/>
    <Note>Mapa 2D ilustrativo, sem projeção de um modelo real. Proximidade pode ajudar a localizar. Texto e origem sustentam a resposta.</Note>
  </>,'As dimensões não são categorias humanas. Palavras próximas não são intercambiáveis nem provam fatos.'),
  page('4.1.5','Pergunta e documento precisam ser compatíveis','precisam ser compatíveis',<Sheet headers={['Decisão','O que conferir']} rows={[
    ['Modelo e domínio','Idioma, domínio, contexto e desempenho no corpus.'],
    ['Entrada','Limite e tratamento do texto. Formato de query e documento.'],
    ['Dimensão e espaço','Compatibilidade com o índice e com os vetores já publicados.'],
    ['Métrica','Recomendação do modelo e validação de rankings e passagens.'],
  ]} note="“Java” é ambíguo. “Garbage collection em Java” delimita a necessidade. Vetores de mesmo tamanho podem estar em espaços diferentes."/>,'Trocar de espaço implica revisar as representações antigas.'),
  page('4.2','Leia Top-K, posição e score','posição e score',<Practice title="Top-K e score de busca vetorial" task="Execute Busca semântica · Dense e abra resultados, posição, score e ID do chunk." see="Confira os resultados retornados pela busca. A base Qdrant pode conter muito mais registros." scope="Score não mede certeza factual. Dense usa modelos externos autorizados." target="chat"/>,'Use uma busca do projeto para mostrar os campos sem generalizar sua escala.'),
  page('4.2.1','“Mais próximo” depende da métrica','depende da métrica',<Sheet headers={['Métrica','O que observa','Como ordenar']} rows={[
    ['Cosseno','Ângulo entre vetores não nulos.','Maior valor indica direções mais próximas.'],
    ['Dot product','Produto escalar, com influência da magnitude.','Maior valor segundo o sinal do modelo.'],
    ['Euclidiana','Distância entre pontos.','Menor distância indica maior proximidade.'],
  ]} note="Cosseno varia de −1 a 1 para vetores não nulos. A distribuição observada depende do modelo e do corpus."/>,'A escala não é probabilidade de verdade ou confiança factual.'),
  page('4.2.1','O cosseno compara a direção dos vetores','direção dos vetores',<>
    <Compare cards={[
      ['Mesma direção',<><VectorSketch/><p><strong>cos = 1 · 0°</strong></p></>,Layers],
      ['Ortogonal',<><VectorSketch mode="right"/><p><strong>cos = 0 · 90°</strong></p></>,Layers],
      ['Direções opostas',<><VectorSketch mode="opposite"/><p><strong>cos = −1 · 180°</strong></p></>,Layers],
    ]}/>
    <Note>Os vetores A e B partem da mesma origem. B pode mudar de comprimento sem mudar a direção.</Note>
  </>,'Fixe a direção de A. Mostre os ângulos e o efeito no cosseno.'),
  page('4.2.2','Veja a magnitude mudar as outras métricas','magnitude mudar as outras métricas',<VectorLab/>,'Compare os estados de controle. Normalizar pode mudar o ranking se magnitude era sinal relevante; valide a métrica indicada pelo modelo.'),
  page('4.2.3','O índice fica pronto antes da pergunta','antes da pergunta',<>
    <Steps label="Na ingestão" titles={['Documentos','Chunking','Modelo de embedding','Vetores','Índice vetorial']} icons={[FileText,Layers,BrainCircuit,Layers,Database]}/>
    <Steps label="Na consulta" titles={['Pergunta','Modelo de embedding','Vetor da query','Busca no índice','Top-K']} icons={[MessageSquare,BrainCircuit,Layers,Search,ListChecks]}/>
    <Note>A consulta compara seu vetor com os vetores já preparados. Confira conteúdo, origem e aplicabilidade dos resultados.</Note>
  </>,'A ingestão não se repete a cada pergunta. As entradas de documento e query podem ter formatos próprios compatíveis.'),
  page('4.2.4','Top-K limita a contagem. Limiar limita o score.','Limiar limita o score.',<Columns>
    <Panel icon={ListChecks} title="Ranking ilustrativo"><Sheet headers={['Rank','Documento','Score']} rows={rankRows}/></Panel>
    <Panel icon={Search} title="Dois cortes sucessivos" tone="teal"><p><strong>Top-K = 3.</strong> D7, D2 e D9.</p><p><strong>Score mínimo = 0,85.</strong> D7 e D2.</p><p>Um limiar pode deixar menos de K resultados. Calibre segundo a métrica e o corpus.</p></Panel>
  </Columns>,'Leia 0,91 como score do exemplo, não como 91% de certeza. O capítulo 5 opera os thresholds.'),
  page('4.2.5','Busca aproximada pode perder um vizinho','perder um vizinho',<>
    <Compare cards={[
      ['Busca exata',<Ranking items={['D7','D4','D9','D2 · ausente no ANN','D8']}/>,Search],
      ['Busca aproximada',<Ranking items={['D7','D4','D9','D8','D3 · novo na lista']}/>,Layers],
    ]}/>
    <Note>Exemplo hipotético. Quatro dos cinco vizinhos exatos aparecem no ANN. Confira se D2 carregava evidência necessária.</Note>
  </>,'Busca exata compara vetores elegíveis. ANN reduz trabalho, com possível perda de vizinhos conforme a métrica.'),
  page('4.2.5','HNSW navega do amplo para o local','do amplo para o local',<>
    <Steps titles={['Camada superior','Camada intermediária','Camada inferior','Vizinhos aproximados']} icons={[Layers,Layers,Layers,Search]}/>
    <Compare cards={[
      ['Saltos mais longos','Poucos nós na camada superior ajudam a alcançar regiões no grafo.',Layers],
      ['Refinamento local','Na camada inferior, com mais nós, o algoritmo refina os vizinhos candidatos.',Search],
    ]}/>
    <Note>Compare memória, latência e cobertura. Busca exata segundo a métrica e suporte da evidência são critérios distintos.</Note>
  </>,'O esquema fixa a intuição de navegação, sem detalhar a construção do grafo ou outras famílias de ANN.'),
  page('4.2.6','O que existe em um registro vetorial?','registro vetorial?',<Compare cards={[
    ['Registro ilustrativo',<Code>{JSON.stringify({id:'chunk-1849',vector:[0.18,-0.42,0.71],text:'Funcionários podem solicitar...',metadata:{department:'RH',country:'BR'}},null,2)}</Code>,Database],
    ['Responsabilidades',<><p><strong>ID</strong> identifica o chunk. <strong>Vetor</strong> participa da busca.</p><p><strong>Texto</strong> contém a evidência. <strong>Metadados</strong> guardam origem e condições.</p><p>Qdrant armazena e consulta no projeto. Busca vetorial pode existir em outros tipos de sistema.</p></>,FileText],
  ]}/>,'O JSON não é contrato da API nem a dimensão real. A resposta é produzida em outra etapa.'),
  page('4.3','Busque um identificador exato','identificador exato',<Practice title="BM25 com um código de erro" task="Escolha Busca lexical · BM25 e pergunte: O que significa ERR-84921 e como resolver?" see="Abra candidatos e evidências e localize código e instruções na passagem." scope="A interface mostra recuperação BM25. A explicação desta aula descreve frequência, raridade e saturação." target="chat"/>,'O canal lexical ajuda a encontrar termos e códigos que precisam corresponder.'),
  page('4.3.1','ERR-84921 identifica um erro específico','erro específico',<>
    <Compare cards={[
      ['Query',<Code>erro ERR-84921</Code>,MessageSquare],
      ['Documento',<Code>Troubleshooting do erro ERR-84921</Code>,FileText],
    ]}/>
    <Note>ERR-84922 é outro identificador. Código, versão, nome e sigla podem exigir correspondência precisa.</Note>
  </>,'A busca lexical analisa e compara termos da query e do texto.'),
  page('4.3.2','Do documento ao índice invertido','índice invertido',<Columns>
    <Panel icon={Files} title="Documentos e seus termos"><Sheet headers={['Documento','Termos']} rows={[
      ['D1','VPN, acesso, senha'],['D2','férias, funcionário'],['D3','VPN, certificado'],
    ]}/></Panel>
    <Panel icon={Database} title="Termos e suas listas" tone="teal"><Sheet headers={['Termo','Documentos']} rows={[
      ['VPN','D1, D3'],['senha','D1'],['férias','D2'],
    ]}/></Panel>
  </Columns>,'Aponte VPN para D1 e D3. Ordenar esses candidatos depende do ranking. A tabela mostra apenas três entradas do índice.'),
  page('4.3.3','O analisador define os termos da busca','termos da busca',<Sheet headers={['Transformação','O que observar']} rows={[
    ['Caixa, acentos e pontuação','Confira o comportamento para o idioma e para códigos exatos.'],
    ['Stemming e lematização','Radicais e formas base são recursos possíveis do analisador.'],
    ['Palavras frequentes','“Com aprovação” e “sem aprovação” carregam condições diferentes.'],
  ]} note="Confira a análise lexical no backend. A tokenização do LLM atende a outra etapa."/>,'Normalizar pontuação pode destruir a correspondência de identificadores se a regra não preservar sua forma.'),
  page('4.3.4','Três sinais ajudam a interpretar BM25','interpretar BM25',<Sheet headers={['Sinal','Efeito no ranking']} rows={[
    ['Frequência','Mais ocorrências contribuem com ganho decrescente.'],
    ['Raridade','Termos pouco disseminados podem distinguir documentos.'],
    ['Comprimento','A frequência participa de um ajuste que considera o tamanho do documento.'],
  ]} note="Score BM25 depende dos termos da query e do corpus. Vigência, acesso e suficiência da evidência exigem conferências próprias."/>,'BM25 ordena candidatos. Preserve a distinção entre score lexical e probabilidade.'),
  page('4.3.4','“Certificado” distingue um documento do corpus','distingue um documento do corpus',<Sheet headers={['Documento','Texto do exemplo']} rows={[
    ['D1','VPN acesso remoto'],['D2',<><strong>VPN certificado</strong></>],['D3','férias funcionário'],['D4','VPN senha'],['D5','VPN conexão'],
  ]} note="VPN aparece em quatro documentos. Certificado aparece só em D2. A raridade pode ajudar a destacar a passagem para essa consulta."/>,'O exemplo explica frequência no corpus, sem calcular BM25.'),
  page('4.4','Inspecione os dois canais no projeto','dois canais no projeto',<Practice title="BM25 + Dense" task="Envie a mesma pergunta em Busca híbrida. Abra Resultados da busca e veja os canais lexical e semântico." see="Compare candidatos de cada canal com o ranking combinado." scope="Trocar preset substitui várias configurações. Confira os parâmetros antes de explicar uma diferença." target="chat"/>,'Scores brutos de canais distintos têm escalas e significados próprios.'),
  page('4.4','Veja a fusão pelas posições','fusão pelas posições',<Practice title="Ranking combinado no laboratório" task="Abra as listas BM25, Dense e a saída RRF para a mesma pergunta." see="Um candidato pode contribuir por sua posição em ambos os rankings." scope="O app usa RRF. Weighted score fusion está na referência da aula." target="chat"/>,'A saída não soma diretamente os scores brutos lexical e vetorial.'),
  page('4.4.1','Uma query pode pedir precisão e semântica','precisão e semântica',<>
    <Quote>Como corrigir o erro ERR-84921 durante a autenticação?</Quote>
    <Compare cards={[
      ['Sinal lexical','ERR-84921 indica o documento sobre o código exato.',Hash],
      ['Sinal semântico','Autenticação pode se relacionar com login, credentials, identity ou authentication.',BrainCircuit],
    ]}/>
    <Note>O híbrido combina sinais e acrescenta custo. Compare o que ele recupera no seu corpus.</Note>
  </>,'A combinação é uma hipótese para a necessidade, e sua qualidade deve ser avaliada.'),
  page('4.4.2','Dois canais convergem em um ranking','convergem em um ranking',<>
    <HybridFlow/><Note>O diagrama mostra dependências. A execução pode organizar as duas buscas de formas diferentes.</Note>
  </>,'Mantenha os mesmos IDs do exemplo seguinte ao narrar candidatos e fusão.'),
  page('4.4.3','RRF combina posições nas listas','posições nas listas',<FusionLab/>,'O exemplo usa contribuição por posição, sem pesos diferentes entre canais. BM25 18,3 e cosine 0,81 são scores numericamente distintos e não entram como soma bruta.','BM25 18,3 e cosine 0,81 medem sinais em escalas diferentes.'),
  page('4.4.4','Identidade e conteúdo repetido exigem decisões diferentes','decisões diferentes',<>
    <Compare cards={[
      ['Mesmo ID nos dois canais',<><Code>chunk-81</Code><p>As duas posições podem contribuir. O resultado consolidado contém um registro para a identidade.</p></>,GitMerge],
      ['IDs distintos com regra repetida',<><Code>chunk-81 · chunk-82 · chunk-83</Code><p>Overlap pode repetir conteúdo em chunks diferentes. Top-5 pode perder espaço para evidência complementar.</p></>,Layers],
    ]}/>
    <Note>Consolide identidades na fusão. Observe redundância e diversidade na seleção de contexto.</Note>
  </>,'O capítulo 5 aprofunda a composição do contexto.'),
  page('4.5','Proximidade precisa de aplicabilidade','precisa de aplicabilidade',<Practice title="Benefício em Portugal no corpus ACME" task="Consulte o benefício em Portugal e confira filtros de país e domínio." see="Leia os metadados e a passagem de cada candidato." scope="Filtros didáticos mostram elegibilidade. Uma política de autorização em produção exige controles próprios." target="chat"/>,'Compare mecanismos sobre o mesmo corpus e confira a aplicabilidade além da semelhança.'),
  page('4.5.1','Um corpus para três tipos de consulta','três tipos de consulta',<Sheet headers={['Fonte fictícia','Trecho']} rows={[
    ['D1 · Home office','Funcionários podem solicitar reembolso para monitor, teclado, mouse e cadeira ergonômica.'],
    ['D2 · VPN','Para acessar a rede corporativa remotamente, configure o cliente VPN.'],
    ['D3 · ERR-84921','O erro indica falha na validação do certificado durante a autenticação.'],
    ['D4 · Viagens','Despesas de hotel superiores a R$ 1.000 por diária precisam de aprovação.'],
    ['D5 · Trabalho remoto','Funcionários que trabalham de casa devem seguir as regras de segurança e ergonomia.'],
  ]} note="O corpus exemplifica código exato, paráfrase e consulta mista. Os rankings da aula são hipóteses."/>,'Mostre os cinco candidatos com seus papéis. Compare mecanismos com corpus e configuração definidos.'),
  page('4.5.2','Compare código exato e paráfrase','código exato e paráfrase',<Sheet headers={['Consulta','Sinal para testar','Conferência']} rows={[
    ['ERR-84921','Precisão lexical','O documento cita esse código?'],
    ['problema de certificado no login','Relação semântica','A passagem liga certificado à autenticação mesmo sem dizer login?'],
  ]} note="A qualidade depende de encontrar uma passagem que satisfaça a pergunta. Confira seu conteúdo junto da posição."/>,'Uma paráfrase pode usar palavras diferentes da fonte. Um código parecido pode indicar outro erro.'),
  page('4.5.3','Consulta mista · inspecione os três rankings','os três rankings',<>
    <Quote>Como resolver ERR-84921 de autenticação?</Quote>
    <Compare cards={[
      ['Vetorial',<Ranking items={['Guia geral de autenticação','Login troubleshooting','ERR-84919']}/>,Layers],
      ['Lexical',<Ranking items={['ERR-84921 troubleshooting','Error codes reference']}/>,Hash],
      ['Híbrido',<Ranking items={['ERR-84921 troubleshooting','Guia geral de autenticação','Error codes reference']}/>,GitMerge],
    ]}/>
    <Note>Retornos ilustrativos. ERR-84919 trata de outro erro. Confira a evidência do código solicitado.</Note>
  </>,'O retorno híbrido prioriza o código neste cenário; a melhoria precisa ser verificada em outras consultas.'),
  page('4.5.4','O que conferir antes de enviar o contexto','antes de enviar o contexto',<Sheet headers={['Dimensão','Conferência']} rows={[
    ['Correspondência','Identificador e assunto.'],
    ['Evidência','Texto original que sustenta a informação.'],
    ['Aplicabilidade','País, versão e acesso.'],
    ['Ordenação','Significado, direção e escala do score.'],
    ['Contexto','Quais candidatos chegaram ao modelo?'],
  ]} note="Módulo 5: query, filtros, refinamento e contexto. Módulo 6: avaliação sistemática."/>,'Mais resultados e maior proximidade podem não melhorar a resposta.'),
];
