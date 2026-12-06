import { useState } from 'react';
import { Arrow, Bars, Card, Code, Figure, Matrix, Node, Pair, Quote, Rows, Track, Tracks } from '../Lesson';
import type { Lesson } from './types';

type Scene = Lesson['scene'];

function slide(section: string, title: string, scene: Scene, notes: string, refs: number[], lead = '', kind = 'lesson'): Lesson {
  return { module: 1, section, title, scene, notes, refs, lead, kind };
}

function Demand() {
  return <Figure height={420} label="Quatro fontes corporativas, separadas do assistente que recebe a pergunta do desenvolvedor">
    <text x="28" y="47" fontWeight="700" fill="#0F766E">Conhecimento da empresa</text>
    <Node x={28} y={88} w={272} h={108} title="Confluence" subtitle="Documentação" />
    <Node x={324} y={88} w={272} h={108} title="GitHub" subtitle="Código e READMEs" />
    <Node x={28} y={224} w={272} h={108} title="PDFs" subtitle="Manuais internos" />
    <Node x={324} y={224} w={272} h={108} title="Banco de dados" subtitle="Regras de negócio" />
    <path d="M630 142 H675 V279 H630 M675 211 H820" stroke="#94A3B8" strokeWidth="3" strokeDasharray="7 8" fill="none" />
    <text x="742" y="185" textAnchor="middle" fontSize="25" fill="#475569">Sem acesso</text>
    <path d="M807 198 L832 223 M832 198 L807 223" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
    <Node x={854} y={151} w={276} h={120} title="Assistente IA" subtitle="LLM" tone="dark" />
    <Arrow d="M1190 211 H1142" />
    <Node x={1200} y={151} w={264} h={120} title="Desenvolvedor" subtitle="Faz uma pergunta" />
  </Figure>;
}

function Memory() {
  const ys = [79, 150, 221, 292];
  const xs = [106, 327, 548];
  return <Figure height={370} label="Esquema de pesos distribuídos do modelo, ao lado de documentos e registros externos">
    <rect x="10" y="10" width="696" height="348" rx="16" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="2" />
    <rect x="782" y="10" width="696" height="348" rx="16" fill="#E7F1F1" stroke="#5CA39B" strokeWidth="2" />
    <text x="358" y="48" textAnchor="middle" fill="#0F172A" fontWeight="700">Parâmetros aprendidos</text>
    <text x="1130" y="48" textAnchor="middle" fill="#0F172A" fontWeight="700">Fontes externas</text>
    {xs.slice(0,-1).flatMap((x, col) => ys.flatMap((y, row) => ys.map((end, dst) =>
      <line key={`${col}-${row}-${dst}`} x1={x} y1={y} x2={xs[col+1]} y2={end} stroke={row === dst ? '#2563EB' : '#B2C9E4'} strokeWidth={row === dst ? 4 : 2} />
    )))}
    {xs.flatMap(x => ys.map(y => <circle key={`${x}-${y}`} cx={x} cy={y} r="16" fill="#EFF6FF" stroke="#2563EB" strokeWidth="3" />))}
    <g fill="white" stroke="#0F766E" strokeWidth="3">
      <path d="M926 105 H1038 L1070 137 V280 H926 Z M1038 105 V138 H1070" />
      <path d="M956 169 H1040 M956 199 H1040 M956 229 H1026" strokeLinecap="round" />
      <path d="M1157 134 V249 C1157 294 1320 294 1320 249 V134" />
      <ellipse cx="1238.5" cy="134" rx="81.5" ry="26" />
      <path d="M1157 190 C1157 231 1320 231 1320 190" fill="none" />
    </g>
  </Figure>;
}

