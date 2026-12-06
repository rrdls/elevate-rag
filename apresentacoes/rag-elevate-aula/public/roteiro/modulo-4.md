# Módulo 4 — Estratégias de recuperação de informações

**Duração\:** 20 minutos
**Público-alvo\:** Desenvolvedores de software pleno e sênior
**Objetivo\:** Compreender os principais mecanismos de recuperação de informações utilizados em aplicações RAG, suas diferenças, limitações e critérios de utilização.

No módulo anterior, aprendemos a transformar documentos em chunks, enriquecer esses fragmentos com metadados e representar suas características semânticas por meio de embeddings.

Agora, vamos estudar como utilizar essas informações para encontrar os conteúdos relevantes para uma determinada consulta.

A questão central deste módulo é\:

> Diante de milhares de chunks armazenados, como identificar quais deles contêm as informações necessárias para responder à pergunta do usuário?

## Distribuição do tempo

| Seção | Duração |
|--------|--------|
| 4.1. Introdução à recuperação de informações | 2 min |
| 4.2. Busca lexical (BM25) | 5 min |
| 4.3. Busca semântica (Dense Retrieval) | 4 min |
| 4.4. Hybrid Search | 5 min |
| 4.5. Top-K e filtros por metadados | 4 min |
| **Total** | **20 min** |

---

# 4.1. Introdução à recuperação de informações

## 4.1.1. Information Retrieval

Information Retrieval (IR), ou Recuperação de Informações, é uma área da computação dedicada à identificação de informações relevantes para uma necessidade expressa pelo usuário.

Mecanismos de busca na internet, sistemas de pesquisa corporativa e ferramentas de pesquisa documental utilizam técnicas de recuperação de informações.

No contexto de RAG, a recuperação é responsável por identificar quais documentos ou fragmentos poderão fundamentar a resposta produzida pelo LLM.

### Recuperação dentro da arquitetura RAG

```svg
<svg viewBox="0 0 350 290" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="85" y="5" width="180" height="35" rx="6" fill="#64748b" fill-opacity=".1" stroke="#94a3b8" /><text x="175" y="27" font-size="12" text-anchor="middle" fill="currentColor">Pergunta do usuário</text><path d="M175 40 V65 M170 60 L175 65 L180 60" stroke="#94a3b8" fill="none" /><rect x="10" y="67" width="330" height="115" rx="9" stroke="#2563eb" stroke-width="1.5" fill="#2563eb" fill-opacity=".05" stroke-dasharray="5 3" /><text x="23" y="84" font-size="10" fill="#2563eb" font-weight="600">FOCO DESTE MÓDULO</text><rect x="23" y="104" width="136" height="48" rx="6" fill="#2563eb" fill-opacity=".13" stroke="#2563eb" /><text x="91" y="124" font-size="12" fill="currentColor" text-anchor="middle" font-weight="600">Retriever</text><text x="91" y="138" font-size="9" fill="currentColor" text-anchor="middle">Busca e classificação</text><rect x="195" y="104" width="133" height="48" rx="6" fill="#64748b" fill-opacity=".1" stroke="#94a3b8" /><text x="261" y="124" font-size="11" text-anchor="middle" fill="currentColor">Índice de busca</text><text x="261" y="138" font-size="9" text-anchor="middle" fill="currentColor">Chunks + metadados</text><path d="M175 65 V94 H91 V103 M159 121 H194 M189 117 L194 121 L189 125 M195 136 H160 M165 132 L160 136 L165 140" stroke="#94a3b8" fill="none" stroke-width="1.3" /><path d="M91 152 V167 H175 V195" stroke="#94a3b8" fill="none" /><rect x="75" y="196" width="200" height="31" rx="6" fill="#16a34a" fill-opacity=".1" stroke="#16a34a" /><text x="175" y="215" font-size="11" text-anchor="middle" fill="currentColor">Chunks recuperados</text><path d="M175 227 V245 M170 240 L175 245 L180 240" stroke="#94a3b8" fill="none" /><rect x="75" y="246" width="200" height="33" rx="6" stroke="#94a3b8" fill="#64748b" fill-opacity=".08" /><text x="175" y="267" font-size="11" text-anchor="middle" fill="currentColor">Augmentation + Generation</text></svg>
```

Formalmente, podemos representar o Retriever como uma função que recebe uma consulta \(q\), um conjunto de documentos \(D\) e retorna uma lista ordenada de documentos candidatos.

\[
Retriever(q,D)\rightarrow[d_1,d_2,\ldots,d_k]
\]

Essa ordenação é chamada de **ranking de relevância**\.

É importante compreender que o Retriever não determina necessariamente quais documentos são verdadeiros ou suficientes para responder à pergunta. Ele procura identificar os documentos potencialmente relevantes segundo seus critérios de busca.

## 4.1.2. Base de conhecimento utilizada nos exemplos

Continuaremos utilizando a documentação técnica fictícia do Payment Service.

Para este módulo, considere os seguintes chunks indexados\:

Essa base foi construída para evidenciar diferentes problemas de recuperação: sinônimos, termos técnicos, códigos exatos, informações semelhantes e documentos de versões conflitantes.

---

# 4.2. Busca lexical (BM25)

## 4.2.1. O que é busca lexical?

A busca lexical (Lexical Search) é uma abordagem de recuperação baseada na correspondência entre os termos presentes na consulta e os termos presentes nos documentos.

Por exemplo\:

CONSULTA

## Payment Service timeout

---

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

---

## 4.2.2. Índice invertido (Inverted Index)

Para pesquisar eficientemente em milhares ou milhões de documentos, mecanismos tradicionais de busca frequentemente utilizam uma estrutura chamada **índice invertido**\.

