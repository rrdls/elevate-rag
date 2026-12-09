import { useState, type ReactNode } from 'react';
import {
  ArrowRight, BookOpen, BrainCircuit, Database, FileCode, FileText, Files, Fingerprint, History, Layers, ListChecks, ListFilter,
  Ruler, ScanText, Search, ShieldCheck, Table2, Wrench,
} from 'lucide-react';
import { Columns, Diagram, Edge, Flow, Items, Node, Note, Panel, Quote } from './Primitives';
import { Code, Compare, Practice, Sheet, Steps } from './Teaching';
import { modulePages } from './Series';

const recording = '/gravacao/capitulo-3#';
const sources = {
  overview: '/capitulo-2#2-10-arquitetura-basica-de-ingestao',
  loading: recording + '3-1-preparar-conhecimento-e-acessar-fontes',
  parsing: recording + '3-2-parsing-e-preservacao-das-relacoes',
  cleaning: recording + '3-3-limpeza-e-normalizacao-sem-destruir-evidencia',
  metadata: recording + '3-4-estrutura-metadados-contexto-e-proveniencia',
  chunking: recording + '3-5-chunking-tamanho-fronteiras-e-overlap',
  strategies: recording + '3-6-estrategias-e-unidades-por-tipo-de-documento',
  index: recording + '3-7-indexacao-e-ciclo-de-vida',
  validation: recording + '3-8-inspecionar-e-validar-a-ingestao',
};

const lessons = [
  ['3.1','Pipeline de ingestão','Da fonte à base pesquisável.',Database,sources.overview],
  ['3.2','Acesso, parsing e limpeza','Como acessar, interpretar e preparar informações, preservando sua estrutura e significado.',ScanText,sources.loading],
  ['3.3','Estrutura e metadados','Como interpretar, filtrar e rastrear um trecho.',Fingerprint,sources.metadata],
  ['3.4','Chunking','Como escolher o tamanho, as fronteiras e a unidade de recuperação.',Layers,sources.chunking],
  ['3.5','Indexação e manutenção','Como publicar, atualizar e validar a base pesquisável.',Database,sources.index],
] as const;
const {opening,page}=modulePages(3,lessons,{});
const equipment='Funcionários podem solicitar reembolso para monitor, teclado, mouse e cadeira ergonômica.';
const limit='O limite total é de R$ 1.200 por período de 24 meses.';
const approval='Compras superiores a R$ 5.000 precisam de aprovação do diretor da área.';
const exception='A regra não se aplica a despesas emergenciais relacionadas a incidentes de severidade crítica.';

function IngestionOverview() {
  return <Diagram height={374} label="Da esquerda para a direita: fontes, loading, parsing, limpeza, normalização e preservação da estrutura. O fluxo continua na faixa inferior: chunking, metadados, representação, indexação e base pesquisável.">
    <text x="17" y="36" className="e-svg-label">Da fonte ao conteúdo estruturado</text>
    <Node x={17} y={61} w={179} h={88} icon={Files} lines={['Fontes']}/>
    <Edge d="M196 105 H222"/>
    <Node x={235} y={61} w={179} h={88} icon={Database} lines={['Loading']}/>
    <Edge d="M414 105 H440"/>
    <Node x={453} y={61} w={179} h={88} icon={ScanText} lines={['Parsing']}/>
    <Edge d="M632 105 H658"/>
    <Node x={671} y={61} w={179} h={88} icon={Wrench} lines={['Limpeza']}/>
    <Edge d="M850 105 H876"/>
    <Node x={889} y={61} w={244} h={88} icon={ListChecks} lines={['Normalização']}/>
    <Edge d="M1133 105 H1159"/>
    <Node x={1172} y={61} w={297} h={88} icon={BookOpen} lines={['Preservar','estrutura']} tone="teal"/>
    <Edge d="M1320 149 V197 H133 V250" dashed/>
    <text x="162" y="240" className="e-svg-label">Dos trechos à base pesquisável</text>
    <Node x={17} y={263} w={232} h={100} icon={Layers} lines={['Chunking']}/>
    <Edge d="M249 313 H280"/>
    <Node x={293} y={263} w={244} h={100} icon={Fingerprint} lines={['Metadados']}/>
    <Edge d="M537 313 H568"/>
    <Node x={581} y={263} w={261} h={100} icon={BrainCircuit} lines={['Representação']}/>
    <Edge d="M842 313 H873"/>
    <Node x={886} y={263} w={230} h={100} icon={Database} lines={['Indexação']}/>
    <Edge d="M1116 313 H1147"/>
    <Node x={1160} y={263} w={309} h={100} icon={Search} lines={['Base pesquisável']} tone="teal"/>
  </Diagram>;
}

const lodging = 'Hospedagem\nO teto é de R$ 300 por noite. Guarde a nota fiscal.';
const reimbursement = 'Reembolso\nEnvie o pedido em até sete dias. Anexe o comprovante da hospedagem.';
const costCenter = 'Informe o centro de custo.';
const advance = 'Adiantamentos têm prestação de contas própria.';
const lastParagraph = costCenter + ' ' + advance;
const strategyExample = [lodging, reimbursement, lastParagraph].join('\n\n');

const words = strategyExample.match(/\S+\s*/g) ?? [];
const fixedSize = 16;
const fixedChunks = Array.from({length:Math.ceil(words.length/fixedSize)}, (_, index)=>
  words.slice(index*fixedSize,(index+1)*fixedSize).join('').trim());

const defaultOverlap = 4;

