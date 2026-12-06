# Preparação do reparo de tokens — v1

Estado: **proposta localizada, ainda não integrada nem aprovada na apresentação**. Revisor: `/root/html_article_coverage`. Consulta: 2026-10-18T04:00:05.906403+00:00.

## Texto curto proposto

Inserir **no início da fala da tela 36, antes de mencionar consumo ou ler a tabela**:

> Token é uma unidade de texto processada pelo modelo e pode ser só parte de uma palavra [Google, Gemini API]. Nesta tabela, calculamos a média por descrição dos totais de tokens de entrada e saída registrados nas chamadas de LLM atribuídas a cada caminho completo.

A primeira frase exige a citação explícita indicada. A segunda descreve a medida própria efetivamente verificada; suas fontes são os contadores e o código, não a documentação atual do provedor. A referência completa deve ser incorporada pelo coordenador:

GOOGLE. Understand and count tokens. Gemini API — Google AI for Developers. https://ai.google.dev/gemini-api/docs/tokens. Consultado em 18 out. 2026. Data original de publicação não estabelecida; Last-Modified HTTP consultado: 13 out. 2026.

O ano original da página não foi estabelecido; não usar o ano de acesso ou de Last-Modified como se fosse ano de publicação. A citação curta proposta identifica a instituição e o produto sem inventar esse ano.

A tela 41 pode retomar “tokens” depois dessa preparação; a inserção não exige repetir toda a definição no fecho. O coordenador deve rever as conexões 35→36→37 e a retomada 41 após integrar o texto. **Não editei produção, roteiro, artigo, dados ou revisão canônica.**

## Fonte primária e limite de consulta

