# Parecer científico localizado — telas 24 e 25 (v1)

Estado: revisão parcial com falhas localizadas. Não é aprovação do conjunto nem substitui o registro canônico.

Baseline textual: `f3b87bc10abe2184568b6a02153c265c88788f20a608a96fe3e2f201b5b4519c` (`material-composto-v2.md`). Os snapshots das fontes, do JSX e dos pixels estão identificados no JSON. As correções posteriores do coordenador não estão absorvidas neste parecer.

## Resultado

Foram julgados os 148 pares solicitados: 76 PASS localizados, 14 FAIL e 58 NA condicionais. Não há UNKNOWN nos 148 pares, mas há incertezas históricas explicitamente mantidas no inventário e no teste de reconstrução. Não foi executado gate integral da apresentação.

Escopo: F0424–F0481 e H0140–H0151 em F12/F16; S0140/S0146 em S02; O0024/O0025 em O02/O04/O06. Os headings estruturais são rótulos de canais da auditoria, não conceitos científicos aprovados.

## Quatro reparos mínimos

- R01 (F0425, F0440, F0441, S0140, O0024): Explicar proporcionalmente na fala a sequência de unidades do texto, o marcador de fim e a representação da última camada usada na família Qwen publicada. Apresentar imediatamente quaisquer noções novas. Não exigir Transformer integral, treinamento, pesos ou vetor real.
- R02 (F0448, F0472, S0146, O0025): Descrever o preparo material dos termos na implementação consultada: limpeza, separação em termos e tratamento de formas/filtros conforme opções; associar termo→índice por hash→peso. Distinguir o que o código próprio faz do que a dependência oferece e da configuração histórica não recuperada.
- R03 (F0458, F0474, S0146, O0025): Apresentar BM25 como modelo lexical de pontuação antes de depender do termo na ressalva. A definição pode ficar na fala canônica antecipada que prepara o objeto; não basta deixar a primeira definição depois da negação sem remissão acessível.
- R04 (F0479, S0146, O0025): Definir frequência documental como número de documentos da coleção que contêm o termo, diferenciando-a de ocorrências dentro de um documento, e explicar o maior peso relativo de termos menos difundidos. Ligar essa definição à multiplicação/soma já descritas; não impor uma fórmula de outro servidor/versão.

Os exemplos atuais de cosseno, forma esparsa e parcela documental são reconstruíveis e honestamente sintéticos. Não é necessário convertê-los em saídas reais, derivar treinamento ou explicar todo o Transformer. A operação pública de geração Qwen e os elos lexicais devem ser explicados proporcionalmente.

## Fontes e limites

- **MATERIAL** — `/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/cientifica/material-composto-v2.md`; SHA-256 `f3b87bc10abe2184568b6a02153c265c88788f20a608a96fe3e2f201b5b4519c`. material-composto-v2; SHA do contrato preservado. Leitura: Linhas 1020–1132 integralmente; contexto anterior identificado nas testemunhas W_F0049/W_F0056/W_F0410/W_F0413/W_F0421/W_F0422/W_F0423 e H0152.
- **MANIFEST** — `/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/cientifica/manifest-v2.json`; SHA-256 `8d16f912a58c48d7cda6ffe1c067d8d9848eaef35078a4b651de5185b555fda0`. manifest-v2 da mesma representação. Leitura: Unidades selecionadas e alinhamento mecânico do scan.
- **REVIEW** — `/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/cientifica/review-v2.json`; SHA-256 `bb1c209cbeed93c47062432bb12c46ccd6d7e671107b6f5b46e9770b78388d3b`. review-v2; este parecer não é o registro canônico. Leitura: Contrato, atribuições de hash e 148 pares-alvo originais UNKNOWN.
- **EXTRACT** — `/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/cientifica/extracao-material-v2.json`; SHA-256 `cba48bc088521e0b3c8f28ca5887c98789dbbce988a3d2c605cf3405bf4110ae`. extracao-material-v2. Leitura: Entradas correspondentes às telas 24 e 25 e vínculo de versão.
- **QWEN** — `/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/qwen.txt`; SHA-256 `1b87f8b52b1eb33349530db35db476977f8a4474a85d4b9515fc574a148d91be`. Qwen3 Embedding: Advancing Text Embedding and Reranking Through Foundation Models; arXiv:2506.05176v1, 2025. Leitura: Linhas 9–15: arquitetura e geração de embedding; quadro público 0.6B como contexto, não configuração histórica.
- **QWEN_META** — `/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/qwen-metadata.txt`; SHA-256 `920d3107e948caed6e094cd5e7b138ac5bf6bcc6741a8aeac131b3b639440edb`. Registro arXiv preservado; nenhuma recertificação web atual. Leitura: Metadados de título/autoria/v1 e indicação de versões posteriores no registro local.
- **FAST** — `/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed.txt`; SHA-256 `2e1b06b64056b5af2156cae8f6d0f2dd5063642e7415d6f8ad9b4a2d2be350c0`. qdrant/fastembed, tag v0.8.0, fastembed/sparse/bm25.py. Leitura: Linhas 1–201; definição da classe, fórmula, defaults, preparo, hash, vetor documental e consulta.
- **FAST_META** — `/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed-metadata.txt`; SHA-256 `61bee485cd765eb8578ba9926aec446c45bb53b141b635ec0f759d3b30b8c7e2`. Metadados oficiais GitHub da tag v0.8.0; SHA do blob não é SHA-256 do snapshot. Leitura: Tag/caminho e blob SHA c31acd12c67f3275ebfa78ee0cb05552fd9d2f04.
- **TOKENIZER** — `/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed-tokenizer-v11.txt`; SHA-256 `13e349f329aa69afdf8bb927bb0c173876d328d49baaaef23d97f74a95b125f0`. Arquivo de tokenizer da tag v0.8.0 preservado no corpus local; nome de arquivo local v11 não é versão da biblioteca. Leitura: Linhas 5–11: substituição de caracteres, minúsculas, espaços e separação.
- **MANNING** — `/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/ir-passagens-identificadas.txt`; SHA-256 `c2ed032f1f686e0a954f8637b78e58cb6d4b34814bb83b2e92042e00139790aa`. Manning, Raghavan e Schütze, Introduction to Information Retrieval (2008), edição HTML autorizada 2009.04.07. Leitura: Linhas 106–119 cosseno/norma/produto; 342 frequência documental; 358–371 IDF e raridade.
- **QDRANT** — `/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/qdrant-index.txt`; SHA-256 `13e746dd73058583fa8f75bff0a498e77b394c2100e06b1f2011d9fd4cd4c67c`. Qdrant documentation snapshot; documentação mutável não é prova de estado histórico. Leitura: Linhas 6–20 vetores esparsos/dot product; 26–34 modificador IDF e configuração.
- **LANGCHAIN** — `/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/langchain-qdrant.txt`; SHA-256 `bc4aaff5e17ee9168854f9c2d0e70e9538052bfe6b6d07a83e03530e4b4c7cdc`. langchain-qdrant 1.1.0 conforme corpus local. Leitura: Passagem preservada da integração 1.1.0: modo HYBRID, embeddings e fusão RRF.
- **CODE_BASE** — `/home/rrdls/eqm-code-renato-ramos/src/semantic_baseline/pipeline.py`; SHA-256 `515ccccd36c7e57d5134da788c3ab36e4b91377c145d76f29c3201948c91c2cb`. src/semantic_baseline/pipeline.py, bytes do SHA registrado. Leitura: Linhas 1–225, especialmente 25–29 e 137–166: modelo e chamada de recuperação.
- **CODE_QS** — `/home/rrdls/eqm-code-renato-ramos/src/sinapi/qdrant_simple.py`; SHA-256 `afa356c478b29f55a2f7219288f5dee0ca97623c999cb55145185b98af5859cc`. src/sinapi/qdrant_simple.py; helper local não prova caminho executado da recuperação híbrida. Leitura: Linhas 1–420, especialmente 29–36, 126, 139–163, 182–191, 269–281 e 349–398.
- **JSX** — `/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/src/RetrievalRepresentations.tsx`; SHA-256 `fcadf2f25fd175bab67c32ab6e3dbfa8bc52be5c3dee10854bcb89b11909214d`. RetrievalRepresentations.tsx, versão congelada examinada. Leitura: Todas as 65 linhas; DenseExplanation 4–32 e LexicalExplanation 34–65.
- **ARTICLE** — `/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.tex`; SHA-256 `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d`. Artigo ENIAC em sbc-template.tex, bytes preservados. Leitura: Linha 133: identificadores do comparador e modelos.
- **PROFILE** — `/home/rrdls/eqm-code-renato-ramos/perfil-escrita.json`; SHA-256 `115e7ff7e58d6cd0eed4578bdc927176d3d340bfca70e80b40c7f1ead89e700d`. perfil-escrita.json; fundamentos de Computação, não especialização presumida. Leitura: Perfil completo.
- **CATALOG** — `/home/rrdls/eqm-code-renato-ramos/.agents/skills/write-scientific-text/references/criteria.json`; SHA-256 `516a705a154bd207268f16d67149109cdd23bd9a7a0ff23c1243662d70f6f856`. Skill científica local vigente na leitura. Leitura: Catálogo completo; este pacote aplica F12/F16/S02/O02/O04/O06.
- **SCREEN24** — `/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/render/slide-24.png`; SHA-256 `10f5d50fd54704a6550ae1ab923d63835312ee967c0b433a9ee1322f9d19df36`. slide-24.png do render congelado; não um PDF recertificado neste pacote. Leitura: Imagem completa da tela 24.
- **SCREEN25** — `/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/render/slide-25.png`; SHA-256 `4199ff3831e1666136a9e7220c0f65fd4538f17d18fd59e6333877f5848262e0`. slide-25.png do render congelado; não um PDF recertificado neste pacote. Leitura: Imagem completa da tela 25.

