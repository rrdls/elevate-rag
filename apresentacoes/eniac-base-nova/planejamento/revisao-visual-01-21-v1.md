# Revisão visual e narrativa independente — telas 1–21, v1

Estado: **diagnóstico concluído com falhas e pendências; não aprovado como conjunto**.

Responsável: `/root/html_article_coverage`. Não criei as composições examinadas; minha autoria anterior nas referências 41–44 está fora deste escopo. Nenhum conteúdo, código, resultado ou registro canônico foi alterado.

## Escopo e versão exata

Foram abertas individualmente com `view_image` todas as 21 screenshots do navegador, em 1600×900, com rodapé de 44 telas. O artigo foi lido completo; texto/fala e mecanismos foram confrontados com JSX/CSS, código, registros preservados e TTL, não apenas README. A árvore-fonte de 89714 também foi aberta.

Usei a skill `create-html-slides`, seu catálogo/protocolo e a skill científica local para julgamentos semânticos. Catálogo SHA-256: `7bd23eed9972cd2f6ea601a49b005474aee532562fafef6e222c04194a3bafac`. Snapshot do navegador: `2026-10-18T01:33:56.321Z`, SHA-256 `b62bbf2b10808eb5e59dea593f41c9945a5887fd30f96c058a0e25ef23ffb772`.

O [JSON do parecer](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/revisao-visual-01-21-v1.json) contém os 252 pares tela × critério: **193 PASS, 16 FAIL, 22 UNKNOWN, 21 NA**, com motivos, localizadores, condições NA exatas e hashes. Contagens demonstram cobertura, não nota média. PASS é localizado, não aprovação científica formal.

**T01 permanece UNKNOWN nas21telas:** canvas confirmado, mas esta revisão não examinou páginas PDF nem comparou composição correspondente. O recibo de exportação consultado ainda falhava por fallback Type3. Exportação futura não foi retroativamente inspecionada.

O coordenador anunciou correções posteriores à inspeção. Este parecer é histórico da baseline congelada; mudanças exigem novo exame das unidades e conexões afetadas, não simples troca de hashes.

## Achados prioritários

1. **16 — C01/C03/C04:** cabeçalhos Item/Descrição trocados e concatenação omite seção sem declarar abreviação.
2. **20 — C01:** desempate global incompleto; distinguir sort interno do agregado.
3. **20 — C02/C04:** escores 2/1/0 sintéticos sem pares geradores. C04 UNKNOWN significa falta de prova para recálculo, não acusação de resultado observado falso.
4. **14 — C02:** falta ponte concreta caminho extraído→recurso/predicado/valor, preservando associação ao código e proveniência.
5. **10 — C03:** três setas verticais para dois papéis rotulados; última sugere interface direta adicional para seleção final.
6. **11/5 — V02:** predicados SVG 19,9359 px e labels solo/enterrado 18,3316 px efetivos, abaixo de22px.
7. **4/12/18/20 — V02:** definição de SINAPI/RDF, ramificação caderno/família e ordenação são conteúdo necessário em18px.
8. **16 — V02:** cabeçalhos centrais em23px, abaixo de24px.
9. **5 — V04:** solo cruza descida da tubulação; colisão entre objetos, não caixas de linha do título.
10. **7 — C02:** busca híbrida opaca na primeira pergunta, sem glosa/remissão.

Não houve corte geral/overflow externo nas21imagens. Sobreposições mecânicas dos títulos 1/2/4/18/20 não foram aceitas ou rejeitadas cegamente: os pixels não mostram glifos encobertos. Isso não dispensa conferir colisões reais como o da tela 5.

## Matriz de cobertura

P=PASS; F=FAIL; U=UNKNOWN; N=NA com condição exata demonstrada no JSON. Tamanhos SVG são efetivos no canvas.

