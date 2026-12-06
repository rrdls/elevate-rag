# Revisão semântica independente — telas 1–16, v1

Snapshot estável. Escopo exclusivo: **C02, C03 e C04**, 48 pares localizados. Resultado: **35 PASS, 1 FAIL, 1 UNKNOWN e 11 NA**. Não é aprovação da apresentação ou do gate científico.

Foram examinadas individualmente as 16 imagens atuais, a fala correspondente e as relações necessárias nas fontes primárias e no código real. Não foram alterados slides, roteiro, canônico, fontes originais ou Git. Público: cientistas da Computação sem conhecimento prévio de Engenharia Civil/SINAPI. Aplicadas as skills HTML e científica, com seus recursos obrigatórios.

## Versão examinada

- Inventário visual v2: `f653652d1f00740acde492e72b197308957749fe10843e707f77723920cefc6d`.
- PDF: `7d10a5c50563233875bf36f6fa4fa2876a59da4e90d04c0ada6c2c06eff657b1`, 45 páginas; este parecer não repete o exame técnico de impressão.
- Material composto v4: `cfe90a2c9370225b0e6d3e0c7afec44e7dfcc33636eb0d3619e17a59e805890b`.
- Extração material v4: `94888174e10d555ccb66d72b80212dabc1a30a404e4ac98d3d14ec47687d0f78`.
- Roteiro: `774b329fdd05a17a99240ba2116bb050c6a1e2904c1e88fc97cfb531b74b38ab`.
- Deck: `66d5d3b1c462dc58c60665db1b45194e80adf4c16733fcf4b591c3b6d66614a3`.

O [JSON do parecer](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/revisao-semantica-01-16-v1.json) preserva hashes individuais das telas/falas, fontes, cada julgamento e inventários de relações. Alterações posteriores exigem reconciliação por conteúdo/hash, não reaproveitamento pelo número do slide.

## Decisões por tela

| Tela | C02: preparação | C03: relações/fluxos | C04: dados/contas |
| --- | --- | --- | --- |
| 1 | PASS | FAIL | NA |
| 2 | NA | NA | NA |
| 3 | PASS | PASS | NA |
| 4 | PASS | PASS | PASS |
| 5 | PASS | PASS | PASS |
| 6 | PASS | PASS | PASS |
| 7 | PASS | PASS | NA |
| 8 | PASS | PASS | NA |
| 9 | PASS | PASS | NA |
| 10 | PASS | PASS | NA |
| 11 | PASS | PASS | NA |
| 12 | PASS | PASS | PASS |
| 13 | PASS | PASS | PASS |
| 14 | PASS | PASS | PASS |
| 15 | PASS | NA | UNKNOWN |
| 16 | PASS | PASS | PASS |

## Pendências materiais

1. **Tela 1 — C03 FAIL:** documento → grafo → livro tem direção, mas o último objeto não possui papel nomeado na tela/fala. Pode ser catálogo, orçamento ou publicação. Nomear a síntese ou retirar a direção do motivo decorativo evita inventar uma etapa. Não se tratou essa cadeia como propriedade RDF.

2. **Tela 15 — C04 UNKNOWN:** os cinco totais estão transcritos corretamente do artigo e são explicitamente identificados como recorte publicado. Isso não foi promovido a recontagem independente. No JSON-LD atual, o recorte por serviços INHI/INEL confirma 3.174 serviços e 35 documentos; recursos alcançáveis dão 306 famílias, 132 predicados e 1.215 valores. Outra seleção por associação de classe dá 308 famílias, e reunir globalmente os valores dos atributos selecionados muda novamente o universo. Essas convenções não são equivalentes ao censo histórico. **Não se conclui que os números publicados estejam errados**, nem se recomenda substituí-los por esses diagnósticos. Falta reconciliar população/definição/snapshot para aprovar integralmente dados e contas.

## Exame localizado dos 48 pares

### Tela 1 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

- C02 — PASS: O título científico anuncia o objeto, não demonstra um mecanismo. A fala prepara a associação descrição→serviço e expande LLM. Para este anúncio inicial, conhecer grafos em nível de Computação basta; o alvo concreto é preparado em 3–6 e a representação recebe esquema/exemplo em 10–12. Não se usou NA: a capa contém conteúdo científico.

