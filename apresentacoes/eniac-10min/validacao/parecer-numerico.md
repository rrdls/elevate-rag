# Parecer numérico para a apresentação ENIAC de dez minutos

Responsável: agente revisor `/root/conferir_numeros_eniac`, sob coordenação de `/root`. Data da recontagem integral: 15 de outubro de 2026, 21:49:35 UTC. Natureza: conferência localizada de evidências próprias, não revisão por pares, nova inferência experimental ou aprovação dos slides.

## Contrato e execução

Operação: confronto de números, definições e limites do artigo com a dissertação revisada e os artefatos computacionais preservados. Idioma: português. Público de destino da apresentação: participantes do ENIAC, sem pressupor conhecimento de Engenharia Civil ou do SINAPI. Finalidade: fornecer ao coordenador números rastreáveis para uma apresentação do artigo de dez minutos, com cinco minutos adicionais para perguntas. O artigo é a fonte principal; a dissertação esclarece o protocolo e limitações, sem substituir silenciosamente seu escopo.

Foram lidos integralmente `.agents/skills/write-scientific-text/SKILL.md` e os recursos obrigatórios `criteria.json`, `review-protocol.md`, `draft-source-workflow.md`, `evidence-and-reporting.md` e `attribution-and-references.md`, além de `perfil-escrita.json`. O foco desta delegação foi F01/F05/F06/F09/F10/F11/F17/F19/F20, D02/D05/D06/D08 e O03/O04; não se certifica a totalidade dos textos-fonte nem slides ainda inexistentes.

Fontes permitidas consultadas: o artigo nominal abaixo; os capítulos atuais C6/C7 da nova dissertação; o padrão de referência, as entradas consolidadas e o grafo local; os resultados JSON das doze condições; o código do avaliador, do coletor e das transformações finais; o auxiliar nominal de recontagem já existente. Não foram consultados dissertação antiga/qualificação, planos antigos excluídos, `.env`, credenciais ou READMEs como evidência do funcionamento. Não houve chamadas a modelos ou servidores, nem alterações de dados, código, manuscritos, aplicativo, registro canônico ou Git. O único arquivo escrito por esta delegação é este parecer.

O fluxo executado compreendeu contrato, identificação dos trechos sob análise, confronto inicial, localização das fontes próprias, recontagem/validação e delimitação final do parecer. Não foi criado nem encerrado um gate de slides; a revisão e o gate da representação efetivamente entregue continuam sob responsabilidade da coordenação.

## Identidade dos materiais

| Material | SHA-256 conferido |
| --- | --- |
| `artefatos-artigo/template-latex/sbc-template.tex` | `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d` |
| `dissertacao-nova-versao-template-ufsc/textos/avaliacao-experimental.tex` | `3947b887444d753c7beefae2430dfd317c09d83f850fdcff2e3a2b812a7b5672` |
| `dissertacao-nova-versao-template-ufsc/textos/resultados-discussao.tex` | `540a1baf6e345ee4fdf36edae38b9de95a9c734d1cc3c9a2b2e6081ee05dcaa9` |
| `src/evaluation_kg/evaluator.py` | `f3f70757b1292190bc03bb7ad42a3dedfd9f3102ba113cf10092f01c09135a59` |
| `src/evaluation_kg/metrics.py` | `3ad1e210598de0b12a97db003890326468e55e803e70ec36b3d75a21127db8ef` |
| `data/consolidated/gold/dataset_gold.json` | `acb6a34214d3e1fa6ef04b84f839fd30991219c3c0b68787e8be743465cb5c37` |

Os três primeiros hashes foram reconferidos imediatamente antes da gravação deste parecer. Alterações posteriores exigem reexame das afirmações afetadas; este arquivo não transfere aprovação para outra versão.

## Cálculos efetivamente executados

