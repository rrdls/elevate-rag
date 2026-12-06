# Parecer de planejamento — ontologia e construção do grafo SINAPI

Escopo: proposta editorial para apresentação do artigo em dez minutos, dirigida a cientistas da computação sem conhecimento presumido de engenharia civil. Não é roteiro final, aprovação científica de falas futuras nem aprovação de figuras. Não foram alterados slides, aplicativo, dissertação, dados ou Git nesta tarefa. A revisão usa a skill local `write-scientific-text`; os testes abaixo orientam a futura redação e não substituem seu inventário e gate.

## Recomendação

Reservar dois minutos efetivos para a ontologia e a construção do grafo, em dois movimentos distintos, seguidos de aproximadamente 75 segundos para o método de vinculação. Apresentar antes o problema civil com uma única figura de instalação, de modo que os dois minutos não sejam consumidos explicando pela primeira vez os objetos representados. Recomendo um exemplo recorrente: tubo PVC de dimensão nominal 100 mm, sem posição de instalação informada.

A narrativa deve apresentar **dois produtos conectados**: a representação do catálogo construída pelos autores e a aplicação dessa representação à vinculação. Essa separação corresponde às contribuições declaradas no artigo, que incluem tanto o grafo quanto o pipeline e sua avaliação. [E1, Introdução, contribuições; §3.2–3.3]

O destaque da ontologia não deve depender de inflar sua expressividade: o esquema preservado declara tipos de entidade e propriedades, enquanto o acesso examinado percorre relações materializadas; o construtor atual não executa inferência. [E3; E4, `build_graph`; E2, “Esquema conceitual: TBox, ABox e instâncias RDF”]

Regra pública de nomenclatura, solicitada pelo usuário: retirar “Chain KG”, “ChainKG” e variantes de cabeçalhos, notas, diagramas e nome dos arquivos finais. Usar “método proposto” e, quando necessário, “grafo de conhecimento desenvolvido na pesquisa a partir do SINAPI”, sem insinuar que o artefato é uma ontologia oficial da CAIXA. Caminhos internos de código podem permanecer no inventário de evidências, não na identidade visual da apresentação. Esta tarefa apenas planeja a remoção; não modifica o material anterior.

## Alternativas de narrativa

| Alternativa | Sequência proposta | Benefício editorial | Risco | Parecer |
| --- | --- | --- | --- | --- |
| A — domínio → representação → construção → aplicação | Instalação ilustrada → esquema/instâncias do mesmo tubo → origem documental e transformação → vinculação | O público já entende o que está sendo representado quando vê a ontologia; a construção fica reconhecível como trabalho de pesquisa | Precisa controlar o tempo da explicação civil | Recomendada |
| B — domínio → construção → representação → aplicação | Instalação → página SINAPI/árvore → RDF resultante → explicação de esquema/instâncias → vinculação | Valoriza a transformação concreta do documento e pode funcionar bem com revelação progressiva | A primeira passagem pode parecer apenas extração documental se o motivo da modelagem aparecer tarde | Boa alternativa se a figura do caderno for muito clara |
| C — pipeline primeiro, grafo depois | Entrada → sete etapas → diagrama do grafo → resultados | Favorece uma audiência que já conhece o domínio e quer rapidamente o algoritmo | Subordina a ontologia ao LLM e deixa seu processo de construção com aparência de detalhe de infraestrutura | Não recomendada para este pedido |

Não recomendo uma abertura com “o que é RDF” ou uma enumeração dos oito tipos do esquema. Prefiro definir TBox/ABox diretamente ao apresentar o modelo e seus registros concretos; a nomenclatura distingue terminologia e asserções, mas não acrescenta, por si, garantias de consistência documental. [E9, p.49; E2, seção de TBox/ABox]

## Orçamento editorial dos dois minutos

### Movimento 1 — o conhecimento que decidimos representar: 55 segundos

Objetivo de comunicação: deixar claro que a ontologia não é a nuvem de códigos e que o modelo foi escolhido para preservar diferenças técnicas do catálogo.