- C03 — FAIL: Há duas setas no motivo documento→grafo→livro, mas o papel do livro de saída não é nomeado na tela nem na fala. Pode significar catálogo, orçamento ou publicação; não é possível confrontar a última relação como fluxo metodológico determinado. Reparo: nomear objetos/papel da síntese ou retirar a direção do motivo decorativo, sem inventar uma etapa.

- C04 — NA: A capa contém título, autores, marcas e motivo esquemático sem valores, escala ou tabela de dados; 01/45 é contador de navegação, não representação quantitativa do estudo.

### Tela 2 — Renato Ramos

- C02 — NA: Somente retrato, autoria pessoal, vínculo PPGCC/UFSC e bolsa FAPESC; a fala apenas anuncia a contextualização seguinte.

- C03 — NA: Não há seta, ligação, procedimento ou diagrama de relações: ícone de formação, foto e marcas não encadeiam operações.

- C04 — NA: Não há dados quantitativos, escala ou tabela; o contador 02/45 é navegação.

### Tela 3 — Do projeto ao orçamento

- C02 — PASS: Projeto, levantamento de serviços/quantidades, custos unitários e planilha são preparados por objetos reconhecíveis e pela fala, que explica o conteúdo da planilha. A faixa recorta explicitamente a associação descrição→serviço e exclui quantificação/orçamento completo.

- C03 — PASS: Três setas codificam uma síntese de dependências: projeto→serviços/quantidades→custos de referência→planilha. TCU descreve levantamento e custos unitários antes do orçamento. Não é o fluxo computacional executado nem uma alegação de exaustividade do procedimento de orçamentação; BDI e orçamento completo não são objeto do método.

- C04 — NA: As planilhas desenhadas são vazias; não há preços, quantidades ou série de dados. Os números01–04 enumeram estados do fluxo, não medidas.

### Tela 4 — O alvo é um serviço, não apenas um material

- C02 — PASS: A expansão de SINAPI é visível e a diferença entre tubo-material e serviço de fornecimento+instalação é explicada na fala. A dimensão é explicitamente nominal; a ilustração não exige conhecer critérios de dimensionamento hidráulico para entender o alvo.

- C03 — PASS: A seta material→serviço é contextualizada por Catálogo SINAPI e pelo texto fornecimento+instalação; não representa compra ou transformação física do tubo. A fala separa o objeto destacado de demais insumos/contexto, compatível com a composição 89714.

- C04 — PASS: 100 mm corresponde à dimensão nominal da composição 89714. Não há escala geométrica declarada nem medida física inferida do comprimento do SVG; não se confundiu dimensão do objeto com quantidade do serviço.

### Tela 5 — O mesmo tubo, condições diferentes

- C02 — PASS: Ramal, prumada e subcoletor aéreo recebem explicações de função/posição antes de serem usados como distinções de catálogo. O corte mostra horizontalidade, verticalidade e limite do solo; mantém fixos série normal e dimensão 100 mm e explica que a entrada não resolve a posição.

- C03 — PASS: O percurso segue coleta→ramal horizontal→prumada descendente→subcoletor acima do solo→continuação enterrada. As três linhas de chamada não possuem ponta e se distinguem das setas internas de fluxo. Pia, porta e estrutura são contexto, não novos insumos da composição; a continuação enterrada é diferenciada do serviço aéreo.

- C04 — PASS: Os identificadores89714/89800/89848 não são medidas; os três originais consultados compartilham DN100 MM e PVC série normal, variando a aplicação. A legenda sem escala evita interpretar geometria como medida; não há preços nem desempenho derivados.

### Tela 6 — Da descrição a entidades de um catálogo

- C02 — PASS: Vinculação de entidades é definida antes de aplicar o nome à tarefa; a entidade é serviço codificado, não só categoria. Entrada, universo e saída estão nomeados; o exemplo retoma a ambiguidade espacial já explicada em 5 e a fala distingue um código aceitável de acertar todas as alternativas.

- C03 — PASS: Descrição→alternativas SINAPI expressa vinculação, não garantia de que cada candidato seja validado. A restrição de saída é compatível com o protocolo e com coerção final por slicing; a lista desenhada é exemplo, não inventário completo. Não se promoveu instrução de copiar códigos a validação de pertencimento.