Em vez de percorrer todos os documentos para descobrir quais contêm determinada palavra, o índice mantém um mapeamento dos termos para os documentos em que aparecem.

Considere três documentos\:

### Índice invertido

Ao pesquisar por `timeout`, o mecanismo pode localizar diretamente os documentos D1 e D3.



```mermaid
flowchart LR
    A[Consulta textual] --> B[Análise dos termos]
    B --> C[(Índice invertido)]
    C --> D[Documentos candidatos]
    D --> E[Cálculo de relevância]
    E --> F[Ranking]
```



Mas localizar documentos que possuem determinados termos não é suficiente. Precisamos também determinar quais correspondências são mais relevantes.

É nesse ponto que entram algoritmos de ranking como o BM25.

---

## 4.2.3. O que é BM25?

O **BM25 (Best Matching 25)**, também conhecido como Okapi BM25, é uma função de ranking utilizada para estimar a relevância de um documento em relação a uma consulta textual.

Ele considera principalmente três fatores\:

**Term Frequency (TF)**

Quantas vezes o termo aparece no documento.

Termos recorrentes podem indicar relevância, mas essa contribuição possui saturação.

---

**Inverse Document Frequency (IDF)**

Quão raro é o termo dentro da coleção de documentos.

Termos menos frequentes na coleção tendem a contribuir mais para a relevância.

---

**Document Length Normalization**

Normalização baseada no tamanho do documento.

Evita favorecer indiscriminadamente textos maiores apenas porque possuem mais ocorrências dos termos.

O BM25 incorpora frequência de termos, saturação e normalização pelo comprimento do documento, sendo utilizado como função padrão de similaridade textual em mecanismos como Elasticsearch. 

### Fator 1 — Term Frequency (TF)

Imagine três documentos de tamanho equivalente.

| Documento | Ocorrências de `retry` |
|--------|--------|
| Documento A | 1 |
| Documento B | 5 |
| Documento C | 20 |

Em geral, a presença repetida de um termo pode aumentar a relevância lexical.

Entretanto, um documento que repete a palavra `retry` vinte vezes não é necessariamente vinte vezes mais relevante do que outro que utiliza essa palavra apenas uma vez.

O BM25 aplica uma função de saturação.

### Saturação da frequência de termos

Curva calculada com k₁ = 1,2, mantendo constantes o IDF e a normalização de comprimento.

Quanto maior a frequência, menor tende a ser o ganho adicional produzido por uma nova ocorrência.

### Fator 2 — Inverse Document Frequency (IDF)

Considere uma base hipotética com 1.000 documentos.

Frequência documental hipotética dos termos na coleção.

A palavra `service` aparece em 900 documentos, sendo pouco útil para distinguir um documento específico.

Por outro lado, `PAY-042` aparece em apenas dois documentos.

Consequentemente, encontrar esse código em uma consulta pode constituir um sinal lexical muito mais discriminativo.

Essa característica torna o BM25 especialmente útil em aplicações envolvendo documentação técnica, identificadores, códigos de erro e terminologia especializada.

### Fator 3 — Normalização pelo tamanho do documento

Imagine dois documentos\:

| Documento | Tamanho | Ocorrências de `retry` |
|--------|--------|--------|
| A | 100 palavras | 3 |
| B | 2.000 palavras | 3 |

A mesma quantidade de ocorrências pode constituir um sinal de relevância mais significativo no documento menor.

O BM25 utiliza o comprimento do documento em relação ao comprimento médio da coleção para ajustar essa contribuição.

Isso ajuda a evitar que documentos extensos sejam favorecidos apenas pela quantidade de texto que contêm.

---

## 4.2.4. Fórmula do BM25

Uma formulação comum do BM25 é\:

\[
BM25(q,d)=
\sum_{t\in q}
IDF(t)
\frac{f(t,d)(k_1+1)}
{f(t,d)+k_1\left(1-b+b\frac{|d|}{avgdl}\right)}
\]

Onde\:

| Variável | Significado |
|--------|--------|
| \(q\) | Consulta |
| \(d\) | Documento |
| \(t\) | Termo da consulta |
| \(f(t,d)\) | Frequência do termo no documento |
| \(\|d\|\) | Comprimento do documento |
| \(avgdl\) | Comprimento médio dos documentos |
| \(k_1\) | Controle da saturação de frequência |
| \(b\) | Controle da normalização de comprimento |
| \(IDF(t)\) | Peso associado à raridade do termo |

Uma formulação positiva frequentemente utilizada para o IDF é\:

\[
IDF(t)=
\ln\left(1+
\frac{N-df(t)+0.5}{df(t)+0.5}
\right)
\]

Em que \(N\) é a quantidade de documentos e \(df(t)\) é a quantidade de documentos que contêm o termo.

Não é necessário memorizar a fórmula. O objetivo é compreender como cada componente influencia o ranking.

### Simulador interativo de BM25

## BM25 Playground

Coleção de 1.000 documentos, com comprimento médio de 100 termos. Simulação da contribuição de um único termo.

Frequência no documento (TF)

> **Slider**
>
> Current value unavailable.
>
> **Range:** 0 to 30
>
> **Step:** 1

Documentos que contêm o termo (DF)

> **Slider**
>
> Current value unavailable.
>
> **Range:** 1 to 1000
>
> **Step:** 1

Comprimento do documento

**termos**

> **Slider**
>
> Current value unavailable.
>
> **Range:** 50 to 1000
>
> **Step:** 10

Saturação — k₁

> **Slider**
>
> Current value unavailable.
>
> **Range:** 0.1 to 3
>
> **Step:** 0.1

