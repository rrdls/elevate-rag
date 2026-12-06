import { useId, useState } from 'react';
import { Arrow, Card, Code, Figure, Matrix, Node, Pair, Quote, Rows, Track, Tracks } from '../Lesson';
import { Quiz } from '../Quiz';
import type { Lesson } from './types';

function slide(section: string, title: string, scene: Lesson['scene'], notes: string, refs: number[], lead = '', kind = 'lesson'): Lesson {
  return { module: 3, section, title, scene, notes, refs, lead, kind };
}

function VectorOutput() {
  return <Figure height={487} label="A frase O Payment Service possui timeout de 5 segundos entra em um modelo de embeddings. A saída ilustrativa é o vetor [0,12; −0,34; 0,87; 0,21; −0,15; …].">
    <rect x="16" y="68" width="421" height="286" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
    <path d="M55 98 H95 L113 116 V156 H55 Z M95 98 V116 H113 M68 129 H100 M68 141 H94" fill="none" stroke="#0F766E" strokeWidth="3" strokeLinejoin="round" />
    <text x="58" y="200" fontSize="22" fill="#0F766E" fontWeight="700">ENTRADA · TEXTO</text>
    <text x="58" y="247" fill="#0F172A" fontSize="28" fontWeight="650">
      <tspan x="58">O Payment Service possui</tspan><tspan x="58" dy="38">timeout de 5 segundos.</tspan>
    </text>
    <Arrow d="M438 211 H492" />
    <Node x={507} y={153} w={314} h={116} title="Modelo" subtitle="de embeddings" tone="dark" />
    <Arrow d="M821 211 H855" />
    <rect x="869" y="68" width="604" height="286" rx="18" fill="#E7F1F1" stroke="#0F766E" strokeWidth="2" />
    <text x="917" y="124" fontSize="22" fill="#0F766E" fontWeight="700">SAÍDA · VETOR</text>
    <text x="896" y="198" fontSize="39" fill="#0F172A">[</text>
    <text x="1450" y="198" fontSize="39" fill="#0F172A">]</text>
    {['0,12','−0,34','0,87','0,21','−0,15','…'].map((v,i) => <g key={v}>
      <rect x={920+i*88} y="154" width="86" height="64" rx="8" fill={i===0?'#0F766E':'white'} stroke="#9CC6C2" strokeWidth="1.5" />
      <text x={963+i*88} y="194" textAnchor="middle" fontFamily="JetBrains Mono Variable" fontSize="24" fontWeight="650" fill={i===0?'white':'#0F172A'}>{v}</text>
    </g>)}
    <path d="M963 220 V248 H1020" fill="none" stroke="#0F766E" strokeWidth="2.5" />
    <text x="1036" y="255" fill="#0F766E" fontSize="22" fontWeight="650">Uma coordenada</text>
    <text x="917" y="316" fontSize="22" fill="#475569">Valores fictícios · vetor abreviado</text>
    <text x="1180" y="416" textAnchor="middle" fontSize="25" fill="#0F172A" fontWeight="650">A dimensão é o total de coordenadas.</text>
  </Figure>;
}

function MeaningSpace() {
  const clusters = [
    { title:'Timeout',x:81,y:54,w:536,h:158, color:'#2563EB', bg:'#EFF6FF', dots:[[197,101,'Timeout'],[220,158,'Tempo limite'],[302,124,'Request timeout']] },
    { title:'Retry',x:829,y:140,w:535,h:161, color:'#0F766E', bg:'#E7F1F1', dots:[[973,182,'Retry'],[1010,249,'Nova tentativa'],[1081,210,'Retentativa']] },
    { title:'Credenciais',x:337,y:273,w:522,h:156, color:'#475569', bg:'#F1F5F9', dots:[[440,315,'Senha'],[489,377,'Credenciais'],[568,325,'Autenticação']] },
  ] as const;
  return <Figure height={542} label="Mapa 2D fictício com três grupos. Timeout, Tempo limite e Request timeout estão próximos entre si. Retry, Nova tentativa e Retentativa formam outro grupo. Senha, Credenciais e Autenticação formam o terceiro.">
    <rect x="65" y="29" width="1349" height="422" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
    {Array.from({length:10},(_,i) => <line key={i} x1={96+i*144} x2={96+i*144} y1="30" y2="450" stroke="#E2E8F0" strokeWidth="1" />)}
    {[114,198,282,366].map(y => <line key={y} x1="65" x2="1413" y1={y} y2={y} stroke="#E2E8F0" strokeWidth="1" />)}
    {clusters.map(c => <g key={c.title}>
      <rect x={c.x} y={c.y} width={c.w} height={c.h} rx="28" fill={c.bg} stroke={c.color} strokeWidth="1.5" strokeDasharray="6 6" />
      {c.dots.map(([x,y,t]) => <g key={t}>
        <circle cx={x} cy={y} r="9" fill={c.color} />
        <text x={x+19} y={y+8} fontWeight="650" fontSize="23" fill="#0F172A">{t}</text>
      </g>)}
    </g>)}
    <path d="M199 110 L216 150" fill="none" stroke="#2563EB" strokeWidth="2.5" />
    <text x="740" y="489" textAnchor="middle" fill="#475569" fontSize="23">Dimensão 1</text>
    <text x="27" y="240" textAnchor="middle" transform="rotate(-90 27 240)" fill="#475569" fontSize="23">Dimensão 2</text>
    <text x="740" y="529" textAnchor="middle" fill="#0F172A" fontSize="22">Espaço 2D fictício · posições ilustram proximidade semântica</text>
  </Figure>;
}

