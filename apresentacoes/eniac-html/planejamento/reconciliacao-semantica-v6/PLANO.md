# Proposta restrita de reconciliação semântica — v6

Escopo: 135 pares C02/C03/C04 das 45 telas. Não aplicar ao canônico, alterar produção ou ampliar aprovação para C01/F21/G*. A base visual é o review-v4 SHA `e2d81d54b2f1578217f325c8eef374d54b8709536600ffccfb6bd5b24893bb43` e o inventário v4 SHA `12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc`.

## Origem e decisão

Usar os três pareceres semânticos completos e as duas rechecagens v6. Conservar motivo, condição NA e autoria da decisão escolhida. Os seis FAIL históricos só podem ser substituídos pelos seis juízos explícitos das rechecagens. S015/C04 permanece UNKNOWN; seus números publicados não foram convertidos em censo histórico independente.

S017/C02 também fica UNKNOWN nesta proposta: o motivo antigo faz referência à falha de C03 que foi reparada, e a rechecagem existente julgou C03, não C02. O coordenador solicitou reexame independente separado. Nenhum PASS de F21 ou dos 74 testes científicos 24/25 serve como atalho para esses pares HTML.

## Premissas que precisam ser provadas

1. Ler os motivos, inventários de relações, recálculos, fontes e ressalvas dos pareceres. Hash e igualdade de pixels não substituem essa leitura.
2. Para cada par, ligar o papel narrativo, texto visível, objetos e fala a um único slide atual. Conferir a seção composta inteira e a fala canônica; não mapear somente por ID.
3. Registrar dependências preparatórias por tela e por papel. As dependências alteradas são explicitamente ligadas às rechecagens ou à parcela textual/operacional que permaneceu idêntica. Uma mudança não examinada fica UNKNOWN.
4. Conferir bytes de todas as fontes primárias usadas. Evidência histórica mutável não é apresentada com hash novo: o motivo permanece no parecer histórico íntegro, o roteiro antigo aponta para o snapshot imutável e o material atual recebe âncora própria. Mudanças de composição são confrontadas no DOM extraído, não só no PNG.
5. Reconciliar seis fronteiras locais, sem criar juízos:

| Tela | Parcela alterada | Tratamento localizado |
| --- | --- | --- |
| 1 | Três rótulos do motivo e delimitação de síntese | C03 vem da rechecagem. C02 conserva título/fala idênticos e preparação 3–6/10–12; C04 conserva ausência de dados quantitativos, sem transformar rótulos novos em medidas. |
| 17 | Classe single-label do artigo versus lista do código | C03 vem da rechecagem; C02 fica UNKNOWN pela razão obsoleta. A sequência e o diagrama são idênticos; C04 continua condicionado à ausência de gráfico/tabela de dados, não ao número de classes retornadas. |
| 19 | Quatro opções passam a amostra explícita | C03/C04 vêm da rechecagem. O motivo C02 já descrevia entradas combinadas, par nominal e fronteira prompt/limpeza, conservados; a ressalva acrescentada não muda essa transformação. Dependentes 20/22/29/31/35 usam o par e o mecanismo, não completude dos quatro chips. |
| 36 | Definição de token e contabilização | C02 vem da rechecagem; C03/C04 conservam figura, dados, implementação e proposições quantitativas. A rechecagem preserva explicitamente as contas e o significado dos totais; não transforma os contadores em preço/tentativas físicas. |
| 41 | Dependência da definição anterior | C02 vem da rechecagem; texto/figura locais são idênticos. Os demais motivos mantêm o recorte e a síntese dos valores 32/36, sem inferência causal nova. |
| 45 | Sexta referência Google | Fala e cinco entradas anteriores permanecem, com uma referência conceitual adicional preparada na 36. A rechecagem abriu a página e a bibliografia atual. C03/C04 continuam sobre papel bibliográfico e ausência de diagrama/dados quantitativos, não sobre identidade ou suporte F21. |

As conexões 17→29/34 e 19→29/31 foram reexaminadas explicitamente no parecer de reparos. As conexões 35→36, 36→37 e 36→41 foram reexaminadas no parecer de tokens. Outros consumidores são conferidos pelas parcelas invariantes citadas, nunca promovendo a revisão de um critério à aprovação automática de outro.

## Produtos pequenos e testes

Gerar delta de 135 pares, mapa de dependências e recibo, sem salvar outra cópia integral do review. Montar a proposta integral apenas em memória/temporário para o gate diagnóstico e exigir preservação literal dos outros 410 pares e campos. O gate deve continuar REJECTED por C01/G* e UNKNOWN preservados.

Testar perda/duplicação/transposição de par, motivo ou NA adulterado, fonte/nota/contexto alterados, rechecagem ausente, promoção de S015/C04, aprovação indevida de S017/C02 e alteração de campo alheio. A ferramenta não tem comando de aplicação.