A página oficial [Understand and count tokens — Gemini API](https://ai.google.dev/gemini-api/docs/tokens), abertura e seção **About tokens**, define a granularidade de processamento de entrada/saída e admite caracteres, palavras inteiras e divisão de palavras longas. Isso sustenta dizer que token não equivale necessariamente a palavra inteira. As duas passagens literais breves estão preservadas no JSON acompanhante, sem copiar a página integral.

Consulta real por web e HTTP: resposta 200, domínio oficial `ai.google.dev`, em 2026-10-18T03:58:37.575876+00:00; HTML com 240367 bytes e SHA-256 `a9eec4e2d311287b9dd1c1556eb6ebaf8eade54618183494a4a96d7980ec206a`. O cabeçalho Last-Modified recebido foi `Tue, 13 Oct 2026 15:57:43 GMT`. O recibo e as passagens estão no JSON; o HTML integral não foi salvo em arquivo adicional.

Essa é uma fonte **conceitual atual**, não prova do vocabulário, tokenizador, cache, modelos internos ou faturamento usados nos experimentos históricos. Não é necessário inventar uma segmentação de “tubo”, “PVC” ou “100 MM”: a distinção entre unidade e palavra basta para esta leitura da tabela.

## O que o código realmente conta

| Fonte de código real | Localizador | Operação conferida |
| --- | --- | --- |
| `src/chain_kg/pipeline.py` | 91–129 | Lê input/prompt, output/completion, reasoning e total; preserva o total recebido e só calcula input+output se o total estiver ausente. |
| Mesmo arquivo | 132–156 | Procura os contadores em `LLMResult.llm_output`, `usage_metadata` e `response_metadata`; não tokeniza localmente o texto para esta estatística. |
| Mesmo arquivo | 177–215; 240–248 | Registra chamada/`has_usage`/campos; soma as chamadas com dados de uso e conserva contagens de cobertura. |
| `src/chain_kg/benchmark_runner.py` | 229–237; 259–293 | Preserva e grava `token_usage` por descrição, inclusive eventual uso associado à exceção. |
| `src/chain_kg/pipeline.py` | 218–223; 3324–3357; 3384–3389 | Clona o coletor do prefixo comum para cada k e acrescenta a desambiguação daquela condição. É atribuição ao caminho completo. |
| `src/semantic_baseline/pipeline.py` | 14–18; 518–549 | O comparador importa e usa o mesmo coletor. |
| `src/evaluation_kg/evaluator.py` | 858–909 | Agrega os totais disponíveis e calcula a média por descrição com totais, não por chamada. |
| `src/evaluation/evaluator.py` | 273–325 | Este agregador exige também status success antes da média; a condição não deve ser omitida em generalizações. |

Formalmente: para cada descrição, somar os `total_tokens` das chamadas com `has_usage` atribuídas àquela condição; depois dividir a soma da condição pelo número de descrições com totais. O código de coleta preserva o total reportado, não o redefine universalmente como soma de todas as categorias que o provedor possa retornar.

O artigo, linhas 226–250, apresenta médias por descrição e a razão KG/baseline. O roteiro atual da tela 36, linhas 480–492, já distingue essa razão de preço/latência, mas ainda não define a unidade. A inserção proposta prepara esse primeiro uso quantitativo.

## Conferência nos registros preservados

Foi executado um recálculo somente de leitura dos **4.248 registros**: 12 populações, cada uma com as mesmas 354 descrições — seis pares proposta/comparador. Nenhuma inferência de modelo foi executada.

- Todos os 354 registros de cada população têm totais de tokens.
- Não houve chamada registrada sem dados de uso nessas populações.
- Em todos os registros, o total coincide com a soma dos campos input/output e com a soma das chamadas com uso.
- Não foi acrescentado `reasoning_tokens` outra vez ao total.

Exemplo real 0523, Gemini/k15: **15.130 entrada + 2.029 saída = 17.159 total**, em seis chamadas. O campo reasoning registra 730, mas não é somado de novo àquela igualdade. São dados preservados, não exemplo inventado nem nova segmentação por tokenizador.

| Modelo/k | Método | Total de tokens registrado | Média por descrição |
| --- | --- | ---: | ---: |
| GPT/5 | Proposta | 5.154.651 | 14561,16 |
| GPT/10 | Proposta | 5.722.310 | 16164,72 |
| GPT/15 | Proposta | 6.172.795 | 17437,27 |
| Gemini/5 | Proposta | 5.704.032 | 16113,08 |
| Gemini/10 | Proposta | 6.308.493 | 17820,60 |
| Gemini/15 | Proposta | 6.875.714 | 19422,92 |
| GPT/5 | Comparador | 1.033.565 | 2919,68 |
| GPT/10 | Comparador | 1.760.633 | 4973,54 |
| GPT/15 | Comparador | 2.482.585 | 7012,95 |
| Gemini/5 | Comparador | 1.008.582 | 2849,10 |
| Gemini/10 | Comparador | 1.801.340 | 5088,53 |
| Gemini/15 | Comparador | 2.608.078 | 7367,45 |

Inventário dos registros (caminho/SHA-256, convenção explicitada no JSON): `ffc69eb72708b832b55e40993ea470fc8ee01799d8d08fb326757fd36cc7802e`. O JSON contém hashes dos 12 relatórios, todos os contadores por condição, o registro-exemplo e o comando executado.

## Limites que a frase preserva

1. **Caminho atribuído, não gasto físico independente:** o prefixo comum é atribuído a cada condição k; somar todas as condições como execuções físicas independentes mudaria a medida.
2. **Contadores recebidos, não tokenizador histórico reconstruído:** não se sabe a segmentação concreta apenas a partir desses totais.
3. **Chamadas de LLM, não custo integral:** o instrumento não certifica consumo da construção do grafo, indexação, embeddings, consultas ou infraestrutura.
4. **Tokens não são palavras, preço ou latência:** não fazer conversão para dinheiro, tempo, energia ou FLOPs.
5. **Token de LLM não é termo lexical BM25:** a explicação anterior de separação lexical não torna esses dois contadores intercambiáveis.

## Estado da revisão

Aplicadas as instruções da skill científica e seus recursos obrigatórios: decomposição da definição externa e da medida própria, consulta primária, confronto com código real, recálculo/denominador e exame das conexões. O catálogo HTML orienta C02/C04, mas esta frente **não inspecionou renderizações novas**.

Os quatro exames locais de preparação/suporte/escopo/limites têm evidência no JSON. A integração/regressão segue UNKNOWN porque a redação de produção não foi alterada. Não foi executado gate de aprovação científica do conjunto. A proposta e este parecer não substituem a revisão da fala/renderização efetivamente integrada.