Normalização — b

> **Slider**
>
> Current value unavailable.
>
> **Range:** 0 to 1
>
> **Step:** 0.05

---

IDF

Fator TF ajustado

Score BM25

A curva representa o fator de frequência ajustado, antes da multiplicação pelo IDF.

[Restaurar parâmetros]

Experimentos para realizar em sala\:

- Aumentar a frequência do termo e observar a saturação.
- Diminuir a frequência documental e observar o aumento do IDF.
- Aumentar o comprimento do documento mantendo a frequência constante.
- Configurar `b = 0` e observar que o comprimento deixa de influenciar o score.

## 4.2.5. Exemplo de implementação em Python

Podemos utilizar a biblioteca `rank-bm25` para experimentar a recuperação lexical sem depender de um banco vetorial.



```bash
pip install rank-bm25
```





```python
import re

from rank_bm25 import BM25Okapi

documents = [
    "Payment Service possui timeout de 5 segundos.",
    "Payment Service permite até 3 tentativas.",
    "Erro PAY-042 indica falha de autenticação.",
    "Erro PAY-043 indica credencial expirada.",
    "Inventory Service possui timeout de 15 segundos."
]

def tokenize(text):
    return re.findall(
        r"\w+(?:-\w+)*",
        text.lower()
    )

tokenized_documents = [
    tokenize(doc)
    for doc in documents
]

bm25 = BM25Okapi(tokenized_documents)

query = "PAY-042"

results = bm25.get_top_n(
    tokenize(query),
    documents,
    n=1
)

print(results)
```



Resultado esperado\:



```text
['Erro PAY-042 indica falha de autenticação.']
```



O tokenizador utilizado preserva identificadores como `PAY-042`, em vez de dividi-los indiscriminadamente em diferentes termos.

Esse detalhe é particularmente importante para buscas em documentação de software.

A biblioteca utiliza uma variante própria do BM25; seus scores podem diferir dos calculados pela fórmula positiva de IDF apresentada anteriormente.

## 4.2.6. Limitações da busca lexical

Considere a seguinte consulta\:

> Quantas retentativas são permitidas?

E o seguinte documento\:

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

| Pontos fortes | Limitações |
|--------|--------|
| Códigos e identificadores exatos | Dificuldade com paráfrases |
| Termos técnicos específicos | Dependência do analisador textual |
| Baixo custo em muitos cenários | Pode não reconhecer sinônimos |
| Ranking relativamente interpretável | Não representa diretamente o significado |

Esse problema motiva a utilização de outra abordagem: a recuperação semântica.

---

# 4.3. Busca semântica (Dense Retrieval)

## 4.3.1. O que é busca semântica?

A busca semântica procura recuperar informações considerando o significado da consulta e dos documentos, e não apenas a correspondência entre seus termos.

Uma das principais formas de implementar essa abordagem é utilizar embeddings densos, conforme estudamos no módulo anterior.

Essa técnica é conhecida como **Dense Retrieval**\.

Enquanto a busca lexical utiliza representações associadas aos termos presentes no texto, a Dense Retrieval utiliza representações vetoriais aprendidas por modelos de embeddings.

### Busca lexical vs. busca semântica

**Busca lexical**

Consulta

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

A recuperação densa foi amplamente explorada em trabalhos como *Dense Passage Retrieval for Open-Domain Question Answering*, publicado em 2020 por Karpukhin e colaboradores. 

## 4.3.2. Como funciona a Dense Retrieval?

O mecanismo utiliza os embeddings gerados durante a indexação e os compara com o embedding da consulta.

O processo pode ser dividido em duas fases.

Podemos representar o processo matematicamente\:

\[
v_q=f_{\theta}(q)
\]

\[
v_d=f_{\theta}(d)
\]

\[
score(q,d)=similarity(v_q,v_d)
\]

O mecanismo retorna os documentos com maior similaridade, ou menor distância, dependendo da métrica utilizada.

Os embeddings dos documentos e da consulta precisam estar em espaços vetoriais compatíveis. A recuperação de trechos a partir de perguntas curtas é um exemplo de busca semântica assimétrica. 

## 4.3.3. Exemplo visual de recuperação semântica

Considere a consulta\:

> Quantas vezes posso tentar novamente um pagamento após uma falha?

Observe como os diferentes chunks poderiam estar distribuídos em relação ao vetor dessa consulta.

### Consulta em um espaço vetorial

Consulta

Vizinhos próximos

Outros chunks

Representação bidimensional fictícia. Não corresponde a embeddings reais nem à projeção de um modelo específico.

Um possível resultado seria\:

Ranking por similaridade de cosseno

Scores hipotéticos, utilizados para demonstrar a classificação por similaridade.

Observe dois aspectos importantes\:

O documento D1 foi recuperado mesmo utilizando palavras diferentes das presentes na pergunta.

Por outro lado, o documento D7 também apresenta alta similaridade, apesar de pertencer a uma versão antiga do sistema.

Isso demonstra que **similaridade semântica não é equivalente à validade factual ou temporal de uma informação**\.

## 4.3.4. Implementação simplificada

Utilizando os conceitos apresentados no módulo anterior, podemos implementar um Retriever semântico em poucas linhas.