| Tela | T01 | T02 | T03 | V01 | V02 | V03 | V04 | V05 | C01 | C02 | C03 | C04 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | U | P | P | P | P | P | P | P | P | N | N | N |
| 02 | U | P | P | P | P | P | P | P | P | N | N | N |
| 03 | U | P | P | P | P | P | P | P | P | P | P | N |
| 04 | U | P | P | P | F | P | P | P | P | P | P | N |
| 05 | U | P | P | P | F | P | F | P | P | P | P | N |
| 06 | U | P | P | P | P | P | P | P | P | P | P | P |
| 07 | U | P | P | P | P | P | P | P | P | F | P | N |
| 08 | U | P | P | P | P | P | P | P | P | P | P | N |
| 09 | U | P | P | P | P | P | P | P | P | P | P | N |
| 10 | U | P | P | P | P | P | P | P | P | P | F | N |
| 11 | U | P | P | P | F | P | P | P | P | P | P | N |
| 12 | U | P | P | P | F | P | P | P | P | P | P | N |
| 13 | U | P | P | P | P | P | P | P | P | P | P | P |
| 14 | U | P | P | P | P | P | P | P | P | F | P | N |
| 15 | U | P | P | P | P | P | P | P | P | P | N | P |
| 16 | U | P | P | P | F | P | P | P | F | P | F | F |
| 17 | U | P | P | P | P | P | P | P | P | P | P | N |
| 18 | U | P | P | P | F | P | P | P | P | P | P | N |
| 19 | U | P | P | P | P | P | P | P | P | P | P | N |
| 20 | U | P | P | P | F | P | P | P | F | F | P | U |
| 21 | U | P | P | P | P | P | P | P | P | P | P | N |

## Exame de cada tela

### 01 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

Título do artigo e afiliações estão corretos: Ramos/Fileto na UFSC e Calvetti na UC Chile. Tubo contextualiza o domínio sem substituir diagrama de mecanismo. Título em quatro linhas cabe; a interseção entre caixas de linha não corresponde a glifos encobertos. Afiliações de 21 px são créditos institucionais, não corpo explicativo.

Nenhum FAIL localizado além da pendência comum de T01/PDF.

Imagem examinada: `validacao/render/slide-01.png`; SHA-256 `cd457c92f5be8eeed7c38480df123e9b9c94320a66af43486d34b4bc0bd07f37`.

### 02 — Renato Ramos

Nome, mestrado PPGCC/UFSC, foto autorizada e bolsa FAPESC estão claros. Não foi adicionado outro vínculo/título. Foto e marcas locais não mostram distorção. 'Bolsista' de 23 px é crédito de financiamento; identificação principal tem 30 px. Tela institucional: não requer explicação de mecanismo.

Nenhum FAIL localizado além da pendência comum de T01/PDF.

Imagem examinada: `validacao/render/slide-02.png`; SHA-256 `baa3d451037dda8a44010d24b6b256faba43c8f7ba0b1d76ec9bd93c97eb8270`.

### 03 — Do projeto ao orçamento

Abertura situa o problema no percurso projeto → serviços/quantidades → custo de referência → planilha. Aviso exclui orçamento completo. Caption de 18 px repete fluxo já grande e acrescenta a fonte, razão específica para a exceção. TCU2014 é apoio conceitual, não prova de legislação vigente.

Nenhum FAIL localizado além da pendência comum de T01/PDF.

Imagem examinada: `validacao/render/slide-03.png`; SHA-256 `d8332e57276bba7e711a246b454dccf816e0ffdbcfcc388b9eb88fe6c4712884`.

### 04 — O alvo é um serviço, não apenas um material

Oposição material/serviço está clara e a composição 89714 sustenta fornecimento + instalação. O desenho não atribui pia/sifão/apoios à composição. A primeira definição de SINAPI, porém, está apenas no caption de 18 px: conteúdo conceitual necessário, não simples crédito.

Critérios com reparo/pendência localizada: `V02 FAIL`.

Imagem examinada: `validacao/render/slide-04.png`; SHA-256 `b666fa93cb0cebdce1ed35ae5b34ff62dc15b8a14bad7b71f41ea08f6c5fd631`.

### 05 — O mesmo tubo, condições diferentes

Corte e chamadas tornam ramal, prumada e subcoletor localizáveis; códigos e condições correspondem à documentação CAIXA. Há fluxo hidráulico sem inventar posição para a entrada. A definição de subcoletor não se confunde com o trecho enterrado. O problema de tamanho e a colisão de 'solo' com a descida são reais e independentes de falsos positivos tipográficos.

Critérios com reparo/pendência localizada: `V02 FAIL`; `V04 FAIL`.

Imagem examinada: `validacao/render/slide-05.png`; SHA-256 `aecf0952941ec602a40556c62ee977464b5f758ee98e22809519d5b60230abb3`.