1. Inspeção do corpo de `dissertacao-nova-versao-template-ufsc/validacao/resultados-discussao-mecanismos/recontar_quantitativo_v5.py` para confirmar a natureza de leitura. Execução de sua função `main()` por `runpy.run_path(..., run_name="numbers_readonly")`, utilizando `.venv/bin/python`, sem executar o bloco de linha de comando nem escrever sua saída em dados de produção.
2. O auxiliar carrega somente definições de funções de `metrics.py` e `evaluator.py` via AST, reavalia os arquivos existentes e confronta os indicadores com um cálculo independente da interseção entre códigos preditos/candidatos e referência. Compara entrada e referência preservadas, estados, tamanho das listas, códigos finais fora da lista e resumos recalculados com os salvos. A leitura de RDF conta o recorte e verifica a presença dos códigos de referência.
3. Resultado retornado: `operation=READ_ONLY_REANALYSIS_NOT_NEW_EXPERIMENT`, `inventory_count=4248`, `issues=[]`, 354 registros `status=success` por condição, `summary_equal_saved=true` nas doze condições, 3.174 serviços no recorte, 332 códigos distintos de referência e `missing_gold_codes=[]`.
4. Em uma segunda conferência direta dos JSONs, foram somados `token_usage.call_count` e `token_usage.totals.total_tokens` por condição, dividindo por 354. Foram também contados os nomes de etapas em `token_usage.calls`. Esses totais reproduzem as médias publicadas; não se reexecutou o aplicativo.
5. Os ganhos em pontos percentuais foram confrontados com a diferença entre os indicadores agregados do avaliador; a saída também informou a diferença direta entre números de acertos dividida por 354. Por exemplo, Gemini com `k=15`: `(342−292)/354×100=14,1242937853` pp, exibido como 14,12 pp; Gemini com `k=5`: `(337−221)/354×100=32,7683615819` pp, exibido como 32,77 pp.

O auxiliar executou ainda suas verificações sintéticas preexistentes de presença/ausência de saída e das diferenças de pós-processamento, sem inferências ou dados novos. Esses testes são de interpretação do código, não resultados experimentais adicionais.

## Resultado central: números coincidentes

As seis linhas quantitativas centrais do artigo e da dissertação coincidem. Todos os percentuais abaixo têm `N=354`; `K=3` limita a saída final e `k` limita os candidatos apresentados à decisão.

| Modelo | k | Hit@3 grafo | Hit@3 híbrido | Ganho (pp) | Candidate Recall grafo | Candidate Recall híbrido |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-5.4 nano | 5 | 86,72% | 61,86% | 24,86 | 87,01% | 62,71% |
| GPT-5.4 nano | 10 | 87,85% | 71,47% | 16,38 | 88,42% | 74,01% |
| GPT-5.4 nano | 15 | 87,85% | 77,12% | 10,73 | 88,42% | 82,77% |
| Gemini 3.1 Flash Lite | 5 | 95,20% | 62,43% | 32,77 | 96,05% | 62,99% |
| Gemini 3.1 Flash Lite | 10 | 96,33% | 72,60% | 23,73 | 96,89% | 73,73% |
| Gemini 3.1 Flash Lite | 15 | 96,61% | 82,49% | 14,12 | 97,46% | 83,05% |

Âncoras: artigo, linhas179–186, tabela `tab:final-performance`; C7, tabelas `tab:resultados-hit` e `tab:resultados-candidatos`; código em `src/evaluation_kg/evaluator.py:728–809` e agregação em `:974–1032`.

Acertos finais do grafo em GPT, na ordem `k=5,10,15`: 307, 311, 311; no híbrido: 219, 253, 273. Em Gemini: 337, 341, 342; no híbrido: 221, 257, 292. Acertos de candidatos correspondentes: GPT grafo 308, 313, 313 e híbrido 222, 262, 293; Gemini grafo 340, 343, 345 e híbrido 223, 261, 294.

Na melhor condição, Gemini com `k=15`, há **342/354** descrições com algum código aceitável na saída e **345/354** com algum código aceitável entre os candidatos. Três descrições com alvo disponível não preservam um alvo na resposta, diferença de 0,85 ponto percentual após o arredondamento utilizado. No híbrido dessa condição, os valores são 292 e 294.

## População, referência e catálogo

