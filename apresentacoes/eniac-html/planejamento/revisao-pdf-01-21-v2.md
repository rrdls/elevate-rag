# PDF × navegador — páginas 1–21, v2

Os quatro achados históricos de 3/6/10/20 foram corrigidos. O novo exame encontrou **três falhas de tamanho de conteúdo material em 11/14/16**. Não houve redistribuição, corte ou colisão real nas 21 páginas examinadas.

Revisor: `/root/html_article_coverage`. Exame estritamente visual; não aprovação científica ou global. O [JSON](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/revisao-pdf-01-21-v2.json) registra os 84 julgamentos, medições, exceções, localizadores e hashes por página.

## Versão congelada

- PDF final desta rodada: `041af95549dc93ab5e37fbc07b164260b345f9bc0328113a6253f667914168e8`, 45 páginas.
- Recibo de exportação: `2421503feacf8e63de303a9d70d92c04031a264a228e0a23d15b4f41c25f7e9e`, terminado em `2026-10-18T02:29:24.604Z`.
- Recibo do navegador: `f75b098e69334e3303c748e4c1cf85c236e066e62efcf82b4058802f461f678f`, examinado pelo checker em `2026-10-18T02:21:45.620Z`.
- Congelamento deste parecer: `2026-10-18T02:30:18.676Z`.

O SHA 439d8c… mencionado no pedido foi substituído pela exportação terminada 041af9…, conforme confirmação do coordenador. Não foi usado para este parecer.

Antes de abrir imagens, conferi os hashes das 68 fontes declaradas, 21 PNGs do navegador e 21 rasters PDF, sem divergência. Abri **cada uma das 42 imagens individualmente**, a 1600×900, comparando os pares. Li MediaBox/rotação das páginas reais com pdf-lib: todas as 21 medem 960×540 pt, origem (0,0), rotação zero. Não deduzi isso apenas do recibo.

## Falhas atuais — V02

| Página | Localização | Defeito | Ajuste necessário |
| --- | --- | --- | --- |
| 11 | Nota inferior, y ≈ 801 | “Projeção das relações implementadas, não axiomatização completa do domínio.” está em 18 px. É a ressalva exclusiva sobre a abrangência do desenho. | Conteúdo ≥24 px; reinspecionar composição após ampliar. |
| 14 | Sob as triplas, y ≈ 652 | “Rótulos abreviados. Código associado à composição, não inferido da folha.” está em 18 px. Condiciona a leitura do mecanismo. | Conteúdo material ≥24 px. |
| 14 | Nota inferior, y ≈ 808 | O estatuto “ponte ilustrativa, não nova execução” está em 18 px na mesma frase do crédito NeOn. | Separar crédito, se conveniente, e preservar o estatuto em ≥24 px. |
| 16 | Sob a chamada, y ≈ 667 | “Quantidade, unidade e origem são preservadas como metadados; não são evidência de vinculação neste protocolo.” está em 18 px. É regra operacional exclusiva, não crédito. | Conteúdo ≥24 px; há espaço livre, mas a nova quebra deve ser examinada. |

O mínimo é aplicado pela função da informação, não pela classe CSS `caption`. A dimensão de 18 px é confirmada pelo navegador e visível no PDF; não se trata de fonte menor exclusiva da exportação. As 14 têm dois trechos, mas um único julgamento V02 por página.

Ao inventariar as notas por função, revisei a interpretação inicial de que 11/14 seriam apenas notas secundárias: suas ressalvas condicionam a leitura da projeção, do mecanismo e do exemplo. Não foram dispensadas por aparecerem abaixo da figura.

## Rechecagem dos quatro achados históricos

- **3/T01 — resolvido:** “Custos de referência” ocupa duas linhas nas duas mídias. As quatro etapas conservam posições.
- **6/T01 — resolvido:** definição de vinculação ocupa duas linhas nas duas mídias; cartão e catálogo não são redistribuídos.
- **10/T01 — resolvido:** “Decisões intermediárias” ocupa duas linhas nas duas mídias, com os mesmos ícone e posição.
- **20/V02 — resolvido:** “EXEMPLO SINTÉTICO · NÃO OBSERVADO” está em 24 px e claramente exposto. Regra de coincidências e ordem global também estão em 24 px.

