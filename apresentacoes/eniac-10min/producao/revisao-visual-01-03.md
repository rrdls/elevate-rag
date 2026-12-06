# Revisão observacional dos slides nativos 1–3

Responsável: `/root/conferir_numeros_eniac`. Conferência inicial em 15 de outubro de 2026, até 23:24:27 UTC; reinspeção localizada do slide 2 às 23:38:09 UTC. Projeto: `20261015231124-eniac-sinapi-vers-o-replanejada-h53x`.

**Resultado localizado atualizado:** o defeito da primeira imagem do slide 2 foi resolvido no PNG reinspecionado: abraçadeiras e bases foram removidas, e a tubulação aparece conectada a um ponto de coleta. Não identifiquei defeito material remanescente nesse reparo. Os slides 1 e 3 permanecem com os mesmos hashes e conservam o resultado da inspeção inicial. Isso encerra a pendência visual específica registrada aqui, não aprova formalmente o conjunto nem substitui os critérios de escopo congelado, a verificação no Browser ou a inspeção de exportações.

## Escopo e evidência realmente consultada

Abri individualmente `01.png`, `02.png` e `03.png` com `view_image`, e também as três referências reais do piloto. Li literalmente `description` e `speakerNotes` das páginas 1–3 no `project.json`, confrontei as notas com os respectivos blocos do roteiro aprovado e examinei os pontos 1–3 da especificação. Não recalculei métricas nem revisei slides fora desse escopo.

O roteiro consultado tem SHA-256 `2a138b9fb0db2edc02e3414e6fbbc2f87f4e6fba79f56609451566edaca383ca`. A especificação `producao/slides-v1.json`, ainda declarada rascunho, tem SHA-256 `fb547f3acd64d6adc2e818fdbf6acfe26b8315835f8835290b5f853dfcff0e13`. As notas nativas 1–3 coincidem literalmente com os três blocos desse roteiro, incluindo tempos, desconsiderando somente espaços externos ao bloco.

O produto confirmou o projeto correto por `get_project`: onze páginas planejadas e estado `draft`. As páginas 1–3 estão `rendered` e apontam para os respectivos PNGs. O run `run-caf00230-fb47-4b34-aad2-dfe0fc64551f` foi consultado por `get_project_run` e está `complete`. Isso documenta execução, não aprovação científica. O run também inclui o índice 4; não avaliei seu conteúdo neste parecer.

Usei a skill científica local e seus critérios de suporte, fidelidade, origem, reconstrução, coerência e legibilidade, além das instruções de inspeção do Codex Slides. Não executei um gate científico genérico que substituísse a observação dos objetos. Este subagente não dispõe de ferramenta própria para controlar o Browser: inspecionou as imagens persistidas, não declarou verificar a experiência visual no Browser, zoom de apresentação ou exportações. O handoff retornado foi `http://127.0.0.1:4311/project/20261015231124-eniac-sinapi-vers-o-replanejada-h53x?checkpoint=outline`; a verificação dessa superfície permanece com a coordenação.

## Identidade dos objetos examinados

Diretório nativo: `/home/rrdls/codex-slides-eniac-piloto/data/projects/20261015231124-eniac-sinapi-vers-o-replanejada-h53x/`. As três imagens têm 1672 × 941 pixels.

| Slide | SHA-256 do PNG | SHA-256 de `description` UTF-8 |
| --- | --- | --- |
| 1 | `bbc77c8662a5bfa3e2c25a1d4c2413e488ede5c2ee4e9380bc6a9e92985cd394` | `006bfc3d2025ab9cead131a831b2290cce990f9cb59f65ac7a701470e8aa4e0e` |
| 2, corrigido | `f0916ae083abbbd5eca2bd2a9e329d5d0886762394910947bec65f44d8198830` | `5808adf4124f525ea236c37cfadebd0f95b759cd272057b16f10d357e5eae87f` |
| 3 | `036e47b6d06d43c4cff6f48601244d9e6fce2a62f6e98e3890adc4a47681de2d` | `96a1b1acd16faacf5d08a79b692bd2b86945e44c7dd5ea4a225ec0ef7d7439c5` |