### 06 — Da descrição a entidades de um catálogo

Vinculação é definida como menção → entidade de catálogo. A tabela associa corretamente 89714/ramal, 89800/prumada e 89848/subcoletor aéreo; até três alternativas é política do estudo. C04 PASS é restrito a essa tabela qualitativa. Labels Entrada/Universo de 22 px são rótulos de diagrama; códigos e variantes estão maiores.

Nenhum FAIL localizado além da pendência comum de T01/PDF.

Imagem examinada: `validacao/render/slide-06.png`; SHA-256 `0ca962c0b28db8618b0ad5e8d2e41d3f0584b5aabb8c63f774867b5e78c1bf9c`.

### 07 — Pergunta e contribuições

Pergunta e contribuições correspondem ao artigo. A fala compara pipelines completos e evita atribuir ganho causal à ontologia isolada. Busca híbrida, entretanto, já é material para entender a comparação e não recebe definição nem remissão nesta ocorrência. Uma glosa curta ou referência explícita à explicação posterior basta; não é necessário antecipar toda a teoria.

Critérios com reparo/pendência localizada: `C02 FAIL`.

Imagem examinada: `validacao/render/slide-07.png`; SHA-256 `64254fd0515edc40ae9083099c34f0cd2862ae834e9088164d983140618a1e6e`.

### 08 — Trabalhos com textos de custos

Comparação de tarefas é limitada e fiel aos resumos primários: Gatto trata taxonomia de três níveis e extração; Sousa, dados portugueses multirrótulo com ampliação sintética. Não se inventa superioridade. Árvore vazia 1→2→4 é símbolo ilustrativo, não contagem publicada de classes. Etiquetas pequenas repetem conteúdo já por extenso.

Nenhum FAIL localizado além da pendência comum de T01/PDF.

Imagem examinada: `validacao/render/slide-08.png`; SHA-256 `6fe8e7042962f379ea57f8b8a48c0135cfd1c85098e91d5863d3c19cbd6c51be`.

### 09 — Grafos e modelos de linguagem: para qual tarefa?

Boscariol é apresentado como proposta para gestão de informações de ativos e Iranmanesh como consulta a propriedades/relações de edificações. Ícones são suficientes para comparação de tarefas, sem fingir reconstruir os algoritmos. A ressalva contra comparação de desempenho é redundante à fala e à ausência de números comparativos.

Nenhum FAIL localizado além da pendência comum de T01/PDF.

Imagem examinada: `validacao/render/slide-09.png`; SHA-256 `d03169502cef20f4cdc27d1abd431431c9551626479cff553b8c7c8e8cdd0c83`.

### 10 — Duas camadas conectadas

Duas camadas e sequência inferior são reconhecíveis como visão geral. Contudo, três setas verticais têm só dois papéis rotulados; a última sugere caminho direto adicional para seleção final sem ancoragem/papel sustentado. O diagrama deve ligar explicitamente as interfaces reais. Labels de 23 px atendem ao piso de 22 px para rótulos.

Critérios com reparo/pendência localizada: `C03 FAIL`.

Imagem examinada: `validacao/render/slide-10.png`; SHA-256 `c67a3db9a27e1bdd54fe1c0dc4529835849a766b74cd840fc6af47d36df4c1db`.

### 11 — A ontologia organiza o que será consultado

Esquema/instância e TBox/ABox são preparados. As quatro relações têm direção correta; o slide se declara projeção, não axiomatização OWL completa, e não promete inferência de compatibilidade por reasoner. A redução dos predicados para 19,9359 px efetivos não é aceitável para conteúdo relacional central.

Critérios com reparo/pendência localizada: `V02 FAIL`.

Imagem examinada: `validacao/render/slide-11.png`; SHA-256 `94d83b568b4e5575c93fe0fc99c673b94d1d5a495c6c110a9dcfd7df3a585ff0`.

### 12 — Um serviço concreto no grafo

Triplas de 89714 conferem no TTL. Sólida original→normalizadoComo→família e curva azul tracejada de navegação inversa têm papéis distintos; não se inverte o predicado armazenado. Código literal não vira segunda entidade de serviço. Labels de 22 px atendem, mas a primeira definição projetada de RDF é conteúdo conceitual em caption de 18 px.