- As sete fontes produzem 813 descrições; a consolidação produz 683 descrições únicas, retirando 130 ocorrências excedentes, não 130 grupos de duplicação.
- Dentre as 683 entradas, 354 possuem referência com códigos aceitáveis e 329 têm `gold_items=[]`. A união das referências elegíveis contém 332 códigos distintos.
- O recorte local INHI/INEL tem 3.174 serviços: 2.343 em INHI e 831 em INEL. Todos os 332 códigos aceitáveis pertencem a ele. O grafo completo local tem 9.888 serviços; portanto, não rotular 3.174 como tamanho do catálogo SINAPI completo.
- As doze condições são o cruzamento de dois métodos, dois modelos e três limites de candidatos, não doze repetições independentes de uma condição.
- A proveniência inclui três agrupamentos de projetos. Há 137 associações com a creche, 116 com o CEU e 148 com a UBS: 401 associações, não 401 descrições distintas, pois algumas descrições consolidadas têm mais de uma origem.

Âncoras: artigo, linhas85 e114–122; C6, linhas47–74 e134; arquivos `data/consolidated/gold/dataset_gold.json`, `data/consolidated/chunks/consolidated-all.jsonl` e `src/sinapi_graphdb/kg/sinapi_kg.ttl`.

Não é autorizado chamar as 329 entradas de negativos corretamente rejeitados: o protocolo não avalia essa capacidade. Segundo o relato preservado do autor, as entradas vazias correspondem a serviços considerados incompatíveis, mas o arquivo não contém justificativas individuais que permitam distribuir os motivos. A formulação do artigo enumera motivos possíveis; ela não fornece evidência individual de cada exclusão. A contagem do grafo local também não comprova retrospectivamente a identidade integral dos servidores consultados em 2026.

## Consumo operacional

| Modelo | k | Tokens totais grafo | Tokens totais híbrido | Média grafo | Média híbrido | Razão grafo/híbrido |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT | 5 | 5.154.651 | 1.033.565 | 14.561,16 | 2.919,68 | 4,99 |
| GPT | 10 | 5.722.310 | 1.760.633 | 16.164,72 | 4.973,54 | 3,25 |
| GPT | 15 | 6.172.795 | 2.482.585 | 17.437,27 | 7.012,95 | 2,49 |
| Gemini | 5 | 5.704.032 | 1.008.582 | 16.113,08 | 2.849,10 | 5,66 |
| Gemini | 10 | 6.308.493 | 1.801.340 | 17.820,60 | 5.088,53 | 3,50 |
| Gemini | 15 | 6.875.714 | 2.608.078 | 19.422,92 | 7.367,45 | 2,64 |

Médias por descrição com 354 registros de uso em cada condição. As razões usam os totais inteiros, não a divisão de médias previamente reduzidas a milhares. Os números abreviados do artigo são coerentes com essas médias, mas podem não reproduzir as razões se o leitor calcular sobre os valores já arredondados.

Chamadas atribuídas por configuração: GPT, 2.234/354 = 6,31; Gemini, 2.248/354 = 6,35; híbrido, 354/354 = 1,00. São médias arredondadas, não número fixo de invocações por descrição nem sete chamadas obrigatórias por haver sete etapas.

A decomposição do grafo em GPT é 354 retornos de classe, 350 de grupo, 350 de caderno, 344 de componente, 495 de atributos e 341 de desambiguação. Em Gemini: 354, 354, 352, 352, 484 e 352. O híbrido registra 354 retornos de `llm_rerank` por condição.

Âncoras: artigo, linhas223–253 e tabela `tab:cost-tradeoff`; C7, seção `sec:resultados-consumo`; `src/chain_kg/pipeline.py:160–246` e `:3319–3389`; agregação em `src/evaluation_kg/evaluator.py:835–910`.

O contador registra retornos `on_llm_end`, não comprova contar todas as tentativas físicas que falharam antes desse retorno. O executor copia o prefixo compartilhado para cada variante de `k`: somar as três variantes como execuções independentes conta esse prefixo mais de uma vez. Os tokens não são custo monetário, comparação de latência ou custo integral de implantação; não incluem construção do índice/embeddings como chamadas ao LLM. Diminuir a razão entre métodos ao aumentar `k` não significa diminuir o consumo da proposta: suas médias aumentam.

## Simplificações ou divergências que exigem cuidado na apresentação

