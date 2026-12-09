import {
  ArrowRight, BookOpen, BrainCircuit, Code2, Database, Files, FileText, History, Layers, ListFilter,
  ListChecks, Network, PanelsTopLeft, ScanText, Search, ShieldCheck, SlidersHorizontal,
  TextCursor, UserRound, Wrench,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Autoregression, ContextTradeoff, TrainAndInfer } from './Diagrams';
import { TokenLab } from './Labs';
import { Bars, Columns, Flow, Items, Matrix, Note, Panel, Quote } from './Primitives';
import type { CoursePage } from './types';

export const moduleOneSource = 'http://localhost:5173/gravacao/capitulo-1';
export const moduleOneLessons = [
  ['1.1','O que é um Large Language Model','Do treinamento à geração: parâmetros, tokens, atenção e escolha da próxima continuação.',BrainCircuit,'1-1-o-que-e-um-large-language-model'],
  ['1.2','Janela de contexto','O que entra na chamada, quanto cabe e como a seleção do contexto afeta a resposta.',PanelsTopLeft,'/capitulo-1#1-3-janela-de-contexto'],
  ['1.3','Principais limitações de LLMs','Acesso à informação, limites da chamada e confiança na resposta.',ShieldCheck,'/capitulo-1#1-6-principais-limitacoes-de-llms'],
] as const;

const studyAnchors: Record<string, string> = {
  '1.1.2': '1-1-1-treinamento-e-inferencia',
  '1.1.3': '1-1-2-tokens-e-tokenizacao',
  '1.1.5': '1-1-3-predicao-do-proximo-token',
  '1.1.6': '1-1-3-predicao-do-proximo-token',
  '1.1.7': '1-1-3-predicao-do-proximo-token',
};

function page(section: string, title: string, accent: string, body: ReactNode, notes: string, lead?: string, sourceAnchor = studyAnchors[section]): CoursePage {
  const lesson = moduleOneLessons.find(([s]) => section === s || section.startsWith(s + '.'));
  const anchor = lesson?.[4];
  const source = new URL(anchor?.startsWith('/') ? anchor : anchor ? '#' + anchor : '', moduleOneSource);
  if (sourceAnchor) source.hash += '/' + sourceAnchor;
  return { module: 1, section, lesson: lesson && [lesson[0], lesson[1]], title, accent, body, notes, lead, source: source.href };
}

const tokenCandidates = [['Brasília',92],['São',3],['Rio',2],['uma',1],['outros',2]] as const;

const sample = [['pronto',40],['disponível',30],['completo',15],['atualizado',10],['revisado',5]] as const;
const attentionTokens = ['A', 'capital', 'do', 'Brasil'];
const budget = [
  ['Instruções',1500],['Histórico',4000],['Pergunta e outros',500],['Evidências',8000],['Reserva de saída',2000],
] as const;

