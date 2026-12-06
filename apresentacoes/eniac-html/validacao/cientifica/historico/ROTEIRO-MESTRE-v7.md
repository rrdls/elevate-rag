# Roteiro mestre — ENIAC em HTML

Rascunho em revisão. Versão ampliada, sem limite de duração nesta rodada. As citações servem ao estudo e à atribuição; não precisam ser pronunciadas. A numeração será sincronizada com o conteúdo renderizado.

## Slide 01 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

### Tela

- Renato Ramos · Renato Fileto — Universidade Federal de Santa Catarina
- Diego Calvetti — Pontificia Universidad Católica de Chile
- Síntese da tarefa: descrição → LLM + grafo → serviços SINAPI.

### Fala

Olá, sou Renato Ramos. Vou apresentar nosso trabalho sobre a associação de descrições de projetos a serviços de referência da construção, combinando modelos de linguagem e um grafo de conhecimento. Usarei LLM como abreviação de modelo de linguagem de grande porte. Renato Fileto e Diego Calvetti são coautores deste trabalho.

## Slide 02 — Renato Ramos

### Tela

- Mestrando no PPGCC/UFSC
- Bolsista FAPESC

### Fala

Sou mestrando no PPGCC da UFSC e bolsista da FAPESC. Antes de entrar no método, vou situar a tarefa no domínio da construção.

## Slide 03 — Do projeto ao orçamento

### Tela

- Projeto → serviços e quantidades → custos de referência → planilha orçamentária [TCU, 2014].
- Nosso recorte: descrição → serviço de referência.
- Não calculamos o orçamento completo.

### Fala

O orçamento de uma obra envolve identificar os serviços previstos, medir suas quantidades e avaliar seus custos unitários [TCU, 2014]. A planilha reúne descrições, unidades, quantidades e valores dos itens [TCU, 2014]. Nosso trabalho se concentra em uma ligação dentro desse processo: associar uma descrição ao serviço correspondente no catálogo de referência. Não estimamos quantidades nem geramos o orçamento completo.

## Slide 04 — O alvo é um serviço, não apenas um material

### Tela

- SINAPI: Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017].
- Tubo PVC para esgoto · dimensão nominal de 100 mm.
- Serviço de referência: fornecimento e instalação do tubo [CAIXA, 2023].

### Fala

O SINAPI é o Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Vamos acompanhar um tubo PVC para esgoto, de dimensão nominal de 100 milímetros. No exemplo, o serviço não é o tubo isolado: a composição 89714 inclui seu fornecimento e sua instalação em uma condição específica [CAIXA, 2023]. O desenho destaca o tubo; os demais elementos de uma instalação são contexto, não insumos que estamos atribuindo a essa composição.

## Slide 05 — O mesmo tubo, condições diferentes

### Tela

- Ramal: trecho horizontal dos pontos de coleta · 89714 [CAIXA, 2023].
- Prumada: encaminhamento vertical · 89800 [CAIXA, 2023].
- Subcoletor aéreo: recebe o esgoto dos tubos de queda antes da tubulação enterrada · 89848 [CAIXA, 2023].
- Neste exemplo, mantemos PVC série normal e DN 100 mm; a posição não foi especificada.

### Fala

No caderno de esgoto, os ramais recebem horizontalmente os efluentes dos pontos de coleta; as prumadas são encaminhamentos verticais; e os subcoletores aéreos conduzem o esgoto dos tubos de queda até as tubulações enterradas [CAIXA, 2023]. Mantendo PVC série normal e dimensão nominal de 100 milímetros, essas condições distinguem os serviços 89714, 89800 e 89848 [CAIXA, 2023]. A descrição do nosso exemplo não resolve a posição de instalação. Portanto, não vamos inventar essa informação para forçar um único código.

## Slide 06 — Da descrição a entidades de um catálogo

### Tela

- Vinculação de entidades: associar uma menção textual a uma entidade de referência [Sevgili et al., 2022].
- Entrada: descrição do projeto.
- Universo: serviços SINAPI do recorte representado.
- Saída: até três códigos; alternativas compatíveis podem permanecer.

### Fala

Em vinculação de entidades, uma expressão textual é associada a uma entidade de uma base de referência [Sevgili et al., 2022]. Aqui, a entidade de destino é um serviço SINAPI, não apenas uma categoria como tubulação. A descrição pode omitir distinções do catálogo; por isso, nossa política de avaliação admite conjuntos de códigos aceitáveis. A saída é limitada a até três serviços, e a métrica verificará se ao menos um deles pertence a esse conjunto.

## Slide 07 — Pergunta e contribuições

### Tela

- Quanto a vinculação em etapas, guiada pelo grafo, melhora a associação a serviços SINAPI frente à busca híbrida seguida de seleção pelo modelo?
- Representação: grafo SINAPI.
- Método: interpretação em etapas e recuperação no grafo.
- Evidência: comparação e diagnóstico de erros.
- Busca híbrida combina representações numéricas dos textos e coincidências de termos [Qwen3-Embedding; FastEmbed 0.8.0]; detalhamento nas telas 23–26.

### Fala

Nossa pergunta compara duas estratégias completas para a mesma tarefa: decisões intermediárias guiadas pelo grafo ou recuperação textual híbrida, ambas seguidas de desambiguação pelo modelo. No comparador, híbrida significa combinar representações numéricas dos textos e coincidências de termos [Qwen3-Embedding; FastEmbed 0.8.0]; vamos detalhar sua representação e fusão nas telas 23 a 26. A contribuição tem três partes: construir a representação SINAPI, utilizá-la operacionalmente na vinculação e avaliar o resultado junto com os pontos de perda das alternativas aceitáveis. A comparação não foi desenhada para isolar o efeito causal da ontologia sozinha.

## Slide 08 — Trabalhos com textos de custos

### Tela

- Descrições de custos → classificação em taxonomia e extração de informações [Gatto et al., 2025].
- Itens de contratação em português → classificação multirrótulo e ampliação sintética do treinamento [Sousa et al., 2025].
- Nosso alvo: descrição → códigos de serviços SINAPI.

### Fala

Gatto e colaboradores tratam classificação de descrições de custos em uma taxonomia de três níveis e extração de informações para uma base de dados [Gatto et al., 2025]. Sousa e colaboradores apresentam tarefas de contratos públicos portugueses rotuladas para classificação multirrótulo, com ampliação do treinamento por dados sintéticos [Sousa et al., 2025]. No nosso método, categorias são decisões intermediárias; o destino pretendido é o serviço codificado. Essa comparação situa tarefas e saídas, sem declarar que todo trabalho anterior se limita a classificar.

