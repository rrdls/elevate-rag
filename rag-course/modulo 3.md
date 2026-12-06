# **Módulo 3 — Preparação e indexação dos dados**

**Duração:** 25 minutos\
**Público-alvo:** Desenvolvedores de software pleno e sênior\
**Objetivo:** Compreender como transformar dados e documentos em unidades de conhecimento que possam ser recuperadas eficientemente por uma aplicação RAG.

No módulo anterior, estudamos os dois grandes pipelines que compõem uma arquitetura RAG. Neste módulo, vamos aprofundar o primeiro deles: o **Indexing Pipeline**.

A questão central deste capítulo é:

> Como transformar uma base de conhecimento composta por milhares de documentos em informações que possam ser localizadas computacionalmente de acordo com sua relevância para uma pergunta?

## **Distribuição do tempo**

| Seção                                       | Duração    |
| ------------------------------------------- | ---------- |
| 3.1. Visão geral do pipeline de indexação   | 2 min      |
| 3.2. Ingestão e processamento de documentos | 4 min      |
| 3.3. Chunking                               | 8 min      |
| 3.4. Embeddings                             | 7 min      |
| 3.5. Métricas de similaridade               | 3 min      |
| 3.6. Armazenamento e indexação              | 1 min      |
| **Total**                                   | **25 min** |

# **3.1. Visão geral do pipeline de indexação**

Imagine que nossa organização possui milhares de documentos técnicos distribuídos em diferentes fontes: repositórios Git, arquivos PDF, páginas HTML, documentos Markdown e sistemas internos.

Esses documentos foram originalmente produzidos para consumo humano, e não necessariamente para mecanismos automatizados de recuperação de informações.

Precisamos, portanto, preparar esse conhecimento.

### **Indexing Pipeline**

Pipeline de indexação de uma aplicação RAG baseada em recuperação vetorial. Em uma abordagem exclusivamente lexical, a etapa de embeddings não é necessária.

Cada etapa possui uma responsabilidade específica.

| Etapa        | Responsabilidade                                                       |
| ------------ | ---------------------------------------------------------------------- |
| Ingestão     | Obter os dados das fontes originais.                                   |
| Parsing      | Extrair conteúdo e estrutura dos documentos.                           |
| Normalização | Preparar e padronizar as informações.                                  |
| Chunking     | Dividir o conteúdo em unidades recuperáveis.                           |
| Metadados    | Preservar informações sobre origem e contexto.                         |
| Embeddings   | Representar computacionalmente características semânticas do conteúdo. |
| Indexação    | Disponibilizar as informações para busca.                              |

Um princípio importante para toda a aula:

**A qualidade da resposta de um RAG começa antes mesmo de o usuário realizar uma pergunta.**

Se o conhecimento for mal preparado, as etapas posteriores de recuperação e geração poderão ser prejudicadas.

# **3.2. Ingestão e processamento de documentos**

## **3.2.1. Fontes de conhecimento**

Uma aplicação RAG pode utilizar diferentes fontes de informações.

Documentos

PDF, DOCX, TXT

Repositórios

Código, README, ADR

Web

HTML e wikis

Bancos de dados

SQL e NoSQL

APIs

JSON e serviços

Armazenamento

S3 e Drive

O primeiro desafio é extrair as informações dessas fontes de maneira que possam ser utilizadas pelo restante do pipeline.

Normalmente, essa responsabilidade pertence a componentes conhecidos como **Document Loaders** e **Parsers**.

\#chatgpt-mermaid-\_r_849\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_849\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_849\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_849\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_849\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_849\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_849\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_849\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_849\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_849\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_849\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_849\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_849\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_849\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_849\_ p{margin:0;}#chatgpt-mermaid-\_r_849\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_849\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_849\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_849\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_849\_ .label text,#chatgpt-mermaid-\_r_849\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_849\_ .node rect,#chatgpt-mermaid-\_r_849\_ .node circle,#chatgpt-mermaid-\_r_849\_ .node ellipse,#chatgpt-mermaid-\_r_849\_ .node polygon,#chatgpt-mermaid-\_r_849\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_849\_ .rough-node .label text,#chatgpt-mermaid-\_r_849\_ .node .label text,#chatgpt-mermaid-\_r_849\_ .image-shape .label,#chatgpt-mermaid-\_r_849\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_849\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_849\_ .rough-node .label,#chatgpt-mermaid-\_r_849\_ .node .label,#chatgpt-mermaid-\_r_849\_ .image-shape .label,#chatgpt-mermaid-\_r_849\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_849\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_849\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_849\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_849\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_849\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_849\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_849\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_849\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_849\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_849\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_849\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_849\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_849\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_849\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_849\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_849\_ .icon-shape,#chatgpt-mermaid-\_r_849\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_849\_ .icon-shape p,#chatgpt-mermaid-\_r_849\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_849\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_849\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_849\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_849\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_849\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_849\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_849\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_849\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_849\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_849\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_849\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_849\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_849\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_849\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_849\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_849\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_849\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_849\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_849\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_849\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_849\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_849\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_849\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_849\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_849\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_849\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_849\_ .node rect,#chatgpt-mermaid-\_r_849\_ .node circle,#chatgpt-mermaid-\_r_849\_ .node ellipse,#chatgpt-mermaid-\_r_849\_ .node polygon,#chatgpt-mermaid-\_r_849\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_849\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_849\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_849\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_849\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_849\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Fontes de dadosDocument LoaderParserDocumento normalizado

Embora bibliotecas possam abstrair essas operações, é importante compreender suas responsabilidades.

## **3.2.2. Extração de conteúdo — Parsing**

Parsing é o processo de interpretar a estrutura de um documento e extrair seu conteúdo em um formato adequado para processamento.

O desafio é que diferentes formatos representam informações de maneiras diferentes.

| Formato          | Desafios de extração                               |
| ---------------- | -------------------------------------------------- |
| PDF              | Colunas, tabelas, imagens e ordem de leitura.      |
| HTML             | Menus, anúncios, navegação e conteúdo principal.   |
| Markdown         | Preservação de títulos, seções e blocos de código. |
| DOCX             | Tabelas, estilos, listas e hierarquia de conteúdo. |
| Código-fonte     | Preservação de classes, funções e dependências.    |
| PDF digitalizado | Reconhecimento óptico de caracteres (OCR).         |

### **Exemplo: extração de uma tabela**

Imagine a seguinte tabela presente na documentação de um serviço.

DOCUMENTO PDF ORIGINAL

### **Payment Service — Configurações**

| **Parâmetro** | **Valor**    |
| ------------- | ------------ |
| Timeout       | 5 segundos   |
| Retry         | 3 tentativas |
| Intervalo     | 2 segundos   |

Extração inadequada

Parâmetro\
Valor\
Timeout\
Retry\
Intervalo\
5 segundos\
3 tentativas\
2 segundos

As relações explícitas entre parâmetros e valores foram perdidas.

Extração estruturada

Timeout: 5 segundos.\
\
Retry: 3 tentativas.\
\
Intervalo: 2 segundos.

