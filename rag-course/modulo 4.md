# **Módulo 4 — Estratégias de recuperação de informações**

**Duração:** 20 minutos\
**Público-alvo:** Desenvolvedores de software pleno e sênior\
**Objetivo:** Compreender os principais mecanismos de recuperação de informações utilizados em aplicações RAG, suas diferenças, limitações e critérios de utilização.

No módulo anterior, aprendemos a transformar documentos em chunks, enriquecer esses fragmentos com metadados e representar suas características semânticas por meio de embeddings.

Agora, vamos estudar como utilizar essas informações para encontrar os conteúdos relevantes para uma determinada consulta.

A questão central deste módulo é:

> Diante de milhares de chunks armazenados, como identificar quais deles contêm as informações necessárias para responder à pergunta do usuário?

## **Distribuição do tempo**

| Seção                                        | Duração    |
| -------------------------------------------- | ---------- |
| 4.1. Introdução à recuperação de informações | 2 min      |
| 4.2. Busca lexical (BM25)                    | 5 min      |
| 4.3. Busca semântica (Dense Retrieval)       | 4 min      |
| 4.4. Hybrid Search                           | 5 min      |
| 4.5. Top-K e filtros por metadados           | 4 min      |
| **Total**                                    | **20 min** |

# **4.1. Introdução à recuperação de informações**

## **4.1.1. Information Retrieval**

Information Retrieval (IR), ou Recuperação de Informações, é uma área da computação dedicada à identificação de informações relevantes para uma necessidade expressa pelo usuário.

Mecanismos de busca na internet, sistemas de pesquisa corporativa e ferramentas de pesquisa documental utilizam técnicas de recuperação de informações.

No contexto de RAG, a recuperação é responsável por identificar quais documentos ou fragmentos poderão fundamentar a resposta produzida pelo LLM.

### **Recuperação dentro da arquitetura RAG**

Formalmente, podemos representar o Retriever como uma função que recebe uma consulta \\(q\\), um conjunto de documentos \\(D\\) e retorna uma lista ordenada de documentos candidatos.

\\[ Retriever(q,D)\rightarrow[d_1,d_2,\ldots,d_k] \\]

Essa ordenação é chamada de **ranking de relevância**.

É importante compreender que o Retriever não determina necessariamente quais documentos são verdadeiros ou suficientes para responder à pergunta. Ele procura identificar os documentos potencialmente relevantes segundo seus critérios de busca.

## **4.1.2. Base de conhecimento utilizada nos exemplos**

Continuaremos utilizando a documentação técnica fictícia do Payment Service.

Para este módulo, considere os seguintes chunks indexados:

D1

**Política de tentativas**

Payment Service: são permitidas até 3 tentativas em caso de falhas transitórias.

Versão: 2.1

D2

**Intervalo entre tentativas**

Payment Service: intervalo entre tentativas de 2 segundos.

Versão: 2.1

D3

**Operações de estorno**

Payment Service: operações de estorno não possuem retry automático.

Versão: 2.1

D4

**Timeout**

Payment Service: timeout de 5 segundos.

Versão: 2.1

D5

**Código de erro PAY-042**

Payment Service: erro PAY-042 indica falha de autenticação no provedor.

Versão: 2.1

D6

**Código de erro PAY-043**

Payment Service: erro PAY-043 indica credencial expirada no provedor.

Versão: 2.1

D7

**Política antiga de retry**

Payment Service: retry de até 5 tentativas.

Versão: 1.0

D8

**Política de retry do Inventory Service**

Inventory Service: retry de até 4 tentativas.

Versão: 2.1

Essa base foi construída para evidenciar diferentes problemas de recuperação: sinônimos, termos técnicos, códigos exatos, informações semelhantes e documentos de versões conflitantes.

# **4.2. Busca lexical (BM25)**

## **4.2.1. O que é busca lexical?**

A busca lexical (Lexical Search) é uma abordagem de recuperação baseada na correspondência entre os termos presentes na consulta e os termos presentes nos documentos.

Por exemplo:

CONSULTA

## **Payment Service timeout**

DOCUMENTOS

**Documento A**

O Payment Service possui timeout de 5 segundos.

Correspondência dos três termos.

**Documento B**

O Inventory Service possui timeout de 15 segundos.

Correspondência parcial dos termos.

**Documento C**

O procedimento de recuperação de senha exige validação por e-mail.

Nenhuma correspondência direta.

Nesse exemplo, o Documento A tende a possuir maior relevância lexical.

Dependendo do mecanismo utilizado, a busca também pode aplicar normalização, stemming, tratamento de sinônimos e outras operações sobre os termos.

Portanto, busca lexical não é simplesmente executar um `contains()` sobre uma string.

## **4.2.2. Índice invertido (Inverted Index)**

Para pesquisar eficientemente em milhares ou milhões de documentos, mecanismos tradicionais de busca frequentemente utilizam uma estrutura chamada **índice invertido**.

Em vez de percorrer todos os documentos para descobrir quais contêm determinada palavra, o índice mantém um mapeamento dos termos para os documentos em que aparecem.

Considere três documentos:

**D1**

payment service timeout

**D2**

payment service retry

**D3**

inventory service timeout

### **Índice invertido**

payment

D1

D2

service

D1

D2

D3

timeout

D1

D3

retry

D2

inventory

D3

Ao pesquisar por `timeout`, o mecanismo pode localizar diretamente os documentos D1 e D3.

\#chatgpt-mermaid-\_r_8kt\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_8kt\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_8kt\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_8kt\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_8kt\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8kt\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_8kt\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_8kt\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_8kt\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_8kt\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_8kt\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_8kt\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8kt\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8kt\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_8kt\_ p{margin:0;}#chatgpt-mermaid-\_r_8kt\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8kt\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8kt\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8kt\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_8kt\_ .label text,#chatgpt-mermaid-\_r_8kt\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8kt\_ .node rect,#chatgpt-mermaid-\_r_8kt\_ .node circle,#chatgpt-mermaid-\_r_8kt\_ .node ellipse,#chatgpt-mermaid-\_r_8kt\_ .node polygon,#chatgpt-mermaid-\_r_8kt\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_8kt\_ .rough-node .label text,#chatgpt-mermaid-\_r_8kt\_ .node .label text,#chatgpt-mermaid-\_r_8kt\_ .image-shape .label,#chatgpt-mermaid-\_r_8kt\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_8kt\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_8kt\_ .rough-node .label,#chatgpt-mermaid-\_r_8kt\_ .node .label,#chatgpt-mermaid-\_r_8kt\_ .image-shape .label,#chatgpt-mermaid-\_r_8kt\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_8kt\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_8kt\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8kt\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8kt\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_8kt\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_8kt\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_8kt\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_8kt\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_8kt\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_8kt\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_8kt\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8kt\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8kt\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_8kt\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8kt\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_8kt\_ .icon-shape,#chatgpt-mermaid-\_r_8kt\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_8kt\_ .icon-shape p,#chatgpt-mermaid-\_r_8kt\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_8kt\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_8kt\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_8kt\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_8kt\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_8kt\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_8kt\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_8kt\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_8kt\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_8kt\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8kt\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_8kt\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_8kt\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_8kt\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8kt\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_8kt\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_8kt\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8kt\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_8kt\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_8kt\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8kt\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_8kt\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8kt\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_8kt\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_8kt\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_8kt\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_8kt\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_8kt\_ .node rect,#chatgpt-mermaid-\_r_8kt\_ .node circle,#chatgpt-mermaid-\_r_8kt\_ .node ellipse,#chatgpt-mermaid-\_r_8kt\_ .node polygon,#chatgpt-mermaid-\_r_8kt\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_8kt\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_8kt\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_8kt\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_8kt\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8kt\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Consulta textualAnálise dos termosÍndice invertidoDocumentos candidatosCálculo de relevânciaRanking

