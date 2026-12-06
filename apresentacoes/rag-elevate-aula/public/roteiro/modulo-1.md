# Módulo 1 — Limitações e desafios dos LLMs

**Duração\:** 20 minutos
**Objetivo\:** Compreender as limitações dos Large Language Models (LLMs), os benefícios e desafios da utilização de contexto e a necessidade de mecanismos de recuperação de conhecimento externo.

A proposta deste módulo é construir progressivamente a motivação para o RAG, sem apresentar formalmente sua definição até o próximo módulo.

## Distribuição do tempo

| Seção | Duração |
|--------|--------|
| 1.1. Problematização inicial | 2 min |
| 1.2. Como um LLM adquire conhecimento | 4 min |
| 1.3. Limitações dos LLMs | 3 min |
| 1.4. Contexto como alternativa | 4 min |
| 1.5. Desafios da utilização de contexto | 6 min |
| 1.6. A necessidade de recuperação de informações | 1 min |
| **Total** | **20 min** |

---

# 1.1. Problematização inicial

Imagine que recebemos a seguinte demanda na empresa\:

> Desenvolver um assistente de inteligência artificial capaz de responder perguntas sobre toda a documentação técnica da organização, incluindo regras de negócio, manuais, APIs, decisões arquiteturais e procedimentos internos.

A empresa já possui uma grande base de conhecimento, distribuída entre diferentes sistemas.

O desafio: conectar o conhecimento da organização à capacidade de geração de respostas de um LLM.

Um desenvolvedor poderia fazer perguntas como\:

- Qual é o procedimento de rollback do microsserviço de pagamentos?
- Como funciona a autenticação da nossa API interna?
- Qual é a política de retenção de logs da empresa?
- Quais são as regras de negócio para cancelamento de pedidos?
- Por que adotamos uma arquitetura orientada a eventos?

Uma primeira abordagem seria simplesmente integrar a aplicação com a API de um LLM.



```mermaid
flowchart LR
    A[Usuário] --> B[Backend]
    B --> C[API do LLM]
    C --> D[Resposta]
```



Mas será que isso é suficiente?

**Pergunta para a turma\:**

Como o LLM saberia responder perguntas sobre informações que existem exclusivamente dentro da nossa empresa?

Para responder essa pergunta, precisamos entender como um LLM adquire e utiliza conhecimento.

---

# 1.2. Como um LLM adquire conhecimento

## 1.2.1. Treinamento de um LLM

Um Large Language Model é um modelo de linguagem treinado sobre grandes volumes de dados para aprender padrões, estruturas, relações e representações presentes na linguagem.

Esses dados podem incluir livros, artigos, códigos-fonte, páginas web, documentações técnicas e outros conteúdos, dependendo do modelo.

Durante o pré-treinamento de um LLM autorregressivo, um dos principais objetivos é aprender a prever o próximo token de uma sequência.

### Predição do próximo token

?

**Large Language Model**

Distribuição de probabilidades para o próximo token

Distribuição hipotética de probabilidades para fins didáticos. Não representa a saída de um modelo real.

Ao realizar esse processo repetidamente sobre grandes volumes de dados, o modelo aprende representações que permitem gerar textos, responder perguntas, produzir código e realizar outras tarefas.

De maneira simplificada\:



```mermaid
flowchart TD
    A[Corpus de treinamento] --> B[Tokenização]
    B --> C[Treinamento do modelo]
    C --> D[Ajuste dos parâmetros]
    D --> E[Modelo pré-treinado]
    E --> F[Pós-treinamento]
    F --> G[LLM disponível para inferência]
```



Um ponto importante é que o modelo não funciona como um banco de dados tradicional que simplesmente armazena documentos e recupera registros.

O conhecimento adquirido durante o treinamento é representado implicitamente nos parâmetros da rede neural.

## 1.2.2. Conhecimento paramétrico

Chamamos de **conhecimento paramétrico (Parametric Knowledge)** o conhecimento representado implicitamente nos parâmetros do modelo como resultado do treinamento.

Durante a inferência convencional, esses parâmetros permanecem fixos.

Representação conceitual simplificada dos parâmetros de uma rede neural, não da arquitetura interna de um Transformer.

Por exemplo, um LLM pode responder\:

