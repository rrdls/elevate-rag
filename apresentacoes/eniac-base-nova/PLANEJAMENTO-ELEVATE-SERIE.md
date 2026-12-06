# Elevate · produção dos módulos 2–7

Fonte autorizada: [percurso de gravação do RAG Lab](http://localhost:5173/gravacao), na ordem publicada. Usar os resumos de **Apresentar seção**, as demonstrações associadas e os exemplos complementares identificados no próprio percurso. Manter dados e condições desses exemplos. Adaptar a apresentação para projeção em português, para o mesmo público desenvolvedor do Módulo 1. A duração de aula depende do ensaio.

Identidade: copiar a moldura ENIAC já adotada no Elevate, com Inter, JetBrains Mono, contraste navy/teal e ícones Lucide. Redesenhar os grafos como figuras vetoriais, com rótulos legíveis e significado explícito nas arestas. As evidências e os controles disponíveis no laboratório da fonte terão atalhos de demonstração.

Ordem de entrega: **2 Arquitetura RAG**, **3 Ingestão**, **4 Embeddings**, **5 Retrieval**, **6 Avaliação**, **7 Arquiteturas avançadas**. A cada módulo, revisar o visualizador e as páginas PDF, registrar a cobertura e confirmar o commit em `origin/main`. No fim, revisar a consistência da série inteira.

## Módulo 2 · Arquitetura RAG

| Aula | Sequência planejada |
| --- | --- |
| 2.1 | Ponte dos LLMs para os dados privados; exemplo RH-042; diferenças entre parâmetros e contexto; linha temporal, exemplo do Enterprise e outras fontes; comparação FIN-028 com e sem evidência. |
| 2.2 | Demonstração no ACME; escala da base; seleção dos documentos de VPN; regra do monitor; fluxo RAG; comparação e composição de prompting, fine-tuning e RAG; devolução de equipamentos. |
| 2.3 | Acompanhar as duas demonstrações; preparação e chunks da política RH-HOME-OFFICE-2026; candidatos e seleção; montagem do prompt; resposta e fonte; abstenção; cancelamento de reserva; template e rastreabilidade. |
| 2.4 | Demonstração de prévia/publicação; fronteiras offline e online; pipeline de ingestão; pipeline de consulta; diagnóstico por fase; arquitetura consolidada e ponte para o Módulo 3. |

As telas densas podem ser repartidas em sequência. Os exemplos complementares rotulados pela fonte devem manter esse papel.

## Módulo 3 · Ingestão, Parsing e Chunking

| Aula | Sequência planejada |
| --- | --- |
| 3.1 | Prévia do Markdown, catálogo de fontes, unidade de reembolso com proveniência, responsabilidades do pipeline e identidade de origem. |
| 3.2 | Prévia do PDF, países e moedas, ordem de duas colunas, OCR e erro no valor, hifenização e estrutura HTML/Markdown. |
| 3.3 | Comparação da prévia, cabeçalhos repetidos, identificador, efeito da negação e duplicação de arquivos e blocos. |
| 3.4 | Demonstrações de metadados, offsets e comparação de evidência, caminho do trecho, atributos, enriquecimento, autorização e cadeia de origem. |
| 3.5 | Demonstrações de tamanho e overlap, objetivos do chunking, unidade e granularidade, visual de janelas e regra de aprovação com exceção. |
| 3.6 | Prévia de fronteiras fixas e estruturais, comparação de estratégias e exemplos de tabela, código, FAQ e fonte curta. |
| 3.7 | Ensaios de identidade, atualização e repetição, dois índices, mudança de configuração, vigência, exclusão e upsert. |
| 3.8 | Inspeção antes da publicação, diagnóstico de fonte, comparação controlada de duas preparações e ponte para busca e avaliação. |

Refazer os fluxos com setas Lucide ou SVG e as relações tabulares com títulos explícitos. Na atividade de overlap, manter no PDF as três janelas do exemplo e oferecer na web um controle para comparar repetição e continuidade.

## Módulo 4 · Embeddings, representação e mecanismos de busca

| Aula | Sequência planejada |
| --- | --- |
| 4.1 | Consulta e candidatos, texto e vetores sparse/dense, modelo de embedding, mapa semântico e compatibilidade. |
| 4.2 | Laboratório dense, métricas, três ângulos, magnitude interativa, produção e consulta dos vetores, Top-K, ANN/HNSW e registro Qdrant. |
| 4.3 | Código de erro, índice invertido, efeitos do analisador e contagens do exemplo BM25. |
| 4.4 | Busca híbrida no projeto, fusão no grafo, listas e posições RRF, identidade e redundância. |
| 4.5 | Corpus fictício, três tipos de pergunta, ranking da consulta mista e critérios de escolha. |

Os vetores numéricos e o mapa 2D serão rotulados como ilustrações. A geometria e a fusão terão controles no visualizador e estados fixos no PDF.

## Módulo 5 · Retrieval e Estratégias de Recuperação

| Aula | Sequência planejada |
| --- | --- |
| 5.1 | Entrada e consulta executada, VPN/certificado, sinais da query e fronteira entre pool e contexto. |
| 5.2 | Aplicabilidade no laboratório, universo elegível, contraponto pre/post-filter, Brasil/BR e autorização antes do modelo. |
| 5.3 | Limites e escalas, demonstrações BM25, limiar interativo e perda de um relevante no dataset. |
| 5.4 | Reranking real no projeto, métodos, ranking antes/depois com os mesmos IDs e curvas de custo hipotéticas. |
| 5.5 | Orçamento no laboratório, seleção, exceções, evidência complementar e soma de tokens. |
| 5.6 | Trace, tipos de pergunta, abstenção e caso de cadeira ergonômica do corpus ao contexto. |
| 5.7 | Configuração efetiva, tempos, escala, logs e ponte para avaliação. |

Os diagramas distinguem filtros, caminhos de busca, reordenação e montagem. Os números ilustrativos mantêm as unidades e os limites da fonte.

## Módulo 6 · Avaliação de Sistemas RAG

| Aula | Sequência planejada |
| --- | --- |
| 6.1 | O critério detecta o valor trocado; separar recuperação, contexto e geração. |
| 6.2 | Referência de relevância, precision/recall, cortes interativos, MRR, relevância graduada e duas configurações. A apresentação da seção 6.2.1 incorpora o cálculo de 6.2.2, que ganha tela própria. |
| 6.3 | Atendimento, correção, suporte por afirmação, completude e citação. |
| 6.4 | Casos respondível e sem resposta, categorias, composição e revisão das referências. |
| 6.5 | Rubrica, regras determinísticas, juiz e sua validação, combinação e mapa das avaliações. |
| 6.6 | Falhas por estágio, trace de Portugal, árvore de diagnóstico, offboarding, parsing, filtros, fronteiras e evidência insuficiente. |
| 6.7 | Baseline, experimento e regressão por categoria, exemplos com embedding, ranking, geração e dois sistemas. |
| 6.8 | Sinais de produção, caso da cadeira e ciclo de revisão do dataset. |

Manter numeradores e denominadores visíveis junto das métricas. Dar telas separadas para o trace, a árvore de decisão e o resultado real de uma execução sempre que um único slide comprimir rótulos ou apagar a distinção entre objetos de avaliação.

## Módulo 7 · Arquiteturas Avançadas de RAG

| Aula | Sequência planejada |
| --- | --- |
| 7.1 | Baseline e sinais de falha, decisões por módulo e mudança mensurável. |
| 7.2 | Demonstrações de rewrite, multi-query e HyDE, com preservação de Portugal, tempo de empresa e equipamento usado. |
| 7.3 | Decomposição independente, cadeia INC-8492, iteração limitada, descobertas INC-8429 e referência SEC-42. |
| 7.4 | Demonstrações de compressão, bloco pai e vizinhos, exceção de temporários e chunks 83–85. |
| 7.5 | Roteamento, operações apropriadas, federação, INC-9218 e casos de SQL/API/lookup. |
| 7.6 | Seleção por níveis, risco de exclusão e caminho de viagens internacionais à passagem. |
| 7.7 | Entidades e relações rotuladas, aplicação, custo, proveniência e exemplos em quatro domínios. |
| 7.8 | Agente, ferramentas e observações, exemplo INC-9218 e limites de autorização, orçamento e trace. |
| 7.9 | Esforço adaptativo, Self-RAG publicado, correção local e preservação de “equipamento usado”. |
| 7.10 | Escopo multimodal, Figura 7 citada, vínculo ao original e tabela Brasil/Portugal. |
| 7.11 | Evolução do projeto, comparação, composição de incidente e runbook e encerramento do ciclo de avaliação. |

Redesenhar os ramos e as dependências, incluindo a passagem de Payments API para a consulta do runbook. Usar o mesmo caso fictício de incidente no roteamento, no agente e na composição. O visualizador permitirá seguir as decisões desse caso sem chamadas externas. O PDF preservará os estados necessários para narrar a execução.
