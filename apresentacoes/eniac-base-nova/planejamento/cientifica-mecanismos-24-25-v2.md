# Rechecagem científica localizada — telas 24 e 25 (v2)

As quatro correções foram reexaminadas e não apresentam nova falha no escopo proporcional solicitado. Isso não é aprovação integral da apresentação nem do PDF.

Versão do roteiro: `774b329fdd05a17a99240ba2116bb050c6a1e2904c1e88fc97cfb531b74b38ab`. Deck: `66d5d3b1c462dc58c60665db1b45194e80adf4c16733fcf4b591c3b6d66614a3`. Captura composta v4: `cfe90a2c9370225b0e6d3e0c7afec44e7dfcc33636eb0d3619e17a59e805890b`. O parecer v1 foi preservado.

## Resultado e limite

74 pares específicos: 70 PASS e 4 NA condicionais. Foram examinadas as 33 frases das duas falas em F12/F16, as duas seções em S02 e os dois objetos em O02/O04/O06. Não foram migrados os 148 pares do v1 nem aprovados outros critérios por consequência.

### R01 — PASS

A fala explica o embedding, define EOS como marcador de fim, identifica a representação da última camada nessa posição e o contexto precedente. A ponte deixa de ser texto→marca→vetor, sem afirmar pesos, quantização ou vetor medido. Sequência ordenada e vetor são fundamentos do público. EOS recebe definição; última camada identifica a representação interna final lida. Não é necessário reconstruir treinamento ou cada operação de atenção.

Unidades v4: F0440, F0441, F0442, F0443, F0444. Âncoras: W_F0001, W_F0002, W_F0003, W_F0004, W_F0005, P_EOS, P_MODEL.

### R02 — PASS

A consulta usa decomposição/remoção de combinantes, com exemplo conferido; o documento preserva a condição normalize_content. Limpeza/tokenização e opções de lista/morfologia preparam termo→hash→peso, sem promover defaults a estado histórico. Redução morfológica recebe definição funcional. Regras linguísticas internas, bits do hash e todos os defaults não são necessários à finalidade. O código também tem filtros auxiliares de comprimento/pontuação; a fala não alega inventariar a configuração integral.

Unidades v4: F0476, F0477, F0478, F0479, F0480, F0481, F0482. Âncoras: W_F0013, W_F0014, W_F0015, W_F0016, W_F0017, W_F0018, W_F0019, P_ASCII, P_ASCII_DOC, P_ASCII_QUERY, P_CLEAN, P_TOKENIZER, P_PREP, P_WEIGHT.

### R03 — PASS

A primeira frase da fala define BM25 antes de percorrer o exemplo e a ressalva negativa. O texto projetado não mudou; a correção vale para figura acompanhada dessa abertura oral acessível, não para a legenda como fragmento autossuficiente. Definição da função e seus fatores introduz o nome; os componentes são operacionalizados no restante da fala.

Unidades v4: F0475, F0484. Âncoras: W_F0012, W_F0021, P_BM25.

### R04 — PASS

df é distinguido de repetição no documento; IDF recebe definição, direção e exemplo. A fórmula de Manning é explicitamente didática antes da combinação do escore documentado. Não se infere fórmula Qdrant ou atividade histórica do modificador. Os termos do exemplo estão presentes na coleção: N=100 e df=10/100 satisfazem o domínio do log; 1 e 0 foram recalculados. Não há alegação de tratar df=0 nem de fórmula histórica de suavização.

Unidades v4: F0489, F0490, F0491, F0492, F0493, F0494, F0495, F0496. Âncoras: W_F0026, W_F0027, W_F0028, W_F0029, W_F0030, W_F0031, W_F0032, W_F0033, P_DF, P_IDF, P_BM25, P_INDEX.

## Dependências introduzidas ou afetadas

