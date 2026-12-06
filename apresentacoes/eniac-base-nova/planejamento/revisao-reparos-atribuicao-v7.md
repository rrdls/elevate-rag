# Reparos de atribuição e clareza — v7

Reexame localizado do coordenador, não novo parecer independente nem aprovação científica integral. Os arquivos dos revisores foram preservados no checkpoint `731f929aa4b5a2fd6de620ed48415c33842d5254`, enviado e confirmado no remoto. O plano precedeu a edição.

## Unidades e conexões examinadas

| Tela / unidades v7 | Alteração e confronto | Limite preservado |
| --- | --- | --- |
| 7 / F0104, F0107, objeto 7 | A glosa escrita e falada recebe `[Qwen3-Embedding; FastEmbed 0.8.0]`. O relatório Qwen, seção *Embedding Models*, descreve a representação final do texto; o código oficial FastEmbed v0.8.0, docstring BM25, descreve termos coincidentes e sua ponderação. O comparador real em `src/sinapi/qdrant_simple.py` combina essas recuperações. | As duas fontes sustentam as duas parcelas, não uma configuração histórica completa. A remissão 23–26 continua preparando o detalhamento, sem funcionar como substituta da citação. |
| 14 / F0239, fala e dependências 13→14→15 | “Corrigem classificações” passa a “aplicam ajustes de classificação declarados”. O coordenador leu `normalization/normalize.py` e `rules.py`: a troca de classe depende de regra por caderno/caminho; não é uma prova de acerto universal. Leu também o builder em `058b19e8695cec8e49b74b401e05b93e5e1bec98:src/chain_kg/kg_builder.py`, que consome árvores normalizadas e mapeamentos para emitir relações. | A curadoria continua uma operação explícita. A ressalva sobre fidelidade/curadoria integral permanece; código existente não certifica a configuração do endpoint histórico. Nenhum número do grafo foi alterado. |
| 28 / F0571–F0573, objeto 28 | A legenda distingue: ausência de segundo anotador documentado; origem dos códigos, CAIXA (2023); aceitabilidade, anotação do estudo. Os cabeçalhos primários 89714/p.20, 89800/p.88 e 89848/p.138 foram lidos. O coordenador conferiu também `data/consolidated/gold/dataset_gold.json`: entrada `consolidated-spreadsheet-chunk-0523`, três códigos e dimensão nominal100 MM. | O caderno sustenta a identidade dos serviços; não recebe autoria da política de aceitabilidade. O conjunto permanece ilustrativo, não regra para toda entrada. O relato do autor sobre conferência técnica continua identificado como próprio. |
| 31 / H0182, F0645, objeto 31 | Título organizacional “Como avaliamos os conjuntos de decisões”, inclusive no texto acessível derivado do título. Definições creditadas, fórmulas, exemplo sintético, zeros e média por descrição permanecem. Conexão 30→31 prepara métricas intermediárias; 31→32 distingue essas medidas do Hit final. | Não se atribui autoria da teoria ao estudo. O exemplo continua sintético; não se modifica denominador, regra de avaliação ou resultado publicado. |

O coordenador examinou novamente a distinção de origem por proposição, crédito na frase/figura pertinente, preparação conceitual, ausência de nova garantia, correspondência de texto/fala/objeto e conexões acima. As pendências bibliográficas/integridade do registro integral continuam: não foi lançado PASS global em F21, C01 ou demais critérios por consequência deste relatório. Os dados e fontes das unidades inalteradas não recebem aprovação automática.

## Inspeção das seis imagens alteradas

Foram reabertas individualmente as telas 7, 28 e 31 do navegador e seus rasters PDF atuais. Na 7, a glosa ocupa duas linhas abaixo dos cartões, com crédito legível e sem tocar o rodapé. Na 28, as três colunas e o conjunto preservam a hierarquia; a legenda de largura integral distingue documento e anotação, mantendo a ressalva. Na 31, o título cabe em uma linha e preserva as fórmulas/legendas e os três cartões do exemplo. Nas três, direção de leitura, rótulos, contraste e moldura permanecem claros; nenhuma fonte foi reduzida.

Uma primeira disposição do crédito dentro do cartão28 foi rejeitada pelo teste de navegador: a ressalva terminava em y843,67, além da área admitida. O crédito foi reposicionado para a legenda da figura. O comando foi repetido e não acusou corte ou colisão. O primeiro êxito da exportação PDF não foi usado para ignorar essa reprovação de layout.

## Execuções reais

- Quatro novos testes de preservação foram escritos antes dos reparos: os quatro falharam nos defeitos esperados; os três testes anteriores desse arquivo passaram. Esse relato registra a observação da execução, não simula um arquivo de stdout inexistente.
- Após os reparos e o reposicionamento28: **49 testes passaram**, sem falha ou skip; log em `validacao/testes-unitarios.txt`. Eles verificam preservação e discriminadores, não implicação científica por regex.
- Conteúdo recompilado durante o pacote; build executado após as alterações. Dois avisos já conhecidos de diretiva `use client` de Lucide permanecem, sem falha de build.
- Navegador: 45 telas, 45 falas verificadas, nenhuma composição pendente, corte ou colisão entre objetos textuais independentes. As interseções de linhas dos títulos1/2/4/18/20 permanecem como diagnósticos para inspeção, não foram apagadas.
- PDF: 45 páginas, 960×540 pt, texto nativo/vetores, SHA-256 `9b83bb3454277571321a7b61777aaddc10ea856370499f4b2e5828d46f0d53b1`.
- Comparação tela/impressão: zero divergências acima do orçamento geométrico declarado, com1.213 diagnósticos menores preservados. Não é equivalência pixel a pixel.
- Regressão real por `Buffer.equals` contra o checkpoint: 84/90 imagens idênticas; mudaram somente7/28/31 nas duas mídias. A fala14 mudou independentemente. Recibo: `regressao-atribuicao-v7.json`.
- O artigo e `src/content/results.json` mantêm seus hashes; nenhuma nova execução experimental foi feita.

## Registro científico e trabalho restante

Captura v7: 45 telas/falas,627 blocos HTML,79 textos SVG e332 objetos DOM, com manifesto novo e histórico preservado. Contrato e rascunho mecânico foram reconferidos. A primeira tentativa do checkpoint de rascunho foi bloqueada por falta de âncora local; a seguinte exigiu reconciliação explícita das pendências anteriores. Ambas foram corrigidas com evidência, sem dispensar as verificações: fila bibliográfica anterior/atual vazia, histórico anterior acrescentado, QT-GRAFO-01 e avisos remotos ainda abertos.

Os 74 julgamentos locais das telas24/25 foram reconciliados novamente pelo mesmo núcleo já examinado, usando contexto completo, posições relativas, texto, DOM, fala, fontes e imagens idênticos. Um prefixo novo distingue os testemunhos v7. Comparação independente de conjuntos e três contraexemplos confirmaram o recorte:70 PASS/4 NA, sem alterar outros campos; nenhum erro novo no gate. Isso não aprova F21 ou o restante das unidades.

Faltam a validação pós-gravação do parecer parcial23–45, a reconciliação dos pareceres semânticos/visuais com esta versão, os demais critérios científicos e os gates integrais. O deslize `c=10` do parecer parcial não foi incorporado: a fórmula/conta do slide26 continua com60. Não há pedido novo de download ao usuário nem promessa de ausência de plágio ou perfeição.