Mas localizar documentos que possuem determinados termos não é suficiente. Precisamos também determinar quais correspondências são mais relevantes.

É nesse ponto que entram algoritmos de ranking como o BM25.

## **4.2.3. O que é BM25?**

O **BM25 (Best Matching 25)**, também conhecido como Okapi BM25, é uma função de ranking utilizada para estimar a relevância de um documento em relação a uma consulta textual.

Ele considera principalmente três fatores:

**Term Frequency (TF)**

Quantas vezes o termo aparece no documento.

Termos recorrentes podem indicar relevância, mas essa contribuição possui saturação.

**Inverse Document Frequency (IDF)**

Quão raro é o termo dentro da coleção de documentos.

Termos menos frequentes na coleção tendem a contribuir mais para a relevância.

**Document Length Normalization**

Normalização baseada no tamanho do documento.

Evita favorecer indiscriminadamente textos maiores apenas porque possuem mais ocorrências dos termos.

O BM25 incorpora frequência de termos, saturação e normalização pelo comprimento do documento, sendo utilizado como função padrão de similaridade textual em mecanismos como Elasticsearch.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.elastic.co\&sz=32)

Elasticsearch Reference+1



### **Fator 1 — Term Frequency (TF)**

Imagine três documentos de tamanho equivalente.

| Documento   | Ocorrências de `retry` |
| ----------- | ---------------------- |
| Documento A | 1                      |
| Documento B | 5                      |
| Documento C | 20                     |

Em geral, a presença repetida de um termo pode aumentar a relevância lexical.

Entretanto, um documento que repete a palavra `retry` vinte vezes não é necessariamente vinte vezes mais relevante do que outro que utiliza essa palavra apenas uma vez.

O BM25 aplica uma função de saturação.

### **Saturação da frequência de termos**

Curva calculada com k₁ = 1,2, mantendo constantes o IDF e a normalização de comprimento.

Quanto maior a frequência, menor tende a ser o ganho adicional produzido por uma nova ocorrência.

### **Fator 2 — Inverse Document Frequency (IDF)**

Considere uma base hipotética com 1.000 documentos.

**service**

900 documentos

**payment**

300 documentos

**retry**

80 documentos

**PAY-042**

2 documentos

Frequência documental hipotética dos termos na coleção.

A palavra `service` aparece em 900 documentos, sendo pouco útil para distinguir um documento específico.

Por outro lado, `PAY-042` aparece em apenas dois documentos.

Consequentemente, encontrar esse código em uma consulta pode constituir um sinal lexical muito mais discriminativo.

Essa característica torna o BM25 especialmente útil em aplicações envolvendo documentação técnica, identificadores, códigos de erro e terminologia especializada.

### **Fator 3 — Normalização pelo tamanho do documento**

Imagine dois documentos:

| Documento | Tamanho        | Ocorrências de `retry` |
| --------- | -------------- | ---------------------- |
| A         | 100 palavras   | 3                      |
| B         | 2.000 palavras | 3                      |

A mesma quantidade de ocorrências pode constituir um sinal de relevância mais significativo no documento menor.

O BM25 utiliza o comprimento do documento em relação ao comprimento médio da coleção para ajustar essa contribuição.

Isso ajuda a evitar que documentos extensos sejam favorecidos apenas pela quantidade de texto que contêm.

## **4.2.4. Fórmula do BM25**

Uma formulação comum do BM25 é:

\\[ BM25(q,d)= \sum\_{t\in q} IDF(t) \frac{f(t,d)(k_1+1)} {f(t,d)+k_1\left(1-b+b\frac{|d|}{avgdl}\right)} \\]

Onde:

| Variável     | Significado                             |
| ------------ | --------------------------------------- |
| \\(q\\)      | Consulta                                |
| \\(d\\)      | Documento                               |
| \\(t\\)      | Termo da consulta                       |
| \\(f(t,d)\\) | Frequência do termo no documento        |
| \\(\|d\|\\)  | Comprimento do documento                |
| \\(avgdl\\)  | Comprimento médio dos documentos        |
| \\(k_1\\)    | Controle da saturação de frequência     |
| \\(b\\)      | Controle da normalização de comprimento |
| \\(IDF(t)\\) | Peso associado à raridade do termo      |

Uma formulação positiva frequentemente utilizada para o IDF é:

\\[ IDF(t)= \ln\left(1+ \frac{N-df(t)+0.5}{df(t)+0.5} \right) \\]

Em que \\(N\\) é a quantidade de documentos e \\(df(t)\\) é a quantidade de documentos que contêm o termo.

Não é necessário memorizar a fórmula. O objetivo é compreender como cada componente influencia o ranking.

### **Simulador interativo de BM25**

## **BM25 Playground**

Coleção de 1.000 documentos, com comprimento médio de 100 termos. Simulação da contribuição de um único termo.

Frequência no documento (TF)

**3**

Documentos que contêm o termo (DF)

**80**

Comprimento do documento

**100 termos**

Saturação — k₁

**1.2**

Normalização — b

**0.75**

IDF

# **2.520**

Fator TF ajustado

# **1.571**

Score BM25

# **3.961**

A curva representa o fator de frequência ajustado, antes da multiplicação pelo IDF. Restaurar parâmetros

Experimentos para realizar em sala:

- Aumentar a frequência do termo e observar a saturação.
- Diminuir a frequência documental e observar o aumento do IDF.
- Aumentar o comprimento do documento mantendo a frequência constante.
- Configurar `b = 0` e observar que o comprimento deixa de influenciar o score.

## **4.2.5. Exemplo de implementação em Python**

Podemos utilizar a biblioteca `rank-bm25` para experimentar a recuperação lexical sem depender de um banco vetorial.

```
pip install rank-bm25
```