## Slide 09 — Grafos e modelos de linguagem: para qual tarefa?

### Tela

- Gestão de informações de ativos construídos: proposta com grafos e modelos de linguagem [Boscariol et al., 2024].
- Consulta a propriedades e relações de modelos de edificações [Iranmanesh et al., 2025].
- Nosso recorte: opções do catálogo nas decisões e na recuperação de serviços.
- Comparação de tarefas, não de desempenho entre estudos.

### Fala

Boscariol e colaboradoras propõem combinar modelos de linguagem e grafos para organizar informações e apoiar consultas na gestão de ativos construídos [Boscariol et al., 2024]. Iranmanesh e colaboradoras recuperam propriedades e relações de modelos digitais de edificações por perguntas em linguagem natural [Iranmanesh et al., 2025]. Nosso recorte é outro: usar a estrutura de um catálogo de custos para fornecer opções às decisões intermediárias e recuperar serviços candidatos. Não compararemos os números desses estudos com os nossos.

## Slide 10 — Duas camadas conectadas

### Tela

- Documentação SINAPI → representação em grafo.
- Descrição de projeto → decisões intermediárias → candidatos → seleção final.
- O grafo fornece opções desde a interpretação, não somente na consulta final.

### Fala

A abordagem tem uma camada de construção da representação e outra de vinculação. Primeiro organizamos as informações dos documentos SINAPI como entidades e relações. Durante a vinculação, essas relações fornecem opções de classe, grupo, documento, componente e atributos ao modelo. O mesmo grafo também sustenta a recuperação de candidatos; ele não aparece apenas depois de uma extração livre.

## Slide 11 — A ontologia organiza o que será consultado

### Tela

- Esquema: tipos de entidade e propriedades.
- Classe · grupo funcional · caderno · componente original · família normalizada · atributo · valor · serviço.
- TBox: terminologia; ABox: asserções sobre instâncias [Herman, 2005].
- Projeção das relações implementadas, não axiomatização completa do domínio.

### Fala

Nossa representação distingue tipos de entidade e as propriedades usadas para relacioná-los. A distinção entre terminologia e asserções sobre instâncias é expressa pelos termos TBox e ABox [Herman, 2005]. Aqui, isso ajuda a separar o esquema dos serviços concretos que o preenchem. Não estamos afirmando que toda compatibilidade técnica é demonstrada por um raciocinador ontológico: as operações que veremos são escolhas e consultas sobre relações registradas.

## Slide 12 — Um serviço concreto no grafo

### Tela

- Serviço 89714 → COMPONENTE → tubo instalado em ramal.
- Serviço 89714 → pertenceAoCaderno → caderno de esgoto.
- Serviço 89714 → DIMENSAO_NOMINAL → recurso 100 MM.
- Componente original → normalizadoComo → família TUBO.
- RDF: sujeito · predicado · objeto [W3C, 2014].

### Fala

RDF representa relações por triplas de sujeito, predicado e objeto [W3C, 2014]. Neste subgrafo, o serviço 89714 é um recurso ligado ao caderno, ao componente original e ao recurso que representa a dimensão nominal. Seu código textual é um literal identificador, não uma segunda entidade de serviço. O componente original se liga à família TUBO; selecionar essa família permitirá recuperar os originais sem declará-los iguais.

## Slide 13 — Ler o caminho ativo na documentação

### Tela

- Composição 89714 · caderno de esgoto · página 20 [CAIXA, 2023].
- Componente: tubo PVC série normal instalado em ramal [CAIXA, 2023].
- Alternativas visíveis: 40 · 50 · 75 · 100 MM; caminho ativo: 100 MM [CAIXA, 2023].
- Árvore adaptada; destaque não é garantia de extração correta.

### Fala

O caderno apresenta composições com código, descrição e árvores de fatores [CAIXA, 2023]. A leitura multimodal solicita a sequência destacada da raiz até a folha e separa essa sequência das alternativas visíveis. Na composição 89714, o componente instalado em ramal e a dimensão de 100 milímetros formam o caminho ilustrado [CAIXA, 2023]. Pedir esse comportamento ao modelo não garante que toda imagem tenha sido lida corretamente.

## Slide 14 — Do caminho extraído às entidades e relações

### Tela

- Imagem → caminho com rótulos e classes semânticas.
- Prefixos comuns → árvore estruturada.
- Página e texto → código, descrição e origem.
- Curadoria e mapeamentos → componentes, atributos e famílias.
- RDF materializado; proveniência preservada quando disponível.
- Caminho ilustrado: tubo PVC série normal instalado em ramal → 100 MM [CAIXA, 2023].
- Saída concreta: serviço 89714 ligado ao componente original e ao recurso de dimensão 100 MM.

### Fala

O extrator pede rótulos e papéis semânticos para os níveis do caminho. Caminhos com prefixos textuais comuns são reunidos; o texto da página é usado para associar código e descrição à folha correspondente. Configurações e mapeamentos do projeto organizam grupos funcionais, aplicam ajustes de classificação declarados e relacionam componentes originais a famílias normalizadas antes da materialização RDF. No exemplo, o caminho contém o componente instalado em ramal e o valor de dimensão 100 MM [CAIXA, 2023]. No RDF do estudo, o serviço 89714 aponta para o recurso do componente pela propriedade COMPONENTE e para o recurso de valor pela propriedade DIMENSAO_NOMINAL. Os rótulos intermediários orientam a atribuição desses papéis; o código do serviço vem da associação à composição, não é inferido apenas do número 100. A ponte mostrada explica a correspondência entre o caminho e as triplas armazenadas, sem alegar uma nova execução do extrator. A metodologia NeOn propõe o reúso de recursos ontológicos e não ontológicos no desenvolvimento de ontologias [Suárez-Figueroa et al., 2015]. Nosso processo reaproveita a documentação técnica, mas não alegamos execução integral dessa metodologia. A proveniência permite localizar a origem, mas não comprova fidelidade documental ou curadoria integral.

## Slide 15 — O recorte do grafo avaliado

### Tela

- Instalações hidrossanitárias e elétricas.
- 3.174 serviços · 35 unidades de documentação.
- 307 grupos normalizados de componentes.
- 133 tipos de atributos · 1.227 valores.
- Contagens do recorte publicado, não de todo o SINAPI.

### Fala

O recorte do estudo cobre instalações hidrossanitárias e elétricas, incluindo água fria, esgoto, eletrificação e iluminação externa. A representação avaliada reúne 3.174 serviços, 35 unidades de documentação, 307 grupos normalizados, 133 tipos de atributos e 1.227 valores. Esses números descrevem o universo representado no artigo; não são contagens de todo o catálogo SINAPI nem de qualquer versão posterior do grafo. Com essa base definida, podemos acompanhar como uma descrição é processada.