Proposta de percurso oral, ainda sem redação final:

1. Retomar o tubo e as posições de instalação já ilustradas.
2. Identificar o esquema como os tipos e relações comuns — TBox — e os registros concretos como as instâncias/asserções — ABox. [E9, p.49]
3. Mostrar apenas uma projeção útil do esquema: serviço, componente original, caderno e valor de atributo. Essas entidades e ligações existem na representação implementada. [E3; E6, registro de 89714]
4. Logo abaixo, ocupar as mesmas posições com o serviço 89714, o componente instalado em ramal, o caderno de esgoto e o valor de dimensão nominal 100 MM; o código é literal do recurso de serviço, não o próprio tipo ontológico. [E6, registro de 89714; E2, “Serviços e relações com os demais conceitos”]
5. Apontar a escolha de modelagem que será útil adiante: conservar o componente original, mas permitir selecionar uma família normalizada. O JSON curado agrupa em `TUBO` os originais de ramal, prumada e subcoletor. [E7, grupo `COMP_NORM_TUBO`]

Não colocar o grafo inteiro nesta tela. A seleção de quatro tipos deve ser legendada como “relações selecionadas”; os demais tipos podem aparecer em apoio. Evitar chamar `INHI` de subclasse de serviço: no grafo, a categoria INHI é instância de `ClasseSinapi`, e o serviço recebe seu próprio tipo `ServicoSinapi` e uma relação de pertencimento à categoria. [E3; E6; E2, TBox/ABox]

### Movimento 2 — de onde essas relações vieram: 65 segundos

Objetivo de comunicação: evidenciar transformação, decisões de representação e rastreabilidade, sem afirmar extração perfeita.

Proposta de fluxo visual com cinco estados, cada qual com um pequeno exemplo real:

| Estado | Objeto visual proposto | Transformação a explicar | Base consultada |
| --- | --- | --- | --- |
| Documento | Recorte da composição 89714, com código e árvore visíveis | Identificar a fonte técnica e a composição, em vez de usar ícone genérico de PDF | E8, p.20 |
| Caminho ativo | Imagem `image-0005.jpg`: componente em ramal → 100 MM, com as outras dimensões esmaecidas | Leitura multimodal solicita caminho ativo e separa alternativas; resposta não é verdade garantida | E5, prompt e `ExtracaoImagem`; E8 |
| Árvore enriquecida | Duas linhas de dados: componente original / dimensão; selo de origem com caderno e p.20 | Reunir caminhos e associar composição/código por registros de imagem e extração textual | E5, `insert_path`; E10, `enrich_notebook` |
| Modelagem e normalização | Três originais de instalação ligados a `TUBO`; manter 89714 junto ao original de ramal | Agrupamento autoral não apaga as diferenças nem declara os originais iguais | E7; E11, `_emit_component_normalization` |
| RDF consultável | Reaproveitar exatamente a pequena rede do movimento anterior, agora preenchida | Emitir serviço e relações a partir do caminho, preservando contexto e proveniência | E11, `_walk_tree`/`_emit_service`; E6 |

O caminho real visto na imagem de 89714 tem componente original instalado em ramal e dimensão 100 MM; **não acrescentar a ele um nó separado MATERIAL=PVC como se estivesse desenhado naquela árvore**. O material já integra o nome do componente nessa imagem. [E8, `image-0005.jpg`; E6, registro de 89714]

Proponho fechar o movimento com uma faixa discreta, separada da construção histórica: “manutenção atual: JSON-LD canônico → Turtle → consulta”. O builder atual carrega o JSON-LD, serializa Turtle e compara os conjuntos de triplas antes de publicar o arquivo; isso não é uma nova extração dos PDFs. [E4, `build_graph`/`build_ttl`; E2, “Construção e materialização”]

Para caber em 65 segundos, não explicar Base64, parâmetros de esforço, regras de assinatura, parser de unidade, serialização de literais ou infraestrutura GraphDB. São detalhes auditáveis do capítulo, mas não os considero necessários ao argumento oral central.

