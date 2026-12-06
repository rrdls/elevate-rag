# Revisão científica dos objetos extras — slides 22–40

Revisor: `/root/html_method_evidence`. Diagnóstico independente localizado, **não aprovação do deck**. Foram examinados 19 slides, 34 grupos de objetos, o roteiro e as dependências necessárias. As skills científicas e de slides foram aplicadas; não houve edição de slides, código, dissertação, dados ou registro canônico, nem commits.

## Resultado para integração

Há reparos de explicação/representação nos slides 24, 28 e 37. As contas, os valores publicados, os denominadores e a agregação examinados conferem. As colisões visuais antigas dos slides 32 e 36 foram corrigidas e as novas imagens foram abertas individualmente. Os estados são de testes executados e localizados; não são aprovação automática de todas as frases, do PDF ou do conjunto.

O [JSON deste parecer](revisao-objetos-22-40-v1.json) preserva proposições, definições anteriores, citações visíveis, fontes com hashes/localizadores, juízos por objeto e correções propostas. O [artigo](../../../artefatos-artigo/template-latex/sbc-template.tex) continuou sendo o objeto científico; não substituí resultados por números posteriores da dissertação.

## Versão e execução

O componente congelado tem SHA-256 `9d0e71573e0c7d89927c26fe351423307cb495bd0262437e73f5023eae5d4179`. O recorte funcional de `PerformanceChart` ao início de `case references` tem SHA-256 `37357728400a8c6d7e00a6bc4b3a51406ec1745f3a27642d4fa4f8eaf310d5fd`, idêntico no componente reconferido após a adição de referências. Isso evita invalidar o recorte só porque as telas finais mudaram.

As imagens 22–40 foram congeladas em `/tmp/eniac-objects-audit.Qfg5vT/` e abertas individualmente. Os hashes individuais e o roteiro efetivamente congelado estão no JSON; não se atribui ao recibo do navegador uma amarração de código-fonte que ele não oferece. A comparação por bloco de roteiro mostrou mudança somente do título 32 no recorte 22–40. A regressão 32/36 usa o recibo de 18/10/2026, 01:29:06 UTC, também congelado, com novas imagens abertas.

Reabri os 4.248 JSONs: 12 condições × 354 descrições. Somei acertos finais, presença de alvo candidato, ausências, chamadas e tokens. Todos coincidiram com a tabela de dados e os registros numéricos existentes; nenhum código final fora da lista candidata foi observado. Isso não garante que o programa imponha sempre pertencimento. Os caminhos, totais e hash do inventário estão no JSON. A primeira tentativa exploratória leu a chave errada dos candidatos do grafo; ela foi descartada e a recontagem inteira foi refeita com `code || codigo_sinapi`, conforme o [avaliador](../../../src/evaluation_kg/evaluator.py:467).

Para os diagnósticos, executei somente funções do [avaliador](../../../src/evaluation_kg/evaluator.py:587), carregadas via AST pelo [auxiliar já existente](../../../dissertacao-nova-versao-template-ufsc/validacao/resultados-discussao-mecanismos/recontar_quantitativo_v5.py:20), nos 354 registros Gemini/k 15. Reproduzi F1 de classe 99,72%, Hits 98,87%/97,74%/98,31%, F1 de atributos 91,32%/348 e 93,22%/325. Não executei novos experimentos ou modelos.

## Parecer por slide