## Slide 16 — Da linha da planilha à descrição de entrada

### Tela

- Colunas descritivas disponíveis → uma entrada textual.
- Exemplo: PVC ACESSÓRIOS · PVC ESGOTO · TUBO PVC PONTA-BOLSA C/ VIROLA · 100 MM · 4".
- Quantidade, unidade e origem são preservadas como metadados; não são evidência de vinculação neste protocolo.

### Fala

Cada instância corresponde a uma linha de uma lista de projeto. Concatenamos as colunas descritivas disponíveis para formar a entrada; quantidade, unidade e origem permanecem como metadados de proveniência. Neste registro, a coluna Descrição contém o tubo com ponta e bolsa, e a coluna Item contém a dimensão. A disposição mostrada acompanha esses campos; não estamos impondo que toda planilha use a mesma ordem de colunas. A dimensão escrita no texto é uma característica do objeto e não deve ser confundida com a quantidade de serviço registrada em outra coluna.

## Slide 17 — O grafo oferece opções em cada decisão

### Tela

- Descrição + opções do grafo → escolha pelo modelo.
- Classe → grupos funcionais → unidades de documentação.
- Exemplo: INHI → contexto de esgoto → caderno de tubos e conexões.
- Roteamento preserva alternativas; escolhas anteriores condicionam as seguintes.

### Fala

O modelo recebe a descrição e opções recuperadas do grafo para cada decisão. Primeiro decide sobre as classes, depois sobre os grupos funcionais e os cadernos compatíveis com o caminho considerado. No exemplo, seguimos por instalações hidrossanitárias, contexto de esgoto e o caderno de tubos e conexões. O artigo descreve a seleção de classe como uma decisão de rótulo único. A implementação inspecionada admite múltiplas classes conhecidas, sem corte para a primeira; sua inspeção não certifica a configuração histórica da avaliação. Para grupos funcionais, cadernos e famílias de componentes, o artigo relata até três opções. Uma escolha inicial inadequada pode retirar o caminho necessário antes da recuperação.

## Slide 18 — Uma família preserva componentes originais distintos

### Tela

- Família normalizada TUBO.
- Originais: instalado em ramal · em prumada · em subcoletor aéreo.
- Seleção da família → navegação inversa de normalizadoComo → originais.
- Cada par caderno/família define uma ramificação de processamento.

### Fala

O modelo seleciona uma família de componentes no contexto dos cadernos escolhidos. A família TUBO reúne originais que preservam diferenças como ramal, prumada e subcoletor aéreo. Na consulta, percorremos a relação normalizadoComo no sentido inverso para recuperar esses originais. Assim, não exigimos decidir antecipadamente uma posição ausente da descrição. Quando restam vários pares de caderno e família, cada ramificação recebe seu próprio contexto de atributos e recuperação.

## Slide 19 — Atributos: contexto do ramo e saída do modelo

### Tela

- Descrição + atributos/valores disponíveis no ramo → pares estruturados.
- Exemplo: DIMENSAO_NOMINAL = 100 MM; o quadro mostra uma amostra das opções.
- A instrução pede valores das opções fornecidas.
- A limpeza remove nulos, vazios e n/a; não equivale a conferir todo o vocabulário.

### Fala

Para cada ramificação, o grafo fornece atributos e valores que aparecem nos serviços daquele contexto. A figura mostra apenas uma amostra dessas opções, não o conjunto completo. O modelo recebe as opções do ramo junto da descrição e produz pares estruturados; no exemplo, dimensão nominal igual a 100 milímetros. É importante separar a intenção do protocolo da garantia do programa: o prompt pede valores das opções, enquanto a rotina consultada remove nulos, vazios e n/a, sem verificar integralmente o pertencimento de cada valor ao vocabulário permitido. Não acrescentamos material ou posição que a descrição não permita sustentar.

## Slide 20 — Filtros estruturais e coincidências não são a mesma coisa

### Tela

- Caderno + componentes originais + grupo funcional → serviços do ramo.
- Atributos coincidentes somam pontos; não é obrigatório coincidir com todos.
- Unir ramificações → deduplicar códigos → ordenar → até k candidatos.
- Ordem global: escore ↓, pares coincidentes ↓, ordem do ramo ↑, código ↑, descrição ↑.

### Fala

A consulta SPARQL delimita os serviços pelo caderno, pelos componentes originais e pelo grupo funcional quando informado. Os pares de atributos funcionam de outro modo: cada predicado com uma coincidência exata contribui para a pontuação, e um serviço pode continuar no resultado com pontuação zero. No exemplo sintético, pedimos dimensão nominal igual a 100 MM: o serviço A apresenta esse valor e soma um ponto; B e C têm outros valores e somam zero. Portanto, não se trata de exigir que todos os atributos coincidam. A consulta local ordena por pontuação decrescente, código e descrição. Após reunir as ramificações, a deduplicação conserva por código uma ocorrência de maior pontuação; na ordenação global, empates passam pela quantidade decrescente de pares coincidentes, pela ordem da primeira ramificação associada ao código e, depois, por código e descrição. Só então aplicamos o limite global k. A estrutura do ramo restringe a busca; o escore ordena coincidências, sem certificar sozinho toda compatibilidade técnica.

## Slide 21 — Selecionar da lista: instrução e verificação

### Tela

- Até k candidatos + descrição + metadados → modelo.
- Pedido: copiar até K = 3 serviços da lista, ou devolver vazio.
- Estrutura válida não garante código pertencente à lista.
- A proposta instrui cópia; o baseline também filtra os códigos recebidos.

### Fala

Na desambiguação, o modelo recebe a descrição e a lista de candidatos com seus metadados. A instrução pede copiar até três códigos e descrições dessa lista, ou retornar vazio. Na implementação da proposta, a recepção limita a quantidade, mas não confere explicitamente se todo código devolvido pertence aos candidatos. O baseline possui essa conferência de pertencimento e reconstrói as descrições a partir dos candidatos. Essa fronteira precisa ficar clara: formato estruturado e pedido de cópia não demonstram validade técnica nem impossibilidade de um código indevido.

## Slide 22 — O percurso completo do exemplo

### Tela

- PVC para esgoto · 100 mm.
- INHI → contexto de esgoto → caderno → família TUBO.
- Dimensão nominal → expansão aos originais → candidatos.
- Alternativas ilustradas: 89714 · 89800 · 89848 [CAIXA, 2023].
- Exemplo didático do mecanismo; não uma nova execução experimental.