```python
from sentence_transformers import SentenceTransformer
import numpy as np

model = SentenceTransformer(
    "intfloat/multilingual-e5-small"
)

documents = [
    "O Payment Service permite até 3 tentativas.",
    "O intervalo entre tentativas é de 2 segundos.",
    "O timeout do serviço é de 5 segundos.",
    "A recuperação de senha exige validação por e-mail."
]

# Executado durante a indexação
embeddings = model.encode(
    ["passage: " + doc for doc in documents],
    normalize_embeddings=True
)

def semantic_search(query, top_k=3):

    query_embedding = model.encode(
        "query: " + query,
        normalize_embeddings=True
    )

    scores = embeddings @ query_embedding

    indexes = np.argsort(scores)[::-1][:top_k]

    return [
        {
            "content": documents[i],
            "score": float(scores[i])
        }
        for i in indexes
    ]

results = semantic_search(
    "Quantas retentativas são permitidas?"
)

for result in results:
    print(result)
```



Não utilizamos um banco vetorial nesse exemplo.

Para uma pequena coleção de documentos, podemos comparar diretamente os vetores em memória utilizando operações matriciais.

Em aplicações de maior escala, mecanismos especializados permitem realizar essas buscas com maior eficiência.

## 4.3.5. Limitações da busca semântica

Embora embeddings sejam úteis para representar significado, existem situações em que a correspondência exata é fundamental.

Considere\:

CONSULTA

**O que significa o erro PAY-042?**

---

**Documento D5**
Erro **PAY-042** indica falha de autenticação no provedor.

Código correto

**Documento D6**
Erro **PAY-043** indica credencial expirada no provedor.

Semanticamente próximo, mas código diferente

Um modelo de embeddings pode produzir vetores próximos para esses documentos porque ambos discutem erros de autenticação relacionados ao provedor de pagamentos.

Contudo, os códigos representam condições diferentes.

Nesse cenário, uma busca lexical que preserve o identificador exato pode ser especialmente eficaz.

| Pontos fortes | Limitações |
|--------|--------|
| Reconhecimento de paráfrases | Pode confundir identificadores semelhantes |
| Recuperação por significado | Dependência da qualidade do modelo |
| Relações entre conceitos | Custo de geração de embeddings |
| Busca em linguagem natural | Scores nem sempre são facilmente interpretáveis |
| Potencial de recuperação multilíngue | Similaridade não garante relevância factual |

## 4.3.6. Busca lexical vs. Dense Retrieval

| Característica | BM25 | Dense Retrieval |
|--------|--------|--------|
| Base da recuperação | Termos | Representações vetoriais |
| Correspondência exata | Forte | Variável |
| Compreensão de paráfrases | Limitada sem recursos adicionais | Geralmente superior |
| Identificadores e códigos | Geralmente forte | Pode apresentar dificuldades |
| Dependência de modelo de IA | Não necessariamente | Sim |
| Estrutura típica | Índice invertido | Índice vetorial |
| Geração de embeddings | Não | Sim |

Não existe uma estratégia universalmente superior.

Cada abordagem captura diferentes sinais de relevância. Essa complementaridade é justamente a motivação para a busca híbrida.

---

# 4.4. Hybrid Search

## 4.4.1. O que é busca híbrida?

Hybrid Search, ou busca híbrida, é uma abordagem que combina diferentes mecanismos de recuperação de informações.

No contexto de RAG, uma implementação comum combina\:

- Busca lexical, utilizando BM25.
- Busca semântica, utilizando embeddings.
- Um mecanismo de fusão dos resultados.

O objetivo é aproveitar os sinais de relevância produzidos por ambas as estratégias.

### Arquitetura de uma busca híbrida

Arquitetura conceitual com execução paralela dos mecanismos de recuperação.

A busca lexical pode localizar termos específicos, enquanto a busca semântica pode recuperar informações relevantes expressas utilizando palavras diferentes.

Essa arquitetura é utilizada, por exemplo, em soluções que combinam índices textuais e vetoriais em uma mesma consulta. 

## 4.4.2. Por que combinar busca lexical e semântica?

Considere três perguntas relacionadas à nossa documentação técnica.

**Consulta 1 — Identificador exato**

O que significa o erro PAY-042?

Lexical

A correspondência exata do código é fundamental.

---

**Consulta 2 — Linguagem natural**

Quantas vezes posso repetir uma operação depois de uma falha temporária?

Semântica

O significado pode ser mais importante que as palavras utilizadas.

---

**Consulta 3 — Combinação de sinais**

Qual é a política de retry do Payment Service em operações de estorno?

Híbrida

Identificação do serviço, da terminologia técnica e da relação entre a regra e sua exceção.

Uma aplicação corporativa normalmente recebe diferentes tipos de consulta.

O usuário pode pesquisar utilizando nomes de classes, códigos de erro, endpoints, siglas ou descrições em linguagem natural.

A busca híbrida permite lidar com essa diversidade sem depender exclusivamente de um único mecanismo.

---

## 4.4.3. O problema da combinação de scores

Imagine que o BM25 retorne os seguintes scores\:

| Documento | BM25 Score |
|--------|--------|
| D3 | 12,50 |
| D7 | 10,20 |
| D1 | 8,70 |

E a busca semântica retorne\:

| Documento | Cosine Similarity |
|--------|--------|
| D1 | 0,93 |
| D2 | 0,88 |
| D7 | 0,85 |

Como combinar esses valores?

Uma primeira tentativa poderia ser\:

\[
Score_{híbrido}=Score_{BM25}+Score_{semântico}
\]

Entretanto, existe um problema: esses scores possuem escalas e significados diferentes.

### Comparação das escalas

Comparação numérica ilustrativa. Os valores não são diretamente comparáveis.

A soma direta poderia fazer com que o score lexical dominasse quase completamente o ranking final.

Existem diferentes maneiras de resolver esse problema, como normalização dos scores ou fusão baseada nas posições dos documentos.

Vamos estudar apenas uma delas, suficiente para compreender a essência da busca híbrida.

## 4.4.4. Reciprocal Rank Fusion (RRF)