| Slide/objetos | Diagnóstico localizado e evidência |
| --- | --- |
| 22 — entrada, sete passos e três alternativas| `PASS` em sequência/estatuto: rótulos abreviados e exemplo didático retomam 17–21, não fingem um novo trace. Os cabeçalhos CAIXA confirmam os códigos para tubo PVC, série normal DN 100 em três condições. A entrada compacta depende do exemplo já preparado no 5; se reutilizada isoladamente, repetir tubo/série normal. [CAIXA 89714](../../../dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-89714.txt), [89800](../../../dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-89800.txt), [89848](../../../dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-89848.txt). |
| 23 — documento, texto/metadados e índice| `PASS`: separa descrição oficial usada na busca de metadados usados na seleção; não declara o comparador desinformado nem o mesmo roteamento anterior. Conferidos [artigo](../../../artefatos-artigo/template-latex/sbc-template.tex:129), [adaptador](../../../src/semantic_baseline/pipeline.py:98) e [recuperador](../../../src/sinapi/qdrant_simple.py:350). |
| 24 — denso, esparso, exemplos e nomes de modelos| `PASS` nas contas/proveniência: os vetores são explicitamente sintéticos e o cosseno é 0,8; as três frequências são corretas e não são chamadas de pesos BM25. `FAIL` em F12/F16/S02/O02: falta a operação do cosseno, a relação entre zeros/índices na forma esparsa e o mecanismo de ponderação documental do BM25. Há conteúdo primário disponível; ressalva histórica não substitui explicar o mecanismo público. Correção pronta abaixo. [Manning, cosseno](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/ir-passagens-identificadas.txt:106), [FastEmbed 0.8.0](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed.txt:145). |
| 25 — listas, fórmula RRF, ordem e corte| `PASS` nas operações: com posições 1–3 e constante didática 60, B=0,03252247488; A=0,03226645850; C=0,03200204813. A ordem B > A > C confere; não é soma de escores brutos. A documentação e o código sustentam fusão delegada, busca 2 k, deduplicação/corte. Não atribuir 60 ao servidor histórico. [Cormack](../../../dissertacao-nova-versao-template-ufsc/validacao/referencial/fontes/rrf.txt:39), [dependência](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/langchain-qdrant.txt:6), [invólucro](../../../src/sinapi/qdrant_simple.py:350). |
| 26 — edificações e contagens| `PASS` no confronto 7/813/683/354/332 com o [artigo](../../../artefatos-artigo/template-latex/sbc-template.tex:116); recontagem adicional do gold confirmou 683/354/332. Os ícones são esquemáticos, não plantas ou medidas reais; pode-se explicitar isso em legenda. Não reexecutei a extração original das 813 ocorrências. |
| 27 — anotação e conjunto aceitável| `PASS`: os [relatos 1](../../../dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v1.txt) e [2](../../../dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v2.txt) confirmam sugestões/conferência pelo autor engenheiro civil e consulta a grafo/documentos. A legenda restringe os três códigos ao exemplo. Não se promete segunda anotação nem múltiplas alternativas efetivamente registradas em todos os níveis do gold. |
| 28 — 2 × 2 × 3, k/K e caption adicional| `PASS` no desenho e nos limites; `FAIL` localizado em “mesmo [...] protocolo final”. Essa adição admite identidade operacional apesar da diferença já explicada no 21. Usar a frase substituta abaixo. [Corte da proposta](../../../src/chain_kg/pipeline.py:404), [controle do híbrido](../../../src/semantic_baseline/pipeline.py:181). |
| 29 — referência A, candidatos ABC, saída B| `PASS`: o exemplo separa presença de alvo na recuperação de acerto final; os rótulos são existenciais, não recuperação de todos os alvos nem correção de todas as respostas. [Cálculo](../../../src/evaluation_kg/evaluator.py:738). |
| 30 — P/R/F1, pares e 50%| `PASS`: TP 1/FP 1/FN 1 produzem 0,5 nas três métricas; a divergência de valor conta como inclusão indevida e omissão. O exemplo é sintético, a convenção de zeros pertence ao avaliador e a média por descrição foi conferida. [Manning, equações 38–41](../../../dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/manning-v6/metricas.txt:42), [avaliador](../../../src/evaluation_kg/evaluator.py:682). |
| 31 — barras Hit, destaque e diferença| `PASS` nos doze percentuais, base 0–100, comprimentos proporcionais, cores e 342/292 de 354. A diferença é 14,12 pp, não variação relativa. A comparação é explicitamente descritiva, não efeito causal isolado. [Tabela publicada](../../../artefatos-artigo/template-latex/sbc-template.tex:181). |
| 32 — barras de candidatos e 3 casos| `PASS` numérico: 345/354 contra 294/354; os três casos com alvo candidato e erro final são 0270/0348/0431, reconferidos diretamente. `FAIL` visual histórico: o caption encobria o eixo no primeiro PNG. `PASS` de regressão localizada: a imagem nova separa os elementos. A diferença agregada não prova motivos internos. [Definição operacional](../../../src/evaluation_kg/evaluator.py:774). |
| 33 — tabela de etapas| `PASS`: classe usa F1 da lista, não acurácia top-1. As saídas 0235/0236/0237 têm duas classes; o top-1 recalculado é 99,15%, diferente dos 99,72% mostrados. A tabela não se apresenta como funil cumulativo. [Comparação de listas](../../../src/evaluation_kg/evaluator.py:211), [tabela do artigo](../../../artefatos-artigo/template-latex/sbc-template.tex:209). |
| 34 — dois cartões de atributos| `PASS`: 348 requer atributos na referência; 325 também requer `component_top1.f1==1.0`. As médias por descrição são 0,9132204023 e 0,9322070769 antes do arredondamento. Não é F1 micro nem intervenção controlada sobre o componente. O campo de atributos avaliado continua sendo o resumo produzido, não extração recalculada só no primeiro ramo. [Filtros](../../../src/evaluation_kg/evaluator.py:1011), [agregação](../../../src/evaluation_kg/evaluator.py:1142). |
| 35 — chamadas, tokens, razões e ganhos| `PASS`: todas as células conferem com a contagem direta. Milhares e médias estão identificados; Gemini 15 usa 6.875.714/2.608.078=2,636314558→2,64, não 19,4/7,4. O prefixo compartilhado não é gasto físico independente somável três vezes; tokens não são preço ou latência. [Artigo](../../../artefatos-artigo/template-latex/sbc-template.tex:224), [reuso](../../../src/chain_kg/pipeline.py:3320). |
| 36 — ausências e ressalvas| `PASS` nas doze contagens e na distinção entre detalhe dos registros e texto explícito do artigo. Todos 354 têm referência não vazia, logo não se mede rejeição correta de incompatíveis. `FAIL` visual histórico de transbordamento do caption; `PASS` na nova imagem 36 aberta, sem aquela ocorrência. [Parágrafo publicado](../../../artefatos-artigo/template-latex/sbc-template.tex:255). |
| 37 — nós, círculos e trace| `PASS` no estatuto conceitual e na limitação da última consulta. `FAIL` em O02/O06: falta referente para os círculos, e seu desaparecimento em Atributos pode sugerir eliminação rígida que o código não impõe. Legenda e mudança localizada propostas abaixo. [Pontuação suave](../../../src/chain_kg/graphdb_store.py:529), [registro após expansão](../../../src/chain_kg/pipeline.py:2520). |
| 38 — limitações| `PASS` nos limites explicitados; ícone acompanha alcance da evidência, não certificação de orçamento. Preservam-se recorte, referência assistida, seleção não vazia e comparação de sistemas completos. [Artigo](../../../artefatos-artigo/template-latex/sbc-template.tex:261), [relato](../../../dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v2.txt). |
| 39 — quatro direções futuras| `PASS`: extensão, normalização, narrativas e pós-validação são agenda, não capacidades retroativamente executadas. [Conclusão publicada](../../../artefatos-artigo/template-latex/sbc-template.tex:269). |
| 40 — síntese e fecho| `PASS` localizado: mantém a tarefa descrição→serviço, representação/método/evidência e contrapartida de tokens; não promete orçamento completo ou compatibilidade irrestrita. Afiliações seguem o usuário; não foram inferidas do manuscrito anonimizado. [Conclusão e tabelas](../../../artefatos-artigo/template-latex/sbc-template.tex:267). |