- D01 — embedding/codificador [PASS]: Definição funcional seguida da posição pública de leitura; não somente nome comercial. Âncoras: W_F0001, W_F0002, W_F0003, P_EOS.
- D02 — sequência/EOS/última camada [PASS]: Sequência é entrada textual ordenada; EOS é definido como marcador de fim. Vetor interno na última camada é a representação final nessa posição, calculada em contexto. Profundidade suficiente sem treino ou atenção completos. Âncoras: W_F0002, W_F0003, P_EOS.
- D03 — Unicode/diacríticos/combinantes [PASS]: A operação observada é decomposição e remoção de sinais; exemplo SIFÃO→SIFAO e condição documental tornam a finalidade concreta. Âncoras: W_F0013, W_F0014, P_ASCII, P_ASCII_DOC, P_ASCII_QUERY.
- D04 — limpeza/tokenizador/termos [PASS]: Substituição de caracteres, minúsculas e separação explicam a passagem texto→termos. Âncoras: W_F0015, P_CLEAN, P_TOKENIZER, P_PREP.
- D05 — lista de exclusão/redução morfológica [PASS]: As opções são condicionais; redução recebe definição imediata como regras do idioma para formas contadas. Nenhum idioma histórico é inferido. Âncoras: W_F0016, P_STEM_OPTIONS, P_PREP.
- D06 — hash/índice/chave [PASS]: Função termo→inteiro é explicitada, com código literal; distingue-se de coordenada semântica e de índices didáticos. Âncoras: W_F0017, W_F0018, W_F0021, P_WEIGHT.
- D07 — BM25/frequência/ajuste de comprimento/raridade [PASS]: A função é apresentada na abertura e seus componentes são desenvolvidos no percurso, antes do uso interpretativo da legenda negativa. Âncoras: W_F0012, W_F0022, W_F0026, W_F0027, P_BM25.
- D08 — esparso/vocabulário/índices/valores [PASS]: Recontagem e omissão do zero são visíveis e descritas; convenção didática explicitamente separada de hash e BM25 reais. Âncoras: W_F0020, W_F0021.
- D09 — f/L/a/b/L₀/saturação [PASS]: Símbolos definidos e exemplo calculado; a renomeia k da dependência, não candidatos. L=L₀ torna independente de b a conta estipulada. Âncoras: W_F0022, W_F0023, P_WEIGHT, P_OPTIONS.
- D10 — df/frequência documental/IDF [PASS]: Número de documentos contendo termo é distinto de repetição; a inversão favorece termos menos difundidos. Âncoras: W_F0026, W_F0027, P_DF, P_IDF.
- D11 — N/log₁₀/domínio e exemplo IDF [PASS]: N e df têm definição, base é explícita e exemplo usa termos presentes (N=100, df=10/100). Fórmula não é atribuída ao servidor histórico. Tratamento de df=0 não é prometido. Âncoras: W_F0028, W_F0029, W_F0030, P_IDF.
- D12 — consulta unitária/soma/produto/modificador [PASS]: IDs únicos e pesos 1 da consulta, multiplicação por IDF e soma são explicitados; a dependência documentada não é transformada em configuração histórica comprovada. Âncoras: W_F0025, W_F0031, W_F0032, W_F0033, P_QUERY, P_BM25, P_INDEX.

## Reconstrução proporcional

### Representação Qwen

- Q1 — PASS: Representação numérica de texto para comparação, distinguida do texto e do vetor didático. Âncoras: W_F0001, W_F0004.
- Q2 — PASS: Texto em sequência, marcador final EOS, representação da última camada na posição final e contexto precedente identificam a ponte pública. Âncoras: W_F0002, W_F0003, P_EOS.
- Q3 — PASS: Identificador usado está declarado; a fala não inventa quantização, dimensão ou normalização histórica. Âncoras: W_F0005, P_MODEL.
- Q4 — PASS: Ponte verbal basta para a geração em nível proporcional; cálculo de cosseno permanece exemplo trabalhado e sintético. Âncoras: W_F0002, W_F0008, W_F0009.
- Q5 — PASS: Representação não é vetor medido apresentado nem certificado de compatibilidade. Âncoras: W_F0004, W_F0010.
- Q6 — UNKNOWN: Teoria publicada e código nomeado são identificados; configuração histórica integral dos internos de inferência não foi comprovada nem alegada. Âncoras: P_EOS, P_MODEL, W_F0004.

