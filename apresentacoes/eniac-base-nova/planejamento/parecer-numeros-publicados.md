# Conferência numérica dos resultados publicados

Data: 17 de outubro de 2026. Revisor: `/root/html_article_coverage`.

Resultado: todos os valores numéricos das três tabelas do artigo e todas as contagens de ausência de resposta explicitamente publicadas coincidem com a recontagem dos registros preservados. Há qualificações importantes sobre o significado das métricas, dos subconjuntos e da classificação de classe, descritas adiante. Esta é uma conferência numérica de registros existentes, não uma nova execução experimental nem aprovação científica integral do deck. [Registro completo da recontagem](parecer-numeros-publicados.json).

## Escopo, evidência e procedimento

Foram relidos 4.248 arquivos de resultado: 12 condições, com 354 descrições em cada uma, cobrindo duas estratégias, dois modelos e `k=5,10,15`; os 354 identificadores e os respectivos registros gold são idênticos entre condições. Todos os arquivos examinados têm `status=success`, um item gold e um produto no resultado da vinculação. [Inventário e condições](parecer-numeros-publicados.json).

O [artigo consultado](../../../artefatos-artigo/template-latex/sbc-template.tex) tem SHA-256 `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d`; as tabelas foram extraídas desse arquivo, e não copiadas de um gráfico anterior. Os caminhos das 12 condições foram localizados pelo registro de análise anterior, mas seus resumos e resultados individuais foram abertos e recalculados nesta rodada. Os 12 hashes dos resumos ainda coincidem com os preservados naquela análise. [Proveniência e hashes](parecer-numeros-publicados.json).

Hit, presença de alvo nos candidatos, tokens, chamadas e ausência de resposta foram contados diretamente dos arquivos brutos. As métricas intermediárias foram recalculadas em modo somente leitura com `evaluate_single` e `_build_summary` do avaliador atual e confrontadas com o resumo preservado; todos os campos comparados coincidiram. Os hashes do avaliador, dos auxiliares, do script de recontagem e de cada arquivo individual estão no JSON, incluindo o texto do script para reprodução. [Registro da operação](parecer-numeros-publicados.json), [avaliador](../../../src/evaluation_kg/evaluator.py).

Nenhum dado ou resultado original foi alterado; os hashes de todos os 4.248 arquivos foram conferidos novamente após o cálculo. Não se usou o capítulo de resultados da dissertação como prova dos resultados do artigo. Esta conferência não reanota os códigos gold, não estabelece independência entre essas observações e não congela retroativamente o software ou o servidor histórico. [Integridade e limites](parecer-numeros-publicados.json).

## 1. Tabela de desempenho final e recuperação

Em todas as linhas, o denominador é 354. `Acertos` conta descrições com ao menos um código final no conjunto aceitável; `Recuperados` conta descrições com ao menos um código aceitável entre os até `k` candidatos, antes da decisão final. A diferença é em pontos percentuais e foi calculada com as contagens, antes do arredondamento. [Artigo, definições](../../../artefatos-artigo/template-latex/sbc-template.tex:151), [recontagem direta](parecer-numeros-publicados.json).

| Modelo | k | Acertos KG / Base | Hit@3 KG / Base (%) | Δ pp | Recuperados KG / Base | Recall@k KG / Base (%) |
| --- | ---: | --- | --- | ---: | --- | --- |
| GPT-5.4-nano | 5 | 307 / 219 | 86,72 / 61,86 | 24,86 | 308 / 222 | 87,01 / 62,71 |
| GPT-5.4-nano | 10 | 311 / 253 | 87,85 / 71,47 | 16,38 | 313 / 262 | 88,42 / 74,01 |
| GPT-5.4-nano | 15 | 311 / 273 | 87,85 / 77,12 | 10,73 | 313 / 293 | 88,42 / 82,77 |
| Gemini-3.1-flash-lite | 5 | 337 / 221 | 95,20 / 62,43 | 32,77 | 340 / 223 | 96,05 / 62,99 |
| Gemini-3.1-flash-lite | 10 | 341 / 257 | 96,33 / 72,60 | 23,73 | 343 / 261 | 96,89 / 73,73 |
| Gemini-3.1-flash-lite | 15 | 342 / 292 | 96,61 / 82,49 | 14,12 | 345 / 294 | 97,46 / 83,05 |

Confronto: todas as 30 células de percentuais/diferenças da Tabela 1 do artigo coincidem com os valores recalculados. Os 332 códigos-alvo distintos também foram recontados a partir dos golds contidos nos resultados, com a mesma quantidade em cada condição. [Tabela 1 publicada](../../../artefatos-artigo/template-latex/sbc-template.tex:181), [JSON: `table1` e `conditions`](parecer-numeros-publicados.json).

O melhor Hit@3 absoluto da proposta, 96,61%, e o maior ganho comparativo, 32,77 pp, pertencem a configurações diferentes; evitar usar “melhor resultado” sem nomear a dimensão. [Tabela 1 e recontagem](parecer-numeros-publicados.json).

## 2. Tabela de diagnóstico por etapas