Os históricos permanecem válidos como históricos; estas conclusões vêm das novas imagens, não da renumeração.

## Registro por página

| Página | T01 | T02 | V02 | V04 | Observação de correspondência |
| --- | --- | --- | --- | --- | --- |
| 01 | PASS | PASS | PASS | PASS | Título em quatro linhas, autoria/afiliações, três marcas e motivo documento→grafo→catálogo conservam posições e quebras nas duas mídias; diferenças de suavização não redistribuem blocos. |
| 02 | PASS | PASS | PASS | PASS | Nome em duas linhas, retrato com o mesmo recorte, vínculo PPGCC/UFSC e bloco FAPESC nas mesmas posições. |
| 03 | PASS | PASS | PASS | PASS | Antigo reflow resolvido: Custos de referência ocupa duas linhas tanto no navegador quanto no PDF, com o mesmo arranjo das quatro etapas. |
| 04 | PASS | PASS | PASS | PASS | Tubo, cartão Fornecimento + instalação e as duas linhas inferiores mantêm composição; definição de SINAPI em uma linha nas duas mídias. |
| 05 | PASS | PASS | PASS | PASS | Corte da edificação, três chamadas e legenda mantêm os mesmos saltos de linha; o rótulo continuação enterrada permanece livre do tubo nas duas mídias. |
| 06 | PASS | PASS | PASS | PASS | Antigo reflow resolvido: definição de vinculação tem duas linhas em ambas as mídias; painel da descrição, catálogo e faixa de saída mantêm a mesma altura/posição. |
| 07 | PASS | PASS | PASS | PASS | Pergunta com duas linhas, três contribuições em cartões e glossa de busca híbrida numa linha conservam quebras e posição. |
| 08 | PASS | PASS | PASS | PASS | Duas faixas conservam os mesmos três versos de prosa, documentos e pictogramas; não há nova linha nem alteração de altura entre mídias. |
| 09 | PASS | PASS | PASS | PASS | Título numa linha, prosa esquerda em três linhas e direita em duas, ilustrações e duas linhas inferiores conservam composição. |
| 10 | PASS | PASS | PASS | PASS | Antigo reflow resolvido: Decisões intermediárias ocupa duas linhas nas duas mídias, com o mesmo ícone, altura dos quatro cartões e setas. |
| 11 | PASS | PASS | FAIL | PASS | Os mesmos quatro destinos do grafo, três ramos de saída e relação normalizadoComo mantêm geometria e quebras; TBox/ABox conserva uma linha. |
| 12 | PASS | PASS | PASS | PASS | Subgrafo e navegação inversa tracejada conservam posição, código literal separado e mesmos rótulos nos nós/arestas. |
| 13 | PASS | PASS | PASS | PASS | Árvore com quatro folhas e painel Caminho ativo conservam posições e textos; raiz em duas linhas e 100 MM destacado sem reflow. |
| 14 | PASS | PASS | FAIL | PASS | Os cinco cartões mantêm as quebras 3/2/3/4/4 das descrições, e a ponte inferior conserva duas triplas nas mesmas linhas. |
| 15 | PASS | PASS | PASS | PASS | Duas classes à esquerda e cinco contagens à direita conservam composição, quebras e alinhamentos; não aparece linha nova nas unidades de documentação. |
| 16 | PASS | PASS | FAIL | PASS | Tabela, concatenação completa e faixa Colunas descritivas... mantêm as mesmas linhas e posições entre mídias; não há reflow. |
| 17 | PASS | PASS | PASS | PASS | Três decisões, setas horizontais e três entradas do grafo mantêm posição; legendas inferiores conservam uma linha cada. |
| 18 | PASS | PASS | PASS | PASS | Título em duas linhas, família à esquerda e três originais à direita conservam a mesma geometria e texto. |
| 19 | PASS | PASS | PASS | PASS | Três painéis, chips de dimensões e par estruturado mantêm quebras e posições; 100 MM fica na segunda linha do painel central em ambas as mídias. |
| 20 | PASS | PASS | PASS | PASS | Dois painéis, exemplo e título em duas linhas conservam a mesma composição; escores e ordem global mantêm uma linha cada. |
| 21 | PASS | PASS | PASS | PASS | Três cartões, códigos em coluna e instrução em duas linhas conservam posição e quebras; faixas de validade e diferença dos pós-controles sem reflow. |