Metadados não foram usados como substitutos do conteúdo. A documentação atual/preservada não prova a configuração histórica. O construtor omitir um modificador IDF não prova que o servidor estava com o modificador desativado. O helper local de cosseno esparso não foi confundido com o caminho HYBRID efetivamente chamado.

## Inventário de dependências

### D01 — Serviço SINAPI e descrição indexada [PASS]

Unidades: F0426, F0441. A unidade serviço é preparada no contexto anterior F0049/F0056; F0410/F0421 dizem um serviço por documento e descrição oficial como texto. A distinção entre texto e serviço está acessível. O pacote usa essas definições como contexto; não recertifica aqui o conteúdo CAIXA.

Âncoras diretas: W_F0049, W_F0056, W_F0410, W_F0421, W_F0426 (conteúdo literal e fonte no JSON).

### D02 — Embedding: representação numérica do texto [PASS]

Unidades: F0425, F0440. F0425 define a representação e o diagrama distingue texto, codificador e vetor; a fala F0440 repete a função. A definição funcional é suficiente em F12, mas não resolve sozinha a geração do vetor em F16.

Âncoras diretas: W_F0425, W_F0426, W_F0427, W_F0428, W_F0440, P_EOS (conteúdo literal e fonte no JSON).

### D03 — Codificador e modelo qwen3-embedding:0.6b [FAIL]

Unidades: F0427, F0441. A função e a identidade do modelo estão nomeadas; código e artigo contêm esse identificador. Falta a ponte pública entre a sequência textual e a representação final no modelo publicado; a marca não deve substituir a operação. Não se exige treinamento, pesos ou Transformer completo.

Âncoras diretas: W_F0427, W_F0441, P_EOS, P_MODEL_CODE, P_ARTICLE_MODEL (conteúdo literal e fonte no JSON).

### D04 — Sequência, marcador de fim e estado da última camada [FAIL]

Unidades: F0425, F0440, F0441. Essas noções não são apresentadas na v2; são dependências para a correção mínima proposta, não palavras que já tenham sido explicadas. A fonte Qwen consultada descreve acrescentar EOS e derivar o embedding do estado da última camada nessa posição. Se introduzidas, definir proporcionalmente sequência, marcador e representação interna. Não presumir detalhes históricos de quantização, dimensão ou normalização.

Âncoras diretas: P_EOS, P_MODEL_ARCH, W_F0441 (conteúdo literal e fonte no JSON).

### D05 — Vetor, coordenadas, u, v e índice i [PASS]

Unidades: F0428, F0430, F0434, F0443. Vetores/coordenadas são fundamentos de Computação; atribuições numéricas e soma por coordenadas aparecem no objeto e na fala. JSX usa subscritos; o achatamento Σi uivi no Markdown não é a notação final renderizada.

Âncoras diretas: W_F0428, W_F0430, W_F0434, W_F0443, P_RENDER24 (conteúdo literal e fonte no JSON).

### D06 — Similaridade de cosseno e produto interno [PASS]

Unidades: F0430, F0431, F0442, F0443. Fórmula e definição verbal do produto interno estão juntas e acessíveis. Soma de produtos das coordenadas, dividida pelo produto das normas; a fórmula e a conta são reconstruíveis.

Âncoras diretas: W_F0430, W_F0431, W_F0442, W_F0443, P_COSINE (conteúdo literal e fonte no JSON).

### D07 — Norma/comprimento euclidiano e condição não nula [PASS]

Unidades: F0429, F0432, F0442. O objeto explicita não nulos e define a raiz da soma dos quadrados; a fala reitera. A condição impede denominador nulo; o exemplo tem normas unitárias. Não se afirma normalização histórica da saída Qwen.

Âncoras diretas: W_F0429, W_F0432, W_F0442, P_COSINE (conteúdo literal e fonte no JSON).

### D08 — Exemplo de cosseno sintético e seus limites [PASS]

Unidades: F0433, F0434, F0435, F0436, F0437, F0444, F0445. O estatuto estipulado aparece visivelmente e na fala. u=(1;0), v=(0,8;0,6), normas 1 e 1, produto interno 0,8 e cosseno 0,8. Não são embeddings medidos.

Âncoras diretas: W_F0433, W_F0434, W_F0435, W_F0437, W_F0444, W_F0445 (conteúdo literal e fonte no JSON).

### D09 — Similaridade versus compatibilidade técnica [PASS]

Unidades: F0438, F0446. O limite é expresso sem usar a pontuação como prova de compatibilidade. A conta ilustra aproximação; não certifica que a composição satisfaz os requisitos da entrada. Não se infere desempenho desse exemplo.

Âncoras diretas: W_F0438, W_F0446, W_F0421 (conteúdo literal e fonte no JSON).

### D10 — Busca lexical, termos e representação alternativa [PASS]

Unidades: F0447, H0146, F0448. Transição e título preparam a alternativa baseada em termos; exemplo identifica as unidades lexicais. A forma lexical é compreensível; seu preparo específico permanece questão operacional separada.

Âncoras diretas: W_F0447, W_H0146, W_F0450, W_F0451 (conteúdo literal e fonte no JSON).

### D11 — Preparo de termos [FAIL]

Unidades: F0448, F0472. A v2 diz apenas preparados/preparado em termos. FastEmbed consultado expõe limpeza, tokenização, minúsculas, filtros e stemming quando aplicável. O código próprio também dobra texto para ASCII antes de indexar/consultar. Explicar as operações materiais de forma proporcional e condicional às opções; não presumir a configuração histórica.

Âncoras diretas: W_F0448, W_F0472, P_PREP, P_TOKEN_PREP, P_ASCII_DOC, P_ASCII_QUERY (conteúdo literal e fonte no JSON).

### D12 — Hash: termo para índice [PASS]

Unidades: F0458, F0472, F0474. O papel termo→identificador é suficiente para o público de Computação; não se exige descrever bits de MurmurHash. Fonte inspecionada usa abs(mmh3.hash(token)). Os índices didáticos 0/1/2 são explicitamente diferentes dos reais; não há alegação de ausência de colisões.

Âncoras diretas: W_F0458, W_F0472, W_F0474, P_HASH (conteúdo literal e fonte no JSON).

### D13 — Vocabulário, frequências, índices e valores esparsos [PASS]

Unidades: F0449, F0450, F0451, F0452, F0453, F0454, F0455, F0456, F0457, F0473. Vocabulário estipulado e as três linhas contagem/índices/valores mostram a forma esparsa sem depender de configuração privada. Para tubo/pvc/100/75 e tubo pvc 100, contagens (1,1,1,0) viram índices [0,1,2] e valores [1,1,1]. Explica omissão dos zeros, não um embedding BM25 real.

Âncoras diretas: W_F0451, W_F0453, W_F0455, W_F0457, W_F0473, P_SPARSE (conteúdo literal e fonte no JSON).

### D14 — BM25 como modelo lexical de pontuação [FAIL]

Unidades: F0458, F0474. Primeiro aparece em uma negação; a busca no material anterior não encontrou uma definição precedente de BM25. Introduzir definição curta antes da ressalva F0458 e ligar a parcela documental ao modelo de pontuação. Não basta escrever uma fórmula e só depois nomear o modelo.