### Preparo lexical, forma esparsa e parcela BM25

- Q1 — PASS: BM25 recebe função antes do exemplo; esparso, índice e peso estão separados. Âncoras: W_F0012, W_F0017, W_F0020, W_F0021.
- Q2 — PASS: Remoção de diacríticos, limpeza, tokenização e tratamento condicional de formas precedem hash, contagem e peso. Âncoras: W_F0013, W_F0014, W_F0015, W_F0016, W_F0017, W_F0022.
- Q3 — PASS: Condição de normalização documental, opções linguísticas e f/L/a/b/L₀ estão declaradas proporcionalmente, sem presumir o ambiente histórico. Âncoras: W_F0014, W_F0016, W_F0019, W_F0022.
- Q4 — PASS: SIFÃO→SIFAO executado isoladamente, forma esparsa recontada e pesos 1/1,375 refeitos. Não é necessário outro exemplo de cada regra. Âncoras: W_F0013, W_F0020, W_F0023.
- Q5 — PASS: Exemplos não são hashes/pesos históricos; parcela documental é distinguida do escore completo. Âncoras: W_F0021, W_F0024, W_F0032.
- Q6 — UNKNOWN: Implementação consultada é FastEmbed 0.8.0 e código local é delimitado. Versão/opções/idioma efetivos do servidor histórico permanecem não certificados. Âncoras: W_F0019, W_F0033, P_SPARSE.

### Frequência documental e combinação lexical

- Q1 — PASS: df é contagem de documentos, IDF é fator ligado à raridade; não se confunde com f no documento. Âncoras: W_F0026, W_F0027.
- Q2 — PASS: Consulta unitária, contribuições coincidentes, produto parcela×IDF e soma são reconstruíveis. Âncoras: W_F0025, W_F0031, P_BM25.
- Q3 — PASS: N/df e base 10 são explícitos no exemplo didático; modificador de servidor não é declarado ativo. Âncoras: W_F0028, W_F0030, W_F0032.
- Q4 — PASS: N=100 e df=10/100 produzem 1/0; o contraste torna raridade verificável. Âncoras: W_F0029, P_IDF.
- Q5 — PASS: A conta é de Manning e não fórmula/configuração histórica Qdrant. Âncoras: W_F0030, W_F0032.
- Q6 — UNKNOWN: Construtor não declara modificador; isso não estabelece atividade/inatividade histórica ou forma exata do IDF do servidor. Âncoras: W_F0032, P_INDEX, P_BM25.

Os exemplos existentes de cosseno e parcela documental continuam suficientes. O novo exemplo de IDF foi recalculado: log₁₀(100/10)=1 e log₁₀(100/100)=0. O exemplo de normalização também foi executado: SIFÃO→SIFAO. Não foi necessário inventar um vetor medido ou explicar treinamento/Transformer completos.

## Julgamentos atuais