### Fala

Agora podemos percorrer o exemplo inteiro sem saltar operações. A descrição orienta escolhas em opções do grafo; o par caderno e família define o contexto dos atributos; a família é expandida; e a consulta produz candidatos ordenados. A ausência da posição de instalação explica por que ilustramos alternativas de ramal, prumada e subcoletor aéreo, associadas aos códigos 89714, 89800 e 89848 [CAIXA, 2023]. O modelo ainda precisa selecionar entre os candidatos recebidos. Esse percurso é uma explicação didática do mecanismo, não um trace novo ou uma promessa de que toda execução devolva essas três alternativas.

## Slide 23 — O comparador indexa descrições e metadados

### Tela

- Um serviço SINAPI → um documento indexado.
- Descrição oficial → representação textual para busca.
- Classe, grupo, caderno, componente, atributos e composição → metadados para a seleção.
- O grafo é origem dos registros offline; não há o mesmo roteamento simbólico antes da busca.

### Fala

O comparador não é uma busca sem informação técnica. Na indexação offline, cada serviço vira um documento: sua descrição oficial é o texto de busca, e os campos do catálogo ficam como metadados para o modelo na seleção final. A entrada é enviada diretamente à recuperação híbrida, sem reproduzir as escolhas intermediárias da proposta. Assim, comparamos formas diferentes de produzir a lista candidata, usando o mesmo universo de serviços e o mesmo limite final.

## Slide 24 — Texto, embeddings e similaridade

### Tela

- Embedding: representação numérica do texto produzida pelo codificador [Qwen3-Embedding].
- No comparador: qwen3-embedding:0.6b e similaridade de cosseno.
- Cosseno, para vetores não nulos: cos(u,v) = (Σᵢ uᵢvᵢ) / (‖u‖ ‖v‖) [Manning et al., 2008].
- Para vetores não nulos, usamos a norma ‖u‖ = √(Σᵢ uᵢ²), o comprimento euclidiano [Manning et al., 2008].
- Exemplo sintético: u = (1; 0), v = (0,8; 0,6); ambas as normas valem 1; cosseno = 0,8.
- Números estipulados para explicar a conta, não saída medida do codificador.

### Fala

Um embedding é uma representação numérica produzida pelo codificador a partir do texto [Qwen3-Embedding]. Na arquitetura publicada da família Qwen3 Embedding, acrescenta-se à sequência de entrada um marcador de fim chamado EOS; o embedding é o vetor interno desse marcador na última camada do modelo [Qwen3-Embedding]. A representação nessa posição é calculada no contexto do texto precedente [Qwen3-Embedding]. Isso identifica de onde se lê a saída do codificador; não estamos recuperando seus pesos nem apresentando um vetor observado deste benchmark. No comparador, usamos qwen3-embedding:0.6b para representar a entrada e as descrições dos serviços.

A similaridade de cosseno divide o produto interno pelo produto dos comprimentos euclidianos dos vetores, para vetores não nulos [Manning et al., 2008]. O produto interno soma os produtos das coordenadas correspondentes; a norma é a raiz da soma dos quadrados das coordenadas [Manning et al., 2008]. No exemplo sintético, estipulamos u igual a um e zero, e v igual a zero vírgula oito e zero vírgula seis: as duas normas valem um, e a conta resulta em zero vírgula oito. Não são embeddings medidos do codificador. Esse valor ilustra uma medida de similaridade, não um certificado de compatibilidade técnica. A busca lexical, apresentada a seguir, usa outra representação.

## Slide 25 — Busca lexical: dos termos aos pesos

### Tela

- Termos preparados → índices e pesos de ocorrências [FastEmbed 0.8.0].
- Parcela documental: w = f(a + 1) / [f + a(1 − b + bL/L₀)] [FastEmbed 0.8.0].
- f: ocorrências; L: número de termos; a: saturação; b: ajuste pelo comprimento; L₀: comprimento de referência [FastEmbed 0.8.0].
- Exemplo sintético: a = 1,2 e L = L₀; f = 1 → w = 1; f = 2 → w = 1,375.
- Consulta: índices únicos com peso 1; coincidências combinam pesos dos termos correspondentes [FastEmbed 0.8.0].
- Parcela documental inspecionada ≠ configuração histórica completa do servidor.

### Fala

BM25 é uma função de pontuação lexical que combina frequência de termos, ajuste pelo comprimento do documento e raridade dos termos na coleção [FastEmbed 0.8.0]. No código próprio inspecionado, a consulta perde marcas diacríticas por decomposição Unicode e descarte dos sinais combinantes; SIFÃO torna-se SIFAO. A mesma transformação é aplicada ao texto do documento quando a opção de normalização da indexação está habilitada. Na dependência FastEmbed 0.8.0 inspecionada, a limpeza substitui por espaços caracteres que não sejam alfanuméricos, sublinhado ou espaço; o tokenizador converte para minúsculas e separa o texto em termos [FastEmbed 0.8.0]. As opções da dependência podem ainda excluir termos de uma lista e aplicar redução morfológica, isto é, regras do idioma que reduzem variantes a uma forma usada na contagem [FastEmbed 0.8.0]. O índice real é calculado por abs(mmh3.hash(termo)), uma transformação determinística do termo em um inteiro, e o documento associa esse índice a um peso de ocorrências [FastEmbed 0.8.0]. Essa chave não é uma coordenada semântica aprendida. Não inferimos dessas operações a versão, o idioma ou todas as opções efetivamente usados no servidor histórico.

Para explicar apenas a forma esparsa, nosso vocabulário didático tem tubo, pvc, 100 e 75: o texto tubo pvc 100 teria frequências um, um, um e zero; guardamos índices zero, um e dois, com valores um, um e um. Esses índices pequenos são convenção didática, não os hashes reais; as frequências simples também não são os pesos documentais BM25. A fórmula mostrada é a parcela documental implementada na dependência: f conta ocorrências do termo preparado, L conta os termos preparados do documento, a controla a saturação, b o ajuste pelo comprimento e L₀ o comprimento de referência [FastEmbed 0.8.0]. Fixando a em 1,2 e L igual a L₀ no exemplo, uma ocorrência dá peso um, e duas dão 1,375: cresce menos que o dobro. São contas sintéticas. A consulta usa índices de termos únicos com peso um [FastEmbed 0.8.0].

