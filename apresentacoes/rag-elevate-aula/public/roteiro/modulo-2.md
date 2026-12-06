# Módulo 2 — Introdução ao RAG e arquitetura

**Duração\:** 15 minutos
**Objetivo\:** Compreender o RAG como um padrão arquitetural, identificar seus componentes, entender o fluxo de informações e avaliar em quais cenários sua utilização é adequada.

No módulo anterior, identificamos as limitações dos LLMs e os desafios de fornecer conhecimento externo diretamente no contexto. Neste módulo, vamos formalizar uma solução para esses problemas e compreender sua arquitetura.

## Distribuição do tempo

| Seção | Duração |
|--------|--------|
| 2.1. O que é RAG? | 2 min |
| 2.2. Retrieval, Augmentation e Generation | 3 min |
| 2.3. Arquitetura de uma aplicação RAG | 4 min |
| 2.4. RAG vs. Fine-tuning vs. Long Context | 3 min |
| 2.5. Quando utilizar e quando não utilizar RAG | 2 min |
| 2.6. Casos de uso | 1 min |
| **Total** | **15 min** |

---

# 2.1. O que é RAG?

**Retrieval-Augmented Generation (RAG)**, ou Geração Aumentada por Recuperação, é uma abordagem que combina mecanismos de recuperação de informações com modelos generativos, permitindo que suas respostas sejam fundamentadas em conhecimento externo recuperado durante a inferência.

O termo foi formalizado no artigo *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*, publicado por Patrick Lewis e colaboradores em 2020, na conferência NeurIPS.

O trabalho original propôs a combinação de duas formas de memória\:

- **Memória paramétrica\:** conhecimento representado nos parâmetros de um modelo pré-treinado.
- **Memória não paramétrica\:** conhecimento externo acessível por meio de um mecanismo de recuperação.

O artigo original utilizava um índice vetorial da Wikipedia como fonte externa de conhecimento. Atualmente, o conceito de RAG é utilizado de maneira mais abrangente como um padrão arquitetural para aplicações generativas. 

### Combinação de conhecimento paramétrico e não paramétrico

## 2.1.1. O que muda em relação a um LLM convencional?

Em uma aplicação convencional, a pergunta é enviada ao modelo, que produz uma resposta utilizando seus parâmetros e o contexto já fornecido.



```mermaid
flowchart LR
    A[Pergunta] --> B[LLM]
    B --> C[Resposta]
```



Em uma aplicação RAG, introduzimos uma etapa de recuperação de informações antes da geração.



```mermaid
flowchart TD
    A[Pergunta do usuário] --> B[Mecanismo de recuperação]
    C[(Base de conhecimento)] --> B
    B --> D[Informações recuperadas]
    D --> E[LLM]
    A --> E
    E --> F[Resposta contextualizada]
```



A principal diferença é que a aplicação passa a disponibilizar informações específicas para cada consulta.

| Característica | LLM isolado | Aplicação RAG |
|--------|--------|--------|
| Conhecimento externo dinâmico | Não possui acesso automático | Recuperado sob demanda |
| Informações privadas | Limitadas ao que já possui ou recebe | Podem ser recuperadas de fontes autorizadas |
| Atualização do conhecimento | Pode exigir intervenções no modelo | Atualização da fonte e do índice, quando necessário |
| Rastreabilidade | Limitada | Pode apresentar referências |
| Risco de alucinação | Presente | Pode ser reduzido |
| Complexidade arquitetural | Menor | Maior |

## 2.1.2. O que RAG não é?

É importante estabelecer algumas distinções desde o início.

- RAG não é um modelo de linguagem.
- RAG não é um banco de dados vetorial.
- RAG não é um framework como LangChain.
- RAG não é necessariamente fine-tuning.
- RAG não depende obrigatoriamente de embeddings.
- RAG não é uma solução que elimina todas as alucinações.

**RAG é um padrão arquitetural que integra recuperação de conhecimento e geração de conteúdo.**