```
import refrom rank_bm25 import BM25Okapidocuments = [    "Payment Service possui timeout de 5 segundos.",    "Payment Service permite até 3 tentativas.",    "Erro PAY-042 indica falha de autenticação.",    "Erro PAY-043 indica credencial expirada.",    "Inventory Service possui timeout de 15 segundos."]def tokenize(text):    return re.findall(        r"\w+(?:-\w+)*",        text.lower()    )tokenized_documents = [    tokenize(doc)    for doc in documents]bm25 = BM25Okapi(tokenized_documents)query = "PAY-042"results = bm25.get_top_n(    tokenize(query),    documents,
```

Resultado esperado:

```
['Erro PAY-042 indica falha de autenticação.']
```

O tokenizador utilizado preserva identificadores como `PAY-042`, em vez de dividi-los indiscriminadamente em diferentes termos.

Esse detalhe é particularmente importante para buscas em documentação de software.

A biblioteca utiliza uma variante própria do BM25; seus scores podem diferir dos calculados pela fórmula positiva de IDF apresentada anteriormente.

## **4.2.6. Limitações da busca lexical**

Considere a seguinte consulta:

> Quantas retentativas são permitidas?

E o seguinte documento:

> O Payment Service realiza até 3 tentativas em caso de falhas transitórias.

Os termos `retentativas` e `tentativas` possuem significados próximos, mas são lexicalmente diferentes.

Uma configuração simples de BM25 pode não estabelecer essa relação sem correspondências adicionais, stemming ou expansão de sinônimos.

**Consulta**

Retentativas

Termo pesquisado

**Documento**

Tentativas

Termo armazenado

Significados próximos, sem correspondência lexical exata.

| Pontos fortes                       | Limitações                               |
| ----------------------------------- | ---------------------------------------- |
| Códigos e identificadores exatos    | Dificuldade com paráfrases               |
| Termos técnicos específicos         | Dependência do analisador textual        |
| Baixo custo em muitos cenários      | Pode não reconhecer sinônimos            |
| Ranking relativamente interpretável | Não representa diretamente o significado |

Esse problema motiva a utilização de outra abordagem: a recuperação semântica.

# **4.3. Busca semântica (Dense Retrieval)**

## **4.3.1. O que é busca semântica?**

A busca semântica procura recuperar informações considerando o significado da consulta e dos documentos, e não apenas a correspondência entre seus termos.

Uma das principais formas de implementar essa abordagem é utilizar embeddings densos, conforme estudamos no módulo anterior.

Essa técnica é conhecida como **Dense Retrieval**.

Enquanto a busca lexical utiliza representações associadas aos termos presentes no texto, a Dense Retrieval utiliza representações vetoriais aprendidas por modelos de embeddings.

### **Busca lexical vs. busca semântica**

**Busca lexical**

Consulta

Como

recuperar

minha

senha?

Correspondência de termos

"Requisitos para criação de uma senha forte."

Possui correspondência lexical, mas não responde diretamente à pergunta.

**Busca semântica**

Mesma consulta

Como recuperar minha senha?

Comparação de embeddings

"Procedimento para redefinir credenciais esquecidas."

Semanticamente relacionado, mesmo sem compartilhar os principais termos da consulta.

Exemplos de comportamentos possíveis, não resultados de uma execução real.

A recuperação densa foi amplamente explorada em trabalhos como *Dense Passage Retrieval for Open-Domain Question Answering*, publicado em 2020 por Karpukhin e colaboradores.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://aclanthology.org\&sz=32)

aclanthology.org



## **4.3.2. Como funciona a Dense Retrieval?**

O mecanismo utiliza os embeddings gerados durante a indexação e os compara com o embedding da consulta.

O processo pode ser dividido em duas fases.

Podemos representar o processo matematicamente:

\\[ v_q=f\_{\theta}(q) \\]

\\[ v_d=f\_{\theta}(d) \\]

\\[ score(q,d)=similarity(v_q,v_d) \\]

O mecanismo retorna os documentos com maior similaridade, ou menor distância, dependendo da métrica utilizada.

Os embeddings dos documentos e da consulta precisam estar em espaços vetoriais compatíveis. A recuperação de trechos a partir de perguntas curtas é um exemplo de busca semântica assimétrica.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.sbert.net\&sz=32)

Sentence Transformers documentation+1



## **4.3.3. Exemplo visual de recuperação semântica**

Considere a consulta:

> Quantas vezes posso tentar novamente um pagamento após uma falha?

Observe como os diferentes chunks poderiam estar distribuídos em relação ao vetor dessa consulta.

### **Consulta em um espaço vetorial**

Consulta

Vizinhos próximos

Outros chunks

Representação bidimensional fictícia. Não corresponde a embeddings reais nem à projeção de um modelo específico.

Um possível resultado seria:

Ranking por similaridade de cosseno

D1

Política de tentativas

0.93

D7

Política antiga de retry

0.90

D2

Intervalo entre tentativas

0.87

D3

Operações de estorno

0.79

D4

Timeout

0.65

D5

Código de erro PAY-042

0.42

Scores hipotéticos, utilizados para demonstrar a classificação por similaridade.

Observe dois aspectos importantes:

O documento D1 foi recuperado mesmo utilizando palavras diferentes das presentes na pergunta.

Por outro lado, o documento D7 também apresenta alta similaridade, apesar de pertencer a uma versão antiga do sistema.

Isso demonstra que **similaridade semântica não é equivalente à validade factual ou temporal de uma informação**.

## **4.3.4. Implementação simplificada**

Utilizando os conceitos apresentados no módulo anterior, podemos implementar um Retriever semântico em poucas linhas.

```
from sentence_transformers import SentenceTransformerimport numpy as npmodel = SentenceTransformer(    "intfloat/multilingual-e5-small")documents = [    "O Payment Service permite até 3 tentativas.",    "O intervalo entre tentativas é de 2 segundos.",    "O timeout do serviço é de 5 segundos.",    "A recuperação de senha exige validação por e-mail."]# Executado durante a indexaçãoembeddings = model.encode(    ["passage: " + doc for doc in documents],    normalize_embeddings=True)def semantic_search(query, top_k=3):    query_embedding = model.encode(        "query: " + query,        normalize_embeddings=True
```

Não utilizamos um banco vetorial nesse exemplo.

Para uma pequena coleção de documentos, podemos comparar diretamente os vetores em memória utilizando operações matriciais.

Em aplicações de maior escala, mecanismos especializados permitem realizar essas buscas com maior eficiência.

## **4.3.5. Limitações da busca semântica**

Embora embeddings sejam úteis para representar significado, existem situações em que a correspondência exata é fundamental.

Considere:

CONSULTA

**O que significa o erro PAY-042?**

**Documento D5**\
Erro **PAY-042** indica falha de autenticação no provedor.

Código correto

**Documento D6**\
Erro **PAY-043** indica credencial expirada no provedor.

Semanticamente próximo, mas código diferente

Um modelo de embeddings pode produzir vetores próximos para esses documentos porque ambos discutem erros de autenticação relacionados ao provedor de pagamentos.