## Ligação com o método: aproximadamente 75 segundos

Usar a mesma rede e o mesmo tubo, sem introduzir um segundo exemplo. A pergunta editorial que liga os blocos é: “agora que o catálogo está estruturado, como uma descrição percorre essas opções?”. Trata-se de uma proposta de transição, não de uma frase final já aprovada.

Proponho três blocos maiores, com os sete nomes de etapa em segundo plano:

- **Interpretar:** classe, grupo funcional, caderno, componente e atributos. A descrição e as opções pertinentes entram nas decisões do modelo. [E12, arquitetura e etapas; E13, funções de resolução]
- **Consultar:** expandir `TUBO` para originais, filtrar o ramo, pontuar coincidências de atributos, reunir e cortar em `k`. Os atributos contribuem para escore, não são todos filtros obrigatórios. [E13, `_retrieve_class_component_branches`; E14, `original_components_for_normalized`/`search_services`]
- **Selecionar:** pedir ao modelo até `K=3` códigos finais a partir da lista de candidatos. Não dizer que a pertinência final é automaticamente garantida: a checagem de cardinalidade e a instrução de copiar não equivalem a validação integral dos códigos. [E12, “Desambiguação final”; E13, `_coerce_disambiguation_result`/`disambiguate_global_kg`]

O grafo, portanto, deve continuar visualmente presente como artefato de opções e relações, não ser substituído por um ícone de banco de dados depois de sua construção. Na fala, distinguir interpretação pelo modelo de operações sobre a representação, sem dizer que o grafo “entende” ou “certifica” a descrição.

## Figura de engenharia civil que deve preceder esse bloco

Proponho um corte esquemático de uma edificação de dois pavimentos, com um ponto de coleta indicado em cada pavimento, trechos horizontais até a tubulação vertical e um trecho inferior conduzindo até a tubulação enterrada. Não apresentar isso como projeto executivo nem como instalação efetivamente avaliada.

Exigências do futuro desenho:

- Ramal: destacar trecho horizontal que recebe dos pontos de coleta; prumada: destacar encaminhamento vertical; subcoletor aéreo: destacar trecho inferior antes de seguir para a tubulação enterrada. Essas funções são descritas no item5 do caderno. [E8, p.20–21]
- Separar graficamente o subcoletor aéreo da tubulação enterrada; não colocar o rótulo “aéreo” numa linha desenhada dentro do solo. [E8, p.21]
- Se houver setas de escoamento, não desenhar fluxo de esgoto pela ventilação. A definição documental de prumada também abrange ventilação; preferir mostrar explicitamente apenas um trecho vertical de esgoto no exemplo. [E8, p.21]
- Usar cor exclusivamente para as três posições e um vínculo consistente com os três códigos: 89714, 89800 e 89848; a identidade e as diferenças dessas composições estão documentadas. [E8, p.20/88/138]
- Mostrar “dimensão nominal 100 mm” como etiqueta do tubo ou detalhe transversal apropriado; não desenhar uma cota de 100 mm no sentido longitudinal.
- Manter uma marca evidente da lacuna: “o texto não informa a posição”. As três alternativas pertencem à referência do exemplo do artigo, não constituem três saídas de uma nova execução. [E1, §3.3]
- Incluir crédito CAIXA nas definições e identificar o corte como elaboração didática dos autores, sem copiar figura de terceiro sem atribuição.

O desenho futuro precisa de conferência técnica: este parecer especifica o que verificar, mas não aprova uma imagem ainda inexistente.

## Objetos visuais necessários e dispensáveis

Necessários: corte civil do exemplo; comparação alinhada esquema/instância; sequência documental com recorte real da árvore; pequeno agrupamento original→normalizado→originais; aplicação da mesma rede no linking. Sugiro distribuir esses objetos por três ou quatro telas além da capa, sem exigir uma tela para cada objeto e sem comprimir todos num único diagrama.