function Overlap() {
  return <Figure height={467} label="Quatro chunks têm 500 tokens. O passo de 400 faz cada par adjacente compartilhar 100 tokens.">
    <text x="22" y="30" fill="#0F172A" fontWeight="700">Posição no documento</text>
    <g transform="translate(0,35)">
    <line x1="200" x2="1411" y1="85" y2="85" stroke="#CBD5E1" strokeWidth="3" />
    {[0,400,800,1200,1600].map((n,i) => <g key={n}>
      <line x1={200+i*280} x2={200+i*280} y1="78" y2="367" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5 5" />
      <text x={200+i*280} y="69" textAnchor="middle" fontSize="23" fill="#475569">{n}</text>
    </g>)}
    {[0,1,2,3].map(i => <g key={i}>
      <text x="22" y={142+i*67} fontSize="24" fontWeight="650" fill="#0F172A">Chunk {i+1}</text>
      <rect x={200+i*280} y={109+i*67} width="350" height="51" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
      {i>0 && <rect x={200+i*280} y={109+i*67} width="70" height="51" rx="7" fill="#0F766E" />}
      {i<3 && <rect x={480+i*280} y={109+i*67} width="70" height="51" rx="7" fill="#0F766E" />}
      <text x={375+i*280} y={142+i*67} textAnchor="middle" fill="#0F172A" fontSize="24">500</text>
    </g>)}
    <rect x="200" y="384" width="30" height="23" rx="4" fill="#0F766E" />
    <text x="244" y="405" fill="#0F172A" fontSize="23">100 tokens compartilhados · passo de 400 tokens</text>
    </g>
  </Figure>;
}

function Granularity({ size }: { size: 'document' | 'target' | 'small' | 'large' }) {
  const count = size==='document' || size==='target' ? 100 : size==='small' ? 24 : 6;
  const columns = count===100 ? 10 : count===24 ? 8 : 3;
  return <div className={`granularity ${size}`} style={{gridTemplateColumns:`repeat(${columns},1fr)`}} aria-hidden="true">
    {Array.from({length:count},(_,i)=><i key={i} className={i===(count===100?44:count===24?11:1)?'target':''} />)}
  </div>;
}

function Storage() {
  const countId = useId();
  const [chunks,setChunks] = useState(1_000_000);
  const [dim,setDim] = useState(1536);
  const fmt = (n:number) => n.toLocaleString('pt-BR',{maximumFractionDigits:3});
  return <div className="lesson-data">
    <div className="equation"><code>Armazenamento em bytes = N × d × 4</code></div>
    <Pair><Card label="Vetores em float32">
      <label htmlFor={countId}>Quantidade de chunks <input id={countId} className="study-select" type="number" min="0" step="1" value={chunks} onChange={e=>setChunks(Math.max(0, Math.trunc(e.currentTarget.valueAsNumber || 0)))} /></label>
      <label>Dimensionalidade <select className="study-select" value={dim} onChange={e=>setDim(Number(e.target.value))}>{[384,768,1024,1536,3072].map(d=><option key={d} value={d}>{fmt(d)}</option>)}</select></label>
      <button className="study-reset no-print" onClick={()=>{setChunks(1_000_000);setDim(1536);}}>Restaurar parâmetros</button>
    </Card><Card label="Estimativa" tone="teal">
      <p className="study-metric">{fmt(dim*4/1024)} KiB</p><p>por vetor</p><p className="study-metric">{fmt(chunks*dim*4/1e9)} GB</p><p>para a coleção</p>
    </Card></Pair><p className="study-micro">O cálculo conta somente os componentes dos vetores.</p>
  </div>;
}

function MetricsGraphic() {
  return <Figure height={280} label="Três pares de vetores ilustram cosseno aproximadamente 0,98, cosseno zero em 90 graus e cosseno menos um em vetores opostos.">
    {[[260,Math.acos(.98)*180/Math.PI, 'Alta · ≈ 0,98'], [744,90,'Nula · 0,00'], [1211,180,'Oposta · −1,00']].map(([x,a,label]) => {
      const cx=Number(x), cy=136, rad=Number(a)*Math.PI/180;
      return <g key={label}>
        <circle cx={cx} cy={cy} r="89" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
        <line x1={cx-108} y1={cy} x2={cx+108} y2={cy} stroke="#CBD5E1" strokeWidth="2" />
        <line x1={cx} y1={cy-105} x2={cx} y2={cy+105} stroke="#CBD5E1" strokeWidth="2" />
        <Arrow d={`M${cx} ${cy} h79`} color="#2563EB" />
        <Arrow d={`M${cx} ${cy} l${79*Math.cos(rad)} ${-79*Math.sin(rad)}`} color="#0F766E" />
        <circle cx={cx} cy={cy} r="4" fill="#0F172A" />
        <text x={cx} y="272" textAnchor="middle" fill="#0F172A" fontWeight="700">{label}</text>
      </g>;
    })}
  </Figure>;
}

const questions = [
  {prompt:'Por que dividimos documentos em chunks?', choices:['Para alterar os parâmetros do LLM.','Para permitir recuperação mais granular.','Para eliminar completamente alucinações.'], correct:1, why:'O recuperador pode selecionar só os trechos relevantes.'},
  {prompt:'Qual é a principal função do overlap?', choices:['Aumentar a dimensão do vetor.','Eliminar duplicatas.','Preservar contexto entre chunks consecutivos.'], correct:2, why:'Repetir a fronteira ajuda a preservar relações que o recorte separaria.'},
  {prompt:'Qual técnica divide por mudanças de significado?', choices:['Semantic Chunking','Fixed-size Chunking','Tokenização'], correct:0, why:'Uma queda de semelhança entre segmentos pode indicar mudança de assunto.'},
  {prompt:'Dois vetores não nulos apontam na mesma direção, com magnitudes diferentes. Qual o cosseno?', choices:['0','1','Depende da magnitude.'], correct:1, why:'Cosseno depende do ângulo, que é zero neste caso.'},
  {prompt:'A mesma dimensão basta para comparar embeddings de dois modelos independentes?', choices:['Sim.','Sim, após normalizar.','Os espaços precisam ser compatíveis.'], correct:2, why:'As coordenadas só são comparáveis quando pertencem a espaços compatíveis.'},
];