O **Reciprocal Rank Fusion** é um algoritmo que combina diferentes rankings utilizando as posições dos documentos, em vez de seus scores originais.

O método foi apresentado por Cormack, Clarke e Büttcher em 2009. 

A ideia é simples\:

Documentos que aparecem em posições elevadas de um ou mais rankings recebem maior contribuição para o ranking combinado.

A fórmula é\:

\[
RRF(d)=
\sum_{r\in R}
\frac{1}{c+rank_r(d)}
\]

Onde\:

- \(d\) é o documento.
- \(R\) representa os rankings.
- \(rank_r(d)\) representa a posição do documento no ranking \(r\), começando em 1.
- \(c\) é uma constante, frequentemente configurada como 60.

Se um documento não estiver presente em determinado ranking, ele não recebe contribuição daquele ranking.

A constante \(c\) controla a influência das posições mais altas e não deve ser confundida com o parâmetro Top-K. 

### Exemplo de fusão de rankings

Considere a consulta\:

> Retry Payment Service: quantas vezes?

Ranking lexical

Ranking semântico

**Reciprocal Rank Fusion**

Ranking híbrido

Os rankings de entrada são hipotéticos. Os scores finais foram calculados pela fórmula RRF com c = 60.

Calculando o score de D1\:

\[
RRF(D1)=\frac{1}{60+3}+\frac{1}{60+1}
\]

\[
RRF(D1)\approx0.032266
\]

Calculando o score de D3\:

\[
RRF(D3)=\frac{1}{60+1}+\frac{1}{60+4}
\]

\[
RRF(D3)\approx0.032018
\]

O documento D1 passa a ocupar a primeira posição do ranking combinado.

Não precisamos comparar diretamente um score BM25 de 12,50 com uma similaridade de cosseno de 0,93.

Precisamos apenas considerar as posições dos documentos.

## 4.4.5. Implementação do RRF em Python

A implementação do algoritmo é relativamente simples.



```python
from collections import defaultdict

def reciprocal_rank_fusion(rankings, c=60):

    scores = defaultdict(float)

    for ranking in rankings:

        for rank, document_id in enumerate(
            ranking,
            start=1
        ):
            scores[document_id] += 1 / (c + rank)

    return sorted(
        scores.items(),
        key=lambda item: item[1],
        reverse=True
    )
```



Utilizando os rankings do exemplo anterior\:



```python
lexical_ranking = ["D3", "D7", "D1", "D8"]

semantic_ranking = ["D1", "D2", "D7", "D3"]

results = reciprocal_rank_fusion([
    lexical_ranking,
    semantic_ranking
])

for document_id, score in results:
    print(document_id, round(score, 5))
```



Resultado\:



```text
D1 0.03227
D3 0.03202
D7 0.03200
D2 0.01613
D8 0.01562
```



Essa implementação demonstra que a busca híbrida pode ser construída de maneira independente de frameworks especializados.

## 4.4.6. Comparação das três abordagens

### Adequação esperada por tipo de consulta

| **Tipo de consulta** | **BM25** | **Dense** | **Hybrid** |
|--------|--------|--------|--------|

Alta

Moderada

Limitada

Comparação qualitativa para fins didáticos, não um benchmark experimental. O desempenho depende do corpus, dos modelos e das configurações.

A busca híbrida também introduz trade-offs\:

| Vantagens | Desvantagens |
|--------|--------|
| Combina sinais complementares | Maior complexidade arquitetural |
| Pode melhorar a cobertura da recuperação | Manutenção de diferentes índices |
| Atende diferentes tipos de consulta | Custo computacional adicional |
| Reduz a dependência de um único mecanismo | Necessidade de configurar a fusão |

Para um assistente de documentação técnica corporativa, a busca híbrida é uma alternativa particularmente interessante a ser avaliada, pois essas documentações normalmente combinam linguagem natural e identificadores técnicos.

Entretanto, ela não garante que o ranking sempre será superior ao produzido por uma busca individual.

---

# 4.5. Top-K e filtros por metadados

Até agora, estudamos como produzir um ranking de documentos relevantes.

Entretanto, ainda precisamos responder a duas questões\:

- Quantos documentos devem ser recuperados?
- Quais documentos podem participar da busca?

Essas decisões são controladas, respectivamente, pelo Top-K e pelos filtros por metadados.

## 4.5.1. O que é Top-K?

Top-K representa a quantidade máxima de resultados que desejamos recuperar de um ranking.

Por exemplo\:



```python
results = retriever.search(
    query="Qual é a política de retry?",
    top_k=3
)
```



Nesse caso, o mecanismo deverá retornar até três resultados.

### Seleção dos melhores resultados

Ranking e scores hipotéticos.

O parâmetro é simples, mas possui grande influência sobre a qualidade e o custo da aplicação.

## 4.5.2. Top-K pequeno vs. Top-K grande

Imagine a seguinte pergunta\:

> Quantas tentativas são permitidas no Payment Service, qual é o intervalo entre elas e existem exceções?

Essa pergunta exige três informações diferentes.

**Top-K = 1**

Contexto reduzido, mas pode faltar informação.

**Top-K = 6**

Maior cobertura, mas pode incluir informações irrelevantes.

Informação necessária

Informação desnecessária

| Característica | Top-K pequeno | Top-K grande |
|--------|--------|--------|
| Volume de contexto | Menor | Maior |
| Risco de omitir informações | Maior | Potencialmente menor |
| Risco de ruído | Geralmente menor | Geralmente maior |
| Custo de geração | Potencialmente menor | Potencialmente maior |
| Cobertura de perguntas complexas | Limitada | Potencialmente maior |

