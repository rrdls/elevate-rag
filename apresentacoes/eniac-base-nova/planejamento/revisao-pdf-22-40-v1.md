# Pareamento PDF–navegador — páginas 22–40, v1

**Exame localizado concluído: 76 PASS em 19 páginas, para T01/T02/V04/V02. Sem aprovação científica ou do conjunto.**

Abri individualmente as 19 screenshots do freeze atual e as 19 páginas correspondentes do PDF. Não constatei reflow, cortes, colisões ou perda de legibilidade material no recorte. Não inspecionei 1–21/41–45 neste parecer.

## Baseline inicialmente inspecionada e vínculo

- PDF: SHA-256 `439d8c808bafed1416c89b0daab383f1783dd7fbdef66d9d0c5f9fc1c6adfffc`, 45 páginas; exportado 2026-10-18T02:24:58.056Z.
- Recibo PDF: `fbbebc9d8c86816cc5c0e69777ebc82c3b71f7d25c29026993efc8837f2b93b0`, TECHNICAL_EXPORT_VERIFIED_DRAFT.
- Navegador: COMPLETED/ACCEPTANCE_TEST, 2026-10-18T02:21:45.620Z; recibo `f75b098e69334e3303c748e4c1cf85c236e066e62efcf82b4058802f461f678f`.
- Snapshot: `/tmp/eniac-pdf22-40-v1.a1LCFv`.

Conferi hashes dos 19 rasters PDF e dos 19 PNGs do navegador. Reli a geometria com PDFDocument: cada página 22–40 tem MediaBox 960×540 pt, origem 0 e rotação 0; rasters/canvas 1600×900. O extrator XML também encontrou 1600×900 e nenhuma caixa de texto fora da página, sem stderr.

Há uma ressalva de versão explícita: **67 dos 68 arquivos declarados conferiram** no congelamento. `scripts/check-print-layout.mjs` já mudara após exportar, conforme o coordenador avisou; estilos, roteiro e componentes não mudaram. O exame inicial ficou vinculado ao PDF acima e seus pixels; o estado novo foi conferido separadamente na reconciliação abaixo. Essa alteração exige novo vínculo de PDF/recibo/fontes e comparação real de cada raster, não promoção de PASS por ID.

## Diferenças e exame individual

Todos os quatro critérios passaram no recorte. A tabela registra o confronto efetivo, não equivalência de bytes browser/PDF.