As relações entre as informações foram preservadas.

Observe que o problema pode surgir antes mesmo de gerarmos embeddings.

Se o parser extrair o documento incorretamente, o restante do pipeline trabalhará sobre informações potencialmente inconsistentes.

O parsing não deve ser entendido apenas como extração de texto, mas também como **preservação da estrutura e do significado do documento**.

## **3.2.3. Limpeza e normalização**

Após a extração, podemos aplicar operações para melhorar a qualidade dos dados.

Exemplos incluem remoção de cabeçalhos e rodapés repetitivos, eliminação de conteúdo duplicado, normalização de espaços, remoção de elementos de navegação e correção de problemas de codificação.

ANTES

ACME CORPORATION\
\
&#x20;       Confidencial — Página 12

O Payment Service possui timeout de 5 segundos.

www\.acme.example\
\
&#x20;       Página 12 de 150\
\
&#x20;       Todos os direitos reservados.

DEPOIS

O Payment Service possui timeout de 5 segundos.

Elementos repetitivos podem ser removidos do texto indexado, preservando informações importantes, como a página de origem e a classificação de acesso, nos metadados.

Entretanto, limpeza excessiva também pode prejudicar a qualidade dos dados.

Por exemplo, remover indiscriminadamente símbolos de um documento técnico poderia transformar:

```
timeout <= 5000ms
```

em:

```
timeout 5000ms
```

A expressão perdeu parte de seu significado.

Da mesma forma, remover indentação de código Python, operadores matemáticos ou caracteres de endpoints pode comprometer o conteúdo.

## **3.2.4. Metadados**

Metadados são informações adicionais associadas aos documentos ou aos seus fragmentos.

Eles permitem preservar características que não estão necessariamente representadas no conteúdo textual.

### **Exemplo**

```
{
  "id": "payment-001",
  "content": "O timeout padrão do serviço é de 5 segundos.",
  "metadata": {
    "source": "payment-service.md",
    "service": "payment-service",
    "version": "2.1",
    "section": "Timeout",
    "department": "engineering",
    "language": "pt-BR",
    "access_level": "internal"
  }
}
```

Os metadados desempenham funções importantes:

| Metadado       | Aplicação                                     |
| -------------- | --------------------------------------------- |
| `source`       | Identificar a origem da informação.           |
| `page`         | Referenciar páginas de documentos.            |
| `version`      | Diferenciar versões de um sistema.            |
| `section`      | Preservar a estrutura do documento.           |
| `department`   | Restringir buscas por departamento.           |
| `access_level` | Auxiliar na aplicação de políticas de acesso. |
| `updated_at`   | Identificar informações recentes.             |
| `document_id`  | Atualizar ou excluir registros relacionados.  |

### **Exemplo: documentos conflitantes**

**Payment Service**

version: 1.0

# **30 segundos**

Timeout padrão

Versão antiga

**Payment Service**

version: 2.1

# **5 segundos**

Timeout padrão

Versão vigente no exemplo

**Filtro: version = 2.1**

**Timeout: 5 segundos**

Informação correspondente à versão solicitada.

Sem metadados, o mecanismo de recuperação poderia retornar documentos de versões diferentes e fornecer informações conflitantes ao LLM.

Os metadados também são fundamentais para filtros, rastreabilidade e controle de acesso. Entretanto, apenas armazenar um campo de permissão não protege os dados: a aplicação precisa efetivamente aplicar suas regras de autorização antes de disponibilizar o conteúdo.

# **3.3. Chunking**

## **3.3.1. O que é chunking?**

Chunking é o processo de dividir documentos em unidades menores de informação, denominadas **chunks**, que poderão ser indexadas e recuperadas individualmente.

Em vez de tratar um documento inteiro como uma única unidade de conhecimento, passamos a trabalhar com fragmentos.

Um documento passa a ser representado por múltiplas unidades recuperáveis de conhecimento.

## **3.3.2. Por que precisamos de chunking?**

Imagine um documento de 100 páginas sobre o Payment Service contendo informações sobre autenticação, implantação, timeout, retry, monitoramento, circuit breaker e regras de negócio.

O usuário realiza a seguinte pergunta:

> Qual é o timeout padrão do Payment Service?

Precisamos recuperar as 100 páginas para responder a essa pergunta?

**Sem chunking**

Grande volume de informações desnecessárias.

**Com chunking**

Recuperação mais granular e seletiva.

Informação necessária para responder à pergunta.

O chunking permite:

- Melhor granularidade na recuperação.
- Redução do volume de contexto enviado ao LLM.
- Representações vetoriais mais específicas.
- Adequação aos limites de entrada dos modelos de embeddings.
- Redução potencial de custo, latência e ruído.

Entretanto, dividir documentos também introduz um novo problema: podemos separar informações que deveriam permanecer juntas.

## **3.3.3. O problema da fragmentação**

Considere o seguinte conteúdo:

**Documento original**

O Payment Service realiza até 3 tentativas em caso de falhas transitórias. Entretanto, esse comportamento não se aplica a operações de estorno, que não devem ser repetidas automaticamente.

Imagine que o documento seja dividido da seguinte forma:

CHUNK 1

O Payment Service realiza até 3 tentativas em caso de falhas transitórias.

CHUNK 2

Entretanto, esse comportamento não se aplica a operações de estorno, que não devem ser repetidas automaticamente.

Se apenas o primeiro chunk for recuperado, o LLM poderá concluir incorretamente que todas as operações de pagamento permitem retry.

O segundo chunk contém uma exceção fundamental, mas também faz referência a uma informação anterior por meio da expressão "esse comportamento".

Esse exemplo evidencia dois problemas:

- Perda de contexto.
- Separação de regras e suas respectivas exceções.

**Um bom chunk não deve apenas respeitar um limite de tamanho. Ele deve preservar uma unidade de informação significativa.**

A partir disso, surgem diferentes estratégias de chunking.

## **3.3.4. Fixed-size Chunking**

É uma das estratégias mais simples de divisão de documentos.

Consiste em dividir o conteúdo utilizando um tamanho predefinido, normalmente medido em caracteres ou tokens.

Por exemplo:

```
chunk_size = 500chunk_overlap = 0
```

Se a unidade utilizada for tokens, cada chunk terá até 500 tokens.

### **Divisão por tamanho fixo**

### **Exemplo de implementação**

Para demonstrar o algoritmo sem depender de bibliotecas, podemos utilizar uma divisão baseada em palavras.

```
def fixed_size_chunking(text, chunk_size):    words = text.split()    return [        " ".join(words[i:i + chunk_size])        for i in range(0, len(words), chunk_size)    ]
```

Utilizando o seguinte conteúdo:

```
O Payment Service possui timeout de 5 segundos.
Em caso de falha transitória, permite até 3 tentativas.
O intervalo entre tentativas é de 2 segundos.
```

Com `chunk_size = 10` palavras, teremos:

CHUNK 1

O Payment Service possui timeout de 5 segundos. Em caso

CHUNK 2