A frequência documental conta quantos documentos contêm um termo, não quantas vezes ele se repete dentro de um documento [Manning et al., 2008]. A frequência inversa de documentos, ou IDF, dá maior peso aos termos presentes em menos documentos da coleção [Manning et al., 2008]. Uma definição didática é IDF = log₁₀(N/df), em que N é o total de documentos e df é o número dos que contêm o termo [Manning et al., 2008]. Num exemplo sintético com cem documentos, um termo presente em dez recebe IDF um; um termo presente em todos recebe zero. Essa conta ilustra a definição do livro, não a fórmula ou a configuração histórica do Qdrant.

Na pontuação documentada pela dependência, somam-se as contribuições dos termos coincidentes; cada contribuição multiplica a parcela documental pelo fator IDF calculado no servidor [FastEmbed 0.8.0]. O construtor local não declara esse modificador; por isso, não afirmamos que ele esteve ativo nos experimentos nem que a parcela documental isolada seja a pontuação histórica completa. O nome Qdrant/bm25 identifica a dependência usada, não comprova sua configuração histórica integral.

## Slide 26 — Combinar posições, depois desambiguar

### Tela

- Lista densa + lista lexical → fusão RRF → candidatos.
- RRF soma contribuições inversamente relacionadas à posição em cada lista [Cormack et al., 2009].
- Deduplicação por código → até k candidatos → seleção pelo modelo.
- Não somamos diretamente cosseno e pontuação lexical.

### Fala

A fusão por posições recíprocas, ou RRF, soma contribuições que diminuem quando um item aparece mais abaixo em cada ordenação [Cormack et al., 2009]. Esse procedimento usa posições, não exige somar pontuações brutas de escalas diferentes [Cormack et al., 2009]. Na integração inspecionada, a consulta híbrida solicita essa fusão ao Qdrant; o invólucro preserva a primeira ocorrência de cada código e corta a lista ao atingir k serviços distintos. Um exemplo com listas A, B, C e B, C, A ilustrará a operação, com constante declaradamente didática. Não atribuímos essa constante à configuração histórica do servidor.

## Slide 27 — Das planilhas ao benchmark

### Tela

- UBS Porte I · Creche Pré-Escola Tipo 1 · CEU da Cultura — Núcleo Básico.
- 7 fontes de planilhas → 813 descrições extraídas.
- Consolidação de duplicatas exatas → 683 descrições únicas.
- Recorte de avaliação → 354 descrições com referência não vazia.
- 332 códigos-alvo distintos.

### Fala

O conjunto foi formado a partir de três projetos públicos: uma UBS Porte I, uma creche pré-escola Tipo 1 e um CEU da Cultura. Sete fontes de planilhas produziram 813 descrições; a consolidação de duplicatas exatas, preservando proveniência, resultou em 683 descrições únicas. A avaliação publicada utiliza 354 entradas anotadas com ao menos um serviço aceitável, abrangendo 332 códigos-alvo distintos. Linhas fora do recorte, genéricas, administrativas, sem evidência suficiente ou sem item compatível não integram esse benchmark. Logo, seus resultados não medem rejeição correta em todas as entradas excluídas.

## Slide 28 — A referência é um conjunto de códigos aceitáveis

### Tela

- Sugestões automáticas → conferência do autor, engenheiro civil.
- Consulta ao grafo e aos documentos SINAPI.
- Uma descrição pode admitir vários caminhos e códigos compatíveis.
- Referência anotada ≠ catálogo de custos ≠ resposta do modelo avaliado.
- Sem segundo anotador independente documentado.

### Fala

Aqui, referência anotada significa o conjunto de respostas que usamos para conferir uma descrição, não o catálogo SINAPI inteiro. A anotação teve sugestões automáticas, mas os códigos aceitos foram conferidos por mim, engenheiro civil, consultando o grafo e os documentos SINAPI. Quando a descrição não permite distinguir alternativas tecnicamente compatíveis, a referência conserva mais de um caminho ou código. Não há segunda anotação independente documentada. Os modelos são avaliados contra esse conjunto; suas próprias respostas não se tornam automaticamente a verdade de avaliação.

## Slide 29 — O protocolo distingue k de K

### Tela

- 2 estratégias × 2 modelos × 3 limites de candidatos.
- GPT-5.4 nano · Gemini 3.1 Flash Lite.
- k = 5, 10 ou 15 candidatos; K = 3 saídas finais.
- Temperatura 0; saídas não resolvidas contam como erro final.
- Etapas anteriores à recuperação são reutilizadas entre valores de k.
- Mesmas entradas, universo e limite final; núcleo de instruções comum, com pós-controles diferentes.

### Fala

Comparamos as duas estratégias com GPT-5.4 nano e Gemini 3.1 Flash Lite, usando limites de cinco, dez e quinze candidatos. O k minúsculo limita a lista oferecida à decisão; o K maiúsculo limita a resposta final a três serviços. As chamadas usam temperatura zero, e o protocolo considera saídas finais vazias ou não resolvidas como erros de Hit@3. Solicitamos saídas estruturadas quando o modelo e o provedor oferecem suporte. No protocolo relatado, falhas de estrutura, respostas indisponíveis e rótulos inválidos são condições não resolvidas; isso não significa que todas as recepções executem os mesmos controles de validade. Antes da comparação, normalizamos rótulos textuais para maiúsculas, removemos diacríticos e reduzimos sequências de espaços a um; nos valores de atributos, também retiramos os espaços internos. Assim, os valores 100 MM e 100MM têm a mesma forma normalizada. Na proposta, as etapas anteriores à recuperação são executadas por modelo e descrição e reaproveitadas ao variar k. Os contadores de cada condição representam o caminho completo atribuído a ela, não autorização para somar repetidamente o trabalho compartilhado. Mesmas entradas e limite final não significam pós-controles idênticos: como vimos na tela 21, o híbrido também confere pertencimento à lista, deduplica códigos e recupera as descrições oficiais, enquanto a recepção da proposta limita a quantidade. Comparamos implementações completas.

## Slide 30 — Recuperar um alvo não é o mesmo que selecioná-lo

### Tela

- Candidate Recall@k: ao menos um código aceitável entre os candidatos.
- Hit@3: ao menos um código aceitável entre as até três saídas finais.
- Exemplo didático: referência {A}; candidatos {A, B, C}; saída {B}.
- No exemplo: recuperação acerta; vinculação final erra.
- Hit@3 não exige que todas as saídas sejam aceitáveis.

### Fala