- C04 — PASS: A tabela categórica mantém códigos e rótulos89714/ramal, 89800/prumada, 89848/subcoletor aéreo do artigo/caderno. Até3 é cardinalidade máxima de saída, não Hit@3 nem porcentagem de acerto; a fala define a futura regra de presença de ao menos um alvo.

### Tela 7 — Pergunta e contribuições

- C02 — PASS: A pergunta é sobre duas estratégias completas já ligadas ao alvo de 6. Busca híbrida recebe glosa numérica+lexical e remissão explícita23–26; não depende de saber Qdrant/BM25 agora. A fala nega isolamento causal da ontologia e dá papel às três contribuições.

- C03 — PASS: A relação é comparação entre geração em etapas e recuperação híbrida, ambas com seleção posterior. Os três cartões são partes da contribuição, não nós de um pipeline nem uma prova causal. O roteiro preserva o comparador completo e não atribui todo ganho à ontologia sozinha.

- C04 — NA: Não há tabela de resultados, valores de desempenho ou escala;01–03 apenas enumeram contribuições e23–26 é remissão de páginas, não dado quantitativo.

### Tela 8 — Trabalhos com textos de custos

- C02 — PASS: O contraste é de tarefas/saídas: descrição classificada em hierarquia e campos; itens portugueses com múltiplos rótulos e ampliação sintética do treinamento; alvo próprio é código SINAPI. O público de Computação dispõe de classificação/treinamento; o desenho de três níveis e a fala situam a taxonomia sem exigir conhecimento privado de classes da construção.

- C03 — PASS: As setas documento→hierarquia e documento→rótulos resumem saídas descritas nas fontes; não são pipelines completos dos estudos nem evidência de que tenham só essas capacidades. Os nós vazios são esquema de taxonomia em três níveis, não transcrição das classes reais; a fala limita expressamente a comparação de tarefas.

- C04 — NA: Não há valores empíricos ou tabela de dados preenchida: os retângulos da taxonomia e as três linhas/rótulos vazios são motivos estruturais genéricos. Não se atribui às fontes cardinalidade de classes, registros ou frequência; os três níveis são relação hierárquica examinada em C03.

### Tela 9 — Grafos e modelos de linguagem: para qual tarefa?

- C02 — PASS: As tarefas são explicitadas: organização/consulta de informações de ativos construídos e propriedades/relações de modelos digitais de edificações. O desenho de edifício situa o domínio; não se exige IFC ou Graph-RAG para entender a síntese. O alvo próprio de catálogo é contraposto sem exigir leitura prévia dos estudos.

- C03 — PASS: Edificação/documentos→grafo resume representação de informações; lupa→modelo de edificação indica alvo de consulta, não geração física de edifício. A fala mantém Boscariol como proposta e não compara desempenho entre estudos. São esquemas conceituais, não pipelines completos.

- C04 — NA: Ícones/grafos são motivos conceituais sem valores ou escala; não há tabela de dados nem comparação numérica entre estudos.

### Tela 10 — Duas camadas conectadas

- C02 — PASS: A fala separa construção da representação e vinculação, explicando o contrato observável do grafo: opções nas decisões e relações para recuperar candidatos. Entrada/saída já foram preparadas em 3–7; esta visão geral não usa GraphDB/SPARQL como explicação substituta.

- C03 — PASS: Seis nós/seis relações: documentação→grafo; descrição→decisões→candidatos→seleção; grafo→decisões e grafo→recuperação. O código consulta opções antes das chamadas e recupera serviços após atributos. As alimentações são dependências informacionais, não predicados RDF ou garantias de correção do modelo.

- C04 — NA: Blocos/setas são arquitetura qualitativa, sem valores, durações, frequências, escala ou tabela de dados.

### Tela 11 — A ontologia organiza o que será consultado

- C02 — PASS: Ontologia recebe definição operacional de esquema de tipos/propriedades. TBox/ABox são expandidos; a fala contrapõe esquema e serviços concretos e não atribui compatibilidade técnica a um raciocinador. A lista dos outros tipos é inventário, não promessa de que todas as etapas já foram explicadas.

