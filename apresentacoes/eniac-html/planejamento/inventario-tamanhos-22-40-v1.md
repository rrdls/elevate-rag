# Inventário consolidado de tamanhos materiais — telas 22–40

Medição realizada em 2026-10-18T02:17:15.608Z. Dezenove telas percorridas no DOM atual, com fontes carregadas e canvas 1600×900. Arquivos de composição permaneceram com os mesmos hashes antes/depois. O JSON preserva todos os grupos de nós visíveis; o diagnóstico não foi deduzido somente de nomes de classes.

Há **13 grupos de reparo em 10 telas**. Isto não é aprovação visual/científica nem parecer do PDF novo, ainda pendente. Não modifiquei conteúdo, app ou registros canônicos.

## Lote de reparos

### V02-M01 — tela 27: population

- Elemento: “Recorte de avaliação → 354 descrições com referência não vazia. Duplicatas exatas consolidadas; casos sem referência não vazia não integram a avaliação publicada.”
- Função: Condição de inclusão e universo do benchmark; '354 casos avaliados' sozinho não explicita o recorte positivo.
- Tamanho: 18 px; diagnóstico localizado: FAIL/V02.
- Reparo: Tornar o recorte de referência não vazia conteúdo de24 px, no aviso/corpo ou em caption específica ampliada. Consolidar duplicatas pode permanecer como detalhe metodológico, mas não ocultar a população.

### V02-M02 — tela 28: annotation-limit

- Elemento: “Sem segundo anotador independente documentado.”
- Função: Limitação do procedimento de anotação mostrado; não é identificação bibliográfica. Embora reapareça em39, é a ressalva do próprio método aqui.
- Tamanho: 18 px; diagnóstico localizado: FAIL/V02.
- Reparo: Exibir essa ressalva em24 px; não é necessário repetir o parágrafo inteiro em outra tela.

### V02-M03 — tela 29: protocol-roles

- Elemento: “ESTRATÉGIAS · MODELOS · CANDIDATOS · SAÍDAS FINAIS”
- Função: Rótulos de função dos quatro painéis; CANDIDATOS/SAÍDAS FINAIS fazem o vínculo central k/K que o título promete.
- Tamanho: 13 px; diagnóstico localizado: FAIL/V02.
- Reparo: Ampliar os quatro rótulos para24 px, ou mínimo22 px como rótulos de diagrama; não reduzir os valores/listas.

### V02-M04 — tela 29: comparison-controls

- Elemento: “Mesmas entradas, universo e limite final; núcleo de instruções comum, com pós-controles diferentes.”
- Função: Condições da comparação de implementações completas, não crédito. A remissão 'Ver fronteiras...21' pode ser acessória, mas a distinção substantiva precisa legível.
- Tamanho: 18 px; diagnóstico localizado: FAIL/V02.
- Reparo: Corpo/qualificação em24 px. A remissão pode permanecer18 px se a condição material estiver legível.

### V02-M05 — tela 31: f1-zero

- Elemento: “Convenção do avaliador: denominadores nulos produzem zero; quando precisão + revocação = 0, F1 = 0.”
- Função: Convenção operacional para os casos em que as frações/fórmula exibidas não estão definidas; não está no restante do corpo.
- Tamanho: 18 px; diagnóstico localizado: FAIL/V02.
- Reparo: Expor a convenção em24 px, com separação suficiente da fórmula e do rodapé.

### V02-M06 — tela 32: highlight-condition

- Elemento: “GEMINI · k = 15”
- Função: Condição do cartão de destaque. A cor/sombreamento da última linha não substitui a etiqueta de modelo e k.
- Tamanho: 13 px; diagnóstico localizado: FAIL/V02.
- Reparo: Tornar o rótulo do cartão24 px (ou mínimo22 px por função de rótulo quantitativo).

### V02-M07 — tela 33: highlight-condition

- Elemento: “GEMINI · k = 15”
- Função: Condição do cartão de destaque e dos três casos de diferença entre presença e seleção.
- Tamanho: 13 px; diagnóstico localizado: FAIL/V02.
- Reparo: Tornar o rótulo do cartão24 px (ou mínimo22 px por função de rótulo quantitativo).

### V02-M08 — tela 34: stage-metric-scope