| Pergunta | Resposta |
|--------|--------|
| O que é uma API REST? | Explicação sobre interfaces e princípios REST. |
| O que é uma transação ACID? | Atomicidade, consistência, isolamento e durabilidade. |
| Como implementar uma classe em Java? | Exemplo de código Java. |
| Qual é a finalidade do protocolo TCP? | Comunicação confiável entre aplicações em rede. |

O modelo consegue gerar essas respostas sem necessariamente consultar uma fonte externa durante a inferência.

Entretanto, esse conhecimento não é equivalente a uma base de dados estruturada, verificável e diretamente atualizável. A distinção entre memória paramétrica e memória externa é um dos fundamentos da arquitetura RAG. 

## 1.2.3. LLM vs. banco de dados

Essa comparação é particularmente útil para desenvolvedores de software.

| Característica | Banco de dados | LLM isolado |
|--------|--------|--------|
| Armazenamento | Registros explícitos | Representações distribuídas nos parâmetros |
| Recuperação | Consultas sobre dados | Geração probabilística |
| Atualização | Inserção e alteração de registros | Treinamento ou outras intervenções no modelo |
| Rastreabilidade | Origem dos registros identificável | Origem de uma afirmação geralmente não identificável |
| Garantia factual | Depende da integridade dos dados | Não possui garantia factual intrínseca |
| Finalidade | Armazenar e recuperar dados | Processar e gerar linguagem |

**Conceito-chave\:** Um LLM é capaz de gerar respostas utilizando o conhecimento adquirido durante o treinamento, mas não deve ser tratado como uma fonte de verdade.

---

# 1.3. Limitações dos LLMs

Existem três limitações particularmente importantes quando desenvolvemos aplicações que dependem de conhecimento factual.

**Conhecimento desatualizado**

Temporal Knowledge

**Conhecimento privado**

Private Knowledge

**Alucinações**

Hallucinations

## 1.3.1. Limitações temporais do conhecimento

O conhecimento adquirido durante o treinamento está condicionado aos dados utilizados nesse processo.

Informações publicadas ou alteradas posteriormente podem não estar representadas nos parâmetros do modelo.

### Exemplo

Imagine que uma API corporativa sofreu alterações\:

| Informação | Versão antiga | Versão atual |
|--------|--------|--------|
| Endpoint | `/api/v1/orders` | `/api/v2/orders` |
| Autenticação | API Key | OAuth 2.0 |
| Rate limit | 100 req/min | 500 req/min |

Se o modelo tiver aprendido apenas a documentação antiga, poderá fornecer instruções incompatíveis com a versão atual.

Isso é especialmente problemático em ambientes nos quais o conhecimento muda frequentemente.

## 1.3.2. Ausência de conhecimento privado

Um LLM genérico não possui acesso automático às informações internas de uma organização.

Considere a seguinte pergunta\:

**Desenvolvedor**

Qual é o timeout padrão configurado no microsserviço de pagamentos da nossa empresa?

---

**LLM — resposta hipotética**

O timeout padrão geralmente é configurado em 30 segundos.

---

**Configuração real do serviço**



```yaml
payment-service:
  timeout: 5000ms
```



O timeout correto é de **5 segundos**, mas o modelo não possui acesso a essa informação.

O problema não é necessariamente a capacidade do modelo. É a indisponibilidade da informação necessária para responder corretamente.

Mesmo um modelo com excelente capacidade de raciocínio não consegue deduzir arbitrariamente uma configuração interna desconhecida.

## 1.3.3. Alucinações (Hallucinations)

Alucinações são respostas que apresentam informações falsas, inventadas ou incompatíveis com as evidências disponíveis.

Elas podem aparecer na forma de métodos inexistentes, referências inventadas, fatos incorretos ou regras de negócio fictícias.

### Exemplo: geração de código

Um desenvolvedor solicita ao LLM um exemplo de integração com uma biblioteca interna fictícia chamada `company-payment-sdk`\.

O modelo poderia gerar\:



```python
from company_payment_sdk import PaymentClient

client = PaymentClient(api_key="secret")

transaction = client.create_transaction(
    amount=150.00,
    currency="BRL"
)

transaction.enable_automatic_retry()
```