- C03 — PASS: As quatro arestas projetam padrões entre instâncias: serviço→componente/caderno/valor e componente→família. COMPONENTE, pertenceAoCaderno e normalizadoComo existem; predicado do atributo é papel variável, concretizado em 12. Não são triplas entre classes OWL, nem herança, equivalência, inverseOf ou axiomatização completa.

- C04 — NA: Nós representam tipos/papéis conceituais, não contagens de entidades ou tabela empírica; inexiste escala ou agregação numérica.

### Tela 12 — Um serviço concreto no grafo

- C02 — PASS: RDF é explicado como sujeito/predicado/objeto e aplicado a serviço/componente/caderno/dimensão. A fala distingue recurso de literal de código e família de igualdade. A curva azul é chamada navegação inversa, não nova propriedade ontológica.

- C03 — PASS: Quatro arestas sólidas correspondem ao TTL; a curva tracejada família→original é percurso inverso de normalizadoComo. A consulta efetivamente busca sujeitos dessa relação. O código literal89714 é anotação de codigoSinapi, não segunda entidade. Não se inferiu owl:sameAs/inverseOf.

- C04 — PASS: 89714 é identificador e100 MM rótulo do recurso de valor nominal, não medida calculada do SVG. Ambos correspondem ao original/TTL; não há conversão ou geometria quantitativa inferida.

### Tela 13 — Ler o caminho ativo na documentação

- C02 — PASS: Caminho ativo é sequência destacada raiz→folha, distinta das alternativas visíveis. Componente/ramal já foram preparados; o público de Computação acompanha as quatro folhas. A fala declara que solicitar extração multimodal não garante leitura correta.

- C03 — PASS: Raiz tem quatro arestas de alternativas e só100 MM recebe ligação contínua/dirigida destacada, como na fonte. O painel direito repete o caminho, sem criar propriedade RDF. Árvore adaptada e destaque documental não são apresentados como certificação do extrator.

- C04 — PASS: 40/50/75/100 MM e seleção100 MM coincidem com a imagem-fonte. Página20 e código89714 correspondem à composição vinculada. Distâncias entre folhas não são escala de diâmetro; não há resultado experimental ou conta nova.

### Tela 14 — Do caminho extraído às entidades e relações

- C02 — PASS: A transformação é reconstruível: caminho/roles semânticos→associação código/origem→duas relações concretas. A fala explica prefixos, associação via página/texto e que o código não vem do número 100. Proveniência é localização, não prova de fidelidade, e a ponte não é nova execução.

- C03 — PASS: As fases e a ponte não inventam predicados nem inferência do código. Caminho legado, código/origem, JSON-LD e TTL foram cotejados. O materializador histórico no Git explica a emissão dos predicados; o builder atual só serializa JSON-LD canônico, distinção preservada no rastreio. Não se alega execução integral de NeOn.

- C04 — PASS: A ponte conserva100 MM, código89714 e origem, sem calcular código a partir da dimensão. Os dois pares predicado/objeto existem no RDF; as cinco fases são ordem de processo, não duração/taxa. Não há resultado adicional atribuído ao artigo.

### Tela 15 — O recorte do grafo avaliado

- C02 — PASS: As duas classes aparecem por extenso com siglas INHI/INEL; a fala especifica água fria/esgoto e eletrificação/iluminação. Cada contagem tem unidade; a tela limita o universo ao recorte publicado, não a todo o SINAPI ou à versão corrente do grafo.

- C03 — NA: Dois cartões identificam classes e o quadro contém contagens, sem arestas, fluxo ou mecanismo. Ícones não possuem setas; associações número–unidade são dados examinados em C04, não relações RDF/navegação.

- C04 — UNKNOWN: Os cinco valores/unidades da tela coincidem com o artigo e seu estatuto publicado está explícito. A recontagem independente do censo histórico, porém, não foi vinculada a um snapshot inequívoco: o grafo atual confirma3174serviços/35documentos, mas as convenções tentadas não reproduzem307grupos/133tipos/1227valores. Não é prova de erro nos números publicados nem autorização para substituí-los. Falta reconciliar a definição/população do censo antes de aprovar C04 integralmente.

### Tela 16 — Da linha da planilha à descrição de entrada

