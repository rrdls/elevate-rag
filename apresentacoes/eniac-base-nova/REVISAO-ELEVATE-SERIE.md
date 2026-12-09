# Elevate · revisão visual da série

## Módulo 1 · Janela de contexto e limitações de LLMs

A versão revisada tem 17 slides, incluindo as aberturas. As seções 1.2 e 1.3 usam a versão regular do capítulo na plataforma. [Janela de contexto](http://localhost:5173/capitulo-1#1-3-janela-de-contexto) · [Principais limitações de LLMs](http://localhost:5173/capitulo-1#1-6-principais-limitacoes-de-llms)

| Tela | Conteúdo | Conferência visual e de conteúdo |
| --- | --- | --- |
| 12 | Abertura da janela de contexto | Hierarquia de seção e descrição no índice |
| 13 | Definição e componentes da janela | Oito fontes de contexto, ícones alinhados e limite de resposta explicado |
| 14 | Histórico e memória | Setas entre os três estados, cartões alinhados e pesos diferenciados do contexto |
| 15 | Custo, latência e qualidade | Ícones e textos nos três pilares, conectores e título explícito |
| 16 | Abertura das limitações | Hierarquia de seção e descrição no índice |
| 17 | Sete limitações em três blocos | Sete nomes legíveis, definição de data cutoff no bloco de conhecimento desatualizado e exemplo dos 90 dias nas notas |

## Módulo 2 · Arquitetura RAG

16 slides em 16:9 nas páginas 18 a 33 da série. A política fictícia RH-OFFBOARDING-04 mantém o prazo de cinco dias úteis após o encerramento do vínculo. As notas do apresentador acompanham a progressão do módulo. [Conceito de RAG](http://localhost:5173/capitulo-2#2-7-o-conceito-de-retrieval-augmented-generation) · [Os dois grandes fluxos de um sistema RAG](http://localhost:5173/capitulo-2#2-9-os-dois-grandes-fluxos-de-um-sistema-rag)

| Tela | Seção | Conferência visual e didática |
| --- | --- | --- |
| 01 | Abertura | Duas seções com descrições e links atualizados |
| 02 | 2.1 | Divisor com subtítulo sobre conhecimento aprendido e recuperado |
| 03 | 2.1.1 | Diagrama direto preservado, com hipótese de 30 dias marcada e três motivos para buscar informação |
| 04 | 2.1.2 | Comparação da origem do conhecimento e atualização fictícia de 10 para 5 dias úteis |
| 05 | 2.1.3 | Conexões de conhecimento externo e pergunta ao prompt preservadas, com a sigla explicada abaixo |
| 06 | 2.1.4 | Três cartões que ligam trecho, prompt aumentado e resposta, com unidade e marco temporal destacados |
| 07 | 2.1.5 | Comparação entre resposta fundamentada, alteração da unidade e condição sem suporte |
| 08 | 2.1.6 | Três abordagens, comparação de volume com unidades explícitas e implicações arquiteturais |
| 09 | 2.2 | Divisor com subtítulo sobre o papel de cada fluxo |
| 10 | 2.2.1 | Entradas, saídas e momentos de execução nos dois cartões, com quatro motivos para separar os fluxos |
| 11 | 2.2.2 | Oito nós do pipeline de ingestão preservados e legenda de responsabilidades |
| 12 | 2.2.3 | Fonte, registros e índice diferenciados, com caminhos de preparação e recuperação |
| 13 | 2.2.4 | Três estados do documento, da preparação à disponibilidade para busca |
| 14 | 2.2.5 | Índice ligado à busca, etapas da consulta explícitas e seleção ilustrada pelo exemplo fictício |
| 15 | 2.2.6 | Quatro cartões com o ponto de perda ou alteração da evidência e a etapa a investigar |
| 16 | 2.2.7 | Arquitetura em duas faixas, citações, permissões e relação com os próximos módulos |

## Módulo 3 · Ingestão, Parsing e Chunking

28 slides em 16:9, nas páginas 34 a 61 da série. A sequência vai da fonte ao registro publicado, usando a política fictícia de Home Office e retomando a política de viagens para demonstrar chunking. Os seis novos slides aprofundam layout, metadados, fronteiras semânticas, redundância, identidade e versionamento. O comparador continua interativo no navegador, com os quatro cortes em 2 × 2 no PDF. O controle de overlap permanece disponível no navegador. [Arquitetura básica de ingestão](http://localhost:5173/capitulo-2#2-10-arquitetura-basica-de-ingestao) · [Percurso de gravação](http://localhost:5173/gravacao/capitulo-3)

| Tela | Seção | Conferência visual e didática |
| --- | --- | --- |
| 01 | Abertura | Índice das cinco seções com destinos atualizados |
| 02 | 3.1 | Diagrama em duas faixas preservado e seis artefatos da política de Home Office |
| 03 | 3.2 | Divisor e descrição de acesso, interpretação e preparação |
| 04 | 3.2.1 | Fontes, identidade estável na renomeação e loading incremental |
| 05 | 3.2.2 | País, moeda e valor na comparação da tabela original |
| 06 | 3.2.3 | PDF textual, PDF digitalizado e erro ilustrativo de OCR |
| 07 | 3.2.4 | Ordem das duas colunas, tabela e saída estruturada |
| 08 | 3.2.5 | Política de viagens antes e depois, metadados preservados e efeito da negação |
| 09 | 3.3 | Divisor de estrutura e metadados |
| 10 | 3.3.1 | Caminho de hospedagem e comparação entre trecho isolado e contextualizado |
| 11 | 3.3.2 | JSON da política e finalidades de campos de metadados |
| 12 | 3.3.3 | Três chunks com atributos herdados e filtro que deixa D2 elegível |
| 13 | 3.3.4 | ID, página e seção; resposta preserva elegibilidade, teto e periodicidade |
| 14 | 3.4 | Divisor de chunking |
| 15 | 3.4 | Sete motivações, diluição semântica e equilíbrio de granularidade |
| 16 | 3.4.1 | Regra de R$ 5.000, pergunta de R$ 10.000 e efeito da exceção |
| 17 | 3.4.2 | Quatro estratégias sobre o mesmo corpus de 37 palavras |
| 18 | 3.4.3 | Cinco scores hipotéticos, limiar de 0,60 e três grupos de sentenças |
| 19 | 3.4.4 | Limites 1–16, 13–28 e 25–37 no exemplo, com palavras repetidas em âmbar |
| 20 | 3.4.5 | 4 ÷ 16 = 25% de overlap e 8 ÷ 37 ≈ 21,6% de volume adicional |
| 21 | 3.4.6 | Linha com moeda e cabeçalhos, função completa e FAQ com periodicidade |
| 22 | 3.5 | Divisor de indexação e manutenção |
| 23 | 3.5.1 | Dois canais de representação e indexação antes da atividade |
| 24 | 3.5.2 | Estados da publicação e checklist de inspeção |
| 25 | 3.5.3 | Cinco identificadores, três execuções e comparação de repetição idempotente |
| 26 | 3.5.4 | Atualização de R$ 800 para R$ 1.200 e tratamento dos chunks C4 e C5 |
| 27 | 3.5.5 | V1 ativa durante a construção de V2, troca após validação e rollback |
| 28 | 3.5.6 | Artefatos e evidências avaliados em uma comparação controlada e hipotética |

## Módulo 4 · Embeddings, representação e mecanismos de busca

21 slides em 16:9. As seções 4.1, 4.2 e 4.3 têm nove, seis e cinco telas, incluindo os divisores. A sequência segue do embedding e do aprendizado contrastivo até a busca vetorial, com VPN e acesso remoto como exemplo comum. O comparador de ângulos usa 0°, 90° e 180° como referências, com os três estados reunidos no PDF. A consulta ilustrativa sobre VPN-403 conecta identificação lexical, BM25, fusão por RRF e leitura dos primeiros resultados. O índice de slides aponta para as seções correspondentes do material gravado. [Percurso do Módulo 4](http://localhost:5173/gravacao/capitulo-4)

| Tela | Seção | Slide |
| --- | --- | --- |
| 01 | Abertura | Embeddings, representação e mecanismos de busca |
| 02 | 4.1 | Similaridade semântica |
| 03 | 4.1.1 | Embeddings: do texto ao vetor |
| 04 | 4.1.1 | Como o modelo aprende representações? |
| 05 | 4.1.1 | Modelo de embedding versus LLM generativo |
| 06 | 4.1.2 | Textos diferentes, sentidos próximos |
| 07 | 4.1.2 | Similaridade de cosseno |
| 08 | 4.1.3 | Consulta e documento no mesmo espaço vetorial |
| 09 | 4.1.3 | O que acompanha o vetor |
| 10 | 4.1.3 | Como funciona a busca vetorial? |
| 11 | 4.2 | Similaridade lexical |
| 12 | 4.2.1 | Busca lexical: termos e identificadores exatos |
| 13 | 4.2.2 | Análise lexical: do texto aos termos |
| 14 | 4.2.2 | Índice invertido: dos termos aos documentos |
| 15 | 4.2.3 | BM25: os fatores de relevância lexical |
| 16 | 4.2.3 | BM25: dos fatores ao score |
| 17 | 4.3 | Busca híbrida |
| 18 | 4.3.1 | Busca híbrida: uma consulta, dois sinais |
| 19 | 4.3.1 | Como combinar scores de mecanismos diferentes? |
| 20 | 4.3.2 | RRF: fusão pelas posições dos rankings |
| 21 | 4.3.3 | Qual resultado atende à consulta? |

A seção 4.3 mantém o fluxo, os rankings de entrada e os trechos originais sobre VPN. A soma direta usa números hipotéticos de outro exemplo. O RRF usa k = 60 como configuração do exemplo, calcula as contribuições das posições e marca D4 e D2 no mesmo segundo lugar. D1 já estava nas duas listas e sobe para o primeiro lugar. [Artigo original do RRF](https://cormack.uwaterloo.ca/cormack/cormacksigir09-rrf.pdf) · [Fusão por scores e por posições](https://docs.opensearch.org/latest/vector-search/ai-search/hybrid-search/)

Na seção 4.2, o corpus completo fornece as associações do índice, as frequências documentais e o ranking calculado da consulta VPN-403. A saturação visual fixa o comprimento na média e as barras de comprimento são exemplos didáticos. A fórmula usa o fator de frequência com k₁ + 1 no numerador e a variante de IDF documentada pelo Lucene. Os valores exemplificam essa combinação e não correspondem a uma execução de um motor de busca. [Material de estudo compartilhado](https://chatgpt.com/share/6b195c18-01f8-83e9-bdbe-84d6012eedb6) · [Índice invertido](https://nlp.stanford.edu/IR-book/html/htmledition/a-first-take-at-building-an-inverted-index-1.html) · [IDF do Lucene](https://lucene.apache.org/core/10_5_2/core/org/apache/lucene/search/similarities/BM25Similarity.html)

Os três diagramas geométricos de cosseno, o mapa 2D e a transformação texto-vetor reaproveitam as composições existentes. Os vetores, as posições e os scores do exemplo são didáticos. O aprendizado contrastivo tem referência no SimCSE. A busca por cosseno e a noção de encoders compatíveis se apoiam no material da gravação e na literatura de recuperação vetorial. [SimCSE](https://aclanthology.org/2021.emnlp-main.552/) · [Cosseno e produto escalar](https://nlp.stanford.edu/IR-book/html/htmledition/dot-products-1.html) · [Dense Passage Retrieval](https://aclanthology.org/2020.emnlp-main.550/)

## Módulo 5 · Retrieval e Estratégias de Recuperação

27 slides em 16:9. A sequência parte da distinção entre similaridade e relevância, atravessa elegibilidade, busca e refinamento, e termina com seleção, diagnóstico e avaliação. A seção 5.1 abre direto no pipeline. As seções 5.2 a 5.5 mantêm seus divisores. Os oito acréscimos fundamentam relevância, filtros obrigatórios, pool, índices aproximados, encoders, MMR, observabilidade e diagnóstico. [Percurso do Módulo 5](http://localhost:5173/gravacao/capitulo-5)

| Tela | Seção | Slide |
| --- | --- | --- |
| 01 | Abertura | Retrieval e Estratégias de Recuperação |
| 02 | 5.1 | Pipeline de recuperação |
| 03 | 5.1 | Similaridade não garante relevância |
| 04 | 5.2 | Consulta e filtros |
| 05 | 5.2.1 | Da pergunta à consulta executada |
| 06 | 5.2.2 | Filtros: aplicabilidade, vigência e autorização |
| 07 | 5.2.2 | Filtros obrigatórios e preferências de ranking |
| 08 | 5.2.3 | Pre-filtering versus Post-filtering |
| 09 | 5.3 | Candidatos, scores e reranking |
| 10 | 5.3.1 | Da coleção ao pool de candidatos |
| 11 | 5.3.1 | Busca exata e busca aproximada |
| 12 | 5.3.1 | Índices aproximados: HNSW e IVF |
| 13 | 5.3.2 | O que o score mede |
| 14 | 5.3.3 | Top-K e Score Threshold |
| 15 | 5.3.4 | Bi-Encoder versus Cross-Encoder |
| 16 | 5.3.4 | Reranking muda a ordem do pool |
| 17 | 5.4 | Seleção de contexto |
| 18 | 5.4.1 | Seleção de evidências complementares |
| 19 | 5.4.1 | MMR: relevância versus diversidade |
| 20 | 5.4.2 | Seleção dentro do orçamento |
| 21 | 5.4.3 | Quando a evidência é suficiente? |
| 22 | 5.5 | Rastreio e avaliação |
| 23 | 5.5.1 | Observabilidade em sistemas RAG |
| 24 | 5.5.1 | Onde a evidência se perdeu? |
| 25 | 5.5.1 | Encontre a perda no trace |
| 26 | 5.5.2 | Latência e custo por etapa |
| 27 | 5.5.3 | Baseline: compare uma mudança por vez |

O corte de score é um exemplo fixo de cosseno em 0,85. O controle existente de Top-K continua interativo. Os diagramas de HNSW e IVF são esquemas conceituais. Os valores de MMR são independentes dos scores do pool. Os tempos e resultados do baseline são hipotéticos. [HNSW](https://arxiv.org/abs/1603.09320) · [Índices Faiss](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes) · [Retrieve & Re-Rank](https://sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html) · [MMR](https://aclanthology.org/X98-1025/) · [Traces e spans](https://opentelemetry.io/docs/concepts/signals/traces/) · [Lost in the Middle](https://aclanthology.org/2024.tacl-1.9/)


## Módulo 6 · Arquiteturas Avançadas

24 slides em 16:9, nas páginas 110 a 133 da série. Os exemplos de reembolso, incidentes e relações entre entidades conectam as estratégias de consulta, contexto e escolha de fontes. O percurso interativo do INC-9218 na web e a tabela de execução no PDF usam as mesmas ações e evidências. [Percurso de gravação](http://localhost:5173/gravacao/capitulo-7)

| Tela | Seção | Conferência visual e didática |
| --- | --- | --- |
| 01 | Abertura | Cinco seções e navegação do módulo |
| 02 | 6.1 | Diagrama original de diagnóstico e relação entre falhas e famílias de técnicas |
| 03 | 6.2 | Divisor de transformações da consulta |
| 04 | 6.2.1 | Reescrita, termos relacionados e desvio da intenção |
| 05 | 6.2.2 | Duas formulações, candidatos distintos e fusão por RRF |
| 06 | 6.2.3 | Fluxo original do HyDE e representação usada na busca |
| 07 | 6.2.4 | Decomposição Brasil/Portugal e busca dependente do serviço no ticket |
| 08 | 6.3 | Divisor de expansão e compressão |
| 09 | 6.3.1 | Regra de temporários, compressão extrativa e abstrativa e volumes |
| 10 | 6.3.2 | Seção pai, vizinhos e janela de sentenças |
| 11 | 6.3.3 | Hierarquia documental em duas direções e árvore RAPTOR |
| 12 | 6.4 | Divisor de roteamento e fontes |
| 13 | 6.4.1 | Quatro rotas originais e federação de evidências |
| 14 | 6.4.2 | Tabela com datas, agregação SQL e consulta à API |
| 15 | 6.4.3 | Caminho original em grafo e proveniência de cada relação |
| 16 | 6.4.4 | Construção do grafo, resolução de entidades e recuperação |
| 17 | 6.4.5 | Figura 7, tabela Basic/Pro e representações para busca |
| 18 | 6.5 | Divisor de agentes e recuperação adaptativa |
| 19 | 6.5.1 | Ciclo do agente, ferramentas permitidas, estado e saída por insuficiência |
| 20 | 6.5.2 | Chamadas, observações, atualização de estado e fontes do INC-9218 |
| 21 | 6.5.3 | Classificador de complexidade, três rotas e custo médio |
| 22 | 6.5.4 | Treinamento e inferência com tokens de reflexão |
| 23 | 6.5.5 | Avaliação de evidências e três ações corretivas |
| 24 | 6.5.6 | Comparação dos métodos e transição para avaliação |

Os rankings e scores de Multi-Query, os volumes da compressão, os custos de Adaptive-RAG e os limiares do fluxo corretivo são hipotéticos. A decisão corretiva e os exemplos de tokens ilustram responsabilidades dos componentes. As notas trazem distinções entre os métodos publicados e suas aplicações. [HyDE](https://aclanthology.org/2023.acl-long.99/) · [RAPTOR](https://arxiv.org/abs/2401.18059) · [GraphRAG](https://www.microsoft.com/en-us/research/publication/from-local-to-global-a-graph-rag-approach-to-query-focused-summarization/) · [ReAct](https://arxiv.org/abs/2210.03629) · [Adaptive-RAG](https://aclanthology.org/2024.naacl-long.389/) · [Self-RAG](https://arxiv.org/abs/2310.11511) · [Corrective RAG](https://arxiv.org/abs/2401.15884)


## Módulo 7 · Avaliação de Sistemas RAG

24 slides em 16:9, nas páginas 134 a 157 da série. O exemplo fictício da política de reembolso liga recuperação, suficiência contextual, correção e citações. Os rankings originais foram preservados. O seletor de K segue interativo e o PDF apresenta os três cortes. As convenções e os denominadores têm apoio nos slides e nas notas. [Percurso de gravação](http://localhost:5173/gravacao/capitulo-6)

| Tela | Seção | Conferência visual e didática |
| --- | --- | --- |
| 01 | Abertura | Cinco seções com navegação e referência ao contexto na descrição da 7.2 |
| 02 | 7.1 | Três eixos, referências e avaliação por componente e de ponta a ponta |
| 03 | 7.2 | Divisor de métricas com referência à suficiência |
| 04 | 7.2.1 | Ranking original, cortes K = 3, 5 e 6, fórmulas e F1 |
| 05 | 7.2.2 | Posições do primeiro relevante, RR, MRR e Hit Rate |
| 06 | 7.2.3 | Contribuições por posição e cálculos de AP e MAP |
| 07 | 7.2.4 | Dois rankings com relevância graduada e desconto por posição |
| 08 | 7.2.5 | Duas evidências em cada contexto e diferença de cobertura e suficiência |
| 09 | 7.3 | Divisor de qualidade da resposta |
| 10 | 7.3.1 | Resposta original e três critérios de julgamento |
| 11 | 7.3.2 | Suporte por afirmação e decomposição do exemplo de D8 |
| 12 | 7.3.3 | Quatro combinações de fidelidade e correção, com exemplo de fato ausente |
| 13 | 7.3.4 | Validade, suporte e cobertura, associações e denominadores |
| 14 | 7.4 | Divisor de dataset e avaliadores |
| 15 | 7.4.1 | Perguntas originais, referências elegíveis e avaliação da abstenção |
| 16 | 7.4.2 | Registro EVAL-001, categorias, qrels e divisão dos conjuntos |
| 17 | 7.4.3 | Três tipos de avaliador e fluxo de validação preservado |
| 18 | 7.4.4 | Rubrica, saída estruturada, concordância, falsos aprovados e Kappa |
| 19 | 7.5 | Divisor de diagnóstico, regressões e produção |
| 20 | 7.5.1 | D8 destacado em todos os rankings do trace e avaliação com contexto de referência |
| 21 | 7.5.2 | Ganho geral, perda por categoria e comparação pareada |
| 22 | 7.5.3 | Configuração controlada e quatro critérios obrigatórios de aprovação |
| 23 | 7.5.4 | Offline, online, shadow, canary e A/B |
| 24 | 7.5.5 | Ciclo de melhoria preservado, com caso VPN e deriva de dados e conhecimento |

## Módulos complementares

O Módulo 6, Arquiteturas Avançadas, adapta o Capítulo 7 da gravação. O fluxo parte de uma falha observada no baseline e percorre transformações da consulta, preparação do contexto, escolha das fontes e execução adaptativa. O caso fictício INC-9218 liga busca em etapas, seleção de ferramentas e evidência. Os diagramas de ramificação, roteamento e relações e a demonstração por etapas foram adaptados do material arquivado.

O Módulo 7, Avaliação de Sistemas RAG, adapta o Capítulo 6 da gravação. O fluxo vai do que medir às métricas de recuperação, à qualidade da resposta e das citações e, então, à preparação do dataset e à escolha dos avaliadores. Fecha com diagnóstico, regressões e avaliação em produção. O controle reaproveitado de Precision@K e Recall@K permite comparar três cortes do mesmo ranking.

Os módulos 6 e 7 entram em âmbar no percurso. Seus 31 slides foram conferidos na web e no PDF quanto a texto, conectores e espaço até o rodapé. O exportador verificou navegação, rodapés, as três etapas do caso INC-9218 e os cálculos em K igual a 3, 5 e 6. Na entrega dos módulos complementares, a série tinha 115 páginas em 16:9 e os sete PDFs individuais tinham o mesmo texto dos trechos correspondentes. Entre as primeiras 84 páginas, só a renderização do percurso mudou.

## Conferência da edição compactada de cinco módulos

A série tem 84 slides e 84 páginas em 16:9. A revisão visual cobriu as 19 telas do Módulo 5, o percurso atualizado, os conectores, os rótulos e o espaço até o rodapé. A comparação das imagens renderizadas confirmou que as outras 64 páginas dos módulos anteriores coincidem com a edição anterior. A verificação automatizada cobriu navegação, o controle de Top-K, rodapés e impressão. O conteúdo extraído dos PDFs individuais coincide com o da série.

## Revisão da edição de cinco módulos

O visualizador vai do Módulo 1 ao 5. A série exportada tem 193 páginas em 16:9. Foram conferidos o índice e os fechamentos dos módulos 3, 4 e 5 nas telas globais 3, 119, 153 e 193. A comparação entre as renderizações das duas edições confirmou essas quatro alterações entre os slides mantidos. Os textos extraídos dos cinco PDFs individuais coincidem com o texto da série. Build, navegação, exportação e os 80 testes existentes passaram.

A versão com sete módulos, os arquivos editáveis e os PDFs dos módulos 6 e 7 estão preservados na tag `backup/elevate-rag-modulos-6-e-7`.

## Padronização dos rodapés

Os slides de conteúdo exibem número e título da aula no rodapé. A seção detalhada continua disponível para a navegação. O exportador verifica a correspondência com o índice da aula, a posição dentro do módulo, a legibilidade em uma linha e a folga até o contador, no visualizador e na impressão. Foram reexportados os cinco módulos e a série de 191 páginas. A comparação com o PDF anterior confirmou que as alterações de texto se restringem ao rodapé.

## Seções no percurso do curso

O slide 03 tem links para as aberturas dos módulos e controles para mostrar as seções de um módulo por vez. A lista expandida reutiliza os títulos, descrições, ícones e links dos índices de abertura. A exportação apresenta as 27 seções em duas colunas. Os cinco estados expandidos e os 27 destinos foram conferidos no navegador, com navegação dos controles por teclado e conferência de espaço antes do rodapé.

## Aberturas de seção

Foram adicionadas 27 telas de abertura, uma por seção listada no índice dos cinco módulos. Título, ícone e descrição vêm do índice do módulo, com escala visual menor que a da abertura do módulo. O exportador confere a correspondência com todos os destinos do índice, a posição imediatamente antes do primeiro slide de conteúdo e o espaço disponível em tela e em impressão. As 27 aberturas foram inspecionadas no visualizador e no PDF. A série tem 217 slides.