O código parece válido. Entretanto, o método `enable_automatic_retry()` não existe na documentação hipotética da biblioteca.

```svg
<svg viewBox="0 0 340 160" width="100%" xmlns="http://www.w3.org/2000/svg"><rect x="90" y="4" width="160" height="32" rx="6" fill="#64748b" fill-opacity=".1" stroke="#94a3b8" /><text x="170" y="24" font-size="11" fill="currentColor" text-anchor="middle">Pergunta do usuário</text><path d="M170 36 V49 M166 45 L170 49 L174 45" stroke="#94a3b8" fill="none" /><rect x="90" y="50" width="160" height="32" rx="6" fill="#2563eb" fill-opacity=".12" stroke="#2563eb" /><text x="170" y="70" font-size="11" fill="currentColor" text-anchor="middle">LLM</text><path d="M170 82 V95 H84 V111 M170 95 H256 V111" fill="none" stroke="#94a3b8" stroke-width="1.5" /><rect x="5" y="111" width="158" height="44" rx="6" fill="#16a34a" fill-opacity=".08" stroke="#16a34a" /><text x="84" y="128" fill="currentColor" text-anchor="middle" font-size="11">Resposta plausível</text><text x="84" y="143" fill="#16a34a" text-anchor="middle" font-size="11">e correta</text><rect x="177" y="111" width="158" height="44" rx="6" fill="#dc2626" fill-opacity=".08" stroke="#dc2626" /><text x="256" y="128" fill="currentColor" text-anchor="middle" font-size="11">Resposta plausível</text><text x="256" y="143" fill="#dc2626" text-anchor="middle" font-size="11">mas incorreta</text></svg>
```

**Plausibilidade não é sinônimo de veracidade.**

A fluência de uma resposta, sua estrutura e o nível de confiança transmitido pelo texto não garantem sua precisão factual.

---

# 1.4. Contexto como alternativa

Se o problema é a ausência de informações necessárias para responder a uma pergunta, uma abordagem possível seria fornecer essas informações diretamente ao modelo durante a inferência.

## 1.4.1. O que é contexto?

Contexto é o conjunto de informações disponibilizadas ao LLM para processar uma determinada solicitação.

Esse conjunto pode incluir\:

- Instruções de sistema.
- Histórico de conversação.
- Pergunta do usuário.
- Documentos externos.
- Resultados de consultas a bancos de dados.
- Resultados de chamadas de APIs.

Ao fornecer informações no contexto, podemos modificar o comportamento e as respostas do modelo sem precisar realizar um novo treinamento.

## 1.4.2. Conhecimento paramétrico vs. não paramétrico

Uma fonte externa de conhecimento pode ser utilizada para complementar aquilo que o modelo aprendeu durante o treinamento.

**Conhecimento paramétrico**

Parametric Knowledge

Conhecimento representado nos parâmetros do modelo durante o treinamento.

**Conhecimento não paramétrico**

Non-parametric Knowledge

Conhecimento mantido externamente em documentos, bancos de dados e outras fontes.

| Característica | Paramétrico | Não paramétrico |
|--------|--------|--------|
| Localização | Parâmetros do modelo | Fontes externas |
| Atualização | Intervenção no modelo | Alteração da fonte |
| Rastreabilidade | Limitada | Potencialmente elevada |
| Disponibilidade | Intrínseca ao modelo | Depende do acesso e recuperação |
| Dados corporativos | Somente se aprendidos | Podem ser fornecidos sob demanda |

Quando fornecemos conhecimento externo no prompt, estamos disponibilizando informações não paramétricas ao modelo durante a inferência.

## 1.4.3. Demonstração prática: com e sem contexto

Vamos utilizar um exemplo de documentação técnica de um microsserviço fictício.

## Experimento: utilizando conhecimento externo

- Sem contexto
- Com contexto
Current selection unavailable.

**Prompt enviado ao LLM**

Qual é a configuração de timeout e retry do Payment Service?

**Resposta ilustrativa**

[Copiar prompt para demonstração]

Simulação didática. As respostas não foram obtidas de uma execução real e podem variar conforme o modelo utilizado.

Observe que não foi necessário modificar o modelo, realizar fine-tuning ou treinar uma nova rede neural.

