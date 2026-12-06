# Pareamento navegador/PDF — telas 41–45

Revisor: `/root`, autor/coordenador, **não independente**. Inspeção das dez imagens completas em 18/10/2026 UTC: cinco screenshots e cinco páginas rasterizadas, todas em 1600 × 900. PDF examinado: `041af95549dc93ab5e37fbc07b164260b345f9bc0328113a6253f667914168e8`.

Escopo: T01, T02, V02 e V04 do catálogo `create-html-slides`. O parecer não aprova números, atribuições, referências, semântica científica, desempenho em projetor nem os demais critérios. Os IDs abaixo localizam páginas/objetos; os hashes fixam os arquivos realmente abertos.

## Observações localizadas

| Tela | T01 — composição | T02 — limites | V02 — tamanho funcional | V04 — colisões |
| --- | --- | --- | --- | --- |
| 41 | PASS: título em uma linha, faixa descrição→serviços, três cartões e fecho preservam ordem, alinhamento e quebras no PDF. | PASS: os três textos cabem nos cartões; a assinatura fica entre a régua do fecho e o rodapé, sem corte. | PASS: corpo dos cartões 28 px, faixa 29 px, título 66 px e fecho 56 px. Afiliações são crédito em 22 px; moldura tem 18/15 px e contador 17 px, exceções secundárias, não condições do resultado. | PASS: ícones ficam acima dos textos, setas entre os elementos da faixa; nenhuma palavra sobreposta à borda dos cartões ou à assinatura. |
| 42 | PASS: cinco entradas em duas colunas; TCU/CAIXA/Manning à esquerda e IBGE/Sevgili à direita, mesmas linhas nas duas mídias. | PASS: última entrada Manning termina acima da régua; ISBN e nota da versão consultada não são cortados. | PASS: texto bibliográfico 24 px, título 66 px. Índices 01–05 em 18 px são marcadores redundantes de ordenação; moldura 18/15 px e contador 17 px são navegação secundária. | PASS: sublinhados dos links não invadem a entrada seguinte; as réguas separam itens sem atravessar texto. |
| 43 | PASS: quatro entradas nas mesmas posições; a entrada Sousa tem as mesmas seis linhas nos dois arquivos. | PASS: nomes, títulos, datas e DOI estão inteiros; sobra espaço abaixo da segunda linha de entradas. | PASS: bibliografia 24 px e título 66 px; índices 18 px e moldura/contador como na 42, sem informação científica exclusiva nesses marcadores. | PASS: os DOI encerram seus respectivos blocos e não encostam na coluna vizinha; nenhuma colisão entre linhas ou réguas. |
| 44 | PASS: três entradas; Herman/W3C no topo e NeOn abaixo à esquerda, mesmas quebras e hierarquia. | PASS: página 49, data W3C e DOI do NeOn permanecem visíveis; não há truncamento das autorias. | PASS: conteúdo 24 px e título 66 px. Índices 18 px e moldura/contador são as mesmas exceções estruturais secundárias da 42. | PASS: os dois blocos superiores ficam separados pela calha; a régua da entrada NeOn não cruza o texto anterior. |
| 45 | PASS: cinco entradas distribuídas em duas colunas; ressalvas da versão Qwen e do código FastEmbed preservam suas quebras. | PASS: o link final do repositório cabe em duas linhas, com espaço até a régua inferior; nenhuma ressalva desaparece. | PASS: conteúdo 24 px e título 66 px; índices 18 px e moldura/contador têm apenas papel estrutural, como na 42. | PASS: títulos longos quebram dentro das próprias colunas; links, DOI e nota autoral não se sobrepõem a outros blocos. |

Os tamanhos vêm de `validacao/comparacao-screen-print.json`, `slides[id-1].screen.nodes[].css.size`, confrontados com a função do texto nas imagens. Os 15 px do nome da seção não foram classificados como corpo: repetem o segmento da navegação e não contêm uma condição científica. As exceções não se estendem a exemplos, ressalvas ou fórmulas.

## Hashes das imagens abertas

| Tela | Navegador (`validacao/render/slide-NN.png`) | PDF (`validacao/pdf-render/slide-NN.png`) |
| --- | --- | --- |
| 41 | `04f35bc8207f068c77086b8175ee124a9d9c37e830065677c099da562e3d4c9e` | `8f9a99eba19a0b311b5b153552dc9c1f8e516cf1ba28f6b1a33a3c1053a92121` |
| 42 | `c6e9898eb60dc75f35b0ee997cd49f9b8cc14c9f083f5ca125beacf534e4cb83` | `a0a5bead7646d1e4f4fdb218c795afcd1d1d05dd1ad09e275cf986265a53f0b0` |
| 43 | `350e0efd69933df97f45afcc756b1713df0b95aa321bfb52e57e957dd92cb898` | `7368fb82aea9a7d1f5953a6ad0e6feceb20f1e1e73d7e0bf1e94d4eea2eb8c34` |
| 44 | `b66691df04b140a826e4e514dd4c59f42330a1685d0defb28854853b0b03ef6e` | `ba9950c8335a9c51b246ce953922806e92fd1067f3dc4bfe732035dd4ee5b68a` |
| 45 | `c78eb11e8aef153f8cc6e57668c4198946e1928f102bef951c140d61dc0cee6f` | `9a606a24e3df7aa07e3b619b880260915e5f752609b8f8590c146072a07dbbda` |

## Diferenças e limites

A rasterização PDF apresenta diferenças de antialias e espessura aparente de réguas/contornos. Não encontrei mudança de linhas, deslocamento que altere a leitura, corte ou colisão nas páginas examinadas. Isso não é identidade pixel a pixel, nem prova de legibilidade à distância em um auditório. T01 também depende da geometria PDF real registrada no exportador, não somente da imagem de 1600 × 900.

Não alterei o conteúdo, a composição ou o PDF para produzir este parecer. Alteração posterior exige rechecagem das imagens e dos critérios afetados; o coordenador ainda precisa integrar o registro por slide e os gates atuais.
