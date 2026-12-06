# Pareamento PDF–navegador — páginas 1–21, v1

**Diagnóstico histórico concluído: 80 PASS e 4 FAIL em 84 pares. Sem aprovação científica ou do conjunto.**

Foram abertas individualmente 42 imagens: 21 screenshots atuais do navegador e 21 páginas rasterizadas do PDF, lado a lado por página. Não examinei 22–45. O [JSON do parecer](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/revisao-pdf-01-21-v1.json) registra T01/T02/V02/V04 por página, localizadores, hashes, tamanhos e diferenças.

## Baseline exata

- PDF: `validacao/exportacao-draft.pdf`,45 páginas, SHA-256 `818da181cf62819489d599667e5c592d3ce5642933c06da79d744bb09c635076`.
- Recibo PDF: `TECHNICAL_EXPORT_VERIFIED_DRAFT`, terminado em `2026-10-18T02:03:25.235Z`; SHA-256 `d8f2f3a6f3d4d7fa75f559904c4a898ebae6bddd9a1e71f003f0367c4e25bb02`.
- Navegador: `COMPLETED / ACCEPTANCE_TEST`, `2026-10-18T02:01:27.539Z`; SHA-256 `97f12333d93cc6659cafbeb3be15893b90c80e269ed8f652828b5527d0e62c65`.
- Catálogo: `create-html-slides/references/review-criteria.json`, SHA-256 `7bd23eed9972cd2f6ea601a49b005474aee532562fafef6e222c04194a3bafac`.

No início, os 67 arquivos-fonte declarados no exportador, os 21 rasters PDF e os 21 PNG do navegador conferiram por hash. A geometria PDF foi relida diretamente com PDFDocument, não apenas aceita do recibo: páginas 1–21 em 960×540 pt, origem 0, rotação 0. Raster/canvas 1600×900.

O coordenador está corrigindo as diferenças depois do exame. Este parecer não se aplica automaticamente àpróxima exportação; os caminhos podem ser regenerados, mas os hashes desta baseline permanecem históricos. Não atualizar somente hashes para promover um PASS.

## Falhas constatadas

1. **Página 3/T01:** 'Custos de referência' passa de uma linha no navegador para duas no PDF.
2. **Página 6/T01:** definição inicial de vinculação passa de uma para duas linhas e desloca verticalmente os painéis de entrada/catálogo.
3. **Página 10/T01:** 'Decisões intermediárias' passa de uma para duas linhas, redistribuindo também o ícone no cartão.
4. **Página 20/V02, em ambas superfícies:** o único aviso projetado de que o exemplo é sintético/não observado está em 13 px. É estatuto material dos números, não simples navegação; precisa ser conteúdo legível de 24 px ou mais.

Os três primeiros casos não são perda de texto nem mudança de proporção; são **reflow**, incompatível com paridade de composição. A última falha não é numérica: 1/0/0 foi reconstruído corretamente no parecer de delta. O problema é a identificação legível do exemplo.

Retifico expressamente a aprovação V02 da 20 na `revisao-delta-01-21-v2.json`: eu havia tratado o aviso como etiqueta redundante àfala. Isso não justifica reduzir o único estatuto projetado para 13 px. A retificação fica registrada com a evidência atual, sem apagar o histórico.

## Exame por página

P=PASS; F=FAIL. Ordem das colunas: T01,T02,V02,V04.

| Página | T01 | T02 | V02 | V04 | Diferença localizada no PDF |
| --- | --- | --- | --- | --- | --- |
| 01 | P | P | P | P | Larguras/peso aparente de autoria/afiliações variam discretamente; mesmas quatro linhas do título e mesmas regiões, sem reflow material. |
| 02 | P | P | P | P | Pequenas diferenças métricas no texto e posição horizontal do logo de financiamento, sem nova quebra ou mudança do enquadramento da foto. |
| 03 | F | P | P | P | REFLOW: navegador mostra 'Custos de referência' em uma linha;PDFduas. Os demais passos mantêm suas regiões, mas esse elemento teve altura/composição redistribuída. |
| 04 | P | P | P | P | Textos de lead/aviso/definição mais largos no PDF, ainda em uma linha; painéis/figuras nas mesmas posições. |
| 05 | P | P | P | P | Pontos de quebra das citações das chamadas diferem, mas permanecem2/2/3linhas. Desenho, painéis e aviso não mudam de altura/posição. Rótuloenterrado emx340fica livre também no PDF. |
| 06 | F | P | P | P | REFLOW: leadpassa de uma linha no navegador a duas no PDF, separando2022]. na segunda e deslocando painéis/catálogo verticalmente para baixo. |
| 07 | P | P | P | P | Pergunta e cartãoMétodo mudam pontos de quebra, mas cada um conserva duas linhas e os mesmos limites de bloco;glosacontinua em uma linha. |
| 08 | P | P | P | P | Pontos de quebra mudam, inclusive emcitações;ambos os parágrafos permanecem em três linhas, sem mudança da grade/figuras. |
| 09 | P | P | P | P | ParágrafoBoscariol muda pontos de quebra, preservando três linhas;Iranmaneshcontinua duas. Containers e figuras não se deslocam. |
| 10 | F | P | P | P | REFLOW: nome do cartão passa de uma linha no navegador a duas no PDF, redistribuindo também o ícone dentro desse cartão. |
| 11 | P | P | P | P | Largura do texto nos nós/lead varia discretamente;tantas linhasquanto no navegador;geometria de nós/arestas e labels preservada. |
| 12 | P | P | P | P | Mesmas quebras explícitas nos nós e mesma curva tracejada;texto de apoio fica mais largo, ainda na mesma linha/região. |
| 13 | P | P | P | P | Raiz/folhas e painel ativo têm as mesmas linhas e posições;larguras de caracteres variam sem reflow. |
| 14 | P | P | P | P | Pontos de quebra dos cartões1/3mudam, mas mantêm3linhas;demais alturas iguais. Triplas/objetos cabem nas mesmas colunas e regiões. |
| 15 | P | P | P | P | Números/textos variam emlargura, sem mudança de linhas ou posições;cinco unidades continuam distinguíveis. |
| 16 | P | P | P | P | Conteúdo da tabela/entrada fica ligeiramente mais largo, mas uma linha em cada célula/entrada;mesma grade. |
| 17 | P | P | P | P | Mesmas linhas e regiões;pequenas variações métricas nos labels/opções sem reflow ou deslocamento de estações. |
| 18 | P | P | P | P | Título continua duas linhas, nomes dos originais uma linha cada, sem mudança da grade;condição de ramificação permanece legível. |
| 19 | P | P | P | P | Mesma disposição:100MMna segunda linha de opções e par emduaslinhas;larguras variam sem mudar layout. |
| 20 | P | P | F | P | Mesmas duas linhas do título,tabela e regras;glifos de setas↑/↓ealgumas larguras diferem, mas não há reflow estrutural. |
| 21 | P | P | P | P | Mesmas linhas e limites dos três cartões;texto de avisos mais largo sem quebra nova;mono/códigos preservados. |