| Página | T01 | T02 | V04 | V02 | Confronto localizado |
| --- | --- | --- | --- | --- | --- |
| 22 | PASS | PASS | PASS | PASS | Mesmas sete etapas; Caderno, Recuperação e Seleção conservam as duas linhas nos mesmos cartões. Varia discretamente o contorno das letras/bordas, sem reflow. |
| 23 | PASS | PASS | PASS | PASS | A lista de metadados conserva duas linhas com a seta de seleção na segunda; descrição e aviso mantêm suas regiões. Réguas/traços têm antialias distinto. |
| 24 | PASS | PASS | PASS | PASS | Mesmas três linhas da definição de embedding, duas da norma e caixa de conta; subíndices e barras ASCII aparecem. Contorno de tipos varia, não a distribuição. |
| 25 | PASS | PASS | PASS | PASS | Parâmetros e duas notas auxiliares mantêm suas quebras; exemplo 1/1,375 e consulta ficam nas mesmas regiões. Contornos da borda azul/mono variam discretamente. |
| 26 | PASS | PASS | PASS | PASS | Listas ABC/BCA/BAC, fórmula e duas setas mantêm posições/linhas; sem nova quebra no crédito da constante ou na nota inferior. Contorno de régua difere. |
| 27 | PASS | PASS | PASS | PASS | Nome da creche permanece em duas linhas e os demais em uma; quatro contagens e qualificação final de duas linhas não se deslocam. Traço da maquete/régua rasteriza diferente. |
| 28 | PASS | PASS | PASS | PASS | Três cartões, conjunto de códigos e duas linhas de alternativas preservados; ressalva final ampliada segue em uma linha. Diferença de contorno/borda sem redistribuição. |
| 29 | PASS | PASS | PASS | PASS | Quatro painéis mantêm alturas/colunas; rótulos ampliados em uma linha e qualificação final em duas, nas mesmas regiões. Não reaparece reflow de modelo ou k/K. |
| 30 | PASS | PASS | PASS | PASS | Título, duas colunas de definições com duas linhas cada, códigos e seta permanecem como no navegador. Diferenças de antialias em bordas/ícones não mudam o fluxo. |
| 31 | PASS | PASS | PASS | PASS | Título em duas linhas, fórmula em uma e três cartões permanecem no mesmo desenho. Convenção zero continua uma linha; separadores/contorno de fonte mudam discretamente. |
| 32 | PASS | PASS | PASS | PASS | Barras, escala, rótulos e cartão de condição permanecem nas mesmas regiões; nota em uma linha. Contornos das fontes/réguas diferem sem nova linha ou mudança dos valores. |
| 33 | PASS | PASS | PASS | PASS | Mesmas seis condições e mesmas duas linhas do rótulo de diferença de três casos; cartão e legenda não se deslocam. Rasterização das réguas varia discretamente. |
| 34 | PASS | PASS | PASS | PASS | Mesmas quatro linhas/colunas; nota de F1/Hit em uma linha. Espessura aparente de algumas réguas varia, sem desalinhamento ou troca de célula. |
| 35 | PASS | PASS | PASS | PASS | Mesmos dois cartões, n = 348/n = 325 e condição de modelo/k em uma linha. Percentuais, rótulos ampliados e textos mantêm limites; diferenças de contorno não refluem. |
| 36 | PASS | PASS | PASS | PASS | As seis linhas, resumo de chamadas e nota ampliada de duas linhas mantêm a disposição. Algumas réguas parecem mais fortes no raster PDF; nenhum texto perde área. |
| 37 | PASS | PASS | PASS | PASS | Quatro linhas e três limites de k nas mesmas colunas; caption mantém duas linhas. Contorno de réguas muda discretamente, sem alterar atribuição de contagens. |
| 38 | PASS | PASS | PASS | PASS | Cinco nós e legenda preservados; quarto título conserva duas linhas. Pontilhado dos círculos vazios rasteriza de modo distinto, mas permanece contorno, não círculo cheio. |
| 39 | PASS | PASS | PASS | PASS | Quatro limites com o quarto em duas linhas em ambas superfícies; ícone e aviso mantêm regiões. Contornos de fonte/régua diferem, sem novo reflow. |
| 40 | PASS | PASS | PASS | PASS | Quatro propostas continuam em uma linha cada; ícone e aviso preservam desenho/regiões. Traço do ramo e fontes têm antialias distinto, sem rearranjo. |

A nova instância óptica preservou as quebras observadas no navegador: 22 Seleção tem duas linhas; 23 metadados duas; 24 norma duas; 27 qualificação duas; 29 qualificação duas; 31 título duas; 33 rótulo de três casos duas; 36 nota duas; 38 quarto nó/nota duas; 39 último limite duas. Não herdei o julgamento do PDF antigo 818da181… nem atualizei apenas hashes.

## Tamanho por função e limite físico

Reexaminei no PDF os 13 grupos do inventário anterior, agora 24 px, com as próprias imagens: população 27; limitação 28; rótulos/condições 29; convenção zero 31; modelo/k 32–33; sentido das métricas 34; elegibilidade/modelo 35; unidade/atribuição 36; estatuto/limites 38. Na 36, a tabela continua com seis linhas e texto 24 px apesar do padding vertical 12 px; a nota em duas linhas termina acima da régua, sem glifo perdido. No DOM, o último contorno está em y827,359375 e a régua em 844; o raster PDF confirma a folga visual.