function Cutoff() {
  return <Figure height={235} label="O corte temporal marca a passagem dos dados de treinamento para informações posteriores">
    <rect x="34" y="40" width="710" height="146" rx="16" fill="#E7F1F1" />
    <rect x="753" y="40" width="701" height="146" rx="16" fill="#F8FAFC" />
    <text x="65" y="81" fill="#0F766E" fontWeight="700">Dados de treinamento</text>
    <text x="789" y="81" fill="#475569" fontWeight="700">Informações posteriores</text>
    <Arrow d="M65 128 H1400" />
    {[120, 264, 409, 553, 656, 856, 1034, 1212, 1368].map(x =>
      <circle key={x} cx={x} cy="128" r="11" fill={x < 744 ? '#0F766E' : '#64748B'} stroke="white" strokeWidth="3" />)}
    <line x1="744" y1="20" x2="744" y2="181" stroke="#0F766E" strokeWidth="4" strokeDasharray="7 7" />
    <text x="744" y="222" textAnchor="middle" fontSize="24" fontWeight="700" fill="#0F172A">Corte temporal de referência</text>
  </Figure>;
}

function Input() {
  return <Figure height={478} label="Instruções, histórico, evidência e pergunta compõem a entrada do modelo, que produz a resposta">
    <Node x={12} y={16} w={440} h={85} title="Instruções do sistema" />
    <Node x={12} y={127} w={440} h={85} title="Histórico da conversa" />
    <Node x={12} y={238} w={440} h={85} title="Evidência externa" subtitle="Documentos · banco de dados · APIs" tone="teal" />
    <Node x={12} y={349} w={440} h={85} title="Pergunta do usuário" />
    <path d="M452 58.5 H520 V391.5 H452 M452 169.5 H520 M452 280.5 H520" stroke="#64748B" fill="none" strokeWidth="3" />
    <Arrow d="M520 225 H585" />
    <Node x={598} y={166} w={279} h={118} title="Contexto" subtitle="Entrada na inferência" tone="teal" />
    <Arrow d="M877 225 H928" />
    <Node x={941} y={166} w={248} h={118} title="LLM" subtitle="Parâmetros fixos" tone="dark" />
    <Arrow d="M1189 225 H1240" />
    <Node x={1253} y={166} w={217} h={118} title="Resposta" />
  </Figure>;
}

function Latency() {
  return <Figure height={400} label="Duas linhas de tempo, alinhadas na origem, com o primeiro token ao final do prefill. Contexto extenso tem prefill maior neste exemplo conceitual.">
    {[{ name: 'Contexto reduzido', y: 100, pre: 310 }, { name: 'Contexto extenso', y: 240, pre: 615 }].map(({ name,y,pre }) => <g key={name}>
      <text x="18" y={y+47} fontWeight="700" fill="#0F172A">{name}</text>
      <rect x="320" y={y} width={pre} height="72" fill="#E7F1F1" stroke="#0F766E" strokeWidth="2" rx="10" />
      <text x={320+pre/2} y={y+44} textAnchor="middle" fontWeight="700" fill="#0F766E">Prefill</text>
      {Array.from({length:5}, (_,i) => <g key={i}>
        <rect x={330+pre+i*76} y={y} width="65" height="72" rx="9" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="2" />
        <text x={362.5+pre+i*76} y={y+45} textAnchor="middle" fill="#1D4ED8">{i+1}</text>
      </g>)}
      <line x1={320+pre} x2={320+pre} y1={y-21} y2={y+82} stroke="#0F172A" strokeWidth="3" />
      <text x={320+pre} y={y-30} textAnchor="middle" fill="#0F172A" fontSize="23" fontWeight="650">1º token · TTFT</text>
    </g>)}
    <text x="1432" y="51" textAnchor="end" fill="#475569" fontSize="23">Decode · saída token a token</text>
    <Arrow d="M320 357 H1424" />
    <text x="1438" y="391" textAnchor="end" fill="#475569" fontSize="22">Tempo desde a solicitação · escala qualitativa</text>
  </Figure>;
}