de falha transitória, permite até 3 tentativas. O intervalo entre

CHUNK 3

tentativas é de 2 segundos.

Observe que as divisões ocorrem independentemente da estrutura das frases.

| Vantagens                 | Desvantagens                         |
| ------------------------- | ------------------------------------ |
| Implementação simples     | Pode interromper frases              |
| Baixo custo computacional | Ignora a estrutura documental        |
| Tamanho previsível        | Pode separar conceitos relacionados  |
| Fácil parametrização      | Pode gerar chunks pouco informativos |

## **3.3.5. Chunk Overlap**

Uma estratégia para minimizar a perda de informação entre chunks é utilizar sobreposição.

O **Chunk Overlap** determina quanto conteúdo será compartilhado entre chunks consecutivos.

Por exemplo:

```
chunk_size = 500chunk_overlap = 100
```

Nesse cenário, o próximo chunk começa 400 tokens após o início do anterior, produzindo uma sobreposição de 100 tokens.

### **Chunks com sobreposição**

Chunks de até 500 tokens, com overlap de 100 tokens. O último chunk pode ser menor.

### **Exemplo textual**

CHUNK 1

O Payment Service realiza até 3 tentativas em caso de falhas transitórias. Operações de estorno são uma exceção.

CHUNK 2

Operações de estorno são uma exceção. Essas operações não devem ser repetidas automaticamente.

A sobreposição ajuda a preservar a continuidade entre fragmentos, embora não garanta que todas as dependências semânticas sejam mantidas.

### **Implementação em Python**

```
def chunk_with_overlap(text, chunk_size, overlap):    if not 0 <= overlap < chunk_size:        raise ValueError("Overlap inválido")    words = text.split()    step = chunk_size - overlap    chunks = []    for i in range(0, len(words), step):        chunk = words[i:i + chunk_size]        chunks.append(" ".join(chunk))        if i + chunk_size >= len(words):            break    return chunks
```

O exemplo utiliza palavras para simplificar a lógica. Uma implementação baseada em tokens deve utilizar um tokenizador compatível com o modelo escolhido.

### **Simulador interativo de chunking**

## **Chunking Playground**

Modifique os parâmetros e observe como o mesmo documento é dividido.

Chunk Size

**12 palavras**

Chunk Overlap

**3 palavras**

Documento original

# **34**

palavras

Chunks gerados

# **4**

fragmentos

Volume indexado

# **43**

palavras

Documento original

O Payment Service possui timeout de 5 segundos. Em caso de falha transitória, permite até 3 tentativas. O intervalo entre tentativas é de 2 segundos. O circuit breaker é ativado após 5 falhas consecutivas.

**Chunk 1**

12 palavras

O

Payment

Service

possui

timeout

de

5

segundos.

Em

caso

de

falha

**Chunk 2**

12 palavras

caso

de

falha

transitória,

permite

até

3

tentativas.

O

intervalo

entre

tentativas

**Chunk 3**

12 palavras

intervalo

entre

tentativas

é

de

2

segundos.

O

circuit

breaker

é

ativado

**Chunk 4**

7 palavras

breaker

é

ativado

após

5

falhas

consecutivas.

Conteúdo repetido do chunk anterior.

&#x20;Restaurar parâmetros

**Pergunta para a turma:** quanto maior o overlap, melhor será o RAG?

Não necessariamente. Overlaps maiores aumentam a redundância, o número potencial de chunks, o volume de armazenamento e o custo de geração dos embeddings. Também podem fazer com que o mecanismo de recuperação retorne diversos chunks contendo praticamente a mesma informação.

## **3.3.6. Recursive Chunking**

O Recursive Chunking tenta respeitar separadores naturais do conteúdo antes de recorrer a divisões menores.

Em vez de simplesmente dividir um documento a cada quantidade fixa de caracteres, o algoritmo utiliza uma hierarquia de separadores.

Uma estratégia possível seria:

**Seções**

Títulos e subtítulos

Se o fragmento ainda exceder o limite

**Parágrafos**

Separados por linhas em branco

Se o fragmento ainda exceder o limite

**Frases**

Pontos e outros delimitadores

Se o fragmento ainda exceder o limite

**Palavras**

Espaços

Se o fragmento ainda exceder o limite

**Caracteres**

Último recurso

O objetivo é preservar unidades maiores e estruturalmente coerentes sempre que possível.

### **Exemplo**

Considere a documentação Markdown:

```
# Payment Service

## Timeout

O timeout padrão é de 5 segundos.

## Retry

São permitidas até 3 tentativas em caso de
falhas transitórias.

O intervalo entre tentativas é de 2 segundos.

## Circuit Breaker

Ativado após 5 falhas consecutivas.
```

Um splitter configurado para respeitar títulos e parágrafos poderia produzir os seguintes chunks:

CHUNK 1

**Payment Service > Timeout**

O timeout padrão é de 5 segundos.

CHUNK 2

**Payment Service > Retry**

São permitidas até 3 tentativas em caso de falhas transitórias.\
\
O intervalo entre tentativas é de 2 segundos.

CHUNK 3

**Payment Service > Circuit Breaker**

Ativado após 5 falhas consecutivas.

Exemplo de resultado desejável de uma divisão orientada à estrutura, supondo que cada seção caiba no limite definido.

### **Algoritmo conceitual**

\#chatgpt-mermaid-\_r_89j\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_89j\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_89j\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_89j\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_89j\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_89j\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_89j\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_89j\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_89j\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_89j\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_89j\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_89j\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_89j\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_89j\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_89j\_ p{margin:0;}#chatgpt-mermaid-\_r_89j\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_89j\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_89j\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_89j\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_89j\_ .label text,#chatgpt-mermaid-\_r_89j\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_89j\_ .node rect,#chatgpt-mermaid-\_r_89j\_ .node circle,#chatgpt-mermaid-\_r_89j\_ .node ellipse,#chatgpt-mermaid-\_r_89j\_ .node polygon,#chatgpt-mermaid-\_r_89j\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_89j\_ .rough-node .label text,#chatgpt-mermaid-\_r_89j\_ .node .label text,#chatgpt-mermaid-\_r_89j\_ .image-shape .label,#chatgpt-mermaid-\_r_89j\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_89j\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_89j\_ .rough-node .label,#chatgpt-mermaid-\_r_89j\_ .node .label,#chatgpt-mermaid-\_r_89j\_ .image-shape .label,#chatgpt-mermaid-\_r_89j\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_89j\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_89j\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_89j\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_89j\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_89j\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_89j\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_89j\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_89j\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_89j\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_89j\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_89j\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_89j\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_89j\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_89j\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_89j\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_89j\_ .icon-shape,#chatgpt-mermaid-\_r_89j\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_89j\_ .icon-shape p,#chatgpt-mermaid-\_r_89j\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_89j\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_89j\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_89j\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_89j\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_89j\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_89j\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_89j\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_89j\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_89j\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_89j\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_89j\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_89j\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_89j\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_89j\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_89j\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_89j\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_89j\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_89j\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_89j\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_89j\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_89j\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_89j\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_89j\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_89j\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_89j\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_89j\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_89j\_ .node rect,#chatgpt-mermaid-\_r_89j\_ .node circle,#chatgpt-mermaid-\_r_89j\_ .node ellipse,#chatgpt-mermaid-\_r_89j\_ .node polygon,#chatgpt-mermaid-\_r_89j\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_89j\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_89j\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_89j\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_89j\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_89j\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}DocumentoSelecionar separadorDividir conteúdoFragmento cabe no limite?Preservar fragmentoUtilizar separador maisgranularAgrupar fragmentoscompatíveisChunks finaisSimNão