Apenas disponibilizamos as informações necessárias para responder à pergunta.

Esse processo também introduz o conceito de **Grounding**\.

## 1.4.4. Grounding

Grounding é a fundamentação das respostas de um modelo em informações ou evidências externas disponíveis.

Em aplicações corporativas, essas evidências podem ser documentações, registros, resultados de APIs ou outras fontes autorizadas.



```mermaid
flowchart TD
    A[Pergunta] --> C[LLM]
    B[Informações de referência] --> C
    C --> D[Resposta fundamentada]
    B -. Evidências .-> D
```



Uma resposta fundamentada deve ser consistente com as informações fornecidas.

Entretanto, fornecer contexto não garante automaticamente que o modelo utilizará corretamente todas as informações, nem que as informações fornecidas sejam verdadeiras.

**Grounding reduz o risco de alucinações, mas não o elimina.**

---

# 1.5. Desafios da utilização de contexto

Até aqui, encontramos uma possível solução para as limitações dos LLMs: fornecer conhecimento externo diretamente no prompt.

Surge então uma nova questão\:

> Por que não colocar toda a documentação da empresa no contexto do LLM?

Essa abordagem apresenta diversos desafios técnicos.

## 1.5.1. Tokens e janela de contexto

LLMs não processam diretamente palavras ou caracteres como suas unidades fundamentais. Eles processam unidades chamadas **tokens**\.

Tokens podem representar palavras completas, partes de palavras, caracteres, pontuações e outras sequências, dependendo do tokenizador.

Por exemplo, uma tokenização ilustrativa poderia ser\:

Texto original

## O microsserviço de pagamentos está indisponível.

---

Representação ilustrativa em tokens

A divisão exata depende do tokenizador utilizado pelo modelo.

A **janela de contexto (Context Window)** representa o limite de tokens que um modelo pode considerar em uma determinada execução, incluindo entrada e geração, conforme os limites específicos do modelo. 

Esse espaço precisa ser compartilhado entre diferentes componentes da aplicação.

### Composição de uma janela de contexto

Exemplo hipotético: modelo com capacidade de 32.000 tokens

---

**Capacidade total**

**32.000 tokens**

Portanto, nem toda a capacidade anunciada de uma janela de contexto está necessariamente disponível para armazenar documentos.

### Exemplo corporativo

Imagine uma empresa com a seguinte base de conhecimento\:

| Fonte | Quantidade de tokens |
|--------|--------|
| Documentação de APIs | 180.000 |
| Regras de negócio | 250.000 |
| Documentação arquitetural | 120.000 |
| Manuais operacionais | 300.000 |
| Procedimentos internos | 150.000 |
| **Total** | **1.000.000** |

### Base de conhecimento vs. janela de contexto

Capacidades hipotéticas utilizadas para ilustrar a diferença de escala.

Mesmo utilizando modelos com janelas de contexto muito grandes, uma base de conhecimento corporativa pode ultrapassar a capacidade disponível.

Além disso, capacidade não é o único problema.

## 1.5.2. Impacto no custo

Em serviços de LLM que cobram por tokens, a quantidade de informações enviadas ao modelo influencia diretamente o custo da aplicação.

De maneira simplificada\:

\[
Custo = T_{in}\times P_{in}+T_{out}\times P_{out}
\]

Onde\:

- \(T_{in}\)\: quantidade de tokens de entrada.
- \(P_{in}\)\: preço por token de entrada.
- \(T_{out}\)\: quantidade de tokens de saída.
- \(P_{out}\)\: preço por token de saída.

O problema se torna mais significativo quando a aplicação recebe centenas ou milhares de consultas diariamente.

### Simulador de custo de contexto

Tokens da documentação completa

> **Slider**
>
> Current value unavailable.
>
> **Range:** 10000 to 1000000
>
> **Step:** 10000

Tokens de informações relevantes

> **Slider**
>
> Current value unavailable.
>
> **Range:** 500 to 10000
>
> **Step:** 500

Consultas por dia

> **Slider**
>
> Current value unavailable.
>
> **Range:** 100 to 10000
>
> **Step:** 100

Preço hipotético por milhão de tokens de entrada (US\$)

[Input value unavailable]

---

Documentação completa

por mês