Podemos implementá-lo utilizando diferentes linguagens de programação, modelos, mecanismos de busca, bancos de dados e frameworks.

---

# 2.2. Retrieval, Augmentation e Generation

O próprio nome RAG descreve as três etapas fundamentais de seu funcionamento.

Vamos compreender cada uma dessas etapas utilizando o exemplo do assistente de documentação técnica apresentado no módulo anterior.

## 2.2.1. Retrieval — Recuperação

A etapa de recuperação é responsável por encontrar informações potencialmente relevantes para uma determinada consulta.

Ela pode utilizar diferentes mecanismos\:

- Busca textual.
- Busca semântica.
- Consultas a bancos de dados.
- APIs e serviços de pesquisa.
- Combinações dessas abordagens.

O componente responsável por essa operação é frequentemente chamado de **Retriever**\.

### Exemplo

O usuário realiza a seguinte pergunta\:

> Qual é a política de retry do Payment Service?

O mecanismo de recuperação consulta uma base de conhecimento contendo diferentes documentos.

**Política de retry do Payment Service**

Base de conhecimento

---

2 documentos selecionados para compor o contexto.

Observe que o mecanismo de recuperação ainda não respondeu à pergunta.

Ele apenas identificou informações que podem ser utilizadas para construir uma resposta.

## 2.2.2. Augmentation — Aumento de contexto

A segunda etapa consiste em utilizar as informações recuperadas para enriquecer a entrada enviada ao modelo de linguagem.

A aplicação combina elementos como instruções, pergunta do usuário, documentos recuperados e identificação das fontes.

### Construção da entrada do LLM

INSTRUÇÕES

Responda utilizando a documentação disponibilizada. Caso não haja informações suficientes, informe essa limitação.

CONTEXTO RECUPERADO

**Documento 1 — payment-service.md**

O Payment Service possui timeout de 5 segundos e permite no máximo 3 tentativas.

**Documento 2 — payment-retry-policy.md**

O intervalo entre tentativas é de 2 segundos.

PERGUNTA DO USUÁRIO

Qual é a política de retry do Payment Service?

**Entrada contextualizada do LLM**

Essa etapa não modifica os parâmetros do modelo.

O que estamos modificando é a informação disponibilizada ao modelo durante a execução da consulta.

## 2.2.3. Generation — Geração

Na última etapa, o LLM recebe a entrada contextualizada e produz uma resposta em linguagem natural.

**Usuário**

Qual é a política de retry do Payment Service?

---

**Assistente**

O Payment Service possui a seguinte configuração de retry\:

- Número máximo de tentativas: **3**\.
- Intervalo entre tentativas: **2 segundos**\.
- Timeout: **5 segundos**\.

Fontes consultadas\:

payment-service.md

payment-retry-policy.md

Exemplo fictício de resposta fundamentada nos documentos recuperados.

A geração é responsável por interpretar, sintetizar e apresentar as informações recuperadas.

Esse é um dos principais diferenciais em relação aos mecanismos tradicionais de busca: o usuário não precisa necessariamente abrir e interpretar cada documento para obter uma resposta.

## 2.2.4. Busca tradicional vs. RAG

**Busca tradicional**

Payment Service retry

Retorna documentos ou resultados para interpretação pelo usuário.

**Aplicação RAG**

Qual é a política de retry?

O Payment Service permite até 3 tentativas, com intervalo de 2 segundos e timeout de 5 segundos.

---

Fontes\:

\[1\] payment-service.md

\[2\] retry-policy.md

Recupera e sintetiza informações para produzir uma resposta contextualizada.

RAG não substitui necessariamente um mecanismo de busca. Na realidade, utiliza mecanismos de busca como parte de sua arquitetura.

---

# 2.3. Arquitetura de uma aplicação RAG

Do ponto de vista da engenharia de software, uma implementação convencional de RAG pode ser organizada em dois grandes pipelines\:

