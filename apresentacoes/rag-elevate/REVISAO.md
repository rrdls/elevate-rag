# Conferência da aula de RAG

A aula acompanha os quatro arquivos de [material do curso](../../rag-course/). Os números no rodapé ligam as telas às seções de origem. A revisão de conteúdo confrontou definições, operações, condições e exemplos com o curso e com as fontes externas indicadas nas telas pertinentes. O roteiro está no painel de notas, acessível por N.

| Bloco | Telas | Tempo previsto no curso |
| --- | ---: | ---: |
| Abertura | 1–3 | — |
| Limitações e desafios dos LLMs | 4–15 | 20 min |
| Introdução ao RAG e arquitetura | 16–26 | 15 min |
| Preparação e indexação dos dados | 27–43 | 25 min |
| Estratégias de recuperação de informações | 44–60 | 20 min |

O visualizador foi compilado e exercitado no Chromium 153.0.8010.12 com navegação por teclado e link, atalhos para módulos e notas, oito laboratórios, carregamento local e checagem de geometria. Foram conferidas 60 telas web, 60 páginas rasterizadas e os títulos extraídos de cada página. O PDF tem 960 × 540 pt por página, com texto extraível, fontes estáticas embutidas e os estados iniciais dos laboratórios. A duração é a prevista no material e segue sem medição em aula. O comparador integrado usa rankings hipotéticos de entrada. O exemplo E5 mostra o procedimento, com resultado dependente da execução do modelo.

O retrato e a marca são cópias exatas dos PNGs enviados. Os diagramas foram construídos no código, com camadas editáveis. A preferência por Sol high para geração ou edição raster por IA está registrada na [skill de slides](../../.agents/skills/create-html-slides/SKILL.md). Foram conferidos 968 arquivos da referência ENIAC por SHA-256 antes e depois.

- [PDF exportado](entrega/rag-elevate.pdf) · SHA-256 `2030b983be45a41b30e97fc57be8278870ab4ec87d39b9a09614db9914cbc969`
- [Conteúdo dos slides](src/content/slides.json) · SHA-256 `3f75362d6dfab1e6ef2ebbd49050fcbc7ff7bbc20ca8a7c4fc3507625a9e0fb1`