O desafio consiste em recuperar informações suficientes sem introduzir quantidade excessiva de conteúdo desnecessário.

## 4.5.3. Relação entre Top-K e Chunk Size

Esses dois parâmetros não devem ser configurados isoladamente.

Imagine uma configuração\:



```python
chunk_size = 500
top_k = 10
```



Se cada chunk possuir exatamente 500 tokens\:

\[
Tokens_{recuperados}=500\times10=5.000
\]

Entretanto, se aumentarmos o tamanho dos chunks para 2.000 tokens e mantivermos o mesmo Top-K\:

\[
Tokens_{recuperados}=2.000\times10=20.000
\]

O número de resultados recuperados permanece igual, mas o volume de contexto enviado ao modelo quadruplica.

### Simulador interativo de Top-K

## Top-K e orçamento de contexto

Modelo hipotético com janela de 16.000 tokens, dos quais 4.000 estão reservados para instruções, histórico, pergunta e saída.

Top-K

**chunks**

> **Slider**
>
> Current value unavailable.
>
> **Range:** 1 to 20
>
> **Step:** 1

Tamanho médio de cada chunk

**tokens**

> **Slider**
>
> Current value unavailable.
>
> **Range:** 100 to 2000
>
> **Step:** 100

---

Tokens recuperados

Orçamento para documentos

# 12.000

Ocupação da janela de contexto

25%

Outros tokens

Contexto recuperado

Estimativa simplificada que pressupõe a recuperação e o envio de todos os K chunks, sem compressão ou remoção de duplicatas.

Esse exemplo conecta diretamente as decisões de chunking do módulo anterior aos desafios de janela de contexto, custo e latência discutidos no módulo 1.

## 4.5.4. Top-K não garante relevância

Imagine que o usuário faça uma pergunta sobre um assunto inexistente na base de conhecimento\:

> Qual é a política de férias dos colaboradores?

Nossa base contém apenas documentação sobre microsserviços.

Se configurarmos\:



```python
top_k = 3
```



O mecanismo de busca vetorial ainda poderá retornar os três documentos mais próximos, mesmo que nenhum deles seja realmente relevante.

CONSULTA SEM INFORMAÇÕES CORRESPONDENTES

**Qual é a política de férias?**

---

Scores hipotéticos de similaridade. Nenhum dos documentos contém a resposta.

Um mecanismo vetorial pode retornar os melhores vizinhos disponíveis, e não necessariamente vizinhos suficientemente relevantes.

Uma abordagem possível é adicionar um **limiar mínimo de similaridade (Similarity Threshold)**\.



```python
results = semantic_search(query, top_k=5)

filtered_results = [
    result
    for result in results
    if result["score"] >= 0.70
]
```



O valor 0,70 é apenas ilustrativo. Não existe um limiar universalmente adequado.

Ele precisa ser calibrado considerando o modelo de embeddings, a métrica de similaridade e o comportamento das consultas reais.

Um mecanismo de recuperação também deve admitir a possibilidade de retornar zero documentos.

---

## 4.5.5. Filtros por metadados

No módulo anterior, vimos que os chunks podem ser associados a informações complementares, como serviço, versão, departamento e origem.

Esses metadados permitem restringir o universo de documentos considerados durante a busca.

Considere novamente dois documentos.

DOCUMENTO D1

**Payment Service**

# 3 tentativas

---

service: payment-service

version: 2.1

status: active

DOCUMENTO D7

**Payment Service**

# 5 tentativas

---

service: payment-service

version: 1.0

status: deprecated

Ambos os documentos possuem alta similaridade com a consulta\:

> Quantas tentativas são permitidas no Payment Service?

Contudo, apenas o primeiro representa a versão vigente no nosso exemplo.

Não queremos depender da capacidade do LLM de identificar qual documento deve prevalecer depois que ambos já foram recuperados.

Podemos restringir a busca previamente.



```python
results = retriever.search(
    query="Quantas tentativas são permitidas?",
    top_k=3,
    filters={
        "service": "payment-service",
        "version": "2.1",
        "status": "active"
    }
)
```



Essa é uma interface conceitual. A sintaxe específica depende da biblioteca ou do mecanismo de busca utilizado.

## 4.5.6. Pre-filtering vs. Post-filtering

Existem duas abordagens conceituais para aplicar filtros.

### Pre-filtering

O filtro restringe os candidatos antes ou durante a recuperação, de acordo com a implementação do mecanismo.



```mermaid
flowchart LR
    A[(Todos os documentos)] --> B[Filtro de metadados]
    B --> C[Documentos elegíveis]
    C --> D[Busca e ranking]
    D --> E[Top-K]
```



### Post-filtering

O mecanismo realiza a busca e posteriormente remove os resultados que não atendem aos filtros.



```mermaid
flowchart LR
    A[(Todos os documentos)] --> B[Busca e ranking]
    B --> C[Top-K inicial]
    C --> D[Filtro de metadados]
    D --> E[Resultados restantes]
```



A diferença pode afetar significativamente a quantidade e a qualidade dos resultados retornados. 

### Exemplo comparativo

Considere o seguinte ranking inicial.

| Posição | Documento | Versão | Score |
|--------|--------|--------|--------|
| 1º | D7 — Retry | 1.0 | 0,95 |
| 2º | D1 — Tentativas | 2.1 | 0,93 |
| 3º | D8 — Inventory | 2.1 | 0,90 |
| 4º | D2 — Intervalo | 2.1 | 0,87 |
| 5º | D3 — Estorno | 2.1 | 0,85 |

Aplicaremos os filtros `service = payment-service` e `version = 2.1`, com Top-K igual a 3.