Âncoras diretas: W_F0458, W_F0474, P_BM25_CLASS, P_SCORE (conteúdo literal e fonte no JSON).

### D15 — Frequência do termo f e comprimento L [PASS]

Unidades: F0460, F0462, F0475. F0462/F0475 definem f como ocorrências do termo e L como número de termos do documento. A fórmula usa essas contagens após preparo; a suficiência do preparo é julgada separadamente como FAIL, sem invalidar a definição dos símbolos.

Âncoras diretas: W_F0460, W_F0462, W_F0475, P_WEIGHT (conteúdo literal e fonte no JSON).

### D16 — Parâmetros a, b e L₀ [PASS]

Unidades: F0460, F0462, F0463, F0475. a é saturação, b ajuste de comprimento e L₀ referência; a renomeia o k da dependência. Não confundir a com k de candidatos. Valores do exemplo são estipulados, não configuração experimental certificada; os padrões da biblioteca não são prova histórica.

Âncoras diretas: W_F0460, W_F0462, W_F0463, W_F0475, P_PARAMS, P_WEIGHT (conteúdo literal e fonte no JSON).

### D17 — Parcela documental e saturação [PASS]

Unidades: F0460, F0468, F0475, F0476. A equação e a interpretação permitem acompanhar o peso documental e a influência do comprimento. Com a=1,2 e L=L₀: f=1 dá 1; f=2 dá 4,4/3,2=1,375. b cancela nesse caso. Não é escore completo nem medição de servidor.

Âncoras diretas: W_F0460, W_F0463, W_F0468, W_F0475, W_F0476, P_WEIGHT (conteúdo literal e fonte no JSON).

### D18 — Consulta lexical: índices únicos com peso 1 [PASS]

Unidades: F0469, F0478. O texto distingue consulta e documento e explica a comparação por índices coincidentes. query_embed calcula índices de termos distintos com valores unitários. Não usar o helper local de cosseno esparso como prova do caminho de busca real.

Âncoras diretas: W_F0469, W_F0478, P_QUERY, P_CALL_CODE (conteúdo literal e fonte no JSON).

### D19 — Contribuições coincidentes, multiplicação e soma [PASS]

Unidades: F0479. F0479 explicita soma das contribuições e produto parcela documental×fator inverso. A composição algébrica está descrita; o significado do fator inverso permanece FAIL localizado na dependência seguinte.

Âncoras diretas: W_F0479, P_SCORE, P_QUERY (conteúdo literal e fonte no JSON).

### D20 — Frequência documental e fator inverso IDF [FAIL]

Unidades: F0479. A v2 fala presença do termo nos documentos, mas não define df como número de documentos que contêm o termo nem o sentido da inversão. Explicar diferença entre ocorrências no documento e presença nos documentos da coleção, com maior peso para termos menos difundidos. Não transferir a fórmula log(N/df) de Manning para a configuração histórica Qdrant sem evidência.

Âncoras diretas: W_F0479, P_DF, P_RARE, P_IDF_DOC, P_SCORE (conteúdo literal e fonte no JSON).

### D21 — Implementação inspecionada versus configuração histórica [PASS]

Unidades: F0470, F0480, F0481. A v2 delimita a dependência inspecionada e diz que a parcela não é a configuração completa do servidor. FastEmbed requer modificador IDF; o construtor próprio não o especifica. Isso não prova que estava desativado: estado histórico do servidor permanece UNKNOWN. A ressalva atual é correta por preservar essa incerteza.

Âncoras diretas: W_F0470, W_F0480, W_F0481, P_SCORE, P_INDEX_CODE, P_IDF_DOC (conteúdo literal e fonte no JSON).

### D22 — Versão do modelo, dimensão, normalização e opções históricas [UNKNOWN]

Unidades: F0441, F0472, F0480. Código/artigo identificam o modelo e a dependência local consultada tem versão determinada, mas não certificam todo o ambiente usado na avaliação. Este pacote não atesta quantização, normalização efetiva, flags FastEmbed nem modificador IDF históricos. Não atribuir a eles valores padrão como fatos experimentais. As fronteiras já explicitadas não são reprovadas por honestidade.

Âncoras diretas: P_MODEL_CODE, P_ARTICLE_MODEL, P_SPARSE_NAME, P_INDEX_CODE, W_F0480 (conteúdo literal e fonte no JSON).

### D23 — Rótulos estruturais da representação composta [NA]

Unidades: H0141, H0142, H0143, H0144, H0145, H0147, H0148, H0149, H0150, H0151. Texto HTML, Texto SVG, Labels e textos alternativos do DOM, Objeto renderizado e Fala canônica identificam canais do material de auditoria. Não definem embedding, BM25 ou transformação científica. Os NA F12/F16 desses headings têm justificativas locais próprias e não aprovam conceitos.

Âncoras diretas: W_H0141, W_H0142, W_H0143, W_H0144, W_H0145, W_H0147, W_H0148, W_H0149, W_H0150, W_H0151 (conteúdo literal e fonte no JSON).

## Teste das seis perguntas

1. O que é, qual problema local resolve e em que difere dos conceitos próximos?
2. O que entra, como a informação é representada e quais transformações produzem a saída?
3. Quais parâmetros, condições e regras de ordenação, decisão ou validação afetam essa transformação?
4. É possível acompanhar um exemplo, uma consulta, um cálculo ou um pseudocódigo quando a descrição verbal não basta?
5. O que a saída significa, o que não demonstra e quais falhas ou limitações permanecem?
6. O que pertence à teoria publicada, ao código observado e à configuração efetivamente comprovada, inclusive nas fronteiras delegadas?

### M01 — Texto → embedding no codificador [FAIL]

Q1 — PASS: É uma representação numérica do texto usada para comparar entrada e descrições; diagrama e fala distinguem texto, codificador e vetor. Âncoras: W_F0425, W_F0426, W_F0427, W_F0428, W_F0441.

Q2 — FAIL: Entradas e saída estão nomeadas, mas falta explicar como a sequência produz a representação final. A fonte pública Qwen fornece a ponte EOS/estado da última camada; a v2 não a apresenta. Âncoras: W_F0440, W_F0441, P_EOS.

Q3 — PASS: O identificador qwen3-embedding:0.6b está declarado e corresponde ao código/artigo. Este escopo não exige treino/atenção completos; não se atribuem dimensão, quantização ou normalização efetiva sem registro histórico. Âncoras: W_F0427, P_MODEL_CODE, P_ARTICLE_MODEL.

Q4 — FAIL: O exemplo numérico explica o cálculo posterior de cosseno, não a geração do vetor. Uma descrição verbal proporcional da sequência até a representação final é suficiente para reparar; não é necessário executar ou inventar um embedding real. Âncoras: W_F0437, W_F0444, W_F0445, P_EOS.

Q5 — PASS: A saída significa representação comparável, não certificado de compatibilidade; os números do exemplo são sintéticos. Âncoras: W_F0438, W_F0445, W_F0446.

Q6 — UNKNOWN: A fonte v1 explica a família publicada; código e artigo nomeiam o modelo. O pacote não dispõe de configuração histórica completa do servidor/artefato de inferência e não certifica seus internos efetivos. Âncoras: P_MODEL_ARCH, P_MODEL_CODE, P_ARTICLE_MODEL.

Necessidade de exemplo: A transformação precisa de uma ponte verbal pública mínima. O exemplo de cosseno é necessário e já suficiente para a conta, mas não pode ser usado como prova de saída Qwen. Não se pede exemplo real adicional.

### M02 — Comparação por cosseno [PASS]

Q1 — PASS: Medida do produto interno normalizado para comparar vetores, com limite explícito de não certificar compatibilidade. Âncoras: W_F0431, W_F0438, W_F0442.

Q2 — PASS: Entram dois vetores não nulos; somam-se produtos de coordenadas e divide-se pelo produto dos comprimentos euclidianos. Âncoras: W_F0430, W_F0432, W_F0442, W_F0443, P_COSINE.

Q3 — PASS: Condição não nula e norma são explícitas; u e v recebem valores, e i é a coordenada somada. Subscritos foram conferidos no JSX e na imagem. Âncoras: W_F0429, W_F0432, W_F0434, P_RENDER24.

Q4 — PASS: Cálculo refeito: produto interno 0,8; normas 1 e 1; resultado 0,8. O objeto mostra operandos, substituição e saída. Âncoras: W_F0434, W_F0435, W_F0436, W_F0444.