function OverlapChunks({overlap}: {overlap:number}) {
  const stride = fixedSize-overlap;
  const ranges: {start:number; end:number}[] = [];
  for (let start=0; start<words.length; start+=stride) {
    const end = Math.min(start+fixedSize,words.length);
    ranges.push({start,end});
    if (end===words.length) break;
  }
  return <>
    <ol className="e-overlap-chunks" aria-label="Texto de cada chunk e intervalo de palavras">
      {ranges.map(({start,end},index)=>{
        const leading = index===0 ? 0 : overlap;
        const trailing = index===ranges.length-1 ? 0 : overlap;
        const before = words.slice(start,start+leading).join('').trim();
        const middle = words.slice(start+leading,end-trailing).join('').trim();
        const after = words.slice(end-trailing,end).join('').trim();
        return <li key={index}>
          <div className="e-overlap-label">
            <strong>Chunk {index+1}</strong>
            <span>Palavras {start+1}–{end}</span>
          </div>
          <p>
            {before && <><mark>{before}</mark>{' '}</>}
            {middle}
            {after && <>{' '}<mark>{after}</mark></>}
          </p>
        </li>;
      })}
    </ol>
    <p className="e-overlap-summary">
      Tamanho <strong>{fixedSize} palavras</strong> − Overlap de <strong>{overlap}</strong> = Stride de <strong>{stride} palavras</strong>
    </p>
  </>;
}

function Overlap() {
  const [value,setValue]=useState(defaultOverlap);
  return <>
    <div className="e-live e-window-lab">
      <label>Overlap em palavras <input type="range" min={0} max={fixedSize/2} value={value} onChange={e=>setValue(Number(e.currentTarget.value))}/></label>
      <div aria-live="polite"><OverlapChunks overlap={value}/></div>
    </div>
    <div className="e-paper"><OverlapChunks overlap={defaultOverlap}/></div>
    <Note>Em âmbar, palavras repetidas. Com overlap de 4, o Chunk 2 começa na palavra 13 e contém “Envie o pedido em até sete dias.”</Note>
  </>;
}

const cuttingStrategies = [
  {name:'Tamanho fixo', icon:Ruler, summary:'Corta por quantidade: até 16 palavras.', chunks:fixedChunks},
  {name:'Recursiva', icon:Layers, summary:'Tenta parágrafos, depois sentenças, palavras e unidades menores.', chunks:[lodging,reimbursement,lastParagraph]},
  {name:'Estrutural', icon:BookOpen, summary:'Segue títulos e seções. Adiantamentos fica em Reembolso.', chunks:[lodging,reimbursement+'\n\n'+lastParagraph]},
  {name:'Semântica', icon:BrainCircuit, summary:'Separa pela mudança de assunto em “Adiantamentos”.', chunks:[lodging,reimbursement+'\n\n'+costCenter,advance]},
];

function ChunkExamples({chunks}: {chunks:string[]}) {
  return <ol className="e-chunk-examples" aria-label="Trechos resultantes">{chunks.map((chunk,index)=>
    <li key={chunk}>
      <span>Chunk {index+1}</span>
      <p>{chunk.split(/(Hospedagem\n|Reembolso\n)/).map((part,position)=>
        position%2 ? <strong key={position}>{part}</strong> : part)}</p>
    </li>
  )}</ol>;
}

function ChunkStrategyComparison() {
  const [selected,setSelected]=useState(0);
  const active=cuttingStrategies[selected];
  return <>
    <div className="e-live">
      <div className="e-chunk-comparison">
        <div className="e-chunk-controls" role="group" aria-label="Estratégias de corte">
          {cuttingStrategies.map(({name,icon:Icon,summary},index)=><button
            key={name} type="button" aria-pressed={index===selected} onClick={()=>setSelected(index)}>
            <Icon size={30} strokeWidth={1.7} aria-hidden/>
            <span><strong>{name}</strong><small>{summary}</small></span>
          </button>)}
        </div>
        <div className="e-chunk-result" aria-live="polite">
          <Panel icon={active.icon} title={active.name}>
            <ChunkExamples chunks={active.chunks}/>
          </Panel>
        </div>
      </div>
    </div>
    <div className="e-paper">
      <div className="e-chunk-comparison-print">
        {cuttingStrategies.map(({name,icon,summary,chunks})=><Panel key={name} icon={icon} title={name}>
          <p className="e-chunk-rule">{summary}</p>
          <ChunkExamples chunks={chunks}/>
        </Panel>)}
      </div>
    </div>
    <Note>Mesmo texto, 37 palavras. No corte fixo, “Envie o pedido em até sete dias” se divide. As estratégias podem se combinar. Cortes semânticos ilustrativos, marcados manualmente.</Note>
  </>;
}

function Details({items}: {items: readonly (readonly [string, ReactNode])[]}) {
  return <dl className="e-m3-details">{items.map(([label,body])=>
    <div key={label}><dt>{label}</dt><dd>{body}</dd></div>
  )}</dl>;
}

const refundRows = [['Brasil','R$ 1.200'],['Portugal','€ 900']];
const travelPath = ['Política de viagens','Viagens internacionais','Hospedagem','Limite por diária'];
const dailyLimit = 'O limite é de R$ 1.000 por diária.';
const policyId = 'RH-HOME-OFFICE-2026';

function LayoutExample() {
  return <div className="e-m3-layout">
    <section className="e-m3-page" aria-label="Página fictícia com cabeçalho, título, parágrafos em duas colunas, tabela, figura, legenda e rodapé">
      <p>Cabeçalho · Política de Home Office</p>
      <strong>Limite de reembolso</strong>
      <div className="e-m3-page-columns">
        {[0,1].map(col=><ol key={col} start={col*3+1} aria-label={col===0?'Primeira coluna':'Segunda coluna'}>
          {[0,1,2].map(row=><li key={row}><b>{col*3+row+1}</b><span>Parágrafo</span></li>)}
        </ol>)}
      </div>
      <div className="e-m3-page-bottom">
        <small>Tabela<br/>País × limite</small><small>Figura <span className="e-m3-figure" aria-hidden/><br/>Legenda</small>
      </div>
      <p>Rodapé · 12</p>
    </section>
    <ArrowRight size={34} aria-hidden/>
    <Panel title="Representação estruturada" icon={Table2} tone="teal">
      <p><strong>Política de Home Office</strong> · Página 12<br/>Seção “Limite de reembolso”</p>
      <Sheet headers={['País','Limite']} rows={refundRows}/>
    </Panel>
  </div>;
}