function Position() {
  const [where, setWhere] = useState(1);
  const options = ['Início', 'Meio', 'Fim'];
  const dot = [[204, 65], [747, 217], [1290,65]][where];
  return <div className="lesson-data">
    <div className="lab-segments" role="group" aria-label="Posição da evidência">{options.map((name,i) =>
      <button key={name} aria-pressed={i===where} onClick={() => setWhere(i)}>{name}</button>
    )}</div>
    <div className="position-line"><strong>Contexto</strong><div>{Array.from({length:7},(_,i) =>
      <span className={i===where*3 ? 'evidence-chunk' : ''} key={i}>{i===where*3 ? 'Evidência' : `Trecho ${i >= where * 3 ? i : i + 1}`}</span>
    )}</div></div>
    <Figure height={310} label="Desenho qualitativo em U. O rendimento pode cair no meio de um contexto longo.">
      <text x="68" y="29" fill="#475569" fontSize="22">Desempenho · tendência qualitativa</text>
      <Arrow d="M132 48 V252 H1375" />
      <path d="M204 65 C395 66 461 217 747 217 C1033 217 1098 66 1290 65" stroke="#0F766E" strokeWidth="5" fill="none" />
      <line x1={dot[0]} y1={dot[1]} x2={dot[0]} y2="252" stroke="#0F766E" strokeWidth="2.5" strokeDasharray="5 5" />
      <circle cx={dot[0]} cy={dot[1]} r="11" fill="#0F766E" stroke="white" strokeWidth="3" />
      {[204,747,1290].map((x,i) => <text key={x} x={x} y="288" textAnchor="middle" fill="#0F172A" fontSize="23">{options[i]}</text>)}
    </Figure>
  </div>;
}

function PublishedPositions() {
  const accuracy = [75.8,66.5,65.8,60.8,57.3,56.5,55.2,54.4,54.8,53.9,54.2,54.5,55.0,55.2,55.4,55.1,56.7,58.0,59.5,63.2];
  const x = (i:number) => 153 + i * 62;
  const y = (value:number) => 355 - (value - 52) * 12.5;
  return <Figure height={486} label="Gráfico redesenhado do experimento de Liu et al. com GPT-3.5-turbo-0613 e 20 documentos. O primeiro tem aproximadamente 76% de acurácia, o décimo aproximadamente 54%, e o último aproximadamente 63%. A referência sem documentos é 56,1%.">
    <text x="18" y="29" fontSize="23" fill="#475569">Acurácia (%)</text>
    {[55,60,65,70,75].map(value => <g key={value}>
      <line x1="117" y1={y(value)} x2="1464" y2={y(value)} stroke="#DCE5EE" strokeWidth="2" />
      <text x="95" y={y(value)+7} textAnchor="end" fontSize="22" fill="#475569">{value}</text>
    </g>)}
    <path d="M117 38 V355 H1463" fill="none" stroke="#94A3B8" strokeWidth="2" />
    <line x1="117" x2="1463" y1={y(56.1)} y2={y(56.1)} stroke="#2563EB" strokeWidth="3" strokeDasharray="9 8" />
    <polyline points={accuracy.map((value,i)=>`${x(i)},${y(value)}`).join(' ')} stroke="#0F766E" strokeWidth="4" fill="none" />
    {accuracy.map((v,i)=><circle key={i} cx={x(i)} cy={y(v)} r={i===0||i===9||i===19?9:5.5} fill="#0F766E" stroke="white" strokeWidth="2" />)}
    {[0,4,9,14,19].map(i => <text key={i} x={x(i)} y="392" textAnchor="middle" fill="#475569" fontSize="22">{i+1}º</text>)}
    <text x="785" y="428" textAnchor="middle" fontSize="24" fill="#0F172A">Posição do documento que contém a resposta</text>
    <line x1="153" x2="199" y1="465" y2="465" stroke="#0F766E" strokeWidth="4" />
    <text x="218" y="472" fontSize="22" fill="#475569">Com documentos · valores aproximados lidos no gráfico</text>
    <line x1="968" x2="1014" y1="465" y2="465" stroke="#2563EB" strokeWidth="3" strokeDasharray="8 7" />
    <text x="1033" y="472" fontSize="22" fill="#475569">Sem documentos · 56,1%</text>
  </Figure>;
}