Contudo, os códigos representam condições diferentes.

Nesse cenário, uma busca lexical que preserve o identificador exato pode ser especialmente eficaz.

| Pontos fortes                        | Limitações                                      |
| ------------------------------------ | ----------------------------------------------- |
| Reconhecimento de paráfrases         | Pode confundir identificadores semelhantes      |
| Recuperação por significado          | Dependência da qualidade do modelo              |
| Relações entre conceitos             | Custo de geração de embeddings                  |
| Busca em linguagem natural           | Scores nem sempre são facilmente interpretáveis |
| Potencial de recuperação multilíngue | Similaridade não garante relevância factual     |

## **4.3.6. Busca lexical vs. Dense Retrieval**

| Característica              | BM25                             | Dense Retrieval              |
| --------------------------- | -------------------------------- | ---------------------------- |
| Base da recuperação         | Termos                           | Representações vetoriais     |
| Correspondência exata       | Forte                            | Variável                     |
| Compreensão de paráfrases   | Limitada sem recursos adicionais | Geralmente superior          |
| Identificadores e códigos   | Geralmente forte                 | Pode apresentar dificuldades |
| Dependência de modelo de IA | Não necessariamente              | Sim                          |
| Estrutura típica            | Índice invertido                 | Índice vetorial              |
| Geração de embeddings       | Não                              | Sim                          |

Não existe uma estratégia universalmente superior.

Cada abordagem captura diferentes sinais de relevância. Essa complementaridade é justamente a motivação para a busca híbrida.

# **4.4. Hybrid Search**

## **4.4.1. O que é busca híbrida?**

Hybrid Search, ou busca híbrida, é uma abordagem que combina diferentes mecanismos de recuperação de informações.

No contexto de RAG, uma implementação comum combina:

- Busca lexical, utilizando BM25.
- Busca semântica, utilizando embeddings.
- Um mecanismo de fusão dos resultados.

O objetivo é aproveitar os sinais de relevância produzidos por ambas as estratégias.

### **Arquitetura de uma busca híbrida**

Arquitetura conceitual com execução paralela dos mecanismos de recuperação.

A busca lexical pode localizar termos específicos, enquanto a busca semântica pode recuperar informações relevantes expressas utilizando palavras diferentes.

Essa arquitetura é utilizada, por exemplo, em soluções que combinam índices textuais e vetoriais em uma mesma consulta.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn



## **4.4.2. Por que combinar busca lexical e semântica?**

Considere três perguntas relacionadas à nossa documentação técnica.

**Consulta 1 — Identificador exato**

O que significa o erro PAY-042?

Lexical

A correspondência exata do código é fundamental.

**Consulta 2 — Linguagem natural**

Quantas vezes posso repetir uma operação depois de uma falha temporária?

Semântica

O significado pode ser mais importante que as palavras utilizadas.

**Consulta 3 — Combinação de sinais**

Qual é a política de retry do Payment Service em operações de estorno?

Híbrida

Identificação do serviço, da terminologia técnica e da relação entre a regra e sua exceção.

Uma aplicação corporativa normalmente recebe diferentes tipos de consulta.

O usuário pode pesquisar utilizando nomes de classes, códigos de erro, endpoints, siglas ou descrições em linguagem natural.

A busca híbrida permite lidar com essa diversidade sem depender exclusivamente de um único mecanismo.

## **4.4.3. O problema da combinação de scores**

Imagine que o BM25 retorne os seguintes scores:

| Documento | BM25 Score |
| --------- | ---------- |
| D3        | 12,50      |
| D7        | 10,20      |
| D1        | 8,70       |

E a busca semântica retorne:

| Documento | Cosine Similarity |
| --------- | ----------------- |
| D1        | 0,93              |
| D2        | 0,88              |
| D7        | 0,85              |

Como combinar esses valores?

Uma primeira tentativa poderia ser:

\\[ Score\_{híbrido}=Score\_{BM25}+Score\_{semântico} \\]

Entretanto, existe um problema: esses scores possuem escalas e significados diferentes.

### **Comparação das escalas**

**BM25**

**12.50**

**Cosine Similarity**

**0.93**

Comparação numérica ilustrativa. Os valores não são diretamente comparáveis.

A soma direta poderia fazer com que o score lexical dominasse quase completamente o ranking final.

Existem diferentes maneiras de resolver esse problema, como normalização dos scores ou fusão baseada nas posições dos documentos.

Vamos estudar apenas uma delas, suficiente para compreender a essência da busca híbrida.

## **4.4.4. Reciprocal Rank Fusion (RRF)**

O **Reciprocal Rank Fusion** é um algoritmo que combina diferentes rankings utilizando as posições dos documentos, em vez de seus scores originais.

O método foi apresentado por Cormack, Clarke e Büttcher em 2009.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://research.google\&sz=32)

Google Research+1



A ideia é simples:

Documentos que aparecem em posições elevadas de um ou mais rankings recebem maior contribuição para o ranking combinado.

A fórmula é:

\\[ RRF(d)= \sum\_{r\in R} \frac{1}{c+rank_r(d)} \\]

Onde:

- \\(d\\) é o documento.
- \\(R\\) representa os rankings.
- \\(rank_r(d)\\) representa a posição do documento no ranking \\(r\\), começando em 1.
- \\(c\\) é uma constante, frequentemente configurada como 60.

Se um documento não estiver presente em determinado ranking, ele não recebe contribuição daquele ranking.

A constante \\(c\\) controla a influência das posições mais altas e não deve ser confundida com o parâmetro Top-K.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn



### **Exemplo de fusão de rankings**

Considere a consulta:

> Retry Payment Service: quantas vezes?

Ranking lexical

1º

**D3**

Estorno

2º

**D7**

Retry antigo

3º

**D1**

Tentativas

4º

**D8**

Inventory

Ranking semântico

1º

**D1**

Tentativas

2º

**D2**

Intervalo

3º

**D7**

Retry antigo

4º

**D3**

Estorno

**Reciprocal Rank Fusion**

Ranking híbrido

1º

**D1 — Tentativas**

0.03227

2º

**D3 — Estorno**

0.03202

3º

**D7 — Retry antigo**

0.03200

4º

**D2 — Intervalo**

0.01613

5º

**D8 — Inventory**

0.01563

Os rankings de entrada são hipotéticos. Os scores finais foram calculados pela fórmula RRF com c = 60.

Calculando o score de D1:

\\[ RRF(D1)=\frac{1}{60+3}+\frac{1}{60+1} \\]

\\[ RRF(D1)\approx0.032266 \\]

Calculando o score de D3:

\\[ RRF(D3)=\frac{1}{60+1}+\frac{1}{60+4} \\]

\\[ RRF(D3)\approx0.032018 \\]

O documento D1 passa a ocupar a primeira posição do ranking combinado.

Não precisamos comparar diretamente um score BM25 de 12,50 com uma similaridade de cosseno de 0,93.