const repetitionRuns = [['Com duplicação',[3,6,9]],['Com idempotência',[3,3,3]]] as const;
const semanticSentences = [
  'O teto é de R$ 300 por noite.','Guarde a nota fiscal.','Envie o pedido em até sete dias.',
  'Anexe o comprovante da hospedagem.','Informe o centro de custo.',advance,
];
const adjacentScores = [0.90,0.43,0.89,0.84,0.37];
const semanticThreshold = 0.60;
const semanticGroups = [{title:'Hospedagem',ids:'S1 + S2'},{title:'Reembolso',ids:'S3 + S4 + S5'},{title:'Adiantamentos',ids:'S6'}];
const decimal = (n:number) => n.toFixed(2).replace('.',',');

function SemanticBoundaries() {
  const x = (i:number) => 102 + i*146;
  const y = (score:number) => 165-score*142;
  return <>
    <div className="e-m3-steps-compact"><Steps titles={['Sentenças','Embeddings','Comparar adjacentes','Marcar fronteiras','Agrupar']} icons={[FileText,BrainCircuit,Search,Ruler,Layers]}/></div>
    <div className="e-m3-split e-m3-semantic">
      <ol className="e-m3-sentences" aria-label="Sentenças do texto de exemplo">
        {semanticSentences.map((sentence,i)=><li key={sentence}><strong>S{i+1}</strong><span>{sentence}</span></li>)}
      </ol>
      <div className="e-m3-chart">
        <svg viewBox="0 0 760 220" role="img" aria-label="Similaridades consecutivas: 0,90; 0,43; 0,89; 0,84; 0,37. Pontos abaixo de 0,60: S2–S3 e S5–S6.">
          <text x="5" y="23" className="e-m3-chart-label">1,0</text><text x="5" y="171" className="e-m3-chart-label">0,0</text>
          <path d="M48 23 V165 H742" className="e-m3-axis"/>
          <path d={`M48 ${y(semanticThreshold)} H742`} className="e-m3-threshold"/>
          <text x="53" y={y(semanticThreshold)-8} className="e-m3-chart-label">τ = 0,60</text>
          <polyline points={adjacentScores.map((score,i)=>`${x(i)},${y(score)}`).join(' ')} className="e-m3-score-line"/>
          {adjacentScores.map((score,i)=><g key={i} className={score<semanticThreshold?'e-m3-cut':''}>
            <circle cx={x(i)} cy={y(score)} r="6"/>
            <text x={x(i)} y={y(score)+(score<semanticThreshold?27:-12)} textAnchor="middle" className="e-m3-chart-value">{decimal(score)}</text>
            <text x={x(i)} y="192" textAnchor="middle" className="e-m3-chart-label">S{i+1}–S{i+2}</text>
          </g>)}
        </svg>
        <p><strong>Regra de corte</strong> · <code>sim(sᵢ, sᵢ₊₁) &lt; τ</code> · Similaridades hipotéticas</p>
      </div>
    </div>
    <Details items={semanticGroups.map(({title,ids},i)=>[`C${i+1} · ${title}`,ids] as const)}/>
    <Note>Nesta regra, elevar τ pode criar mais fronteiras. Preserve condições e exceções mesmo quando o vocabulário muda.</Note>
  </>;
}

function OverlapCost() {
  return <>
    <div className="e-m3-split">
      <Sheet headers={['Exemplo · 37 palavras','Sem overlap','Com overlap']} rows={[
        ['Tamanho máximo','16','16'],['Overlap','0','4'],['Stride','16','12'],['Chunks','3','3'],
        ['Volume total','37','45'],['Volume adicional','0%','21,6%'],
      ]}/>
      <Panel icon={Ruler} title="Como calcular" tone="teal">
        <p><code>Chunks = 1 + ⌈(N − C)/(C − O)⌉</code></p>
        <p><strong>N</strong> unidades do documento · <strong>C</strong> tamanho máximo · <strong>O</strong> overlap. Arredonde para cima.</p>
        <p>Use para janelas fixas quando N &gt; C e 0 ≤ O &lt; C, parando ao alcançar o fim. Se 0 &lt; N ≤ C, há um chunk.</p>
      </Panel>
    </div>
    <div className="e-m3-volume" aria-label="Com overlap: 37 palavras originais e mais 8 ocorrências repetidas">
      <span style={{flex:37}}>37 palavras originais</span><span style={{flex:8}}>+8 repetidas</span>
    </div>
    <Details items={[
      ['Overlap configurado','4 ÷ 16 = 25%.'],
      ['Volume neste exemplo','16 + 16 + 13 = 45 palavras · 8 ÷ 37 ≈ 21,6%.'],
      ['Fator em textos longos',<>C ÷ (C − O) ≈ 1,33× com overlap de 25%.</>],
    ]}/>
    <Note>O overlap preserva relações locais e pode aumentar custo e redundância. Relações distantes exigem outra forma de recuperar contexto.</Note>
  </>;
}

function ObsoleteChunks() {
  const rows = [
    ['Versão anterior','Todos vigentes',5],['Upsert isolado','C4 e C5 antigos ainda pesquisáveis',3],['Atualização consistente','C4 e C5 fora da busca atual',3],
  ] as const;
  return <div className="e-m3-chunk-rows" aria-label="Exemplo de substituição de cinco chunks por três">
    {rows.map(([title,description,count],row)=><div key={title}>
      <strong>{title}</strong>
      <div>{Array.from({length:5},(_,i)=><span key={i} className={row===0?'':i<count?'e-teal':row===1?'e-warn':'e-m3-retired'}>C{i+1}</span>)}</div>
      <span>{description}</span>
    </div>)}
  </div>;
}