1. **Pipeline de ingestão e indexação (Indexing Pipeline).**
2. **Pipeline de recuperação e geração (Query Pipeline).**

O primeiro prepara o conhecimento para ser consultado. O segundo utiliza esse conhecimento para responder às solicitações dos usuários.

## 2.3.1. Visão geral da arquitetura

### Arquitetura completa de um RAG convencional

Arquitetura de referência para um RAG baseado em documentos. Outras implementações podem consultar fontes diretamente, sem um pipeline prévio de indexação.

A separação entre esses dois pipelines é importante porque eles possuem diferentes responsabilidades, requisitos computacionais e frequências de execução.

## 2.3.2. Pipeline de ingestão e indexação

Também chamado de **Indexing Pipeline**, é responsável por transformar informações provenientes de diferentes fontes em uma estrutura adequada para recuperação posterior.



```mermaid
flowchart TD
    A[Fontes de conhecimento] --> B[Carregamento]
    B --> C[Extração e normalização]
    C --> D[Chunking]
    D --> E[Enriquecimento com metadados]
    E --> F[Preparação para busca]
    F --> G[(Índice)]
```



| Componente | Responsabilidade |
|--------|--------|
| Data Sources | Disponibilizar o conhecimento original. |
| Document Loader | Carregar documentos de diferentes fontes. |
| Parser | Extrair e estruturar o conteúdo. |
| Text Splitter | Dividir documentos em unidades menores. |
| Metadata Enrichment | Associar informações complementares aos trechos. |
| Embedding Model (opcional) | Gerar representações vetoriais para busca semântica. |
| Search Index | Organizar o conteúdo para recuperação eficiente. |

Esse pipeline normalmente é executado previamente às consultas dos usuários, podendo funcionar por meio de processamento em lote, tarefas agendadas ou eventos de atualização.

### Exemplo: processamento de um documento

Considere o seguinte arquivo Markdown\:



```markdown
# Payment Service v2.1

## Timeout
O timeout padrão do serviço é de 5 segundos.

## Retry
São permitidas até 3 tentativas, com intervalo
de 2 segundos entre elas.

## Circuit Breaker
O circuit breaker é ativado após 5 falhas
consecutivas.
```



Após o processamento, esse documento poderia ser representado no índice como três registros distintos.

**payment-service.md**

Documento original

**Índice de busca**

3 registros disponíveis para recuperação

Um desses registros poderia possuir a seguinte estrutura\:



```json
{
  "id": "payment-002",
  "content": "São permitidas até 3 tentativas, com intervalo de 2 segundos.",
  "metadata": {
    "service": "payment-service",
    "version": "2.1",
    "section": "Retry",
    "source": "payment-service.md"
  }
}
```



Caso utilizemos busca vetorial, o registro também poderá estar associado a um embedding.

Os detalhes de chunking, embeddings, metadados e preparação de documentos serão aprofundados no módulo 3.

## 2.3.3. Pipeline de recuperação e geração

Também chamado de **Query Pipeline**, é responsável por processar as solicitações dos usuários em tempo de execução.



```mermaid
sequenceDiagram
    participant U as Usuário
    participant A as Aplicação
    participant R as Retriever
    participant I as Índice
    participant L as LLM

    U->>A: Qual é a política de retry?
    A->>R: Buscar informações relevantes
    R->>I: Executar consulta
    I-->>R: Trechos encontrados
    R-->>A: Conteúdo e metadados
    A->>A: Construir contexto e prompt
    A->>L: Pergunta + contexto
    L-->>A: Resposta gerada
    A-->>U: Resposta + referências
```



Os principais componentes desse pipeline são\:

| Componente | Responsabilidade |
|--------|--------|
| Query Handler | Receber e processar a solicitação. |
| Retriever | Encontrar informações relevantes. |
| Context Builder | Selecionar, organizar e formatar as informações. |
| Prompt Builder | Combinar instruções, pergunta e contexto. |
| LLM | Produzir a resposta. |
| Response Handler | Entregar a resposta e suas referências. |

