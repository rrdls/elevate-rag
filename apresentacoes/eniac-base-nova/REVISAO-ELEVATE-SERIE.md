# Elevate · revisão visual da série

## Módulo 1 · Fundamentos de LLMs

O PDF do módulo tem 28 páginas, contando as três aberturas da série. O módulo começa na página 4. O material de estudo fornecido pelo instrutor orientou a sequência em três seções. O laboratório de tokens foi preservado e o orçamento de contexto está em formato estático. Derivações completas, código Python e quiz continuam no material de estudo. As notas do apresentador dão apoio aos aprofundamentos. [Transformer](https://arxiv.org/abs/1706.03762) · [Lost in the Middle](https://aclanthology.org/2024.tacl-1.9/)

| Tela | Conteúdo | Conferência visual e didática |
| --- | --- | --- |
| 01 | Capa | Título e identificação da turma preservados |
| 02 | Perfil | Imagem, dados e link preservados |
| 03 | Percurso | Links e expansão das seções |
| 04 | Fundamentos de LLMs | Abertura e os três destinos do módulo |
| 05 | Divisor 1.1 | Transição para a geração de linguagem |
| 06 | O que é um LLM | Exemplo de continuação, PLN, ambiguidade e padrões |
| 07 | Dados, parâmetros e computação | Pesos e hiperparâmetros comparados com exemplo resolvido |
| 08 | Treinamento e inferência | Duas faixas do diagrama e diferença entre pesos ajustados e fixos |
| 09 | Aprendizado da continuação | Prefixos, alvos, perda e etapas de treinamento |
| 10 | Tokens | Cartões com espaços preservados e correspondência entre palavras e tokens |
| 11 | Do token ao vetor | Token, ID, vetor e função distinta da busca |
| 12 | Transformer e atenção | Máscara causal, legenda e papéis de Q, K e V |
| 13 | Previsão do próximo token | Barras somam 100% e distinguem probabilidade e correção |
| 14 | Logits e softmax | Fórmula fracionária e probabilidades dos quatro logits |
| 15 | Escolha do token | Greedy, sampling e efeito de T sobre uma distribuição fixa |
| 16 | Top-K e Top-P | Conjuntos mantidos, massa original e probabilidades renormalizadas |
| 17 | Geração autorregressiva | Seta de retorno e critérios de parada |
| 18 | Laboratório de tokens | Sequência predefinida de sete passos, estado final e reinício |
| 19 | Prefill, decode e KV Cache | Ordem das fases e uso de memória |
| 20 | Divisor 1.2 | Transição para o limite da chamada |
| 21 | O que entra na janela | Oito fontes de contexto e definição dos termos |
| 22 | Orçamento de tokens | Segmentos proporcionais e contas de entrada e evidências |
| 23 | Histórico disponível | Três estados da seleção, exemplo de prazo e estratégias |
| 24 | Custo, latência e qualidade | Diagrama original e números hipotéticos com unidades |
| 25 | Suficiência e ruído | Três versões do contexto e Lost in the Middle |
| 26 | Divisor 1.3 | Transição para as limitações |
| 27 | Sete limitações | Três categorias, data cutoff explícito e exemplo datado |
| 28 | Motivação para RAG | Sete contribuições possíveis e política fictícia comum ao módulo 2 |

## Módulo 2 · Arquitetura RAG

16 slides em 16:9 nas páginas 29 a 44 da série. A política fictícia RH-OFFBOARDING-04 mantém o prazo de cinco dias úteis após o encerramento do vínculo. As notas do apresentador acompanham a progressão do módulo. [Conceito de RAG](http://localhost:5173/capitulo-2#2-7-o-conceito-de-retrieval-augmented-generation) · [Os dois grandes fluxos de um sistema RAG](http://localhost:5173/capitulo-2#2-9-os-dois-grandes-fluxos-de-um-sistema-rag)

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
| 13 | 2.2.4 | Blocos e destino do laboratório preservados, com os três estados do documento |
| 14 | 2.2.5 | Índice ligado à busca, etapas da consulta explícitas e seleção ilustrada pelo exemplo fictício |
| 15 | 2.2.6 | Quatro cartões com o ponto de perda ou alteração da evidência e a etapa a investigar |
| 16 | 2.2.7 | Arquitetura em duas faixas, citações, permissões e relação com os próximos módulos |

## Módulo 3 · Ingestão, Parsing e Chunking

22 slides em 16:9, com 17 de conteúdo e cinco dedicados à abertura do módulo ou das seções. O diagrama da 3.1 abre o percurso e será retomado à medida que as etapas forem ensinadas. A versão compacta reaproveita as comparações de países e limites, OCR, limpeza da política, regra e exceção em chunking e o controle de overlap. O encerramento leva da prévia à publicação, manutenção e validação com as mesmas perguntas. [Arquitetura básica de ingestão](http://localhost:5173/capitulo-2#2-10-arquitetura-basica-de-ingestao) · [Percurso de gravação](http://localhost:5173/gravacao/capitulo-3)

| Tela | Seção | Slide |
| --- | --- | --- |
| 01 | Abertura | Ingestão, Parsing e Chunking |
| 02 | 3.1 | Pipeline de ingestão |
| 03 | 3.2 | Acesso, parsing e limpeza |
| 04 | 3.2.1 | Fontes e identidade do documento |
| 05 | 3.2.2 | Ordem de leitura e tabelas |
| 06 | 3.2.3 | PDF textual e PDF digitalizado |
| 07 | 3.2.4 | Limpeza e normalização |
| 08 | 3.3 | Estrutura e metadados |
| 09 | 3.3.1 | A hierarquia dá contexto ao trecho |
| 10 | 3.3.2 | Metadados para localizar e filtrar |
| 11 | 3.3.3 | Do resultado à fonte |
| 12 | 3.4 | Chunking · abertura da seção |
| 13 | 3.4 | Por que criar chunks? · definição, sete motivos técnicos, trade-off e objetivo |
| 14 | 3.4.1 | Tamanho e fronteiras do chunk |
| 15 | 3.4.2 | Estratégias de corte · comparador no visualizador e quatro cortes no PDF |
| 16 | 3.4.3 | Overlap entre chunks · texto de cada chunk com palavras repetidas em âmbar |
| 17 | 3.4.4 | Unidades por tipo de conteúdo |
| 18 | 3.5 | Indexação e manutenção |
| 19 | 3.5.1 | Da prévia à publicação |
| 20 | 3.5.2 | Índice lexical e índice vetorial |
| 21 | 3.5.3 | Atualização, exclusão e repetição |
| 22 | 3.5.4 | Valide com as mesmas perguntas |

Após a abertura da seção, “Por que criar chunks?” reúne os sete motivos técnicos em uma tela. As notas distinguem o limite de entrada do embedding do orçamento da geração e atribuem o volume do prompt à seleção de passagens. [Material da gravação](http://localhost:5173/gravacao/capitulo-3#3-5-chunking-tamanho-fronteiras-e-overlap/3-5-1-por-que-dividir-documentos) · [Limites e representação dos trechos](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents) · [Lost in the Middle](https://aclanthology.org/2024.tacl-1.9/) · [Cobrança por tokens de entrada](https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens) · [RAGTruth](https://aclanthology.org/2024.acl-long.585/)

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