**Pre-filtering**

Primeiro restringe os candidatos

# 3

Resultados válidos

D1, D2, D3

**Post-filtering**

Primeiro seleciona o Top-K

D2 e D3 não entraram no Top-K inicial.

# 1

Resultado válido

D1

Exemplo simplificado, considerando pós-filtragem sobre o Top-K global sem recuperação de candidatos adicionais.

Embora existam três documentos válidos, a segunda abordagem retornou apenas um, porque outros documentos ocuparam posições no ranking inicial.

Esse comportamento precisa ser considerado ao projetar a recuperação.

## 4.5.7. Aplicações práticas dos filtros

| Tipo de filtro | Aplicação |
|--------|--------|
| `service` | Restringir a busca a um microsserviço específico. |
| `version` | Recuperar documentação de determinada versão. |
| `status` | Excluir documentos obsoletos. |
| `language` | Selecionar conteúdo em determinado idioma. |
| `tenant_id` | Auxiliar no isolamento de organizações. |
| `department` | Restringir a busca a um departamento. |
| `updated_at` | Delimitar períodos de atualização. |
| `document_type` | Pesquisar apenas ADRs, runbooks ou manuais. |
| `access_level` | Auxiliar na aplicação de regras de autorização. |

Em aplicações corporativas, filtros também fazem parte da estratégia de segurança.



```mermaid
flowchart TD
    A[Usuário autenticado] --> B[Identificar permissões]
    B --> C[Construir filtros de autorização]
    D[Pergunta] --> E[Retriever]
    C --> E
    E --> F[(Base de conhecimento)]
    F --> G[Documentos autorizados]
    G --> H[Contexto do LLM]
```



Por exemplo, um usuário pertencente à organização A não deve recuperar documentos privados da organização B.

As restrições devem ser determinadas pelo backend, utilizando a identidade e as permissões do usuário, e não simplesmente por instruções no prompt.

A aplicação precisa garantir que documentos não autorizados não cheguem ao LLM, ao usuário ou a outros componentes sem autorização.

O aprofundamento dessa questão ficará para o módulo de segurança e produção.

---

# 4.6. Demonstração integrada — Retrieval Playground

A demonstração abaixo reúne os principais conceitos do módulo.

O objetivo é permitir que os alunos comparem diferentes estratégias de recuperação sobre a mesma base de conhecimento.

# Retrieval Playground

Consulta do usuário

- Código de erro PAY\-042
- Pergunta em linguagem natural
- Política de retry completa
Current selection unavailable.

Estratégia de recuperação

- BM25
- Dense
- Hybrid
Current selection unavailable.

Top-K

> **Slider**
>
> Current value unavailable.
>
> **Range:** 1 to 8
>
> **Step:** 1

Filtros aplicados antes da seleção

- [ ] service = payment-service \(Current selection unavailable.)

- [ ] version = 2.1 \(Current selection unavailable.)

---

### Resultados recuperados

documentos

---

Evidências necessárias encontradas

# /

Cobertura das evidências

# %

[Reiniciar demonstração]

Simulação didática baseada em rankings e scores predefinidos. A fusão RRF, a aplicação dos filtros, a seleção Top-K e a cobertura das evidências são calculadas interativamente. Não utiliza um modelo de embeddings ou mecanismo BM25 real.

### Experimentos para realizar em sala

| Experimento | O que observar |
|--------|--------|
| Pesquisar PAY-042 utilizando BM25 e Dense, com K = 1 | Importância da correspondência exata. |
| Pesquisar utilizando linguagem natural | Diferença entre correspondência de termos e significado. |
| Alternar para Hybrid Search | Combinação dos rankings. |
| Desativar o filtro de versão | Recuperação de informações antigas. |
| Desativar o filtro de serviço | Recuperação de informações de outro microsserviço. |
| Aumentar o Top-K | Maior cobertura, acompanhada de possíveis documentos desnecessários. |
| Reduzir o Top-K para 1 na pergunta completa | Perda de evidências necessárias. |

Essa demonstração também ajuda a introduzir uma questão que será aprofundada no módulo de avaliação: como medir objetivamente a qualidade do Retriever?

---

# Recapitulação do módulo

### Mapa conceitual das estratégias de recuperação

```svg
<svg viewBox="0 0 350 340" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="75" y="5" width="200" height="36" rx="6" fill="#64748b" fill-opacity=".1" stroke="#94a3b8" /><text x="175" y="27" font-size="12" font-weight="600" text-anchor="middle" fill="currentColor">Information Retrieval</text><path d="M175 41 V57 H85 V69 M175 57 H265 V69" stroke="#94a3b8" stroke-width="1.5" fill="none" /><rect x="5" y="70" width="160" height="54" rx="6" fill="#2563eb" fill-opacity=".1" stroke="#2563eb" /><text x="85" y="90" font-size="12" font-weight="600" text-anchor="middle" fill="currentColor">Lexical Search</text><text x="85" y="108" font-size="10" text-anchor="middle" fill="currentColor">BM25 · Termos</text><rect x="185" y="70" width="160" height="54" rx="6" fill="#9333ea" fill-opacity=".1" stroke="#9333ea" /><text x="265" y="90" font-size="12" font-weight="600" text-anchor="middle" fill="currentColor">Dense Retrieval</text><text x="265" y="108" font-size="10" text-anchor="middle" fill="currentColor">Embeddings · Significado</text><path d="M85 124 V141 H175 V155 M265 124 V141 H175" stroke="#94a3b8" stroke-width="1.4" fill="none" /><rect x="85" y="156" width="180" height="47" rx="6" fill="#16a34a" fill-opacity=".1" stroke="#16a34a" /><text x="175" y="175" font-size="12" font-weight="600" text-anchor="middle" fill="currentColor">Hybrid Search</text><text x="175" y="190" font-size="10" text-anchor="middle" fill="currentColor">Combinação de rankings</text><rect x="5" y="221" width="135" height="44" rx="6" fill="#64748b" fill-opacity=".1" stroke="#94a3b8" /><text x="72" y="239" font-size="11" font-weight="600" text-anchor="middle" fill="currentColor">Filtros</text><text x="72" y="254" font-size="9" text-anchor="middle" fill="currentColor">Quais são elegíveis?</text><rect x="210" y="221" width="135" height="44" rx="6" fill="#64748b" fill-opacity=".1" stroke="#94a3b8" /><text x="277" y="239" font-size="11" font-weight="600" text-anchor="middle" fill="currentColor">Top-K</text><text x="277" y="254" font-size="9" text-anchor="middle" fill="currentColor">Quantos recuperar?</text><path d="M175 203 V281 M72 265 V281 H277 V265 M175 281 V293" stroke="#94a3b8" stroke-width="1.4" fill="none" /><rect x="53" y="294" width="244" height="36" rx="7" fill="#16a34a" fill-opacity=".13" stroke="#16a34a" /><text x="175" y="316" font-size="12" font-weight="600" text-anchor="middle" fill="currentColor">Contexto candidato para o LLM</text></svg>
```