- C02 — PASS: Os quatro campos e a concatenação completa são visíveis. A fala distingue descrição/dimensão em Item e dimensão física/quantidade de serviço. Ponta-bolsa c/virola é dado bruto, não premissa para uma regra técnica não explicada. O mecanismo textual dispensa conhecimento privado de hidráulica.

- C03 — PASS: Linha Seção/Subseção/Descrição/Item→entrada corresponde ao extrator: limpeza, deduplicação de partes e ordem secao/subsecao/descricao/item. Quantidade/unidade/origem são guardadas separadamente. Não se impõe ordem universal de planilhas ou transforma 100 MM em quantidade de serviço.

- C04 — PASS: Tabela/concatenação preservam100 MM e a designação4 polegadas do Item original100 mm-4\". Separadores não são equação100 mm=4in. Quantidades99,36 m e8,52 m dos dois registros de origem não foram confundidas com o atributo nem inseridas no texto. É fidelidade aos dados, não validação normativa dimensional.

## Inventário de nós e arestas

### Tela 5 — esquema hidráulico, não RDF

Nós: ponto de coleta/pia contextual; ramal horizontal; prumada vertical; subcoletor aéreo; continuação enterrada; limite do solo; edificação contextual.

Percurso físico: coleta → ramal → prumada → subcoletor acima do solo → continuação enterrada. Três setas internas mostram escoamento; três linhas sem ponta chamam os trechos correspondentes. Pia, suportes, edifício e trecho enterrado não foram promovidos a insumos da composição 89714. O desenho é sem escala. As definições e os três códigos foram confrontados com o caderno CAIXA, páginas 20–21, 88 e 138.

### Tela 10 — arquitetura informacional

Seis nós: documentação SINAPI, grafo, descrição de projeto, decisões intermediárias, candidatos e seleção final.

Seis relações: documentação → grafo; descrição → decisões → candidatos → seleção; grafo → decisões (opções); grafo → recuperação de candidatos (relações consultáveis). As duas alimentações verticais são dependências operacionais, não predicados RDF ou garantia de correção. O pipeline realmente consulta classes/grupos/cadernos antes das chamadas e recupera candidatos depois das escolhas/atributos.

### Tela 11 — projeção de padrões

Cinco nós desenhados: serviço, componente original, caderno, família normalizada e valor de atributo. A lista textual de outros tipos não se apresenta como diagrama completo.

Quatro padrões: serviço —COMPONENTE→ componente; serviço —pertenceAoCaderno→ caderno; serviço —predicado do atributo→ valor; componente —normalizadoComo→ família. “Predicado do atributo” é rótulo de papel variável, não uma propriedade inventada com esse nome.

A representação é uma projeção de padrões entre instâncias. Não contém arestas de herança, equivalência, `sameAs`, `inverseOf`, restrições de domínio/range ou alegação de fechamento do mundo. A base declara classes/propriedades, mas isso não demonstra compatibilidade técnica por um raciocinador OWL.

### Tela 12 — subgrafo e navegação separados

Nós concretos: serviço 89714; componente original em ramal; caderno de esgoto; recurso de valor 100 MM; família normalizada TUBO, identificada por classe/caderno.

As quatro arestas sólidas correspondem ao TTL. A curva azul tracejada família → original é **navegação inversa**, implementada buscando sujeitos de `normalizadoComo`; não é nova propriedade nem inversão do fato armazenado. O quadro do código literal “89714” é anotação de identificador, não segunda entidade de serviço.

### Tela 13 — árvore documental

Raiz “TUBO PVC SÉRIE NORMAL INSTALADO EM RAMAL”; folhas 40, 50, 75 e 100 MM. São quatro alternativas; só a aresta até 100 MM está destacada/dirigida. O painel direito repete a seleção. Essas arestas não são triplas RDF. As folhas não têm espaçamento proporcional ao diâmetro e não são frequências.

A imagem-fonte foi aberta nesta rodada; sua raiz e 100 MM são pretos e as alternativas restantes são brancas. A adaptação conserva esse papel. O contrato do extrator solicita o caminho, mas não garante que toda imagem tenha sido lida corretamente.

### Tela 14 — processo e ponte, não quatro relações RDF

