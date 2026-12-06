# Rechecagem de tamanho e pixels — telas 22–40, v2

**Lote anterior resolvido neste freeze:13 grupos medidos em 24 px e19 screenshots abertas individualmente.** Há57PASSlocalizados em T02/V04/V02; isto não aprova a ciência ou o conjunto. O PDF novo continua pendente de exportação/exame.

## Versão

- Navegador: COMPLETED / ACCEPTANCE_TEST, 2026-10-18T02:21:45.620Z;45 telas.
- Recibo SHA-256: `f75b098e69334e3303c748e4c1cf85c236e066e62efcf82b4058802f461f678f`.
- Snapshot de inspeção: `/tmp/eniac-screen22-40-v2.DCqe8r`.
- Medição complementar: 2026-10-18T02:24:40.842Z; fontes prontas; arquivos de composição estáveis antes/depois.
- CSS SHA-256: `310871e2a44c87271a0afe9d4e2fa69af3909ef9b5ead7f3cc09e2dd1bcaa4af`.
- JSON de conteúdo SHA-256: `4a1cc794c9843a66171cdae3101f14c75cb4b0ae414890c6801f732df5486ee2`.

Os 19 PNGs congelados correspondem aos hashes das imagens do recibo. Não inferi resultado visual somente do seletorCSS, de teste semoverflow ou de parecer anterior. Reabri também as telas de regressão sem reparo específico.

## Lote de 13 reparos

Todos os elementos M01–M13 do inventário anterior foram medidos em 24 px. Isso inclui recorte positivo27; ausência de segunda anotação28; papéis/condições29; convençãoF1zero31; condições Gemini/k32–33; sentido das métricas34; elegibilidade/modelo35; unidade/atribuição dos tokens36; estatuto e limites do trace38.

Na 36, o padding vertical da tabela passou para 12 px, mas a fonte das células continua 24 px. Inspecionei as seis linhas, resumo de chamadas, aviso e nota. O último contorno de texto fica em y827,359375; a régua do rodapé está em 844: **16,640625 px de folga**, sem glifo cortado. Não concluí isso apenas pela ausência de alerta automático.

## Exame localizado