Não necessários na fala principal: ontologia completa de oito tipos com todas as relações, código Turtle extenso, SPARQL completo, logotipos de infraestrutura, histórico inteiro de normalização e todas as métricas de integridade. Uma tabela/consulta técnica pode ficar em apoio para perguntas, mas não esconder ali a explicação central de esquema, instância e origem documental.

Recomendo conservar o design aprovado, mas usar duas gramáticas gráficas distintas: rede de entidades para representação; sequência de estados/transformações para construção. Setas da rede devem ter relações nomeadas; setas do processo devem indicar transformação. Evitar usar a mesma seta sem rótulo para “é instância de”, “foi extraído de” e “vem depois”.

## Limites e fronteiras de versão

1. O artigo informa 3.174 serviços e 35 unidades de documentação no recorte. Proponho manter esses dois números na fala e retirar a enumeração de atributos, valores e grupos normalizados: o capítulo atual demonstra que o resultado dessas contagens depende do percurso e da versão. [E1, §3.2; E2, “Caracterização e verificação”]
2. O capítulo distingue 307 destinos normalizados na versão de junho e 306 na atual, sob a contagem ligada aos componentes usados pelos serviços; o total de 3.174 serviços do recorte permanece nas duas versões. Não misturar isso numa única lista de “tamanho do grafo”. [E2, tabela “Caracterização do recorte em duas versões”]
3. O agrupamento curado de componentes não é `owl:sameAs`, e os validadores da aplicação não são axiomas OWL de cardinalidade. O validador examinado conta um destino explícito por componente e verifica o tipo do destino. [E7; E15, `validate_applied_graph`; E2, TBox/ABox]
4. Proponho dizer “construção com apoio multimodal e decisões de representação/curadoria”, não “extração automática validada de toda a coleção”: os programas registram ausências e o campo `reviewed` não demonstra auditoria documental integral. [E5; E10; E2, fontes e verificação]
5. Não equiparar igualdade de triplas entre JSON-LD/Turtle a correção técnica das composições: a comparação garante preservação entre formatos no estado examinado. [E4, `build_ttl`; E2, materialização]
6. Se mencionar NeOn, fazê-lo como orientação de reaproveitamento/reengenharia de recurso não ontológico, não como protocolo integral de todas as fases supostamente executado; essa é a delimitação do capítulo atual. [E2, “Fontes e processo de reengenharia”]
7. Não dizer que um reasoner OWL verifica a compatibilidade técnica, nem inventar axiomas de domínio, alcance ou cardinalidade. Tampouco concluir que todo repositório remoto não usou inferência: a configuração disponibilizada menciona `rdfsplus-optimized`, e não comprova o estado histórico de todos os repositórios experimentais. O argumento apresentado deve depender das relações explícitas consultadas e dos controles efetivamente localizados. [E2, TBox/ABox; E3; `src/sinapi_graphdb/config/repo-config.ttl`]

## Critérios propostos para a próxima redação e o storyboard

Antes de produzir slides, o planejamento integrado deve demonstrar que o espectador consegue: identificar os três trechos civis; explicar por que o texto de entrada admite alternativas; distinguir o tipo de serviço do serviço 89714; apontar de onde vieram componente, dimensão e código; explicar o agrupamento TUBO sem apagar variantes; separar o fluxo de construção do fluxo de consulta; e localizar onde o modelo interpreta e onde a aplicação percorre/ordena relações.

A futura revisão deve bloquear: ontologia apenas nomeada; RDF apresentado como garantia de compatibilidade; esquema e registros confundidos; INHI desenhado como subclasse de serviço; normalização como igualdade entre componentes; dimensão que surge de um nó inexistente na árvore; alternativa branca do PDF tratada como composição já identificada; componente/grupo funcional autoral apresentado como classificação institucional; transformação histórica confundida com comando atual; resultado do linking tratado como validação integral da qualidade do grafo.

O teste editorial dos dois minutos deve ser feito com fala completa cronometrada, não apenas com contagem de telas. Se exceder, cortar a nomenclatura TBox/ABox da fala — mantendo a distinção esquema/instância — e reduzir detalhes de manutenção, **não** cortar a origem documental nem a explicação civil necessária.