export const moduleOne: CoursePage[] = [
  page('1.1','O que é um Large Language Model?','Large Language Model?',<>
    <Quote>“A capital do Brasil é…” → “Brasília”</Quote>
    <Columns>
      <Panel icon={BookOpen} title="Processamento de Linguagem Natural">
        <p>Área que estuda como computadores processam, interpretam e geram linguagem humana.</p>
        <p>Em “sentou no banco” e “depositou no banco”, o contexto muda a interpretação.</p>
      </Panel>
      <Panel icon={BrainCircuit} title="Modelo de linguagem" tone="teal">
        <p>Aprende padrões e estima probabilidades de sequências de tokens.</p>
        <p>“O funcionário devolveu o notebook” segue um padrão mais comum que “O notebook devolveu o funcionário”.</p>
      </Panel>
    </Columns>
    <Note>O mesmo LLM pode traduzir, resumir, gerar código e responder perguntas conforme a instrução e o contexto.</Note>
  </>,'Abra com “A capital do Brasil é…”. Contraste uma continuação familiar com a pergunta sobre a política interna. Introduza ambiguidade, pronomes, sinônimos, negação, referências e variantes de linguagem com os exemplos do material de estudo.',
    'Um LLM é um modelo de linguagem de grande escala, normalmente baseado em redes neurais profundas e treinado em grandes volumes de dados.'),
  page('1.1.1','Dados, parâmetros e computação','parâmetros e computação',<>
    <Columns columns={3}>
      <Panel icon={Database} title="Dados"><p>Volume, diversidade e qualidade das informações usadas para treinar.</p></Panel>
      <Panel icon={SlidersHorizontal} title="Parâmetros" tone="teal"><p>Valores internos aprendidos, como pesos e vieses, que transformam a entrada.</p></Panel>
      <Panel icon={Code2} title="Computação"><p>Recursos para treinar e executar o modelo.</p></Panel>
    </Columns>
    <div className="e-m1-equation">
      <div><strong>Operação linear ilustrativa</strong><br/>Entradas <code>x₁ = 2</code> e <code>x₂ = 3</code> · viés <code>b = 0</code></div>
      <div><code>y = w₁x₁ + w₂x₂ + b</code><br/><code>2 × 0,8 + 3 × 0,3 = 2,50</code></div>
    </div>
    <Matrix headers={['Configuração','Exemplos','Como muda']} rows={[
      ['Parâmetros','Pesos e vieses','Ajustados pela otimização'],
      ['Hiperparâmetros','Taxa de aprendizado, camadas','Definidos na arquitetura ou no treinamento'],
    ]}/>
    <Note>Os pesos codificam padrões de forma distribuída. A escala, por si só, não determina qualidade.</Note>
  </>,'Não há corte universal de parâmetros para chamar um modelo de LLM. Mantenha as entradas e altere um peso no exemplo oralmente. Diferencie hiperparâmetros de treinamento dos controles de geração, como temperature e Top-P.'),
  page('1.1.2','Treinamento e inferência','inferência',<><TrainAndInfer/><Note><strong>Treinamento</strong> ajusta pesos usando dados e um objetivo de aprendizado. <strong>Inferência</strong> usa o modelo treinado e mantém seus pesos fixos no uso convencional.</Note></>,
    'Compare as duas faixas. Uma política de cinco dias úteis fornecida no prompt pode orientar a resposta enquanto estiver disponível no contexto. RAG explora essa propriedade durante a inferência.'),
  page('1.1.2','Como o modelo aprende a continuar um texto?','continuar um texto?',<>
    <div className="e-m1-learning">
      <Matrix headers={['Texto disponível','Próximo token esperado']} rows={[
        ['A','capital'],['A capital do','Brasil'],['A capital do Brasil','é'],['A capital do Brasil é','Brasília'],
      ]}/>
      <Panel icon={BrainCircuit} title="Aprendizado autossupervisionado" tone="teal">
        <p>O próprio texto fornece o alvo. O treino compara previsão e alvo, calcula a perda e ajusta os pesos.</p>
        <p>Exemplo hipotético para “Brasília” · <strong>10% → 92%</strong><br/>Perda do token · <strong>2,303 → 0,083</strong></p>
      </Panel>
    </div>
    <Flow label="Exemplo de desenvolvimento de um assistente" steps={[
      {icon:BookOpen,title:'Pré-treinamento',description:'Aprende padrões gerais prevendo tokens.'},
      {icon:ListChecks,title:'Ajuste supervisionado (SFT)',description:'Treina o seguimento de instruções.'},
      {icon:SlidersHorizontal,title:'Preferências',description:'Favorece respostas adequadas. Exemplos: RLHF e DPO.',tone:'teal'},
    ]}/>
    <Note>Exemplos simplificados. As etapas de treinamento variam conforme o modelo.</Note>
  </>,'Os pares usam prefixos da própria frase. A máscara causal permite treinar várias posições em paralelo sem consultar o futuro. Perda de entropia cruzada para um token correto: −ln p. A retropropagação calcula gradientes e o otimizador ajusta os pesos. Compare a instrução “Explique o que é RAG” em um modelo base e um modelo ajustado.'),
  page('1.1.3','Como o texto vira tokens','vira tokens',<>
    <div className="e-tokenization"><Quote>processamento de linguagem</Quote><ArrowRight size={42} aria-hidden/><div>{['process','amento',' de',' linguagem'].map(value=><code key={value}>{JSON.stringify(value)}</code>)}<span>Exemplo ilustrativo · os espaços fazem parte dos tokens</span></div></div>
    <Columns>
      <Panel icon={ScanText} title="O tokenizer" tone="teal"><p>Divide o texto em tokens e associa cada um a um ID do vocabulário.</p><p><strong>3 palavras, 4 tokens</strong> nesta divisão ilustrativa.</p></Panel>
      <Panel icon={TextCursor} title="O que pode ser um token?"><div className="e-terms">{['Palavra inteira','Trecho de palavra','Pontuação','Espaço ou sequência de caracteres','Símbolo','Parte de código'].map(t=><span key={t}>{t}</span>)}</div></Panel>
    </Columns>
    <Note>Subpalavras permitem reutilizar partes do vocabulário. Em RAG, conte tokens com o tokenizer adequado ao modelo.</Note>
  </>,'Mostre o espaço antes de “de” e “linguagem”. Use program + ar / ador / ação para ilustrar reutilização. BPE, WordPiece, Unigram e byte-level são aprofundamentos. Retome a relevância prática para chunks, evidências, janela e preço.'),
  page('1.1.3','Do token à representação vetorial','representação vetorial',<>
    <Flow label="Do texto à entrada vetorial da rede" steps={[
      {icon:TextCursor,title:'Token',description:'“process” · Unidade textual'},
      {icon:ListChecks,title:'Token ID',description:'1842 · Identificador no vocabulário'},
      {icon:Layers,title:'Token embedding',description:'[0,12; −0,83; 0,29; …] · Coordenadas aprendidas',tone:'teal'},
    ]}/>
    <Columns>
      <Panel icon={Search} title="Embedding para recuperação"><p>Representa consultas ou trechos para compará-los na busca. O módulo 4 detalha esse uso.</p></Panel>
      <Panel icon={FileText} title="Tokens especiais"><p>Podem marcar início, fim (EOS), preenchimento (PAD), papéis de conversa ou separadores.</p></Panel>
    </Columns>
    <Note>Divisão, ID e vetor ilustrativos. A distância entre IDs não mede semelhança.</Note>
  </>,'Mostre a sequência de IDs fictícios [1842, 973, 45, 6721]. A rede consulta o vetor associado a cada ID e processa as representações na sequência. Um embedding de documento tem outra função. BOS marca início quando usado. Os marcadores podem consumir contexto.'),
  page('1.1.4','Como a atenção usa o contexto?','usa o contexto?',<>
    <div className="e-m1-learning">
      <Panel icon={Network} title="Self-attention">
        <p>Combina representações da mesma sequência. A consulta (<strong>Q</strong>) e as chaves (<strong>K</strong>) definem pesos para combinar valores (<strong>V</strong>).</p>
        <p>Em “O funcionário depositou no banco”, o verbo anterior ajuda a interpretar “banco”.</p>
      </Panel>
      <Panel icon={ListChecks} title="Máscara de atenção causal" tone="teal">
        <div className="e-m1-causal"><Matrix headers={['Posição', ...attentionTokens]} rows={attentionTokens.map((word,i)=>[word,...attentionTokens.map((token,j)=>
          <span key={token} className={j<=i?'allowed':'blocked'} aria-label={j<=i?'Permitido':'Bloqueado'}>{j<=i?'✓':'—'}</span>)])}/></div>
        <p className="e-secondary">✓ Posição acessível · — Posição futura bloqueada</p>
      </Panel>
    </div>
    <div className="e-m1-variants"><span><strong>Encoder-only</strong> · Representação</span><span><strong>Decoder-only</strong> · Geração causal</span><span><strong>Encoder-decoder</strong> · Entrada e saída</span></div>
    <Note>A atenção combina informações disponíveis na sequência. O retrieval do RAG busca evidências em fontes externas.</Note>
  </>,'Apresente o Transformer de Vaswani et al. (2017). A rede aplica atenção e operações feed-forward em camadas, com normalização e conexões residuais. Em um modelo causal, uma posição usa a própria posição e as anteriores. A matriz indica acesso, não intensidade. No aprofundamento, use softmax(QKᵀ/√dₖ)V e explique o fator de escala.',
    'Transformer é uma arquitetura neural que usa atenção para construir representações contextualizadas.'),
  page('1.1.5','Como o LLM prevê o próximo token','próximo token',<>
    <Quote>A capital do Brasil é</Quote>
    <Columns>
      <Panel icon={ListChecks} title="Possíveis continuações" tone="teal"><Bars values={tokenCandidates}/></Panel>
      <Panel icon={BrainCircuit} title="Previsão condicionada">
        <p><code>P(tₙ₊₁ | t₁, …, tₙ)</code></p>
        <p>O modelo estima uma distribuição. A estratégia de geração escolhe o próximo token.</p>
      </Panel>
    </Columns>
    <Note>Distribuição ilustrativa. 92% mede a probabilidade de uma continuação nessa sequência. A correção factual exige uma referência.</Note>
  </>,'Compare a pergunta real sobre o Brasil com a mesma pergunta dentro de uma história fictícia em que a capital foi transferida para Recife. A probabilidade do token é condicionada ao contexto. “Outros” agrupa os candidatos não listados.'),
  page('1.1.5','Logits e softmax','softmax',<>
    <div className="e-m1-learning">
      <Matrix headers={['Token','Logit','Probabilidade']} rows={[
        ['Brasília','4,0','91,05%'],['São','1,0','4,53%'],['Rio','0,5','2,75%'],['uma','0,0','1,67%'],
      ]}/>
      <Panel icon={SlidersHorizontal} title="Softmax" tone="teal">
        <p>Transforma pontuações em probabilidades que somam 100%.</p>
        <div className="e-m1-formula" aria-label="Probabilidade do token i é a exponencial do logit i dividida pela soma das exponenciais de todos os logits.">
          <span>P(t<sub>i</sub>) =</span><span className="e-m1-fraction"><span>exp(z<sub>i</sub>)</span><span>∑<sub>j</sub> exp(z<sub>j</sub>)</span></span>
        </div>
        <p><code>zᵢ</code> é a pontuação do token <em>i</em>.</p>
      </Panel>
    </div>
    <Note>Vocabulário fictício de quatro tokens. Os valores são calculados para esses logits, independentemente do exemplo anterior.</Note>
  </>,'Mostre que logits podem ser negativos e não precisam somar 1. A normalização percorre todo o vocabulário. Na implementação Python, subtrair o maior logit antes de calcular as exponenciais evita problemas numéricos e conserva a distribuição.',
    'Logits são as pontuações produzidas pela camada de saída antes da conversão em probabilidades.'),
  page('1.1.6','Como a geração escolhe o próximo token?','escolhe o próximo token?',<>
    <Columns>
      <Panel icon={ListChecks} title="Greedy · escolhe o maior" tone="teal"><p>Seleciona o token mais provável em cada passo. Com 92% para Brasília, escolhe “Brasília”.</p></Panel>
      <Panel icon={Network} title="Sampling · sorteia com pesos"><p>Para “O relatório está…”, “pronto” tem 50% de chance, “disponível” 25%, “completo” 15% e “atualizado” 10%.</p></Panel>
    </Columns>
    <Matrix headers={['Temperature','Efeito na distribuição','Brasília no vocabulário de 4 tokens']} rows={[
      ['0,5','Mais concentrada','99,63%'],['1,0','Preserva a distribuição','91,05%'],['2,0','Mais espalhada','65,26%'],
    ]}/>
    <Note>Temperature divide os logits por T &gt; 0 antes do softmax. Os pesos do modelo permanecem fixos e a correção factual depende de evidências.</Note>
  </>,'Na amostragem do relatório, “completo” tem 15% e “atualizado”, 10%. Nos quatro logits do slide anterior, variar T mostra o efeito sem mudar o modelo. Algumas APIs convencionam temperature = 0 como modo determinístico, fora da fórmula que divide por T. Se o candidato incorreto tiver o maior logit, reduzir T pode favorecê-lo.'),
  page('1.1.6','Top-K e Top-P na geração','Top-P na geração',<>
    <div className="e-m1-learning">
      <Matrix headers={['Token','Original','Top-K = 3','Top-P = 0,70']} rows={sample.map(([token,p],i)=>[
        token,p+'%',i<3?<strong>{(p/85).toLocaleString('pt-BR',{style:'percent',maximumFractionDigits:2})}</strong>:'—',
        i<2?<strong>{(p/70).toLocaleString('pt-BR',{style:'percent',maximumFractionDigits:2})}</strong>:'—',
      ])}/>
      <Panel icon={ListFilter} title="Dois critérios de corte" tone="teal">
        <p><strong>Top-K</strong> mantém os três primeiros. Soma antes da renormalização · 85%.</p>
        <p><strong>Top-P</strong> mantém o menor prefixo cuja soma alcança o limite. 40% + 30% = 70%.</p>
        <p>Depois do corte, as probabilidades mantidas são reescaladas para somar 100%.</p>
      </Panel>
    </div>
    <Note>Exemplo hipotético. Na geração, Top-K limita tokens candidatos. No módulo 5, limita resultados recuperados.</Note>
  </>,'Divida 40% por 85% no Top-K e por 70% no Top-P. A quantidade de tokens em Top-P depende da concentração da distribuição. Temperature e filtros podem ser combinados conforme a implementação.',
    'Com os mesmos candidatos para “O relatório está…”, Top-K fixa uma quantidade e Top-P usa a probabilidade acumulada.'),
  page('1.1.7','Cada token gerado entra no contexto','entra no contexto',<><Autoregression/><Note>Paradas possíveis · EOS, limite de saída, fim de turno, sequência de parada ou interrupção. Um ponto final pode anteceder outra frase.</Note></>,
    'Percorra a seta de retorno. A probabilidade da sequência é o produto das probabilidades condicionais de cada token dado o prompt e os anteriores. Mudando a primeira seleção, muda-se o contexto da próxima previsão.',
    'Na geração autorregressiva, cada token novo é condicionado ao prompt e aos tokens já gerados.'),
  page('1.1.7','Gere uma resposta token a token','token a token',<TokenLab/>,
    'Demonstração predefinida. Avance e mostre a sequência corrente, a distribuição correspondente e como o token selecionado condiciona a próxima previsão.'),
  page('1.1.7','Prefill, decode e KV Cache','decode e KV Cache',<>
    <Flow label="Fases de inferência de um modelo autorregressivo" steps={[
      {icon:Files,title:'Prompt',description:'Instruções, histórico, evidências e pergunta'},
      {icon:BrainCircuit,title:'Prefill',description:'Processamento inicial dos tokens da entrada'},
      {icon:TextCursor,title:'Decode',description:'Geração sequencial de novos tokens',tone:'teal'},
    ]}/>
    <Columns>
      <Panel icon={Layers} title="KV Cache"><p>Reutiliza estados de atenção (Key e Value) dos tokens anteriores. Reduz recomputação e ocupa memória.</p></Panel>
      <Panel icon={SlidersHorizontal} title="Como medir"><p><strong>TTFT</strong> é o tempo até o primeiro token chegar. <strong>Tokens/s</strong> mede o ritmo da saída depois que ela começa.</p></Panel>
    </Columns>
    <Note>Prompts grandes afetam o prefill. Respostas longas estendem o decode. TTFT também pode incluir busca, filas e rede.</Note>
  </>,'Imagine quatro passos: no passo 4 reutilizam-se as representações K/V dos tokens 1 a 3 e calculam-se as do novo token. Diferencie esse cache temporário de histórico persistente e memória externa. O cache otimiza inferência e não é treinamento.'),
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
    <Note>Prompt é a entrada preparada. Contexto é o que está disponível ao modelo. Janela é a capacidade, medida em tokens.</Note>
  </>,'Percorra as oito fontes. Diferencie a capacidade contextual de quantidade de pesos, volume de treinamento e quantidade de documentos ou mensagens armazenados.',
    'A janela de contexto é o limite de tokens que o modelo consegue considerar em uma chamada.','1-3-1-o-que-pode-entrar-no-contexto'),
  page('1.2.2','Como distribuir o orçamento de tokens?','orçamento de tokens?',<>
    <div className="e-m1-budget">
      <div aria-hidden className="e-m1-budget-bar">{budget.map(([label,n])=><span key={label} style={{flex:n}}/>)}</div>
      <dl>{budget.map(([label,n])=><div key={label}><dt>{label}</dt><dd>{n.toLocaleString('pt-BR')} tokens</dd></div>)}</dl>
    </div>
    <div className="e-m1-equation">
      <div><strong>Entrada disponível</strong><br/><code>16.000 − 2.000 = 14.000</code></div>
      <div><strong>Orçamento de evidências</strong><br/><code>14.000 − 1.500 − 4.000 − 500 = 8.000</code></div>
    </div>
    <Note>Ao exceder os limites, a aplicação pode rejeitar, truncar, resumir ou selecionar conteúdo. Cada corte pode remover informação necessária.</Note>
  </>,'Exemplo hipotético de janela combinada. Alguns serviços também definem limites separados de entrada e saída. O orçamento de 8.000 tokens comportaria aproximadamente 20 chunks de 400 antes de incluir outros custos de formatação. A fórmula geral subtrai as reservas de todos os demais componentes.',
    'Exemplo hipotético · Janela total de 16.000 tokens com reserva de 2.000 para a resposta.'),
  page('1.2.3','Qual histórico chega ao modelo?','chega ao modelo?',<>
    <div className="e-history-flow"><Flow label="Do histórico salvo ao contexto da chamada" steps={[
      {icon:History,title:'Histórico salvo',description:'A aplicação mantém oito mensagens.'},
      {icon:ListChecks,title:'Mensagens selecionadas',description:'A aplicação reenvia as mensagens 6, 7 e 8.'},
      {icon:PanelsTopLeft,title:'Contexto da chamada',description:'Instruções + mensagens 6, 7 e 8 + nova pergunta.',tone:'teal'},
    ]}/></div>
    <Columns>
      <Panel icon={History} title="“Qual era mesmo o prazo?”"><p>Se a política for reenviada ou recuperada, o modelo pode usar “cinco dias úteis”. Sem a evidência, deve sinalizar a limitação.</p></Panel>
      <Panel icon={Database} title="Estratégias de seleção"><p>Mensagens recentes, resumo, busca por relevância e memória estruturada podem ser combinados.</p></Panel>
    </Columns>
    <Note>O histórico fica na aplicação. Salvar ou reenviar uma mensagem mantém fixos os pesos do modelo.</Note>
  </>,'A aplicação pode combinar histórico recente com um trecho recuperado da memória externa. Use o exemplo auxiliar do projeto Atlas se quiser repetir o raciocínio. Uma política de devolução e uma preferência persistida são registros externos, enquanto a janela vale para a chamada. KV Cache reaproveita estados de atenção.',
    'O contexto disponível ao LLM depende de quais informações a aplicação inclui na chamada.','1-3-3-janela-de-contexto-e-historico-de-conversa'),
  page('1.2.4','Impacto do contexto em custo, latência e qualidade','custo, latência e qualidade',<>
    <ContextTradeoff/>
    <div className="e-m1-variants">
      <span><strong>Custo hipotético</strong> · 10 mil tokens de entrada a US$ 2/milhão + mil de saída a US$ 8/milhão = <strong>US$ 0,028</strong>.</span>
      <span><strong>Latência ilustrativa</strong> · Com a mesma saída de 300 tokens, entradas de 1, 8 e 16 mil tokens levam 1,2, 1,8 e 2,8 s no exemplo.</span>
    </div>
    <Note>Selecione contexto relevante e suficiente. Considere os custos e a latência da recuperação e da geração.</Note>
  </>,'Calcule custo de entrada e saída separadamente: US$ 0,020 e US$ 0,008. A atenção densa pode ter custo quadrático na extensão da sequência, sem implicar a mesma relação na latência total. Os preços e tempos são fictícios.',
    undefined,'1-3-5-impacto-do-contexto-em-custo-latencia-e-qualidade'),
  page('1.2.4','Quando mais contexto piora a resposta?','piora a resposta?',<>
    <Quote>Qual é o prazo de devolução de equipamentos após o desligamento?</Quote>
    <Columns columns={3}>
      <Panel icon={FileText} title="Insuficiente"><p>“Devolva os equipamentos após o desligamento.”</p><p>O trecho não informa o prazo.</p></Panel>
      <Panel icon={ShieldCheck} title="Suficiente" tone="teal"><p>“Devolva em até <strong>cinco dias úteis</strong> após o encerramento do vínculo.”</p><p>Preserva valor, unidade e condição.</p></Panel>
      <Panel icon={Files} title="Com ruído" tone="warn"><p>Política correta misturada a viagens, férias e versões antigas.</p><p>Informação irrelevante ou conflitante compete com a evidência.</p></Panel>
    </Columns>
    <div className="e-m1-equation"><strong>Lost in the Middle</strong><span>Liu et al. (2024) observaram desempenho menor com evidências no meio de contextos longos em algumas tarefas.</span></div>
    <Note>Contexto suficiente preserva as condições necessárias à resposta, incluindo unidades e exceções.</Note>
  </>,'Explique a observação de Liu et al. (2024) a partir da posição das evidências. Distinga ausência de informação, excesso de ruído e pertinência da fonte. Uma janela extensa comporta mais tokens, mas isso não implica aproveitamento uniforme.',
    undefined,'1-3-5-impacto-do-contexto-em-custo-latencia-e-qualidade'),
  page('1.3','Sete limitações de LLMs na prática','na prática',<>
    <Columns columns={3}>
      <Panel icon={Database} title="Acesso à informação">
        <p><strong>Conhecimento desatualizado</strong><br/><em>Data cutoff</em> é o corte temporal dos dados de uma etapa de treino.</p>
        <p><strong>Dados privados</strong><br/>O modelo depende de acesso autorizado às fontes internas.</p>
      </Panel>
      <Panel icon={PanelsTopLeft} title="Limites da chamada">
        <p><strong>Contexto limitado</strong><br/>Toda a coleção pode exceder a janela.</p>
        <p><strong>Custo</strong><br/>Mais tokens podem elevar o consumo.</p>
        <p><strong>Latência</strong><br/>Preparar e gerar sequências leva tempo.</p>
      </Panel>
      <Panel icon={ShieldCheck} title="Confiança na resposta" tone="teal">
        <p><strong>Alucinação</strong><br/>A resposta pode conter fatos incorretos ou afirmações sem suporte.</p>
        <p><strong>Rastreabilidade</strong><br/>É preciso identificar a fonte e verificar se ela sustenta a resposta.</p>
      </Panel>
    </Columns>
    <Note>Um corte de treino hipotético em dez/2024 deixa uma política de mar/2025 fora daquele conjunto de dados. É possível fornecer a política durante a inferência.</Note>
  </>,'A data de corte não garante conhecer tudo o que precede a data e não limita fontes externas. Compare versões da política. Para confiança, use a resposta hipotética de 30 dias corridos e artigo inexistente diante da política vigente de cinco dias úteis. Uma fonte citada também precisa ser válida e aplicável.'),
  page('1.3','Como essas limitações motivam o RAG?','motivam o RAG?',<>
    <Matrix headers={['Limitação','Contribuição possível da recuperação']} rows={[
      ['Conhecimento desatualizado','Encontrar a versão vigente da política.'],
      ['Dados privados','Recuperar informações de fontes autorizadas.'],
      ['Contexto limitado','Selecionar evidências que caibam na janela.'],
      ['Custo','Controlar o volume enviado ao modelo, considerando o custo da busca.'],
      ['Latência','Reduzir trabalho no prompt, considerando o tempo da recuperação.'],
      ['Alucinação','Fundamentar a resposta em evidências recuperadas.'],
      ['Rastreabilidade','Preservar documento, seção e versão das evidências.'],
    ]}/>
    <Note>Exemplo fictício · A política vigente <code>RH-OFFBOARDING-04</code> indica cinco dias úteis após o fim do vínculo. O módulo 2 mostra como ela chega à resposta.</Note>
  </>,'Retome a pergunta inicial. O LLM usa a fonte na inferência sem retreinar os pesos. O sistema ainda precisa localizar a referência válida, selecionar o trecho e preservar o sentido na geração. A busca acrescenta custo e latência, e uma citação não garante fundamentação.'),
];