## Correções propostas, não aplicadas

### 24 — cosseno e representação esparsa

Acrescentar uma fórmula com os símbolos e a operação efetiva: `cos(u,v)=(u·v)/(||u||||v||)`, para vetores não nulos; `u·v=Σᵢuᵢvᵢ` e `||u||=√Σᵢuᵢ²`. A operação e a normalização correspondem à equação 24 da fonte. [Manning](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/ir-passagens-identificadas.txt:106).

Texto autoral para o exemplo: “Exemplo sintético de consulta u=(1;0) e documento v=(0,8;0,6): ambas as normas valem 1; (1×0,8+0×0,6)/(1×1)=0,8. Não são vetores produzidos pelo codificador.”

Para preparar a forma esparsa, mostrar explicitamente: “Vocabulário didático [tubo, pvc,100,75]; texto ‘tubo pvc 100’→frequências(1,1,1,0)→índices [0,1,2], valores [1,1,1]. Guardamos as posições presentes. Isto ilustra frequências simples, não pesos BM25.” É uma construção matemática didática própria, não reprodução de tokenização real.

### 24 — parcela documental realmente implementada

Fórmula a apresentar como **parcela documental da dependência inspecionada**, não como pontuação histórica completa do servidor:

`w(t,d)= f(t,d)(a+1) / [f(t,d)+a(1−b+bL/L₀)]`.