As exceções remanescentes foram identificadas pela função: moldura 15–18 px; enumerações 20 px de passos já nomeados; cabeçalhos/rótulos quantitativos 22–23 px; créditos e recapitulações 18 px que não sustentam sozinhos uma condição. Nas 32/33, o SVG é efetivamente escalado: seus rótulos ficam 23,74–27,54 px, acima do mínimo 22 px próprio de rótulo. As razões completas por página e as exceções estão no JSON; não são dispensa genérica para captions.

## Aviso sobre o checker e limites

O snapshot do comparador técnico anterior conserva 26 alertas no recorte: todos `POSITIONING_INSTRUCTIONS_CHANGED`, referentes a valores computados de auto (margens/top do rodapé), com maior diferença numérica 0,464 px. Não os tratei como um teste aprovado: a correção do comparador e sua reexecução pertencem ao coordenador. Também não substituí meu exame pelos alertas; observei manualmente as quebras/posições do conteúdo. Nenhum desses 26 alertas é `TEXT_REFLOW` no snapshot examinado.

Consulta auxiliar a `pdffonts`: 12 fontes CID TrueType ScientificSans/MonoPrint, embutidas e com mapas Unicode; sem DejaVu. Não é aprovação completa T03. `pdftotext` da 31 preserva a convenção F1 = 0; as métricas XML foram usadas para geometria, não para certificar identidade de cada símbolo.

**Reexportação reconciliada:** conferência descrita abaixo; resta integração ao gate canônico. Ciência, falas 29/39 alteradas, demais critérios e outras páginas não são reaprovados aqui. O JSON registra 76 juízos, evidências, hashes, limites e a ressalva de versão.

## Reconciliação final executada — sem promoção por IDs

O novo PDF tem SHA-256 `041af95549dc93ab5e37fbc07b164260b345f9bc0328113a6253f667914168e8`, 45 páginas, terminado em 2026-10-18T02:29:24.604Z. Seu recibo tem SHA-256 `2421503feacf8e63de303a9d70d92c04031a264a228e0a23d15b4f41c25f7e9e`.

Executei, para **cada uma das 19 páginas 22–40**:

- Comparação binária direta (`Buffer.equals`) dos rasters novos com aqueles efetivamente abertos: **19/19 iguais**, além dos SHA-256 iguais e correspondência aos hashes do recibo atual.
- Comparação dos PNGs atuais do navegador com o freeze efetivamente aberto: **19/19 byte a byte iguais**.
- Abertura do PDF novo por `PDFDocument`: MediaBox **960×540 pt**, origem zero e rotação zero em todas as 19 páginas; arquivo com 45 páginas.

Conferi também os **68/68 arquivos declarados** do exportador atual: nenhum hash divergente. Comparando as listas de fontes entre as duas exportações, mudou somente `scripts/check-print-layout.mjs`; CSS, roteiro, componentes, assets e build declarados mantiveram hashes.

O texto extraído das páginas 22–40 via `pdftotext -layout` é byte a byte igual (SHA-256 `45b96775f07cab94d6473b3ee6ed6dd1caa8d3fd9417e21a69270467805358c4`). O inventário `pdffonts` também é byte a byte igual (SHA-256 `ca9e293a107d931e89229ecc9bbc2a347e995c95034b0f5fec34fac9f062d687`). O comparador novo está em `LAYOUT_TOPOLOGY_AND_FONTS_MATCH_WITHIN_DECLARED_ZOOM_BUDGET`, sem issues; seu hash é `9ea5a369fd6e08de4e0128493f63067b0b4cb7ffe39f71e20a66248ba3722f59`.

Portanto, os 76 juízos localizados estão reconciliados com os **mesmos pixels efetivamente examinados**, acompanhados de geometria e vínculo de fontes do PDF atual. Não aprovo por contagem/ID ou pela troca do hash global. A alteração do checker e seus 26 alertas anteriores permanecem históricos no registro, não foram apagados ou apresentados como execução aprovada.

Essa reconciliação não aprova ciência, falas alteradas, outras páginas ou o conjunto. Não foi executado aqui o gate canônico integral.

Nenhuma alteração no app, código-fonte, dissertação, dados, registros canônicos ou Git. Somente este parecer e seu JSON foram escritos.