Essa divisão representa responsabilidades lógicas. Não significa que seja necessário implementar seis microsserviços diferentes.

Uma aplicação monolítica pode implementar todas essas responsabilidades em módulos internos.

## 2.3.4. Simulação interativa do Query Pipeline

A demonstração abaixo permite visualizar como uma única pergunta percorre os diferentes componentes de uma aplicação RAG.

## RAG Pipeline Explorer

Selecione uma etapa para inspecionar os dados que trafegam pela arquitetura.

---

### \.

[Anterior]

Simulação didática do fluxo de dados. Não executa um LLM ou mecanismo de busca real.

## 2.3.5. Representação em código

Para um desenvolvedor de software, podemos representar a essência de uma aplicação RAG utilizando poucas linhas de pseudocódigo Python.



```python
def answer_question(question):

    # Retrieval
    documents = retriever.search(question)

    # Augmentation
    context = build_context(documents)

    prompt = build_prompt(
        question=question,
        context=context
    )

    # Generation
    answer = llm.generate(prompt)

    return answer
```



E o pipeline de indexação poderia ser representado da seguinte forma\:



```python
def index_documents(source):

    documents = load_documents(source)

    chunks = split_documents(documents)

    records = enrich_metadata(chunks)

    search_index.add(records)
```



Naturalmente, uma implementação real envolve outras preocupações, como tratamento de erros, autenticação, observabilidade, segurança e configuração dos mecanismos de busca.

Entretanto, essas duas funções representam a essência da arquitetura.

## 2.3.6. Diferenças entre os dois pipelines

| Característica | Indexing Pipeline | Query Pipeline |
|--------|--------|--------|
| Finalidade | Preparar conhecimento | Responder consultas |
| Execução | Agendada, manual ou por eventos | Sob demanda |
| Entrada | Documentos e fontes de dados | Pergunta do usuário |
| Saída | Conteúdo indexado | Resposta gerada |
| Processamento | Pode ser assíncrono | Geralmente sensível à latência |
| Frequência | Depende das atualizações | A cada consulta |
| Principal preocupação | Qualidade dos dados | Relevância e tempo de resposta |

### Exemplo: atualização da base de conhecimento

Imagine que o Payment Service sofreu uma alteração na sua política de retry.

Versão 2.1

# 3 tentativas

Intervalo de 2 segundos.

Versão 2.2

# 5 tentativas

Intervalo de 3 segundos.

**Atualização do documento original**

**Indexing Pipeline**

Reprocessamento do conteúdo alterado

**Índice atualizado**

Versão 2.2 disponível para recuperação

**Próxima consulta**

O Payment Service permite até 5 tentativas, com intervalo de 3 segundos.

Não foi necessário retreinar o LLM. Foi necessário atualizar o conhecimento externo disponibilizado à aplicação.

Entretanto, também precisamos garantir que registros antigos não sejam indevidamente recuperados como se ainda fossem válidos.

## 2.3.7. Pontos de falha da arquitetura

Uma aplicação RAG não depende exclusivamente da qualidade do modelo generativo.

Existem possíveis falhas em diferentes componentes.

Por exemplo, se o Retriever não encontrar a política de retry correta, utilizar um LLM mais poderoso não garante que a resposta será melhor.

Se a evidência necessária não estiver disponível, o modelo não possui uma base confiável para responder.

**A qualidade de um RAG é uma propriedade do sistema completo, não apenas do LLM.**

---

# 2.4. RAG vs. Fine-tuning vs. Long Context

RAG não é a única abordagem para desenvolver aplicações com LLMs que exigem conhecimento ou comportamento especializado.

Existem três estratégias importantes que um desenvolvedor precisa saber distinguir.

### Três abordagens arquiteturais

## 2.4.1. Fine-tuning

