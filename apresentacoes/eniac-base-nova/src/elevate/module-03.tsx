import { useState } from 'react';
import {
  BookOpen, BrainCircuit, Database, FileCode, FileText, Files, Fingerprint, History, Layers, ListChecks, ListFilter,
  Ruler, ScanText, Search, ShieldCheck, Table2, Wrench,
} from 'lucide-react';
import { Columns, Diagram, Edge, Items, Node, Note, Panel, Quote } from './Primitives';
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
  ['3.2','Acesso, parsing e limpeza','Como obter o conteúdo e preservar o seu significado.',ScanText,sources.loading],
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
  return <Diagram height={427} label="Da esquerda para a direita: fontes, loading, parsing, limpeza, normalização e preservação da estrutura. O fluxo continua na faixa inferior: chunking, metadados, representação, indexação e base pesquisável.">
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
      Tamanho <strong>{fixedSize} palavras</strong> · Avanço de <strong>{stride}</strong> · Overlap de <strong>{overlap}</strong>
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
    <Note>O destaque em âmbar marca as palavras em comum entre chunks vizinhos.</Note>
  </>;
}

const cuttingStrategies = [
  {name:'Tamanho fixo', icon:Ruler, summary:'Corta a cada 16 palavras.', chunks:fixedChunks},
  {name:'Recursiva', icon:Layers, summary:'Mantém os parágrafos que cabem em 16 palavras.', chunks:[lodging,reimbursement,lastParagraph]},
  {name:'Estrutural', icon:BookOpen, summary:'Usa os títulos para separar as seções.', chunks:[lodging,reimbursement+'\n\n'+lastParagraph]},
  {name:'Semântica', icon:BrainCircuit, summary:'Separa a mudança de assunto em “Adiantamentos”.', chunks:[lodging,reimbursement+'\n\n'+costCenter,advance]},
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
    <Note>Com chunks de 16 palavras e overlap de 4, o segundo chunk começa na palavra 13.<br/>
      Exemplo didático. Os cortes semânticos foram marcados manualmente.</Note>
  </>;
}