export const module03 = [
  opening,
  {
    ...page('3.1','Pipeline de ingestão','ingestão',<>
      <IngestionOverview/>
      <div className="e-m3-artifacts" aria-label="Exemplo fictício da fonte até o registro pesquisável">
        <Details items={[
          ['Fonte','politica-home-office.pdf'],['Conteúdo','Política de equipamentos e reembolso'],
          ['Chunk','R$ 1.200 por período de 24 meses'],['Metadados','BR · Pág. 12 · V3'],
          ['Representação','Termos ou embedding'],['Registro','Disponível para busca'],
        ]}/>
      </div>
      <p className="e-m3-secondary"><strong>Upload</strong> transfere o original. <strong>ETL</strong> extrai, transforma e carrega. A ingestão para RAG também preserva significado, estrutura e contexto.</p>
      <Note>A qualidade da recuperação depende de como a ingestão prepara as informações.</Note>
    </>,'Visão conceitual. As operações podem se combinar ou mudar de ordem. Use o exemplo hipotético de Home Office para identificar entradas e saídas nas duas faixas.',
    'Ingestão obtém, prepara e disponibiliza informações para recuperação. O pipeline organiza as etapas que transformam fontes em registros pesquisáveis.'),
    opensSection:true,
  },
  page('3.2.1','Fontes, loading e identidade do documento','identidade do documento',<>
    <Columns>
      <Panel icon={Files} title="Fontes de conhecimento"><p>Locais e sistemas que mantêm as informações originais.</p><Items items={[
        {icon:FileText,text:'Arquivos · PDF, DOCX, HTML e Markdown'},
        {icon:BookOpen,text:'Bases e drives · Confluence, Notion, Google Drive e SharePoint'},
        {icon:Database,text:'Sistemas · Bancos, APIs, repositórios Git e tickets'},
      ]}/></Panel>
      <Panel icon={Fingerprint} title="Identidade da fonte" tone="teal">
        <Code>{JSON.stringify({source_id:'doc-9821',source:'google-drive',name:'policy.pdf'},null,2)}</Code>
        <p><code>policy.pdf</code> → <code>politica-home-office.pdf</code><br/>O <code>source_id</code> continua <code>doc-9821</code>.</p>
      </Panel>
    </Columns>
    <Details items={[
      ['Loader','Obtém o conteúdo e sua identidade.'],['Parser','Interpreta o formato e extrai o conteúdo.'],
      ['Completo e incremental','O primeiro percorre a coleção. O segundo considera inclusão, alteração e exclusão.'],
    ]}/>
    <Note>Preserve o ID da fonte e as permissões para rastrear, atualizar e excluir o documento corretamente.</Note>
  </>,'O loader pode autenticar, baixar e identificar o arquivo. Para sincronização incremental, use versões, timestamps ou eventos conforme a fonte. Permissão de ingestão e permissão de consulta têm escopos distintos.',
    'Loading é acessar e carregar informações de uma fonte para processamento posterior.',sources.loading+'/3-1-4-loading-e-identidade-da-fonte'),
  page('3.2.2','Parsing: ordem de leitura e tabelas','ordem de leitura e tabelas',<>
    <Quote>Qual é o limite de reembolso em Portugal?</Quote>
    <Compare cards={[
      ['Extração linear',<Code>{'Brasil  Portugal\nR$ 1.200  € 900'}</Code>,ScanText,'warn'],
      ['Relação preservada',<Sheet headers={['País','Limite de reembolso']} rows={[refundRows[0],['Portugal',<strong>€ 900</strong>]]}/>,Table2],
    ]}/>
    <Details items={[
      ['Extração de texto','Obtém os caracteres disponíveis.'],
      ['Parsing estruturado','Também procura preservar ordem de leitura, hierarquia e relações.'],
    ]}/>
    <Note>Extrair todos os caracteres pode deixar implícitas associações necessárias, como país, moeda e limite.</Note>
  </>,'Use a tabela fictícia para discutir ordem de leitura. Em documentos de duas colunas, misturar linhas pode mudar a relação dos parágrafos com seus assuntos.',
    'Parsing interpreta o formato e a estrutura de um conteúdo para produzir uma representação utilizável.',sources.parsing),
  page('3.2.3','PDF textual e PDF digitalizado','PDF digitalizado',<>
    <Columns>
      <Panel icon={FileText} title="PDF textual"><p>Possui uma camada de texto que pode ser extraída diretamente.</p><p>Confira a ordem de leitura, colunas, tabelas e hierarquia.</p></Panel>
      <Panel icon={ScanText} title="PDF digitalizado" tone="teal">
        <p>Páginas em imagem podem exigir OCR, reconhecimento óptico de caracteres, que converte símbolos da imagem em texto.</p>
        <p>Imagem <code>R$ 1.200</code> → OCR → possível erro <code>R$ I.200</code></p>
      </Panel>
    </Columns>
    <Details items={[
      ['OCR e parsing','O OCR reconhece caracteres. O parsing também organiza os elementos e suas relações.'],
      ['Qualidade','Resolução, contraste, inclinação, ruído e idioma afetam o reconhecimento.'],
      ['PDF misto','Pode conter páginas textuais, imagens e camadas de texto produzidas por OCR.'],
    ]}/>
    <Note>Confira valores, unidades, códigos, negações e relações estruturais com a fonte.</Note>
  </>,'OCR significa Optical Character Recognition. A letra I é um erro ilustrativo. Confiança do OCR é apenas um sinal. A atividade do curso usa PDF textual e os formatos descritos nas instruções da prévia.',
    undefined,sources.parsing),
  page('3.2.4','Análise de layout e representação do documento','representação do documento',<>
    <LayoutExample/>
    <Details items={[
      ['Texto simples','Fácil de processar, pode perder relações.'],
      ['Markdown','Preserva títulos, listas e tabelas simples.'],
      ['JSON','Representa elementos e atributos explicitamente.'],
    ]}/>
    <Note>Identificar colunas, títulos e tabelas ajuda a preservar relações e a escolher fronteiras de chunking.</Note>
  </>,'Leia a coluna esquerda antes da direita na página ilustrativa. Compare com a ordem intercalada 1, 4, 2, 5, 3, 6. Parsing pode usar o layout para produzir um formato intermediário que conserva associações.',
    'Layout Analysis identifica a organização espacial e estrutural dos elementos de um documento.',sources.parsing),
  page('3.2.5','Limpeza e normalização','normalização',<>
    <Columns>
      <Panel icon={Wrench} title="Transformações no conteúdo">
        <p><strong>Limpeza</strong> remove ou corrige ruídos preservando o significado.</p>
        <p><strong>Normalização</strong> padroniza representações. No campo <code>country</code>, Brasil / Brazil / BRASIL → <code>BR</code>.</p>
        <div className="e-m3-inline e-warn"><strong>Perda de sentido</strong> · “Compras <u>não</u> são permitidas sem aprovação” vira “Compras são permitidas sem aprovação”.</div>
      </Panel>
      <Panel icon={FileText} title="Política de viagens" tone="teal">
        <div className="e-ingestion-example">
          <div><strong>Antes</strong><Code>{'CONFIDENCIAL — ACME\nPolítica de viagens\nO prazo para prestação de contas é de sete dias.\nPágina 18 de 42\nCONFIDENCIAL — ACME'}</Code></div>
          <div><strong>Depois</strong><Code>{'Política de viagens\nO prazo para prestação de contas é de sete dias.'}</Code></div>
        </div>
        <p className="e-m3-secondary">Metadados preservados · Página 18 · Confidencial</p>
      </Panel>
    </Columns>
    <Note>Preserve valores, unidades, códigos, condições e negações na evidência. A representação de busca pode passar por outras transformações.</Note>
  </>,'A classificação continua valendo após remover o cabeçalho repetido. No Módulo 4, diferencie a análise lexical da alteração do texto fornecido como evidência.',
    undefined,sources.cleaning),
  page('3.3.1','A hierarquia dá contexto ao trecho','contexto ao trecho',<>
    <div className="e-m3-steps-compact"><Steps label="Section path · caminho do trecho no documento" titles={travelPath}/></div>
    <Columns>
      <Panel icon={FileText} title="Trecho isolado"><p>{dailyLimit}</p><p>A despesa e o tipo de viagem ficam implícitos.</p></Panel>
      <Panel icon={Layers} title="Trecho contextualizado" tone="teal"><p><strong>{travelPath.join(' › ')}</strong></p><p>{dailyLimit}</p></Panel>
    </Columns>
    <Details items={[
      ['Estrutura visual','Posição, colunas e tamanho dos elementos.'],
      ['Estrutura lógica','Títulos, seções e relações entre informações.'],
    ]}/>
    <Note>Para mudar o vetor, o caminho precisa entrar no conteúdo codificado. O metadado também pode ser usado por outro sinal de busca.</Note>
  </>,'Mostre como a hierarquia esclarece que se trata de hospedagem internacional. A contextualização pode ajudar a recuperação, dependendo de como o sistema representa e utiliza o caminho.',
    'Estrutura documental é a organização lógica dos elementos de um documento e das relações entre eles.',
    sources.metadata+'/3-4-1-o-trecho-precisa-manter-seu-assunto'),
  page('3.3.2','Metadados para localizar e filtrar','localizar e filtrar',<>
    <Columns>
      <Panel icon={Fingerprint} title="Política de Home Office">
        <Code>{JSON.stringify({document_id:policyId,section:'Equipamentos elegíveis',page:12,country:'BR',version:'3',status:'active'},null,2)}</Code>
      </Panel>
      <Panel icon={ListFilter} title="Finalidade dos campos" tone="teal"><Items items={[
        {icon:Fingerprint,text:'Identidade e origem · IDs e endereço da fonte.'},
        {icon:BookOpen,text:'Estrutura · Seção, caminho e página.'},
        {icon:History,text:'Aplicabilidade e vigência · País, versão e status.'},
        {icon:ShieldCheck,text:'Segurança · Tenant e permissões da fonte.'},
        {icon:Database,text:'Operação · Hash do conteúdo e ID da ingestão.'},
      ]}/></Panel>
    </Columns>
    <Note>Os campos dependem da aplicação. Metadados viabilizam operações além da comparação por similaridade.</Note>
  </>,'O JSON é ilustrativo. Use origem, escopo, vigência e permissões como exemplos de responsabilidades distintas.',
    'Metadados descrevem, de forma estruturada, identidade, origem, contexto, características e estado de documentos ou chunks.',sources.metadata),
  page('3.3.3','Metadados: herança e filtragem','herança e filtragem',<>
    <div className="e-m3-split">
      <Panel icon={Files} title="Documento e seus chunks">
        <div className="e-m3-parent"><strong>{policyId}</strong><span>BR · V3 · active</span></div>
        <div className="e-m3-children">{[['C1','Pág. 11','Objetivo'],['C2','Pág. 12','Equipamentos'],['C3','Pág. 13','Reembolso']].map(([id,loc,section])=>
          <div key={id}><strong>{id} · {loc}</strong><span>{section}</span><small>BR · V3 · active</small></div>
        )}</div>
        <p className="e-m3-secondary">País, versão e status herdados. ID, página e seção são próprios do chunk.</p>
      </Panel>
      <Panel icon={ListFilter} title="Filtro por país e vigência" tone="teal">
        <p><code>country = BR AND status = active</code></p>
        <Sheet headers={['ID','País','Versão','Status','Resultado']} rows={[
          ['D1','BR','2','inactive','Excluído'],['D2','BR','3','active',<strong>Elegível</strong>],
          ['D3','PT','1','active','Excluído'],['D4','BR','1','inactive','Excluído'],
        ]}/>
      </Panel>
    </div>
    <p className="e-m3-secondary"><strong>Consistência</strong> · Normalize BR, Brasil e Brazil no mesmo campo para evitar exclusões indevidas em filtros exatos.</p>
    <Note>Embeddings ajudam a localizar conteúdo relacionado. Metadados restringem quais registros são elegíveis.</Note>
  </>,'Os registros do filtro são hipotéticos. Os atributos podem ser herdados logicamente ou armazenados com o chunk. Ao mudar a vigência ou as permissões do documento pai, mantenha os filtros coerentes.',
    'Alguns atributos pertencem ao documento inteiro. Outros descrevem a posição e o conteúdo de cada chunk.',sources.metadata),
  page('3.3.4','Do resultado à fonte','à fonte',<>
    <Columns>
      <Panel icon={Search} title="Resultado da busca"><Items items={[
        {icon:Fingerprint,text:policyId},{icon:BookOpen,text:'Página 12 · Seção 4.2 · Equipamentos elegíveis'},
      ]}/></Panel>
      <Panel icon={FileText} title="Passagem original" tone="teal">
        <p>Funcionários podem solicitar reembolso para monitor, teclado, mouse e <strong>cadeira ergonômica</strong>.</p>
        <p>O <strong>limite total</strong> é de <strong>R$ 1.200</strong> por período de <strong>24 meses</strong>.</p>
      </Panel>
    </Columns>
    <Quote>A cadeira ergonômica é elegível. O limite total de reembolso é de R$ 1.200 a cada 24 meses.</Quote>
    <p className="e-m3-secondary">Fonte fictícia · {policyId} · página 12 · seção 4.2</p>
    <Note>Use a referência para verificar se a evidência sustenta a resposta, incluindo valor e condições.</Note>
  </>,'Acompanhe ID, página e seção até a passagem original. Confira a relação de equipamentos, o teto compartilhado e a periodicidade.',
    'Proveniência descreve a origem e as transformações da informação. Rastreabilidade permite acompanhar o percurso e localizar a fonte.',
    sources.metadata+'/3-4-5-do-resultado-a-fonte-original'),
  page('3.4','Por que criar chunks?','criar chunks?',<>
    <div className="e-chunk-reasons">
      <Sheet headers={['Problema','Como a chunkização ajuda']} rows={[
        ['Diluição semântica','Reduz a mistura de assuntos em uma mesma representação.'],
        ['Baixa precisão na recuperação','Permite localizar passagens específicas.'],
        ['Limites de tokens','Ajuda a respeitar limites do modelo de embedding e do LLM.'],
        ['Ruído contextual','Possibilita selecionar trechos úteis e deixar de fora os irrelevantes.'],
        ['Lost in the Middle','Um contexto mais objetivo pode facilitar o uso das evidências.'],
        ['Custo computacional','Pode reduzir o texto enviado na geração.'],
        ['Alucinações','Fornece evidências específicas. A correção depende de como forem utilizadas.'],
      ]}/>
    </div>
    <div className="e-m3-dilution" aria-label="Ilustração da diluição semântica, com um vetor para o documento completo ou um vetor por trecho">
      <div><strong>Um vetor para quatro assuntos</strong><div>Férias · Reembolso · Segurança · Desligamento <ArrowRight size={20} aria-hidden/><BrainCircuit size={22} aria-hidden/></div></div>
      <div><strong>Um vetor por trecho</strong><div>{['Férias','Reembolso','Segurança','Desligamento'].map(topic=><span key={topic}>{topic}<BrainCircuit size={19} aria-hidden/></span>)}</div></div>
    </div>
    <Note>Equilibre granularidade, coerência, completude e eficiência. Chunks pequenos podem perder relações. Chunks grandes podem diluir a relevância.</Note>
  </>,'O exemplo de diluição é conceitual: a especificidade também depende do modelo e do conteúdo. Separe o limite de entrada do embedding do orçamento total do LLM. Criar chunks permite selecionar trechos, e a seleção é o que pode reduzir volume e ruído.',
    'Chunk é uma unidade preparada para representação, indexação e busca. Chunking divide documentos em unidades úteis à recuperação e à geração.',
    sources.chunking+'/3-5-1-por-que-dividir-documentos'),
  page('3.4.1','Tamanho e fronteiras do chunk','fronteiras do chunk',<>
    <Details items={[
      ['Chunk size','Quantidade de conteúdo por chunk.'],['Granularidade','Nível de especificidade da unidade.'],
      ['Fronteiras','Posições de início e fim do trecho.'],
    ]}/>
    <Quote>Uma despesa emergencial de R$ 10.000 em um incidente crítico exige aprovação do diretor?</Quote>
    <Compare cards={[
      ['Regra separada da exceção',<><p>{approval}</p><p>A exceção ficou em outro chunk e não foi recuperada.</p><p><strong>Possível resposta incorreta</strong> · Sim.</p></>,Layers,'warn'],
      ['Regra e exceção na mesma unidade',<><p>{approval}</p><p>{exception}</p><p><strong>Resposta sustentada</strong> · Não, aplica-se a exceção.</p></>,BookOpen],
    ]}/>
    <p className="e-m3-secondary"><strong>Pequenos</strong> · Mais específicos e mais registros, com risco de fragmentação. <strong>Grandes</strong> · Mais contexto e menos registros, com risco de ruído.</p>
    <Note>A unidade de recuperação é o que a busca retorna. A aplicação pode recuperar um parágrafo e enviar a seção inteira ao LLM.</Note>
  </>,'Unidade de recuperação é o que a busca retorna; a unidade enviada ao modelo pode ser ampliada. Um trecho pode ser coerente, mas incompleto se a exceção não estiver disponível. Informe a unidade de tamanho, como tokens, palavras ou caracteres.',
    undefined,sources.chunking),
  page('3.4.2','Estratégias de corte','de corte',<ChunkStrategyComparison/>,
    'Troque a estratégia sem mudar o texto. O corte fixo segue a contagem e pode dividir uma frase. O recursivo tenta separadores menores quando necessário. O estrutural pode produzir uma seção que excede o limite e requer nova divisão. No semântico, Adiantamentos se separa apesar de não ter título próprio. Combine estratégias conforme a fonte.',
    undefined,sources.strategies),
  page('3.4.3','Como funciona o chunking semântico?','chunking semântico?',<SemanticBoundaries/>,
    'Passe da sequência de sentenças aos embeddings e aos scores adjacentes. Em τ = 0,60, as quedas de 0,43 e 0,37 criam as duas fronteiras. As similaridades são hipotéticas. Os títulos podem acompanhar os grupos como contexto estrutural, mas não entram nesses cinco pares.',
    'Chunking semântico usa relações de significado para detectar mudanças de assunto. O exemplo compara sentenças vizinhas.',sources.strategies),
  page('3.4.4','Overlap entre chunks','Overlap',<Overlap/>,
    'Retome a política de viagens. O tamanho é de até 16 palavras. Overlap de quatro dá stride 12 e os inícios 1, 13 e 25. Zere o overlap para mostrar a perda de continuidade na frase de envio. O laboratório do curso usa caracteres.',
    'Overlap repete parte do conteúdo entre chunks vizinhos. Stride é o avanço entre seus inícios.',
    sources.chunking+'/3-5-3-overlap-continuidade-e-repeticao'),
  page('3.4.5','Overlap: preservação de contexto versus redundância','contexto versus redundância',<OverlapCost/>,
    'Conte janelas até cobrir o fim do texto e trate documentos de até C unidades separadamente. No exemplo, tanto zero quanto quatro palavras de overlap produzem três chunks, mas o volume cresce de 37 para 45. Em coleções longas, a contagem também pode crescer. O aumento não deve ser confundido com 25% de overlap.',
    'A sobreposição reduz a fragmentação local, mas pode aumentar o volume indexado e a repetição entre candidatos.',sources.chunking),
  page('3.4.6','Unidades por tipo de conteúdo','tipo de conteúdo',<>
    <Columns columns={3}>
      <Panel icon={Table2} title="Tabela">
        <Sheet headers={['Plano','Brasil','Portugal']} rows={[[ 'Pro','R$ 1.200','€ 900' ]]}/>
        <p><code>Pro 1.200 900</code> perde as associações.</p><p>Preserve a linha com os cabeçalhos e as moedas.</p>
      </Panel>
      <Panel icon={FileCode} title="Código">
        <Code>{'def calculate_reimbursement(\n    amount\n):\n    return min(amount, 1200)'}</Code>
        <p>Preserve assinatura, corpo e dependências relevantes.</p><p><strong>AST</strong> · Árvore da estrutura sintática que ajuda a identificar funções e classes.</p>
      </Panel>
      <Panel icon={BookOpen} title="FAQ e documento curto" tone="teal">
        <p><strong>Pergunta</strong> · Posso solicitar reembolso de cadeira ergonômica?</p>
        <p><strong>Resposta</strong> · Sim. O limite total é de R$ 1.200 a cada 24 meses.</p>
        <p>Mantenha o par junto. Um documento curto e coerente pode caber inteiro.</p>
      </Panel>
    </Columns>
    <Note>Escolha a unidade conforme a natureza do conteúdo. É possível segmentar por estrutura e dividir recursivamente as seções que excedem o limite.</Note>
  </>,'Na tabela, a linha com cabeçalhos pode ser recuperada como “Plano Pro, Brasil: R$ 1.200, Portugal: € 900”. No código, a árvore sintática ajuda a manter assinatura e corpo juntos, mas dependências ainda podem estar fora da função.',
    undefined,sources.strategies),
  page('3.5.1','Índice lexical e índice vetorial','índice vetorial',<>
    <Quote>A cadeira ergonômica está entre os equipamentos elegíveis.</Quote>
    <div className="e-m3-steps-compact">
      <Steps label="Canal lexical" titles={['Texto','Analisador lexical','Termos','Índice lexical']} icons={[FileText,ScanText,Layers,Database]}/>
      <p className="e-m3-secondary">Exemplo de termos · cadeira · ergonômica · equipamentos · elegíveis</p>
    </div>
    <div className="e-m3-steps-compact">
      <Steps label="Canal vetorial" titles={['Texto do trecho','Modelo de embedding','Embedding','Índice vetorial']} icons={[FileText,BrainCircuit,Layers,Database]}/>
      <p className="e-m3-secondary">Vetor ilustrativo · <code>[0.12, −0.83, 0.29, …]</code></p>
    </div>
    <Note>O registro preparado associa ID, texto, metadados e representações de busca. O armazenamento disponibiliza o conteúdo e o índice ajuda a encontrá-lo.</Note>
  </>,'Um sistema pode usar um canal ou combinar ambos. Retome a distinção entre armazenamento e índice e prepare a transição para o Módulo 4.',
    'Representação transforma o texto em formato de busca. Indexação organiza os registros e suas representações em índices, estruturas que facilitam a recuperação.',
    sources.index+'/3-7-1-publicar-representacoes-no-indice'),
  page('3.5.2','Da prévia à publicação','à publicação',<>
    <Practice title="Conferir o conteúdo antes de publicar"
      task="Gere a prévia de um arquivo de ensaio e percorra Original, Limpo, Blocos, Chunks e Metadados."
      see="Compare com a fonte, confira regras e condições e publique. Consulte o índice para confirmar que a evidência ficou pesquisável."
      scope="Use um arquivo descartável. A prévia fica disponível para inspeção e a publicação grava no índice."/>
    <Details items={[
      ['Original','Informações na fonte.'],['Limpo','Valores e condições.'],['Blocos','Títulos, tabelas e relações.'],
      ['Chunks','Tamanho, fronteiras e completude.'],['Metadados','Identidade, origem e versão.'],
    ]}/>
    <p className="e-m3-inline e-teal"><strong>Processado → Persistido → Pesquisável → Validado</strong> · A visibilidade após a gravação depende do mecanismo.</p>
    <Note>Após publicar, consulte a base para confirmar o trecho correto e verificar a passagem original.</Note>
  </>,'Use o laboratório conforme a atividade existente. A prévia é uma oportunidade para inspecionar os artefatos; a consulta valida a visibilidade da evidência.',
    'Publicação disponibiliza o conhecimento preparado para o fluxo de recuperação.',
    sources.validation+'/3-8-2-conferir-a-previa-antes-de-publicar'),
  page('3.5.3','Identidade, hash e idempotência','hash e idempotência',<>
    <div className="e-m3-split">
      <Sheet headers={['Identificador','O que identifica']} rows={[
        ['Source ID','Entidade na fonte'],['Document ID','Documento lógico na aplicação'],['Chunk ID','Unidade recuperável'],
        ['Ingestion ID','Execução do pipeline'],['Content Hash','Assinatura calculada sobre o conteúdo'],
      ]}/>
      <Sheet headers={['Execução','Documento','Limite','Hash']} rows={[
        ['ING-001','DOC-9821','R$ 800','hash-A'],['ING-002','DOC-9821','R$ 800','hash-A'],
        ['ING-003','DOC-9821','R$ 1.200','hash-B'],
      ]}/>
    </div>
    <p className="e-m3-secondary"><strong>Hash</strong> · Valor calculado sobre bytes do arquivo, texto, chunk ou configuração. Detecta mudanças exatas, enquanto similaridade semântica mede outra propriedade. Hashes acima são rótulos fictícios.</p>
    <div className="e-m3-counts" aria-label="Número de chunks nas três execuções com a mesma entrada">
      {repetitionRuns.map(([label,counts])=>
        <div key={label}><strong>{label}</strong>{counts.map((n,i)=>
          <span key={i}>Execução {i+1} · <b>{n} chunks</b></span>)}</div>)}
    </div>
    <Note>Um ID estável representa o documento. Um ID por execução permite rastreá-la. Confira contagem, IDs, conteúdo e versões.</Note>
  </>,'A tabela compara três execuções, com uma atualização na última. O exemplo de contagens repete uma entrada com a mesma configuração para isolar a duplicação. Compare o hash de bytes, que pode mudar com propriedades do PDF, e o hash de texto preparado.',
    'Idempotência é a propriedade de repetir uma operação e manter o mesmo efeito lógico sobre o estado da base.',sources.index),
  page('3.5.4','Atualização, exclusão e repetição','exclusão e repetição',<>
    <Columns columns={3}>
      <Panel icon={History} title="Atualizar"><p>Ao mudar de <strong>R$ 800 para R$ 1.200</strong>, detecte a alteração, prepare e publique a nova versão e invalide a antiga.</p></Panel>
      <Panel icon={Files} title="Excluir"><p><strong>Hard delete</strong> remove registros. <strong>Soft delete</strong> marca como excluído ou inativo. Reflita revogações na busca.</p></Panel>
      <Panel icon={ListChecks} title="Repetir" tone="teal"><p><strong>Upsert</strong> insere ou atualiza pelo ID. Repita com a mesma configuração e confira os registros. Chunks que deixaram de existir exigem tratamento próprio.</p></Panel>
    </Columns>
    <ObsoleteChunks/>
    <Note>Exemplo ilustrativo. Uma atualização consistente exclui da busca atual todos os chunks que deixaram de pertencer à versão vigente.</Note>
  </>,'As etiquetas C1 a C5 mostram posições lógicas para fins didáticos. IDs reais podem mudar com a versão. Ao excluir, considere as regras de retenção, réplicas e caches.',
    undefined,sources.index),
  page('3.5.5','Reindexação e versionamento','versionamento',<>
    <div className="e-m3-split">
      <Sheet headers={['Mudança','Impacto possível']} rows={[
        ['Parser','Texto e estrutura extraídos.'],['Tamanho ou overlap','Fronteiras e volume dos chunks.'],
        ['Analisador lexical','Termos indexados.'],['Modelo de embedding','Vetores e compatibilidade.'],
        ['Metadados','Campos e atributos pesquisáveis.'],
      ]}/>
      <Panel icon={Database} title="Troca controlada do índice" tone="teal">
        <ol className="e-m3-versions">
          <li><strong>Antes</strong> · Retriever → V1 ativa.</li>
          <li><strong>Durante</strong> · V1 atende. V2 é construída e validada separadamente.</li>
          <li><strong>Depois</strong> · Retriever → V2 ativa.</li>
        </ol>
        <p><strong>Rollback</strong> · Retorno à versão anterior após conferir vigência, acesso e exclusões.</p>
      </Panel>
    </div>
    <p className="e-m3-inline e-teal"><strong>1 milhão de tokens, sequência contínua sem overlap</strong> · Chunks de 1.000, 500 ou 250 tokens geram cerca de 1.000, 2.000 ou 4.000 registros, respectivamente.</p>
    <Note>Mudanças de metadados podem dispensar novos embeddings. Um modelo incompatível normalmente exige recalcular os vetores.</Note>
  </>,'Versione a configuração junto da base para reproduzir resultados. Depois de validar V2, faça a troca pelo mecanismo da aplicação. A quantidade real de registros depende também da divisão entre documentos e do overlap.',
    'Reindexação reconstrói ou atualiza os registros e suas estruturas pesquisáveis a partir das informações disponíveis.',sources.index),
  page('3.5.6','Valide com as mesmas perguntas','mesmas perguntas',<>
    <div className="e-m3-steps-compact"><Steps label="Comparação controlada" titles={['Mesma fonte e perguntas','Uma mudança','Reindexar','Comparar evidências']}/></div>
    <Details items={[
      ['Intrínseca','Avalia os artefatos: parsing, fronteiras, metadados e duplicações.'],
      ['Extrínseca','Avalia recuperação e resposta: a regra e a exceção chegaram ao contexto?'],
    ]}/>
    <div className="e-m3-split">
      <Sheet headers={['100 perguntas · Exemplo fictício','250 tokens','500 tokens']} rows={[
        ['Evidência necessária recuperada','76%','89%'],['Regra e condições completas','68%','84%'],
        ['Respostas corretas e sustentadas','65%','80%'],['Tokens médios no contexto','1.200','2.300'],
      ]}/>
      <Panel icon={Search} title="Da referência ao experimento" tone="teal">
        <p><strong>Baseline</strong> é a configuração de referência. Mantenha corpus, parser, modelos e recuperação.</p>
        <p>Overlap fixo de <strong>50 tokens</strong>. A proporção muda de 20% para 10%.</p>
        <p><strong>+15 p.p.</strong> de respostas sustentadas · <strong>+91,7%</strong> de tokens médios.</p>
      </Panel>
    </div>
    <Note>Compare a evidência com a passagem de referência da fonte. IDs e fronteiras mudam entre estratégias.</Note>
  </>,'Resultados fictícios, sem caráter de benchmark. Mostre o trade-off qualidade, custo e latência. Operacionalmente, acompanhe falhas de extração, duplicações, metadados ausentes e tempo até a disponibilidade.',
    undefined,sources.validation+'/3-8-3-comparar-uma-mudanca-e-seguir-para-os-mecanismos'),
];