Critérios com reparo/pendência localizada: `V02 FAIL`.

Imagem examinada: `validacao/render/slide-12.png`; SHA-256 `0542de1e5c04472f77e719460328ae390b2dd0f34329542ce5e2779a2a76f8ef`.

### 13 — Ler o caminho ativo na documentação

Árvore-fonte foi aberta: raiz tubo PVC série normal instalado em ramal; folhas 40/50/75/100 MM; só 100 MM ativo. Adaptação conserva esses dados e não sugere escala de comprimentos. Aviso distingue solicitação de extração de extração garantida. Captions pequenas repetem dados já grandes e creditam CAIXA.

Nenhum FAIL localizado além da pendência comum de T01/PDF.

Imagem examinada: `validacao/render/slide-13.png`; SHA-256 `d6f7cbc9a049fd7a393e327045ee5f158ae947f0a7a5cfa16f2005846882f61c`.

### 14 — Do caminho extraído às entidades e relações

Cinco operações e limites de proveniência estão corretos como visão geral. Não se alega execução integral de NeOn. Falta a ponte trabalhada entre raiz/folha da tela 13 e recurso/predicado/objeto da tela 12, separando leitura do caminho, associação ao código e materialização RDF. A reprovação é pela transformação central não demonstrada, não por preferência estética de ícones.

Critérios com reparo/pendência localizada: `C02 FAIL`.

Imagem examinada: `validacao/render/slide-14.png`; SHA-256 `e061f03643887d144990f8dc13ad21cb476a700a222baf8a7a519ff932757d05`.

### 15 — O recorte do grafo avaliado

Contagens 3.174/35/307/133/1.227 conferem como publicadas no artigo, com unidades e delimitação de recorte. Não são todo o SINAPI nem novo censo do TTL nesta revisão. Símbolo Sparkles é genérico para elétrica, mas o rótulo por extenso elimina ambiguidade factual: trocar por plugue/raio é opcional. Siglas pequenas são redundantes às classes por extenso.

Nenhum FAIL localizado além da pendência comum de T01/PDF.

Imagem examinada: `validacao/render/slide-15.png`; SHA-256 `e8342eca95ec96d8898dfce2b2ebb65f437671bbc09a49e99ebc7c157eeb3ce7`.

### 16 — Da linha da planilha à descrição de entrada

Terceira coluna tem o valor de descricao sob cabeçalho Item; quarta tem o valor de item sob Descrição. A saída concatenada omite PVC ACESSÓRIOS sem elipse/indicação de abreviação, embora a seta parta das quatro colunas. Cabeçalhos necessários estão em 23 px. A fala diferencia corretamente dimensão de quantidade, mas isso não corrige o material projetado.

Critérios com reparo/pendência localizada: `V02 FAIL`; `C01 FAIL`; `C03 FAIL`; `C04 FAIL`.

Imagem examinada: `validacao/render/slide-16.png`; SHA-256 `6a9ae5393f497d697752912fd183809b79925778ae6f91fe57ac2f18abd4b48d`.

### 17 — O grafo oferece opções em cada decisão

Descrição + opções do grafo → escolha é explícito em cada estágio. Exemplos amigáveis de classe/grupo/documento não se apresentam como identificadores JSON literais. A fala distingue limite solicitado de garantia de execução e explica a possibilidade de perda de caminho. Captions pequenas apenas repetem percurso já grande.

Nenhum FAIL localizado além da pendência comum de T01/PDF.

Imagem examinada: `validacao/render/slide-17.png`; SHA-256 `d0ac0f0f1ceab84752292295678f096a855ec1ee3b9ffcb3fcb5a56f18b851bd`.

### 18 — Uma família preserva componentes originais distintos

Família TUBO agrupa originais sem declará-los idênticos. Braço é agrupamento, aviso identifica navegação inversa e o corte da tela 5 prepara as posições. Figuras de tubo aqui não pretendem desenhar instalações em posições distintas. A condição par caderno/família→ramificação é material para a etapa 19 e não deve ficar em caption de 18 px.

Critérios com reparo/pendência localizada: `V02 FAIL`.

Imagem examinada: `validacao/render/slide-18.png`; SHA-256 `28b7724db95b3cd8d2a70c7e749be2f55cfedf34356330c660954cfc9b49552b`.