### Critério T01

MediaBox/proporção passou em todas as 21 páginas. T01 não foi aprovado em 3/6/10 porque inclui também composição.

Nas demais, fontes estáticas mostram diferenças de largura/peso aparente e, em alguns parágrafos, pontos de quebra diferentes **com igual número de linhas, altura de bloco e regiões**. Essas variações foram registradas, não ocultadas. Não confundi antialias ou diferença de glifo com redistribuição de objetos. Também não considerei MediaBox correto suficiente para liberar os casos de reflow.

### Critério T02

Nas 21 páginas e 21 screenshots não constatei corte de letra/figura/seta necessária, truncamento externo, invasão de rodapé ou página sem conteúdo. Cabeçalhos/réguas/contadores estão presentes. A 6 desloca os painéis, mas eles ainda cabem; isso passa T02 e reprova T01.

### Critério V02

A inspeção contemplou o tamanho efetivo dosSVGs e a legibilidade no PDF rasterizado em 1600×900. Não apenas `fontSize` declarado:

- 5: solo/continuação enterrada28 unidades SVG→23,3311 px efetivos.
- 11: predicados25 unidades SVG→22,6544 px efetivos;nós ≈27,1853 px.
- 12: predicados 25 px;navegação/código literal 22 px;definição RDF 24 px.
- 4/18/20: as definições/condições/regras antes pequenas estão 24 px.
- 16: cabeçalhos e valores 24 px;concatenação 30 px.

As exceções não foram genéricas: 21 px de afiliação e 23 px de bolsa são créditos institucionais; índices/cabeçalhos de moldura são orientação; captions 18 px repetem conteúdo já grande e/ou creditam a fonte. Na 20, o estatuto sintético **não** se enquadra nessa dispensa. O JSON localiza as exceções em cada página.

### Critério V04

Não constatei colisão não intencional nas 21 páginas/superfícies. Conexões entre nós e linhas de chamada não foram rejeitadas por interseção geométrica cega. As caixas de linhas dos títulos não encobrem os glifos.

A correção da 5 foi confirmada também no PDF: continuação enterrada em x340 termina antes do tubo; solo permanece livre. Na 11/12, labels não atravessam os nós e a navegação azul continua separada. Na 14, duas triplas cabem sem cruzar as colunas. Na 15/16, unidades/células/concatenação não se encobrem. A 20 não tem colisão — sua falha é tamanho do aviso.

## Versão e fontes de impressão

O recibo declara instâncias estáticas de Inter/JetBrains Mono, fontes carregadas em print, nenhum elemento com fonte variável em print, interface oculta e ausência de notas impressas. A inspeção visual confirma superfície de apresentação, sem barras/notes. Esses pontos não substituíram o exame do corpo de cada página.

A hipótese técnica comunicada ao coordenador foi diferença de métricas/optical sizing entre a tela e as instâncias estáticas. Não alterei fontes/CSS para confirmá-la; o coordenador investigará a causa e repetirá render/export. Não é uma alegação de reprodução tipográfica integral desta versão.

## Escopo e continuação

Este parecer **não** reaprovou T03/V01/V03/V05/C01–C04/G01–G05, ciência do artigo/dissertação, referências, direitos ou legibilidade num projetor real. A abertura das 21 screenshots atualiza o exame visual dessas quatro dimensões, não todos os 252 juízos antigos.

É necessário corrigir os quatro casos, gerar nova versão congelada, reabrir as páginas afetadas e conferir regressão da tipografia no conjunto. Correção central de métricas pode afetar todas as páginas; não presumir que apenas três PNG precisarão revisão. O coordenador deve reconciliar o novo parecer com os critérios científicos ainda pendentes.

Nenhum conteúdo, código, dado, arquivo canônico ou Git foi alterado. Não houve commit.

