import { useId, useState } from 'react';
import { Arrow, Bars, Card, Code, Figure, Matrix, Node, Pair, Quote, Rows, Track, Tracks } from '../Lesson';
import { Quiz } from '../Quiz';
import { corpus } from './payment';
import type { Lesson } from './types';

function slide(section: string, title: string, scene: Lesson['scene'], notes: string, refs: number[], lead = '', kind = 'lesson'): Lesson {
  return { module: 4, section, title, scene, notes, refs, lead, kind };
}

function Hybrid() {
  return <Figure height={486} label="O mesmo pedido vai à busca lexical e semântica. Cada trilha produz um ranking e a fusão devolve uma só lista ordenada.">
    <rect x="353" y="26" width="652" height="188" rx="16" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="2" />
    <rect x="353" y="271" width="652" height="188" rx="16" fill="#E7F1F1" stroke="#5CA39B" strokeWidth="2" />
    <text x="381" y="64" fill="#1D4ED8" fontSize="23" fontWeight="700">BUSCA LEXICAL</text>
    <text x="381" y="309" fill="#0F766E" fontSize="23" fontWeight="700">BUSCA SEMÂNTICA</text>
    <Node x={12} y={181} w={264} h={123} title="Pergunta" subtitle="Uma consulta" tone="dark" />
    <Arrow d="M276 242 H313 V137 H353" />
    <Arrow d="M313 242 V382 H353" />
    <Node x={379} y={91} w={278} h={93} title="Índice invertido" subtitle="Termos · BM25" tone="blue" />
    <Node x={379} y={336} w={278} h={93} title="Índice vetorial" subtitle="Vetor + similaridade" tone="teal" />
    <Arrow d="M657 137 H699" />
    <Arrow d="M657 382 H699" />
    <Node x={710} y={91} w={270} h={93} title="Ranking lexical" />
    <Node x={710} y={336} w={270} h={93} title="Ranking denso" />
    <path d="M980 137 H1050 V382 H980" fill="none" stroke="#475569" strokeWidth="3" />
    <Arrow d="M1050 242 H1113" />
    <Node x={1127} y={181} w={349} h={123} title="Fusão dos rankings" subtitle="Uma lista ordenada" tone="dark" />
  </Figure>;
}

function DenseMap() {
  const dots = [
    [485,131,'D1 · Tentativas'], [315,255,'D2 · Intervalo'], [492,244,'D7 · Retry antigo'],
    [637,187,'D3 · Estorno'], [277,328,'D4 · Timeout'], [620,388,'D5 · PAY-042'],
  ] as const;
  return <Figure height={499} label="Plano vetorial ilustrativo com o ponto da consulta próximo a D1, D7 e D2. O ranking didático inclui seis documentos.">
    <rect x="18" y="24" width="846" height="405" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
    {[86,174,262,350].map(y=><line key={y} x1="19" x2="863" y1={y} y2={y} stroke="#E2E8F0" />)}
    {[106,215,324,433,542,651,760].map(x=><line key={x} x1={x} x2={x} y1="25" y2="428" stroke="#E2E8F0" />)}
    <ellipse cx="473" cy="192" rx="195" ry="132" fill="#E7F1F1" />
    {dots.map(([x,y,label])=><g key={label}><circle cx={x} cy={y} r="9" fill={x===492?'#B45309':'#475569'} /><text x={x+17} y={y+8} fill="#0F172A" fontSize="22" fontWeight="650">{label}</text></g>)}
    <circle cx="444" cy="182" r="12" fill="#0F766E" stroke="white" strokeWidth="3" />
    <text x="444" y="216" textAnchor="middle" fill="#0F766E" fontSize="22" fontWeight="700">Consulta</text>
    <text x="444" y="470" textAnchor="middle" fill="#475569" fontSize="23">Espaço vetorial ilustrativo</text>
    <rect x="909" y="24" width="563" height="405" rx="18" fill="white" stroke="#CBD5E1" strokeWidth="2" />
    <text x="935" y="71" fill="#0F172A" fontWeight="700">Ranking por cosseno</text>
    {[
      ['D1','Tentativas','0,93'], ['D7','Retry antigo · v1.0','0,90'], ['D2','Intervalo','0,87'],
      ['D3','Estorno','0,79'], ['D4','Timeout','0,65'], ['D5','PAY-042','0,42'],
    ].map(([id,name,value],i)=>{
      const y=94+i*52;
      return <g key={id}>
        {i<2 && <rect x="930" y={y} width="519" height="43" rx="8" fill={i===0?'#E7F1F1':'#FFF7ED'} />}
        <text x="949" y={y+29} fill="#0F172A" fontSize="22" fontWeight="700">{id}</text>
        <text x="1030" y={y+29} fill="#0F172A" fontSize="22">{name}</text>
        <text x="1431" y={y+29} textAnchor="end" fill="#0F172A" fontSize="23" fontFamily="JetBrains Mono Variable">{value}</text>
      </g>;
    })}
    <text x="1188" y="470" textAnchor="middle" fill="#475569" fontSize="23">Scores hipotéticos do exemplo</text>
  </Figure>;
}