As duas métricas observam momentos diferentes. Candidate Recall@k registra se a lista candidata contém pelo menos um alvo da referência; Hit@3 verifica essa presença na seleção final. No exemplo didático, a referência é A, a recuperação oferece A, B e C, mas o modelo devolve somente B: a recuperação teve sucesso e a vinculação final não. Se a resposta fosse A e B, Hit@3 contaria acerto, embora B não fosse aceitável. Nas etapas intermediárias, usamos métricas próprias dos conjuntos de rótulos ou atributos, que não devem ser confundidas com acerto final.

## Slide 31 — Como avaliamos os conjuntos de decisões

### Tela

- Precisão = acertos previstos / total previsto; revocação = acertos previstos / total esperado [Manning et al., 2008].
- F1 = 2 × precisão × revocação / (precisão + revocação) [Manning et al., 2008].
- Exemplo sintético: esperado {dimensão = 100 mm, material = PVC}; previsto {dimensão = 75 mm, material = PVC}.
- Um acerto, um par indevido, um par ausente: precisão = revocação = F1 = 50%.
- Na avaliação de atributos: calcular por descrição, depois tirar a média dos casos elegíveis.

### Fala

Precisão mede a fração aceitável do que foi previsto, enquanto revocação mede a fração recuperada do conjunto esperado [Manning et al., 2008]. F1 combina as duas pela média harmônica, que é duas vezes seu produto dividido por sua soma quando essa soma é positiva [Manning et al., 2008]. No avaliador de atributos, frações com denominador zero e F1 com soma zero recebem o valor zero. Neste exemplo sintético, material PVC coincide, mas dimensão 75 milímetros não coincide com dimensão 100 milímetros: temos um par correto, um falso positivo e um falso negativo. As duas frações e o F1 valem cinquenta por cento. Nos resultados de atributos, calculamos o F1 de cada descrição e depois a média entre os casos elegíveis; não somamos todos os pares do benchmark para produzir um único F1 micro.

## Slide 32 — Hit@3 maior nos seis pares observados

### Tela

- N = 354 descrições por condição · mesma escala de 0 a 100%.
- Proposta com grafo × comparador híbrido.
- Gemini · k = 15: 96,61% × 82,49%.
- 342 × 292 descrições com acerto · diferença de 14,12 pontos percentuais.
- Diferenças nos seis pares: 10,73 a 32,77 pontos percentuais.

### Fala

A proposta apresentou Hit@3 maior nos seis pares de modelo e limite de candidatos avaliados. Na condição Gemini com k igual a quinze, foram 342 descrições com acerto, contra 292 no comparador: 96,61% e 82,49%, uma diferença de 14,12 pontos percentuais. O maior Hit absoluto da proposta e o maior ganho comparativo não são a mesma condição: o maior ganho, 32,77 pontos, ocorre com Gemini e k igual a cinco. São comparações descritivas de implementações completas, não prova de superioridade universal ou do efeito isolado da ontologia.

## Slide 33 — Alvos disponíveis na lista candidata

### Tela

- Candidate Recall@k nos mesmos seis pares e 354 casos.
- Gemini · k = 15: 97,46% × 83,05%.
- Proposta: 345 descrições com alvo nos candidatos; 342 com acerto final.
- A ausência do alvo e a seleção final inadequada são falhas distintas.

### Fala

A tabela de recuperação pergunta se um código aceitável estava disponível antes da seleção final. Com Gemini e k igual a quinze, isso ocorreu em 345 descrições na proposta, ou 97,46%, contra 294, ou 83,05%, no comparador. O Hit final da proposta foi 96,61%, correspondente a 342 descrições. A diferença de três casos entre essas contagens ajuda a separar disponibilidade e escolha, mas não substitui examinar os registros de erro. A interpretação de recuperar como condição para selecionar pressupõe que a saída respeite a lista candidata; a fronteira de validação já apresentada continua válida.

## Slide 34 — Diagnóstico das decisões de roteamento

### Tela

- Gemini · k = 15 · n = 354.
- Classe SINAPI: F1 = 99,72%.
- Grupo funcional: Hit = 98,87%.
- Documentação: Hit = 97,74%.
- Componente: Hit = 98,31%.
- Métricas de etapas, não um funil cumulativo homogêneo.

### Fala

Na configuração destacada, a classe teve F1 de 99,72%; os Hits de grupo funcional, documentação e componente foram 98,87%, 97,74% e 98,31%. O F1 da classe avalia a lista produzida e não deve ser chamado de acerto da primeira opção prevista. O Hit das etapas de roteamento verifica se ao menos um rótulo compatível permaneceu na saída. Esses resultados não formam uma sequência de percentuais cumulativos: métricas e conjuntos de saída têm significados próprios. O diagnóstico localiza etapas a examinar, sem garantir que uma etapa correta preserve todas as combinações necessárias.

## Slide 35 — Atributos: medida e subconjuntos diferentes

### Tela

- F1 de atributos: 91,32% · n = 348.
- Referência com ao menos um atributo; média de F1 por descrição.
- Com componente top-1 correto: 93,22% · n = 325.
- Subconjunto condicional, não efeito causal demonstrado.

### Fala

O F1 de atributos é calculado por descrição e depois recebe média entre os casos elegíveis. Os 91,32% consideram 348 descrições com atributos na referência. Neste diagnóstico, top-1 designa a primeira opção de componente produzida, não a melhor alternativa escolhida depois de conhecer a resposta. Os 93,22% usam um subconjunto de 325 descrições que também satisfaz a condição de componente top-1 correto no avaliador. Não é o mesmo que selecionar qualquer Hit positivo entre todas as alternativas de componente. A diferença entre as médias descreve esses subconjuntos; não demonstra que corrigir componentes causaria exatamente esse aumento em qualquer entrada.

## Slide 36 — Mais chamadas e tokens no caminho completo

### Tela

- Comparador: uma chamada de LLM por descrição.
- Proposta: médias de 6,31 chamadas com GPT e 6,35 com Gemini.
- Tokens médios por descrição nas seis condições.
- Razão proposta/híbrido: 2,49× a 5,66×.
- Tokens não são preço nem latência.

### Fala

Token é uma unidade de texto processada pelo modelo e pode ser apenas parte de uma palavra (Google, Gemini API, s.d.). Nesta tabela, usamos os totais de tokens registrados nos metadados de uso das chamadas de LLM atribuídas ao caminho completo e calculamos a média por descrição. A proposta usa várias decisões de modelo antes da seleção final, enquanto o comparador usa uma chamada por descrição. As médias atribuídas ao caminho completo foram 6,31 chamadas com GPT e 6,35 com Gemini. As etapas comuns aos valores de k são atribuídas a cada caminho; somar essas condições como execuções físicas independentes mudaria a medida. Nas seis condições, as razões de tokens entre proposta e comparador variaram de 2,49 a 5,66. Para Gemini com quinze candidatos, a razão é 2,64, calculada dos totais não arredondados. A tabela mostra médias arredondadas, por isso não devemos reconstruir a razão dividindo apenas esses números abreviados. Esses indicadores não medem preço, tempo de resposta ou custo integral de implantação.