Q5 — PASS: Representa similaridade numérica, não adequação técnica; números estipulados, não saída medida. Âncoras: W_F0437, W_F0438, W_F0445, W_F0446.

Q6 — PASS: A equação é teoria publicada de Manning; a configuração de distância COSINE é observável no construtor, mas o exemplo não é medição da busca. O helper local não é confundido com o caminho de recuperação. Âncoras: P_COSINE, P_INDEX_CODE, P_LOCAL_COS, P_CALL_CODE.

Necessidade de exemplo: Necessário para desambiguar representação e conta. O exemplo atual já é trabalhado e honesto; não requer outro exemplo.

### M03 — Forma esparsa didática [PASS]

Q1 — PASS: Forma que guarda somente índices presentes e seus valores, distinguida de vetor com uma posição por palavra do vocabulário estipulado. Âncoras: W_F0449, W_F0451, W_F0454, W_F0456, W_F0473.

Q2 — PASS: Entrada tubo pvc 100; vocabulário tubo/pvc/100/75; contagens (1,1,1,0); saída [0,1,2] e [1,1,1]. Âncoras: W_F0450, W_F0451, W_F0453, W_F0455, W_F0457, W_F0473.

Q3 — PASS: Convenção de índices e vocabulário é local e explícita. Valores são contagens simples; não são hashes reais ou pesos BM25. Âncoras: W_F0458, W_F0474.

Q4 — PASS: Recontagem e omissão do zero foram verificadas. O exemplo fornece entrada, intermediário e saída. Âncoras: W_F0450, W_F0453, W_F0455, W_F0457, W_F0473.

Q5 — PASS: Ilustra a estrutura, não produz o vetor real da dependência nem evidência de desempenho. Âncoras: W_F0449, W_F0458, W_F0474.

Q6 — PASS: A forma encontra suporte na documentação de vetores esparsos e na classe SparseEmbedding consultada. O caráter didático impede confundir convenção sequencial com hash real. Âncoras: P_SPARSE, P_PREP, P_HASH, W_F0474.

Necessidade de exemplo: Necessário e presente, com estados intermediários. Não exigir que use hashes reais: isso reduziria clareza e contrariaria o estatuto didático explícito.

### M04 — Preparo lexical e parcela documental BM25 [FAIL]

Q1 — FAIL: Parcela documental e variáveis são explicadas, mas BM25 aparece primeiro em negação, sem ser apresentado como modelo lexical de pontuação. Âncoras: W_F0458, W_F0474, P_BM25_CLASS, P_SCORE.

Q2 — FAIL: Texto→termos preparados→hash→peso não explica as operações materiais de preparo, embora estejam disponíveis na fonte. Explicar limpeza/tokenização/tratamento de formas aplicáveis; não é necessário descrever os bits do hash. Âncoras: W_F0448, W_F0472, P_PREP, P_TOKEN_PREP, P_HASH.

Q3 — PASS: f,L,a,b,L₀ estão definidos; a renomeia k da dependência. A fórmula corresponde à parcela inspecionada, não à configuração histórica completa. Âncoras: W_F0460, W_F0462, W_F0475, P_PARAMS, P_WEIGHT.

Q4 — PASS: Com a=1,2 e L=L₀: f=1 dá 1 e f=2 dá 1,375; b cancela. Conta e interpretação de saturação estão presentes e foram refeitas. Âncoras: W_F0463, W_F0468, W_F0476, P_WEIGHT.

Q5 — PASS: O valor é uma parcela documental, não frequências didáticas nem escore histórico completo; a qualificação é explícita. Âncoras: W_F0458, W_F0470, W_F0474, W_F0477.

Q6 — UNKNOWN: A implementação FastEmbed 0.8.0 foi lida e o código próprio chama Qdrant/bm25. A configuração efetivamente usada no estudo, inclusive opções linguísticas, não é certificada por esses defaults. Âncoras: P_PREP, P_PARAMS, P_SPARSE_NAME, P_ASCII_DOC, P_ASCII_QUERY, W_F0480.

Necessidade de exemplo: O exemplo de peso já permite reconstruir saturação. A lacuna de preparo pode ser reparada por sequência verbal proporcional de operações e suas condições; não é necessário acrescentar uma execução histórica inexistente.

### M05 — Consulta e escore lexical com fator inverso documental [FAIL]

Q1 — FAIL: Consulta unitária e combinação são explicadas. Frequência inversa de documentos não é definida como dependência da contagem de documentos que contêm o termo e da raridade. Âncoras: W_F0469, W_F0478, W_F0479, P_DF, P_RARE.

Q2 — FAIL: Os índices coincidentes, soma e produto estão explícitos, mas o efeito do fator material de frequência documental inversa permanece opaco. Âncoras: W_F0479, P_SCORE, P_IDF_DOC.

Q3 — PASS: A consulta tem índices únicos com peso 1; a documentação requer IDF no servidor. A própria fala mantém a fronteira de configuração não comprovada. Âncoras: W_F0469, W_F0478, W_F0480, W_F0481, P_QUERY, P_SCORE, P_INDEX_CODE.

Q4 — FAIL: Não é necessário outro exemplo numérico se a definição verbal ligar contagem de documentos, raridade e peso à soma/produto já descritos. Na v2 essa ponte ainda falta; o exemplo de frequência no documento não a substitui. Âncoras: W_F0479, W_F0463, P_DF, P_RARE.

Q5 — PASS: A v2 não apresenta a parcela como escore histórico completo; adverte a diferença entre implementação examinada e estado real do servidor. Âncoras: W_F0470, W_F0480, W_F0481.

Q6 — UNKNOWN: FastEmbed documenta IDF no servidor; Qdrant descreve a opção; construtor próprio não configura o modificador explicitamente. Isso não estabelece ativo/inativo no ambiente histórico. A fórmula específica histórica também não foi recuperada. Âncoras: P_SCORE, P_IDF_DOC, P_INDEX_CODE, W_F0480.

Necessidade de exemplo: A definição operacional mínima de df e raridade, ligada à soma/produto, é suficiente neste público. Não se exige derivação integral, fórmula presumida de outra versão ou um exemplo de servidor não registrado.

## Julgamentos formais por unidade e critério

Cada linha abaixo corresponde a um único par executado. O JSON contém as citações literais de todas as âncoras e os hashes das unidades textuais; o nome de uma fonte não é tomado como prova por si só.