### 19 — Atributos: contexto do ramo e saída do modelo

Exemplo reconstruível: texto com 100 mm + valores do ramo → DIMENSAO_NOMINAL=100 MM. Par confere com artigo/TTL. Faixa diferencia solicitação de escolher opções e limpeza real de None/vazio/n/a; esta não prova validação integral do vocabulário. Não inventa posição ou material. Valores são opções do domínio, não tabela experimental.

Nenhum FAIL localizado além da pendência comum de T01/PDF.

Imagem examinada: `validacao/render/slide-19.png`; SHA-256 `3e39fe12425b1ab346a19483add33e68d0ef320c9a7df9ce1ed2871f4a54a918`.

### 20 — Filtros estruturais e coincidências não são a mesma coisa

Filtros estruturais e atributos opcionais estão corretamente separados; score zero pode permanecer elegível. Desempate global omite critérios anteriores a código/descrição. Escores sintéticos 2/1/0 não podem ser refeitos sem pares geradores; o exemplo anterior tinha um só predicado. C04 é UNKNOWN, não acusação de dado observado falso. Regra de ordenação em 18 px também é necessária, não crédito.

Critérios com reparo/pendência localizada: `V02 FAIL`; `C01 FAIL`; `C02 FAIL`; `C04 UNKNOWN`.

Imagem examinada: `validacao/render/slide-20.png`; SHA-256 `87720f8ead8fda0734b6f2fe0f2b0bddd38242f34238223adf3ceaca3a4df6bc`.

### 21 — Selecionar da lista: instrução e verificação

k é lista candidata e K=3 saída final. Proposta instrui cópia/limita quantidade, mas não valida pertencimento; baseline confere, deduplica e restaura descrições. Isso está explicitado em texto grande, mesmo que o check final pudesse sugerir certificação à primeira vista; trocar ícone é recomendação opcional. A caption pequena só repete pedido já grande.

Nenhum FAIL localizado além da pendência comum de T01/PDF.

Imagem examinada: `validacao/render/slide-21.png`; SHA-256 `cab751d8c2abe24a4860bd42522795faba47fc88d45a4bc8c9a7ce7466f7c637`.

## Âncoras para correção

### 16 — dados originais, não tabela inferida

Os campos exatos são `project_sources[0].csv_metadata` e `project_sources[1].csv_metadata`, incluindo `.columns.Texto`, dentro do [JSON 0523](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/results/consolidated-gemini-3.1-flash-lite-chain-kg-graphdb-consolidated-spreadsheet-fgtop3-cadtop3-ctop3-distop3-reasoning-low-k15/consolidated-spreadsheet-chunk-0523.json:24), não em um arquivo separado chamado `provenance.csv`. Trechos 24–38 e 58–72; SHA-256 `ca0c07ee65f29e970e824fd42a088defbd3ae305a043bea5e19ca44ec477e945`.

| Campo | Valor original |
| --- | --- |
| secao | PVC Acessórios |
| subsecao | PVC Esgoto |
| descricao | Tubo PVC ponta-bolsa c/ virola |
| item | 100 mm - 4" |