### **Exemplo com LangChain**

```
from langchain_text_splitters import (    RecursiveCharacterTextSplitter)splitter = RecursiveCharacterTextSplitter(    chunk_size=500,    chunk_overlap=50,    separators=["\n\n", "\n", ". ", " ", ""])chunks = splitter.split_text(document)
```

Nesse exemplo, o tamanho padrão é medido em caracteres. Os separadores são explicitamente configurados para tentar preservar parágrafos, linhas e frases antes de recorrer a divisões mais granulares.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub



É importante distinguir uma divisão recursiva genérica de um parser específico para Markdown: preservar a hierarquia de títulos pode exigir processamento estrutural adicional.

O Recursive Chunking costuma ser um bom ponto de partida para documentos textuais heterogêneos.

## **3.3.7. Semantic Chunking**

Enquanto o Fixed-size Chunking utiliza tamanho e o Recursive Chunking utiliza separadores estruturais, o **Semantic Chunking** procura utilizar o significado do conteúdo para determinar os pontos de divisão.

A ideia é manter informações semanticamente relacionadas no mesmo chunk.

Uma implementação comum utiliza embeddings para representar frases ou grupos de frases e calcular a diferença semântica entre segmentos consecutivos.

### **Identificação de mudanças de assunto**

TIMEOUT

O timeout padrão do serviço é de 5 segundos.

Similaridade: 0.93&#x20;

TIMEOUT

Requisições que ultrapassarem esse limite serão interrompidas.

Similaridade: 0.38 — ponto de divisão

RETRY

O serviço permite até 3 tentativas.

Similaridade: 0.91&#x20;

RETRY

O intervalo entre tentativas é de 2 segundos.

Similaridade: 0.42 — ponto de divisão

CIRCUIT BREAKER

O circuit breaker é ativado após 5 falhas consecutivas.

Similaridade: 0.89&#x20;

CIRCUIT BREAKER

Após a ativação, novas requisições podem ser rejeitadas.

Valores hipotéticos de similaridade. O limiar de 0,60 é utilizado exclusivamente para ilustrar o algoritmo.

Nesse exemplo, uma mudança significativa na similaridade indica um possível limite entre assuntos diferentes.

### **Fluxo conceitual**

\#chatgpt-mermaid-\_r_8aa\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_8aa\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_8aa\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_8aa\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_8aa\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8aa\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_8aa\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_8aa\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_8aa\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_8aa\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_8aa\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_8aa\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8aa\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8aa\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_8aa\_ p{margin:0;}#chatgpt-mermaid-\_r_8aa\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8aa\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8aa\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8aa\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_8aa\_ .label text,#chatgpt-mermaid-\_r_8aa\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8aa\_ .node rect,#chatgpt-mermaid-\_r_8aa\_ .node circle,#chatgpt-mermaid-\_r_8aa\_ .node ellipse,#chatgpt-mermaid-\_r_8aa\_ .node polygon,#chatgpt-mermaid-\_r_8aa\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_8aa\_ .rough-node .label text,#chatgpt-mermaid-\_r_8aa\_ .node .label text,#chatgpt-mermaid-\_r_8aa\_ .image-shape .label,#chatgpt-mermaid-\_r_8aa\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_8aa\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_8aa\_ .rough-node .label,#chatgpt-mermaid-\_r_8aa\_ .node .label,#chatgpt-mermaid-\_r_8aa\_ .image-shape .label,#chatgpt-mermaid-\_r_8aa\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_8aa\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_8aa\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8aa\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8aa\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_8aa\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_8aa\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_8aa\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_8aa\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_8aa\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_8aa\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_8aa\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8aa\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8aa\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_8aa\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8aa\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_8aa\_ .icon-shape,#chatgpt-mermaid-\_r_8aa\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_8aa\_ .icon-shape p,#chatgpt-mermaid-\_r_8aa\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_8aa\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_8aa\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_8aa\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_8aa\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_8aa\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_8aa\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_8aa\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_8aa\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_8aa\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8aa\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_8aa\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_8aa\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_8aa\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8aa\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_8aa\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_8aa\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8aa\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_8aa\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_8aa\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8aa\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_8aa\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8aa\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_8aa\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_8aa\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_8aa\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_8aa\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_8aa\_ .node rect,#chatgpt-mermaid-\_r_8aa\_ .node circle,#chatgpt-mermaid-\_r_8aa\_ .node ellipse,#chatgpt-mermaid-\_r_8aa\_ .node polygon,#chatgpt-mermaid-\_r_8aa\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_8aa\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_8aa\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_8aa\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_8aa\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8aa\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}DocumentoSeparar frases ou segmentosGerar embeddingsComparar segmentosconsecutivosIdentificar mudançassemânticasAgrupar segmentosrelacionadosChunks semânticos

| Vantagens                           | Desvantagens                                |
| ----------------------------------- | ------------------------------------------- |
| Considera o significado do texto    | Maior custo de processamento                |
| Pode preservar unidades conceituais | Requer configuração de critérios de divisão |
| Menor dependência de tamanho fixo   | Chunks podem ter tamanhos muito diferentes  |
| Útil em textos pouco estruturados   | Depende da qualidade dos embeddings         |

O Semantic Chunking não é necessariamente superior às estratégias mais simples. A escolha precisa considerar o tipo de documento e a qualidade da recuperação obtida.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn+1



O funcionamento detalhado dos embeddings será abordado na próxima seção.

## **3.3.8. Chunk Size: pequeno ou grande?**

O tamanho do chunk é uma decisão arquitetural que influencia diretamente o comportamento da recuperação.

**Chunks pequenos**

Maior granularidade.

**Chunks grandes**

Maior quantidade de contexto por fragmento.

| Característica                             | Chunks pequenos      | Chunks grandes       |
| ------------------------------------------ | -------------------- | -------------------- |
| Granularidade                              | Maior                | Menor                |
| Contexto por fragmento                     | Menor                | Maior                |
| Risco de fragmentação                      | Maior                | Menor                |
| Ruído por fragmento                        | Potencialmente menor | Potencialmente maior |
| Número de registros                        | Maior                | Menor                |
| Especificidade dos embeddings              | Potencialmente maior | Pode diluir assuntos |
| Tokens enviados ao recuperar o mesmo Top-K | Menor                | Maior                |

### **Exemplo prático**

PERGUNTA

Por que o Payment Service não realiza retry em operações de estorno?

