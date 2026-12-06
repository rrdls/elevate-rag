# Rechecagem C02 — tela 17, v6

**PASS localizado**, após novo exame da tela, fala e dependências. Este juízo não é cópia do motivo C02 antigo nem consequência do reparo C03.

## Escopo e versão

Público: pesquisadores de Ciência da Computação sem conhecimento prévio de Engenharia Civil/SINAPI. Foram usadas as skills `create-html-slides` e `write-scientific-text`, com seus recursos obrigatórios já lidos nesta cadeia e releitura do catálogo/protocolo HTML nesta tarefa. Não houve revisão ampliada de atribuição, quantitativos, produção ou registro canônico.

- PNG17 SHA-256: `76287b1734e98d816802fa63fe50451f4a41b1fb7a2ba445b50569b43af21f83`.
- Fala canônica: P0247, frases F0302–F0308, linha745 do composto v6. Hash do texto exato do parágrafo, sem delimitadores Markdown: `3fe00973b4baffd7058fe0773033a0d9d773407e57466c8e1ac522a928e8fd58`.
- Hash alternativo das sete frases unidas por LF, sem LF final: `c11193085014f077fbf3ce198f0bec9bdbdc5e524fae0aa77b37301acd4593d0`.
- Composto v6: `e36182004d9705554465b77a5a561045c610952c2a01d1c1c7bf1e8663c35c31`.
- Inventário v4: `12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc`.
- Roteiro: `9cf1ca2965d9ef680d451ffe10e2f8ad6d8b47aca75fcb604df40b89217ff972`.

## Exame conceitual atual

| Dependência / percurso | Evidência localizada | Juízo C02 |
| --- | --- | --- |
| Entrada descritiva | Tela16/F0276–F0284 mostra a linha e sua concatenação; tela17/F0285 e F0302 retomam descrição + opções do grafo → escolha pelo modelo. | O leitor sabe qual texto entra e que não está sendo estimada uma quantidade de serviço. |
| Classe | Tela15/F0247–F0250 associa INHI a instalações hidrossanitárias e INEL a instalações elétricas; F0264 explicita água/esgoto e instalações elétricas. Tela17/F0304 expande novamente a opção INHI. | A sigla não precisa ser conhecida de memória. O exemplo prepara uma categoria ampla do catálogo, não uma classe de programação. |
| Grupo funcional | F0292–F0293 nomeia o nível e o exemplifica por “Contexto de esgoto”; F0298–F0299 e F0303–F0304 o situam entre a classe e o caderno. | O exemplo fornece significado operacional acessível: um agrupamento temático dentro do caminho considerado. Não é só nome de ferramenta ou sigla sem referente. Não se pressupõe domínio da taxonomia inteira. |
| Caderno/documentação | Tela13/F0188 e F0202 apresenta a composição/código/descrição/árvore em um caderno real; tela17/F0296–F0299 e F0303–F0304 retoma “Tubos e conexões”. | “Documentação” tem objeto concreto anterior: unidade que reúne composições, não arquivo privado inexplicado. |
| Transformações e saída deste trecho | Três cartões ordenados com opções do grafo acima de cada decisão; setas entre classe, grupo e documentação. F0302–F0304 explica o condicionamento e F0308 sua consequência. | Pode-se acompanhar a entrada, as escolhas sucessivas e o contexto documental resultante. Não se exige que esta tela já explique toda a recuperação, que continua nas telas18–21. |
| Família mencionada na ressalva | Tela12/F0187 já liga componente original à família TUBO, sem igualá-los; tela18/F0314–F0315 e F0320–F0324 desenvolve sua expansão. | Na tela17, “famílias” só delimita o relato de alternativas, sem exigir compreender antecipadamente a operação completa da tela18. |

A preparação é operacional e por exemplo: categoria ampla → contexto de esgoto → caderno de tubos e conexões. Não depende de um glossário privado para seguir essa transformação.

## Rótulo único versus múltiplas classes

A fala atual separa três enunciados, sem afirmar que um mesmo protocolo executou ambos:

1. F0305: o **artigo descreve** classe com rótulo único.
2. F0306: a **implementação inspecionada admite múltiplas classes conhecidas**, sem corte para a primeira; a mesma frase diz que a inspeção não certifica a configuração histórica.
3. F0307: o artigo relata até três opções para etapas seguintes; isso não é estendido às classes por inferência.

Para o público de Computação, “rótulo único” e “múltiplas classes, sem corte para a primeira” explicam a diferença em linguagem direta. O único INHI desenhado é identificado como caminho do exemplo, não prova de que o código sempre conserve só uma classe.

Confrontei apenas as fontes necessárias a essa compreensão: artigo, §3.3/l.98, declara `Class Selection is single-label`; código atual `_filter_sinapi_class_result`, l.1072–1092, preserva classes conhecidas distintas, e l.3098–3117 transmite sua lista às decisões seguintes. `GraphDBStore.list_functional_groups`, l.240–284, fornece grupos por classe; `component_entries_by_functional_group`, l.334–379, liga o grupo aos cadernos/componentes. São evidências do papel dos níveis, não certificação do experimento histórico.

## Decisão e limites

C02/S017: **PASS**, com motivo novo acima. Não resta termo de construção indispensável sem exemplo/referente acessível para acompanhar estas três decisões. Nenhuma falha C03 antiga foi usada para manter ou negar este resultado.

Não foram aprovados C01, C03, C04, F21, gate científico ou deck. Não foram alterados slides, fala, canônico, pareceres anteriores ou Git; QT-GRAFO-01 e pendências de atribuição permanecem fora desta rechecagem. Mudança da imagem/fala ou das preparações localizadas exige reavaliar este juízo.