Precisamos apenas considerar as posições dos documentos.

## **4.4.5. Implementação do RRF em Python**

A implementação do algoritmo é relativamente simples.

```
from collections import defaultdictdef reciprocal_rank_fusion(rankings, c=60):    scores = defaultdict(float)    for ranking in rankings:        for rank, document_id in enumerate(            ranking,            start=1        ):            scores[document_id] += 1 / (c + rank)    return sorted(        scores.items(),        key=lambda item: item[1],        reverse=True    )
```

Utilizando os rankings do exemplo anterior:

```
lexical_ranking = ["D3", "D7", "D1", "D8"]semantic_ranking = ["D1", "D2", "D7", "D3"]results = reciprocal_rank_fusion([    lexical_ranking,    semantic_ranking])for document_id, score in results:    print(document_id, round(score, 5))
```

Resultado:

```
D1 0.03227
D3 0.03202
D7 0.03200
D2 0.01613
D8 0.01562
```

Essa implementação demonstra que a busca híbrida pode ser construída de maneira independente de frameworks especializados.

## **4.4.6. Comparação das três abordagens**

### **Adequação esperada por tipo de consulta**

| **Tipo de consulta**               | **BM25** | **Dense** | **Hybrid** |
| ---------------------------------- | -------- | --------- | ---------- |
| Código de erro exato               |          |           |            |
| Paráfrases e sinônimos             |          |           |            |
| Endpoints e nomes de classes       |          |           |            |
| Perguntas em linguagem natural     |          |           |            |
| Terminologia técnica + significado |          |           |            |

Alta

Moderada

Limitada

Comparação qualitativa para fins didáticos, não um benchmark experimental. O desempenho depende do corpus, dos modelos e das configurações.

A busca híbrida também introduz trade-offs:

| Vantagens                                 | Desvantagens                      |
| ----------------------------------------- | --------------------------------- |
| Combina sinais complementares             | Maior complexidade arquitetural   |
| Pode melhorar a cobertura da recuperação  | Manutenção de diferentes índices  |
| Atende diferentes tipos de consulta       | Custo computacional adicional     |
| Reduz a dependência de um único mecanismo | Necessidade de configurar a fusão |

Para um assistente de documentação técnica corporativa, a busca híbrida é uma alternativa particularmente interessante a ser avaliada, pois essas documentações normalmente combinam linguagem natural e identificadores técnicos.

Entretanto, ela não garante que o ranking sempre será superior ao produzido por uma busca individual.

# **4.5. Top-K e filtros por metadados**

Até agora, estudamos como produzir um ranking de documentos relevantes.

Entretanto, ainda precisamos responder a duas questões:

- Quantos documentos devem ser recuperados?
- Quais documentos podem participar da busca?

Essas decisões são controladas, respectivamente, pelo Top-K e pelos filtros por metadados.

## **4.5.1. O que é Top-K?**

Top-K representa a quantidade máxima de resultados que desejamos recuperar de um ranking.

Por exemplo:

```
results = retriever.search(    query="Qual é a política de retry?",    top_k=3)
```

Nesse caso, o mecanismo deverá retornar até três resultados.

### **Seleção dos melhores resultados**

1º

Política de tentativas

0.93

2º

Intervalo entre tentativas

0.88

3º

Exceções de retry

0.85

Limite Top-K = 3

4º

Timeout

0.68

5º

Código de erro

0.42

6º

Credencial expirada

0.38

Ranking e scores hipotéticos.

O parâmetro é simples, mas possui grande influência sobre a qualidade e o custo da aplicação.

## **4.5.2. Top-K pequeno vs. Top-K grande**

Imagine a seguinte pergunta:

> Quantas tentativas são permitidas no Payment Service, qual é o intervalo entre elas e existem exceções?

Essa pergunta exige três informações diferentes.

**Top-K = 1**

Chunk 1

Chunk 2

Chunk 3

Chunk 4

Chunk 5

Chunk 6

Contexto reduzido, mas pode faltar informação.

**Top-K = 6**

Chunk 1

Chunk 2

Chunk 3

Chunk 4

Chunk 5

Chunk 6

Maior cobertura, mas pode incluir informações irrelevantes.

Informação necessária

Informação desnecessária

| Característica                   | Top-K pequeno        | Top-K grande         |
| -------------------------------- | -------------------- | -------------------- |
| Volume de contexto               | Menor                | Maior                |
| Risco de omitir informações      | Maior                | Potencialmente menor |
| Risco de ruído                   | Geralmente menor     | Geralmente maior     |
| Custo de geração                 | Potencialmente menor | Potencialmente maior |
| Cobertura de perguntas complexas | Limitada             | Potencialmente maior |

O desafio consiste em recuperar informações suficientes sem introduzir quantidade excessiva de conteúdo desnecessário.

## **4.5.3. Relação entre Top-K e Chunk Size**

Esses dois parâmetros não devem ser configurados isoladamente.

Imagine uma configuração:

```
chunk_size = 500top_k = 10
```

Se cada chunk possuir exatamente 500 tokens:

\\[ Tokens\_{recuperados}=500\times10=5.000 \\]

Entretanto, se aumentarmos o tamanho dos chunks para 2.000 tokens e mantivermos o mesmo Top-K:

\\[ Tokens\_{recuperados}=2.000\times10=20.000 \\]

O número de resultados recuperados permanece igual, mas o volume de contexto enviado ao modelo quadruplica.

### **Simulador interativo de Top-K**

## **Top-K e orçamento de contexto**

Modelo hipotético com janela de 16.000 tokens, dos quais 4.000 estão reservados para instruções, histórico, pergunta e saída.

Top-K

**3 chunks**

Tamanho médio de cada chunk

**500 tokens**

Tokens recuperados

# **1.500**

Orçamento para documentos

# **12.000**

Ocupação da janela de contexto

25%

Outros tokens

Contexto recuperado

**Dentro do orçamento de contexto.**

10.500 tokens restantes.

Estimativa simplificada que pressupõe a recuperação e o envio de todos os K chunks, sem compressão ou remoção de duplicatas.

Esse exemplo conecta diretamente as decisões de chunking do módulo anterior aos desafios de janela de contexto, custo e latência discutidos no módulo 1.

## **4.5.4. Top-K não garante relevância**

Imagine que o usuário faça uma pergunta sobre um assunto inexistente na base de conhecimento:

> Qual é a política de férias dos colaboradores?

Nossa base contém apenas documentação sobre microsserviços.

Se configurarmos:

```
top_k = 3
```

O mecanismo de busca vetorial ainda poderá retornar os três documentos mais próximos, mesmo que nenhum deles seja realmente relevante.

CONSULTA SEM INFORMAÇÕES CORRESPONDENTES

**Qual é a política de férias?**

1º

Política de retry

0.34

2º

Política de timeout

0.29

3º

Política de estorno

0.25