## Slide 37 — Menos saídas vazias não significa rejeição correta

### Tela

- Sem resposta final · k = 5 → 10 → 15.
- Proposta/GPT: 27 → 23 → 24; proposta/Gemini: 7 → 5 → 6.
- Híbrido/GPT: 53 → 40 → 40; híbrido/Gemini: 67 → 40 → 25.
- Valores centrais do híbrido: detalhe dos registros preservados.
- Todos os 354 casos têm referência não vazia.

### Fala

Os registros mostram menos descrições sem código final na proposta em todas as condições comparadas. O artigo explicita as três contagens da proposta e os extremos do comparador; os valores intermediários do comparador aqui mostrados vêm da conferência dos registros preservados. Isso detalha a mesma avaliação, não acrescenta uma amostra. Como todas as entradas deste benchmark têm referência não vazia, uma saída vazia não demonstra rejeição correta de um serviço incompatível. Tampouco a redução dessas saídas, sozinha, prova o motivo interno pelo qual o modelo decidiu responder.

## Slide 38 — O trace ajuda a localizar onde o alvo se perde

### Tela

- Rótulos escolhidos · atributos · candidatos · seleção.
- Procurar o primeiro descarte de todas as alternativas compatíveis.
- Erros: informação ausente, roteamento, componente, atributos, recuperação ou seleção.
- Diagnóstico das saídas, não acesso ao raciocínio interno do modelo.
- Círculos: alvos aceitáveis hipotéticos; cheio = mantido; contorno = ausente após recuperação e corte.

### Fala

O método preserva hipóteses intermediárias, atributos, candidatos e serviços selecionados. Podemos confrontar esse percurso com as alternativas da referência e procurar o primeiro estágio em que nenhuma opção compatível permanece. Neste diagrama conceitual, os círculos acompanham apenas alvos aceitáveis hipotéticos, não todos os serviços: cheios significam preservados, e contornos indicam ausência após recuperação e corte. Atributos divergentes podem mudar a pontuação e a ordenação, mas não são uma conjunção rígida que elimine diretamente os serviços; por isso, o destaque fica na lista após recuperação e corte. Ainda podem existir candidatos não aceitáveis nessa lista. Não atribuímos uma causa comprovada a um caso real. No diagnóstico publicado, aparecem informação insuficiente, atributos ausentes ou divergentes, confusões de documento ou componente e ambiguidades entre serviços próximos. O trace torna as saídas examináveis, mas não revela os internos do modelo nem garante que toda consulta expandida esteja preservada: o registro de consulta guardado por ramificação conserva apenas a última consulta expandida. Rastreabilidade é uma condição de inspeção, não prova automática de correção.

## Slide 39 — O que esta avaliação não demonstra

### Tela

- Duas classes de instalações e três projetos.
- Referência assistida, sem segunda anotação independente documentada.
- Descrições com referência não vazia; não mede rejeição fora do recorte.
- Dependência da representação, dos metadados e das saídas dos modelos.
- Comparação de sistemas completos, não ablação causal da ontologia.

### Fala

O alcance está limitado ao recorte representado e às descrições dos três projetos. A referência depende da conferência do autor e admite alternativas quando faltam distinções técnicas. Não avaliamos aqui um orçamento completo nem a rejeição correta de entradas incompatíveis com todo o catálogo. As duas abordagens dependem de informações do catálogo, e a proposta também depende das decisões que constroem e percorrem o grafo. Os resultados não isolam a ontologia de todos os demais componentes e não devem ser estendidos automaticamente a outras classes ou tipos de documento. No benchmark, as descrições de planilha frequentemente são curtas e reúnem termos relevantes em um item. Esse formato pode favorecer a busca híbrida quando o serviço correto compartilha termos explícitos com a entrada e se permite uma lista candidata maior; é uma possibilidade discutida, não um efeito causal isolado por esta comparação.

## Slide 40 — Próximas investigações

### Tela

- Ampliar classes SINAPI representadas.
- Aperfeiçoar normalização e mapeamentos.
- Avaliar descrições narrativas mais longas.
- Investigar pós-validação simbólica dos serviços selecionados.
- Propostas de continuidade, não capacidades já demonstradas.

### Fala

O artigo propõe ampliar o grafo, melhorar a normalização, avaliar documentos narrativos e investigar pós-validação simbólica. Documentos mais longos podem distribuir informação por várias frases ou seções; verificar uma vantagem nesse cenário ainda exige outro desenho de avaliação. A pós-validação também é uma agenda pertinente às fronteiras que mostramos, não um controle que vamos declarar retroativamente executado. Essas direções continuam propostas de pesquisa.

## Slide 41 — Representação explícita, uso operacional, evidência

### Tela

- Descrição de projeto → serviços de referência.
- Representação: documentos, componentes, características e serviços conectados.
- Método: opções do grafo + interpretação + consulta + seleção.
- Evidência: Hit@3 maior nos seis pares; mais tokens no caminho destacado.
- Obrigado. Perguntas?

### Fala

Voltando à pergunta inicial, a proposta apresentou Hit@3 maior que o comparador nos seis pares avaliados, com maior uso de chamadas e tokens. A contribuição reúne uma representação técnica do catálogo, um modo de utilizá-la durante a interpretação e a recuperação, e evidência comparativa com diagnósticos examináveis. O resultado é vinculação de descrições a serviços no recorte avaliado, não geração de um orçamento completo nem garantia irrestrita de compatibilidade. Obrigado.

## Slide 42 — Referências: domínio e vinculação

### Tela