Fine-tuning consiste em adaptar um modelo previamente treinado utilizando um conjunto adicional de dados de treinamento.

Durante esse processo, são ajustados parâmetros do modelo ou parâmetros adicionais associados a ele, dependendo da técnica empregada.

É particularmente útil quando desejamos modificar o comportamento do modelo em uma tarefa específica.

### Exemplo

Uma empresa deseja que o modelo classifique chamados técnicos seguindo uma taxonomia interna.

Entrada\:



```text
Cliente informa que o pagamento foi aprovado,
mas o pedido permanece com status pendente.
```



Saída esperada\:



```json
{
  "category": "PAYMENT_INCONSISTENCY",
  "severity": "HIGH",
  "department": "PAYMENTS"
}
```



Com exemplos suficientes, o fine-tuning pode ajudar o modelo a aprender esse padrão de classificação.

Entretanto, se amanhã a empresa modificar a política de retry do Payment Service, realizar um novo treinamento para incorporar cada alteração documental pode não ser uma estratégia eficiente.

**Fine-tuning é especialmente útil para adaptar comportamentos, formatos e desempenho em tarefas específicas.**

Embora também possa incorporar conhecimento, não é uma forma confiável de manter uma base factual dinâmica e rastreável.

## 2.4.2. Long Context

Modelos com janelas de contexto extensas permitem disponibilizar grandes volumes de informações diretamente na entrada.

Essa abordagem pode dispensar um mecanismo de recuperação separado quando o conteúdo já é conhecido, possui tamanho administrável e é relevante para a tarefa.

### Exemplo

Um desenvolvedor deseja analisar um documento de arquitetura contendo 30 páginas.

Nesse cenário, podemos enviar o documento completo para o modelo.



```mermaid
flowchart LR
    A[Documento completo] --> C[LLM]
    B[Pergunta] --> C
    C --> D[Análise]
```



Não precisamos necessariamente construir um pipeline de indexação para analisar um único documento.

Entretanto, quando existe uma base contendo milhares de documentos, nem todos relacionados à mesma consulta, surge novamente a necessidade de selecionar informações.

## 2.4.3. RAG

RAG é especialmente adequado quando precisamos acessar informações externas que variam de acordo com a consulta.

### Exemplo

Uma empresa possui 20.000 documentos técnicos, atualizados diariamente.

Cada desenvolvedor realiza perguntas sobre diferentes serviços, regras de negócio e versões de sistemas.

Nesse cenário, uma aplicação pode recuperar apenas os documentos relevantes para cada consulta, em vez de enviar toda a documentação ou adaptar o modelo continuamente.

## 2.4.4. Comparação entre as abordagens

| Critério | Fine-tuning | Long Context | RAG |
|--------|--------|--------|--------|
| Mecanismo | Adaptação do modelo | Contexto extenso | Recuperação dinâmica |
| Altera parâmetros? | Sim, ou adiciona parâmetros treináveis | Não | Não necessariamente |
| Objetivo principal | Especialização de comportamento | Processar conteúdo disponível | Acessar conhecimento relevante |
| Atualização de fatos | Pode exigir nova adaptação | Atualizar a entrada | Atualizar a fonte e o índice |
| Rastreabilidade | Limitada | Possível | Possível, preservando as fontes |
| Infraestrutura adicional | Treinamento | Relativamente pequena | Ingestão e recuperação |
| Custo predominante | Treinamento e inferência | Processamento do contexto | Recuperação e inferência |
| Exemplo de aplicação | Classificação especializada | Análise de um documento | Assistente de conhecimento corporativo |

Essas abordagens não são mutuamente excludentes. Uma mesma aplicação pode utilizar RAG, um modelo fine-tuned e uma janela de contexto extensa. 

### Arquitetura combinada



```mermaid
flowchart TD
    A[(Documentação corporativa)] --> B[Retriever]
    C[Pergunta] --> B
    B --> D[Contexto recuperado]
    D --> E[Prompt contextualizado]
    C --> E
    E --> F[LLM especializado por Fine-tuning]
    F --> G[Resposta no formato corporativo]
```