Scores hipotéticos de similaridade. Nenhum dos documentos contém a resposta.

Um mecanismo vetorial pode retornar os melhores vizinhos disponíveis, e não necessariamente vizinhos suficientemente relevantes.

Uma abordagem possível é adicionar um **limiar mínimo de similaridade (Similarity Threshold)**.

```
results = semantic_search(query, top_k=5)filtered_results = [    result    for result in results    if result["score"] >= 0.70]
```

O valor 0,70 é apenas ilustrativo. Não existe um limiar universalmente adequado.

Ele precisa ser calibrado considerando o modelo de embeddings, a métrica de similaridade e o comportamento das consultas reais.

Um mecanismo de recuperação também deve admitir a possibilidade de retornar zero documentos.

## **4.5.5. Filtros por metadados**

No módulo anterior, vimos que os chunks podem ser associados a informações complementares, como serviço, versão, departamento e origem.

Esses metadados permitem restringir o universo de documentos considerados durante a busca.

Considere novamente dois documentos.

DOCUMENTO D1

**Payment Service**

# **3 tentativas**

service: payment-serviceversion: 2.1status: active

DOCUMENTO D7

**Payment Service**

# **5 tentativas**

service: payment-serviceversion: 1.0status: deprecated

Ambos os documentos possuem alta similaridade com a consulta:

> Quantas tentativas são permitidas no Payment Service?

Contudo, apenas o primeiro representa a versão vigente no nosso exemplo.

Não queremos depender da capacidade do LLM de identificar qual documento deve prevalecer depois que ambos já foram recuperados.

Podemos restringir a busca previamente.

```
results = retriever.search(    query="Quantas tentativas são permitidas?",    top_k=3,    filters={        "service": "payment-service",        "version": "2.1",        "status": "active"    })
```

Essa é uma interface conceitual. A sintaxe específica depende da biblioteca ou do mecanismo de busca utilizado.

## **4.5.6. Pre-filtering vs. Post-filtering**

Existem duas abordagens conceituais para aplicar filtros.

### **Pre-filtering**

O filtro restringe os candidatos antes ou durante a recuperação, de acordo com a implementação do mecanismo.

\#chatgpt-mermaid-\_r_91r\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_91r\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_91r\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_91r\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_91r\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91r\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_91r\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_91r\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_91r\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_91r\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_91r\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_91r\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_91r\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_91r\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_91r\_ p{margin:0;}#chatgpt-mermaid-\_r_91r\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91r\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91r\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91r\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_91r\_ .label text,#chatgpt-mermaid-\_r_91r\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91r\_ .node rect,#chatgpt-mermaid-\_r_91r\_ .node circle,#chatgpt-mermaid-\_r_91r\_ .node ellipse,#chatgpt-mermaid-\_r_91r\_ .node polygon,#chatgpt-mermaid-\_r_91r\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_91r\_ .rough-node .label text,#chatgpt-mermaid-\_r_91r\_ .node .label text,#chatgpt-mermaid-\_r_91r\_ .image-shape .label,#chatgpt-mermaid-\_r_91r\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_91r\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_91r\_ .rough-node .label,#chatgpt-mermaid-\_r_91r\_ .node .label,#chatgpt-mermaid-\_r_91r\_ .image-shape .label,#chatgpt-mermaid-\_r_91r\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_91r\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_91r\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_91r\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_91r\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_91r\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_91r\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_91r\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_91r\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_91r\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_91r\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_91r\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91r\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91r\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_91r\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91r\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_91r\_ .icon-shape,#chatgpt-mermaid-\_r_91r\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_91r\_ .icon-shape p,#chatgpt-mermaid-\_r_91r\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_91r\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_91r\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_91r\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_91r\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_91r\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_91r\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_91r\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_91r\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_91r\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_91r\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_91r\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_91r\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_91r\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_91r\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_91r\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_91r\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_91r\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_91r\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_91r\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_91r\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_91r\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_91r\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_91r\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_91r\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_91r\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_91r\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_91r\_ .node rect,#chatgpt-mermaid-\_r_91r\_ .node circle,#chatgpt-mermaid-\_r_91r\_ .node ellipse,#chatgpt-mermaid-\_r_91r\_ .node polygon,#chatgpt-mermaid-\_r_91r\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_91r\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_91r\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_91r\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_91r\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_91r\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Todos os documentosFiltro de metadadosDocumentos elegíveisBusca e rankingTop-K

### **Post-filtering**

O mecanismo realiza a busca e posteriormente remove os resultados que não atendem aos filtros.

\#chatgpt-mermaid-\_r_91s\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_91s\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_91s\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_91s\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_91s\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91s\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_91s\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_91s\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_91s\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_91s\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_91s\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_91s\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_91s\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_91s\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_91s\_ p{margin:0;}#chatgpt-mermaid-\_r_91s\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91s\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91s\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91s\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_91s\_ .label text,#chatgpt-mermaid-\_r_91s\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91s\_ .node rect,#chatgpt-mermaid-\_r_91s\_ .node circle,#chatgpt-mermaid-\_r_91s\_ .node ellipse,#chatgpt-mermaid-\_r_91s\_ .node polygon,#chatgpt-mermaid-\_r_91s\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_91s\_ .rough-node .label text,#chatgpt-mermaid-\_r_91s\_ .node .label text,#chatgpt-mermaid-\_r_91s\_ .image-shape .label,#chatgpt-mermaid-\_r_91s\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_91s\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_91s\_ .rough-node .label,#chatgpt-mermaid-\_r_91s\_ .node .label,#chatgpt-mermaid-\_r_91s\_ .image-shape .label,#chatgpt-mermaid-\_r_91s\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_91s\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_91s\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_91s\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_91s\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_91s\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_91s\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_91s\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_91s\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_91s\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_91s\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_91s\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91s\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91s\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_91s\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_91s\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_91s\_ .icon-shape,#chatgpt-mermaid-\_r_91s\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_91s\_ .icon-shape p,#chatgpt-mermaid-\_r_91s\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_91s\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_91s\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_91s\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_91s\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_91s\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_91s\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_91s\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_91s\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_91s\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_91s\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_91s\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_91s\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_91s\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_91s\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_91s\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_91s\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_91s\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_91s\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_91s\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_91s\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_91s\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_91s\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_91s\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_91s\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_91s\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_91s\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_91s\_ .node rect,#chatgpt-mermaid-\_r_91s\_ .node circle,#chatgpt-mermaid-\_r_91s\_ .node ellipse,#chatgpt-mermaid-\_r_91s\_ .node polygon,#chatgpt-mermaid-\_r_91s\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_91s\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_91s\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_91s\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_91s\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_91s\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Todos os documentosBusca e rankingTop-K inicialFiltro de metadadosResultados restantes

A diferença pode afetar significativamente a quantidade e a qualidade dos resultados retornados.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn+1



### **Exemplo comparativo**

Considere o seguinte ranking inicial.