São **84 pares: 81 PASS, 3 FAIL, nenhum UNKNOWN/NA** neste escopo restrito. O número não representa pontuação compensatória: as três falhas impedem aceite localizado integral.

## Legibilidade e exceções discriminadas

O JSON inventaria as exceções por página e por função, sem tratar toda legenda como crédito:

- Créditos de autoria/afiliação, fonte e adaptação continuam acima do mínimo de créditos. As linhas de 13/17 repetem rótulos/valores já grandes nos desenhos.
- Em 6, “Entrada...” e “Universo...” são rótulos de diagrama em 22 px. Em 10/17, ligações do grafo em 23 px também cumprem o mínimo de rótulo.
- Em 11, predicados de 25 px SVG resultam em 22,65 px efetivos; em 5, solo/continuação enterrada resultam em 23,33 px. Ambos superam os 22 px de rótulo.
- Badges INHI/INEL em 19 px são identificadores secundários junto aos nomes completos de 26 px; o leitor não precisa lê-los para identificar as duas classes.
- A nota de 9 retoma a comparação de tarefas já anunciada no título e não transporta um resultado exclusivo; a nota de 21 repete o pedido K = 3/cópia/vazio já no cartão principal.
- Rubricas e índices de etapas menores são orientação redundante. Essa exceção **não** foi estendida ao estatuto sintético em 20 nem às regras/ressalvas materiais reprovadas em 11/14/16.

O exame é da legibilidade no canvas nativo, não garantia para qualquer sala/projetor.

## Composição, cortes e colisões

As 21 páginas conservaram as mesmas quebras, alturas e posições materiais dos blocos do navegador. Há diferenças normais de antialiasing/traço na rasterização de fontes e SVGs, mas nenhuma das redistribuições estruturais da v1.

Em 5, a continuação enterrada permanece separada da curva do tubo. Em 11/12, os rótulos das relações e a curva de navegação não cruzam glifos. Em 14, os conectores das etapas e das duas triplas usam os intervalos livres. Em 16, a concatenação longa está integral. Em 20, escores ficam em coluna própria e a ordem global termina antes da margem.

Interseções de caixas de linhas do mesmo título não foram confundidas automaticamente com colisão de glifos. T02/V04 foram julgados pelos pixels completos e pelos diagnósticos localizados, não apenas por lista vazia de overflow.

## Próxima ação e limites

O coordenador corrigirá 11/14/16 e emitirá nova exportação. Esta versão 041af9… e seus hashes por página ficam preservados como histórico. Após a correção, exigir novo PDF e reabrir as páginas afetadas; reconciliar as outras 18 por igualdade binária dos PNGs correspondentes, não pelo ID. Uma mudança adicional exige novo escopo proporcional.

Não foi revisada a ciência, não foram abertas páginas 22–45, e os demais critérios do catálogo/conjunto não receberam aprovação. Nenhum conteúdo/CSS/app/registro canônico/Git foi alterado. Não iniciarei outro exame da exportação final sem coordenação.

Nota de encerramento: o coordenador informou a correção de CSS e a substituição dos PNGs de navegador 11/14/16 depois do exame acima. Não abri esses PNGs novos nesta rodada. Os caminhos de runtime são reutilizados; os hashes aqui guardados identificam os bytes antigos efetivamente examinados, não os arquivos que venham a ocupar os mesmos nomes. A rechecagem futura usará novo congelamento.

