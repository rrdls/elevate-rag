# Revisão localizada do slide 09

Responsável: agente revisor `/root/revisar_slides_avaliacao`.

Resultado: **nenhum bloqueio identificado na conferência visual e quantitativa desta imagem**. O PNG presente no projeto nativo é idêntico, byte a byte, ao PNG local conferido. Isso não aprova os slides 8, 10 ou 11, ainda não inspecionados nesta rodada, nem substitui a integração e o gate da apresentação completa.

## Materiais e identidade

| Arquivo | SHA-256 conferido |
| --- | --- |
| `slide-09-exato.svg` | `578a500e34f177382fd804cee899d22df487520760bd6e99798cf5d1828a6460` |
| `slide-09-exato.png` | `171f2cbd005d2e38306e52e253da11034da4e5273ee6ea7f10fb005d5ba11474` |
| `dados-grafico-exato.json` | `36bf6ffb9724f0eef3806033a89c52f994ba6a1dea4c440d7598783084228099` |
| `render-grafico-exato.json` | `5e306ae89ed156d25df6d0c7b83896ad4916e58429582044137cba2549e48ee3` |
| PNG nativo `09.png` | `171f2cbd005d2e38306e52e253da11034da4e5273ee6ea7f10fb005d5ba11474` |

PNG nativo efetivamente aberto com `view_image`: `/home/rrdls/codex-slides-eniac-piloto/data/projects/20261015231124-eniac-sinapi-vers-o-replanejada-h53x/09.png`.

Os hashes do SVG e do PNG correspondem aos registrados no recibo de renderização. O recibo informa carregamento das fontes. A inspeção direta confirma a renderização, não apenas a existência do arquivo ou do recibo.

## Geometria e dados

A imagem tem 1920 × 1080 pixels. O SVG foi interpretado como XML, sem executar código nem modificar o arquivo. Foram encontrados seis pares e doze retângulos de dados, com associação explícita a modelo, k e série.

- Origem comum: x = 240. Extremo de 100%: x = 1110. Largura útil: 870 pixels.
- Marcas de 0, 20, 40, 60, 80 e 100 nas posições 240, 414, 588, 762, 936 e 1110. As linhas de grade correspondem a essas posições.
- Cada uma das doze larguras corresponde a `870 × percentual / 100`, conferida independentemente com tolerância numérica de 0,00000001 pixel. Nenhuma divergência encontrada.
- A mesma escala atende aos dois grupos de modelos. Não há eixo truncado, normalização por grupo ou comprimento inventado por geração de imagem.

Os rótulos foram lidos no PNG e confrontados com o JSON e com os valores anteriormente verificados:

| Modelo | k | Grafo | Híbrido |
| --- | ---: | ---: | ---: |
| GPT-5.4 nano | 5 | 86,72% | 61,86% |
| GPT-5.4 nano | 10 | 87,85% | 71,47% |
| GPT-5.4 nano | 15 | 87,85% | 77,12% |
| Gemini 3.1 Flash Lite | 5 | 95,20% | 62,43% |
| Gemini 3.1 Flash Lite | 10 | 96,33% | 72,60% |
| Gemini 3.1 Flash Lite | 15 | 96,61% | 82,49% |

Não foi recalculada a avaliação dos 4.248 registros. A identidade das fontes, do inventário e dos resumos já havia sido reconferida no preflight; esta rodada verifica a transformação dos dados exatos em geometria e imagem.

## Leitura da imagem

A legenda liga teal à proposta com grafo e azul ao comparador híbrido. Os nomes também estão escritos, não dependendo apenas da cor. Os seis rótulos de k estão associados aos pares corretos, e os dois nomes de modelos delimitam claramente seus grupos. Os doze valores permanecem legíveis na imagem entregue, sem corte ou sobreposição que impeça sua leitura. O subtítulo informa N = 354 descrições por condição e até três códigos finais; não usa 3.174 serviços como denominador.

O destaque lateral identifica **Gemini, k = 15**. Nesse mesmo bloco aparecem 96,61% e 342/354 para a proposta, 82,49% e 292/354 para o comparador e a diferença de **14,12 pontos percentuais**. A faixa de fundo destaca a linha correspondente do gráfico. Assim, o número principal não é apresentado como resultado de todas as configurações.

O rodapé delimita a comparação como descritiva e de sistemas completos, sem isolamento causal da ontologia. Não há marca de significância estatística, intervalo não calculado ou selo de correção integral. O significado existencial de Hit@3 é preparado pelo roteiro e pelo slide de avaliação; esta imagem não o transforma em porcentagem de todas as saídas corretas.

A legibilidade foi examinada no PNG de 1920 × 1080. Não se afirma teste em projetor, sala ou distância reais. A hierarquia privilegia a comparação e a condição destacada; os valores de cada par continuam disponíveis sem exigir a leitura oral de todos eles.

## Limites e próxima conferência

Esta imagem não mostra tokens. O futuro slide 10 deve conservar Gemini com k = 15 ao apresentar a razão de 2,64×, com divisor híbrido e consumo médio atribuído por descrição. Não se transfere para ele a aprovação desta figura.

Se o aplicativo criar outra versão, substituir a imagem, reamostrar com perda de legibilidade ou alterar os dados, reconferir o artefato resultante. A identidade verificada aqui vale para o `09.png` cujo hash consta acima, não para qualquer futura exportação ou captura da interface.