**Chunk pequeno demais**

Operações de estorno não possuem retry automático.

Identifica a regra, mas não explica sua justificativa.

**Chunk com contexto suficiente**

Operações de estorno não possuem retry automático porque o provedor externo não garante idempotência. Uma nova tentativa pode produzir um estorno duplicado.

Contém a regra e sua justificativa.

**Chunk grande demais**

Configurações de autenticação, timeout, deploy, logs, retry, monitoramento, circuit breaker, operações de estorno e outros procedimentos do Payment Service...

Pode incluir a informação desejada, mas também diversos assuntos irrelevantes.

O tamanho ideal não é necessariamente aquele que produz os menores ou maiores chunks, mas aquele que preserva informações suficientes para responder às perguntas esperadas.

## **3.3.9. Comparação entre estratégias**

| Característica                   | Fixed-size | Recursive                               | Semantic         |
| -------------------------------- | ---------- | --------------------------------------- | ---------------- |
| Critério de divisão              | Tamanho    | Separadores estruturais                 | Significado      |
| Complexidade                     | Baixa      | Baixa a moderada                        | Moderada a alta  |
| Custo de processamento           | Baixo      | Geralmente baixo                        | Geralmente maior |
| Preservação de estrutura         | Limitada   | Boa, dependendo dos separadores         | Variável         |
| Utiliza embeddings para dividir? | Não        | Não                                     | Frequentemente   |
| Previsibilidade do tamanho       | Alta       | Alta, respeitando a unidade configurada | Variável         |

### **Qual configuração utilizar inicialmente?**

Como ponto de partida experimental para documentação técnica textual:

| Parâmetro     | Configuração sugerida                  |
| ------------- | -------------------------------------- |
| Estratégia    | Recursive Chunking                     |
| Chunk Size    | 300 a 500 tokens                       |
| Chunk Overlap | Aproximadamente 10% a 15%              |
| Metadados     | Documento, seção, versão e origem      |
| Validação     | Perguntas representativas da aplicação |

Esses valores são sugestões iniciais para experimentação, não regras universais.

Documentos jurídicos, códigos-fonte, tabelas, manuais técnicos e registros de conversas podem exigir estratégias completamente diferentes.

# **3.4. Embeddings**

## **3.4.1. Motivação: como pesquisar por significado?**

Até agora, conseguimos transformar documentos em unidades menores de conhecimento.

Entretanto, surge uma nova questão:

> Como determinar quais chunks são relevantes para uma pergunta, mesmo quando eles utilizam palavras diferentes?

Considere os seguintes textos:

PERGUNTA

**Como recuperar uma senha esquecida?**

**Documento 1**\
Procedimento para redefinir credenciais de acesso.

Semanticamente relacionado

**Documento 2**\
Requisitos mínimos para criação de senhas fortes.

Relacionado ao assunto, mas não responde à pergunta

**Documento 3**\
Configuração do timeout do Payment Service.

Não relacionado

O primeiro documento não utiliza diretamente os termos "recuperar", "senha" ou "esquecida".

Mesmo assim, conseguimos perceber que ele trata de um conceito próximo ao da pergunta.

Como representar essa relação computacionalmente?

Uma das principais abordagens utilizadas é a geração de embeddings.

## **3.4.2. O que são embeddings?**

Um embedding é uma representação numérica de uma entidade, normalmente expressa como um vetor de números reais.

Podemos gerar embeddings de textos, imagens, áudios, códigos-fonte e outros tipos de informação.

No contexto de RAG textual, utilizamos modelos especializados para transformar textos em vetores densos.

Os valores apresentados são fictícios. Um embedding real pode conter centenas ou milhares de componentes.

Matematicamente, podemos representar um modelo de embeddings como uma função:

\\[ f\_{\theta}: \mathcal{T} \rightarrow \mathbb{R}^{d} \\]

Onde:

- \\(\mathcal{T}\\) representa o domínio dos textos.
- \\(\theta\\) representa os parâmetros do modelo.
- \\(d\\) representa a dimensionalidade do vetor produzido.

Por exemplo:

\\[ f\_{\theta}(\text{texto}) = [0.12,-0.34,0.87,0.21,-0.15,\ldots] \\]

A dimensionalidade normalmente é determinada pelo modelo e, em alguns casos, pode ser configurável.

## **3.4.3. Embeddings vs. tokenização**

É importante não confundir esses dois conceitos.

**Tokenização**

"Serviço de pagamentos"

Serv

iço

&#x20;de

&#x20;pagamentos

1253

394

278

8362

Sequência de identificadores de tokens.

**Embedding de texto**

"Serviço de pagamentos"

**Embedding Model**

0.15

−0.24

0.93

0.08

…

Representação vetorial utilizada para comparações semânticas.

Tokens, identificadores e valores vetoriais meramente ilustrativos.

| Característica                | Tokenização                     | Embedding de texto                     |
| ----------------------------- | ------------------------------- | -------------------------------------- |
| Resultado                     | Sequência de IDs                | Vetor de números reais                 |
| Finalidade                    | Representar a entrada do modelo | Representar características aprendidas |
| Tamanho                       | Depende da entrada              | Geralmente fixo por configuração       |
| Similaridade semântica direta | Não                             | Pode ser calculada                     |

Modelos também utilizam embeddings internamente para representar tokens. Entretanto, neste capítulo, estamos tratando especificamente de embeddings de sentenças, trechos e documentos utilizados para recuperação.

## **3.4.4. Como um modelo de embeddings aprende significado?**

Modelos de embeddings aprendem, durante seu treinamento, a organizar representações vetoriais de maneira útil para determinadas tarefas.

Uma estratégia comum é o **Contrastive Learning**, no qual exemplos relacionados são aproximados no espaço vetorial e exemplos não relacionados são afastados.

Imagine os seguintes exemplos de treinamento:

EXEMPLO DE REFERÊNCIA (ANCHOR)

**Como recuperar minha senha?**

Exemplo positivo

Procedimento para redefinir credenciais esquecidas.

Aproximar

Exemplo negativo

Como configurar o timeout de uma API?

Afastar

Durante o treinamento, os parâmetros são ajustados de forma que essas relações possam ser generalizadas para novos textos.

Essa é uma explicação simplificada. Diferentes modelos utilizam diferentes objetivos de treinamento, arquiteturas e conjuntos de dados.

Para implementar RAG, normalmente não precisamos treinar nosso próprio modelo de embeddings. Podemos utilizar um modelo previamente treinado.

## **3.4.5. Espaço vetorial e proximidade semântica**

Uma maneira intuitiva de compreender embeddings é imaginar um espaço multidimensional no qual cada texto ocupa uma posição.

Textos relacionados tendem a possuir representações próximas, de acordo com a métrica e o objetivo de treinamento utilizados.

### **Visualização de um espaço semântico**

Timeout

Retry

Autenticação

Distribuição bidimensional fictícia para fins didáticos. Embeddings reais possuem muitas dimensões e podem exigir técnicas como PCA, t-SNE ou UMAP para visualização.

