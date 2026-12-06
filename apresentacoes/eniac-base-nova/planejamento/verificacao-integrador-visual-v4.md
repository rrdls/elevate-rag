# Verificação independente do integrador visual v4

Resultado: **transporte mecânico conferido na versão exata; nenhum defeito material identificado nesse escopo**. Não é novo julgamento dos pixels nem aprovação científica ou da apresentação.

Revisor: `/root/html_method_evidence`; autor do pacote: `/root/html_skill_review_gate`. Skill `tlc-spec-driven` aplicada como verificação independente delimitada, com expectativa, execução e sensor.

## Versão conferida

- Helper: `e09bf98329653e0c384e92cd2ba379ee1498bfac6e7578c8543a8f8534802340`.
- Testes: `a7f9d9765e56c425e764e6c6808e16e6a7529823935151b4e1016d5e35336dc0`.
- Candidato: `e2d81d54b2f1578217f325c8eef374d54b8709536600ffccfb6bd5b24893bb43`.
- Recibo de execução: `9fcff443fa7ea6b71402b0e5cb26ddd8df7447148840beccd0a9b7a382650020`.
- Canônico antes e depois: `7bdfe45d489f3154cdbd9e92c2a8464fab9ab430625820cc91d2e59a5350a7ee` — preservado.

Os arquivos estão em [integracao-visual-v4](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/integracao-visual-v4). Foram lidos integralmente helper/testes. **Não executei aplicação nem repreparei a proposta existente.**

## Transporte e proveniência

Conferi os 545 objetos do candidato: somente os **360 pares T*/V*** são substituídos; os **185 C*/G*** mantêm exatamente os bytes de seus objetos originais. Os demais campos fora de `judgments` permanecem iguais.

A reconstrução `spliceCandidate(original, pares)` resultou nos bytes exatos do candidato. A leitura independente de cada ponteiro de origem confirmou unidade/critério, estado, razão literal e hash da razão dos 360 pares:

| Origem | Pares |
| --- | ---: |
| base | 318 |
| repair1 | 21 |
| repair2 | 16 |
| supplement | 5 |

Foram conferidos os **283 hashes de source_snapshot**, além das evidências de cada par e dos recibos. Não se usou igualdade de ID de tela como substituto de bytes. A aplicação pelo coordenador continua condicionada ao SHA explícito do candidato e ao canônico inalterado.

## Testes e discriminação

A suite atual passou: **6/6 testes, zero falhas ou saltos**. Referências diretas: `test-helper.mjs:12–16,19–26,29–47,50–61`; código de seleção/validação em `helper.mjs:24–64`, confronto de origem em `:145–163`.

Contraexemplos independentes rejeitaram adulteração de bytes contra SHA esperado, par ausente, duplicado, transposição para C01/G01, troca de unidade sem origem correspondente e sobrescrita de alvo ocupado. Dez premissas foram retiradas individualmente e produziram UNKNOWN no critério pertinente.

O sensor alterou **somente cópias scratch** do helper/testes:

| Mutação comportamental | Resultado |
| --- | --- |
| Ignorar premissas ausentes e manter PASS | Morta: testes 4 e 5 falharam. |
| Promover C01 no resultado de spliceCandidate | Morta: teste 6 falhou. |
| Usar base inclusive nos pares visuais modificados | Morta: teste 1 falhou. |

São falhas de asserção esperadas; não erros de importação ou sintaxe. Nenhum mutante sobrevivente nesse lote. Expressões e saídas relevantes estão no [JSON](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/verificacao-integrador-visual-v4.json).

## Gate e limite

Executei novamente o gate real sobre o candidato exato. Resultado: **REJECTED_RECORD**, exit 1, **360 PASS e 185 UNKNOWN**, 555 erros, todos limitados às três exigências dos pares C*/G* pendentes. O relatório gerado em scratch tem o mesmo hash do [gate durável](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/integracao-visual-v4/candidato/gate-diagnostico.json): `5fc6a33ed68987263814cc22c3dd8ccd2ea502878f5e9854350a4a8d8c3ffc47`.

A rejeição global esperada não foi chamada de defeito do transporte nem convertida em aprovação. O mérito das decisões visuais e das cinco decisões complementares não foi refeito; ciência, C01 e conjunto continuam fora deste parecer.

Nenhum helper, teste de produção, canônico, slide, dado ou Git foi alterado. Somente estes dois pareceres foram escritos no projeto. A frente de atribuição 23–45 será retomada.