Hashes das notas, respectivamente: `34501dde83955ce633634de2ef36b9fc306ff5f495b816aed23a840da8aaf581`, `90fac1e15308b45240b646f6a5a70fc2a5ba4a4c670e9f1a683f59ea56c44e4b` e `773dfd62b9d3f0e99d2bc5b1163342fad2ece3d0829985abd99f5856d9244f6c`.

O arquivo de projeto é mutável durante a produção dos demais índices. Uma leitura intermediária teve SHA-256 `df0f727bd0c4e1c3641b9c5e1070e99b90bff93d52cf17910b66a7144cd9db44`; os hashes por página, descrição e notas acima foram reconferidos às 23:24:27 UTC. Não tratar o hash global do projeto como prova de congelamento de todas as telas.

## Slide 1 — Título e autoria

### Título dominante

A imagem traz o título completo em quatro linhas: “Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items”. Conferi as palavras, o hífen em `Graph-Guided` e a ordem com `\title{...}` do artigo. Não houve tradução, abreviação ou substituição pelo identificador interno do código. O título é visualmente dominante, com o trecho final em turquesa, e nenhuma palavra está cortada ou encoberta.

### Autores e afiliações

As duas linhas visíveis associam Renato Ramos e Renato Fileto à Universidade Federal de Santa Catarina (UFSC), e Diego Calvetti à Pontificia Universidad Católica de Chile. Correspondem às confirmações do autor e a `\author`, `\address` e `\nextinstitute` do artigo. Não aparecem logotipos institucionais inventados, cargo, departamento ou contribuição individual não fornecida.

### Motivo ilustrativo e legibilidade

No canto inferior direito há documento → pequena rede → lista. Funciona como motivo da proposta, sem afirmar um subgrafo RDF específico, algoritmo de inferência ou garantia de resultado. Não contém uma métrica, selo de correção ou código fictício atribuído ao estudo. Os autores estão menores que o título, mas legíveis na imagem nativa. O título ocupa a área principal e preserva espaço entre linhas e afiliações.

**Decisão sobre esta imagem:** sem defeito material localizado. A capa não precisa ganhar uma manchete portuguesa concorrente nem mais conteúdo.

## Slide 2 — Material versus serviço

### Texto e dimensão nominal

O título está integral: “Da descrição ao serviço de referência”. A linha de objetivo conserva “Descrição do projeto → serviço do catálogo SINAPI”. O exemplo informa “tubo para esgoto · dimensão nominal 100 mm”: não foi desenhada cota longitudinal nem seta de medição ao longo do tubo. O número está apresentado como dimensão nominal, não comprimento físico. O tubo é grande e reconhecível, com ponta/bolsa, em vez de ícone pequeno.

O texto de contraste e sua citação local estão visíveis: “O alvo é um serviço de fornecimento e instalação, não só o material [CAIXA, 2023].” A expansão do SINAPI e a marca `[IBGE, 2017]` aparecem no rodapé, sem erro nominal observado. A dimensão e o material não são tratados como escolha de um código único; nenhum código aparece como resposta obrigatória nesta tela.

### Defeito concreto na primeira ilustração do serviço — resolvido

Os três parágrafos seguintes preservam o achado da primeira inspeção, sobre o PNG anterior `a4332eff22e4268bcd5bdec308c7826758e939a0ab51d4cc9dd943600d2ad6f5`; não descrevem o estado corrigido.

No lado esquerdo há tubo solto. O cartão à direita, intitulado “SERVIÇO DE REFERÊNCIA / Fornecimento + instalação”, mostra praticamente o mesmo tubo com duas abraçadeiras e duas bases de apoio. No contraste visual, esses elementos são a principal adição que ensina o que transforma o material em serviço; não estão apenas como fundo incidental de um edifício.

A fala usa a composição 89714 como exemplo de fornecimento e instalação. O caderno primário, página 21, informa: “As produtividades desta composição não contemplam as seguintes atividades: rasgos/ quebras, chumbamentos, abraçadeiras/ fixações/ suportes, instalações subterrâneas/enterradas [...]”. A instrução segue exigindo composição específica para essas atividades. Logo, a imagem do cartão pode induzir uma inclusão de escopo que o exemplo não demonstra. Uma citação real no rodapé não corrige essa inferência visual.

