# PDF × navegador — adendo v3, páginas 1–21

As ressalvas de 11/14/16 foram ampliadas corretamente. As páginas 14/16 não têm falha nos quatro critérios examinados. **Resta uma regressão V02 em 11: os predicados do SVG caíram para 21,7133 px efetivos**, abaixo do mínimo de 22 px.

Revisor: `/root/html_article_coverage`. Escopo estritamente visual. O [JSON](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/revisao-pdf-01-21-v3.json) traz os 84 pares, hashes antigos/novos, medições e localizadores. A v2 permanece histórica, sem edição.

## Congelamento atual

- PDF: `10177edccad915f5a9356f5d0c8137c9aa9bcac41fe67ea4b5ecc6314c2351d7`, 45 páginas.
- Recibo de exportação: `21fb029ae461c6b08b987254d2918e0b230d2b1015b40aa36e02724526ede9a4`, concluído em `2026-10-18T02:37:22.568Z`.
- Recibo do navegador: `24113f4b76c17887f847daa470c3e249d4215d3319732b1ce0b7400ed95cac3b`, concluído em `2026-10-18T02:36:29.088Z`.
- Congelamento do revisor: `2026-10-18T02:38:16.479Z`.

Conferidas as 68 fontes declaradas, PDF e 42 PNGs do recorte contra os recibos atuais: nenhuma divergência de hash no congelamento. Os MediaBoxes foram relidos diretamente com pdf-lib nas páginas 1–21: 960×540 pt, origem (0,0), rotação zero. Navegador e rasters mantêm 1600×900.

## Reexame por pixels — 11/14/16

As seis imagens atuais foram abertas individualmente, confrontando navegador e PDF, sem deduzir qualidade do sucesso do checker.

| Página | T01 | T02 | V02 | V04 | Resultado localizado |
| --- | --- | --- | --- | --- | --- |
| 11 | PASS | PASS | FAIL | PASS | Ressalva e inventário em 24 px; SVG menor reduz predicados a 21,7133 px efetivos. Mesma composição em tela/PDF e nenhum corte/colisão. |
| 14 | PASS | PASS | PASS | PASS | Origem do código e “ponte ilustrativa, não nova execução” em 24 px. Nota final completa antes do rodapé; setas/triplas separadas. |
| 16 | PASS | PASS | PASS | PASS | Regra de metadados em 24 px. Tabela e concatenação completas; regra cabe em uma linha, sem colisão. |

### Regressão em 11 — medir a escala efetiva

Os quatro rótulos `COMPONENTE`, `pertenceAoCaderno`, `predicado do atributo` e `normalizadoComo` têm:

| Medida | V2 examinada | Atual |
| --- | --- | --- |
| Tamanho interno do SVG | 25 px | 25 px |
| Tamanho efetivo no canvas | 22,6544 px | 21,7133 px |
| Mínimo aplicável | 22 px | 22 px |

A ampliação das notas reduziu o espaço do grafo e sua escala. Não arredondei 21,7133 para 22 nem dispensei os predicados como informação secundária: são rótulos materiais das relações.

É necessário ampliar os rótulos ou reservar altura ao SVG. Pela escala atual, 26 px internos corresponderiam a aproximadamente 22,58 px efetivos, mas a nova escala e o encaixe precisam ser medidos e inspecionados; isso não é aprovação antecipada de uma mudança.

A causa original de 11 (ressalva em 18 px) foi corrigida. O FAIL atual é outro: regressão nos predicados.

## Reconciliação das outras 18 páginas

Confirmada igualdade dos **SHA-256 de ambos os PNGs**, navegador e PDF, nas páginas:

`1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 15, 17, 18, 19, 20, 21`.

Também são idênticas as medições de fontes dessas 18 telas. Portanto, a reconciliação visual se apoia nos mesmos bytes examinados individualmente na v2, não apenas na manutenção de IDs ou em uma declaração de que nada mudou. Os hashes antigos/novos de cada par estão no JSON.

A única mudança de PNGs no recorte 1–21 é em **11/14/16**, tanto no navegador quanto nos rasters PDF. Os MediaBoxes foram conferidos novamente mesmo nas páginas reconciliadas.

Este adendo não afirma ter reaberto as 36 imagens idênticas nesta rodada. A inspeção integral anterior continua documentada na v2 e foi vinculada à identidade atual por hash.

## Cobertura e limites

Registro localizado: **84 pares — 83 PASS e 1 FAIL; nenhum UNKNOWN/NA**. São 12 pares reexaminados por pixels e 72 reconciliados por identidade das imagens/fontes, com geometria do PDF atual relida.

O único FAIL impede aceite integral deste recorte. Não há aprovação científica, dos demais critérios do catálogo, das páginas 22–45 ou do conjunto da apresentação. Êxito do checker/extração não substitui esse exame visual.

Nenhum runtime, CSS, conteúdo, dado, registro canônico ou Git foi alterado. Somente este adendo e seu JSON foram criados. Próxima ação: corrigir o tamanho efetivo dos predicados em 11 e solicitar novo congelamento para rechecagem localizada, preservando os demais hashes.