Para os valores na ordem atual: Seção/Subseção/**Descrição/Item**. Conservar PVC ACESSÓRIOS na concatenação ou assinalar inequivocamente abreviação. Não alterar o original.

### 20 — duas ordenações

[graphdb_store.py](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/graphdb_store.py:518) usa `COUNT(DISTINCT ?matchedAttrPredForScore)` em `OPTIONAL`, admitindo zero. Ao final de `search_services`, ordena internamente por `(-score,codigo_sinapi,descricao)` e corta.

[pipeline.py](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:1284), `_dedupe_service_candidates`, usa no agregado:

```text
(-score,
 -len(matched_attributes),
 branch_order_by_code.get(codigo_sinapi, 0),
 codigo_sinapi,
 descricao)
```

Depois ocorre o corte global; há cortes anteriores por contexto. Não omitir condições de desempate de uma descrição que se apresenta como ordenação geral. A faixa 404–424 do pipeline contém schema/recepção final, não a função de desempate.

### 14 — ponte real possível

A imagem-fonte `src/sinapi_extract_taxonomy_deprecated/cadernos_tecnicos/selected/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES/image-0005.jpg`, aberta nesta revisão, possui raiz em ramal, folhas 40/50/75/100 MM e 100 MM ativo. SHA-256 `b61d83f189807fdd69067c81f28510ae3bee2fd6e7695cd0f6a2d33e40b714ae`.

No [TTL primário](/home/rrdls/eqm-code-renato-ramos/src/sinapi_graphdb/kg/sinapi_kg.ttl:181009), serviço 89714 possui estas relações, abreviadas para leitura:

```text
serviço/…/89714
  COMPONENTE       componente/…/TUBO_PVC_SERIE_NORMAL_INSTALADO_EM_RAMAL
  DIMENSAO_NOMINAL valor/DIMENSAO_NOMINAL/100_MM
  codigoSinapi     "89714"
  paginaPdf        20
  imagem           "image-0005.jpg"
```

Não é nova sintaxe Turtle. A ponte pode ligar raiz/folha a essas relações, **separando** extração, associação do código via página/texto e materialização. A folha 100 MM não identifica sozinha 89714; a mesma dimensão aparece em outros componentes/serviços. Proveniência localiza origem, mas não certifica leitura correta.

### Fronteiras que devem permanecer explícitas

- 12/18: armazenado original→`normalizadoComo`→família; consulta pode percorrer inversamente sem inverter a afirmação RDF.
- 18: família agrupa originais, não os declara iguais.
- 19: remover None/vazio/n/a não valida integralmente o vocabulário.
- 21: `k` é lista candidata e `K=3` saída final. Proposta instrui cópia; baseline confere pertencimento em [_selected_candidates](/home/rrdls/eqm-code-renato-ramos/src/semantic_baseline/pipeline.py:181). Não apresentar prompt como garantia do programa.

## Conexões narrativas examinadas

- 1→2→3: artigo/autoria, pessoa e domínio, sem exigir leitura prévia.
- 3→4→5→6: orçamento delimita recorte; material/serviço prepara aplicação; posições explicam ambiguidade; vinculação formaliza alvo.
- 6→7: tarefa→pergunta; comparador precisa glosa/remissão.
- 7→8→9→10: contribuições e posicionamento situam método sem ranking indevido; corrigir papéis das setas.
- 10→11→12: geral→esquema→instância; direção correta, legibilidade das relações/definição precisa ajuste.
- 12→13→14: recurso→documentação→construção; transformação caminho→tripla é a conexão mais fraca.
- 14→15→16: construção→universo publicado→entrada; corrigir fidelidade dos campos.
- 16→17→18→19→20→21: entrada, roteamento, expansão, atributos, recuperação e seleção. Percurso reconhecível; condição de ramo, score e desempate precisam reparo. Prompt/validação bem distinguidos nas telas 19/21.
- A transição 21→22 e o comparador 23–25 não foram aprovados por esta revisão, limitada à tela 21. Não inferir G02 de um percurso parcial.

## Evidências técnicas e limites

T02/T03 combinam imagens individuais e recibo DOM/rede/fontes/imagens; nenhum script foi tomado como prova de clareza ou verdade científica. Contrastes calculados do tema: navy/branco17,8525:1; teal/branco5,4733:1; teal/tint4,7565:1; azul/branco5,1686:1; azul/tint4,7493:1; muted/branco7,5777:1; muted/cinza7,2425:1. Logos oficiais são avaliados por integridade, não recoloridos.

Exceções de tamanho são localizadas: créditos institucionais/financiamento, orientação da moldura, índices redundantes e captions repetindo conteúdo já grande. Definição, condição operacional e ordenação não recebem exceção só por usar `.caption`.

Fontes externas foram consultadas em material primário preservado, nos limites de resumo/excerto registrados no JSON. Não houve consulta remota nova nem recertificação de estado editorial atual. Contagens da tela 15 foram conferidas **como publicadas**, não recontadas no TTL. Não se presume aprovação bibliográfica herdada como aprovação de prosa.

É necessário corrigir os defeitos, renderizar, reexaminar delta/conexões, examinar PDF e reconciliar os demais pareceres no registro canônico. Não houve aprovação científica integral, gate do conjunto, revisão da dissertação, garantia automática contra plágio ou ensaio de duração. O usuário retirou limite de tempo. Nenhum commit foi feito.