| Unidade | Critério | Estado | Diagnóstico e âncoras |
| --- | --- | --- | --- |
| H0140 | F12 | PASS | Título científico anuncia textos, embeddings e similaridade; os dois conceitos recebem definição no corpo imediatamente acessível, F0425/F0430/F0432, sem usar o heading como explicação de algoritmo. Âncoras: W_H0140; W_F0425; W_F0430. |
| H0140 | F16 | NA | Título nominal anuncia o tema; não descreve uma transformação. A suficiência dos mecanismos foi examinada na seção S0140, não aprovada pelo título. Âncoras: W_H0140. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| H0141 | F12 | NA | Heading do extrator que identifica a superfície HTML. A sigla é de formato conhecido do público de Computação, não conceito científico necessário a entender o método; não a contei como definição de representação. Âncoras: W_H0141. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| H0141 | F16 | NA | Somente separador da representação de auditoria; não contém método ou ferramenta sendo usada como explicação. Âncoras: W_H0141. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0424 | F12 | NA | Rótulo organizacional do painel: não introduz entidade técnica, sigla ou símbolo a interpretar; não o contei como definição de embedding. Âncoras: W_F0424. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| F0424 | F16 | NA | Somente nome da região de apresentação; nenhuma transformação é descrita nesta unidade. Âncoras: W_F0424. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0425 | F12 | PASS | Embedding é definido como representação numérica do texto; o papel funcional do codificador fica acessível no percurso Entrada textual→Codificador→Um vetor por texto. Isso define a função, não seus internos. Âncoras: W_F0425; W_F0426; W_F0427; W_F0428; P_EOS; P_MODEL_CODE. |
| F0425 | F16 | FAIL | A definição encerra a conversão no nome codificador. A fonte Qwen descreve a representação final do marcador de fim, mas essa operação pública não aparece na tela/fala. Acrescentar uma explicação proporcional de sequência textual→representação final, separando teoria da família publicada de configuração histórica. Âncoras: W_F0425; W_F0426; W_F0427; W_F0428; P_EOS; P_MODEL_CODE. |
| F0426 | F12 | PASS | Os dois rótulos identificam o dado de entrada. Serviço de referência foi preparado em F0049/F0056 e o documento de descrição em F0410/F0421; não exigem inferir que um material isolado seja o serviço. Âncoras: W_F0426; W_F0049; W_F0056; W_F0410; W_F0421. |
| F0426 | F16 | NA | São nomes da entrada do diagrama, não uma descrição de transformação. Âncoras: W_F0426. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0427 | F12 | PASS | O identificador é apresentado como codificador e reaparece na fala F0441. O literal qwen3-embedding:0.6b corresponde ao modelo configurado no código e declarado no artigo, sem confundir o vetor sintético com sua saída. Âncoras: W_F0427; W_F0426; W_F0427; W_F0428; P_EOS; P_MODEL_CODE. |
| F0427 | F16 | NA | É um rótulo de etapa com identificador do modelo, não uma explicação do procedimento. A insuficiência do mecanismo completo foi examinada em F0425/F0441 e O0024/O06. Âncoras: W_F0427. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0428 | F12 | PASS | Vetor é a representação numérica já introduzida; a correspondência um por texto está no próprio rótulo e no caminho da figura. O exemplo de duas coordenadas é declarado sintético, não dimensionalidade histórica. Âncoras: W_F0428; W_F0426; W_F0427; W_F0428; P_EOS; P_MODEL_CODE. |
| F0428 | F16 | NA | É o rótulo da saída, sem operação nova. Não usei a presença dessa saída como prova de explicação do codificador. Âncoras: W_F0428. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0429 | F12 | PASS | A condição não nulo está ligada aos vetores da fórmula e à norma definida em F0432. Exclui denominador zero sem criar condição sobre relevância técnica. Âncoras: W_F0429; W_F0432; W_F0443; P_COSINE. |
| F0429 | F16 | PASS | A restrição é reconstruível: o denominador é produto de normas e não pode ser zero. A fórmula e o exemplo satisfazem a condição; não é uma validação técnica de serviços. Âncoras: W_F0429; W_F0432; W_F0443; P_COSINE. |
| F0430 | F12 | PASS | u/v são os dois vetores comparados; o índice de coordenada i e as normas são recuperáveis na definição adjacente F0432 e na fala F0443. A extração achata os subscritos; confrontei o JSX e o objeto renderizado, onde i é subscrito. Âncoras: W_F0430; W_F0432; W_F0443; P_COSINE. |
| F0430 | F16 | PASS | A operação coincide com Manning: somar produtos das coordenadas correspondentes e dividir pelo produto dos comprimentos euclidianos. A condição não nulo está em F0429/F0432 e a instância numérica é mostrada. Âncoras: W_F0430; W_F0432; W_F0443; P_COSINE. |
| F0431 | F12 | PASS | Cosseno é identificado como produto interno normalizado; produto interno e norma são explicitados na própria fórmula, na linha seguinte e em F0443. Não é apenas um nome de biblioteca. Âncoras: W_F0431; W_F0432; W_F0443; P_COSINE. |
| F0431 | F16 | PASS | A frase tem remissão contextual direta à fórmula exibida: numerador soma produtos e denominador normaliza pelas normas; o exemplo confirma a operação. Âncoras: W_F0431; W_F0432; W_F0443; P_COSINE. |
| F0432 | F12 | PASS | Norma e seu símbolo são definidos pela raiz da soma dos quadrados; comprimento euclidiano é identificado no mesmo enunciado. Coordenadas são explicitadas na fala F0443. Âncoras: W_F0432; W_F0432; W_F0443; P_COSINE. |
| F0432 | F16 | PASS | O leitor pode calcular a norma dos dois vetores do exemplo; ambas valem um. A condição de vetores não nulos pertence ao uso do cosseno e não sugere que norma zero seja indefinida. Âncoras: W_F0432; W_F0432; W_F0443; P_COSINE. |
| F0433 | F12 | NA | Declaração ordinária do estatuto sintético, sem sigla, identificador ou notação dependente de definição própria. Âncoras: W_F0433. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| F0433 | F16 | NA | Rotula a proveniência do exemplo; não descreve um algoritmo. Âncoras: W_F0433. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0434 | F12 | PASS | u e v são atribuídos explicitamente a pares de coordenadas; ponto e vírgula separa coordenadas e vírgula separa casas decimais. São os operandos da conta, não embeddings medidos. Âncoras: W_F0434; W_F0432; W_F0443; P_COSINE. |
| F0434 | F16 | NA | São dados estipulados de entrada. A transformação está em F0435 e na fórmula; não há procedimento novo nesta atribuição. Âncoras: W_F0434. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0435 | F12 | PASS | Multiplicações, soma e divisão correspondem às coordenadas de F0434 e às normas unitárias explicitadas em F0444. Não há variável adicional oculta. Âncoras: W_F0435; W_F0432; W_F0443; P_COSINE. |
| F0435 | F16 | PASS | Recalculei produto interno 0,8 e normas 1/1: a expressão produz 0,8. O cálculo tem intermediários e coincide com a fórmula de cosseno. Âncoras: W_F0435; W_F0432; W_F0443; P_COSINE. |
| F0436 | F12 | PASS | O decimal é a saída da expressão imediatamente acima, não uma probabilidade, acurácia ou código SINAPI. Âncoras: W_F0436; W_F0432; W_F0443; P_COSINE. |
| F0436 | F16 | NA | A unidade contém somente o resultado escalar. A validade da transformação foi examinada em F0435 e O0024/O04, não dispensada. Âncoras: W_F0436. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0437 | F12 | PASS | Codificador retoma o módulo funcional da esquerda; números estipulados retomam u/v e0,8. Não introduz um segundo conceito de embedding na negação. Âncoras: W_F0437; W_F0426; W_F0427; W_F0428; P_EOS; P_MODEL_CODE. |
| F0437 | F16 | NA | É qualificação de proveniência, não procedimento de geração. A falta de explicação da geração foi reprovada nas unidades materiais correspondentes. Âncoras: W_F0437. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0438 | F12 | PASS | Similaridade retoma o cosseno; compatibilidade técnica retoma a adequação do serviço ao contexto antes explicado. A frase não identifica escore com validação de atributos. Âncoras: W_F0438; W_F0430; W_F0437; W_F0049. |
| F0438 | F16 | PASS | Interpreta a saída como aproximação para recuperação e delimita o que ela não demonstra. Não acrescenta uma checagem técnica inexistente; o déficit da geração do vetor permanece separado. Âncoras: W_F0438; W_F0430; W_F0437; W_F0049. |
| H0142 | F12 | NA | Heading do extrator para uma superfície vetorial vazia nestas telas. A sigla indica formato da auditoria, não um conceito do argumento; não há notação material a definir no heading. Âncoras: W_H0142. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| H0142 | F16 | NA | Separador estrutural sem transformação descrita; não corresponde a uma etapa científica. Âncoras: W_H0142. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| H0143 | F12 | NA | Heading da camada de acessibilidade extraída. DOM é identificação de suporte da auditoria para público de Computação, não conceito necessário ao cálculo ou à busca; não serviu de prova de definição científica. Âncoras: W_H0143. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| H0143 | F16 | NA | Separa textos alternativos na auditoria; não descreve o mecanismo da apresentação nem cria uma etapa. Âncoras: W_H0143. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0439 | F12 | PASS | Texto alternativo repete o título científico e aponta para os conceitos definidos na mesma tela; não foi usado como definição adicional. Âncoras: W_F0439; W_F0425; W_F0430. |
| F0439 | F16 | NA | É identificação acessível da tela, não descrição de método. Âncoras: W_F0439. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| H0144 | F12 | NA | Rótulo ordinário que aponta para a imagem seguinte, sem sigla ou notação científica dependente de definição. Âncoras: W_H0144. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| H0144 | F16 | NA | Nome de região da representação de auditoria, sem procedimento. Âncoras: W_H0144. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| H0145 | F12 | NA | Rótulo editorial que identifica as notas orais; não há termo técnico material a explicar nesse heading. Âncoras: W_H0145. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| H0145 | F16 | NA | Separador da fala, não uma transformação ou ferramenta científica. Âncoras: W_H0145. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0440 | F12 | PASS | A definição oral corresponde à representação numérica e ao papel de converter o texto por um codificador; a notação vetorial está visível. Definição funcional não foi confundida com explicação algorítmica. Âncoras: W_F0440; W_F0426; W_F0427; W_F0428; P_EOS; P_MODEL_CODE. |
| F0440 | F16 | FAIL | Reitera texto→codificador→números, mas não explica a operação pública que seleciona a representação do texto no Qwen. Não é necessário treinamento ou Transformer completo; falta a ponte mínima até o vetor final. Âncoras: W_F0440; W_F0426; W_F0427; W_F0428; P_EOS; P_MODEL_CODE. |
| F0441 | F12 | PASS | Comparador e seus documentos foram apresentados em 23; o literal do modelo está identificado na figura e no código. Entrada e descrições são os dois tipos de texto representados. Âncoras: W_F0441; W_F0426; W_F0427; W_F0428; P_EOS; P_MODEL_CODE. |
| F0441 | F16 | FAIL | É a afirmação material de uso do modelo, mas o mecanismo fica delegado ao identificador. Descrever proporcionalmente a sequência textual e a extração da representação final na família Qwen, sem atribuir quantização/normalização histórica não comprovada. Âncoras: W_F0441; W_F0426; W_F0427; W_F0428; P_EOS; P_MODEL_CODE. |
| F0442 | F12 | PASS | Produto interno, comprimentos euclidianos e vetores não nulos têm definição no objeto atual e complemento verbal em F0443. Nenhum significado novo é atribuído ao símbolo de norma. Âncoras: W_F0442; W_F0432; W_F0443; P_COSINE. |
| F0442 | F16 | PASS | Explica o quociente, seus operandos e condição de existência; coincide com a equação24 de Manning e permite refazer a conta sintética. Âncoras: W_F0442; W_F0432; W_F0443; P_COSINE. |
| F0443 | F12 | PASS | Define as duas operações dependentes: produto interno por coordenadas correspondentes e norma pela raiz da soma dos quadrados. Público de Computação pode executar a aritmética sem conhecimento de Engenharia Civil. Âncoras: W_F0443; W_F0432; W_F0443; P_COSINE. |
| F0443 | F16 | PASS | A especificação verbal tem operações suficientes para produzir numerador/denominador, sem remeter ao nome de ferramenta; os vetores e o exemplo estão na figura. Âncoras: W_F0443; W_F0432; W_F0443; P_COSINE. |
| F0444 | F12 | PASS | Atribuições u/v, normas unitárias e resultado são explícitos; o estatuto sintético impede ler as coordenadas como observação do modelo. Âncoras: W_F0444; W_F0432; W_F0443; P_COSINE. |
| F0444 | F16 | PASS | Reexecutei os três passos: norma de u=1; norma de v=√(0,64+0,36)=1; produto interno 0,8; divisão 0,8. Não exige outro exemplo para a operação de cosseno. Âncoras: W_F0444; W_F0432; W_F0443; P_COSINE. |
| F0445 | F12 | PASS | Embedding e codificador já têm definição funcional na abertura da própria tela; a negação não introduz termo novo. Trata dos vetores estipulados. Âncoras: W_F0445; W_F0426; W_F0427; W_F0428; P_EOS; P_MODEL_CODE. |
| F0445 | F16 | NA | Qualifica o estatuto dos dados; não descreve uma operação de inferência do codificador. Âncoras: W_F0445. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0446 | F12 | PASS | Esse valor é0,8, o cosseno estipulado; compatibilidade técnica é a adequação do serviço, distinta da medida vetorial. Não há antecedente técnico indeterminado. Âncoras: W_F0446; W_F0430; W_F0437; W_F0049. |
| F0446 | F16 | NA | É interpretação e limite do exemplo já calculado, sem método ou transformação adicional. Âncoras: W_F0446. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0447 | F12 | PASS | A expressão busca lexical anuncia explicitamente a tela seguinte, que mostra vocabulário, índices, valores e pesos. A remissão é específica e imediatamente acessível. Âncoras: W_F0447; W_F0448; W_F0473. |
| F0447 | F16 | NA | Transição anuncia outra representação; não pretende explicar seu mecanismo nesta frase. Âncoras: W_F0447. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| H0146 | F12 | PASS | Título científico anuncia a passagem de termos a pesos; os campos e a equação da tela explicitam essa notação. Isso não corrige o uso não preparado de BM25 e IDF nas unidades identificadas. Âncoras: W_H0146; W_F0448; W_F0462. |
| H0146 | F16 | NA | É o rótulo temático da tela, sem especificação material do procedimento. O mecanismo da seção S0146 recebeu julgamento próprio. Âncoras: W_H0146. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| H0147 | F12 | NA | Heading do extrator que identifica a superfície HTML. A sigla é de formato conhecido do público de Computação, não conceito científico necessário a entender o método; não a contei como definição de representação. Âncoras: W_H0147. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| H0147 | F16 | NA | Somente separador da representação de auditoria; não contém método ou ferramenta sendo usada como explicação. Âncoras: W_H0147. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0448 | F12 | PASS | Índices e pesos recebem significado concreto no painel: posições do vocabulário e valores associados; ocorrências são contagens e o peso documental é definido pela fórmula. A versão da dependência é explicitada. Âncoras: W_F0448; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0448 | F16 | FAIL | Termos preparados é uma fronteira operacional sem explicação suficiente: não mostra o preparo material antes de hash/contagem. A dependência consultada expõe limpeza, tokenização e tratamento de formas; acrescentar descrição mínima das operações relevantes, sem presumir configuração histórica. Âncoras: W_F0448; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0449 | F12 | PASS | Forma esparsa é explicada pelo exemplo contíguo: vetor com quatro posições→três índices presentes e seus valores, omitindo a posição zero. É definição operacional por exemplo, adequada a público de Computação. Âncoras: W_F0449; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0449 | F16 | NA | Rótulo da representação e de seu estatuto didático; não é descrição autônoma de algoritmo. Âncoras: W_F0449. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0450 | F12 | NA | String literal do exemplo de contagem. Interpretar pvc como material químico não é necessário para contar os três termos; não contém sigla científica sendo afirmada como conceito. Âncoras: W_F0450. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| F0450 | F16 | NA | É dado de entrada estipulado, não procedimento. Âncoras: W_F0450. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0451 | F12 | PASS | Vocabulário enumera a ordem das quatro posições que interpretarão o vetor de frequências; não é catálogo completo nem saída do tokenizador real. Âncoras: W_F0451; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0451 | F16 | NA | Declara o domínio de um exemplo sintético, não uma transformação. Âncoras: W_F0451. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0452 | F12 | PASS | Frequências são contagens por termo do vocabulário no texto literal; o exemplo de um/um/um/zero e a fala F0473 tornam o sentido recuperável, sem confundir com frequência documental. Âncoras: W_F0452; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0452 | F16 | NA | Somente rótulo da linha de contagens; a transformação completa do exemplo é examinada na fala e no objeto. Âncoras: W_F0452. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0453 | F12 | PASS | Quatro posições seguem a ordem tubo,pvc,100,75: as três primeiras ocorrem uma vez e a última não ocorre. O zero não representa peso negativo ou código de serviço. Âncoras: W_F0453; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0453 | F16 | NA | Vetor literal de entrada/contagens, sem nova descrição de procedimento. Âncoras: W_F0453. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0454 | F12 | PASS | Índices presentes identificam as posições não nulas do vetor de quatro coordenadas; indexação começa em zero no exemplo explicitado por F0473. Âncoras: W_F0454; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0454 | F16 | NA | Rótulo de campo da representação, não algoritmo por si só. Âncoras: W_F0454. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0455 | F12 | PASS | 0,1,2 referem as três posições não nulas; a posição 3 do termo 75 é omitida. A convenção didática é distinguida dos hashes reais. Âncoras: W_F0455; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0455 | F16 | NA | Lista literal de índices; o modo de construí-la está na fala F0473. Âncoras: W_F0455. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0456 | F12 | PASS | Valores são os três números associados, na mesma ordem, aos índices presentes. A ressalva distingue essas frequências simples dos pesos documentais reais. Âncoras: W_F0456; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0456 | F16 | NA | Nome de campo da estrutura de dados, sem transformação nova. Âncoras: W_F0456. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0457 | F12 | PASS | Os três valores unitários correspondem aos índices 0,1,2 do exemplo; a mesma quantidade de índices e valores permite reconstruir os pares. Âncoras: W_F0457; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0457 | F16 | NA | Lista de valores estipulados, não uma instrução de cálculo. Âncoras: W_F0457. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0458 | F12 | FAIL | BM25 aparece pela primeira vez como termo técnico dentro de uma negação. Antes dessa unidade não há definição de que se trata de um modelo lexical de pontuação; o exemplo esparso não define BM25. Introduzir essa definição curta antes da ressalva e ligar a parcela documental ao escore. Âncoras: W_F0458; P_BM25_CLASS; P_SCORE. |
| F0458 | F16 | NA | Esta frase distingue ilustração de representação real; não descreve em si uma transformação. O termo indefinido é falha F12, não autorização para marcar o mecanismo completo aprovado. Âncoras: W_F0458. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0459 | F12 | PASS | Peso documental nomeia a parcela da fórmula imediatamente abaixo; dependência inspecionada delimita a origem ao código FastEmbed 0.8.0, não à configuração histórica do servidor. Âncoras: W_F0459; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0459 | F16 | NA | Rótulo do painel e da origem da evidência, sem operação autônoma. Âncoras: W_F0459. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0460 | F12 | PASS | w é o peso documental do painel; f,L,a,b,L₀ recebem definição em F0462 no mesmo painel. L0 achatado na extração é subscrito no JSX/objeto; a evita confundir a saturação com k de candidatos. Âncoras: W_F0460; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0460 | F16 | PASS | A equação é a parcela de frequência implementada na dependência, com saturação e ajuste por comprimento, não o escore completo. O exemplo fixa a e L/L₀ e permite calculá-la. Âncoras: W_F0460; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0461 | F12 | PASS | É a identificação bibliográfica da dependência e versão, já usada no lead; não confundi essa marca com definição de BM25. Âncoras: W_F0461. |
| F0461 | F16 | NA | Somente citação, sem descrição de ferramenta ou procedimento que substitua a explicação. Âncoras: W_F0461. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0462 | F12 | PASS | Cada símbolo material é explicitado: ocorrências do termo,f; termos do documento,L; saturação,a; ajuste de comprimento,b; referência de comprimento,L₀. A fala esclarece que são termos preparados. Âncoras: W_F0462; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0462 | F16 | PASS | Lida com a fórmula, a frase identifica os controles da parcela documental. Não declara que os valores padrão da biblioteca foram usados historicamente; o exemplo é explicitamente fixado. Âncoras: W_F0462; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0463 | F12 | PASS | a e L/L₀ remetem às definições do painel; igualar L a L₀ remove o efeito do termo de comprimento, sem atribuir esse cenário a qualquer documento real. Âncoras: W_F0463; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0463 | F16 | NA | Atribuições de parâmetros de entrada de um exemplo, sem algoritmo novo; as consequências são examinadas em F0476 e O0025/O04. Âncoras: W_F0463. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0464 | F12 | PASS | É a primeira contagem f do exemplo fixado, não média do corpus nem ocorrência em um documento medido. Âncoras: W_F0464; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0464 | F16 | NA | Rótulo de caso de entrada numérico. Âncoras: W_F0464. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0465 | F12 | PASS | É o peso w correspondente a f=1 no exemplo; a fórmula dá esse valor quando L=L₀ e a=1,2. Âncoras: W_F0465; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0465 | F16 | NA | Resultado literal; a transformação já está na fórmula e foi recalculada no objeto. Âncoras: W_F0465. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0466 | F12 | PASS | É o segundo caso f=2, contrastado com f=1 sob os mesmos parâmetros estipulados. Âncoras: W_F0466; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0466 | F16 | NA | Rótulo de caso de entrada, sem operação nova. Âncoras: W_F0466. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0467 | F12 | PASS | O decimal é o peso w para duas ocorrências, com separador decimal português. Não significa percentual nem probabilidade. Âncoras: W_F0467; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0467 | F16 | NA | Resultado numérico literal; cálculo conferido em F0476/O0025/O04. Âncoras: W_F0467. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0468 | F12 | PASS | Repetição retoma a contagem f; L/L₀ é a razão de comprimentos definida no painel. O crescimento menor que linear está interpretado no contraste1→1e2→1,375. Âncoras: W_F0468; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0468 | F16 | PASS | A afirmação tem fórmula e exemplo trabalhado adequados: a parcela satura e o comprimento ajusta o denominador. Não substitui o IDF nem a pontuação histórica completa. Âncoras: W_F0468; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0469 | F12 | PASS | Consulta, índices únicos e peso 1 se ligam à estrutura esparsa e à fala F0478. Índices coincidentes são igualdade dos identificadores, não similaridade semântica do texto. Âncoras: W_F0469; W_F0473; P_QUERY; P_SPARSE. |
| F0469 | F16 | PASS | O passo local é reconstruível: produzir identificadores distintos, atribuir1 e comparar somente as coordenadas coincidentes. A soma ponderada e a ressalva do servidor são tratadas em F0479/F0480; sua lacuna não foi ocultada. Âncoras: W_F0469; W_F0473; P_QUERY; P_SPARSE. |
| F0470 | F12 | PASS | Parcela documental é a fórmula exibida; configuração histórica completa inclui estado do servidor/modificador, que não é deduzido do nome da dependência. Âncoras: W_F0470; P_INDEX_CODE; P_SPARSE_NAME; P_IDF_DOC. |
| F0470 | F16 | PASS | A fronteira é proporcional: o código local cria índice esparso sem declarar modificador IDF; isso não prova que o servidor histórico o tivesse ou não. A frase evita vender a parcela isolada como reprodução completa. Âncoras: W_F0470; P_INDEX_CODE; P_SPARSE_NAME; P_IDF_DOC. |
| H0148 | F12 | NA | Heading do extrator para uma superfície vetorial vazia nestas telas. A sigla indica formato da auditoria, não um conceito do argumento; não há notação material a definir no heading. Âncoras: W_H0148. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| H0148 | F16 | NA | Separador estrutural sem transformação descrita; não corresponde a uma etapa científica. Âncoras: W_H0148. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| H0149 | F12 | NA | Heading da camada de acessibilidade extraída. DOM é identificação de suporte da auditoria para público de Computação, não conceito necessário ao cálculo ou à busca; não serviu de prova de definição científica. Âncoras: W_H0149. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| H0149 | F16 | NA | Separa textos alternativos na auditoria; não descreve o mecanismo da apresentação nem cria uma etapa. Âncoras: W_H0149. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0471 | F12 | PASS | Texto alternativo identifica o tema lexical da tela e remete ao painel/exemplo, sem ser usado como definição de algoritmo. Âncoras: W_F0471; W_F0448; W_F0462. |
| F0471 | F16 | NA | Rótulo de identificação acessível da tela, não descrição de método. Âncoras: W_F0471. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| H0150 | F12 | NA | Rótulo ordinário que aponta para a imagem seguinte, sem sigla ou notação científica dependente de definição. Âncoras: W_H0150. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| H0150 | F16 | NA | Nome de região da representação de auditoria, sem procedimento. Âncoras: W_H0150. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| H0151 | F12 | NA | Rótulo editorial que identifica as notas orais; não há termo técnico material a explicar nesse heading. Âncoras: W_H0151. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| H0151 | F16 | NA | Separador da fala, não uma transformação ou ferramenta científica. Âncoras: W_H0151. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0472 | F12 | PASS | Hash é conceito de Computação usado aqui no papel explícito de calcular índices dos termos; pesos de ocorrência já têm definição no painel. A versão FastEmbed inspecionada é indicada, sem inventar hash sequencial real. Âncoras: W_F0472; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0472 | F16 | FAIL | A frase diz preparado em termos, mas não explica as transformações materiais públicas que determinam esses termos. Especificar proporcionalmente limpeza/tokenização/tratamento das formas aplicáveis na dependência e distinguir isso de configuração histórica; não exige explicar os bits internos do hash. Âncoras: W_F0472; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0473 | F12 | PASS | O exemplo define vocabulário, ordem, contagens, índices e valores sem notação privada. Permite recuperar a representação omitindo o zero; é convencional e explicitamente didático. Âncoras: W_F0473; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0473 | F16 | PASS | Recalculei as contagens e a seleção das posições não nulas: vetor (1,1,1,0)→índices [0,1,2]/valores [1,1,1]. Não é saída alegada de FastEmbed. Âncoras: W_F0473; W_F0473; P_PREP; P_HASH; P_QUERY. |
| F0474 | F12 | FAIL | A negação repete pesos documentais BM25 sem apresentação anterior do conceito. Uma fórmula de parcela não identificada como o modelo de pontuação e seu fator documental não define o termo por si só. Definição curta deve preceder a primeira ressalva F0458. Âncoras: W_F0474; P_BM25_CLASS; P_SCORE. |
| F0474 | F16 | NA | Qualificação do estatuto do exemplo; não é descrição do algoritmo. A insuficiência terminológica permanece F12/FAIL. Âncoras: W_F0474. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0475 | F12 | PASS | Reexplicita cada variável da parcela: f,L,a,b,L₀. Dependência significa FastEmbed 0.8.0 efetivamente inspecionada, não versão histórica instalada certificada. Âncoras: W_F0475; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0475 | F16 | PASS | A parcela pode ser refeita porque fórmula e controles estão visíveis. Trocar o parâmetro k da biblioteca por a é notação declarada para saturação, preservando o cálculo e evitando o k de candidatos. Âncoras: W_F0475; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0476 | F12 | PASS | a=1,2, L=L₀, uma/duas ocorrências e os dois pesos estão especificados; não dependem de b porque a razão de comprimentos vale1. Âncoras: W_F0476; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0476 | F16 | PASS | Recalculei1×2,2/(1+1,2)=1 e2×2,2/(2+1,2)=1,375. São condições suficientes e o contraste interpreta a saturação sem exigir novo exemplo. Âncoras: W_F0476; W_F0462; W_F0476; P_WEIGHT; P_PARAMS. |
| F0477 | F12 | NA | Estatuto sintético em linguagem ordinária; não introduz sigla, símbolo, identificador ou termo técnico sem definição. Âncoras: W_F0477. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| F0477 | F16 | NA | Declara a origem estipulada das contas, sem procedimento material novo. Âncoras: W_F0477. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0478 | F12 | PASS | Termos únicos, índices e peso unitário já têm representação explícita; a frase não confunde o vetor de consulta com o peso documental não unitário. Âncoras: W_F0478; W_F0473; P_QUERY; P_SPARSE. |
| F0478 | F16 | PASS | Corresponde a query_embed: remove repetição de identificadores e retorna valores unitários. O trecho descreve esse passo, não afirma comprovação histórica de IDF ou outros parâmetros. Âncoras: W_F0478; W_F0473; P_QUERY; P_SPARSE. |
| F0479 | F12 | FAIL | Frequência inversa de documentos é introduzida sem dizer que a frequência documental conta quantos documentos contêm o termo e que o fator favorece termos raros. Basear-se na presença não define a inversão. Explicar essa distinção de contagem de ocorrências antes/de maneira imediatamente ligada ao uso. Âncoras: W_F0479; P_DF; P_RARE; P_SCORE; P_IDF_DOC. |
| F0479 | F16 | FAIL | A soma e a multiplicação são descritas, mas um fator material fica opaco: sua relação com raridade/frequência documental não é explicada. Acrescentar a definição operacional mínima, sem impor fórmula de IDF de outra versão ou tratá-la como configuração histórica observada. Âncoras: W_F0479; P_DF; P_RARE; P_SCORE; P_IDF_DOC. |
| F0480 | F12 | PASS | Esse modificador retoma o fator documental do servidor; construtor local identifica a configuração que foi de fato inspecionada. A frase não afirma que a ausência na interface prove ausência na execução histórica. Âncoras: W_F0480; P_INDEX_CODE; P_SPARSE_NAME; P_IDF_DOC. |
| F0480 | F16 | PASS | Conferi o construtor: SparseVectorParams contém o índice, mas não modifier. A fonte da dependência exigeIDF; a frase preserva a incerteza histórica corretamente, em vez de inventar uma condição experimental. Âncoras: W_F0480; P_INDEX_CODE; P_SPARSE_NAME; P_IDF_DOC. |
| F0481 | F12 | PASS | Qdrant/bm25 é literal do parâmetro model_name no construtor. Aqui é tratado como identificador de dependência, não como definição científica de BM25 ou prova de sua execução integral. Âncoras: W_F0481; P_INDEX_CODE; P_SPARSE_NAME; P_IDF_DOC. |
| F0481 | F16 | PASS | Delimita o alcance da inspeção do nome/configuração atual. Não substitui o escore histórico desconhecido por um padrão atual, nem dispensa explicar as operações públicas materiais já reprovadas. Âncoras: W_F0481; P_INDEX_CODE; P_SPARSE_NAME; P_IDF_DOC. |
| S0140 | S02 | FAIL | A seção permite reconstruir a medida de cosseno e seu exemplo sintético, mas a produção do embedding para a busca permanece texto→nome do codificador→vetor. Falta a operação pública mínima de formação/extração da representação final. O exemplo de cosseno não resolve essa lacuna e não precisa virar saída real do modelo; explicar o contrato algorítmico proporcionalmente, sem treinamento completo ou pesos. Âncoras: W_F0425; W_F0427; W_F0441; P_EOS; W_F0444. |
| S0146 | S02 | FAIL | O exemplo esparso e a parcela documental são reconstruíveis e foram recalculados. Permanecem preparo dos termos apenas nomeado, BM25 sem apresentação antes da ressalva e fator inverso de documentos sem seu significado de contagem/raridade. Explicitar esses elos mínimos é suficiente; não é necessário reconstruir todos os internos do servidor ou inventar sua configuração histórica. Âncoras: W_F0448; W_F0458; W_F0472; W_F0479; P_PREP; P_DF; P_IDF_DOC. |
| O0024 | O02 | PASS | Confrontei a imagem e o JSX: u/v são os vetores atribuídos no exemplo; i denota coordenadas somadas; norma, produto interno e condição não nulo estão no objeto/fala. Os subscritos não são a sequência literal achatada uivi da extração. O papel funcional do codificador está nomeado; sua suficiência algorítmica é julgamento O06 separado. Âncoras: O0024: ![](../render/slide-24.png); W_F0432; W_F0443; P_RENDER24. |
| O0024 | O04 | PASS | Recalculei o exemplo: normas 1 e 1, produto interno 0,8, cosseno 0,8. A fórmula usa vetores não nulos e a interpretação não promove similaridade a compatibilidade técnica nem os operandos a embeddings medidos. Não há escala gráfica enganosa. Âncoras: O0024: ![](../render/slide-24.png); W_F0434; W_F0435; W_F0437; P_COSINE. |
| O0024 | O06 | FAIL | O lado matemático corresponde a Manning e está explicado. O lado de geração contém somente Entrada textual→Codificador qwen3→Um vetor por texto: não mostra nem descreve a seleção da representação final que a fonte pública Qwen especifica. Acrescentar esse elo mínimo, sem inventar configurações históricas, é necessário para o objeto completo não usar a marca como transformação. Âncoras: O0024: ![](../render/slide-24.png); P_RENDER24; W_F0441; P_EOS. |
| O0025 | O02 | FAIL | Vocabulário, contagens, índices/valores e f,L,a,b,L₀ são recuperáveis da imagem/fala. Entretanto, a legenda diz não pesos BM25 antes de apresentar o que BM25 é; a ressalva introduz conceito material, não apenas um nome dispensável. Definir o modelo lexical antes dessa legenda; explicar frequência documental inversa na fala que interpreta o mecanismo. Âncoras: O0025: ![](../render/slide-25.png); W_F0458; W_F0462; W_F0479; P_BM25_CLASS. |
| O0025 | O04 | PASS | Recalculei a representação didática (1,1,1,0)→índices 0/1/2 com três valores 1. Para a=1,2 e L=L₀, f=1 produz 1 e f=2 produz 1,375, independentemente de b nesse caso. A figura não atribui essas contas à execução real nem apresenta a parcela como escore histórico completo. Âncoras: O0025: ![](../render/slide-25.png); W_F0473; W_F0463; W_F0476; P_WEIGHT. |
| O0025 | O06 | FAIL | A equação documental e o vetor de consulta com peso 1 correspondem à dependência inspecionada, e os exemplos são honestamente sintéticos. Porém, o fluxo termos preparados→índices/pesos oculta o preparo público material; o escore oral ainda usa frequência documental inversa sem explicar o fator. Explicar esses passos e o que BM25 designa, mantendo a ressalva histórica; não acrescentar um IDF histórico presumido. Âncoras: O0025: ![](../render/slide-25.png); W_F0472; W_F0479; P_PREP; P_QUERY; P_IDF_DOC; P_RENDER25. |

## Integridade e encerramento

Foi executado novo scan mecânico no snapshot: 3434 unidades, nenhuma falha automática, IDs/textos/offsets selecionados iguais ao manifesto v2 e nenhum risco automático dentro deste recorte. Isso não substitui os julgamentos semânticos.

A integridade local verifica 148 pares únicos e completos, referências resolvidas, trechos presentes nos bytes congelados, hashes de snapshots e condições NA do catálogo. Nenhum arquivo do app, roteiro, dissertação, código, dados, manifesto ou review canônico foi alterado; não houve operação de Git.

Reabrir os pares afetados depois das correções. Este parecer não aprova versões futuras, telas não examinadas, referências/F21, PDF ou apresentação integral.