Nessa notação, `f` é o número de ocorrências do termo preparado no documento, `L` é o número de termos preparados, `a` controla saturação, `b` a normalização pelo comprimento e `L₀` é a referência de comprimento. Renomeei `self.k` para `a` para não confundir com o limite de candidatos. [FastEmbed 0.8.0, `_term_frequency`](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed.txt:145).

Fala sugerida, com crédito nas frases externas:

> Na dependência 0.8.0 inspecionada, o documento passa por preparo em termos e cada termo observado recebe o peso w(t, d); a consulta usa termos únicos com peso 1 [FastEmbed 0.8.0].
>
> O peso cresce menos que linearmente quando aumentam as ocorrências, e a parcela L/L₀ ajusta o peso pelo comprimento [FastEmbed 0.8.0].
>
> Para ilustrar somente a saturação, fixamos L=L₀ e a=1,2: uma ocorrência dá peso 1; duas dão 1,375, não 2. São contas didáticas, não medições do experimento.
>
> Os defaults do arquivo inspecionado são a=1,2, b=0,75 e L₀=256; esses valores não provam a configuração histórica efetivamente usada [FastEmbed 0.8.0].
>
> A documentação delega ao servidor um fator de frequência inversa de documentos, isto é, baseado em quantos documentos contêm o termo [FastEmbed 0.8.0].
>
> O construtor local não declara esse modificador; portanto, não afirmamos que ele esteve ativo na avaliação, nem que a parcela w isolada seja a pontuação BM25 completa do servidor.

Suporte: [fórmula e defaults](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed.txt:9), [pesos documentais e da consulta](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed.txt:145), [criação local da coleção](../../../src/sinapi/qdrant_simple.py:134). Não apertar todos esses elementos em cartões ilegíveis: subdividir a composição, mantendo a fronteira entre teoria/dependência inspecionada e configuração histórica não comprovada.

### 28 — delimitar o protocolo comum

Substituir o caption por:

> Mesmas entradas, universo de serviços e limite final K; núcleo de instruções de seleção comum, mas pós-controles diferentes (slide 21).

Se houver fala complementar: “Na proposta, a recepção limita a quantidade; no híbrido, também verifica pertencimento à lista, deduplica códigos e recupera a descrição oficial. A comparação é de implementações completas, não de controles idênticos.” [Proposta](../../../src/chain_kg/pipeline.py:404), [híbrido](../../../src/semantic_baseline/pipeline.py:181).

### 37 — legenda e localização da perda didática

Legenda curta proposta:

> Círculos: alvos aceitáveis hipotéticos. Cheio: preservado. Contorno: ausente após recuperação/corte.

Mover o destaque para **Candidatos/Lista após recuperação e corte**: manter círculos cheios até Atributos e contornos em Candidatos/Seleção. Isso evita representar uma eliminação determinística no nó Atributos; o código atribui coincidências e ordena/corta posteriormente. [Consulta](../../../src/chain_kg/graphdb_store.py:529), [ordenação e corte](../../../src/chain_kg/pipeline.py:1284).

Fala própria sugerida: “Nesta ilustração, os círculos acompanham apenas alternativas aceitáveis hipotéticas, não todos os candidatos. Mostramos a ausência desses alvos após a recuperação e o corte. Atributos divergentes podem mudar coincidências, pontuação e ordenação, mas o código não exige a conjunção rígida de todos os atributos. O destaque indica uma etapa a investigar no exemplo; não atribui causa comprovada a um caso real.”

Não usar o contorno para dizer que a lista candidata inteira ficou vazia: podem restar serviços não aceitáveis. Preservar as ressalvas de diagrama conceitual, não acesso ao raciocínio interno, e última consulta expandida.

## Pendências de integração

Os cinco testes de representação/explicação em 24/28/37 continuam `FAIL` até aplicar e reconferir os reparos. As duas ocorrências visuais 32/36 são históricas e estão resolvidas na regressão identificada. Não há indicação de alterar os números.

Continuam `UNKNOWN` neste pacote: o PDF final após reparos; a configuração histórica integral de servidor/dependências; versões renderizadas posteriores aos hashes citados; e a aprovação científica integral no registro canônico. O gate formal **não foi executado por este parecer**. Reexaminar unidades alteradas e conexões 24→25, 21→28 e 20→37; depois integrar as evidências ao fluxo científico e visual do coordenador.