Nesse exemplo, o RAG disponibiliza o conhecimento e o fine-tuning adapta o comportamento do modelo.

---

# 2.5. Quando utilizar e quando não utilizar RAG?

Embora seja um padrão arquitetural bastante útil, RAG introduz uma série de responsabilidades adicionais.

Antes de adotá-lo, precisamos verificar se o problema realmente exige recuperação de conhecimento.

## 2.5.1. Quando utilizar RAG?

RAG tende a ser adequado quando\:

- O conhecimento necessário não está disponível nos parâmetros do modelo.
- Existem grandes volumes de documentos.
- A base de conhecimento muda frequentemente.
- Cada consulta necessita de informações diferentes.
- É importante apresentar evidências e referências.
- Existe necessidade de consultar conhecimento corporativo ou especializado.

## 2.5.2. Quando não utilizar RAG?

RAG pode ser desnecessário quando o conteúdo já está disponível e cabe adequadamente no contexto, quando a tarefa depende principalmente do comportamento do modelo ou quando uma operação determinística consegue resolver o problema de forma mais simples e confiável.

### Exemplo 1 — Cálculo determinístico

Pergunta\:

> Qual é o valor de um pedido de R\$ 250,00 com 15% de desconto?

Nesse caso, não precisamos de recuperação semântica ou de geração de linguagem para realizar o cálculo.



```python
def calculate_discount(amount, discount):
    return amount * (1 - discount)

calculate_discount(250, 0.15)

# 212.50
```



Uma função convencional resolve o problema de maneira determinística.

### Exemplo 2 — Consulta a dados estruturados

Pergunta\:

> Qual é o saldo atual da conta do cliente 123?

Se o objetivo é obter um valor exato, uma consulta autorizada ao sistema transacional pode ser suficiente.



```sql
SELECT balance
FROM accounts
WHERE customer_id = :customer_id;
```



Não faz sentido criar embeddings dos saldos bancários para tentar localizar semanticamente o valor correto.

Caso seja necessário que um LLM explique o resultado em linguagem natural, a consulta estruturada poderá compor uma arquitetura mais ampla de recuperação e geração.

### Exemplo 3 — Consulta de documentação

Pergunta\:

> Em quais situações um pagamento aprovado pode ser cancelado, considerando as regras de negócio e as políticas de estorno da empresa?

Nesse caso, as informações podem estar distribuídas em diferentes documentos.



```mermaid
flowchart TD
    A[Pergunta] --> B[Retriever]
    C[Regras de negócio] --> B
    D[Política de cancelamento] --> B
    E[Documentação de estorno] --> B
    B --> F[Contexto combinado]
    F --> G[LLM]
    G --> H[Resposta fundamentada]
```



Aqui, RAG pode agregar valor ao recuperar e sintetizar informações provenientes de múltiplas fontes.

## 2.5.3. Fluxograma de decisão arquitetural

Heurística para orientar uma decisão inicial. Soluções híbridas também são possíveis, e a escolha deve ser validada com testes.

## 2.5.4. Exercício rápido para a turma

Qual abordagem você utilizaria para cada um dos seguintes problemas?

### Desafio de arquitetura

/5 respondidas

---

# 2.6. Casos de uso

RAG pode ser aplicado em diferentes domínios nos quais existe conhecimento externo que precisa ser recuperado e interpretado.

**Engenharia de software**

Consulta a documentação de APIs, ADRs, runbooks, manuais e código-fonte.

*"Por que utilizamos Kafka no processamento de pagamentos?"*

---

**Atendimento ao cliente**

Consulta a manuais de produtos, políticas comerciais e bases de perguntas frequentes.

*"Em quais condições posso solicitar um reembolso?"*

---

**Gestão do conhecimento corporativo**