const chunks = [
  ['Timeout','O timeout padrão é de 5 segundos.'],
  ['Retry','Até 3 tentativas em falhas transitórias. Intervalo de 2 segundos.'],
  ['Circuit Breaker','Ativado após 5 falhas consecutivas.'],
] as const;

export const module3: Lesson[] = [
  slide('3.1','Da fonte ao índice de busca', <Tracks>
    <Track label="Preparar conteúdo" steps={['PDF · Markdown · HTML · JSON','Ingestão e parsing','Limpeza e normalização']} />
    <Track label="Criar unidades recuperáveis" steps={['Chunks + metadados','Embeddings, na busca vetorial','Índice consultável']} active={2} />
  </Tracks>, 'Percorra as responsabilidades de ingestão, parsing, normalização, chunking, metadados e embeddings. O tipo de índice depende da busca escolhida. O módulo acompanha uma trajetória com vetores.', [12,14,16]),
  slide('3.2.1','De onde vêm os documentos?', <><Rows entries={[
    ['Arquivos','PDF, DOCX e TXT'],['Repositórios','Código, README e ADR'],['Web','HTML e wiki'],['Banco','SQL e NoSQL'],
    ['APIs','JSON e serviços'],['Armazenamento','S3 e Drive'],
  ]} /><Track steps={['Fontes','Document Loader','Parser','Documento normalizado']} active={2} /></>,
    'O loader acessa ou carrega os dados. O parser extrai e estrutura. Mostre que a fonte pode ser tanto um arquivo quanto um serviço.', [22,24,25]),
  slide('3.2.2','O parser precisa manter as relações', <><Pair>
    <Card label="Tabela original do Payment Service"><Matrix columns={['Parâmetro','Valor']} rows={[['Timeout','5 segundos'],['Retry','3 tentativas'],['Intervalo','2 segundos']]} /></Card>
    <Card label="Extração inadequada" tone="warn"><Code lines={['Parâmetro   Valor','Timeout Retry Intervalo','5 segundos 3 tentativas 2 segundos']} /></Card>
  </Pair><Card label="Saída estruturada" tone="teal"><div className="study-inline-values"><span>Timeout · 5 segundos</span><span>Retry · 3 tentativas</span><span>Intervalo · 2 segundos</span></div></Card></>,
    'O problema é perder quem tem qual valor, mesmo que todas as palavras estejam presentes. Preserve as relações ao extrair tabelas e estrutura.', [29,31,32,33]),
  slide('3.2.2','O que cada formato pode perder', <Rows entries={[
    ['PDF','Colunas, tabelas, imagens e ordem de leitura'],['HTML','Conteúdo principal entre menus e elementos de navegação'],
    ['Markdown','Seções, títulos e blocos de código'],['DOCX','Hierarquia, estilos, tabelas e listas'],
    ['Código-fonte','Classes, funções e dependências'],['PDF digitalizado','Caracteres e estrutura extraídos via OCR'],
  ]} />, 'Use a tabela anterior para ilustrar perda de estrutura e peça outro exemplo por formato. Revise a qualidade antes de indexar.', [28,34]),
  slide('3.2.3','Limpar ruído sem perder informação', <><Pair>
    <Card label="Página 12 · documento ACME">
      <p className="study-micro">ACME CORPORATION · Confidencial</p><Quote>O Payment Service possui timeout de 5 segundos.</Quote>
      <p className="study-micro">www.acme.example · Página 12 de 150 · Direitos reservados</p>
    </Card><Card label="Conteúdo preparado" tone="teal">
      <p>O Payment Service possui timeout de 5 segundos.</p><p><code>page: 12</code> · <code>access_level: confidential</code></p>
    </Card>
  </Pair><Code lines={['timeout <= 5000ms     # preserva a restrição','timeout    5000ms     # perde a condição']} mark={[1]} /></>,
    'Limpe navegação, cabeçalhos, duplicatas, espaços e codificação quando apropriado. Conserve acesso e página em metadados e proteja operadores, caracteres de endpoints e a indentação do Python.', [37,38,40,42,43]),
  slide('3.2.4','O registro carrega origem e contexto', <Pair>
    <Card label="Registro fictício" tone="teal"><Code lines={['{','  "id": "payment-001",','  "content": "Timeout padrão de 5 s.",','  "metadata": {','    "source": "payment-service.md",','    "service": "payment-service",','    "version": "2.1",','    "section": "Timeout"','  }','}']} mark={[5,7,8]} /></Card>
    <Card label="Para que servem os campos?"><Rows entries={[
      ['source · page','Procedência'],['section · version','Seção e versão'],['department · access_level','Acesso'],
      ['language','Idioma'],['updated_at · document_id','Atualização e manutenção'],
    ]} /></Card>
  </Pair>, 'O código na tela mostra um recorte do JSON completo. O exemplo original também inclui departamento, idioma e nível de acesso. Os metadados apoiam restrição, atribuição e atualização.', [47,49]),
  slide('3.2.4','Filtre a versão antes de recuperar', <><Pair>
    <Card label="Payment Service v1.0"><p className="study-metric">30 segundos</p><p>Timeout · versão antiga</p></Card>
    <Card label="Payment Service v2.1" tone="teal"><p className="study-metric">5 segundos</p><p>Timeout · versão solicitada</p></Card>
  </Pair><Track steps={[<code>version = 2.1</code>,'Seleciona o registro v2.1','Timeout de 5 segundos']} active={2} /></>,
    'A comparação utiliza documentos conflitantes de um cenário fictício. Mostre como a versão condiciona qual informação entra no contexto.', [50,51,52]),
  slide('3.3.1','Um documento, três unidades de busca', <Figure height={435} label="Um documento sobre Payment Service se divide em três chunks de Timeout, Retry e Circuit Breaker.">
    <path d="M25 32 H473 L518 76 V402 H25 Z M473 32 V76 H518" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
    <text x="57" y="83" fill="#0F172A" fontWeight="700">payment-service.md</text>
    {chunks.map(([label],i) => {
      const y = 118+i*90;
      return <g key={label}>
        <rect x="57" y={y} width="418" height="62" rx="8" fill={i===1?'#E7F1F1':'#EFF6FF'} stroke={i===1?'#0F766E':'#93C5FD'} strokeWidth="2" />
        <text x="77" y={y+40} fill="#0F172A" fontSize="25">{label}</text>
        <Arrow d={`M475 ${y+31} H668`} />
        <Node x={684} y={y-7} w={742} h={76} title={`Chunk ${i+1} · ${label}`} tone={i===1?'teal':'neutral'} />
      </g>;
    })}
  </Figure>, 'Chunking cria fragmentos indexáveis e recuperáveis. As mesmas regiões do documento aparecem na mesma altura que seus destinos.', [56,58,59]),
  slide('3.3.2','Recupere o trecho que responde', <><Quote>Qual é o timeout padrão do Payment Service?</Quote>
    <Pair><Card label="Documento inteiro · 100 páginas"><Granularity size="document" /></Card>
    <Card label="Trecho selecionado" tone="teal"><Granularity size="target" /><p>O timeout padrão é de 5 segundos.</p></Card></Pair></>,
    'As ilustrações representam a mesma coleção. Só um trecho contém a evidência. A recuperação mais granular pode reduzir ruído e volume de contexto.', [63,65,67]),
  slide('3.3.3','A fronteira pode apagar uma exceção', <><Quote>Até 3 tentativas em falhas transitórias. Para estornos, sem repetição automática.</Quote><Pair>
    <Card label="Chunk 1 · regra" tone="teal"><p>O Payment Service realiza até 3 tentativas em caso de falhas transitórias.</p></Card>
    <Card label="Chunk 2 · exceção"><p>Esse comportamento não se aplica a estornos. Essas operações não devem ser repetidas automaticamente.</p></Card>
  </Pair></>, 'Imagine que apenas o primeiro fragmento seja recuperado. Peça à turma que responda se vale repetir um estorno e aponte a evidência que faltaria.', [71,73,74]),
  slide('3.3.4','Fixed-size · fronteiras pelo tamanho', <><Track label="Documento original · 2.000 tokens" steps={['Chunk 1 · 500','Chunk 2 · 500','Chunk 3 · 500','Chunk 4 · 500']} />
    <p className="study-micro">Exemplo separado por palavras · chunk_size = 10, overlap = 0</p>
    <Rows entries={[[ 'Chunk 1','O Payment Service possui timeout de 5 segundos. Em caso' ],['Chunk 2','de falha transitória, permite até 3 tentativas. O intervalo entre'],['Chunk 3','tentativas é de 2 segundos.']]} />
  </>, 'Configuração de exemplo: chunk_size=500 e chunk_overlap=0. No exemplo verbal, as fronteiras cortam frases. A divisão tem implementação simples, custo baixo e tamanho previsível, mas pode quebrar relações e ignorar a estrutura.', [80,82,87,89,91]),
  slide('3.3.4','Divisão fixa em Python', <Code lines={[
    'def fixed_size_chunking(text, chunk_size):','    words = text.split()','    return [','        " ".join(words[i:i + chunk_size])',
    '        for i in range(0, len(words), chunk_size)','    ]'
  ]} mark={[2,4,5]} />, 'Este código conta palavras com split. Para medir tokens, use um tokenizador adequado ao modelo, e para medir caracteres, uma regra explícita de contagem.', [85,86]),
  slide('3.3.5','Overlap · o que passa de um trecho a outro', <Overlap />, 'Ler as faixas na mesma escala. Chunks de 500 tokens com sobreposição de 100 começam em 0, 400, 800 e 1.200. O passo de 400 significa que 100 reaparecem no trecho seguinte.', [95,97]),
  slide('3.3.5','Como a exceção atravessa o recorte', <Pair>
    <Card label="Chunk 1"><p>O Payment Service realiza até 3 tentativas em caso de falhas transitórias.</p><Quote>Operações de estorno são uma exceção.</Quote></Card>
    <Card label="Chunk 2" tone="teal"><Quote>Operações de estorno são uma exceção.</Quote><p>Essas operações não devem ser repetidas automaticamente.</p></Card>
  </Pair>, 'O texto repetido faz a ponte entre o contexto da regra e a consequência da exceção. Mais repetição pode aumentar o armazenamento e inflar o que se recupera.', [98,99,100]),
  slide('3.3.5','Passo = tamanho − overlap', <Code lines={[
    'def chunk_with_overlap(text, chunk_size, overlap):','    if not 0 <= overlap < chunk_size:','        raise ValueError("Overlap inválido")',
    '    words = text.split()','    step = chunk_size - overlap','    chunks = []','    for i in range(0, len(words), step):',
    '        chunk = words[i:i + chunk_size]','        chunks.append(" ".join(chunk))','        if i + chunk_size >= len(words):','            break','    return chunks'
  ]} mark={[2,5,8]} />, 'Valide que o passo é positivo. A condição de parada evita um último recorte que só repete conteúdo. Esta implementação usa palavras.', [102,103]),
  slide('3.3.5','Altere o tamanho e a sobreposição', undefined,
    'Comece com 12 palavras e overlap 3. Compare 34 na origem, quatro chunks e 43 palavras somadas. Zere a sobreposição e depois volte ao estado inicial.', [105,106,107], 'O documento de origem permanece o mesmo.', 'chunk'),
  slide('3.3.6','Recursive · comece pela estrutura', <Tracks>
    <Track label="Da unidade maior à menor" steps={['Seção','Parágrafo','Frase','Palavra','Caractere']} />
    <Figure height={279} label="Depois de dividir, a decisão cabe tem duas saídas. Sim preserva e agrupa. Não usa o próximo separador e volta a dividir.">
      <Node x={24} y={97} w={270} h={90} title="Dividir" />
      <Arrow d="M294 142 H403" />
      <Node x={417} y={97} w={320} h={90} title="Cabe no limite?" tone="dark" />
      <Arrow d="M737 142 H833 V57 H918" /><text x="851" y="44" fill="#475569" fontSize="22">Sim</text>
      <Node x={930} y={12} w={529} h={90} title="Preservar e agrupar" tone="teal" />
      <Arrow d="M737 142 H833 V215 H918" /><text x="851" y="201" fill="#475569" fontSize="22">Não</text>
      <Node x={930} y={170} w={529} h={90} title="Usar o separador seguinte" />
      <Arrow d="M930 247 H166 V198" auxiliary />
    </Figure>
  </Tracks>, 'Após a divisão, agrupe os trechos compatíveis no limite. A heurística escolhe separadores mais finos apenas quando necessário. Um parser de Markdown pode preservar relações estruturais que o splitter genérico não conhece.', [113,121,125]),
  slide('3.3.6','O cabeçalho ajuda a recuperar', <Pair>
    <Card label="Markdown original"><Code lines={['# Payment Service','## Timeout','O timeout padrão é de 5 segundos.','## Retry','Até 3 tentativas. Intervalo de 2 s.','## Circuit Breaker','Ativado após 5 falhas consecutivas.']} /></Card>
    <Card label="Recortes desejáveis" tone="teal"><Rows entries={chunks} /></Card>
  </Pair>, 'Mostre como os recortes preservam assunto e seção. O processamento também pode guardar breadcrumbs do tipo Payment Service › Retry como metadado.', [117,119]),
  slide('3.3.6','Separadores em ordem no LangChain', <Code lines={[
    'from langchain_text_splitters import RecursiveCharacterTextSplitter','','splitter = RecursiveCharacterTextSplitter(',
    '    chunk_size=500, chunk_overlap=50,','    separators=["\\n\\n", "\\n", ". ", " ", ""]',')','chunks = splitter.split_text(document)'
  ]} mark={[4,5]} />, 'A lista vai de linhas em branco até a separação por caracteres. O exemplo usa a contagem padrão do splitter por caracteres; a referência em tokens é uma configuração conceitual distinta.', [122,123,124,125]),
  slide('3.3.7','Semantic · corte quando o assunto muda', <><Rows entries={[
    ['Timeout','O timeout padrão é de 5 s. → Excede o limite e é interrompida · 0,93'],
    ['Fronteira','Interrupção → Até 3 tentativas · 0,38'],
    ['Retry','Até 3 tentativas → Intervalo de 2 s · 0,91'],
    ['Fronteira','Intervalo → Circuit breaker após 5 falhas · 0,42'],
    ['Circuit breaker','Após 5 falhas → O circuito fica aberto e bloqueia requisições · 0,89'],
  ]} /><Track steps={['Segmentar','Gerar embeddings','Comparar vizinhos','Cortar e agrupar']} active={2} /></>,
    'Leia os pares na ordem em que aparecem no documento. As notas são didáticas. As quedas em 0,38 e 0,42 sinalizam mudanças de assunto. Custos e qualidade dependem do modelo e do critério; o tamanho dos chunks pode variar.', [132,135,136,137]),
  slide('3.3.8','Quanto contexto o trecho precisa levar?', <Pair>
    <Card label="Chunks pequenos"><Granularity size="small" /><p>Estornos não possuem retry automático.</p><p className="study-micro">Identifica a regra.</p></Card>
    <Card label="Chunk com contexto suficiente" tone="teal"><Granularity size="large" /><p>O provedor externo não garante idempotência. Uma nova tentativa pode duplicar o estorno.</p><p className="study-micro">Preserva a justificativa da regra.</p></Card>
  </Pair>, 'Pergunte por que o Payment Service não repete estornos. Compare granularidade, contexto, fragmentação, número de registros, ruído por trecho, especificidade dos embeddings e tokens para o mesmo Top-K.', [142,143,145]),
  slide('3.3.9','Como escolher a estratégia de divisão', <><Matrix columns={['Estratégia','Critério','O que avaliar']} rows={[
    ['Fixed-size','Limite fixo','Tamanho previsível · risco de quebrar frases'],
    ['Recursive','Hierarquia de separadores','Preservação de estrutura · depender dos delimitadores'],
    ['Semantic','Mudança de significado','Custo de embeddings · limites de tamanho mais variáveis'],
  ]} /><Track label="Ponto de partida sugerido na fonte" steps={['Recursive','300–500 tokens','Overlap de 10–15%','Metadados + perguntas de teste']} active={3} /></>,
    'Ajuste ao domínio. Tabelas, documentos jurídicos, código, manuais e conversas podem demandar recortes muito diferentes. Compare complexidade e custo ao avaliar.', [148,151,152,153]),
  slide('3.4.1','E quando as palavras são diferentes?', <><Quote>Como recuperar uma senha esquecida?</Quote><Rows entries={[
    ['Responde à pergunta','Procedimento para redefinir credenciais de acesso.'],['Mesmo assunto','Requisitos mínimos para criação de senhas fortes.'],
    ['Fora do assunto','Configuração do timeout do Payment Service.'],
  ]} active={0} /></>, 'A primeira passagem é relevante mesmo com palavras diferentes. Use isso para motivar uma representação numérica que permita comparar textos com base no que significam.', [159,161,163,165]),
  slide('3.4.2','Veja um embedding ser formado', <VectorOutput />,
    'Diga que o vetor mostrado é didático e foi abreviado. O modelo calcula uma lista de números reais para a frase. Chame atenção para uma coordenada. Escreva conceitualmente fθ: texto → ℝᵈ, com dimensão d definida pelo modelo/configuração.', [168,171,173,175,177]),
  slide('3.4.3','IDs de tokens e coordenadas de vetor', <><Quote>Serviço de pagamentos</Quote><Pair>
    <Card label="Tokenização"><p>Serv · iço · de · pagamentos</p><Code lines={['[1253, 394, 278, 8362]']} /><p>Sequência de IDs, com tamanho ligado à entrada.</p></Card>
    <Card label="Embedding de texto" tone="teal"><p>Modelo de embeddings</p><Code lines={['[0.15, -0.24, 0.93, 0.08, …]']} /><p>Vetor de números reais com dimensão definida.</p></Card>
  </Pair></>, 'Os recortes, IDs e coordenadas são ilustrativos. A tokenização prepara uma sequência de IDs. O embedding pode servir para comparações semânticas.', [181,182]),
  slide('3.4.4','Aprender quais textos aproximar', <><Quote>Âncora · Como recuperar minha senha?</Quote>
    <Pair><Card label="Positivo · aproximar" tone="teal"><p>Procedimento para redefinir credenciais esquecidas.</p></Card>
    <Card label="Negativo · afastar" tone="blue"><p>Como configurar o timeout de uma API?</p></Card></Pair>
    <Figure height={185} label="Esquema de treinamento com a âncora no centro, o positivo perto e o negativo mais distante">
      <line x1="144" x2="1350" y1="103" y2="103" stroke="#CBD5E1" strokeWidth="2" />
      <circle cx="551" cy="103" r="12" fill="#0F766E" /><circle cx="747" cy="103" r="14" fill="#0F172A" /><circle cx="1291" cy="103" r="12" fill="#2563EB" />
      <Arrow d="M568 103 H722" color="#0F766E" /><Arrow d="M764 103 H1271" auxiliary color="#2563EB" />
      <text x="551" y="62" textAnchor="middle" fill="#0F766E" fontSize="23">Positivo · aproximar</text>
      <text x="747" y="151" textAnchor="middle" fill="#0F172A" fontSize="23">Âncora</text>
      <text x="1291" y="62" textAnchor="middle" fill="#1D4ED8" fontSize="23">Negativo · afastar</text>
    </Figure>
  </>, 'No exemplo de aprendizagem contrastiva, o objetivo aproxima pares positivos e afasta os negativos. A ilustração representa o objetivo e não a localização final de uma execução.', [187,188,189,190]),
  slide('3.4.5','Espaço vetorial e proximidade semântica', <MeaningSpace />,
    'Percorra os três grupos de expressões: timeout, retry e credenciais. Compare Timeout com Tempo limite e com Senha. Estas duas dimensões são uma ilustração. Embeddings reais têm mais coordenadas, e uma visualização pode usar projeções como PCA ou UMAP.', [194,196,197]),
  slide('3.4.5','Cinco pares para comparar', <Matrix columns={['Texto A','Texto B','Relação esperada']} rows={[
    ['Configuração de timeout','Limite de duração da requisição','Alta'],
    ['Retry automático','Nova tentativa após uma falha','Alta'],
    ['Recuperação de senha','Redefinição de credenciais','Alta'],
    ['Timeout da API','Configuração de retry','Moderada'],
    ['Retry de pagamento','Política de férias','Baixa'],
  ]} />, 'Peça estimativas antes de ler a última coluna. Isto ilustra relações intuitivas, e a posição depende do modelo. A mesma palavra pode aparecer em contextos distintos.', [198,199,200]),
  slide('3.4.6','Quantas coordenadas há no vetor?', <><Matrix columns={['Dimensão','Representação abreviada']} rows={[
    ['3', <code>[v<sub>1</sub>, v<sub>2</sub>, v<sub>3</sub>]</code>], ['384', <code>[v<sub>1</sub>, v<sub>2</sub>, v<sub>3</sub>, …, v<sub>384</sub>]</code>],
    ['768', <code>[v<sub>1</sub>, v<sub>2</sub>, v<sub>3</sub>, …, v<sub>768</sub>]</code>], ['1.536', <code>[v<sub>1</sub>, v<sub>2</sub>, v<sub>3</sub>, …, v<sub>1536</sub>]</code>],
  ]} /><p className="study-micro">O significado costuma estar distribuído entre dimensões e suas relações.</p></>,
    'Mostre por que dimensão não deve ser interpretada como um rótulo legível, por exemplo “pagamento”, “segurança” ou “autenticação”. Mais dimensões não garantem melhor qualidade.', [203,204,205,206,207,213]),
  slide('3.4.6','Quanto espaço os vetores ocupam?', <Storage />,
    'Varie a dimensão e o número de chunks. Um milhão de vetores com 1.536 componentes de 4 bytes ocupa 6,144 GB decimais. Por vetor são 6 KiB. O cálculo não inclui textos, metadados, estrutura de índice, replicação e compressão.', [209,210,212]),
  slide('3.4.7','O modelo de embeddings devolve números', <><Quote>Qual é o timeout?</Quote><Pair>
    <Card label="Modelo de embeddings · recuperação" tone="teal"><Code lines={['[0.21, -0.34, 0.87, …]']} /><p>Representação usada na comparação com outros vetores.</p></Card>
    <Card label="LLM generativo · geração"><p>O timeout é de 5 segundos.</p><p className="study-micro">Resposta textual ao usuário.</p></Card>
  </Pair></>, 'Ambos podem rodar durante a consulta, com propósitos diferentes. O modelo de embeddings é usado quando se faz busca semântica; o generativo produz a resposta em tokens.', [217,218]),
  slide('3.4.8','Como os embeddings entram no RAG', <Figure height={458} label="Na indexação, os chunks viram vetores armazenados. Na consulta, a pergunta vira um vetor comparado com aqueles vetores.">
    <text x="24" y="38" fill="#0F766E" fontWeight="700">Indexação</text>
    <text x="24" y="279" fill="#0F766E" fontWeight="700">Consulta</text>
    <Node x={24} y={64} w={275} h={96} title="Chunks 1, 2 e 3" /><Arrow d="M299 112 H357" />
    <Node x={371} y={64} w={320} h={96} title="Modelo" subtitle="de embeddings" /><Arrow d="M691 112 H751" />
    <Node x={765} y={64} w={286} h={96} title="Vetores 1, 2 e 3" /><Arrow d="M1051 112 H1103" />
    <Node x={1117} y={64} w={337} h={96} title="Índice vetorial" tone="teal" />
    <Arrow d="M1286 160 V298" auxiliary /><text x="1262" y="232" textAnchor="end" fill="#0F766E" fontSize="22">Vetores indexados</text>
    <Node x={24} y={313} w={275} h={96} title="Pergunta" /><Arrow d="M299 361 H357" />
    <Node x={371} y={313} w={320} h={96} title="Modelo compatível" /><Arrow d="M691 361 H751" />
    <Node x={765} y={313} w={286} h={96} title="Vetor da pergunta" /><Arrow d="M1051 361 H1103" />
    <Node x={1117} y={313} w={337} h={96} title="Comparar vetores" tone="dark" />
  </Figure>, 'O modelo da consulta e o da indexação precisam produzir vetores em espaços compatíveis. Igualdade de dimensões por si só não garante que a comparação faça sentido.', [221,224,225]),
  slide('3.4.9','O que avaliar no modelo de embeddings', <Pair>
    <Card label="Critérios de escolha"><Rows entries={[
      ['Idioma e domínio','Português, código e documentação'],['Qualidade','Recuperação em perguntas representativas'],['Operação','Limite, dimensão, custo e latência'],['Privacidade','Execução local ou envio à API'],
    ]} /></Card>
    <Card label="Exemplos citados na aula" tone="teal"><Rows entries={[
      ['API','text-embedding-3-small · large'],['Local ou hospedado','multilingual-e5-small · base'],['Local ou hospedado','BAAI/bge-m3'],
    ]} /></Card>
  </Pair>, 'São exemplos da fonte. Escolha pela qualidade no corpus e nas consultas da aplicação, respeitando o limite de entrada e os requisitos operacionais.', [228,230,231]),
  slide('3.5.1','Cosseno mede a direção', <><MetricsGraphic /><Rows entries={[
    ['Ângulos de referência','0° → 1 · 45° → 0,707 · 90° → 0 · 180° → −1'],
    ['A = (1, 0), B = (0,8; 0,6)','Produto escalar 0,8 · duas normas iguais a 1 · cosseno 0,8'],
  ]} /></>, 'O cosseno é (A·B)/(‖A‖‖B‖), definido para vetores não nulos. Mostre que os dois vetores do cálculo têm norma 1. O desenho usa o mesmo comprimento para leitura clara do ângulo. Cosseno 0,90 significa similaridade segundo a métrica, não 90% de probabilidade de relevância.', [239,240,242,243,248,249,251,253]),
  slide('3.5.2','Distância euclidiana mede a separação', <Figure height={449} label="O segmento entre A e B tem componentes Δx e Δy. A distância é a raiz da soma dos quadrados das diferenças.">
    <rect x="24" y="18" width="839" height="397" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
    {[113,211,309,407,505,603,701,799].map(x=><line key={x} x1={x} x2={x} y1="29" y2="404" stroke="#E2E8F0" />)}
    {[82,154,226,298,370].map(y=><line key={y} y1={y} y2={y} x1="39" x2="847" stroke="#E2E8F0" />)}
    <path d="M177 329 H698 V112" fill="none" stroke="#94A3B8" strokeWidth="3" strokeDasharray="7 7" />
    <path d="M177 329 L698 112" fill="none" stroke="#0F766E" strokeWidth="6" />
    <circle cx="177" cy="329" r="10" fill="#2563EB" /><circle cx="698" cy="112" r="10" fill="#0F766E" />
    <text x="144" y="322" fill="#0F172A" fontWeight="700">A</text><text x="716" y="105" fill="#0F172A" fontWeight="700">B</text>
    <text x="440" y="367" textAnchor="middle" fill="#475569">Δx</text><text x="720" y="235" fill="#475569">Δy</text>
    <text x="950" y="148" fill="#0F172A" fontWeight="700">Distância entre A e B</text>
    <text x="950" y="219" fill="#0F766E" fontWeight="700" fontSize="34">d = √[(Δx)² + (Δy)²]</text>
    <text x="950" y="286" fill="#475569" fontSize="23">Em n dimensões, some todos os eixos.</text>
  </Figure>, 'Em mais dimensões, some cada diferença de coordenada ao quadrado e tire a raiz. Quanto menor d, mais próximos estão os pontos segundo essa métrica. A magnitude pode mudar o resultado.', [257,259,260]),
  slide('3.5.3','Produto escalar soma pares de componentes', <><Matrix columns={['Componente','1','2','3']} rows={[
    ['A',1,2,3],['B',4,5,6],['Aᵢ × Bᵢ',4,10,18],
  ]} /><div className="equation"><code>A · B = 4 + 10 + 18 = 32</code></div></>,
    'O produto escalar cresce com alinhamento e magnitude. Com vetores unitários, o denominador da fórmula de cosseno é 1 e o produto escalar coincide com o cosseno.', [264,266,267,268,269,270]),
  slide('3.5.4','Laboratório de similaridade', undefined,
    'Comece em 35° e magnitudes 1. Trave o ângulo ao variar as magnitudes. Leia cosseno, distância e produto escalar. Depois normalize ambos e compare.', [274,275], 'Mude o ângulo e as magnitudes dos dois vetores.', 'vector'),
  slide('3.5.5','Qual resultado indica proximidade?', <><Matrix columns={['Métrica','Mede','Considera magnitude?','Melhor valor']} rows={[
    ['Cosseno','Alinhamento · −1 a 1','Não','Maior'],['Euclidiana','Distância · 0 a ∞','Sim','Menor'],['Produto escalar','Alinhamento e magnitude · sem limite fixo','Sim','Maior'],
  ]} /><div className="equation study-inline-values"><span>Vetores unitários</span><code>A · B = cos(A, B)</code><code>d² = 2 − 2 cos(A, B)</code></div></>,
    'Com vetores unitários as métricas produzem rankings equivalentes nas direções indicadas, salvo empates e precisão numérica. Use a métrica compatível com o treinamento do modelo.', [277,278]),
  slide('3.5.6','Gere vetores para os documentos e a consulta', <Code lines={[
    'pip install sentence-transformers numpy',
    '',
    'from sentence_transformers import SentenceTransformer',
    'model = SentenceTransformer("intfloat/multilingual-e5-small")',
    'V = model.encode(["passage: " + d for d in documents],',
    '                 normalize_embeddings=True)',
    'q = model.encode("query: " + question, normalize_embeddings=True)',
    'scores = V @ q',
  ]} mark={[5,7,8]} />, 'Use o comando de terminal separadamente. O trecho Python é um recorte do código executável da leitura original, onde a coleção, a pergunta e a ordenação estão definidas. Os prefixos da demonstração são passage: e query: e os vetores são normalizados.', [283,285,286]),
  slide('3.5.6','Do vetor ao ranking de trechos', <><Quote>Quantas vezes um pagamento pode ser repetido?</Quote><Rows entries={[
    ['0,91','São permitidas até 3 tentativas em caso de falha.'],
    ['0,86','O intervalo entre tentativas é de 2 segundos.'],
    ['0,81','O circuit breaker é ativado após 5 falhas.'],
    ['0,79','O Payment Service possui timeout de 5 segundos.'],
    ['0,72','A recuperação de senha exige validação por e-mail.'],
  ]} active={0} /><p className="study-micro">Scores hipotéticos da aula · ordenação decrescente com <code>np.argsort(scores)[::-1]</code>.</p></>,
    'A pergunta usa “repetido”; o trecho usa “tentativas”. O código demonstra como ordenar, e a tabela exemplifica a saída. Os scores ilustrativos não vieram de uma execução preservada.', [285,288,289]),
  slide('3.6','O que fica no índice vetorial?', <><Pair>
    <Card label="Registro · payment-002" tone="teal"><Rows entries={[
      ['Conteúdo','São permitidas até 3 tentativas.'],['Embedding',<code>[0.12, -0.34, 0.87, 0.21, …]</code>],
      ['Metadados','payment-service.md · Retry · v2.1'],
    ]} /></Card>
    <Card label="O recuperador usa duas partes"><p>Compara o vetor da consulta com os vetores indexados.</p><p>Devolve o texto e os metadados ou a referência para acessá-los.</p></Card>
  </Pair><Track steps={['Vetor da consulta','Índice vetorial','Chunks relevantes','Conteúdo + metadados']} active={3} /></>,
    'O vetor ajuda a localizar o trecho, e o texto recuperado fornece evidência para a geração. Mostre o JSON completo no roteiro. Algoritmos internos do índice não fazem parte do aprofundamento deste módulo.', [293,295,297,298]),
  slide('3.1 · 3.6','Recapitulando a preparação da base', <Tracks>
    <Track label="Do arquivo aos trechos" steps={['payment-service.md','Parsing e normalização','5 s · 3 tentativas · 5 falhas']} />
    <Track label="Dos trechos ao recuperador" steps={['Timeout · Retry · Circuit breaker','Metadados + embeddings','Índice de busca']} active={2} />
  </Tracks>, 'Refaça o caminho. Ao preparar os registros, etiquetas de origem e versão continuam ligadas ao conteúdo. A seguir, pergunte como escolher os melhores resultados por palavras, significado ou ambos.', [301,302,309,312,315]),
  slide('3.6','Teste de preparação e indexação', <Quiz questions={questions} />,
    'Peça que cada aluno antecipe uma alternativa antes de revelar a justificativa. Retome o gráfico dos vetores se a turma confundir magnitude com direção.', [305,306]),
];