Todos os valores abaixo pertencem à configuração Gemini-3.1-flash-lite com `k=15`; correspondem às métricas do avaliador atual recalculadas nos registros dessa condição e coincidem com o resumo preservado e com a Tabela 2 do artigo. [Artigo, Tabela 2](../../../artefatos-artigo/template-latex/sbc-template.tex:197), [JSON: `table2` e `stage_detail`](parecer-numeros-publicados.json).

| Etapa | Métrica | n | Publicado e recalculado (%) |
| --- | --- | ---: | ---: |
| Classe SINAPI | F1 da lista, média por descrição | 354 | 99,72 |
| Grupo funcional | Hit | 354 | 98,87 |
| Documentação | Hit | 354 | 97,74 |
| Componente | Hit | 354 | 98,31 |
| Atributos | F1, média por descrição com atributos gold | 348 | 91,32 |
| Atributos após componente top-1 correto | F1 no subconjunto elegível | 325 | 93,22 |
| Recuperação no grafo | Candidate Recall@15 | 354 | 97,46 |
| Desambiguação final | Hit@3 | 354 | 96,61 |

### O que exatamente são n=348 e n=325

`n=348` inclui as descrições cujo multiconjunto de atributos de referência não está vazio, identificado por `tp+fn>0`; a inclusão não exige que a ramificação prevista esteja correta ou que haja qualquer atributo previsto. As seis descrições excluídas são os chunks `0240`, `0258`, `0415`, `0494`, `0607` e `0650`. Portanto, “casos com atributos na referência” é mais preciso que “casos com ramificações aplicáveis”. [Filtro do avaliador](../../../src/evaluation_kg/evaluator.py:1011), [IDs e cálculo](parecer-numeros-publicados.json).

`n=325` exige simultaneamente atributos gold e `component_top1.f1 == 1.0`; a seleção top-1 considera a primeira opção de componente da saída do produto. Não é o subconjunto definido simplesmente por haver algum componente aceitável entre todas as opções, nem o denominador 354 da taxa Hit de componentes. [Seleção top-1](../../../src/evaluation_kg/evaluator.py:201), [condicionamento do subconjunto](../../../src/evaluation_kg/evaluator.py:1014), [IDs elegíveis](parecer-numeros-publicados.json).

O F1 de atributos é calculado por descrição, com comparação de multiconjuntos de valores para cada chave, e depois recebe média macro entre as descrições elegíveis. Essa média é 0,9132204023 antes do arredondamento do resumo para 0,9132; no subconjunto top-1 correto, é 0,9322070769 antes do arredondamento para 0,9322. Isso não é o F1 micro calculado de uma única soma global de TP/FP/FN. [Cálculo de atributos](../../../src/evaluation_kg/evaluator.py:677), [agregação](../../../src/evaluation_kg/evaluator.py:1142), [valores recalculados](parecer-numeros-publicados.json).

Como verificação da distinção, somar os pares desses 348 casos produz TP=524, FP=40 e FN=49; o F1 micro correspondente seria aproximadamente 92,17%, diferente dos 91,32% publicados. Esse 92,17% é apenas diagnóstico desta recontagem, não resultado a adicionar à apresentação como se constasse do artigo. [JSON: campos `extraction_micro_*_NOT_PUBLISHED_METRIC`](parecer-numeros-publicados.json).

### Classe única: intenção versus saída observada

Três registros Gemini dessa condição, chunks `0235`, `0236` e `0237`, contêm duas classes na saída, `INEL` e `INHI`; por isso, o F1 de 99,72% da lista não é idêntico à métrica top-1 de classe, que resulta em 99,15%. O artigo descreve classe como seleção de rótulo único, mas a apresentação não deve afirmar que a recepção impõe uma garantia absoluta sem reconhecer essa fronteira observada. [Exemplo bruto 0235](../../../src/chain_kg/results/consolidated-gemini-3.1-flash-lite-chain-kg-graphdb-consolidated-spreadsheet-fgtop3-cadtop3-ctop3-distop3-reasoning-low-k15/consolidated-spreadsheet-chunk-0235.json), [métricas completas recalculadas](parecer-numeros-publicados.json), [formulação do artigo](../../../artefatos-artigo/template-latex/sbc-template.tex:98).

Não há divergência numérica na Tabela 2; há necessidade de precisão na explicação do que cada número mede. Como mistura F1/Hit e diferentes subconjuntos, a tabela não deve ser transformada em um funil cumulativo homogêneo de retenção. [Definições e denominadores recalculados](parecer-numeros-publicados.json).

## 3. Tabela de tokens e médias de chamadas

Os valores de tokens abaixo são médias por descrição, calculadas pela soma dos contadores preservados dividida por 354; as médias do artigo são apresentadas em milhares com uma casa decimal. As razões usam os totais não arredondados. Conferiram-se também a quantidade de chamadas com a extensão de `token_usage.calls` e os totais com a soma de tokens de cada chamada; todas as chamadas desses registros têm dados de uso. [JSON: `table3`, `conditions` e `methodology`](parecer-numeros-publicados.json).