Apenas informações relevantes

por mês

---

Redução no volume de tokens dos documentos

# %

Economia mensal estimada:

Simulação de 30 dias. Considera somente tokens de entrada provenientes dos documentos. Não inclui cache, geração, recuperação, embeddings ou infraestrutura. O preço não corresponde necessariamente a um modelo comercial específico e o cálculo pressupõe que o contexto caiba no modelo.

O objetivo é evidenciar que selecionar informações relevantes antes de enviá-las ao modelo pode ter um impacto econômico significativo.

## 1.5.3. Impacto na latência

Durante a inferência de um LLM autorregressivo, podemos considerar duas etapas principais.

### Etapas da inferência

**1\. Prefill**

Processamento dos tokens de entrada e preparação das representações internas utilizadas durante a geração.

**2\. Decode**

Geração autorregressiva dos tokens de saída.

Quanto maior o volume de informações de entrada, maior pode ser o trabalho computacional necessário na etapa de prefill.

Isso pode afetar principalmente o **Time to First Token (TTFT)**, que representa o tempo entre o envio da solicitação e o recebimento do primeiro token gerado.

### Impacto ilustrativo no tempo de resposta

```svg
<svg viewBox="0 0 340 156" width="100%" xmlns="http://www.w3.org/2000/svg"><text x="10" y="16" font-size="11" fill="currentColor">Contexto reduzido</text><rect x="10" y="25" width="48" height="25" rx="3" fill="#2563eb" /><rect x="58" y="25" width="100" height="25" rx="3" fill="#16a34a" /><text x="34" y="41" font-size="9" text-anchor="middle" fill="white">Prefill</text><text x="108" y="41" font-size="10" text-anchor="middle" fill="white">Decode</text><path d="M58 52 V64" stroke="#94a3b8" /><text x="58" y="76" font-size="10" text-anchor="middle" fill="currentColor">TTFT</text><text x="10" y="96" font-size="11" fill="currentColor">Contexto extenso</text><rect x="10" y="104" width="209" height="25" rx="3" fill="#2563eb" /><rect x="219" y="104" width="100" height="25" rx="3" fill="#16a34a" /><text x="114" y="120" font-size="10" text-anchor="middle" fill="white">Prefill</text><text x="269" y="120" font-size="10" text-anchor="middle" fill="white">Decode</text><path d="M219 131 V142" stroke="#94a3b8" /><text x="219" y="153" font-size="10" text-anchor="middle" fill="currentColor">TTFT</text></svg>
```

Comparação conceitual, sem medições reais. Hardware, arquitetura do modelo, cache, infraestrutura e tamanho da resposta também influenciam a latência.

Para aplicações interativas, esse impacto pode comprometer a experiência do usuário e a capacidade de atender requisições simultâneas.

## 1.5.4. Excesso de informações e ruído

Nem todas as informações disponíveis em uma base de conhecimento são relevantes para uma determinada pergunta.

Considere a seguinte consulta\:

> Qual é o timeout do microsserviço de pagamentos?

A aplicação envia ao modelo os seguintes documentos.

Apenas um dos seis documentos contém a informação diretamente relevante para responder à pergunta.

Ao incluir documentos irrelevantes, introduzimos ruído no contexto.

Informações irrelevantes, semelhantes ou conflitantes podem dificultar a identificação das evidências necessárias para produzir uma resposta correta.

Um contexto maior não é necessariamente um contexto melhor.

## 1.5.5. Lost in the Middle

Além das limitações de capacidade, custo e latência, existe um fenômeno conhecido como **Lost in the Middle**\.

Esse fenômeno foi estudado por Nelson F. Liu e colaboradores no artigo , publicado em 2024.

Os pesquisadores analisaram a capacidade de diferentes LLMs de utilizar informações relevantes em contextos extensos.

Em diversos experimentos, observaram que o desempenho tendia a ser melhor quando a informação relevante estava localizada no início ou no final do contexto, e pior quando estava localizada no meio. 

### Lost in the Middle

Representação qualitativa do comportamento observado no estudo. Não reproduz valores experimentais do artigo.

### Exemplo visual

Considere três versões de um mesmo contexto, contendo os mesmos documentos, mas com a informação relevante em posições diferentes.