Cinco fases e quatro ligações de processo: imagem → caminho rotulado → associação de código/origem → curadoria/mapeamentos → RDF materializado. Dentro dos cartões, as relações explicitam transformação de representações, não propriedades do catálogo.

Na ponte inferior, o caminho documental é associado à composição 89714 e a **duas triplas**: serviço —COMPONENTE→ original e serviço —DIMENSAO_NOMINAL→ recurso 100 MM. Os dois glifos de seta de cada linha separam sujeito/predicado/objeto; não são quatro arestas RDF ou um predicado transformado em nó.

## Rastreio 13/14 até a fonte e o RDF

O percurso específico está confirmado, sem certificar a extração global:

1. **Fonte documental:** caderno CAIXA de esgoto, composição 89714, página 20. A imagem `image-0005.jpg`, SHA `b61d83f189807fdd69067c81f28510ae3bee2fd6e7695cd0f6a2d33e40b714ae`, mostra raiz em ramal e folha ativa 100 MM.

2. **Registro preservado:** em `src/taxonomy_deprecated/composicao_v2/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES.json`, `processamento.registros` contém essa imagem e o caminho:
   `{rotulo: tubo…em ramal, classe_semantica: COMPONENTE}` → `{rotulo: 100 MM, classe_semantica: DIMENSAO_NOMINAL}`.
   A folha guarda `codigo_sinapi=89714`, `pagina_pdf=20` e a imagem. A presença dos campos legado `composicao` e lista `composicoes` com a mesma entrada não representa dois serviços.

3. **Código de extração/enriquecimento:** `generate_composicao_v2_pipeline.py` define schema, instruções e reunião por rótulos em cada nível. `enrich_composicao_v2_codes.py` associa assinatura à folha, imagem à página e texto da página à composição. **O código não é deduzido do número 100.** Normalização/schema não garantem fidelidade visual.

4. **Materializador histórico:** foi lido diretamente no Git, revisão `058b19e8695cec8e49b74b401e05b93e5e1bec98`, arquivo `src/chain_kg/kg_builder.py`, blob `d9211f7d42c9c2944856205020dbac3229316884`, SHA-256 do conteúdo `9a57c1d2e32f96041578e538556659936a8a537f37add7b1c0803e00dbf050e5`.
   `_walk_tree` identifica COMPONENTE e acumula os atributos; `_emit_service` emite a ligação ao componente e o predicado da classe semântica; `_emit_component_normalization` liga original à família. Isso é fonte histórica, não a implementação atual do arquivo de compatibilidade. Nenhum builder foi executado.

5. **Artefato atual:** o JSON-LD canônico e o [TTL](/home/rrdls/eqm-code-renato-ramos/src/sinapi_graphdb/kg/sinapi_kg.ttl:181009) preservam:
   serviço 89714 → componente em ramal; serviço 89714 → valor de dimensão 100 MM; código literal 89714; página 20; imagem; componente original → família TUBO. Os objetos concretos e seus rótulos/tipos foram conferidos. O [builder atual](/home/rrdls/eqm-code-renato-ramos/src/sinapi_graphdb/scripts/kg_builder.py:51) apenas carrega JSON-LD e serializa TTL, sem inferir/reconstruir a taxonomia; a checagem de equivalência de triplas não é validação conceitual.

## Fronteiras e conclusão local

O artigo sustenta tarefa, pergunta, exemplo de códigos, protocolo de entrada/saída e os cinco totais declarados como publicados. Os documentos CAIXA e o código fornecem detalhes adicionais de representação/construção, sem atribuir novos resultados da dissertação ao artigo. Os arquivos de validação da dissertação foram usados como preservação dos **originais primários**, não como única prova da própria narrativa.

Não se promoveu prompt a garantia, navegação a propriedade armazenada, família a igualdade de componentes, tipagem OWL a demonstração de compatibilidade ou proveniência a curadoria perfeita.

As conexões 1→3→6, 6→10, 10→12, 12→14 e 14→16 foram examinadas neste alcance. A continuação após a tela 16 e o encadeamento global não estão aprovados. C01, F21, atribuição completa, D07/D11 e gate científico global permanecem fora deste parecer. Uma mudança posterior exige novo relatório/reconciliação; esta v1 não será sobrescrita depois do aviso de estabilidade.

