# Cobertura do artigo — rechecagem localizada v3

As três lacunas materiais A30/A32/A45 agora têm destino explícito nas falas. As escolhas A07/A36 podem ser encerradas como sínteses proporcionais, com as justificativas abaixo. **Este parecer não aprova cientificamente o roteiro inteiro nem o PDF.**

Revisor: `/root/html_article_coverage`, distinto do autor das alterações. Snapshot: `2026-10-18T02:22:58.514Z`. A matriz v2 permanece histórica, sem sobrescrita. O [JSON correspondente](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/cobertura-artigo-45-v3.json) contém proposições, âncoras, critérios e hashes.

## Versão e escopo realmente examinados

- Artigo: `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d`.
- Roteiro atual: `335d2e17d78cb905ddab5576b6c1f6c2536712dae94cb5d47268541bf2fa2c6d`.
- Conteúdo compilado: `4a1cc794c9843a66171cdae3101f14c75cb4b0ae414890c6801f732df5486ee2`.
- Resultados: `341df51c713987c1687b6c8395429782971451af9668d652413962b9b70cdd76`.

A comparação direta dos 45 objetos do conteúdo compilado com o snapshot da v2 encontrou alterações **somente em `notes` das telas 29 e 39**. Os demais 43 objetos e as linhas projetadas dessas duas telas permanecem iguais. Conferi a correspondência literal das novas falas com o Markdown; não inferi conformidade só porque houve compilação.

Contextos relidos: 8–9, 21, 28–31, 35–41. Foram confrontadas as passagens pertinentes do artigo e as funções de normalização, recepção final e filtragem dos códigos. Público desta revisão: cientistas da Computação, sem pressupor conhecimento de Engenharia Civil/SINAPI. Nenhum resultado posterior da dissertação serviu de prova para resultado do artigo.

## A32 — normalização e exemplo 100 MM

**Disposição: lacuna de cobertura resolvida na fala 29.**

Trecho atual:

> Antes da comparação, normalizamos rótulos textuais para maiúsculas, removemos diacríticos e reduzimos sequências de espaços a um; nos valores de atributos, também retiramos os espaços internos. Assim, os valores 100 MM e 100MM têm a mesma forma normalizada.

O [artigo, linha 151](/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.tex:151) descreve exatamente essas duas operações. O [avaliador, linhas 18–32](/home/rrdls/eqm-code-renato-ramos/src/evaluation_kg/metrics.py:18) distingue `_normalize` e `_normalize_attribute_value`.

Executei diretamente as funções, sem chamar modelos nem repetir o experimento:

| Entrada | Rótulo normalizado | Valor de atributo normalizado |
| --- | --- | --- |
| 100 MM | 100 MM | 100MM |
| 100MM | 100MM | 100MM |
| dimensão   nominal, com espaços externos | DIMENSAO NOMINAL | DIMENSAONOMINAL |

Comparar `DIMENSAO_NOMINAL=100 MM` com `DIMENSAO_NOMINAL=100MM` produziu TP = 1, FP = FN = 0 e F1 = 1 no teste local. Não é um resultado novo do benchmark.

O contexto deixa claro que a remoção de espaços internos é dos **valores de atributos**, não de todo rótulo e não da descrição antes de recuperar serviços. A preparação vem em 29, antes das métricas em 30–31 e dos resultados de atributos em 35. Não implica equivalência técnica entre serviços.

Critérios localizados: slides C01/C02; suporte ao exame científico F01/F06/F12/F16/F17/F19/S02. O exemplo trabalhado é suficiente para a transformação em questão.

## A30 — protocolo relatado não é controle uniforme

**Disposição: lacuna de cobertura resolvida com qualificação de implementação.**

A fala 29 agora inclui:

> Solicitamos saídas estruturadas quando o modelo e o provedor oferecem suporte.

> No protocolo relatado, falhas de estrutura, respostas indisponíveis e rótulos inválidos são condições não resolvidas; isso não significa que todas as recepções executem os mesmos controles de validade.

São destinos explícitos para os detalhes da [configuração publicada, linha 144](/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.tex:144). A condicional de suporte foi preservada. A formulação é relato do protocolo; não afirma ter demonstrado uma implementação uniforme para cada provedor e tipo de falha.

A qualificação posterior e a remissão à tela 21 são materiais:

> Mesmas entradas e limite final não significam pós-controles idênticos: como vimos na tela 21, o híbrido também confere pertencimento à lista, deduplica códigos e recupera as descrições oficiais, enquanto a recepção da proposta limita a quantidade.

Confronto direto:

- No [comparador, `_selected_candidates`](/home/rrdls/eqm-code-renato-ramos/src/semantic_baseline/pipeline.py:181), códigos vazios, repetidos ou fora do índice de candidatos são descartados; o registro selecionado vem desse índice. A descrição oficial é recuperada do candidato.
- Na [proposta, modelo/recepção final](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:404), há limite de quantidade e corte da lista. A [desambiguação global](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:2184) termina nessa recepção, sem conferir pertencimento dos códigos.
- A [invocação estruturada](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:333) registra erro quando há gravador e relança exceções. Isso não autoriza inventar um sinalizador universal de “não resolvido” para todos os caminhos.
- Há controles intermediários específicos, como o [filtro de classes](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:1072); isso também não prova validação integral uniforme.