| Unidade v4 | Unidade temporária | Critério | Estado | Diagnóstico |
| --- | --- | --- | --- | --- |
| F0440 | F0001 | F12 | PASS | Embedding e codificador estão apresentados funcionalmente; a frase seguinte fornece o elo de formação do vetor. Âncoras: W_F0001, P_EOS, W_F0002, W_F0003. |
| F0440 | F0001 | F16 | PASS | A definição não fica mais isolada no nome do modelo: F0002/F0003 explicam a posição de leitura e o contexto. Âncoras: W_F0001, P_EOS, W_F0002, W_F0003. |
| F0441 | F0002 | F12 | PASS | EOS é definido imediatamente como marcador de fim. Sequência de entrada é o texto ordenado já identificado; vetor interno na última camada indica a representação lida, sem exigir que o público conheça o token por memória. Âncoras: W_F0002, P_EOS, W_F0001, W_F0003. |
| F0441 | F0002 | F16 | PASS | Explicita acréscimo do marcador e leitura do vetor correspondente na última camada, em conformidade com a descrição pública consultada. Essa profundidade é proporcional à finalidade, não promete reconstruir treino/atenção completos. Âncoras: W_F0002, P_EOS, W_F0001, W_F0003. |
| F0442 | F0003 | F12 | PASS | Nessa posição retoma univocamente EOS; texto precedente retoma a entrada. Âncoras: W_F0003, P_EOS, W_F0002. |
| F0442 | F0003 | F16 | PASS | Torna explícito que a representação final considera o contexto anterior, em vez de tratar o marcador como um vetor fixo independente do texto. Apoio no mecanismo causal de Qwen consultado. Âncoras: W_F0003, P_EOS, W_F0002. |
| F0443 | F0004 | F12 | PASS | Codificador, vetor e benchmark retomam os papéis já acessíveis; pesos é empregado somente para delimitar o que não está sendo recuperado. Âncoras: W_F0004, W_F0002, W_F0003. |
| F0443 | F0004 | F16 | PASS | Delimita a ponte pública recém-explicada e não converte um exemplo em vetor observado. Não acrescenta promessa de reprodução integral. Âncoras: W_F0004, W_F0002, W_F0003. |
| F0444 | F0005 | F12 | PASS | Literal qwen3-embedding:0.6b corresponde ao código observado e ao diagrama. Âncoras: W_F0005, P_MODEL, W_F0001, W_F0002, W_F0004. |
| F0444 | F0005 | F16 | PASS | No contexto F0001–F0004, nomeia a escolha implementada sem substituir a explicação por esse nome; input e descrições têm os mesmos papéis do contexto 23. Âncoras: W_F0005, P_MODEL, W_F0001, W_F0002, W_F0004. |
| F0445 | F0006 | F12 | PASS | Cosseno, produto interno, comprimento e não nulo são definidos e conectados às fórmulas projetadas. Âncoras: W_F0006, W_F0007, W_F0008. |
| F0445 | F0006 | F16 | PASS | Divisão e condição de domínio são recuperáveis e o exemplo F0008 permite refazer a operação; não houve modificação desse mecanismo. Âncoras: W_F0006, W_F0007, W_F0008. |
| F0446 | F0007 | F12 | PASS | Coordenadas, produto interno e norma recebem definições operacionais explícitas. Âncoras: W_F0007, W_F0006, W_F0008. |
| F0446 | F0007 | F16 | PASS | Soma dos produtos e raiz da soma dos quadrados produzem os intermediários necessários ao cálculo de cosseno. Âncoras: W_F0007, W_F0006, W_F0008. |
| F0447 | F0008 | F12 | PASS | u/v são atribuídos e as normas têm definição precedente. Âncoras: W_F0008, W_F0006, W_F0007. |
| F0447 | F0008 | F16 | PASS | Refeito: u=(1;0), v=(0,8;0,6), normas 1, produto interno 0,8 e quociente 0,8. Estatuto sintético preservado. Âncoras: W_F0008, W_F0006, W_F0007. |
| F0448 | F0009 | F12 | PASS | Embedding é definido em F0001 antes da ressalva negativa. Âncoras: W_F0009, W_F0001, W_F0008. |
| F0448 | F0009 | F16 | NA | Declara apenas que o exemplo não é medição do codificador; não descreve nova transformação. Âncoras: W_F0009, W_F0001, W_F0008. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0449 | F0010 | F12 | PASS | Similaridade e compatibilidade técnica mantêm os sentidos preparados na tela e no exemplo. Âncoras: W_F0010, W_F0006, W_F0008, W_F0009. |
| F0449 | F0010 | F16 | PASS | A limitação impede a conclusão indevida de que o valor calculado valida compatibilidade do serviço. Âncoras: W_F0010, W_F0006, W_F0008, W_F0009. |
| F0450 | F0011 | F12 | PASS | Busca lexical é anunciada e imediatamente especificada na definição inicial da fala 25. Âncoras: W_F0011, W_F0012. |
| F0450 | F0011 | F16 | NA | É uma transição de tópico que anuncia a próxima representação, não sua transformação. Âncoras: W_F0011, W_F0012. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0475 | F0012 | F12 | PASS | BM25 é definido antes do exame do exemplo e da ressalva de que os valores não são pesos BM25. Raridade recebe sentido operacional no mesmo percurso em F0026/F0027. Âncoras: W_F0012, P_BM25, W_F0022, W_F0026, W_F0027, W_F0031. |
| F0475 | F0012 | F16 | PASS | A finalidade e os fatores do escore são apresentados; fórmula documental, consulta e combinação serão explicitadas em F0022/F0025/F0031, não delegadas à marca. Âncoras: W_F0012, P_BM25, W_F0022, W_F0026, W_F0027, W_F0031. |
| F0476 | F0013 | F12 | PASS | Marcas diacríticas/sinais combinantes são ligados à operação concreta e ao exemplo SIFÃO→SIFAO; Unicode é identificador de representação conhecido do público de Computação. Âncoras: W_F0013, P_ASCII, P_ASCII_QUERY. |
| F0476 | F0013 | F16 | PASS | Código executa decomposição NFKD e remove caracteres combinantes; o exemplo foi executado isoladamente e produziu SIFAO. A afirmação se limita ao código inspecionado. Âncoras: W_F0013, P_ASCII, P_ASCII_QUERY. |
| F0477 | F0014 | F12 | PASS | Mesma transformação retoma a remoção de diacríticos; documento e indexação foram preparados no contexto 23. Âncoras: W_F0014, W_F0013, P_ASCII_DOC. |
| F0477 | F0014 | F16 | PASS | Preserva exatamente a condição normalize_content: texto documental é alterado apenas quando habilitada. Não transforma o default em fato experimental. Âncoras: W_F0014, W_F0013, P_ASCII_DOC. |
| F0478 | F0015 | F12 | PASS | Limpeza e tokenizador são definidos pela própria transformação: substituição, minúsculas e divisão em termos. Âncoras: W_F0015, P_CLEAN, P_TOKENIZER, P_PREP. |
| F0478 | F0015 | F16 | PASS | As duas rotinas primárias consultadas sustentam essas operações. O código usa classes de caracteres Unicode, preservando alfanuméricos/sublinhado/espaços na limpeza; tokenização separa os termos. Âncoras: W_F0015, P_CLEAN, P_TOKENIZER, P_PREP. |
| F0479 | F0016 | F12 | PASS | Redução morfológica é explicada imediatamente como regras linguísticas para reduzir variantes à forma contada; lista de exclusão tem papel explícito. Âncoras: W_F0016, P_STEM_OPTIONS, P_PREP, P_OPTIONS. |
| F0479 | F0016 | F16 | PASS | As opções realmente controlam stopwords e stemmer. O texto é condicional e não inventa idioma histórico. Não se exige expor as regras internas completas de cada idioma neste argumento. Âncoras: W_F0016, P_STEM_OPTIONS, P_PREP, P_OPTIONS. |
| F0480 | F0017 | F12 | PASS | Hash é apresentado como transformação determinística termo→inteiro; índice e peso têm os papéis explicitados. Âncoras: W_F0017, P_WEIGHT, W_F0022. |
| F0480 | F0017 | F16 | PASS | abs(mmh3.hash(token)) corresponde à implementação. Peso documental é definido pela fórmula em F0022. Não há alegação de índices sequenciais reais nem de ausência de colisões. Âncoras: W_F0017, P_WEIGHT, W_F0022. |
| F0481 | F0018 | F12 | PASS | Essa chave retoma o inteiro de hash; coordenada semântica é contrastada com a representação de embedding já preparada. Âncoras: W_F0018, W_F0017, P_WEIGHT, W_F0001. |
| F0481 | F0018 | F16 | PASS | A diferença é recuperável do cálculo por hash; não se atribui aprendizado semântico ao índice lexical. Âncoras: W_F0018, W_F0017, P_WEIGHT, W_F0001. |
| F0482 | F0019 | F12 | PASS | Versão/idioma/opções/servidor histórico delimitam o alcance da inspeção presente, sem sigla nova. Âncoras: W_F0019, W_F0015, W_F0016, P_OPTIONS, P_SPARSE. |
| F0482 | F0019 | F16 | PASS | Não promove default de biblioteca ou possibilidade pública a configuração efetivamente usada; é uma fronteira material corretamente preservada. Âncoras: W_F0019, W_F0015, W_F0016, P_OPTIONS, P_SPARSE. |
| F0483 | F0020 | F12 | PASS | Vocabulário, contagens e pares índice/valor têm correspondência explícita no exemplo e no objeto. Âncoras: W_F0020, W_F0017, W_F0021. |
| F0483 | F0020 | F16 | PASS | Recontagem: tubo/pvc/100 presentes, 75 ausente; vetor (1,1,1,0) vira índices 0/1/2 e valores unitários. Nenhum resultado real é alegado. Âncoras: W_F0020, W_F0017, W_F0021. |
| F0484 | F0021 | F12 | PASS | BM25 já foi definido na primeira frase da fala; a negação não é mais o primeiro contato conceitual do percurso oral. Âncoras: W_F0021, W_F0012, W_F0017, W_F0020, P_WEIGHT. |
| F0484 | F0021 | F16 | PASS | Distingue hash real e peso calculado de uma convenção estrutural didática, necessária à correta leitura da figura. Âncoras: W_F0021, W_F0012, W_F0017, W_F0020, P_WEIGHT. |
| F0485 | F0022 | F12 | PASS | f,L,a,b,L₀ recebem definição; termos preparados têm agora a preparação explicada em F0013–F0016. Âncoras: W_F0022, P_WEIGHT, P_OPTIONS, W_F0015, W_F0016. |
| F0485 | F0022 | F16 | PASS | Parcela corresponde à implementação; a renomeia k de saturação e não é confundido com contagem de candidatos. Teoria e parâmetro histórico permanecem distintos. Âncoras: W_F0022, P_WEIGHT, P_OPTIONS, W_F0015, W_F0016. |
| F0486 | F0023 | F12 | PASS | a,L,L₀ e ocorrência foram preparados na frase anterior e no objeto. Âncoras: W_F0023, W_F0022, P_WEIGHT. |
| F0486 | F0023 | F16 | PASS | Cálculos refeitos: com a=1,2 e L=L₀, f=1 dá 1 e f=2 dá 1,375; a comparação é exclusivamente a esse exemplo. Âncoras: W_F0023, W_F0022, P_WEIGHT. |
| F0487 | F0024 | F12 | NA | Rótulo de estatuto em linguagem ordinária; não introduz sigla, símbolo ou termo técnico a definir. Âncoras: W_F0024, W_F0023. Condição NA: Não há sigla, símbolo, notação, termo técnico ou identificador cuja interpretação dependa de definição. |
| F0487 | F0024 | F16 | NA | Só classifica a proveniência estipulada das contas, sem descrever um mecanismo. Âncoras: W_F0024, W_F0023. Condição NA: Não há descrição material de método, ferramenta, transformação ou procedimento. |
| F0488 | F0025 | F12 | PASS | Consulta/índices/termos/peso já foram definidos antes de usar os únicos com peso um. Âncoras: W_F0025, P_QUERY, W_F0017. |
| F0488 | F0025 | F16 | PASS | query_embed usa conjunto de IDs e valores unitários; a frequência da consulta não é promovida a peso documental. Âncoras: W_F0025, P_QUERY, W_F0017. |
| F0489 | F0026 | F12 | PASS | Define frequência documental e a distingue da contagem dentro de um documento antes de introduzir IDF. Âncoras: W_F0026, P_DF, W_F0027. |
| F0489 | F0026 | F16 | PASS | O leitor consegue contar documentos que contêm o termo, em vez de somar suas repetições. A fonte primária faz essa distinção. Âncoras: W_F0026, P_DF, W_F0027. |
| F0490 | F0027 | F12 | PASS | IDF recebe expansão em português e efeito operacional imediatamente depois de df. Âncoras: W_F0027, P_IDF, W_F0026, W_F0031. |
| F0490 | F0027 | F16 | PASS | Explica a direção do fator: termos menos presentes em documentos recebem peso maior, preparando o produto do escore em F0031. Âncoras: W_F0027, P_IDF, W_F0026, W_F0031. |
| F0491 | F0028 | F12 | PASS | N e df são definidos na própria frase; log₁₀ usa notação matemática básica e base explícita. Considera-se termo presente na coleção, como nas frases e exemplos adjacentes. Âncoras: W_F0028, P_IDF, W_F0026, W_F0027, W_F0029, W_F0030. |
| F0491 | F0028 | F16 | PASS | Fórmula didática corresponde à definição de Manning e é expressamente afastada da fórmula histórica Qdrant em F0030. O domínio do log requer N>0 e df>0; exemplo usa 1≤df≤N e não promete tratamento de termos ausentes. Âncoras: W_F0028, P_IDF, W_F0026, W_F0027, W_F0029, W_F0030. |
| F0492 | F0029 | F12 | PASS | Cem documentos e número dos que contêm o termo fixam N e df; todos refere-se unicamente aos cem documentos do exemplo. Âncoras: W_F0029, W_F0028, P_IDF. |
| F0492 | F0029 | F16 | PASS | Contas executadas: log10(100/10)=1 e log10(100/100)=0. Caso comum e caso raro tornam o efeito interpretável, sem medição histórica. Âncoras: W_F0029, W_F0028, P_IDF. |
| F0493 | F0030 | F12 | PASS | Livro, fórmula e configuração histórica têm antecedentes inequívocos nas frases anteriores. Âncoras: W_F0030, W_F0028, W_F0029, P_INDEX. |
| F0493 | F0030 | F16 | PASS | A ressalva mantém o exemplo de Manning distinto do servidor; não se presume que Qdrant use a mesma forma de IDF. Âncoras: W_F0030, W_F0028, W_F0029, P_INDEX. |
| F0494 | F0031 | F12 | PASS | Termos coincidentes, parcela documental e IDF foram definidos e exemplificados antes da combinação. Âncoras: W_F0031, P_BM25, W_F0022, W_F0025, W_F0026, W_F0027, W_F0032. |
| F0494 | F0031 | F16 | PASS | Reconstitui soma de contribuições e multiplicação peso documental×IDF, como a implementação documenta; a qualificação seguinte impede promover isso a configuração histórica observada. Âncoras: W_F0031, P_BM25, W_F0022, W_F0025, W_F0026, W_F0027, W_F0032. |
| F0495 | F0032 | F12 | PASS | Modificador retoma o IDF no servidor; a ausência de declaração no construtor é específica e verificável. Âncoras: W_F0032, P_INDEX, P_BM25, W_F0031. |
| F0495 | F0032 | F16 | PASS | A leitura do construtor confirma que não declara modifier. A conclusão correta é não afirmar atividade histórica, e não declarar desativação. Parcela documental não vira escore completo. Âncoras: W_F0032, P_INDEX, P_BM25, W_F0031. |
| F0496 | F0033 | F12 | PASS | Qdrant/bm25 já aparece como dependência e modelo lexical no percurso explicado. Âncoras: W_F0033, P_SPARSE, W_F0019, W_F0032. |
| F0496 | F0033 | F16 | PASS | O nome é associado à dependência configurada no código, sem ser usado como certificado de configuração integral. Âncoras: W_F0033, P_SPARSE, W_F0019, W_F0032. |
| S0140 | — | S02 | PASS | Figura e fala agora permitem acompanhar texto, função do codificador, posição pública de leitura EOS/última camada, vetor e comparação. O cálculo sintético é interpretado sem virar geração real. A ponte verbal adicional é proporcional; não exige um vetor medido. Âncoras: W_F0001, W_F0002, W_F0003, W_F0004, W_F0006, W_F0007, W_F0008, P_EOS. |
| S0146 | — | S02 | PASS | Abertura define BM25; preparo liga texto a termos, hash e pesos. Os exemplos esparso e documental continuam reconstruíveis. df/IDF, raridade e combinação do escore são explicados, preservando a fronteira histórica. Não é necessário exemplificar cada regra linguística. Âncoras: W_F0012, W_F0013, W_F0014, W_F0015, W_F0016, W_F0017, W_F0020, W_F0022, W_F0026, W_F0027, W_F0028, W_F0029, W_F0031, W_F0032. |
| O0024 | — | O02 | PASS | Imagem reaberta: subscritos, vetores, não nulos, norma e estatuto sintético permanecem identificáveis. A fala define EOS ao explicar o modelo; o rótulo do modelo não funciona mais como definição completa. Âncoras: O0024, W_F0002, W_F0006, W_F0007. |
| O0024 | — | O04 | PASS | Vetores atuais (1;0) e (0,8;0,6) têm normas 1 e quociente 0,8. A nova fala não atribui a conta a uma saída medida nem altera o significado da fórmula. Âncoras: O0024, W_F0008, W_F0009, W_F0010, P_COSINE. |
| O0024 | — | O06 | PASS | A nova fala fornece EOS/última camada como ponte pública antes ausente na etapa Codificador. O mecanismo pode ser acompanhado no par imagem+fala, sem afirmar reprodução de todos os internos de inferência. Âncoras: O0024, W_F0002, W_F0003, W_F0004, P_EOS. |
| O0025 | — | O02 | PASS | Imagem reaberta: vocabulário, frequências, índices/valores e f,L,a,b,L₀ são recuperáveis. BM25 abre a explicação antes de percorrer a legenda negativa; IDF é definido na fala. Não se aprova a legenda isolada como texto autônomo. Âncoras: O0025, W_F0012, W_F0021, W_F0022, W_F0026, W_F0027. |
| O0025 | — | O04 | PASS | Recontados (1,1,1,0) e três valores unitários; a=1,2 e L=L₀ geram 1 e 1,375. Novo exemplo oral IDF dá log10(100/10)=1 e log10(100/100)=0. Todos continuam didáticos, não servidor histórico. Âncoras: O0025, W_F0020, W_F0023, W_F0028, W_F0029, W_F0030. |
| O0025 | — | O06 | PASS | A fala explica preparo, hash/peso, BM25 e IDF. Equação e consulta unitária correspondem à dependência lida; ressalva e construtor mantêm desconhecido o estado histórico. O par imagem+fala não oculta os elos específicos apontados na v1. Âncoras: O0025, W_F0013, W_F0014, W_F0015, W_F0016, W_F0017, W_F0025, W_F0026, W_F0027, W_F0031, W_F0032, P_PREP, P_QUERY, P_INDEX. |

## Fontes, integridade e pendências

Passagens literais, localizadores, caminhos e hashes encontram-se no JSON. Foram reabertos conteúdo primário e código; a fidelidade da projeção ao roteiro/deck e o mapeamento exato/único das 33 frases à v4 foram verificados. O scan temporário registrou 83 unidades, seis alertas contextualizados e nenhuma falha automática; seu estado NEEDS_REVIEW não é aprovação.

As configurações históricas completas de inferência, idioma/opções e modificador IDF permanecem UNKNOWN. A omissão no construtor não prova inatividade. A fórmula didática de Manning não é atribuída ao Qdrant histórico.

A interpretação aceita é figura acompanhada da fala canônica, com BM25 definido na abertura antes de percorrer o exemplo/ressalva. Não se aprova a legenda isolada como fragmento autossuficiente. Não foi feito novo gate integral, nova exportação ou aprovação técnica/visual global.

Nenhum canônico, roteiro, app, código ou dado foi editado. Não houve operação de escrita em Git. Integrar estes achados ao registro único e reavaliar a versão global antes de declarar aceitação.