| Tela | T02: limites/cortes | V04: colisões | V02: função e tamanho |
| --- | --- | --- | --- |
| 22 | PASS — A entrada e os sete cartões cabem; o último valor em duas linhas termina dentro do painel. A nota auxiliar termina em y821,70, acima da régua844. | PASS — As seis setas ocupam as folgas entre cartões, sem passar pelos nomes/valores; números e títulos de etapa não se encobrem. | PASS — Entrada26, estatuto24, nomes24, valores25, códigos28. Índices20 apenas numeram etapas; a nota18 reitera estatuto já24 e informa abreviação. |
| 23 | PASS — Descrição e contexto ocupam painéis separados; a frase inferior mantém duas linhas e a chamada final cabe inteira. | PASS — Setas entre documento, painéis e banco ficam nos corredores; não cruzam a lista de metadados. | PASS — Lead30, corpo26, índice29, aviso28. As etiquetas13 são redundantes às expressões grandes 'para busca'/'metadados para a seleção'. |
| 24 | PASS — Os dois painéis e a conta cabem; a condição de vetores não nulos e a norma não são cortadas. Índices da fórmula estão visíveis. | PASS — Ícones e setas verticais não encobrem texto; fórmula, definição e caixa de exemplo estão separadas. | PASS — Definição/norma24, codificador24, fórmula29 com subíndices22, exemplo24, conta26 e resultado48. Etiquetas13 repetem função/condição grande; notas18 creditam/recapitulam o exemplo declarado sintético24. |
| 25 | PASS — Vocabulário, vetor esparso, fórmula, parâmetros e caixa1/1,375cabem nos dois painéis; consulta/aviso não se encontram. | PASS — Fórmula não invade a borda; linhas de frequências/índices/valores estão separadas, assim como os dois pesos do exemplo. | PASS — Estatuto24, vocabulário26, índices/valores24, fórmula26/subíndice22, parâmetros24 e condição sintética24. Notas18 fornecem crédito e recapitulação da saturação visível na fórmula/conta; não são a única definição. |
| 26 | PASS — Três listas, fórmula e os dois conectores cabem; a lista fundida não perde o terceiro item e a nota inferior cabe em uma linha. | PASS — Setas ficam entre blocos; as três posições de cada lista permanecem distintas da letra correspondente. | PASS — Estatuto24, fórmula28, c/posição24, nomes30, letras36 e posições22. Notas18 reiteram exemplo didático e somas auxiliares, sem retirar o mecanismo grande. |
| 27 | PASS — A qualificação ampliada ocupa duas linhas até y821,61; três projetos e quatro contagens permanecem completos. | PASS — As três setas estão nas folgas entre contagens; nova nota não toca o aviso nem o rodapé. | PASS — Projetos27, contagens75, rótulos25, aviso28; recorte de avaliação e exclusão de referência vazia agora24. |
| 28 | PASS — A ressalva ampliada fica em uma linha até y821,61; cartões, códigos e suas alternativas permanecem íntegros. | PASS — Setas ficam entre os cartões; ícones, nomes e conjunto de códigos não se encobrem. | PASS — Cabeçalhos30, papéis26, códigos24, estatuto das alternativas26, limites28; ausência de segundo anotador agora24. |
| 29 | PASS — Quatro rótulos ampliados cabem sem quebrar; a qualificação final ocupa duas linhas até y821,61. | PASS — Rótulos24 não encostam nos números100; métodos, modelos, k e K continuam em quatro colunas separadas. | PASS — Papéis24, valores100, listas26, condições/compartilhamento28 e qualificação comparativa24; k/K estão explicitamente nomeados em tamanho legível. |
| 30 | PASS — As definições de Candidate Recall e Hit permanecem em duas colunas, com duas linhas cada; exemplo/aviso estão completos. | PASS — A seta central não cruza o códigoA/B/C; ícones de acerto/erro ficam ao lado dos próprios textos. | PASS — Estatuto24, conjuntos30, referência27/37, cabeçalhos30, definições26 e limite28. Não há exceção material sub24; apenas moldura. |
| 31 | PASS — Título em duas linhas, fórmula, três cartões e nota ampliada cabem; convenção zero termina até y821,61. | PASS — Pares de atributo, ícones de acerto/erro e score50% não se sobrepõem; nota não encosta no aviso. | PASS — Definições26, fórmula30, estatutos24, pares25/27, resultado90 e média28; convenção zero agora24. Contagens22 são rótulos do exemplo. |
| 32 | PASS — Todos os pares de barras e a escala0–100 estão visíveis; o cartão mostra condição, dois percentuais e diferença sem corte. | PASS — Legenda fica acima da área de barras; o eixo100 não cruza a nota; condição ampliada tem separação dos percentuais. | PASS — Condição do cartão agora24; rótulos SVG efetivos23,74–27,54; legenda23, contagens22, diferença45/unidade23. Nota18 repete escala e limite não causal discutido no bloco de alcance. |
| 33 | PASS — Seis pares e escala inteiros; condição24 e a diferença3casos cabem no cartão, cuja explicação ocupa duas linhas. | PASS — Nenhum valor de barra encosta no cartão; condição não colide com97,46%; legenda e eixo estão separados. | PASS — Condição agora24; rótulos SVG efetivos23,74–27,54, legenda23, contagens22, diferença45 e explicação23 como rótulo quantitativo. Nota18 retoma a definição já grande na30. |
| 34 | PASS — Quatro linhas da tabela e a nota ampliada cabem; a última linha termina antes do aviso, e a nota até y821,61. | PASS — ColunasEtapa/Métrica/n/Valor permanecem alinhadas; valores não invadem células vizinhas ou linhas de separação. | PASS — Condição30, cabeçalhos22, células27, aviso28; interpretação lista/F1 e presença/Hit agora24. |
| 35 | PASS — Rótulos de elegibilidade cabem em uma linha; números/denominadores e nota de modelo/k terminam dentro dos limites. | PASS — Dois cartões têm folga entre rótulos24, números110 e n30; a qualificação inferior não encosta no aviso. | PASS — Elegibilidade/top1 agora24, n30, resultados110, média/subconjunto26, aviso28 e condição Gemini/k agora24. |
| 36 | PASS — Seis linhas completas, nota24 em duas linhas. Texto do corpo termina em y827,36; régua de rodapé em844, com16,64 px de folga; nenhum glifo cortado. | PASS — A nova altura de linhas da tabela não encobre separadores; resumo de chamadas e cabeçalho estão separados. Nota não toca o aviso ou a régua. | PASS — Células24 preservadas apesar do padding12; tags24; chamadas35; cabeçalhos/rótulo de chamadas22; unidade/contadores/totais não arredondados agora24. |
| 37 | PASS — Quatro linhas e as três colunas de k estão completas; universo positivo aparece inteiro no aviso; nota fica acima do rodapé. | PASS — Colunas de contagens, nomes dos quatro sistemas e aviso não se encobrem; caption tem região própria. | PASS — População30, cabeçalhos22, células27, universo positivo28. Nota18 registra proveniência dos valores centrais e reitera o título, não a única definição do universo. |
| 38 | PASS — Legenda24 e nota24 cabem; qualificação final ocupa duas linhas até y821,61. Todos os cinco estágios e círculos são visíveis. | PASS — Setas ficam entre nós sem cruzar nomes; 'Recuperação e corte' tem duas linhas dentro do painel, e legenda não toca aviso. | PASS — Etapas26, legenda de estatuto/forma agora24, ação/erros28 e limites de consulta agora24. Índices20 somente enumeram etapas nomeadas. |
| 39 | PASS — Quatro limites cabem; o último em duas linhas termina antes do aviso, sem corte ou invasão do rodapé. | PASS — Ícone separado da lista; números não atravessam texto; réguas finas não cruzam glifos. | PASS — Limites29 e aviso28. Índices20 apenas enumeram; 'ALCANCE DA EVIDÊNCIA'18 é orientação redundante, não única limitação. |
| 40 | PASS — Quatro propostas, ícone e aviso são exibidos inteiros; não há último item perdido ou texto sobre rodapé. | PASS — Lista ocupa coluna própria; índices e ícone não se encobrem com as frases; aviso está separado. | PASS — Propostas29 e aviso28. Índices20 enumeram; 'AGENDA DE PESQUISA'18 repete o título/aviso, não declara capacidade adicional. |

Exceções comuns: ENIAC/projeto 18 px,seção 15 px,contador 17 px são moldura recorrente. Rótulos quantitativos/tabulares22–23 px satisfazem o mínimo 22 px para essa função. Captions remanescentes 18 px foram justificadas por conteúdo redundante/crédito/localização de exemplo; não dispensadas porque se chamam caption. Os estatutos e condições materiais reparados estão 24 px.

## Limites

Não reavaliei T01/paridadePDF, T03/fontes efetivamente embutidas, critérios científicos, direitos, sala/projetor ou outras telas. As falas 29/39 foram alteradas pelo coordenador e exigem a revisão científica correspondente; esta regressão não as certifica. Todos os 19 PDFs deverão ser abertos após reexportação e confrontados com estes pixels, sem herdar PASS.

Medições, hashes por imagem, 13 fechamentos e 57 juízos: `revisao-tamanhos-22-40-v2.json`. Nenhuma edição no app/canônico; nenhum commit.