O interessante é que a proximidade não depende necessariamente da presença das mesmas palavras.

### **Exemplos**

| Texto A                 | Texto B                         | Relação esperada |
| ----------------------- | ------------------------------- | ---------------- |
| Configuração de timeout | Limite de duração da requisição | Alta             |
| Retry automático        | Nova tentativa após uma falha   | Alta             |
| Recuperação de senha    | Redefinição de credenciais      | Alta             |
| Timeout da API          | Configuração de retry           | Moderada         |
| Retry de pagamento      | Política de férias              | Baixa            |

As relações esperadas dependem do modelo, idioma, domínio e dados de treinamento.

## **3.4.6. Dimensionalidade**

Um embedding pode possuir centenas ou milhares de dimensões.

Por exemplo:

**3D**

**384D**

**768D**

**1.536D**

Representação ilustrativa da dimensionalidade de diferentes vetores.

Não devemos interpretar necessariamente cada dimensão como um conceito humano específico.

Por exemplo, não significa que uma dimensão represente "pagamento", outra represente "segurança" e outra represente "autenticação".

O significado normalmente está distribuído entre as dimensões e suas relações.

### **Impacto no armazenamento**

Considerando vetores armazenados em `float32`, cada componente ocupa 4 bytes.

\\[ Armazenamento = N \times d \times 4 \\]

Onde \\(N\\) representa a quantidade de vetores e \\(d\\) representa sua dimensionalidade.

### **Estimativa de armazenamento de embeddings**

Quantidade de chunks

Dimensionalidade1.536 dimensões

Por vetor

# **6 KiB**

Armazenamento total

# **6,144 GB**

Considera somente os componentes dos vetores em float32. Não inclui textos, metadados, estruturas de indexação, replicação ou compressão.

Uma dimensionalidade maior pode aumentar a capacidade de representação, mas não garante embeddings melhores. Arquitetura, treinamento, dados e adequação à tarefa também são fundamentais.

## **3.4.7. Embedding Models vs. LLMs generativos**

Modelos de embeddings e modelos generativos possuem objetivos diferentes.

**Embedding Model**

Entrada

Qual é o timeout?

Saída

[0.21, -0.34, 0.87, ...]

**LLM generativo**

Entrada

Qual é o timeout?

Saída

O timeout é de 5 segundos.

| Característica                     | Embedding Model             | LLM generativo         |
| ---------------------------------- | --------------------------- | ---------------------- |
| Saída típica                       | Vetor                       | Texto ou outros tokens |
| Objetivo                           | Representação de informação | Geração de conteúdo    |
| Utilização no RAG                  | Recuperação                 | Geração                |
| Responde diretamente às perguntas? | Não                         | Sim                    |
| Utilizado na indexação?            | Frequentemente              | Opcional               |
| Utilizado durante a consulta?      | Na busca semântica          | Na geração             |

Em uma arquitetura RAG convencional baseada em busca semântica, normalmente utilizamos pelo menos dois modelos: um para embeddings e outro para geração.

## **3.4.8. Como os embeddings são utilizados no RAG?**

Durante a indexação, geramos embeddings para os chunks dos documentos.

Durante uma consulta, geramos um embedding para a pergunta do usuário.

Depois, comparamos o vetor da pergunta com os vetores armazenados.

Os embeddings dos documentos e da consulta precisam pertencer a espaços vetoriais compatíveis. Normalmente, utiliza-se o mesmo modelo ou encoders treinados conjuntamente.

Utilizar modelos diferentes e não compatíveis para gerar os vetores dos documentos e das perguntas pode tornar as comparações sem sentido, mesmo que ambos produzam vetores com a mesma quantidade de dimensões.

## **3.4.9. Escolha de um modelo de embeddings**

Existem diferentes critérios que devem ser considerados.

| Critério          | Pergunta a responder                                             |
| ----------------- | ---------------------------------------------------------------- |
| Idioma            | O modelo funciona bem com português?                             |
| Domínio           | Compreende documentação técnica e código?                        |
| Dimensionalidade  | Qual é o impacto no armazenamento?                               |
| Limite de entrada | Quantos tokens podem ser processados?                            |
| Custo             | Qual será o custo de indexação e consulta?                       |
| Latência          | Qual é o tempo necessário para gerar os vetores?                 |
| Privacidade       | Os dados podem ser enviados a serviços externos?                 |
| Qualidade         | O modelo recupera informações relevantes para nosso caso de uso? |

### **Exemplos de modelos**

| Modelo                          | Disponibilização            |
| ------------------------------- | --------------------------- |
| OpenAI `text-embedding-3-small` | API                         |
| OpenAI `text-embedding-3-large` | API                         |
| `multilingual-e5-small`         | Execução local ou hospedada |
| `multilingual-e5-base`          | Execução local ou hospedada |
| `BAAI/bge-m3`                   | Execução local ou hospedada |

A escolha não deve ser baseada exclusivamente na dimensionalidade ou na popularidade do modelo.

Para uma aplicação corporativa em português, por exemplo, devemos avaliar a qualidade da recuperação utilizando perguntas e documentos representativos do próprio domínio.

# **3.5. Métricas de similaridade**

Depois de representar perguntas e documentos como vetores, precisamos de uma maneira de quantificar o relacionamento entre eles.

As três medidas mais comuns que abordaremos são:

- Cosine Similarity.
- Euclidean Distance.
- Dot Product.

## **3.5.1. Cosine Similarity**

A similaridade de cosseno mede o cosseno do ângulo formado entre dois vetores não nulos.

\\[ \operatorname{cos}(A,B)= \frac{A\cdot B}{\\|A\\|\\|B\\|} \\]

Ela compara a orientação dos vetores, independentemente de suas magnitudes.

| Ângulo | Cosine Similarity |
| ------ | ----------------- |
| 0°     | 1                 |
| 45°    | 0,707             |
| 90°    | 0                 |
| 180°   | -1                |

Esses valores representam relações geométricas. Não significam diretamente probabilidades de relevância.

Um score de 0,90 não significa que o documento possui 90% de chance de responder corretamente à pergunta.

### **Exemplo numérico**

Considere:

\\[ A=[1,0] \\]

\\[ B=[0.8,0.6] \\]

O produto escalar é:

\\[ A\cdot B=(1\times0.8)+(0\times0.6)=0.8 \\]

Como ambos possuem norma igual a 1:

\\[ \operatorname{cos}(A,B)=0.8 \\]

## **3.5.2. Euclidean Distance**

A distância euclidiana mede a distância geométrica direta entre dois pontos no espaço vetorial.

\\[ d(A,B)=\sqrt{\sum\_{i=1}^{n}(A_i-B_i)^2} \\]

Diferentemente da similaridade de cosseno, valores menores indicam maior proximidade geométrica.

A distância euclidiana considera as diferenças entre as coordenadas, incluindo diferenças de magnitude.

Por isso, pode produzir resultados diferentes da similaridade de cosseno quando os vetores não são normalizados.

## **3.5.3. Dot Product**

