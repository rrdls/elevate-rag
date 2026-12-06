# Revisão visual 04–07 — parcial

Projeto nativo: `20261015231124-eniac-sinapi-vers-o-replanejada-h53x`.

Estado atual: PNGs 04–07 inspecionados integralmente por `view_image`, junto das respectivas `description` em `project.json`; as versões corrigidas de 05/06/07 também foram abertas e comparadas. Os defeitos científicos/representacionais apontados foram resolvidos nos hashes atuais abaixo. Registro observacional, ainda não gate composto nem aprovação global; faltam transcrição congelada e critérios formais do conteúdo realmente entregue. Nenhuma alteração foi feita por este revisor no aplicativo, nas imagens ou na especificação.

## Imagens examinadas

Todos os arquivos abaixo pertencem a `/home/rrdls/codex-slides-eniac-piloto/data/projects/20261015231124-eniac-sinapi-vers-o-replanejada-h53x/` e possuem 1672 × 941 pixels.

| PNG | SHA256 | Estado local |
| --- | --- | --- |
| 04.png | `2ef5fcfc318049de5118a9c7e6dcaa96511246ae0c24d870164de662a2c09162` | Sem defeito científico/visual bloqueante observado nesta rodada |
| 05.png | `a54c7d93bbea24d30d3c621ed1dd7dea327c3032ceed02eaf20754bbae0172f3` | Árvore adaptada e resumo conceitual agora explícitos |
| 06.png | `bd10594dc62209417630f382cfaf0fe4e1b57aac1f822047984a0e567f7309d8` | Instância identificada; relações preservadas |
| 07.png | `a4d52b07d9ccf946d2beca0802c12b73ccf81373fd4dc701bf1cc4b776fcf81a` | Mini-grafo falso removido; operações e crédito presentes |

Histórico das versões examinadas antes da correção: 05=`5c08f1ed69d151d5b441aa1f72194f777f755e773478537f9db10b7b66cc9dd8`; 06=`15a01bdbfcec5194dda5e056533aefc1bda3ed4521a4b4822e33d811d5b29dba`; 07=`dc53a0a4961cb6c882c0c7f78ffd4fd8a2296c7fc6d2550dcbf4eff2c75e1e40`. Os achados históricos seguintes se referem a esses hashes e não são transportados para as imagens corrigidas sem reexame.

## 04 — ontologia

As pontas de seta indicam serviço → componente original, serviço → caderno, serviço → valor e componente original → família normalizada. Os rótulos `COMPONENTE`, `pertenceAoCaderno` e `normalizadoComo` estão legíveis e coerentes com o esquema e as relações materializadas. Não aparece passagem serviço → recurso de atributo → valor no lugar da relação direta pelo predicado do atributo.

A rede é explicitamente chamada de projeção das relações implementadas, com aviso legível de que não são axiomas de domínio, alcance ou cardinalidade. Não encontrei INHI transformada em subclasse de serviço, inversa fictícia ou selo de consistência. A distinção TBox/terminologia e ABox/asserções aparece em posição legível, com crédito [Herman, 2005]. Título, corpo e relações não estão cortados nem sobrepostos. A imagem corresponde à `description` científica consultada.

## 05 — construção

O exemplo conserva o componente original “TUBO PVC SÉRIE NORMAL INSTALADO EM RAMAL” e a dimensão 100 MM. As dimensões 40, 50 e 75 MM permanecem alternativas visuais; não foram promovidas a códigos observados. Não foi acrescentado um nó separado MATERIAL=PVC. Código 89714, caderno de esgoto, página20 e referência CAIXA2023 estão visíveis. Os intermediários documento → caminho estruturado → código/origem → representação são acompanháveis; o aviso de que proveniência não garante extração perfeita está legível.

Pendências da versão inicial, resolvidas na imagem atual:

1. **Painel 04, “Grafo”:** a aresta “origem” termina num nó composto “Caderno de esgoto / p.20 / CAIXA2023”. Isso resume proveniência, mas não corresponde a um predicado/objeto RDF existente dessa forma. O registro real separa `pertenceAoCaderno`, `paginaPdf` e outros campos. Reparo mínimo: identificar expressamente o painel como “resumo conceitual; rótulos simplificados”, sem pretender um subgrafo RDF exato; alternativa mais estrita é desenhar os vínculos reais separadamente. A `description` não autorizava um novo predicado `origem`.
2. **Painel 01, “Documento”:** a árvore mantém conteúdo e caminho do original, porém sua composição gráfica foi redesenhada; não é o recorte bitmap intacto fornecido. Reabri visualmente `image-0005.jpg` para conferir essa diferença. Reparo: identificar “Árvore adaptada de CAIXA, 2023 · p.20”, ou inserir o recorte original intacto se a intenção for mostrar um fac-símile documental. Não foi identificado erro nos rótulos/caminho; a pendência é transparência sobre a forma de reprodução.