**Decisão sobre esse objeto:** corrigir antes de encerrar o slide. Preservar o tubo grande do lado material e substituir a imagem do cartão por trecho de tubo conectado a um ponto de coleta/ramal, sem abraçadeiras e bases como conteúdo do serviço. A alternativa deve continuar mostrando instalação, não voltar a dois tubos soltos indistinguíveis. Não é necessário alterar números, aumentar texto ou acrescentar uma ressalva defensiva sobre suportes ao slide se a própria ilustração resolver a associação.

O texto, a citação e a noção de dimensão nominal passaram na inspeção inicial; a reprovação foi da relação entre o cartão e sua ilustração.

### Reinspeção do reparo em 15 de outubro, às 23:38:09 UTC

Abri individualmente o novo `02.png` com `view_image`, e não apenas sua descrição. O PNG atual tem SHA-256 `f0916ae083abbbd5eca2bd2a9e329d5d0886762394910947bec65f44d8198830`. No cartão de serviço não há mais abraçadeiras, bases nem suportes. A imagem mostra um lavatório como ponto de coleta, sua saída conectada por um trecho curvo e a continuidade em um tubo horizontal. A instalação fica distinguível do tubo solto à esquerda sem usar os elementos excluídos pela fonte como a diferença principal. O lavatório funciona como origem/contexto da conexão, não como legenda de insumo da composição; não há afirmação de que seu fornecimento esteja remunerado pelo código. Esta leitura não autoriza usar o esquema como lista de materiais ou de serviços cobrados.

Conferi também os elementos preservados: título completo, objetivo com seta para o catálogo, rótulo `MATERIAL`, dimensão explicitamente nominal de 100 mm, fornecimento + instalação, citação local CAIXA e expansão do SINAPI com IBGE. Não surgiram cotas longitudinais, número de código indevidamente obrigatório, texto cortado, sobreposição ou perda de legibilidade. A mudança não redesenhou o percurso ramal/prumada/subcoletor do slide 3, que está fora deste reparo.

**Decisão localizada:** reparo resolvido no PNG atual, sem defeito material remanescente identificado nesta reinspeção. Reconfirmei por hash que `01.png` e `03.png` não mudaram. As três descrições e notas também conservam exatamente os hashes já registrados. A recuperação operacional do deck e seu estado de interface foram informados pela coordenação, não certificados por esta reinspeção de imagem.

## Slide 3 — Posições e fluxo de esgoto

### Objetos físicos e continuidade

O corte mostra um ponto de coleta na parte superior, um trecho horizontal ligado a ele, uma descida vertical e um trecho horizontal inferior antes da passagem para uma tubulação enterrada. A linha de solo está desenhada e nomeada. O subcoletor aéreo permanece visivelmente acima dessa linha; somente o trecho posterior à curva desce e continua no solo, em cinza/traço diferenciado, com a legenda “Tubulação enterrada”.

As três setas turquesa acompanham o mesmo percurso de esgoto: horizontal até a descida, vertical para baixo e horizontal inferior rumo à saída. Não existe linha de ventilação no desenho; portanto, não há seta de esgoto passando por ventilação. A ausência de uma ventilação desenhada não é apresentada como projeto completo: o rodapé declara esquema didático, sem escala. Não é necessário inserir um sistema de ventilação só para aumentar o detalhamento de uma ilustração cujo objetivo é distinguir as três posições.

### Chamadas e códigos

- A chamada de **89714** termina no trecho horizontal superior ligado ao ponto de coleta, antes da descida. O texto identifica ramal e traz `[CAIXA, 2023]` na própria chamada. Corresponde ao cabeçalho da composição e à definição de ramais na página 20.
- A chamada de **89800** termina na tubulação vertical, não no ramal ou no enterrado. A imagem representa a prumada de esgoto desse caso. O código documental também admite ventilação em sua descrição completa; o esquema abreviado não afirma que a ventilação transporta esgoto nem que todo uso do código esteja ilustrado. A fonte primária é a página 88.
- A chamada de **89848** termina no trecho horizontal inferior acima do solo. O texto especifica recebimento do esgoto dos tubos de queda antes do enterrado, com `[CAIXA, 2023]`. Corresponde ao cabeçalho da página 138 e à função descrita na página 21.