Filtros e Top-K também podem ser utilizados individualmente com recuperação lexical ou semântica.

| Conceito | Principal responsabilidade |
|--------|--------|
| Information Retrieval | Identificar informações relevantes. |
| Índice invertido | Localizar documentos associados a termos. |
| BM25 | Classificar documentos por relevância lexical. |
| Dense Retrieval | Recuperar documentos por similaridade vetorial. |
| Hybrid Search | Combinar diferentes sinais de recuperação. |
| RRF | Combinar rankings utilizando suas posições. |
| Top-K | Limitar a quantidade de resultados. |
| Similarity Threshold | Excluir resultados com scores insuficientes. |
| Metadata Filtering | Restringir os documentos elegíveis. |

A principal conclusão deste módulo é que recuperar informações não significa apenas encontrar os vetores mais próximos.

Uma recuperação de qualidade depende da estratégia de busca, das características da consulta, dos metadados e da quantidade de informações disponibilizadas ao modelo.

---

# Exercício de fixação

### Teste de conhecimento

/6 respondidas

---

# Transição para o módulo 5

Sugestão de fala para o encerramento\:

> Agora sabemos como preparar nossa base de conhecimento e como recuperar informações relevantes utilizando busca lexical, semântica ou híbrida.
>
> Entretanto, recuperar os documentos corretos ainda não significa produzir uma resposta correta.
>
> Precisamos decidir como organizar esses documentos, como inseri-los no contexto do LLM, como orientar o modelo a utilizar as evidências disponíveis e como lidar com situações em que as informações recuperadas são insuficientes.
>
> Essa é a próxima etapa da nossa arquitetura: a geração de respostas contextualizadas.

---

# Referências bibliográficas e materiais complementares

**BM25 Similarity — Elasticsearch**

Documentação sobre os parâmetros de saturação de frequência e normalização do comprimento de documentos.



---

**Dense Passage Retrieval for Open-Domain Question Answering**

Karpukhin et al., EMNLP, 2020. Trabalho de referência sobre recuperação de informações utilizando representações densas.



---

**Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods**

Cormack, Clarke e Büttcher, SIGIR, 2009. Trabalho que apresenta o algoritmo RRF.



---

**Hybrid Search Overview**

Microsoft Azure AI Search. Referência sobre combinação de recuperação lexical e vetorial.



---

**Semantic Search — Sentence Transformers**

Referência sobre recuperação semântica simétrica e assimétrica.



# Observações para o professor

Considerando os 20 minutos disponíveis, priorizaria os seguintes conteúdos\:

| Conteúdo | Prioridade |
|--------|--------|
| Motivação para recuperação de informações | Essencial |
| Busca lexical | Essencial |
| Índice invertido | Explicação breve |
| TF, IDF e normalização | Essencial |
| Fórmula matemática do BM25 | Complementar |
| BM25 Playground | Complementar |
| Dense Retrieval | Essencial |
| Limitações da busca semântica | Essencial |
| Hybrid Search | Essencial |
| Conceito de RRF | Essencial |
| Implementação matemática do RRF | Complementar |
| Top-K | Essencial |
| Relação entre Top-K e Chunk Size | Essencial |
| Similarity Threshold | Complementar |
| Filtros por metadados | Essencial |
| Pre-filtering vs. Post-filtering | Essencial |
| Retrieval Playground | Essencial |

Mantive o módulo restrito aos quatro assuntos definidos na grade, sem introduzir Reranking, Cross-Encoders, Query Rewriting, Multi-Query Retrieval ou HyDE. Esses assuntos permanecem reservados para o módulo avançado.

Incluí índice invertido, RRF e Similarity Threshold como conceitos auxiliares para explicar o funcionamento das estratégias principais. Os exemplos de serviços são fictícios, os rankings simulados estão identificados e os códigos com dependências externas não foram executados.

Para respeitar o tempo, utilizaria o Retrieval Playground como demonstração principal, deixando as derivações matemáticas e implementações individuais como material complementar.

A mensagem que os desenvolvedores devem levar deste módulo é\:

**Um bom Retriever não é aquele que simplesmente encontra documentos semelhantes, mas aquele que disponibiliza evidências relevantes, suficientes, atualizadas e autorizadas para fundamentar a resposta do LLM.**