Reexame do PNG atual: o painel01 traz “Árvore adaptada de CAIXA, 2023 · p.20”; o painel04 foi renomeado “Resumo do registro”, com a ressalva “Relações conceituais; rótulos abreviados”. Isso esclarece a adaptação e o estatuto do resumo de origem. Os componentes, valores, código e advertência de imperfeição foram preservados; não foi criada uma promessa de RDF exato nesse painel.

## 06 — instância

Defeito histórico, resolvido: **“TIPO DE SERVIÇO”**, cabeçalho acima de “Serviço89714”, não constava da `description` e confundia a instância concreta com a camada de tipos apresentada no slide4. O PNG atual foi reaberto e exibe **“INSTÂNCIA · ServicoSinapi”**. O arquivo RDF declara o recurso de 89714 como instância de `ServicoSinapi`, não como classe do esquema.

Demais elementos observados: código literal “89714” é identificado separadamente; a dimensão aparece como recurso100MM; relações sólidas `COMPONENTE`, `pertenceAoCaderno` e `DIMENSAO_NOMINAL` têm direções corretas. `normalizadoComo` liga original à família TUBO. O percurso tracejado azul volta da família ao original e é explicitamente chamado navegação inversa; a legenda distingue navegação e relação, sem inventar propriedade inversa. O crédito [W3C, 2014] e a ressalva de subgrafo/identificadores abreviados são legíveis.

## 07 — aplicação do método

A leitura dos três movimentos é clara. Campos do exemplo, operações de expansão/filtro/pontuação, união/deduplicação/ordenação decrescente, limite até `k`, lista didática dos três códigos e pedido de até três estão legíveis. A lista é chamada “Excerto didático, não retorno observado”; não aparecem escores inventados nem uma seleção final marcada como acerto. A ressalva de que instrução não garante validade está presente. A pendência prévia de congelar o conteúdo da lista, portanto, foi atendida pela especificação e pela imagem.

Bloqueios da primeira versão, resolvidos na imagem atual:

1. **Mini-grafo no painel CONSULTAR:** a família TUBO aponta diretamente para 100 MM e para três nós vazios sem rótulos ou predicados. A dimensão no registro real pertence ao serviço, não à família normalizada. Os nós vazios não permitem reconstruir o mecanismo nem identificar entidades. Reparo: substituir por um fragmento fiel, `serviço89714 → COMPONENTE → componenteoriginal → normalizadoComo → TUBO`, com `serviço89714 → DIMENSAO_NOMINAL → recurso100MM`; se houver percurso inverso, diferenciá-lo de relação armazenada. Outra opção segura é remover apenas o mini-grafo, mantendo os estados/operações/lista já claros: o slide6 fornece a representação exata. Não substituir uma aresta falsa por outra simplificação sem declarar seu estatuto.
2. **Crédito local da identidade dos serviços:** a lista mostra 89714(ramal), 89800(prumada), 89848(subcoletor aéreo), mas a imagem não apresenta CAIXA2023 nesse painel ou rodapé. Inserir crédito legível junto ao excerto, por exemplo `[CAIXA, 2023]`, deixando separado que a composição do exemplo é didática dos autores. O crédito da tela3 não substitui a atribuição no objeto atualmente entregue.

O primeiro defeito era uma diferença entre conteúdo pedido e imagem: a `description` não solicitava a aresta direta TUBO→100MM nem nós vazios. No PNG corrigido, reaberto nesta rodada, o mini-grafo foi substituído pelo bloco **Operações**: famíliaTUBO → navegação inversa → componentes originais → consulta de serviços. Essas são etapas de navegação/processamento, não novas propriedades RDF. A lista mantém os três códigos/rótulos, sem escores ou seleção final observada, e recebeu crédito [CAIXA, 2023] junto à legenda. Pedido de atétrês, ordenação decrescente e ressalvas permanecem legíveis.

Observação editorial não material: o crédito CAIXA da tela7 aparenta um colchete de fechamento adicional na imagem. A autoria/ano continuam legíveis; conferir essa pontuação na transcrição do texto real, sem converter a observação em nova afirmação científica ou aprovação do conjunto.

## Conferências primárias e fronteiras

Reabertos nesta rodada: `src/chain_kg/ontology/base.ttl`; registro89714 em `src/sinapi_graphdb/kg/sinapi_kg.ttl`; `original_components_for_normalized` em `src/chain_kg/graphdb_store.py`; emissor histórico de atributos/serviços; árvore documental real `src/sinapi_extract_taxonomy_deprecated/cadernos_tecnicos/selected/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES/image-0005.jpg`.

Na revisão de 07, reabertos também o grupo TUBO no JSON de normalização e o registro RDF de 89714: o primeiro relaciona a família aos três componentes originais; o segundo liga o serviço a componente e dimensão nominal. Isso fundamenta o reparo das direções, sem executar uma nova consulta ou inferência.

Próxima etapa: congelar a transcrição incluindo os acréscimos reais das edições (05: adaptação/resumo; 06: instância; 07: operações/crédito) e aplicar o gate composto. As `description` consultadas ainda não contêm todos esses acréscimos e não substituem a inspeção do PNG. O reexame visual atual não aprova por si a apresentação inteira, não verifica imagens futuras e não reexecuta extração, inferência ou experimentos.
