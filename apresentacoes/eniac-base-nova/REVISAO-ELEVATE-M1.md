# Elevate · revisão da abertura e do Módulo 1

Fonte: [percurso de gravação do Módulo 1](http://localhost:5173/gravacao/capitulo-1). As três aulas e os 17 modais de seção foram conferidos no navegador. A seção 1.2.2 foi mantida junto à 1.2.1, de acordo com a apresentação no site. As notas seguem o material exibido e mantêm o link de volta à seção.

As 30 telas Web e as 30 páginas PDF foram examinadas. Os ícones são Lucide e os visuais temáticos e de fluxo foram redesenhados em HTML e SVG. O PDF contém texto selecionável, dimensões de 960 × 540 pt, fontes incorporadas sem Type 3 e apenas os dois ativos autorizados (retrato e marca) como imagens raster. O Web mantém as duas interações; o PDF congela os estados didáticos. O build, os 80 testes da base, a navegação e os controles foram conferidos com Chromium 153.0.8010.12.

Revisão técnica independente com Sol high. `review_type=delegated_ai`, `delegated_by_user=true`, `human_review_performed=false`. Corrigidos alinhamento no quadro de aplicações, indicação da definição de alucinação e distinção entre probabilidade de continuação e veracidade. O trecho intencionalmente incompleto da pergunta ACME foi preservado conforme o modal original. A revisão trata de transposição, desenho e operação.

PDF: `entrega/elevate-modulo-01.pdf`. SHA-256: `8abeb83b361559264216ec9ade4b89753e43f265e33446ee62609d61d96a9af4`.

| Tela | Composição e roteiro | Fonte | Revisão visual de conjunto |
| --- | --- | --- | --- |
| 01 | Retrieval-Augmented Generation | Capa do Elevate | Proporção do título, marca e figura da capa conferidas. |
| 02 | Renato Ramos | Perfil do instrutor | Retrato quadrado e margens da apresentação pessoal conferidos. |
| 03 | Percurso do curso | Sete módulos, na ordem do percurso | Colunas, numeração e alinhamento dos ícones conferidos. |
| 04 | Fundamentos de LLMs | Panorama e três aulas do Módulo 1 | Ritmo tipográfico e separação das três aulas conferidos. |
| 05 | O que é um Large Language Model | 1.1 | Proporção dos painéis e leitura da definição conferidas. |
| 06 | 2017 · Transformer | 1.1 | Proporções, traços e legenda da ilustração de atenção conferidos. |
| 07 | O que um LLM permite fazer? | 1.1 | Cabeçalhos e início das listas alinhados nas três colunas. |
| 08 | Treinamento e inferência | 1.1.1 | Margem do rótulo do ajuste corrigida e setas da inferência equilibradas. |
| 09 | Tokens e tokenização | 1.1.2 | Proporção entre texto, tokens e legenda conferida. |
| 10 | Predição do próximo token | 1.1.3 | Comprimentos das barras, rótulos e colunas conferidos. |
| 11 | Um token atualiza o contexto seguinte | 1.1.3 | Trajeto de retorno, direção da seta e afastamento da legenda conferidos. |
| 12 | Uma resposta, um token por vez | 1.1.3 | Larguras dos quatro blocos do ciclo uniformizadas e interação conferida. |
| 13 | Uma janela finita por chamada | 1.2.1 · 1.2.2 | Alinhamento dos grupos e legibilidade dos termos conferidos. |
| 14 | Limite de tokens e reserva para a resposta | 1.2.3 | Proporção da barra e dos segmentos, incluindo a reserva, conferida. |
| 15 | Custo · o total de uma chamada | 1.2.3.1 | Alinhamento dos valores e peso do total conferidos. |
| 16 | Custo · mesmo resultado, contextos diferentes | 1.2.3.1 | Hierarquia dos dois valores de comparação e espaço de leitura conferidos. |
| 17 | Latência ao longo da resposta | 1.2.3.2 | Cinco blocos com larguras iguais e setas nas lacunas. |
| 18 | Qualidade · selecione o contexto suficiente | 1.2.3.3 | Escala da ilustração e proporção entre os dois painéis conferidas. |
| 19 | Equilíbrio entre custo, latência e qualidade | 1.2.4 | Três critérios alinhados e ligação comum da decisão conferidos. |
| 20 | Uma resposta plausível pode não ter suporte | 1.3.1 | Definição, exemplo e ressalva com espaçamento conferido. |
| 21 | O que a pergunta já pressupõe? | 1.3.1 | Alinhamento dos títulos e caixas da comparação conferido. |
| 22 | Da pergunta à continuação plausível | 1.3.1 | Texto mantido dentro do nó, faixa inferior ampliada e entrada da seta centralizada. |
| 23 | Fluência, evidência e avaliação | 1.3.1 | Relação conceitual traçada com linha sem ponta de fluxo. |
| 24 | Ausência de informação | 1.3.2 | Painéis com proporções e margens consistentes na comparação. |
| 25 | Contexto insuficiente | 1.3.3 | Painéis com proporções e margens consistentes na comparação. |
| 26 | Ambiguidade · qual plano Pro? | 1.3.4 | Cinco opções distribuídas em células de mesma largura. |
| 27 | Conflito entre informações | 1.3.5 | Hierarquia dos valores e distribuição dos critérios conferidas. |
| 28 | Instruções ajudam, mas a evidência vem da fonte | 1.3.6 | Margem do rótulo ampliada. Relação conceitual sem ponta de fluxo. |
| 29 | Rastreabilidade · de onde veio a afirmação? | 1.3.7 | Espaços da lista e posição do painel de atribuição conferidos. |
| 30 | Uma resposta com evidência verificável | 1.3.7 | Fluxo final com blocos de mesma largura e setas nas lacunas. |

## Revisão do slide 19

Diagrama em faixa com custo, latência e qualidade, unidos pela decisão em produção. O visualizador e o PDF foram revalidados; a comparação raster das 30 páginas identificou mudança apenas na página 19.

## Revisão visual de conjunto do material atual

Passada em sequência das 30 telas e páginas já produzidas. Revisão independente por Sol high registrada como `review_type=delegated_ai`, `delegated_by_user=true`, `human_review_performed=false`. Houve nova conferência visual das 12 páginas afetadas. As outras 18 ficaram idênticas na comparação raster. No navegador e na impressão, 24 rótulos de nós têm as margens mínimas da verificação e os 3 fluxos horizontais têm blocos de largura igual. O Web e o PDF foram reexportados e testados; o PDF tem 30 páginas de 960 × 540 pt. O espaço livre nos slides curtos foi tratado como parte da hierarquia visual, preservando o conteúdo.

## Segunda conferência da tela 22

A observação do Renato apontou a seta do ramo “Não” em “Da pergunta à continuação plausível”. A ponta começava sobre a curva porque o trecho vertical final era curto. A segunda linha de blocos ganhou espaço, a curva recebeu cantos arredondados e o trecho vertical agora aponta para o centro do bloco “Modelo ainda prevê uma continuação”, com a mesma folga usada nas outras entradas. Conferido visualmente no HTML e no PDF reexportado.

## Remoção do slide de aplicações de LLM

A edição atual tem 29 telas no Módulo 1 e 192 na série. A tela “Treinamento e inferência” passou a ocupar a posição 07. A transição pela seta do teclado e a exportação em 16:9 foram conferidas.

## Remoção do exercício de limite de tokens

A edição tem 28 telas no Módulo 1 e 191 na série. A tela 12 mantém a explicação de que a entrada e a reserva precisam caber na janela. A tela 13 passa diretamente ao exemplo de custo de uma chamada. As duas exportações passaram pela verificação de ordem e dimensões.

## Revisão dos títulos

Os 28 títulos foram revisados e 22 foram reescritos para expressar o assunto ou a pergunta do slide. A comparação do texto extraído confirmou que as alterações se concentram nos títulos. O visualizador e os PDFs foram conferidos, incluindo o exercício de geração com o novo título.

## Conferência dos rodapés

Foram conferidos os números das telas, os rótulos de seção e a folga entre o rótulo e o contador. A tela 12 exibe a seção principal 1.2.1 e também abre pelo endereço da seção 1.2.2. Nos PDFs, a comparação de texto identificou apenas a mudança desse rodapé.