- Elemento: “F1 de classe avalia a lista de rótulos; não é acerto da primeira opção. Hit preserva ao menos uma alternativa compatível.”
- Função: Define como ler as métricas distintas da tabela; o aviso de que não é funil homogêneo não substitui essas definições.
- Tamanho: 18 px; diagnóstico localizado: FAIL/V02.
- Reparo: Exibir em24 px, preservando a distinção lista/F1 e presença/Hit.

### V02-M09 — tela 35: attribute-eligibility

- Elemento: “COM ATRIBUTOS NA REFERÊNCIA · COMPONENTE TOP-1 CORRETO”
- Função: O primeiro rótulo é o único texto do cartão esquerdo que especifica a elegibilidade n348. O segundo é parcialmente repetido no corpo do cartão direito, mas deve manter hierarquia pareada.
- Tamanho: 13 px; diagnóstico localizado: FAIL/V02.
- Reparo: Ampliar ambos para24 px; preservar n348/n325 e a média por descrição em tamanho atual.

### V02-M10 — tela 35: attribute-model

- Elemento: “Gemini 3.1 Flash Lite · k = 15.”
- Função: Modelo e limite dos dois subconjuntos; vir da configuração anterior não dispensa identificar a condição dos números nesta tela.
- Tamanho: 18 px; diagnóstico localizado: FAIL/V02.
- Reparo: Mover/replicar a condição em texto24 px. O restante da caption que repete denominadores distintos/não causalidade pode continuar acessório, pois n e aviso já são grandes.

### V02-M11 — tela 36: tokens-unit-accounting

- Elemento: “Tokens médios por descrição em milhares, como no artigo; razões calculadas dos totais não arredondados. Contadores atribuídos ao caminho completo, com etapas compartilhadas entre valores de k.”
- Função: Unidade, estatística, origem da razão e atribuição dos contadores. O sufixo k nas células não informa sozinho que são médias por descrição nem o compartilhamento.
- Tamanho: 18 px; diagnóstico localizado: FAIL/V02.
- Reparo: Levar unidade e atribuição operacional a24 px; considerar título/lead curto e nota separada. Preservar a informação sobre totais não arredondados, em24 px se indispensável à leitura da razão.

### V02-M12 — tela 38: trace-example-status

- Elemento: “Círculos: alvos aceitáveis hipotéticos; cheio = mantido; contorno = ausente após recuperação e corte.”
- Função: A legenda ultrapassa mínimo22 px de rótulo, mas inclui o estatuto material de exemplo hipotético; o design-system exige tamanho de conteúdo para esse estatuto.
- Tamanho: 23 px; diagnóstico localizado: FAIL/V02.
- Reparo: Aumentar a legenda para24 px; se separar, deixar o estatuto hipotético em24 px e a legenda de formas≥ 22 px.

### V02-M13 — tela 38: trace-limit

- Elemento: “Diagnóstico das saídas, não acesso ao raciocínio interno do modelo. O registro de consulta da ramificação conserva a última consulta expandida.”
- Função: Delimitação do que o trace torna inspecionável e da incompletude real do registro. Não é simples crédito/proveniência.
- Tamanho: 18 px; diagnóstico localizado: FAIL/V02.
- Reparo: Dar24 px à delimitação e à condição de última consulta, eventualmente em duas telas se faltar área. A frase 'Diagrama conceitual' é redundante se o estatuto hipotético estiver24 px.

## Cobertura completa, por função

Textos de conteúdo devem ter≥ 24 px; rótulos de diagramas/tabelas≥ 22 px. Uma legenda que também declara o estatuto sintético/hipotético material precisa respeitar tamanho de conteúdo. Subíndices22 px conservam a hierarquia matemática e foram medidos separadamente.