Não identifiquei troca dos códigos entre as chamadas ou leitura de que o código seja do tubo isolado. A frase inferior conserva a posição de instalação ausente na entrada; o rodapé explicita serviços de fornecimento e instalação, não só material. As chamadas, os pontos de ligação e os códigos são legíveis e não se sobrepõem aos tubos ou à linha de solo.

### Apoios desenhados neste corte

Há apoios sob o trecho horizontal inferior. Aqui eles situam fisicamente a tubulação aérea num corte predial, junto a pisos, paredes e demais contexto, e não são usados como diferença principal em uma equação “material → composição”. Não há legenda atribuindo seu fornecimento ao código 89848. Por essa razão, não classifiquei sua simples presença no corte como o mesmo defeito de inclusão de escopo identificado no cartão do slide 2. A ilustração não deve ser reaproveitada depois como lista completa de itens remunerados pela composição.

**Decisão sobre esta imagem:** não identifiquei reparo obrigatório no fluxo, posições ou códigos. Não é uma validação de dimensionamento hidráulico, conformidade integral de projeto ou adequação de uma instalação real.

## Fidelidade ao padrão aprovado

As três referências do piloto foram abertas, não apenas inferidas do nome do template. A linguagem observada nas novas telas conserva fundo claro, títulos muito grandes em azul-marinho com turquesa, linhas finas de separação, ilustração técnica substantiva e cartões claros com bordas discretas. A capa dá destaque ao título; o slide 2 ocupa grande área com o tubo; o slide 3 muda para um corte civil com chamadas conectadas. A composição não se resume a repetir três cartões com ícones pequenos.

Não foram herdados os erros/conteúdos do piloto: o identificador interno não virou marca pública, não aparece “exemplo do artigo”, não há uma cota longitudinal de 100 mm e não há checkmarks certificando correção do método. As referências foram usadas como estilo, não como fonte científica. Não extraí fontes tipográficas do raster nem certifiquei família/peso exatos a partir da aparência.

Hashes das referências em `apresentacoes/padroes/renato-scientific-web/nativo/references/`: `slide-01.png` = `62ebd50113f6c2c94b2f2a0a00ed68ccc1b88f0ef0b996cb7c71d8fbc37c71c8`; `slide-02.png` = `9236184d4ebe988d4be0290da12c02a341b9e4048009fcae58847b880e9d1fa6`; `slide-03.png` = `4f85ae3a08f6082c5a59d414baa6f6fb9244f4ce470781fb3194441ce33d3bee`.

## Estado nativo e limites da entrega

O produto acrescentou o pedido `(edit)` como ponto interno em `pages[1–3].points`. Foi conferido que esse texto não aparece em `description`, nas notas ou nas três imagens. A coordenação identificou isso como comportamento nativo do fluxo de regeneração. Registro a separação entre instrução interna e conteúdo público; não peço reescrever o outline, apagar esses pontos por fora do aplicativo ou perder as imagens para limpar metadados.

Fontes de domínio confrontadas: artigo atual para título/autoria; edição local CAIXA atualizada em agosto de 2023, páginas 20–21, 88 e 138, para serviço, posições, escopo e códigos; folha de rosto/ficha IBGE de 2017 para identidade nominal do SINAPI; roteiro aprovado para notas e sentido da exposição. O PDF CAIXA local tem SHA-256 `3f537d5dc4073d4cebce0f15e845dc995ca3241da281fb06ba8fa019a445e994` e fica em `src/sinapi_extract_taxonomy_deprecated/cadernos_tecnicos/pdfs/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES.pdf`. Sua consulta não envolveu executar código de extração ou editar dados.

Este parecer vale para os hashes observados, não para imagens regeneradas depois. Não alterei aplicativo, imagens, notas, roteiro, dissertação, dados ou Git. Escrevi somente este registro. A correção e a reinspeção localizada do slide 2 foram concluídas. Permanecem fora deste parecer observacional o gate formal do escopo congelado e a conferência da versão final no Browser e nas exportações pela coordenação.