| Posição | Documento       | Versão | Score |
| ------- | --------------- | ------ | ----- |
| 1º      | D7 — Retry      | 1.0    | 0,95  |
| 2º      | D1 — Tentativas | 2.1    | 0,93  |
| 3º      | D8 — Inventory  | 2.1    | 0,90  |
| 4º      | D2 — Intervalo  | 2.1    | 0,87  |
| 5º      | D3 — Estorno    | 2.1    | 0,85  |

Aplicaremos os filtros `service = payment-service` e `version = 2.1`, com Top-K igual a 3.

**Pre-filtering**

Primeiro restringe os candidatos

~~D7 — Retry antigo~~

D1 — Tentativas

~~D8 — Inventory~~

D2 — Intervalo

D3 — Estorno

# **3**

Resultados válidos

D1, D2, D3

**Post-filtering**

Primeiro seleciona o Top-K

~~D7 — Retry antigo~~

D1 — Tentativas

~~D8 — Inventory~~

D2 e D3 não entraram no Top-K inicial.

# **1**

Resultado válido

D1

Exemplo simplificado, considerando pós-filtragem sobre o Top-K global sem recuperação de candidatos adicionais.

Embora existam três documentos válidos, a segunda abordagem retornou apenas um, porque outros documentos ocuparam posições no ranking inicial.

Esse comportamento precisa ser considerado ao projetar a recuperação.

## **4.5.7. Aplicações práticas dos filtros**

| Tipo de filtro  | Aplicação                                         |
| --------------- | ------------------------------------------------- |
| `service`       | Restringir a busca a um microsserviço específico. |
| `version`       | Recuperar documentação de determinada versão.     |
| `status`        | Excluir documentos obsoletos.                     |
| `language`      | Selecionar conteúdo em determinado idioma.        |
| `tenant_id`     | Auxiliar no isolamento de organizações.           |
| `department`    | Restringir a busca a um departamento.             |
| `updated_at`    | Delimitar períodos de atualização.                |
| `document_type` | Pesquisar apenas ADRs, runbooks ou manuais.       |
| `access_level`  | Auxiliar na aplicação de regras de autorização.   |

Em aplicações corporativas, filtros também fazem parte da estratégia de segurança.

\#chatgpt-mermaid-\_r_92r\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_92r\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_92r\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_92r\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_92r\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_92r\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_92r\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_92r\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_92r\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_92r\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_92r\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_92r\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_92r\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_92r\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_92r\_ p{margin:0;}#chatgpt-mermaid-\_r_92r\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_92r\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_92r\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_92r\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_92r\_ .label text,#chatgpt-mermaid-\_r_92r\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_92r\_ .node rect,#chatgpt-mermaid-\_r_92r\_ .node circle,#chatgpt-mermaid-\_r_92r\_ .node ellipse,#chatgpt-mermaid-\_r_92r\_ .node polygon,#chatgpt-mermaid-\_r_92r\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_92r\_ .rough-node .label text,#chatgpt-mermaid-\_r_92r\_ .node .label text,#chatgpt-mermaid-\_r_92r\_ .image-shape .label,#chatgpt-mermaid-\_r_92r\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_92r\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_92r\_ .rough-node .label,#chatgpt-mermaid-\_r_92r\_ .node .label,#chatgpt-mermaid-\_r_92r\_ .image-shape .label,#chatgpt-mermaid-\_r_92r\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_92r\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_92r\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_92r\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_92r\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_92r\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_92r\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_92r\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_92r\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_92r\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_92r\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_92r\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_92r\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_92r\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_92r\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_92r\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_92r\_ .icon-shape,#chatgpt-mermaid-\_r_92r\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_92r\_ .icon-shape p,#chatgpt-mermaid-\_r_92r\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_92r\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_92r\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_92r\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_92r\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_92r\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_92r\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_92r\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_92r\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_92r\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_92r\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_92r\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_92r\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_92r\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_92r\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_92r\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_92r\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_92r\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_92r\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_92r\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_92r\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_92r\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_92r\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_92r\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_92r\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_92r\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_92r\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_92r\_ .node rect,#chatgpt-mermaid-\_r_92r\_ .node circle,#chatgpt-mermaid-\_r_92r\_ .node ellipse,#chatgpt-mermaid-\_r_92r\_ .node polygon,#chatgpt-mermaid-\_r_92r\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_92r\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_92r\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_92r\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_92r\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_92r\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Usuário autenticadoIdentificar permissõesConstruir filtros de autorizaçãoPerguntaRetrieverBase de conhecimentoDocumentos autorizadosContexto do LLM

Por exemplo, um usuário pertencente à organização A não deve recuperar documentos privados da organização B.

As restrições devem ser determinadas pelo backend, utilizando a identidade e as permissões do usuário, e não simplesmente por instruções no prompt.

A aplicação precisa garantir que documentos não autorizados não cheguem ao LLM, ao usuário ou a outros componentes sem autorização.

O aprofundamento dessa questão ficará para o módulo de segurança e produção.

# **4.6. Demonstração integrada — Retrieval Playground**

A demonstração abaixo reúne os principais conceitos do módulo.

O objetivo é permitir que os alunos comparem diferentes estratégias de recuperação sobre a mesma base de conhecimento.

# **Retrieval Playground**

Consulta do usuárioPolítica de retry completa

**Qual é a política de retry do Payment Service, incluindo intervalo e exceções?**

Estratégia de recuperação

BM25DenseHybrid

Top-K

**3**

Filtros aplicados antes da seleção

service = payment-service

version = 2.1

### **Resultados recuperados**

3 documentos

1º

**D1 — Política de tentativas**

0.03252

São permitidas até 3 tentativas em caso de falhas transitórias.

service: payment-service | version: 2.1

Evidência necessária para a resposta

2º

**D3 — Operações de estorno**

0.03227

Operações de estorno não possuem retry automático.

service: payment-service | version: 2.1

Evidência necessária para a resposta

3º

**D2 — Intervalo entre tentativas**

0.03200

O intervalo entre tentativas é de 2 segundos.

service: payment-service | version: 2.1

Evidência necessária para a resposta

Evidências necessárias encontradas

# **3/3**

Cobertura das evidências

# **100%**

Todas as evidências definidas para essa pergunta estão presentes nos resultados.

&#x20;Reiniciar demonstraçãoSimulação didática baseada em rankings e scores predefinidos. A fusão RRF, a aplicação dos filtros, a seleção Top-K e a cobertura das evidências são calculadas interativamente. Não utiliza um modelo de embeddings ou mecanismo BM25 real.

### **Experimentos para realizar em sala**