### Posicionamento da informação relevante

- Início
- Meio
- Final
Current selection unavailable.

Janela de contexto

Início Meio Final

Informação relevante

Outros documentos

---

Visualização conceitual. O comportamento depende do modelo, da tarefa e da composição do contexto.

A principal conclusão é que a capacidade nominal de uma janela de contexto não equivale à capacidade efetiva de utilizar todas as informações presentes nela.

Modelos mais recentes podem apresentar comportamentos diferentes, portanto o fenômeno não deve ser interpretado como uma regra universal.

## 1.5.6. Por que uma janela de contexto maior não resolve tudo?

Uma janela maior permite disponibilizar mais informações, mas não resolve necessariamente todos os problemas associados à utilização dessas informações.

| Problema | Uma janela maior resolve? |
|--------|--------|
| Limite de capacidade | Parcialmente |
| Conhecimento desatualizado | Não |
| Ausência de conhecimento privado | Não, sem acesso à fonte |
| Custo de processamento | Não necessariamente |
| Latência | Não necessariamente |
| Informações irrelevantes | Não |
| Informações conflitantes | Não |
| Lost in the Middle | Não necessariamente |
| Alucinações | Não |

Janelas de contexto extensas são recursos úteis e podem ser suficientes para diversas aplicações. Entretanto, quando lidamos com grandes bases de conhecimento e consultas recorrentes, precisamos considerar outras estratégias.

**O problema deixa de ser simplesmente disponibilizar informação e passa a ser disponibilizar a informação certa, no momento certo.**

---

# 1.6. A necessidade de recuperação de informações

Até este momento, identificamos duas abordagens possíveis.

**Abordagem 1 — Utilizar somente o LLM**

---

**Abordagem 2 — Enviar todo o conhecimento**

Mas e se utilizássemos uma terceira abordagem?

Em vez de enviar toda a base de conhecimento ao LLM, poderíamos primeiro identificar quais informações são relevantes para a pergunta do usuário e enviar somente essas informações.

### Abordagem 3 — Recuperação seletiva de conhecimento

Dessa forma, podemos separar duas responsabilidades\:

- **Recuperação\:** identificar as informações necessárias para responder à pergunta.
- **Geração\:** utilizar essas informações para construir uma resposta em linguagem natural.

Essa separação permite trabalhar com bases de conhecimento maiores do que a janela de contexto, disponibilizar informações atualizadas e reduzir o volume de dados desnecessários enviados ao modelo.

---

## Recapitulação do módulo

## Transição para o módulo 2

Sugestão de fala para o encerramento\:

> Até agora, vimos que os LLMs possuem uma excelente capacidade de processamento e geração de linguagem, mas apresentam limitações relacionadas ao conhecimento que possuem.
>
> Também vimos que podemos fornecer conhecimento externo durante a inferência, mas que simplesmente enviar toda a informação disponível não é necessariamente uma boa estratégia.
>
> E se construíssemos uma arquitetura capaz de recuperar dinamicamente as informações relevantes para uma pergunta e utilizá-las para aumentar a capacidade de geração do modelo?
>
> É exatamente essa a proposta do Retrieval-Augmented Generation, ou simplesmente RAG.

---

## Referências bibliográficas



**Lost in the Middle: How Language Models Use Long Contexts**

Liu et al. — Transactions of the Association for Computational Linguistics, 2024.

Estudo sobre a utilização de informações em contextos extensos por modelos de linguagem.



---



**Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks**

Lewis et al. — NeurIPS, 2020.

Trabalho que formalizou uma abordagem de RAG combinando memória paramétrica e não paramétrica.



## Observação sobre a duração

O conteúdo acima foi desenvolvido como material de referência para o professor, e não como um roteiro que deve ser integralmente lido em 20 minutos.

Para respeitar a carga horária, priorizaria a demonstração com e sem contexto, o simulador de custos e o diagrama de Lost in the Middle. Os conceitos de treinamento, tokenização, prefill e decode devem ser apresentados brevemente, sem aprofundamento matemático.

Adotei o mesmo caso de uso corporativo ao longo do capítulo para facilitar a continuidade nos próximos módulos. Todos os serviços, configurações e respostas hipotéticas utilizados nos exemplos são fictícios.