function BM25Contribution() {
  const id = useId();
  const [tf,setTf] = useState(3), [df,setDf] = useState(80), [length,setLength] = useState(100);
  const [k,setK] = useState(1.2), [b,setB] = useState(0.75);
  const tfFactor = (v:number):number => v===0 ? 0 : v*(k+1)/(v+k*(1-b+b*length/100));
  const idf = Math.log1p((1000-df+0.5)/(df+0.5));
  const value = tfFactor(tf);
  const controls = [
    ['Frequência no documento (TF)',tf,setTf,0,30,1],
    ['Documentos com o termo (DF)',df,setDf,1,1000,1],
    ['Comprimento do documento',length,setLength,50,1000,10],
    ['Saturação (k₁)',k,setK,0.1,3,0.1],
    ['Normalização (b)',b,setB,0,1,0.05],
  ] as const;
  const y = (t:number) => 233-tfFactor(t)*44;
  const x = (t:number) => 62+t*21;
  const points = Array.from({length:61},(_,i)=>[x(i/2),y(i/2)].join(',')).join(' ');
  const fmt = (n:number) => n.toLocaleString('pt-BR',{minimumFractionDigits:3,maximumFractionDigits:3});
  function reset() { setTf(3);setDf(80);setLength(100);setK(1.2);setB(.75); }
  return <div className="bm25-study">
    <section className="bm25-controls">{controls.map(([label,v,set,min,max,step], i)=><label key={label} htmlFor={id + i}><span>{label}<output>{v.toLocaleString('pt-BR')}</output></span>
      <input id={id + i} type="range" min={min} max={max} step={step} value={v} onChange={e=>set(e.currentTarget.valueAsNumber)} />
    </label>)}<button className="study-reset no-print" onClick={reset}>Restaurar parâmetros</button></section>
    <section className="bm25-data" aria-live="polite">
      <div className="bm25-stats"><div>IDF<output>{fmt(idf)}</output></div><div>TF ajustado<output>{fmt(value)}</output></div><div>BM25<output>{fmt(idf*value)}</output></div></div>
      <svg viewBox="0 0 724 311" role="img" aria-label="Curva do TF ajustado em função da frequência">
        <path d="M62 37 V233 H702" fill="none" stroke="#94A3B8" strokeWidth="2" />
        {[0,1,2,3,4].map(n=><g key={n}><line x1="62" x2="696" y1={233-n*44} y2={233-n*44} stroke="#E2E8F0" /><text x="48" y={239-n*44} textAnchor="end" fontSize="20" fill="#475569">{n}</text></g>)}
        {[0,10,20,30].map(n=><text key={n} x={x(n)} y="262" textAnchor="middle" fill="#475569" fontSize="20">{n}</text>)}
        <polyline points={points} stroke="#0F766E" strokeWidth="4" fill="none" />
        <circle cx={x(tf)} cy={y(tf)} fill="#2563EB" stroke="white" strokeWidth="2" r="8" />
        <text x="376" y="302" textAnchor="middle" fontSize="22" fill="#475569">Frequência do termo (TF)</text>
      </svg>
      <p className="study-micro">A curva mostra TF ajustado, antes da multiplicação por IDF.</p>
    </section>
  </div>;
}

const reviews = [
  {prompt:'Qual fator atribui maior importância a termos raros?',choices:['Term Frequency','Inverse Document Frequency','Document Length'],correct:1,why:'O IDF aumenta quando o termo aparece em poucos documentos.'},
  {prompt:'Qual opção ajuda especialmente com códigos de erro exatos?',choices:['Busca lexical','Fine-tuning','Semantic Chunking'],correct:0,why:'A busca lexical identifica o termo exato com tokenização adequada.'},
  {prompt:'Por que não somar diretamente BM25 e cosseno?',choices:['Ambos sempre são negativos.','Têm escalas e significados diferentes.','Embeddings não podem ser comparados.'],correct:1,why:'O valor bruto de uma escala pode dominar a outra.'},
  {prompt:'Qual informação o RRF usa?',choices:['Quantidade de tokens','Dimensionalidade','Posição nos rankings'],correct:2,why:'Cada posição gera uma contribuição 1/(c + rank).'},
  {prompt:'Top-K = 5 garante cinco documentos relevantes?',choices:['Sim, em qualquer mecanismo.','A relevância pode ser insuficiente.','Sim, com embeddings.'],correct:1,why:'K controla a quantidade máxima; depende da qualidade dos candidatos.'},
  {prompt:'Como excluir versões obsoletas?',choices:['Aumentar a dimensão','Aumentar o overlap','Filtrar versão e status'],correct:2,why:'Metadados definem quais documentos podem participar.'},
];