| Tela | Materiais medidos (px no canvas) | Exceções/pendências localizadas |
| --- | --- | --- |
| 22 | Título66; entrada26; estatuto ilustrativo24; passos24/25; códigos28. | Índices20 são enumeração; caption18 repete estatuto já24 e avisa abreviação de rótulos. |
| 23 | Título66; lead30; descrição/metadados26; índice29; limite28. | Cabeçalhos13 são redundantes: corpo26 explicita 'para busca' e 'metadados para a seleção'. |
| 24 | Título66; definição/norma24; codificador24; entradas26; fórmula29/subíndices22; exemplo24; conta26; resultado48; limite28. | Cabeçalhos13 repetem representação/condição expressa em corpo24; caption18 credita/recapitula operação e números sintéticos já24. |
| 25 | Título66; lead30; estatuto24; vocabulário26; índices/valores24; fórmula26/subíndice22; parâmetros24; condição sintética24; pesos25; consulta24; limite28. | Cabeçalho13 identifica seção/dependência; créditos18 e recapitulação18 não são a única fórmula, parâmetro ou estatuto. A sublinearidade é visível no exemplo1→1,2→1,375. |
| 26 | Título66; listas30/36 e posições22; estatuto24; fórmula28; constante/posição24; definição/limite28. | Caption18 repete caráter didático já24, fornece somas auxiliares e ressalta não somar escores brutos; a operação grande soma posições. |
| 27 | Título66; projetos27; contagens75; rótulos25; códigos distintos28. | Recorte positivo18 é material: M01. |
| 28 | Título66; cabeçalhos30; papéis26; códigos24; estatuto das alternativas26; definição/limite28. | Ausência de segunda anotação18 é limitação metodológica: M02. |
| 29 | Título66; valores100; métodos/modelos/limites26; condição temperatura28; compartilhamento28. | Rótulos13 e condições de comparação18: M03–M04. |
| 30 | Título66; referência27/37; estatuto24; painéis30; códigos30; definições26; limite28. | Sem texto material sub24; moldura continua orientação/contador. |
| 31 | Título66; definições26; fórmula30; estatuto24; pares25/27; resultado90; contagens22; média28. | Contagens22 são rótulos do exemplo. Convenção de denominador zero18: M05. |
| 32 | Título66; N30; rótulos SVG efetivos23,74–27,54; legenda23; resultados72/48; contagens22; diferença45; unidade23. | Condição de destaque13: M06. Caption18 repete escala/métrica e limite não causal expresso no bloco de discussão; não contém a única escala/unidade. |
| 33 | Título66; N30; rótulos SVG efetivos23,74–27,54; legenda23; resultados72/48; contagens22; diferença45; rótulo23. | Condição de destaque13: M07. A definição de presença de ao menos um alvo já foi materialmente exibida em30. |
| 34 | Título66; condição30; cabeçalhos22; células27; aviso28. | Cabeçalhos22 são rótulos de tabela. Delimitação lista/F1 e presença/Hit18: M08. |
| 35 | Título66; top1/denominadores30; resultados110; média/subconjunto26; limitação28. | Elegibilidade13 e condição de modelo/k18: M09–M10. |
| 36 | Título66; chamadas35; métodos/modelos24; rótulo de chamadas22; cabeçalhos22; células24; limite28. | Correção das tags confirmada. Unidade/contadores/razão18: M11. |
| 37 | Título66; população30; cabeçalhos22; células27; universo positivo28. | Caption18 distingue proveniência dos valores intermediários e reitera limite do título; não sustenta sozinha a população ou os rótulos. |
| 38 | Título66; lead30; etapas26; legenda23; ação/erros28. | Estatuto hipotético23 e limites de trace18: M12–M13. Índices20 apenas enumeram etapas já nomeadas. |
| 39 | Título66; quatro limites29; aviso28. | Índices20 apenas enumeram; 'ALCANCE DA EVIDÊNCIA'18 é título ornamental redundante ao título/limites. |
| 40 | Título66; quatro propostas29; aviso28. | Índices20 apenas enumeram; 'AGENDA DE PESQUISA'18 é orientação redundante ao título e aviso, não capacidade científica nova. |

Moldura comum, fora do argumento: ENIAC/linha de projeto18 px, seção15 px, contador17 px. São orientação recorrente, não definição, condição ou legenda única de dado. Esta classificação não dispensa a inspeção dos pixels; não aprovei o PDF por ela.

Nas 32/33, os SVGs têm escala efetiva menor que 1:25 unidades→23,738839 px,29→27,537054 px,26→24,688393 px. Esses itens são rótulos quantitativos e passam o limiar 22 px; não foram comparados cegamente ao mínimo 24 px de prosa.

## Encaminhamento

Aplicar um pacote de correções, recompilar, repetir navegador e exportação; congelar a nova versão e reabrir todos os 19 pares PDF–browser. Não promover esta sondagem a PASS para T01/T02/V04 ou ciência. Se24 px gerar excesso, redistribuir conteúdo ou dividir tela, preservando os limites; não reduzir a fonte para encaixar.

Hashes e medições integrais: `inventario-tamanhos-22-40-v1.json`. Os arquivos atuais foram medidos, não editados. Nenhum commit.