| Experimento                                          | O que observar                                                       |
| ---------------------------------------------------- | -------------------------------------------------------------------- |
| Pesquisar PAY-042 utilizando BM25 e Dense, com K = 1 | Importância da correspondência exata.                                |
| Pesquisar utilizando linguagem natural               | Diferença entre correspondência de termos e significado.             |
| Alternar para Hybrid Search                          | Combinação dos rankings.                                             |
| Desativar o filtro de versão                         | Recuperação de informações antigas.                                  |
| Desativar o filtro de serviço                        | Recuperação de informações de outro microsserviço.                   |
| Aumentar o Top-K                                     | Maior cobertura, acompanhada de possíveis documentos desnecessários. |
| Reduzir o Top-K para 1 na pergunta completa          | Perda de evidências necessárias.                                     |

Essa demonstração também ajuda a introduzir uma questão que será aprofundada no módulo de avaliação: como medir objetivamente a qualidade do Retriever?

# **Recapitulação do módulo**

### **Mapa conceitual das estratégias de recuperação**

Filtros e Top-K também podem ser utilizados individualmente com recuperação lexical ou semântica.

| Conceito              | Principal responsabilidade                      |
| --------------------- | ----------------------------------------------- |
| Information Retrieval | Identificar informações relevantes.             |
| Índice invertido      | Localizar documentos associados a termos.       |
| BM25                  | Classificar documentos por relevância lexical.  |
| Dense Retrieval       | Recuperar documentos por similaridade vetorial. |
| Hybrid Search         | Combinar diferentes sinais de recuperação.      |
| RRF                   | Combinar rankings utilizando suas posições.     |
| Top-K                 | Limitar a quantidade de resultados.             |
| Similarity Threshold  | Excluir resultados com scores insuficientes.    |
| Metadata Filtering    | Restringir os documentos elegíveis.             |

A principal conclusão deste módulo é que recuperar informações não significa apenas encontrar os vetores mais próximos.

Uma recuperação de qualidade depende da estratégia de busca, das características da consulta, dos metadados e da quantidade de informações disponibilizadas ao modelo.

# **Exercício de fixação**

### **Teste de conhecimento**

0/6 respondidas

**1. Qual fator do BM25 atribui maior importância a termos raros na coleção?**

Term Frequency

Inverse Document Frequency

Document Length

**2. Qual abordagem tende a ser especialmente útil para recuperar um código de erro exato?**

Busca lexical

Fine-tuning

Semantic Chunking

**3. Por que não devemos simplesmente somar scores BM25 e Cosine Similarity?**

Porque ambos sempre possuem valores negativos.

Porque possuem escalas e significados diferentes.

Porque embeddings não podem ser comparados.

**4. Qual informação o RRF utiliza para combinar resultados?**

Quantidade de tokens dos documentos.

Dimensionalidade dos embeddings.

Posição dos documentos nos rankings.

**5. Configurar Top-K = 5 garante cinco documentos relevantes?**

Sim, em qualquer mecanismo.

Não. Os resultados podem não possuir relevância suficiente.

Sim, desde que utilize embeddings.

**6. Como evitar recuperar uma versão obsoleta de um documento?**

Aumentar a dimensionalidade do embedding.

Aumentar o overlap.

Aplicar filtros adequados de versão e status.

Ver respostas

# **Transição para o módulo 5**

Sugestão de fala para o encerramento:

> Agora sabemos como preparar nossa base de conhecimento e como recuperar informações relevantes utilizando busca lexical, semântica ou híbrida.
>
> Entretanto, recuperar os documentos corretos ainda não significa produzir uma resposta correta.
>
> Precisamos decidir como organizar esses documentos, como inseri-los no contexto do LLM, como orientar o modelo a utilizar as evidências disponíveis e como lidar com situações em que as informações recuperadas são insuficientes.
>
> Essa é a próxima etapa da nossa arquitetura: a geração de respostas contextualizadas.

# **Referências bibliográficas e materiais complementares**

**BM25 Similarity — Elasticsearch**

Documentação sobre os parâmetros de saturação de frequência e normalização do comprimento de documentos.

[Documentação](https://www.elastic.co/docs/reference/elasticsearch/index-settings/similarity?utm_source=chatgpt.com)

**Dense Passage Retrieval for Open-Domain Question Answering**

Karpukhin et al., EMNLP, 2020. Trabalho de referência sobre recuperação de informações utilizando representações densas.

[Artigo científico](https://aclanthology.org/2020.emnlp-main.550/?utm_source=chatgpt.com)

**Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods**

Cormack, Clarke e Büttcher, SIGIR, 2009. Trabalho que apresenta o algoritmo RRF.

[Artigo científico](https://research.google/pubs/reciprocal-rank-fusion-outperforms-condorcet-and-individual-rank-learning-methods/?utm_source=chatgpt.com)

**Hybrid Search Overview**

Microsoft Azure AI Search. Referência sobre combinação de recuperação lexical e vetorial.

[Documentação](https://learn.microsoft.com/pt-br/azure/search/hybrid-search-overview?utm_source=chatgpt.com)

**Semantic Search — Sentence Transformers**

Referência sobre recuperação semântica simétrica e assimétrica.

[Documentação](https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html?utm_source=chatgpt.com)

# **Observações para o professor**

Considerando os 20 minutos disponíveis, priorizaria os seguintes conteúdos:

| Conteúdo                                  | Prioridade       |
| ----------------------------------------- | ---------------- |
| Motivação para recuperação de informações | Essencial        |
| Busca lexical                             | Essencial        |
| Índice invertido                          | Explicação breve |
| TF, IDF e normalização                    | Essencial        |
| Fórmula matemática do BM25                | Complementar     |
| BM25 Playground                           | Complementar     |
| Dense Retrieval                           | Essencial        |
| Limitações da busca semântica             | Essencial        |
| Hybrid Search                             | Essencial        |
| Conceito de RRF                           | Essencial        |
| Implementação matemática do RRF           | Complementar     |
| Top-K                                     | Essencial        |
| Relação entre Top-K e Chunk Size          | Essencial        |
| Similarity Threshold                      | Complementar     |
| Filtros por metadados                     | Essencial        |
| Pre-filtering vs. Post-filtering          | Essencial        |
| Retrieval Playground                      | Essencial        |

Mantive o módulo restrito aos quatro assuntos definidos na grade, sem introduzir Reranking, Cross-Encoders, Query Rewriting, Multi-Query Retrieval ou HyDE. Esses assuntos permanecem reservados para o módulo avançado.

Incluí índice invertido, RRF e Similarity Threshold como conceitos auxiliares para explicar o funcionamento das estratégias principais. Os exemplos de serviços são fictícios, os rankings simulados estão identificados e os códigos com dependências externas não foram executados.

Para respeitar o tempo, utilizaria o Retrieval Playground como demonstração principal, deixando as derivações matemáticas e implementações individuais como material complementar.

A mensagem que os desenvolvedores devem levar deste módulo é:

**Um bom Retriever não é aquele que simplesmente encontra documentos semelhantes, mas aquele que disponibiliza evidências relevantes, suficientes, atualizadas e autorizadas para fundamentar a resposta do LLM.**