export const module4: Lesson[] = [
  slide('4.1.1','O recuperador decide quais trechos passam', <Tracks>
    <Track label="Da consulta à geração" steps={['Pergunta','Retriever','Chunks selecionados','Augmentação e geração']} active={1} />
    <Track label="O que o retriever consulta" steps={['Índice','Chunks e metadados','Candidatos ordenados']} active={2} />
  </Tracks>, 'Defina recuperação de informações como selecionar e ordenar candidatos para uma necessidade de informação. O módulo trata da parte que antecede a montagem do contexto e a geração.', [14,15,16,18]),
  slide('4.1.2','O corpus de teste do Payment Service', <Matrix columns={['ID','Trecho fictício','Serviço · versão · status']} rows={corpus.map(d=>
    [d.id,d.text,`${d.service} · ${d.version} · ${d.id==='D7'?'deprecated':'active'}`]
  )} />, 'Use esta coleção fictícia para acompanhar os IDs nas demonstrações. D7 é a versão antiga e D8 pertence a Inventory. O estudo posterior de índice invertido usa IDs locais em outro mini-corpus.', [22,23]),
  slide('4.2.1','Busca lexical segue os termos da consulta', <><Quote>Payment Service timeout</Quote><Rows entries={[
    ['A · total','O Payment Service possui timeout de 5 segundos.'],
    ['B · parcial','O Inventory Service possui timeout de 15 segundos.'],
    ['C · nenhuma','A recuperação de senha exige validação por e-mail.'],
  ]} active={0} /></>, 'A comparação depende da análise textual. Explique tokenização, normalização e correspondência com os termos, antes de entrar em score.', [29,30,31]),
  slide('4.2.2','Índice invertido aponta para documentos', <><Pair>
    <Card label="Mini-corpus de três registros"><Rows entries={[
      ['D1','payment service timeout'],['D2','payment service retry'],['D3','inventory service timeout'],
    ]} /></Card>
    <Card label="Termo → documentos" tone="teal"><Rows entries={[
      ['payment','D1, D2'],['service','D1, D2, D3'],['timeout','D1, D3'],['retry','D2'],['inventory','D3'],
    ]} active={2} /></Card>
  </Pair><Track steps={['Consulta','Analisar os termos','Localizar candidatos','Ordenar por relevância']} active={2} /></>,
    'Aqui D1 e D3 são IDs do mini-corpus. Indique quais documentos contêm timeout. Encontrar candidatos e ordená-los são etapas distintas.', [38,40,41,42]),
  slide('4.2.3','O ganho do termo satura no BM25', <><Rows entries={[
    ['TF','A, B e C contêm retry 1, 5 e 20 vezes. A contribuição cresce com ganho decrescente.'],
    ['IDF','Um termo raro na coleção pode separar candidatos melhor.'],
    ['Comprimento','A repetição pesa de modo diferente em textos de tamanhos diferentes.'],
  ]} active={0} /><Figure height={238} label="O fator de frequência cresce rapidamente de 1 a 5 repetições e mais devagar de 5 a 20.">
      <path d="M135 31 V182 H1410" fill="none" stroke="#94A3B8" strokeWidth="2" />
      <polyline points={Array.from({length:81},(_,i)=>`${135+i*15.4},${182 - 63*(i/4)*2.2/(i/4+1.2)}`).join(' ')} fill="none" stroke="#0F766E" strokeWidth="4" />
      {[1,5,20].map(n=><g key={n}>
        <circle cx={135+n*61.6} cy={182-63*n*2.2/(n+1.2)} r="8" fill="#0F766E" stroke="white" strokeWidth="2" />
        <text x={135+n*61.6} y="222" textAnchor="middle" fontSize="22" fill="#475569">{n}</text>
      </g>)}
      <text x="1463" y="222" textAnchor="end" fontSize="22" fill="#475569">TF</text>
      <text x="144" y="27" fontSize="22" fill="#475569">TF ajustado · k₁ = 1,2 · comprimento médio</text>
    </Figure></>,
    'Introduza os três fatores. A figura dinâmica virá no simulador; varie TF com DF e comprimento fixos para observar a saturação.', [45,49,53,54]),
  slide('4.2.3','Raridade e tamanho afetam o score', <Pair>
    <Card label="Frequência em 1.000 documentos"><Bars entries={[[ 'service',900 ],['payment',300],['retry',80],['PAY-042',2]]} max={1000} highlight={3} /></Card>
    <Card label="Mesmo TF, comprimentos diferentes" tone="teal"><Rows entries={[
      ['Documento A','100 palavras · 3 ocorrências de retry'],['Documento B','2.000 palavras · 3 ocorrências de retry'],
    ]} /><p className="study-micro">Com normalização, a ocorrência pode pesar mais em A.</p></Card>
  </Pair>, 'Rareza é frequência documental, quantidade de documentos que contêm o termo. Compare depois 100 e 2.000 palavras mantendo TF igual a três.', [56,57,64,66]),
  slide('4.2.4','Leia a fórmula do BM25 por fatores', undefined,
    'Identifique TF, k₁, b, comprimento, média do corpus e DF. A equação do slide usa a variante de IDF positiva, também usada nos simuladores, identificada em contraste com a implementação da biblioteca no quadro de código.', [70,71,72,73,74,75,76,77], '', 'bmformula'),
  slide('4.2.4','Laboratório de BM25 · um termo', <BM25Contribution />,
    'O corpus hipotético tem 1.000 documentos e média de 100 termos. Varie TF, DF, comprimento, k₁ e b individualmente. Mostre IDF × TF ajustado e use o marcador para localizar o estado atual na curva.', [79,80,81], 'Coleção hipotética de 1.000 documentos, com média de 100 termos.'),
  slide('4.2.4','Laboratório de BM25 · consulta no corpus', undefined,
    'Digite PAY-042 e troque para PAY-043. Mude k₁ e b numa consulta com mais termos. Este cálculo local usa a variante IDF positiva e uma análise simples de termos.', [79,85,87,95], 'Experimento em oito trechos fictícios', 'bm25'),
  slide('4.2.5','Recupere um código de erro em Python', <><Code lines={[
    'pip install rank-bm25','','from rank_bm25 import BM25Okapi','import re',
    'def tokenize(text):','    return re.findall(r"\\w+(?:-\\w+)*", text.lower())',
    'bm25 = BM25Okapi([tokenize(doc) for doc in documents])','bm25.get_top_n(tokenize("PAY-042"), documents, n=1)',
  ]} mark={[6,8]} /><p className="study-micro">Saída esperada · <code>["Erro PAY-042 indica falha de autenticação."]</code></p></>,
    'Execute a primeira linha no terminal. O original define os cinco documentos (timeout, tentativas, PAY-042, PAY-043 e timeout do Inventory) e imprime o primeiro resultado. Separe a variante BM25Okapi da fórmula positiva do laboratório.', [84,85,87]),
  slide('4.2.6','Uma paráfrase pode ficar de fora', <><Quote>Quantas retentativas são permitidas?</Quote><Pair>
    <Card label="Termo buscado"><p><code>retentativas</code></p></Card><Card label="Termo armazenado" tone="teal"><p>O Payment Service permite até 3 <strong>tentativas</strong> em falhas transitórias.</p></Card>
  </Pair></>, 'A correspondência exata pode falhar em sinônimos e paráfrases. O analisador pode ajudar. A abordagem é forte em identificadores, termos específicos e explicabilidade relativa do ranking.', [91,93,95,96]),
  slide('4.3.1','Busca semântica segue o significado', <><Quote>Como recuperar minha senha?</Quote><Pair>
    <Card label="Correspondência lexical"><p>Requisitos para criação de uma senha forte.</p><p className="study-micro">Tem a palavra senha.</p></Card>
    <Card label="Correspondência semântica" tone="teal"><p>Procedimento para redefinir credenciais esquecidas.</p><p className="study-micro">Contém o procedimento solicitado.</p></Card>
  </Pair></>, 'O caso ilustra uma diferença esperada, não um benchmark. A busca semântica compara embeddings aprendidos e pode localizar um trecho que não compartilha as palavras da pergunta.', [103,104,105]),
  slide('4.3.2','Do embedding da consulta ao ranking', <Figure height={456} label="A base vetorial entra na comparação de similaridade com o vetor da pergunta, produzindo um ranking.">
    <text x="25" y="42" fill="#0F766E" fontWeight="700">Antes da consulta</text>
    <Node x={25} y={65} w={280} h={99} title="Chunks 1–3" /><Arrow d="M305 114 H360" />
    <Node x={374} y={65} w={318} h={99} title="Modelo" subtitle="de embeddings" /><Arrow d="M692 114 H750" />
    <Node x={764} y={65} w={307} h={99} title="Índice vetorial" subtitle="V1 · V2 · V3" tone="teal" />
    <Arrow d="M918 164 V303" auxiliary /><text x="940" y="233" fill="#0F766E" fontSize="22">Vetores dos documentos</text>
    <text x="25" y="268" fill="#0F766E" fontWeight="700">Na consulta</text>
    <Node x={25} y={316} w={280} h={99} title="Pergunta" /><Arrow d="M305 365 H360" />
    <Node x={374} y={316} w={318} h={99} title="Embedding" subtitle="da pergunta" /><Arrow d="M692 365 H750" />
    <Node x={764} y={316} w={307} h={99} title="Similaridade" tone="dark" /><Arrow d="M1071 365 H1132" />
    <Node x={1146} y={316} w={318} h={99} title="Ranking de chunks" tone="teal" />
  </Figure>, 'Use score(q,d) = similaridade(vq, vd). Para uma métrica de distância, ordenar pela menor distância. Nomeie o encoder usado em cada fase e a compatibilidade de espaços.', [110,114,115]),
  slide('4.3.3','Um ranking semântico de exemplo', <DenseMap />,
    'Leia o ranking de cima para baixo. D1 responde à consulta sobre repetir um pagamento. D7 vem bem classificado mas corresponde a uma política antiga. Observe que afinidade semântica e vigência são propriedades distintas.', [119,121,123], 'Quantas vezes posso tentar novamente um pagamento após uma falha?'),
  slide('4.3.4','Implemente uma busca semântica simples', <Code lines={[
    'model = SentenceTransformer("intfloat/multilingual-e5-small")',
    'embeddings = model.encode(["passage: " + d for d in documents],',
    '                          normalize_embeddings=True)',
    'def semantic_search(query, top_k=3):',
    '    q = model.encode("query: " + query, normalize_embeddings=True)',
    '    scores = embeddings @ q',
    '    indexes = np.argsort(scores)[::-1][:top_k]',
    '    return [{"content": documents[i], "score": float(scores[i])}',
    '            for i in indexes]',
  ]} mark={[5,6,7]} />, 'A leitura original inclui os trechos sobre tentativas, intervalo, timeout e recuperação de senha. A função cria o embedding da pergunta, compara e retorna os primeiros k. O produto escalar coincide com o cosseno para os vetores normalizados.', [127,128]),
  slide('4.3.5','Dois códigos parecidos, dois erros distintos', <><Quote>O que significa o erro PAY-042?</Quote><Pair>
    <Card label="D5 · PAY-042" tone="teal"><p>Falha de autenticação no provedor.</p><p className="study-micro">Código solicitado</p></Card>
    <Card label="D6 · PAY-043"><p>Credencial expirada no provedor.</p><p className="study-micro">Assunto próximo, código diferente</p></Card>
  </Pair></>, 'A busca densa pode aproximar textos sobre falhas parecidas. Discuta custo de gerar embeddings, dependência da qualidade do modelo, uso multilíngue possível, interpretação de score e relevância real.', [131,132,135]),
  slide('4.3.6','Qual sinal combina com a consulta?', <Matrix columns={['Aspecto','Lexical · BM25','Dense Retrieval']} rows={[
    ['Base','Termos','Vetores aprendidos'],['Exatidão','Forte com termos e códigos exatos','Varia com o modelo'],
    ['Paráfrases','Limitada sem recursos adicionais','Geralmente mais forte'],['Dependência de IA','Dispensável','Modelo de embeddings'],
    ['Índice típico','Invertido','Vetorial'],
  ]} />, 'Compare tipos de consulta. Cada estratégia captura sinais diferentes; a combinação é motivada por essa complementaridade.', [137,138,139]),
  slide('4.4.1','Busca híbrida combina dois sinais', <Hybrid />,
    'A mesma pergunta passa por análise lexical e geração de embedding. Cada índice produz sua lista. A fusão trabalha com a informação disponível nessas listas.', [147,148]),
  slide('4.4.2','Três perguntas, três necessidades', <Rows entries={[
    ['Identificador exato','O que significa o erro PAY-042? → correspondência lexical'],
    ['Paráfrase','Quantas vezes posso repetir uma operação após falha temporária? → significado'],
    ['Sinais combinados','Qual é a política de retry do Payment Service em operações de estorno? → termos e significado'],
  ]} />, 'Peça que a turma identifique as palavras técnicas e os trechos da pergunta que dependem de interpretação.', [152,153,154]),
  slide('4.4.3','BM25 e cosseno usam escalas diferentes', <><Pair>
    <Card label="Ranking BM25"><Rows entries={[[ 'D3','12,50' ],['D7','10,20'],['D1','8,70']]} /></Card>
    <Card label="Ranking por cosseno" tone="blue"><Rows entries={[[ 'D1','0,93' ],['D2','0,88'],['D7','0,85']]} /></Card>
  </Pair><p className="study-micro">Exemplo hipotético. Somar diretamente 12,50 e 0,93 mistura escalas e significados.</p></>,
    'Discuta por que a maior escala tenderia a dominar uma soma bruta. Uma opção é normalizar; outra é fundir pela posição dos documentos nos rankings.', [159,161,164,166,168]),
  slide('4.4.4','RRF soma contribuições pela posição', <><div className="equation"><code>RRF(d) = Σ<sub>r</sub> 1/(c + rank<sub>r</sub>(d))</code></div><Matrix columns={['Posição','Lexical','Semântico','Resultado híbrido']} rows={[
    ['1','D3 · Estorno',<mark>D1 · Tentativas</mark>,<mark>D1 · 0,03227</mark>],
    ['2','D7 · Retry antigo','D2 · Intervalo','D3 · 0,03202'],
    ['3',<mark>D1 · Tentativas</mark>,'D7 · Retry antigo','D7 · 0,03200'],
    ['4','D8 · Inventory','D3 · Estorno','D2 · 0,01613'],
    ['5','—','—','D8 · 0,015625'],
  ]} /><p className="study-micro">Some só os rankings que contêm d. Para D1: 1/63 + 1/61, com c = 60.</p></>,
    'Siga D1 nas listas. C = 60 para este caso. D8 aparece apenas no ranking lexical e recebe 1/64. A posição é a informação usada, sem misturar os valores de cosseno e BM25.', [176,178,183,184]),
  slide('4.4.5','Implemente RRF em Python', <Code lines={[
    'from collections import defaultdict','def reciprocal_rank_fusion(rankings, c=60):','    scores = defaultdict(float)',
    '    for ranking in rankings:','        for rank, doc_id in enumerate(ranking, start=1):','            scores[doc_id] += 1 / (c + rank)',
    '    return sorted(scores.items(), key=lambda item: item[1], reverse=True)',
    '',
    'lexical = ["D3", "D7", "D1", "D8"]','semantic = ["D1", "D2", "D7", "D3"]','ranking = reciprocal_rank_fusion([lexical, semantic])',
    'print([(doc, round(score, 5)) for doc, score in ranking])',
  ]} mark={[5,6]} />, 'Siga a enumeração a partir de um e a acumulação de um valor por documento presente. A saída original mostra D8 como 0,01562 pelo arredondamento do Python; seu valor é 0,015625.', [188,190,192]),
  slide('4.4.6','Quando cada busca tende a ajudar', <Matrix columns={['Tipo de consulta','BM25','Dense','Hybrid']} rows={[
    ['Código de erro','Alta','Limitada','Alta'],
    ['Paráfrase e sinônimos','Limitada','Alta','Alta'],
    ['Endpoint ou classe','Alta','Limitada','Alta'],
    ['Linguagem natural','Moderada','Alta','Alta'],
    ['Termo técnico + significado','Moderada','Moderada','Alta'],
  ]} />, 'Use como comparação qualitativa. Busca híbrida pode ampliar a cobertura, mas mantém dois índices, aumenta complexidade e custo e exige configurar a fusão. Compare no seu corpus.', [195,197,198], 'Expectativas qualitativas · o resultado depende da coleção e da configuração.'),
  slide('4.5.1','Top-K limita a quantidade de trechos', <><Code lines={['results = retriever.search(query="Qual é a política de retry?", top_k=3)']} mark={[1]} />
    <div className="top-boundary"><Rows entries={[[ '1 · 0,93','Política de tentativas' ],['2 · 0,88','Intervalo entre tentativas'],['3 · 0,85','Exceções de retry']]} /><strong>Limite Top-K = 3</strong></div>
    <div className="rank-elided"><Rows entries={[[ '4 · 0,68','Timeout' ],['5 · 0,42','Código de erro'],['6 · 0,38','Credencial expirada']]} /></div></>,
    'Marque a fronteira depois do terceiro. Os valores são ilustrativos. A chamada retorna até três resultados.', [206,208]),
  slide('4.5.2','Mais trechos podem trazer mais cobertura', <><Quote>Quantas tentativas, qual intervalo e quais exceções?</Quote><div className="lesson-data">{[1,6].map(k=><div key={k}><h3>Top-K = {k} · {k===1?'1 de 3 evidências':'3 de 3 evidências e três trechos extras'}</h3><div className="rank-cards">{['Tentativas','Intervalo','Exceções','Timeout','Erro','Credencial'].map((label,i)=>
    <span key={label} className={i>=k?'rank-elided':i<3?'tone-teal':'tone-neutral'}>{label}</span>
  )}</div></div>)}</div></>, 'Primeiro pergunte quais evidências seriam suficientes. Compare a omissão em K=1 e o ruído ou custo em K=6. Respostas complexas pedem múltiplos trechos.', [212,214,215,216]),
  slide('4.5.3','O mesmo K pode quadruplicar o contexto', <Pair>
    <Card label="Chunks de 500 tokens"><p className="study-metric">5.000 tokens</p><p>Top-K = 10 × 500 tokens</p></Card>
    <Card label="Chunks de 2.000 tokens" tone="teal"><p className="study-metric">20.000 tokens</p><p>Top-K = 10 × 2.000 tokens</p></Card>
  </Pair>, 'A quantidade não mudou. Aumentar o tamanho do chunk altera volume, custo e latência, além do espaço disponível na janela. Este produto é uma estimativa para chunks uniformes.', [219,220]),
  slide('4.5.3','Laboratório de Top-K e janela de contexto', undefined,
    'Comece em K=3 e 500 tokens por trecho, totalizando 1.500. A janela de 16.000 reserva 4.000 para outros componentes. Aumente K ou o tamanho até ultrapassar 12.000.', [222,223], 'Janela hipotética de 16.000 tokens, com 4.000 reservados.', 'topk'),
  slide('4.5.4','Os primeiros candidatos podem errar o assunto', <><Quote>Qual é a política de férias?</Quote><Pair>
    <Card label="Top-3 disponível · scores hipotéticos"><Rows entries={[[ '0,34','Política de retry' ],['0,29','Política de timeout'],['0,25','Política de estorno']]} /></Card>
    <Card label="Limiar didático · 0,70" tone="teal"><Code lines={['results = semantic_search(query, top_k=5)','filtered = [r for r in results','            if r["score"] >= 0.70]']} mark={[3]} /><p>Resultado deste exemplo: nenhum trecho válido.</p></Card>
  </Pair></>, 'Os candidatos mais próximos ainda podem ser irrelevantes. O limiar de 0,70 depende do mecanismo e corpus; investigue também consultas sem informação disponível.', [226,228,230,232,233]),
  slide('4.5.5','Filtre por serviço, versão e status', <><Pair>
    <Card label="D1 · v2.1 · active" tone="teal"><p>Payment Service · 3 tentativas</p></Card>
    <Card label="D7 · v1.0 · deprecated"><p>Payment Service · 5 tentativas</p></Card>
  </Pair><Code lines={[
    'retriever.search(query="Quantas tentativas são permitidas?", top_k=3,',
    '                 filters={"service":"payment-service",',
    '                          "version":"2.1", "status":"active"})'
  ]} mark={[3]} /></>, 'Pergunte o que ocorre quando a versão 1.0 participa do ranking. Use o filtro como uma regra de elegibilidade antes de confiar na síntese do LLM.', [237,239,240,241]),
  slide('4.5.6','Em que momento o filtro é aplicado?', <Tracks>
    <Track label="Pré-filtragem" steps={['Coleção','Filtrar candidatos','Ordenar elegíveis','Top-K']} active={1} />
    <Track label="Pós-filtragem" steps={['Coleção','Ordenar candidatos','Top-K inicial','Filtrar restantes']} active={3} />
  </Tracks>, 'Pré-filtragem restringe antes ou durante a busca, conforme implementação. Pós-filtragem elimina documentos depois da seleção. O exemplo a seguir considera pós-filtro sem reabastecimento.', [247,250,251]),
  slide('4.5.6','Com o mesmo K, passam três ou um', <><Rows entries={[
    ['Ranking inicial','D7 0,95 · D1 0,93 · D8 0,90 · D2 0,87 · D3 0,85'],
    ['Filtro','Payment Service v2.1 · Top-K = 3'],
  ]} /><div className="lesson-data">
    <div><h3>Pré-filtragem · filtra e pega até três</h3><div className="rank-cards five">{['D7','D1','D8','D2','D3'].map(id=><span key={id} className={id==='D7'||id==='D8'?'rank-rejected':'tone-teal'}>{id}</span>)}</div></div>
    <div><h3>Pós-filtragem · pega três e filtra</h3><div className="rank-cards five">{['D7','D1','D8','D2','D3'].map((id,i)=><span key={id} className={`${i>2?'rank-elided':id==='D1'?'tone-teal':'rank-rejected'} ${i===2?'rank-cut':''}`}>{id}</span>)}</div></div>
  </div></>, 'Explique que existem três documentos válidos na coleção. D2 e D3 ficam fora do Top-3 inicial no exemplo pós-filtrado. Mantendo os mesmos dados, a ordem das operações altera a quantidade de retorno.', [254,255,256,257]),
  slide('4.5.7','A autorização acontece antes do contexto', <><Track label="Consulta por usuário autenticado" steps={['Identidade','Permissões no backend','Filtro na recuperação','Documentos autorizados','Contexto do LLM']} active={2} />
    <Rows entries={[
      ['Serviço e versão','service · version · status'],['Escopo do usuário','tenant_id · department'],
      ['Características da fonte','language · updated_at'],
    ]} /></>, 'Um usuário da organização A não deve ver documentos privados da B. O backend aplica permissões na recuperação. O exemplo de isolamento é o motivo para a seta posicionar a autorização antes de entregar contexto.', [259,261,262,263]),
  slide('4.6','Laboratório integrado de recuperação', undefined,
    'Comece no híbrido, K=3, filtros de serviço e versão ativos. A resposta requer tentativa, intervalo e exceção. Compare a cobertura quando desativa filtros ou muda consulta e estratégia.', [266], '', 'retrieval'),
  slide('4.6','Seis experimentos para conduzir ao vivo', <Rows entries={[
    ['PAY-042, K=1','Alterne lexical e densa e confira o identificador do primeiro trecho.'],
    ['Paráfrase','Veja o resultado para “um pagamento pode ser repetido?”.'],
    ['Híbrida','Observe como as posições das duas listas influenciam a fusão.'],
    ['Versão desligada','Veja se retorna uma política antiga.'],
    ['Serviço desligado','No modo híbrido, mantenha v2.1 e use K = 4 para encontrar Inventory.'],
    ['Top-K maior','Compare cobertura e ruído com K menor.'],
  ]} />, 'Peça uma previsão antes de cada alteração. Compare quantidade de evidências recuperadas em vez de usar apenas o score. A medição objetiva é retomada no módulo de avaliação.', [267,268,269]),
  slide('4.6','Recupere evidências para a próxima etapa', <Figure height={498} label="Busca lexical e densa são alternativas que também podem ser combinadas. Os filtros definem elegibilidade e o Top-K limita a saída.">
    <Node x={22} y={28} w={367} h={98} title="BM25" subtitle="Termos" tone="blue" />
    <Node x={22} y={163} w={367} h={98} title="Dense Retrieval" subtitle="Significado" tone="teal" />
    <path d="M389 77 H452 V212 H389" fill="none" stroke="#475569" strokeWidth="3" />
    <Arrow d="M452 144 H518" />
    <Node x={532} y={96} w={409} h={98} title="Hybrid Search" subtitle="Fusão de rankings" tone="dark" />
    <Node x={22} y={343} w={430} h={105} title="Filtros" subtitle="Quem pode participar?" />
    <Arrow d="M452 395 H518" />
    <Node x={532} y={343} w={409} h={105} title="Top-K" subtitle="Quantos passam?" />
    <Arrow d="M737 194 V329" auxiliary />
    <Arrow d="M941 395 H1008" />
    <Node x={1022} y={343} w={444} h={105} title="Trechos candidatos" subtitle="Para o contexto da próxima etapa" tone="teal" />
  </Figure>, 'Resuma a recuperação. Encontrar trechos pertinentes antecede a seleção, a montagem da entrada e a resposta. A seguir, como guiar o modelo a usar as evidências?', [272,273,282,285,288]),
  slide('4.6','Teste de recuperação de informações', <Quiz questions={reviews} />,
    'Leia os seis cenários do teste. Peça que relacionem IDF, correspondência exata, escalas, posição no RRF, limite de K e filtros ao que observaram nos laboratórios.', [278,279]),
];