Recuperação de procedimentos internos, políticas organizacionais e informações operacionais.

*"Qual é o procedimento para solicitar acesso ao ambiente de produção?"*

---

**Jurídico e compliance**

Recuperação de cláusulas contratuais, normas e regulamentos.

*"Quais cláusulas estabelecem as responsabilidades das partes?"*

---

**Pesquisa científica**

Consulta, comparação e síntese de informações provenientes de artigos científicos.

*"Quais estudos avaliaram essa metodologia e quais foram suas conclusões?"*

---

**DevOps e SRE**

Consulta a procedimentos operacionais, histórico de incidentes e runbooks.

*"Como proceder quando o circuito de pagamentos permanece aberto?"*

Em todos esses casos, o padrão arquitetural permanece semelhante. O que muda são as fontes de conhecimento, as estratégias de recuperação e os requisitos da aplicação.

---

# Recapitulação do módulo

Os principais conceitos que os participantes devem levar deste módulo são\:

- RAG combina recuperação de informações e geração de conteúdo.
- Retrieval, Augmentation e Generation são suas etapas fundamentais.
- Uma arquitetura convencional possui pipelines de indexação e consulta.
- O mecanismo de recuperação não precisa ser necessariamente vetorial.
- RAG permite disponibilizar conhecimento externo sem exigir novo treinamento do LLM.
- RAG, Fine-tuning e Long Context resolvem problemas diferentes e podem ser combinados.
- A qualidade da solução depende de todos os componentes envolvidos.

---

## Transição para o módulo 3

Sugestão de fala para o encerramento\:

> Agora sabemos o que é RAG, por que ele existe e como sua arquitetura funciona.
>
> Entretanto, existe uma questão que ainda não respondemos: como transformar milhares de documentos, arquivos PDF, páginas Markdown e manuais técnicos em informações que possam ser recuperadas eficientemente?
>
> Será que devemos indexar documentos inteiros? Devemos dividir os textos? Como representar computacionalmente o significado de uma informação? Como preservar a origem de cada trecho?
>
> Para responder a essas perguntas, precisamos compreender três conceitos fundamentais: ingestão de dados, chunking e embeddings.

Essa será a proposta do próximo módulo.

---

## Referências bibliográficas

**Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks**

Lewis et al. — NeurIPS, 2020.

Artigo que formalizou a combinação de memória paramétrica e não paramétrica para geração de linguagem.



---

**Retrieval Augmented Generation and Indexes**

Microsoft Learn.

Referência sobre os componentes e as etapas de uma arquitetura RAG.



---

**Design and Develop a RAG Solution**

Microsoft — Azure Architecture Center.

Referência sobre o projeto, implementação e avaliação de aplicações RAG.



## Observações para o professor

Assim como no módulo 1, este conteúdo foi desenvolvido como material de referência completo. Não é necessário apresentar todos os exemplos em sala.

Para respeitar os 15 minutos, sugiro priorizar\:

| Conteúdo | Prioridade |
|--------|--------|
| Definição de RAG | Essencial |
| Retrieval, Augmentation e Generation | Essencial |
| Diagrama completo da arquitetura | Essencial |
| Indexing Pipeline vs. Query Pipeline | Essencial |
| Simulação interativa do pipeline | Essencial |
| RAG vs. Fine-tuning vs. Long Context | Essencial |
| Pontos de falha da arquitetura | Complementar |
| Exercício de decisão arquitetural | Complementar |
| Casos de uso detalhados | Complementar |

Mantive a abordagem independente de frameworks e fornecedores, sem aprofundar bancos vetoriais, algoritmos de indexação ou técnicas avançadas de recuperação. Todos os documentos, serviços, configurações e resultados apresentados nos exemplos são fictícios.

O principal objetivo didático deste módulo é fazer com que o desenvolvedor compreenda o RAG como uma arquitetura de software composta por responsabilidades bem definidas, antes de aprender a implementar cada uma delas.