## Fontes consultadas e localizações

As referências E são âncoras de planejamento para o coordenador, não marcas bibliográficas finais destinadas ao congresso.

- **E1:** `artefatos-artigo/template-latex/sbc-template.tex`, Introdução/contribuições e §3.1–3.3; hash `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d`.
- **E2:** `dissertacao-nova-versao-template-ufsc/textos/grafo-sinapi.tex`, integralmente lido (380 linhas); hash `007b749f45015334c2cbafafd9defc8c235e5b2853c68068a2699aad588c883f`.
- **E3:** `src/chain_kg/ontology/base.ttl`, declarações de classes e propriedades; hash `83422971f40753ab21b1ec5ede8f3c2c096043db7313e30277881fe0599deba7`.
- **E4:** `src/sinapi_graphdb/scripts/kg_builder.py`, `build_graph`/`build_ttl`, e `rdf_canonical.py`; hash do builder `661cf3fe8f9c9382defa423d0ad999dedeb637444249dc955016ab36c98c31f0`.
- **E5:** `src/sinapi_extract_taxonomy_deprecated/generate_composicao_v2_pipeline.py`, esquema/prompt, `find_or_create`/`insert_path`; `cadernos_tecnicos/extract_pdf_images.py`, `extract_images`. Leitura de código histórico preservado, sem executar extração.
- **E6:** `src/sinapi_graphdb/kg/sinapi_kg.ttl`, recurso do serviço 89714, linhas181009–181034; relações e tipos consultados, sem acessar GraphDB.
- **E7:** `src/component_normalization/INHI/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES.json`, grupo `COMP_NORM_TUBO`, linhas131–150.
- **E8:** CAIXA, *Caderno técnico de composições: Instalações prediais de esgoto — tubos e conexões*, versão documental08/2023; PDF local em `src/sinapi_extract_taxonomy_deprecated/cadernos_tecnicos/pdfs/`, p.20–21/88/138; extração preservada `dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-excertos.txt`. A imagem real `selected/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES/image-0005.jpg` foi inspecionada visualmente nesta rodada.
- **E9:** Ivan Herman/W3C, *Tutorial on Semantic Web Technologies*, Trento2005, p.49; excerto primário local `dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/herman-excerto.txt`.
- **E10:** `src/sinapi_extract_taxonomy_deprecated/enrich_composicao_v2_codes.py`, `image_pages_by_number`, `pdf_page_text`, `enrich_notebook` e seus registros de ausência.
- **E11:** construtor histórico consultado por `git show 058b19e86:src/chain_kg/kg_builder.py`, `_walk_tree`, `_emit_service`, `_add_attribute`, `_load_component_normalization`/`_emit_component_normalization`; leitura somente, sem restaurar arquivo.
- **E12:** `dissertacao-nova-versao-template-ufsc/textos/metodo-vinculacao.tex`, preparação/contrato, arquitetura, resolução de componente, atributos, recuperação e desambiguação; hash `f95e6485162a15300ee6426f3ef2ca7c6c92c32b4b6f4f872d82efb8bbe64c4e`.
- **E13:** `src/chain_kg/pipeline.py`, filtros de rótulos, `resolve_product_attributes`, `_retrieve_class_component_branches`, `_dedupe_service_candidates` e decisão final.
- **E14:** `src/chain_kg/graphdb_store.py`, `original_components_for_normalized` (401+) e `search_services` (511+); hash `439d645f6c7559005b26b7586d66953205227a97406669c180f09cff247ba0f1`.
- **E15:** `src/sinapi_graphdb/scripts/apply_component_normalization.py`, `validate_applied_graph` (324+).

Estado: parecer de planejamento entregue para integração. Fontes e mecanismos pertinentes foram confrontados, mas ainda faltam roteiro final, inventário/gate desse novo roteiro, storyboard definitivo, revisão técnica do desenho civil e ensaio. Nenhuma figura, fala futura ou apresentação final está aprovada por este parecer.