| Tela | Âncora no curso | Evidência conferida |
| ---: | --- | --- |
| 01 | Abertura | Marca enviada, título da aula e crédito ao instrutor. |
| 02 | Abertura | Retrato enviado, formação, áreas, grupo de IA e LinkedIn conferidos com o print. |
| 03 | Abertura | Quatro módulos, total de 80 min e links para as divisórias. |
| 04 | Módulo 1 | A pergunta de abertura antecede a definição formal de RAG. |
| 05 | 1.1 | Payment Service como caso fictício de documentação interna. |
| 06 | 1.2.1 | Predição do próximo token e atualização de pesos no pré-treinamento autorregressivo. |
| 07 | 1.2.2–1.2.3 | Representação e consulta em modelos e bancos de dados. |
| 08 | 1.3 | Dados recentes, dados privados e respostas sem fundamento. |
| 09 | 1.4.1–1.4.2 | O contexto muda a entrada, sem alterar os pesos. |
| 10 | 1.4.3–1.4.4 | Respostas simuladas. Timeout 5 s, 3 tentativas, 2 s e exceção de estorno. |
| 11 | 1.5.1 | Barras na mesma escala. Capacidades explicitamente hipotéticas. |
| 12 | 1.5.2 | US$ 6.600, US$ 120 e redução de 98,2% nas condições exibidas. |
| 13 | 1.5.3 | Prefill, tempo até o primeiro token e decoding. |
| 14 | 1.5.4–1.5.6 | Mesma evidência em três posições. Limite da observação atribuído a Liu et al. |
| 15 | 1.6 | A seleção de trechos prepara a transição para a recuperação. |
| 16 | Módulo 2 | Pergunta do módulo e os 15 min previstos no material. |
| 17 | 2.1 | RAG combina busca e geração. Artigo original distinguido do esquema didático. |
| 18 | 2.2.1–2.2.3 | Entradas e saídas de cada uma das três etapas. |
| 19 | 2.2.4 | Lista de resultados e resposta gerada têm contratos próprios. |
| 20 | 2.3.1–2.3.3 | Seta tracejada liga índice à recuperação. Geração recebe o contexto montado. |
| 21 | 2.3.5–2.3.7 | A mudança de versão envolve atualizar o índice e selecionar a fonte correta. |
| 22 | 2.3.4–2.3.5 | Botões percorrem cinco passos. IDs D1–D3 mantêm a origem da resposta simulada. |
| 23 | 2.3.5 | Pseudocódigo com busca, montagem do contexto, geração e referências. |
| 24 | 2.4 | Fine-tuning, long context e RAG operam em partes diferentes. |
| 25 | 2.5 | Regra de cálculo, consulta estruturada e busca documental. |
| 26 | 2.6 | Fontes autorizadas, versões e procedência nos casos de uso. |
| 27 | Módulo 3 | Pergunta do módulo e os 25 min previstos no material. |
| 28 | 3.1 | Fluxo de indexação densa mantém referência para o texto. |
| 29 | 3.2.1–3.2.3 | Limpeza conserva valores e IDs. Parsing conserva estrutura. |
| 30 | 3.2.2 | Os três pares parâmetro–valor aparecem no painel estruturado. |
| 31 | 3.2.4 | Timeout de 30 s na versão antiga e de 5 s na vigente, no exemplo. |
| 32 | 3.3.1–3.3.3 | O recorte preserva a granularidade quando mantém o referente. |
| 33 | 3.3.4–3.3.5 | Recortes calculados com 10 palavras e avanço de 8. |
| 34 | 3.3.5 | Texto-fonte com 34 palavras rende 4 chunks e 43 palavras indexadas em 12/3. |
| 35 | 3.3.6–3.3.9 | Estratégias fixa, recursiva e semântica têm critérios distintos. |
| 36 | 3.4.1–3.4.3 | Identificadores de tokens e vetor de embedding cumprem papéis distintos. |
| 37 | 3.4.4–3.4.8 | Compatibilidade do espaço independe de coincidência de dimensão. |
| 38 | 3.4.6 e 3.4.9 | 1.536 componentes em float32 correspondem a 6 KiB por vetor e 6,144 GB por milhão. |
| 39 | 3.5.1–3.5.3 | Ordenação e relação entre as medidas condicionadas à normalização. |
| 40 | 3.5.4–3.5.5 | Configuração inicial reproduz 0,819, 0,601 e 0,819. Controles mudam o cálculo. |
| 41 | 3.5.6–3.6 | O índice localiza a passagem. O texto e os metadados voltam à aplicação. |
| 42 | 3.5.6 | Exemplo E5 usa prefixos esperados e produto escalar com vetores normalizados. |
| 43 | 3 · revisão | Respostas e dependências conceituais registradas nas notas. |
| 44 | Módulo 4 | Pergunta do módulo e os 20 min previstos no material. |
| 45 | 4.1.1 | Recuperação entrega uma lista de evidências. |
| 46 | 4.1.2 | IDs, textos, serviços e versões D1–D8 conferidos com a base didática. |
| 47 | 4.2.1–4.2.2 | Índice invertido liga termos a documentos e preserva códigos na análise usada. |
| 48 | 4.2.3 | TF, IDF e comprimento têm papéis distintos no BM25. |
| 49 | 4.2.4 | Fórmula, variáveis, condições e IDF positiva conferidas com o material. |
| 50 | 4.2.4–4.2.6 | PAY-042 e PAY-043 localizam D5 e D6 no cenário lexical implementado. |
| 51 | 4.3.1–4.3.4 | O exemplo denso mostra uma evidência plausível, sem score medido. |
| 52 | 4.2.6 e 4.3.5–4.3.6 | Códigos e paráfrases motivam técnicas diferentes, com limites explícitos. |
| 53 | 4.4.1–4.4.3 | A consulta bifurca para duas buscas e as listas chegam à fusão. |
| 54 | 4.4.4–4.4.5 | RRF calculado com c = 60 reproduz o ranking hipotético do material. |
| 55 | 4.4.6 | Cobertura, relevância e latência como dimensões de comparação. |
| 56 | 4.5.1–4.5.4 | A conta parte de K = 3 e 500 tokens por trecho. |
| 57 | 4.5.5–4.5.7 | Pré-filtro traz D1–D3. Pós-filtro sem reposição retorna D1 no cenário mostrado. |
| 58 | 4.6 | Cobertura inicial 3/3. Ranking padrão D1, D3, D2. Filtros e seleção testados. |
| 59 | 4 · revisão | Fixação de identificadores, RRF, Top-K e versão. Respostas nas notas. |
| 60 | 4 · síntese | Síntese das fases e transição para avaliação a partir do material fornecido. |