| Modelo | k | Média Base (2 casas) | Média KG (2 casas) | Artigo Base / KG (mil) | Razão publicada e recalculada | Δ Hit@3 pp |
| --- | ---: | ---: | ---: | --- | ---: | ---: |
| GPT-5.4-nano | 5 | 2.919,68 | 14.561,16 | 2,9 / 14,6 | 4,99× | 24,86 |
| GPT-5.4-nano | 10 | 4.973,54 | 16.164,72 | 5,0 / 16,2 | 3,25× | 16,38 |
| GPT-5.4-nano | 15 | 7.012,95 | 17.437,27 | 7,0 / 17,4 | 2,49× | 10,73 |
| Gemini-3.1-flash-lite | 5 | 2.849,10 | 16.113,08 | 2,8 / 16,1 | 5,66× | 32,77 |
| Gemini-3.1-flash-lite | 10 | 5.088,53 | 17.820,60 | 5,1 / 17,8 | 3,50× | 23,73 |
| Gemini-3.1-flash-lite | 15 | 7.367,45 | 19.422,92 | 7,4 / 19,4 | 2,64× | 14,12 |

Todas as 24 células de valores/razões/diferenças da Tabela 3 coincidem após os arredondamentos usados no artigo. Por exemplo, Gemini `k=15` usa 6.875.714 / 2.608.078 = 2,636314558..., que arredonda para 2,64×. Não recalcular a razão dividindo somente 19,4 por 7,4, pois esses números já foram arredondados. [Tabela publicada](../../../artefatos-artigo/template-latex/sbc-template.tex:239), [totais brutos somados](parecer-numeros-publicados.json).

| Método/modelo | Chamadas somadas por condição | Descrições | Média não arredondada | Média publicada |
| --- | ---: | ---: | ---: | ---: |
| KG — GPT-5.4-nano | 2.234 | 354 | 6,310734... | 6,31 |
| KG — Gemini-3.1-flash-lite | 2.248 | 354 | 6,350282... | 6,35 |
| Baseline — ambos os modelos | 354 | 354 | 1 | 1 |

Essas contagens se repetem nos três valores de `k` de cada modelo/método; o artigo informa reaproveitamento das etapas anteriores à recuperação, que não dependem de `k`. Assim, os contadores de uma condição representam o caminho completo atribuído àquela condição, não autorização para somar três vezes o pré-processamento compartilhado e chamar o resultado de gasto físico total de toda a campanha. [Artigo, reuso](../../../artefatos-artigo/template-latex/sbc-template.tex:142), [contadores por condição](parecer-numeros-publicados.json).

Tokens e chamadas são os indicadores verificados aqui; não foram recalculados preços, latência ou custo integral de implantação. [Escopo da Tabela 3](../../../artefatos-artigo/template-latex/sbc-template.tex:226).

## 4. Ausência de resposta

Como há um único produto por descrição em todos os arquivos examinados, a recontagem de descrições sem código final coincide com o diagnóstico de ausência de resposta do avaliador. Todos os valores explicitamente fornecidos no artigo coincidem; os dois valores centrais do baseline não estão explicitados naquele parágrafo e foram obtidos dos arquivos originais. [Artigo, contagens](../../../artefatos-artigo/template-latex/sbc-template.tex:255), [contagem direta e diagnósticos](parecer-numeros-publicados.json).

| Método/modelo | k=5 | k=10 | k=15 | Origem do valor central |
| --- | ---: | ---: | ---: | --- |
| KG — GPT-5.4-nano | 27 | 23 | 24 | Publicado e recalculado |
| KG — Gemini-3.1-flash-lite | 7 | 5 | 6 | Publicado e recalculado |
| Baseline — GPT-5.4-nano | 53 | 40 | 40 | Recalculado dos registros; não explícito no parágrafo |
| Baseline — Gemini-3.1-flash-lite | 67 | 40 | 25 | Recalculado dos registros; não explícito no parágrafo |

Esses valores não são uma avaliação de rejeição correta de descrições sem serviço compatível: o conjunto aqui conferido exige referência não vazia. Não reinterpretar ausência de resposta como precisão de abstenção ou segurança fora do escopo. [Artigo, seleção e unidade de avaliação](../../../artefatos-artigo/template-latex/sbc-template.tex:118).

## Disposição para o roteiro

- Pode usar os valores das três tabelas como conferidos contra os registros preservados, com as condições e denominadores acima.
- Para atributos, escrever “média de F1 por descrição com atributos na referência”; para o subconjunto, especificar componente top-1 correto.
- Não chamar o F1 de classe de acurácia top-1; não prometer exclusividade programática de classe diante das três saídas multirrótulo observadas.
- Se os valores de ausência de resposta `k=10` do baseline forem incluídos, identificar que são detalhamento dos registros preservados, não uma nova amostra ou um valor explicitamente tabelado no artigo.
- Não transformar este parecer em aprovação de todo o roteiro ou em verificação independente da anotação. A conferência da prosa, dos diagramas e de suas conexões permanece com o registro canônico da versão nova.