1. **Comparação de sistemas completos, não efeito causal isolado do grafo.** O artigo, linha168, afirma que a comparação isola a estratégia. C6, linhas178–182, explicita diferenças no contexto final e nos controles pós-resposta. É defensável dizer que o conjunto, recorte, modelo, `k`, `K` e núcleo de regras são comuns; não que todos os controles finais sejam idênticos ou que cada ganho seja causalmente atribuível a uma restrição isolada.
2. **A garantia de pertencimento da saída não é idêntica entre métodos.** O artigo, linha144, descreve códigos finais fora da lista como não resolvidos. A proposta, em `_coerce_disambiguation_result`, limita a quantidade, mas não aplica o mesmo teste de pertencimento/deduplicação de `_selected_candidates` do híbrido. Nos 4.248 registros examinados, nenhum código final ficou fora da lista fornecida; isso é uma observação do conjunto, não garantia da transformação implementada. Âncoras: `src/chain_kg/pipeline.py:417`; `src/semantic_baseline/pipeline.py:173–215`; C6, linhas180–182.
3. **Multiplicidade da anotação.** O artigo, linhas120–122, descreve possibilidades de múltiplos grupos, cadernos e componentes. Nos dados avaliados, classe, grupo e caderno são escalares e há um componente normalizado por entrada; alternativas efetivas aparecem nos códigos finais, de um a nove por entrada. C6, linhas70–74, delimita formato e ocorrência. Na fala, explicar alternativas de código sem prometer multiplicidade anotada em todos os níveis.
4. **Atributos: diagnóstico marginal não é explicação causal de todo erro final.** A tabela intermediária do artigo identifica F1 de atributos de 91,32% em 348 descrições e 93,22% no subconjunto condicionado de 325. Esse subconjunto é definido pelo componente normalizado top-1 correto; o atributo comparado continua sendo o campo resumido, que pode provir de outro ramo. As etapas usam métricas e subconjuntos distintos, não percentuais de caminhos completos em uma sequência obrigatoriamente decrescente. O diagnóstico conjunto posterior de C7 é uma reanálise mais detalhada; não rotular seus números novos como tabela originalmente reportada no artigo.
5. **Hit@3 e Candidate Recall são existenciais.** Um único código aceitável basta para o acerto. Não significam correção de todos os códigos retornados, recuperação de todos os alvos ou acerto de um orçamento completo. Âncoras: artigo, linhas151–157; C6, linhas234–252; código `evaluator.py:728–809`.
6. **A vantagem agregada não domina cada entrada.** Na melhor condição há 282 acertos de ambos, 60 somente do grafo, dez somente do híbrido e dois de nenhum. Sem repetições independentes ou inferência estatística aplicada, os ganhos são descritivos das condições preservadas, não evidência de significância ou generalização irrestrita. Âncora: C7, tabela `tab:resultados-pareamento` e parágrafos subsequentes.
7. **Rastreabilidade proporcional.** Os traces permitem inspecionar decisões e candidatos preservados. Não expõem raciocínio interno do LLM nem constituem certificação técnica de orçamento. Evitar converter a expressão do artigo “accuracy–cost trade-off” em custo financeiro calculado ou “buy auditability” em comprovação econômica/institucional.
8. **Referência própria assistida, não validação independente.** O usuário informou ser engenheiro civil e ter conferido sugestões de IA recorrendo ao grafo e aos documentos SINAPI. C6, linhas94–96, preserva esse relato; não há segundo anotador independente ou medida de concordância documentada. A dissertação esclarece essa fronteira mais explicitamente que a síntese do artigo.

## Afiliações informadas pelo autor

Informação de autoria recebida diretamente do usuário e reiterada pela coordenação: Renato Ramos e Renato Fileto são da UFSC; Diego Calvetti é da Pontificia Universidad Católica de Chile. Essa confirmação não foi inferida da anonimização do artigo e não autoriza inventar departamentos, cargos ou contribuições individuais.

## Handoff e pendências

Não foi encontrada divergência nos seis pares de percentuais centrais, ganhos, população e médias de consumo examinados. Não há download externo necessário para essa conferência própria. As diferenças de força metodológica acima devem orientar a redação dos slides e da fala. A apresentação pode aproveitar as explicações mais precisas da dissertação, mantendo o artigo como objeto e identificando eventual reanálise adicional.

Permanecem fora deste parecer: seleção narrativa final; revisão integral de cada afirmação dos slides e notas; verificação bibliográfica de fatos externos eventualmente acrescentados; renderização, legibilidade e fidelidade dos diagramas; ensaio de dez minutos; integração canônica e gate da versão atual entregue. **Nenhum slide é aprovado por este parecer.**