const examples = [
  ['Rollback', 'Como reverter o microsserviço de pagamentos?'],
  ['Autenticação', 'Como funciona a autenticação da API interna?'],
  ['Retenção', 'Qual é a política de retenção de logs?'],
  ['Pedidos', 'Quais são as regras de cancelamento?'],
  ['Arquitetura', 'Por que adotamos uma arquitetura orientada a eventos?'],
] as const;

export const module1: Lesson[] = [
  slide('1.1', 'Um assistente para a documentação interna', <Demand />,
    'Abra com a demanda da empresa. Ela tem documentação, manuais, código, decisões, regras e procedimentos distribuídos. Aponte para a lacuna entre as fontes e o LLM. Pergunte como o assistente teria acesso a esse conhecimento.', [8,10]),
  slide('1.1', 'De onde viria a resposta?', <><Rows entries={examples} /><Track steps={['Desenvolvedor','Backend','API do LLM','Resposta']} /></>,
    'Passe pelas cinco perguntas. A primeira proposta da equipe é integrar o backend ao LLM. Pergunte à turma qual etapa de acesso à fonte estaria faltando.', [12,14,15]),
  slide('1.2.1', 'Como o modelo aprende a prever', <><Quote>O protocolo HTTP utiliza …</Quote><Bars entries={[[ 'métodos', 45 ], ['códigos', 25], ['conexões', 15], ['cabeçalhos', 10], ['outros',5]]} max={100} unit="%" highlight={0} /></>,
    'No pré-treinamento autorregressivo, o modelo é ajustado para prever o próximo token. Use o exemplo apenas para mostrar que a saída é uma distribuição. Livros, artigos, código, páginas e documentação são exemplos de fontes de treinamento.', [19,20], 'Distribuição hipotética do próximo token'),
  slide('1.2.1', 'Do corpus à inferência', <Tracks><Track label="Preparação" steps={['Corpus','Tokenização','Treino e ajuste dos parâmetros','Modelo pré-treinado']} active={2} /><Track label="Disponibilização" steps={['Modelo pré-treinado','Pós-treinamento','Modelo disponível para inferência']} active={2} /></Tracks>,
    'Percorra corpus, tokenização, treinamento, ajuste de parâmetros e pós-treinamento na ordem do desenho. O corpus não equivale a um conjunto de registros pesquisáveis dentro do modelo.', [22,23]),
  slide('1.2.2 · 1.4.2', 'Onde o conhecimento fica?', <Memory />,
    'À esquerda, esquema conceitual dos parâmetros distribuídos. À direita, documentos e banco consultáveis. Durante a inferência convencional os parâmetros permanecem fixos. Retome esta distinção ao introduzir o contexto.', [25,26,73]),
  slide('1.2.2', 'Respostas a partir do treinamento', <Rows entries={[[ 'API REST', 'Interfaces e princípios REST' ], ['Transação ACID', 'Atomicidade, consistência, isolamento e durabilidade'], ['Classe em Java', 'Exemplo de código'], ['Protocolo TCP', 'Comunicação confiável em rede']]} />,
    'Peça mais um exemplo à turma. O modelo pode produzir essas explicações sem consulta a uma fonte externa. A origem precisa de uma afirmação tende a não estar disponível em forma de registro.', [27,28,29]),
  slide('1.2.3', 'LLM e banco de dados', <Matrix columns={['Aspecto','Banco de dados','LLM isolado']} rows={[
    ['Armazenamento','Registros explícitos','Representações nos parâmetros'], ['Operação','Consulta sobre os dados','Geração probabilística'],
    ['Atualização','Alteração de registros','Treinamento ou intervenção no modelo'], ['Rastreabilidade','Origem do registro identificável','Origem da afirmação geralmente indisponível'],
    ['Garantia factual','Depende da integridade dos dados','Sem garantia intrínseca'], ['Finalidade','Armazenar e recuperar','Gerar respostas e outros conteúdos']
  ]} />, 'Use a tabela para discutir a origem de uma afirmação. Uma aplicação que exige dados verdadeiros ainda precisa avaliar a evidência e as condições de acesso.', [33,34]),
  slide('1.3', 'Três limites do LLM isolado', <Rows entries={[[ 'Conhecimento desatualizado', 'O endpoint mudou.' ], ['Conhecimento privado','A configuração interna está fora do alcance.'], ['Alucinação','O código parece válido, mas chama um método inventado.']]} />,
    'Anuncie os três limites pelos exemplos que serão explorados a seguir.', [37,38]),
  slide('1.3.1', 'Quando a API muda', <><Cutoff /><Matrix columns={['Campo','Documentação antiga','Documentação atual']} rows={[
    ['Endpoint', <code>/api/v1/orders</code>, <code>/api/v2/orders</code>], ['Autenticação','API Key','OAuth 2.0'], ['Taxa','100 req/min','500 req/min']
  ]} /></>, 'Exemplo fictício. Mostre as três trocas e faça a turma explicar por que uma resposta coerente com a versão antiga gera uma implementação incorreta no presente.', [42,45]),
  slide('1.3.2', 'A informação está em uma fonte privada', <Pair>
    <Card label="Pergunta"><Quote>Qual é o timeout do Payment Service?</Quote></Card>
    <Card label="Configuração interna · exemplo" tone="teal"><Code lines={['payment-service:', '  timeout: 5000ms']} mark={[2]} /></Card>
  </Pair>, 'O YAML fictício ilustra um valor arbitrário. Mesmo um modelo capaz não deduz a configuração específica sem acesso a uma fonte que a contenha.', [49,50,51,52]),
  slide('1.3.3', 'O método inventado parece plausível', <Pair>
    <Card label="Resposta do assistente · fictícia"><Code lines={['from company_payment_sdk import (','    PaymentClient',')','', 'client = PaymentClient(api_key="secret")','transaction = client.create_transaction(', '    amount=150.00, currency="BRL"', ')', 'transaction.enable_automatic_retry()']} mark={[9]} /></Card>
    <Card label="Conferência no SDK fictício" tone="warn"><p><code>create_transaction</code> consta na documentação do cenário.</p><p>O método <code>enable_automatic_retry()</code> foi inventado na resposta.</p></Card>
  </Pair>, 'Leia o exemplo como diagnóstico e peça que a turma localize a chamada inválida. Outras formas de alucinação incluem referências, fatos e regras de negócio inventados. Respostas plausíveis podem ser corretas ou incorretas.', [54,57,58,59,60,61]),
  slide('1.4.1', 'O que chega ao modelo na inferência', <Input />,
    'Leia da esquerda para a direita. Documentos, bancos de dados e APIs podem contribuir evidências. O prompt combina esta entrada com instruções, pergunta e histórico durante a inferência.', [67,68,69,70]),
  slide('1.4.2', 'Memória paramétrica e fonte externa', <Matrix columns={['Aspecto','Paramétrica','Não paramétrica']} rows={[
    ['Local','Pesos do modelo','Documentos, bases e APIs'],
    ['Atualização','Intervenção no modelo','Alterar a fonte'], ['Rastreabilidade','Limitada','Potencialmente elevada'],
    ['Disponibilidade','Intrínseca ao modelo','Depende de acesso e recuperação'],
    ['Dados corporativos','Somente quando aprendidos','Podem ser consultados sob autorização']
  ]} />, 'Retome o desenho da rede e dos documentos. Na inferência, a evidência recuperada passa ao contexto e pode complementar a memória do modelo.', [73,74,75]),
  slide('1.4.3', 'A mesma pergunta, com e sem evidência', undefined,
    'Comece sem contexto e peça que a turma avalie o timeout de 30 segundos e a menção a exponential backoff. Alterne para a versão 2.1 documentada. Compare as afirmações e as evidências, incluindo a exceção de estorno.', [78], 'Qual é a configuração de timeout e retry do Payment Service?', 'grounding'),
  slide('1.4.4', 'Como conferir a fundamentação', <Figure height={386} label="A pergunta e o trecho chegam ao modelo. Um vínculo tracejado indica qual evidência permite conferir a afirmação produzida.">
    <Node x={24} y={37} w={350} h={111} title="Pergunta" subtitle="Qual é o timeout?" />
    <Node x={24} y={190} w={350} h={111} title="Payment Service v2.1" subtitle="Timeout padrão de 5 s" tone="teal" />
    <Arrow d="M374 92.5 H464 V170 H560" />
    <Arrow d="M374 245.5 H464 V170" />
    <Node x={572} y={110} w={262} h={120} title="LLM" tone="dark" />
    <Arrow d="M834 170 H1018" />
    <Node x={1032} y={110} w={423} h={120} title="Resposta" subtitle="O timeout padrão é de 5 s." tone="teal" />
    <Arrow auxiliary d="M199 301 V344 H1244 V243" />
    <text x="723" y="330" textAnchor="middle" fontSize="24" fontWeight="700" fill="#0F766E">Trecho que sustenta a afirmação</text>
  </Figure>, 'Grounding é conferir se a resposta se apoia na evidência exibida. Pergunte o que ocorreria com uma fonte desatualizada e com um modelo que interpretasse indevidamente uma fonte correta.', [81,82,83]),
  slide('1.5.1', 'O modelo lê unidades chamadas tokens', <><Quote>O microsserviço de pagamentos está indisponível.</Quote>
    <div className="token-strip">{['O','micro','serv','iço','de','pagamentos','está','indis','ponível','.'].map((t,i) => <code key={i}>{t}</code>)}</div>
    <p className="study-micro">Segmentação ilustrativa. A divisão depende do tokenizador.</p></>,
    'Tokens podem ser palavras, partes de palavras, caracteres, pontuação ou outras sequências. A janela limita quantas unidades a execução comporta conforme os limites do modelo.', [90,91,92]),
  slide('1.5.1', 'Como a janela de contexto é ocupada', <><div className="window-strip" aria-label="32.000 tokens, dos quais 24.000 para documentos">
    {[1000,3000,24000,1000,3000].map((n,i) => <span key={i} className={i===2 ? 'primary' : ''} style={{width:`${n/320}%`}}>{i===2 && '24.000 · documentos'}</span>)}
    </div><Rows entries={[[ 'Instruções', '1.000 tokens' ], ['Histórico','3.000 tokens'], ['Documentos','24.000 · 75% da janela'], ['Pergunta','1.000 tokens'], ['Reserva de saída','3.000 tokens']]} active={2} /></>,
    'Some os componentes. Com janela hipotética de 32.000 tokens, a parte documental utiliza 24.000. Algumas famílias de modelos oferecem limites de entrada e saída diferentes.', [93,94,95], 'Exemplo hipotético de janela de 32.000 tokens'),
  slide('1.5.1', 'Quanto da base cabe na janela?', <Pair>
    <Card label="Base de conhecimento"><Rows entries={[[ 'APIs','180.000' ], ['Regras','250.000'], ['Arquitetura','120.000'], ['Manuais','300.000'], ['Procedimentos','150.000']]} /></Card>
    <Card label="Comparação na mesma escala"><Bars entries={[[ 'Base completa',1000000 ], ['Janela de 128K',128000], ['Janela de 32K',32000]]} unit="tokens" highlight={0} /></Card>
  </Pair>, 'Pergunte à turma se enviar a base inteira funcionaria em uma aplicação real. Mesmo antes dos outros componentes, a base corporativa hipotética excede as duas janelas ilustradas.', [96,98,99,100]),
  slide('1.5.2', 'De onde vem o custo da consulta', <><div className="equation"><code>Custo = T<sub>in</sub> × P<sub>in</sub> + T<sub>out</sub> × P<sub>out</sub></code></div><Pair>
    <Card label="Entrada"><p>Quantidade de tokens enviados × preço por token de entrada.</p></Card>
    <Card label="Saída" tone="blue"><p>Quantidade de tokens gerados × preço por token de saída.</p></Card>
  </Pair></>, 'Introduza preço por token, ou a conversão de um preço por milhão. No próximo slide o simulador considera apenas o custo de entrada documental por 30 dias.', [103,105,107,108]),
  slide('1.5.2', 'O custo de enviar contexto a cada consulta', undefined,
    'Parta do cenário de 100.000 tokens, 2.000 selecionados, 1.000 consultas/dia e US$ 2 por milhão. Peça para estimar o efeito de variar um controle. Compare total e economia no mês.', [110,111], 'Estimativa da entrada documental em 30 dias', 'cost'),
  slide('1.5.3', 'O tempo até o primeiro token', <Latency />,
    'Defina prefill como processamento da entrada e preparação das representações; decode como geração autorregressiva. A entrada maior pode ampliar o prefill e afetar o TTFT, a experiência e a concorrência. As larguras são conceituais.', [114,115,116,117,118]),
  slide('1.5.4', 'Seis documentos. Uma evidência de timeout.', <><Quote>Qual é o timeout do microsserviço de pagamentos?</Quote><Rows entries={[
    ['Recursos humanos','Férias e benefícios'], ['Estoque','Timeout de 15 segundos'], ['Payment Service','Timeout de 5 segundos'],
    ['Logística','Timeout de 30 segundos'], ['Identidade visual','Cores e tipografia'], ['API de clientes','Timeout de 10 segundos']
  ]} active={2} /></>, 'Peça que localizem o documento certo. Os timeouts de estoque, logística e API de clientes são bons exemplos de ruído parecido com a evidência necessária.', [122,124,125,126]),
  { ...slide('1.5.5', 'Lost in the Middle', <Position />,
    'Alterne entre início, meio e fim. O mesmo trecho muda de posição. Liu e colegas observaram queda no meio em diversos experimentos. A curva da tela é qualitativa e o efeito depende do modelo, da tarefa e da composição.', [130,133,136,162], 'Mesmos documentos, evidência em posições diferentes'),
    reference: { label: 'Liu et al. · TACL 2024', url: 'https://aclanthology.org/2024.tacl-1.9/' } },
  { ...slide('1.5.5', 'A posição alterou a acurácia no estudo', <PublishedPositions />,
    'Aqui os pontos foram lidos visualmente de forma aproximada do gráfico usado como referência. O controle sem documentos de 56,1% está na Tabela 1 de Liu et al. O perfil vale para esta tarefa de perguntas e respostas e esta configuração; não o generalize a todos os modelos.', [130,132,162], 'GPT-3.5-turbo-0613 · 20 documentos recuperados · cerca de 4 mil tokens'),
    reference: { label: 'Adaptado de Liu et al. · fig. 5 e tabela 1', url: 'https://aclanthology.org/2024.tacl-1.9.pdf#page=5' } },
  slide('1.5.6', 'O que uma janela maior resolve?', <Rows entries={[
    ['Capacidade','Comporta mais tokens, até o novo limite'], ['Atualização e acesso','Dependem de fontes atuais e autorizadas'],
    ['Custo e latência','Dependem também do volume enviado e processado'], ['Ruído e conflito','Dependem da seleção e da qualidade das fontes'],
    ['Posição da evidência','Depende do comportamento do modelo e da organização do contexto']
  ]} />, 'Recupere cada limitação. Contexto direto pode fazer sentido quando o material já está disponível e cabe confortavelmente. Para a base inteira, ainda é preciso selecionar o material.', [141,142,143]),
  slide('1.6', 'Qual informação deve chegar ao LLM?', <Tracks>
    <Track label="Modelo isolado" steps={['Pergunta','LLM','Resposta']} />
    <Track label="Envio da base inteira" steps={['Pergunta + toda a base','LLM','Resposta']} />
    <Track label="Recuperação seletiva" steps={['Pergunta + base','Seleção de trechos','LLM + evidências','Resposta fundamentada']} active={1} />
  </Tracks>, 'Compare as três trilhas na mesma direção. A terceira seleciona informação relevante e separa recuperação de geração. Pergunte à turma onde a mudança acontece. No próximo módulo, nomeie e decomponha o padrão RAG.', [147,150,152,156,159,164]),
];