export const module03 = [
  opening,
  {
    ...page('3.1','Pipeline de ingestão','ingestão',<IngestionOverview/>,
      'Percorra as duas faixas, da fonte bruta à base pesquisável. A separação é conceitual. Uma implementação pode combinar etapas, e a representação pode ser lexical, vetorial ou ambas.'),
    opensSection:true,
  },
  page('3.2.1','Fontes e identidade do documento','identidade do documento',<>
    <Columns>
      <Panel icon={Files} title="De onde vêm os dados?"><Items items={[
        {icon:FileText,text:'Arquivos: PDF, DOCX, HTML e Markdown'},
        {icon:BookOpen,text:'Bases e drives: Confluence, Notion, Google Drive e SharePoint'},
        {icon:Database,text:'Sistemas: bancos de dados, APIs, repositórios Git e tickets'},
      ]}/></Panel>
      <Panel icon={Fingerprint} title="O que o loading preserva" tone="teal">
        <Code>{JSON.stringify({source_id:'doc-9821',source:'google-drive',name:'policy.pdf'},null,2)}</Code>
        <p>Um ID estável permite rastrear, atualizar ou remover o mesmo documento.</p>
      </Panel>
    </Columns>
  </>,'Loading acessa e carrega a fonte. Acessar Drive, ler um arquivo local ou chamar uma API exige integrações próprias. O catálogo mostra fontes possíveis, e o registro é ilustrativo.',
    undefined,sources.loading+'/3-1-4-loading-e-identidade-da-fonte'),
  page('3.2.2','Ordem de leitura e tabelas','leitura e tabelas',<>
    <Compare cards={[
      ['Extração linear',<Code>{'Brasil  Portugal\nR$ 1.200  € 900'}</Code>,ScanText,'warn'],
      ['Relação preservada',<Sheet headers={['País','Limite de reembolso']} rows={[
        ['Brasil','R$ 1.200'],['Portugal','€ 900'],
      ]}/>,Table2],
    ]}/>
    <Note>O parsing precisa conservar a ligação entre país, moeda e limite.</Note>
  </>,'Use a tabela fictícia para discutir ordem de leitura. Em documentos com duas colunas, misturar os títulos antes dos valores pode associar uma regra ao assunto errado. Compare com a fonte original.',
    undefined,sources.parsing),
  page('3.2.3','PDF textual e PDF digitalizado','PDF digitalizado',<>
    <Columns>
      <Panel icon={FileText} title="PDF textual"><Items items={[
        {icon:FileText,text:'O texto pode ser extraído diretamente.'},
        {icon:Table2,text:'Confira ordem de leitura, colunas e tabelas.'},
      ]}/></Panel>
      <Panel icon={ScanText} title="PDF digitalizado" tone="teal"><Items items={[
        {icon:ScanText,text:'OCR reconhece caracteres na imagem.'},
        {icon:FileText,text:<>Valor na imagem: <code>R$ 1.200</code></>},
        {icon:Wrench,text:<>Erro ilustrativo de OCR: <code>R$ I.200</code></>},
      ]}/></Panel>
    </Columns>
  </>,'A letra I no valor extraído é um erro ilustrativo. Confira números e relações com o original. O laboratório usado nesta aula não faz OCR.',
    undefined,sources.parsing),
  page('3.2.4','Limpeza e normalização','normalização',<>
    <Columns>
      <Panel icon={Wrench} title="O que corrigir"><Items items={[
        {icon:Layers,text:'Cabeçalhos, rodapés e menus repetidos'},
        {icon:ScanText,text:'Espaços, caracteres e quebras de linha'},
        {icon:Files,text:'Cópias e blocos duplicados'},
      ]}/></Panel>
      <Panel icon={FileText} title="Política de viagens" tone="teal">
        <div className="e-ingestion-example">
          <div><strong>Antes</strong><Code>{'CONFIDENCIAL — ACME\nPolítica de viagens\nO prazo para prestação de contas é de sete dias.\nPágina 18 de 42\nCONFIDENCIAL — ACME'}</Code></div>
          <div><strong>Depois</strong><Code>{'Política de viagens\nO prazo para prestação de contas é de sete dias.'}</Code></div>
        </div>
      </Panel>
    </Columns>
    <Note>Preserve números, unidades, códigos como ERR-84921, condições e negações.</Note>
  </>,'Compare o título e o prazo antes e depois. Diferencie retirar duplicatas de normalizar a escrita. Ao normalizar espaços ou hífens, confira identificadores. Remover uma negação pode inverter uma regra.',
    undefined,sources.cleaning),
  page('3.3.1','A hierarquia dá contexto ao trecho','contexto ao trecho',<>
    <Steps label="Caminho no documento" titles={['Política de viagens','Viagens internacionais','Hospedagem','Limite por diária']}/>
    <Quote>O limite é de R$ 1.000 por diária.</Quote>
    <Note>Título e caminho da seção identificam a que o valor se aplica.</Note>
  </>,'Acompanhe o limite até a seção de hospedagem em viagens internacionais. Esse caminho vem da estrutura extraída, como títulos em HTML ou Markdown. Juntar caminho e passagem ajuda a interpretar o valor.',
    undefined,sources.metadata+'/3-4-1-o-trecho-precisa-manter-seu-assunto'),
  page('3.3.2','Metadados para localizar e filtrar','localizar e filtrar',<>
    <Columns>
      <Panel icon={Fingerprint} title="Política de Home Office">
        <Code>{JSON.stringify({document_id:'RH-HOME-OFFICE-2026',section:'Equipamentos elegíveis',page:12,country:'BR',version:'3',status:'active'},null,2)}</Code>
      </Panel>
      <Panel icon={ListFilter} title="Como os campos são usados" tone="teal"><Items items={[
        {icon:BookOpen,text:'Documento, seção e página localizam a fonte.'},
        {icon:History,text:'País, versão e status ajudam a filtrar por escopo e vigência.'},
        {icon:ShieldCheck,text:'Regras de acesso verificam quais fontes o usuário pode consultar.'},
      ]}/></Panel>
    </Columns>
  </>,'O documento e seus chunks podem ter IDs próprios. Use o registro ilustrativo para mostrar localização, filtros e vigência. A aplicação deve validar e aplicar as permissões antes de enviar evidências ao modelo.',
    undefined,sources.metadata),
  page('3.3.3','Do resultado à fonte','à fonte',<>
    <Columns>
      <Panel icon={Search} title="Resultado da busca"><Items items={[
        {icon:Fingerprint,text:'RH-HOME-OFFICE-2026 · página 12'},
        {icon:BookOpen,text:'Seção 4.2 · Equipamentos elegíveis'},
        {icon:ListFilter,text:'Título e seção ajudam a encontrar e localizar a passagem.'},
      ]}/></Panel>
      <Panel icon={FileText} title="Passagem original" tone="teal">
        <p>{equipment}</p><p>{limit}</p>
      </Panel>
    </Columns>
    <Note>Confira na fonte que o limite é total e vale por 24 meses.</Note>
  </>,'Use documento, seção e página para voltar à evidência. Em um resultado real, bloco e intervalo também podem ajudar. Título, termos de busca e outros sinais auxiliam a recuperação. A passagem da fonte sustenta o valor e as condições.',
    undefined,sources.metadata+'/3-4-5-do-resultado-a-fonte-original'),
  {
    ...page('3.4','Por que dividir documentos?','dividir documentos?',<>
      <Quote>Posso pedir reembolso de uma cadeira ergonômica?</Quote>
      <Compare cards={[
        ['Um embedding para o manual',<><p><strong>Manual de RH</strong> · Férias, viagens e home office.</p><p><strong>Diluição semântica</strong> · Ao representar vários temas no mesmo vetor, a busca pode ter mais dificuldade para encontrar a regra de reembolso.</p></>,Files],
        ['Um embedding por trecho',<><p><strong>Home office</strong> · Cadeira ergonômica é elegível. {limit}</p><p>A busca pode recuperar diretamente essa passagem.</p></>,Search],
      ]}/>
      <Note><strong>Limite do embedding</strong> · Cada trecho precisa caber no limite de tokens por entrada do modelo.</Note>
    </>,'Explique embedding como uma lista de números que representa o texto para comparação na busca. Quando um único vetor representa todo o manual, vários assuntos podem diluir o sinal da regra específica, mesmo se o manual couber no modelo. Ao indexar trechos separadamente, podemos encontrar a unidade que contém a regra e suas condições, desde que o corte as preserve. O limite do embedding vale para a entrada usada para gerar o vetor. O exemplo é ilustrativo, sem medição de ganho de precisão.',
    'Chunking divide documentos em trechos que podem ser indexados e recuperados para compor o contexto.',
    sources.chunking+'/3-5-1-por-que-dividir-documentos'),
    opensSection:true,
  },
  page('3.4','O que chega ao LLM?','chega ao LLM?',<>
    <Compare cards={[
      ['Prompt com o manual inteiro',<><p>Férias · <strong>Home office</strong> · Viagens</p><p>A regra aparece no meio de seções que a pergunta dispensa.</p></>,Files],
      ['Prompt com a passagem selecionada',<><p><strong>Home office</strong> · Cadeira elegível. Teto de R$ 1.200 a cada 24 meses.</p><p>O LLM recebe a regra e suas condições.</p></>,BookOpen],
    ]}/>
    <Items items={[
      {icon:Search,text:<span><strong>Ruído e Lost in the Middle</strong> · Texto irrelevante alonga o prompt. O LLM pode aproveitar pior a informação no meio.</span>},
      {icon:Ruler,text:<span><strong>Janela e custo</strong> · Enviar menos tokens ocupa menos espaço na janela do LLM e pode reduzir o custo de entrada.</span>},
      {icon:ShieldCheck,text:<span><strong>Fundamentação</strong> · A regra dá base à resposta. O LLM ainda pode inventar uma condição.</span>},
    ]}/>
  </>,'Retome a mesma pergunta sobre reembolso. É a seleção dos trechos recuperados que reduz o texto irrelevante enviado ao LLM. O exemplo ilustra o efeito Lost in the Middle, no qual alguns modelos, nas tarefas estudadas, aproveitaram pior a evidência posicionada no meio de um contexto longo. O efeito depende do modelo, da tarefa e da montagem do prompt. Aqui o limite é a janela do LLM de geração, que também precisa acomodar a pergunta, instruções e espaço para a resposta. Quando há cobrança por token, enviar menos tokens pode reduzir o custo de entrada. O custo total também depende de indexação, busca e geração. A presença da regra dá evidência para responder, embora ainda possa haver alucinações. Use uma condição de aprovação inventada como exemplo de afirmação sem suporte.',
    'O RAG seleciona os trechos recuperados para montar o prompt.',sources.chunking+'/3-5-1-por-que-dividir-documentos'),
  page('3.4.1','Tamanho e fronteiras do chunk','fronteiras do chunk',<>
    <Quote>Uma compra emergencial de R$ 10.000 durante um incidente crítico exige aprovação?</Quote>
    <Compare cards={[
      ['Regra separada da exceção',<><p>{approval}</p><p className="e-secondary">A exceção ficou em outro chunk.</p></>,Layers,'warn'],
      ['Regra e exceção na mesma unidade',<><p>{approval}</p><p>{exception}</p></>,BookOpen],
    ]}/>
    <Note>Um corte muito curto pode separar a exceção. Um trecho muito longo pode misturar assuntos e aumentar o texto enviado ao LLM.</Note>
  </>,'Se a busca recupera só a regra, ela sugere aprovação. Se recupera também a exceção, a política dispensa aprovação para a compra emergencial deste exemplo. O tamanho é uma escolha de granularidade, coerência e custo, e a fronteira importa tanto quanto a contagem. Preserve a regra e suas condições, teste se a busca encontra evidência suficiente, compare os tokens enviados e informe a unidade de tamanho, como tokens ou caracteres.',
    undefined,sources.chunking+'/3-5-4-uma-regra-e-sua-excecao-precisam-continuar-juntas'),
  page('3.4.2','Estratégias de corte','de corte',<ChunkStrategyComparison/>,
    'Troque a estratégia sem mudar o texto. O corte fixo segue a contagem e pode dividir uma frase. O recursivo começa por parágrafos e tenta separadores menores quando precisa. O estrutural reúne o conteúdo das seções a partir da hierarquia. O semântico pode detectar uma mudança de assunto dentro do parágrafo e custar mais processamento. Os resultados são didáticos. Feche com a pergunta: se o próximo chunk repetir as últimas quatro palavras do primeiro, em qual palavra ele começa?',
    undefined,sources.strategies),
  page('3.4.3','Overlap entre chunks','Overlap',<Overlap/>,
    'Retome a política de viagens do slide anterior. Os chunks têm até 16 palavras neste exemplo, contadas por espaços. Com overlap de quatro, o avanço é de 12 e os chunks começam nas palavras 1, 13 e 25. Compare com zero para mostrar quando o texto deixa de se repetir. Mais overlap aumenta redundância, armazenamento e processamento. A unidade depende da implementação. O laboratório usa caracteres.',
    'Overlap repete o fim de um chunk no início do próximo.',sources.chunking+'/3-5-3-overlap-continuidade-e-repeticao'),
  page('3.4.4','Unidades por tipo de conteúdo','tipo de conteúdo',<>
    <Columns columns={3}>
      <Panel icon={Table2} title="Tabela"><p>Conserve cada linha junto do cabeçalho para manter o significado dos valores.</p></Panel>
      <Panel icon={FileCode} title="Código"><p>Preserve a função com sua assinatura, corpo e dependências relevantes.</p></Panel>
      <Panel icon={BookOpen} title="FAQ e documento curto" tone="teal"><p>Mantenha a pergunta e a resposta juntas. Um documento curto e coerente pode caber inteiro em uma unidade.</p></Panel>
    </Columns>
  </>,'Use as fronteiras lógicas da fonte. Em tabelas extensas, uma consulta estruturada pode ser mais adequada. Em código, um corte por caracteres pode atravessar uma função.',
    undefined,sources.strategies),
  page('3.5.1','Da prévia à publicação','à publicação',<Practice title="Conferir o conteúdo antes de publicar"
    task="Gere a prévia de um arquivo de ensaio e percorra Original, Limpo, Blocos, Chunks e Metadados."
    see="Compare com a fonte, confira regras e condições e publique. Consulte o índice para confirmar que a evidência ficou pesquisável."
    scope="Use um arquivo descartável. A prévia fica disponível para inspeção e a publicação grava no índice."/>,
    'Use o laboratório para mostrar um arquivo Markdown, texto ou PDF textual. Revise a prévia antes de publicar. Depois verifique a evidência pesquisável com uma pergunta e abra a passagem recuperada.',
    undefined,sources.validation+'/3-8-2-conferir-a-previa-antes-de-publicar'),
  page('3.5.2','Índice lexical e índice vetorial','vetorial',<>
    <Steps label="Canal lexical" titles={['Texto','Índice lexical']} icons={[FileText,Database]}/>
    <Steps label="Canal vetorial" titles={['Texto do trecho','Embedding','Índice vetorial']} icons={[FileText,Layers,Database]}/>
    <Note>Na ingestão, cada canal recebe a representação que sua busca utiliza.</Note>
  </>,'A publicação torna as unidades consultáveis. Um sistema pode usar um canal ou combinar os dois. O Módulo 4 detalha embeddings e os mecanismos de busca.',
    undefined,sources.index+'/3-7-1-publicar-representacoes-no-indice'),
  page('3.5.3','Atualização, exclusão e repetição','exclusão e repetição',<>
    <Columns columns={3}>
      <Panel icon={History} title="Atualizar"><p>Se o limite passa de <strong>R$ 800 para R$ 1.200</strong>, publique os novos trechos e invalide os antigos.</p></Panel>
      <Panel icon={Files} title="Excluir"><p>Se a política saiu da fonte, retire também seus trechos da base consultada.</p></Panel>
      <Panel icon={ListChecks} title="Repetir" tone="teal"><p>Com o mesmo arquivo e a mesma configuração, repita a ingestão e confira se as contagens ficam estáveis.</p></Panel>
    </Columns>
    <Note>O ID do documento, o ID da ingestão e o hash do conteúdo identificam coisas diferentes.</Note>
  </>,'Diferencie documento lógico, processamento com sua configuração e impressão digital do conteúdo. Vigência, atualização da fonte e publicação no índice também são momentos distintos. A política de sincronização precisa tratar inclusões, mudanças e exclusões. Repetição idempotente pressupõe os mesmos dados e parâmetros.',
    undefined,sources.index),
  page('3.5.4','Valide com as mesmas perguntas','mesmas perguntas',<>
    <Steps label="Comparação controlada" titles={['Mesma fonte e perguntas','Uma mudança','Reindexar','Comparar evidências']}/>
    <Note>Exemplo: mude só o tamanho do chunk e compare se as mesmas perguntas recuperam a regra completa e a fonte correta.</Note>
  </>,'Formule uma hipótese antes de modificar a ingestão. Mantenha as perguntas e os critérios de avaliação. Use snapshots separados para comparar configurações publicadas. A prévia mostra o resultado da preparação. A avaliação testa a recuperação sobre a base publicada.',
    undefined,sources.validation+'/3-8-3-comparar-uma-mudanca-e-seguir-para-os-mecanismos'),
];