O produto escalar consiste em multiplicar os componentes correspondentes de dois vetores e somar os resultados.

\\[ A\cdot B=\sum\_{i=1}^{n} A_iB_i \\]

Por exemplo:

\\[ A=[1,2,3] \\]

\\[ B=[4,5,6] \\]

\\[ A\cdot B=4+10+18=32 \\]

O Dot Product considera tanto o alinhamento quanto as magnitudes dos vetores.

Quando os vetores são normalizados para possuir norma igual a 1, o produto escalar é matematicamente equivalente à similaridade de cosseno.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.sbert.net\&sz=32)

Sentence Transformers documentation+1



## **3.5.4. Visualizador interativo de similaridade**

A demonstração abaixo permite modificar o ângulo e a magnitude de dois vetores e observar o comportamento das três métricas.

## **Vector Similarity Playground**

Vetor A

Vetor B

Distância

Ângulo entre os vetores

**35°**

0°

90°

180°

Magnitude do vetor A

**1.0**

Magnitude do vetor B

**1.0**

Cosine Similarity

# **0.819**

Maior é melhor

Euclidean Distance

# **0.601**

Menor é melhor

Dot Product

# **0.819**

Maior é melhor

Normalizar os vetoresExperimente manter o ângulo fixo e alterar as magnitudes. A similaridade de cosseno permanece constante, enquanto as outras medidas podem mudar.

**Experimento para a turma:** configure o ângulo para 60°, modifique o tamanho dos vetores e observe quais resultados são alterados.

Depois, normalize os dois vetores e compare novamente os scores de Cosine Similarity e Dot Product.

## **3.5.5. Comparação entre as métricas**

| Característica       | Cosine Similarity   | Euclidean Distance   | Dot Product             |
| -------------------- | ------------------- | -------------------- | ----------------------- |
| Mede                 | Alinhamento angular | Distância geométrica | Alinhamento e magnitude |
| Considera magnitude? | Não                 | Sim                  | Sim                     |
| Intervalo            | -1 a 1              | 0 a infinito         | Sem limite fixo         |
| Melhor resultado     | Maior               | Menor                | Maior                   |

Quando todos os vetores possuem norma igual a 1:

\\[ A\cdot B=\operatorname{cos}(A,B) \\]

E:

\\[ d(A,B)^2=2-2\operatorname{cos}(A,B) \\]

Portanto, nessas condições, as três métricas produzem rankings equivalentes, considerando a respectiva direção de ordenação.

Na prática, devemos utilizar uma métrica compatível com a forma como o modelo de embeddings foi treinado.

## **3.5.6. Demonstração: gerando embeddings reais**

Podemos demonstrar o conceito de embeddings e similaridade sem depender de um banco vetorial ou de um framework de RAG.

Utilizaremos Python e um modelo multilíngue da família E5.

### **Instalação**

```
pip install sentence-transformers numpy
```

### **Implementação**

```
from sentence_transformers import SentenceTransformerimport numpy as npmodel = SentenceTransformer(    "intfloat/multilingual-e5-small")documents = [    "O Payment Service possui timeout de 5 segundos.",    "São permitidas até 3 tentativas em caso de falha.",    "O intervalo entre tentativas é de 2 segundos.",    "O circuit breaker é ativado após 5 falhas.",    "A recuperação de senha exige validação por e-mail."]# Gerar embeddings dos documentosdocument_embeddings = model.encode(    ["passage: " + doc for doc in documents],    normalize_embeddings=True)question = "Quantas vezes um pagamento pode ser repetido?"# Gerar embedding da consultaquery_embedding = model.encode(    "query: " + question,    normalize_embeddings=True)# Como os vetores estão normalizados,# dot product equivale ao cosine similarityscores = document_embeddings @ query_embedding# Ordenar por similaridaderanking = np.argsort(scores)[::-1]for index in ranking:    print(        f"{scores[index]:.4f} | {documents[index]}"    )
```

O modelo E5 utiliza os prefixos `query:` e `passage:` para tarefas de recuperação, inclusive quando os textos estão em português. Esses prefixos fazem parte da forma esperada de utilização do modelo.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://huggingface.co\&sz=32)

Hugging Face+1



### **Resultado esperado — exemplo ilustrativo**

Consulta: Quantas vezes um pagamento pode ser repetido?

1\.

São permitidas até 3 tentativas em caso de falha.

0.91

2\.

O intervalo entre tentativas é de 2 segundos.

0.86

3\.

O circuit breaker é ativado após 5 falhas.

0.81

4\.

O Payment Service possui timeout de 5 segundos.

0.79

5\.

A recuperação de senha exige validação por e-mail.

0.72

Scores e ordenação hipotéticos, não obtidos pela execução do código. O resultado real dependerá do modelo e das versões das bibliotecas.

Observe que a pergunta utiliza a palavra "repetido", enquanto o documento relevante utiliza "tentativas".

A busca semântica procura estabelecer relações entre esses significados.

Essa demonstração já representa a essência de um mecanismo de recuperação vetorial. Ainda não temos um RAG completo, pois falta utilizar o conteúdo recuperado para gerar uma resposta.

# **3.6. Armazenamento e indexação**

Depois de gerar os embeddings, precisamos armazená-los juntamente com as informações que eles representam.

Uma representação simplificada de um registro seria:

```
{
  "id": "payment-002",
  "content": "São permitidas até 3 tentativas.",
  "embedding": [0.12, -0.34, 0.87, 0.21],
  "metadata": {
    "source": "payment-service.md",
    "section": "Retry",
    "version": "2.1"
  }
}
```

O vetor acima possui apenas quatro dimensões para simplificar o exemplo.

### **Estrutura conceitual de um registro vetorial**

O papel de um banco ou índice vetorial é permitir o armazenamento e a recuperação eficiente dessas representações.

Ele pode retornar os registros cujos vetores são mais próximos ao vetor da consulta, de acordo com uma métrica de similaridade e filtros configurados.