Portanto, a proposição forte do artigo sobre códigos fora da lista não foi reintroduzida como garantia da proposta. A fala diz que vazios/não resolvidos são erros finais, sem confundir formato válido com correção técnica. Não reexecutei todos os backends, erros históricos ou mecanismos de tentativa nesta rodada.

Critérios localizados: slides C01/C03; suporte ao exame científico F01/F05/F06/F16/F17/F20/D06. A conexão 21 → 29 foi reexaminada bilateralmente.

## A45 — descrição curta e evidência lexical

**Disposição: lacuna de cobertura resolvida na fala 39.**

Trecho atual:

> No benchmark, as descrições de planilha frequentemente são curtas e reúnem termos relevantes em um item. Esse formato pode favorecer a busca híbrida quando o serviço correto compartilha termos explícitos com a entrada e se permite uma lista candidata maior; é uma possibilidade discutida, não um efeito causal isolado por esta comparação.

A [discussão do artigo, linha 259](/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.tex:259) contém a caracterização e ambas as condições: termos explícitos compartilhados e lista candidata maior. A fala mantém “pode” e limita a observação ao benchmark; não afirma que o efeito foi isolado causalmente.

A conexão 39 → 40 continua coerente: narrativas longas podem distribuir evidência, mas uma vantagem nesse cenário **ainda exige outro desenho de avaliação**. Em 41, a conclusão continua restrita aos seis pares observados e ao recorte avaliado, sem apresentar novo experimento.

Critérios localizados: slides C01/C02; suporte ao exame científico F05/F06/F08/F10/F11/F17/S04. Não foi atribuída à dissertação uma evidência experimental adicional publicada no artigo.

## A07 — síntese de literatura, não catálogo exaustivo

**Disposição: síntese não exaustiva justificada para a apresentação.**

O [artigo, linhas 57–63](/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.tex:57) reúne várias famílias e exemplos. As telas 8–9 preservam sua função argumentativa: situar tarefas/saídas de custos e usos de KG+LLM antes de identificar o recorte da proposta.

Product matching/Stellmacher é um terceiro exemplo da família já representada por ativos e consulta de edificações. Sua ausência da fala não elimina método, resultado, limitação ou conclusão próprios do artigo. A apresentação não precisa reproduzir cada item bibliográfico para cobrir esse movimento de posicionamento.

Essa escolha é proporcional porque as falas atuais não alegam revisão exaustiva, exclusividade universal da proposta nem superioridade numérica entre estudos; 8 limita a generalização sobre trabalhos anteriores, e 9 distingue as tarefas sem comparar seus desempenhos.

**Limite:** não revalidei aqui o suporte primário de cada atribuição das telas 8–9 nem consultei novamente Stellmacher. A escolha de síntese não significa que essa obra foi lida, que não teria algo material a acrescentar ou que a revisão bibliográfica integral foi aprovada. Se surgir uma comparação específica com product matching, sua fonte primária deverá ser consultada.

## A36 — diagnósticos coletados versus resultados apresentados

**Disposição: síntese dos diagnósticos operacionais justificada.**

O artigo lista campos coletados nas [linhas 140 e 159](/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.tex:159): tamanho de candidatos, taxas, chamadas, tokens, tempo e saídas não resolvidas/vazias. Os campos apenas listados não têm todos uma tabela própria de resultados publicados.

As telas preservam o trade-off e os diagnósticos desenvolvidos no artigo: chamadas/tokens em 36, vazios em 37 e rastreabilidade em 38. Limite de candidatos e qualidade de recuperação aparecem em 29/33, sem transformar essas medidas em equivalentes das taxas operacionais mencionadas.

Não enumerar todo campo de log é uma síntese legítima porque não se alega apresentar cada indicador coletado e não há resultado numérico publicado desses campos sendo ocultado nesta comparação. Não se deve inventar números para “completar” a lista.

**Limite:** não foi recontada a existência de cada campo em todos os registros. A síntese não autoriza alegar latência, preço, todas as taxas ou eficiência integral; a fala 36 explicitamente diz que os indicadores não medem preço, tempo de resposta nem implantação.

## Execução e fronteira da conclusão

Foram relidas as duas skills e seus recursos obrigatórios. A projeção temporária fiel das falas completas 29/39 passou pelo `scan` científico: saída 0, nenhuma falha automática, três alertas lexicais e 45 unidades do parser — **não 45 slides reavaliados cientificamente**. Os alertas “isso”, “todos” e “relevantes” foram confrontados com antecedentes/condições e discriminados no JSON.

O `gate` temporário retornou `REJECTED` (saída 1), pois o template científico continuou com julgamentos `UNKNOWN`, contrato incompleto e sem seus 601 pares preenchidos. Não foi adulterado para gerar aceite. Esse diagnóstico localizado não substitui o registro canônico nem certifica as falas completas por todos os critérios.

Há fundamento localizado para encerrar as **cinco pendências de cobertura** desta rodada: três detalhes agora explícitos e duas escolhas de síntese justificadas. Não há fundamento para declarar aprovados todos os demais critérios do roteiro, G01/G02 integrais, ciência original, versão visual ou PDF.

O novo PDF permanece `UNKNOWN` até inspeção real da nova exportação. O coordenador deve integrar estas disposições e executar os gates atuais do conjunto. Nenhum download do usuário é necessário para estes cinco diagnósticos locais.

Nenhum roteiro, app, dado, registro canônico ou Git foi alterado. Somente este parecer e seu JSON foram criados. A versão v2 foi preservada.