- TRIBUNAL DE CONTAS DA UNIÃO. [Orientações para elaboração de planilhas orçamentárias de obras públicas](https://portal.tcu.gov.br/publicacoes-institucionais/cartilha-manual-ou-tutorial/orientacoes-para-elaboracao-de-planilhas-orcamentarias-de-obras-publicas). Brasília: TCU, 2014.
- IBGE. [Sistema nacional de pesquisa de custos e índices da construção civil: métodos de cálculo](https://biblioteca.ibge.gov.br/visualizacao/livros/liv99992.pdf). Rio de Janeiro: IBGE, 2017. Relatórios metodológicos, v. 43. ISBN 978-85-240-4408-3.
- CAIXA ECONÔMICA FEDERAL. [SINAPI: caderno técnico de composições — instalações prediais de esgoto: tubos e conexões](https://www.caixa.gov.br/sinapi). Última atualização: ago. 2023; aferição: ago. 2022. Versão documental preservada localmente.
- SEVGILI, Özge; SHELMANOV, Artem; ARKHIPOV, Mikhail; PANCHENKO, Alexander; BIEMANN, Chris. Neural Entity Linking: A Survey of Models Based on Deep Learning. Semantic Web, v. 13, n. 3, p. 527–570, 2022. [DOI: 10.3233/SW-222986](https://doi.org/10.3233/SW-222986). Conteúdo consultado: [arXiv:2006.00575v4](https://arxiv.org/abs/2006.00575v4), 7 abr. 2022.
- MANNING, Christopher D.; RAGHAVAN, Prabhakar; SCHÜTZE, Hinrich. [Introduction to Information Retrieval](https://nlp.stanford.edu/IR-book/). Cambridge University Press, 2008. Edição HTML dos autores; seções [Dot products](https://nlp.stanford.edu/IR-book/html/htmledition/dot-products-1.html) e [Evaluation of unranked retrieval sets](https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-of-unranked-retrieval-sets-1.html).

### Fala

Estas são as fontes de contexto, do catálogo SINAPI, de vinculação de entidades e das medidas de avaliação usadas na apresentação. A entrada de Sevgili distingue a publicação da versão do manuscrito efetivamente consultada; a entrada da CAIXA identifica a atualização do caderno, sem confundi-la com a data de aferição.

## Slide 43 — Referências: trabalhos relacionados

### Tela

- GATTO, Chiara; MIRARCHI, Claudio; PAVAN, Alberto. Towards Automation in Cost Estimation: LLM-based Methodology for Classifying and Extracting Cost Data from Tender Documents. European Conference on Computing in Construction, 2025. [DOI: 10.35490/EC3.2025.370](https://doi.org/10.35490/EC3.2025.370).
- SOUSA, Luís Jacques de; MARTINS, João Poças; SANHUDO, Luís; SILVA, João Miguel. Portuguese Construction Dataset for AI: BOQ Text Extraction and Synthetic Data Augmentation Using LLMs. European Conference on Computing in Construction, 2025. [DOI: 10.35490/EC3.2025.454](https://doi.org/10.35490/EC3.2025.454).
- BOSCARIOL, Marta; MESCHINI, Silvia; TAGLIABUE, Lavinia Chiara. A Methodological Approach to Asset Information Management via Knowledge Graphs and Large Language Models. European Conference on Computing in Construction, 2024. [DOI: 10.35490/EC3.2024.286](https://doi.org/10.35490/EC3.2024.286).
- IRANMANESH, Sima; SAADANY, Hadeel; VAKAJ, Edlira. LLM-assisted Graph-RAG Information Extraction from IFC Data. European Conference on Computing in Construction, 2025. [DOI: 10.35490/EC3.2025.366](https://doi.org/10.35490/EC3.2025.366).

### Fala

Aqui estão os quatro trabalhos relacionados efetivamente usados. A consulta de cada obra tem o alcance registrado na bibliografia de apoio; apresentar a referência completa não significa que tenhamos consultado integralmente todas as suas versões.

## Slide 44 — Referências: representação

### Tela

- HERMAN, Ivan. [Tutorial on Semantic Web Technologies](https://www.w3.org/2005/Talks/1214-Trento-IH/Overview.pdf). W3C, Trento, 14 dez. 2005. Página 49 do PDF: distinção TBox/ABox.
- W3C. [RDF 1.1 Concepts and Abstract Syntax](https://www.w3.org/TR/2014/REC-rdf11-concepts-20140225/). Editores: Richard Cyganiak, David Wood e Markus Lanthaler. W3C Recommendation, 25 fev. 2014.
- SUÁREZ-FIGUEROA, Mari Carmen; GÓMEZ-PÉREZ, Asunción; FERNÁNDEZ-LÓPEZ, Mariano. The NeOn Methodology framework: A scenario-based methodology for ontology development. Applied Ontology, v. 10, n. 2, 2015. [DOI: 10.3233/AO-150145](https://doi.org/10.3233/AO-150145).

### Fala

Aqui estão as referências da representação: a distinção entre terminologia e instâncias, o modelo RDF e a metodologia NeOn. A extensão do conteúdo consultado permanece indicada na bibliografia de apoio.

## Slide 45 — Referências: recuperação e código

### Tela

- ZHANG, Yanzhao; LI, Mingxin; LONG, Dingkun; ZHANG, Xin; LIN, Huan; YANG, Baosong; XIE, Pengjun; YANG, An; LIU, Dayiheng; LIN, Junyang; HUANG, Fei; ZHOU, Jingren. Qwen3 Embedding: Advancing Text Embedding and Reranking Through Foundation Models. [arXiv:2506.05176v1](https://arxiv.org/abs/2506.05176v1), 2025. Versão v1 consultada; o registro informa versão posterior.
- QDRANT. [fastembed/sparse/bm25.py](https://github.com/qdrant/fastembed/blob/v0.8.0/fastembed/sparse/bm25.py). FastEmbed, tag v0.8.0, 2026; release de 23 mar. 2026. Código-fonte versionado; não é prova do ambiente histórico completo.
- CORMACK, Gordon V.; CLARKE, Charles L. A.; BÜTTCHER, Stefan. Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods. SIGIR, 2009, p. 758–759. [DOI: 10.1145/1571941.1572114](https://doi.org/10.1145/1571941.1572114).
- RAMOS, Renato; FILETO, Renato; CALVETTI, Diego. [Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items](../../../artefatos-artigo/template-latex/sbc-template.tex). Artigo apresentado no ENIAC; fonte autoral local preservada.
- AUTORES DO ESTUDO. Implementação da vinculação guiada pelo grafo, comparador híbrido e avaliador. Código-fonte autoral preservado no projeto; arquivos consultados identificados por hashes no inventário. [Repositório declarado no artigo](https://github.com/rrdls/sinapi-kg-entity-linking).
- GOOGLE. [Understand and count tokens](https://ai.google.dev/gemini-api/docs/tokens). Gemini API — Google AI for Developers, s.d. Acesso em: 18 out. 2026. Fonte conceitual; não comprova o tokenizador histórico do experimento.

### Fala

Estas são as referências de recuperação, das dependências técnicas e dos materiais autorais do estudo. As versões de Qwen e FastEmbed identificam o material consultado; não substituem o registro do ambiente histórico dos experimentos. O artigo e a implementação são materiais próprios, separados do crédito aos conceitos e às dependências de terceiros.