\#chatgpt-mermaid-\_r_8f7\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_8f7\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_8f7\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_8f7\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_8f7\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8f7\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_8f7\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_8f7\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_8f7\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_8f7\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_8f7\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_8f7\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8f7\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8f7\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_8f7\_ p{margin:0;}#chatgpt-mermaid-\_r_8f7\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8f7\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8f7\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8f7\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_8f7\_ .label text,#chatgpt-mermaid-\_r_8f7\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8f7\_ .node rect,#chatgpt-mermaid-\_r_8f7\_ .node circle,#chatgpt-mermaid-\_r_8f7\_ .node ellipse,#chatgpt-mermaid-\_r_8f7\_ .node polygon,#chatgpt-mermaid-\_r_8f7\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_8f7\_ .rough-node .label text,#chatgpt-mermaid-\_r_8f7\_ .node .label text,#chatgpt-mermaid-\_r_8f7\_ .image-shape .label,#chatgpt-mermaid-\_r_8f7\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_8f7\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_8f7\_ .rough-node .label,#chatgpt-mermaid-\_r_8f7\_ .node .label,#chatgpt-mermaid-\_r_8f7\_ .image-shape .label,#chatgpt-mermaid-\_r_8f7\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_8f7\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_8f7\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8f7\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8f7\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_8f7\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_8f7\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_8f7\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_8f7\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_8f7\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_8f7\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_8f7\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8f7\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8f7\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_8f7\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_8f7\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_8f7\_ .icon-shape,#chatgpt-mermaid-\_r_8f7\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_8f7\_ .icon-shape p,#chatgpt-mermaid-\_r_8f7\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_8f7\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_8f7\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_8f7\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_8f7\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_8f7\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_8f7\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_8f7\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_8f7\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_8f7\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8f7\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_8f7\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_8f7\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_8f7\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8f7\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_8f7\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_8f7\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8f7\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_8f7\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_8f7\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8f7\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_8f7\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_8f7\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_8f7\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_8f7\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_8f7\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_8f7\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_8f7\_ .node rect,#chatgpt-mermaid-\_r_8f7\_ .node circle,#chatgpt-mermaid-\_r_8f7\_ .node ellipse,#chatgpt-mermaid-\_r_8f7\_ .node polygon,#chatgpt-mermaid-\_r_8f7\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_8f7\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_8f7\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_8f7\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_8f7\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_8f7\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Vetor da consultaÍndice vetorialChunks relevantesConteúdo e metadados

É importante entender que o embedding não substitui o documento original. Ele funciona como uma representação utilizada para localizar o conteúdo.

O texto original, ou uma referência que permita recuperá-lo, ainda é necessário para fornecer conhecimento ao LLM.

Conforme definido na grade, não aprofundaremos algoritmos de indexação, infraestrutura ou fornecedores de bancos vetoriais.

# **Recapitulação do módulo**

### **Do documento ao conhecimento recuperável**

| Conceito     | Responsabilidade                                      |
| ------------ | ----------------------------------------------------- |
| Ingestão     | Obter o conhecimento original.                        |
| Parsing      | Extrair informações preservando sua estrutura.        |
| Normalização | Reduzir ruído e inconsistências.                      |
| Chunking     | Definir unidades recuperáveis de informação.          |
| Overlap      | Preservar parte da continuidade entre chunks.         |
| Metadados    | Manter origem, versão e outras características.       |
| Embeddings   | Representar características semânticas numericamente. |
| Similaridade | Comparar representações vetoriais.                    |
| Indexação    | Disponibilizar o conhecimento para recuperação.       |

# **Exercício de fixação**

### **Teste de conhecimento**

0/5 respondidas

**1. Por que dividimos documentos em chunks?**

Para alterar os parâmetros do LLM.

Para permitir a recuperação mais granular de informações.

Para eliminar completamente alucinações.

**2. Qual é a principal função do overlap?**

Aumentar a dimensionalidade dos embeddings.

Eliminar registros duplicados.

Preservar parte do contexto entre chunks consecutivos.

**3. Qual estratégia utiliza mudanças de significado para definir pontos de divisão?**

Semantic Chunking.

Fixed-size Chunking.

Tokenização.

**4. Dois vetores possuem a mesma direção, mas magnitudes diferentes. Qual é sua similaridade de cosseno?**

0

1

Depende da magnitude.

**5. Podemos comparar embeddings de dois modelos independentes apenas porque possuem a mesma dimensão?**

Sim, a dimensão é suficiente.

Sim, desde que sejam normalizados.

Não, os espaços vetoriais precisam ser compatíveis.

Ver respostas

# **Transição para o módulo 4**

Sugestão de fala para o encerramento:

> Agora conseguimos transformar documentos em unidades menores de conhecimento. Também aprendemos como representar o significado dessas informações por meio de vetores e como comparar essas representações.
>
> Entretanto, quando o usuário realiza uma pergunta, precisamos decidir como encontrar os documentos mais relevantes.
>
> Será que devemos pesquisar pelas palavras utilizadas na consulta? Pelo significado da pergunta? Ou combinar essas duas abordagens?
>
> Quantos documentos devemos recuperar? Como garantir que estamos pesquisando na versão correta de um sistema?
>
> Essas são as questões que estudaremos no próximo módulo: estratégias de recuperação de informações.

# **Referências bibliográficas e materiais complementares**

**Chunking Phase — Develop a RAG Solution on Azure**

Microsoft Azure Architecture Center. Estratégias de divisão, processamento e preparação de documentos.

[Documentação](https://learn.microsoft.com/azure/architecture/ai-ml/guide/rag/rag-chunking-phase?utm_source=chatgpt.com)

**Vector Embeddings**

OpenAI. Geração de embeddings, dimensionalidade, similaridade e recuperação.

[Documentação](https://developers.openai.com/api/docs/guides/embeddings?utm_source=chatgpt.com)

**Semantic Textual Similarity**

Sentence Transformers. Geração e comparação de embeddings de texto.

[Documentação](https://www.sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html?utm_source=chatgpt.com)

**Multilingual E5 Text Embeddings: A Technical Report**

Wang et al., 2024. Modelos de embeddings multilíngues.

[Artigo científico](https://arxiv.org/abs/2402.05672?utm_source=chatgpt.com)

**Recursive Text Splitter**

LangChain. Implementação de divisão recursiva de documentos.

[Documentação](https://github.com/langchain-ai/docs/blob/main/src/oss/integrations/splitters/recursive_text_splitter.mdx?utm_source=chatgpt.com)

# **Observações para o professor**

Este módulo possui uma densidade técnica consideravelmente maior que os anteriores. Para respeitar os 25 minutos, sugiro a seguinte priorização:

| Conteúdo                                | Prioridade              |
| --------------------------------------- | ----------------------- |
| Pipeline de indexação                   | Essencial               |
| Parsing e metadados                     | Essencial               |
| Motivação para chunking                 | Essencial               |
| Fixed-size Chunking                     | Essencial               |
| Chunk Size e Overlap                    | Essencial               |
| Chunking Playground                     | Essencial               |
| Recursive Chunking                      | Essencial               |
| Semantic Chunking                       | Complementar            |
| Conceito de embeddings                  | Essencial               |
| Espaço vetorial e proximidade semântica | Essencial               |
| Contrastive Learning                    | Complementar            |
| Dimensionalidade e armazenamento        | Complementar            |
| Visualizador de similaridade            | Essencial               |
| Derivações matemáticas                  | Complementar            |
| Demonstração com embeddings reais       | Complementar            |
| Bancos vetoriais                        | Apenas contextualização |

O conteúdo foi elaborado como material de referência para o professor. Os exemplos numéricos e semânticos são didáticos, e os códigos com dependências externas não foram executados neste ambiente. Recomendo preparar previamente o modelo E5 caso utilize a demonstração em sala.

Considero especialmente importante que os alunos compreendam a relação entre **chunking, embeddings e qualidade da recuperação**. São decisões interdependentes: um excelente modelo de embeddings não consegue recuperar uma informação que foi perdida durante o parsing ou inadequadamente fragmentada durante o chunking.