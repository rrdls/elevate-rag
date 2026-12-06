# Roteiro mestre — ENIAC em HTML

Rascunho em revisão. Versão ampliada, sem limite de duração nesta rodada. As citações servem ao estudo e à atribuição; não precisam ser pronunciadas. A numeração será sincronizada com o conteúdo renderizado.

## Slide 01 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

### Tela

- Renato Ramos · Renato Fileto — Universidade Federal de Santa Catarina
- Diego Calvetti — Pontificia Universidad Católica de Chile
- ENIAC 2026 · Encontro Nacional de Inteligência Artificial e Computacional.
- BRACIS 2026 · marca do evento fornecida pelo autor.

### Fala

Olá, sou Renato Ramos. Vou apresentar nosso trabalho sobre a associação de descrições de projetos a serviços de referência da construção, combinando modelos de linguagem e um grafo de conhecimento. Usarei LLM como abreviação de modelo de linguagem de grande porte. Renato Fileto e Diego Calvetti são coautores deste trabalho.

## Slide 02 — Renato Ramos

### Tela

- Mestrando no PPGCC/UFSC
- Bolsista FAPESC
- LinkedIn: [linkedin.com/in/rrdls](https://www.linkedin.com/in/rrdls/).

### Fala

Sou mestrando no PPGCC da UFSC e bolsista da FAPESC. Antes de entrar no método, vou situar a tarefa no domínio da construção.

## Slide 03 — Do projeto ao orçamento

### Tela

- Projeto → serviços e quantidades → custos de referência → planilha orçamentária [TCU, 2014].
- Nosso recorte: descrição → serviço de referência.
- Não calculamos o orçamento completo.
- SINAPI — Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017].

### Fala

O orçamento de uma obra envolve identificar os serviços previstos, medir suas quantidades e avaliar seus custos unitários [TCU, 2014]. A planilha reúne descrições, unidades, quantidades e valores dos itens [TCU, 2014]. Usamos o SINAPI, Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Nosso trabalho se concentra em uma ligação dentro desse processo: associar uma descrição ao serviço correspondente no catálogo de referência. Não estimamos quantidades nem geramos o orçamento completo.

## Slide 04 — O alvo é um serviço, não apenas um material

### Tela

- SINAPI: Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017].
- Tubo PVC para esgoto · dimensão nominal de 100 mm.
- Serviço de referência: fornecimento e instalação do tubo [CAIXA, 2023].

### Fala

O SINAPI é o Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Vamos acompanhar um tubo PVC para esgoto, de dimensão nominal de 100 milímetros. No exemplo, a composição 89714 é o registro do serviço de fornecimento e instalação do tubo em uma condição específica [CAIXA, 2023]. Portanto, nosso alvo não é o material isolado. O desenho destaca o tubo; os demais elementos de uma instalação são contexto, não insumos que estamos atribuindo a essa composição.

## Slide 05 — O mesmo tubo, condições diferentes

### Tela

- Ramal: trecho horizontal dos pontos de coleta · 89714 [CAIXA, 2023].
- Prumada: encaminhamento vertical · 89800 [CAIXA, 2023].
- Subcoletor aéreo: recebe o esgoto dos tubos de queda antes da tubulação enterrada · 89848 [CAIXA, 2023].
- Neste exemplo, mantemos PVC série normal e DN 100 mm; a posição não foi especificada.

### Fala

No caderno de esgoto, os ramais recebem horizontalmente os efluentes dos pontos de coleta; as prumadas são encaminhamentos verticais; e os subcoletores aéreos conduzem o esgoto dos tubos de queda até as tubulações enterradas [CAIXA, 2023]. Mantendo PVC série normal e dimensão nominal de 100 milímetros, essas condições distinguem os serviços 89714, 89800 e 89848 [CAIXA, 2023]. A descrição do nosso exemplo não resolve a posição de instalação. Portanto, não vamos inventar essa informação para forçar um único código.

## Slide 06 — Da descrição ao catálogo SINAPI

### Tela

- Vinculação de entidades (Entity Linking): descrição → serviço do catálogo [Sevgili et al., 2022].
- Torneira cromada de mesa para lavatório.
- Grande modelo de linguagem (LLM)
- Interpreta a descrição entre opções.
- Grafo de conhecimento
- Oferece opções e recupera serviços.
- opções do grafo
- escolhas para consultar
- Acionamento não informado.
- Serviços e atributos: [CAIXA, 2026].
- Interpretar o texto não comprova compatibilidade técnica.
- O acionamento omitido continua indefinido.

### Fala

Vincular entidades é associar uma expressão textual a uma entidade de uma base de referência [Sevgili et al., 2022]. Aqui, ligamos a descrição a serviços SINAPI. Um grande modelo de linguagem, ou LLM, interpreta o texto, mas essa interpretação não comprova a compatibilidade técnica com o catálogo. Neste método, fornecemos ao LLM opções do grafo; suas escolhas orientam as consultas que recuperam candidatos. A torneira ilustra acabamento, instalação e tipo já informados, enquanto o acionamento continua ausente [CAIXA, 2026]. O grafo oferece alternativas, mas não revela esse acionamento omitido nem garante uma seleção correta. Essa distinção motiva a pergunta da próxima tela.

## Slide 07 — Pergunta e contribuições

### Tela

- em que medida um método em etapas, combinando modelos de linguagem e um grafo de conhecimento, melhora a vinculação de descrições de serviços a itens SINAPI, em comparação com recuperação híbrida seguida de desambiguação por modelo de linguagem?
- Representação: grafo SINAPI.
- Método: interpretação em etapas e recuperação no grafo.
- Evidência: comparação e diagnóstico de erros.

### Fala

Nossa pergunta compara duas estratégias completas para a mesma tarefa: decisões intermediárias guiadas pelo grafo ou recuperação textual híbrida, ambas seguidas de desambiguação pelo modelo. A contribuição tem três partes: construir a representação SINAPI, utilizá-la operacionalmente na vinculação e avaliar o resultado junto com os pontos de perda das alternativas aceitáveis. A comparação não foi desenhada para isolar o efeito causal da ontologia sozinha. Antes de explicar nossa solução, situaremos duas linhas de trabalhos: textos de custos e uso de grafos com modelos de linguagem.

## Slide 08 — Trabalhos com textos de custos

### Tela

- Descrições de custos → classificação em taxonomia e extração de informações [Gatto et al., 2025].
- Itens de contratação em português → classificação multirrótulo e ampliação sintética do treinamento [Sousa et al., 2025].
- Nosso alvo: descrição → códigos de serviços SINAPI.

### Fala

Gatto e colaboradores tratam classificação de descrições de custos em uma taxonomia de três níveis e extração de informações para uma base de dados [Gatto et al., 2025]. Sousa e colaboradores apresentam tarefas de contratos públicos portugueses rotuladas para classificação multirrótulo, com ampliação do treinamento por dados sintéticos [Sousa et al., 2025]. No nosso método, categorias são decisões intermediárias; o destino pretendido é o serviço codificado. Essa comparação situa tarefas e saídas, sem declarar que todo trabalho anterior se limita a classificar. Passamos agora da análise de textos de custos ao uso de grafos e modelos de linguagem.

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

Nossa representação distingue tipos de entidade e propriedades. Partimos do serviço, à esquerda: ele se liga ao componente original, ao caderno técnico e ao valor de um atributo. Na parte superior, o componente original se liga à família normalizada, que reúne alternativas usadas nas consultas. Caderno é a unidade de documentação técnica; família é o agrupamento de componentes do nosso grafo. A lista abaixo inclui também classe SINAPI e grupo funcional, usados para organizar o roteamento, mas omitidos desta projeção. Classe SINAPI, como INHI ou INEL, é uma categoria do catálogo; não é sinônimo de tipo ontológico, como Serviço ou Componente. TBox designa a terminologia, e ABox, as asserções sobre instâncias [Herman, 2005]. A próxima tela preenche este esquema com um serviço concreto. Não alegamos que um raciocinador demonstre toda compatibilidade técnica: usaremos escolhas e consultas sobre relações registradas.

## Slide 12 — Um serviço concreto no grafo

### Tela

- Serviço 89714 → COMPONENTE → tubo instalado em ramal.
- Serviço 89714 → pertenceAoCaderno → caderno de esgoto.
- Serviço 89714 → DIMENSAO_NOMINAL → recurso 100 MM.
- Componente original → normalizadoComo → família TUBO.
- RDF: sujeito · predicado · objeto [W3C, 2014].

### Fala

RDF representa relações por triplas de sujeito, predicado e objeto [W3C, 2014]. Neste subgrafo, o serviço 89714 é um recurso ligado ao caderno, ao componente original e ao recurso que representa a dimensão nominal. Seu código textual é um literal identificador, não uma segunda entidade de serviço. O componente original se liga à família TUBO; selecionar essa família permitirá recuperar os originais sem declará-los iguais. Vimos um serviço já representado; agora usamos a torneira para acompanhar a construção a partir do documento.

## Slide 13 — Ler o caminho ativo na documentação

### Tela

- Composição 100854 · Louças e metais · página 176 [CAIXA, 2026].
- Árvore adaptada do caderno; ramificações selecionadas [CAIXA, 2026]. Ilustração gerada por IA, sem escala.
- Caminho documental: TORNEIRA → LAVATÓRIO → CROMADA → MESA → SENSOR DE PRESENÇA [CAIXA, 2026].
- Aqui: ler o caderno para construir o grafo. Depois: interpretar a descrição para consultá-lo.

### Fala

Retomamos a torneira para mostrar a origem documental do grafo. Na composição 100854, o caminho destacado percorre torneira, lavatório, cromada, mesa e sensor de presença [CAIXA, 2026]. As ramificações esmaecidas mostram alternativas selecionadas da árvore; a figura à direita identifica o objeto correspondente, sem repetir o caminho em outro bloco [CAIXA, 2026]. Nesta etapa, o extrator lê o caderno para construir a representação. Mais adiante, o método interpreta uma descrição de entrada para consultar esse grafo: são operações distintas. A instrução de ler o caminho ativo não garante extração correta de toda imagem.

## Slide 14 — Do caminho extraído às entidades e relações

### Tela

- Imagem → caminho com rótulos e classes semânticas.
- Prefixos comuns → árvore estruturada.
- Página e texto → código, descrição e origem.
- Curadoria e mapeamentos → componentes, atributos e famílias.
- RDF materializado; proveniência preservada quando disponível.

### Fala

Vamos acompanhar as cinco etapas da construção, da imagem ao RDF. O extrator pede rótulos e papéis semânticos para os níveis do caminho. Caminhos com prefixos textuais comuns são reunidos; o texto da página é usado para associar código e descrição à folha correspondente. Configurações e mapeamentos do projeto organizam grupos funcionais, aplicam ajustes de classificação declarados e relacionam componentes originais a famílias normalizadas antes da materialização RDF. A proveniência permite localizar a origem, mas não comprova fidelidade documental ou curadoria integral. A referência a NeOn situa o reúso de recursos não ontológicos na construção de ontologias [Suárez-Figueroa et al., 2015]; não significa adoção integral dessa metodologia. A seguir, veremos uma correspondência concreta entre caminho e relações.

## Slide 15 — Do caminho da torneira às triplas

### Tela

- Caminho documental → papéis semânticos → relações do serviço.
- Torneira → lavatório → cromada → mesa → sensor de presença [CAIXA, 2026].
- Serviço 100854 → COMPONENTE → recurso TORNEIRA.
- Serviço 100854 → ACIONAMENTO → recurso SENSOR DE PRESENÇA.
- Código associado à composição; não inferido apenas do acionamento.
- Correspondência didática com o grafo do estudo, não nova execução do extrator.

### Fala

À esquerda está o caminho documental da torneira com sensor [CAIXA, 2026]. À direita estão duas relações armazenadas no grafo do estudo. O serviço 100854 aponta para o recurso TORNEIRA pela propriedade COMPONENTE e para o recurso SENSOR DE PRESENÇA pela propriedade ACIONAMENTO. O mesmo serviço também registra acabamento, instalação e tipo. O código vem da associação à composição na página, não é inferido apenas do acionamento. Esta ponte é didática e não representa uma nova execução do extrator. Depois de entender a transformação, podemos dimensionar o recorte construído.

## Slide 16 — O recorte do grafo avaliado

### Tela

- Instalações hidrossanitárias e elétricas.
- 3.174 serviços · 35 unidades de documentação.
- 307 grupos normalizados de componentes.
- 133 tipos de atributos · 1.227 valores.
- Contagens do recorte publicado, não de todo o SINAPI.

### Fala

O recorte do estudo cobre instalações hidrossanitárias e elétricas, incluindo água fria, esgoto, eletrificação e iluminação externa. A representação avaliada reúne 3.174 serviços, 35 unidades de documentação, 307 grupos normalizados, 133 tipos de atributos e 1.227 valores. Esses números descrevem o universo representado no artigo; não são contagens de todo o catálogo SINAPI nem de qualquer versão posterior do grafo. Com essa base definida, podemos acompanhar como uma descrição é processada.

## Slide 17 — Do grafo à vinculação: o fluxo completo

### Tela

- Construção do grafo
- Documentação SINAPI
- Extração e integração
- Grafo SINAPI · GraphDB
- Vinculação de serviços
- Descrição
- Classe SINAPI
- Grupo funcional
- Caderno técnico
- Componente
- Atributos
- Recuperar candidatos
- Selecionar serviços
- Serviços SINAPI
- Opções e contexto do grafo
- LLM: interpretação e seleção.
- Grafo: expansão e recuperação.
- Redesenho da visão geral do artigo ENIAC · detalhes e limites nas próximas telas.

### Fala

Esta visão geral reúne as duas camadas do método: a documentação é transformada no grafo e, depois, o grafo participa da vinculação das descrições. Na linha inferior, o modelo interpreta a descrição em decisões sobre classe, grupo funcional, caderno, componente e atributos; as linhas tracejadas mostram as opções e o contexto fornecidos pelo grafo. A recuperação expande famílias para componentes originais e reúne, ordena e limita os candidatos; a desambiguação pede ao modelo que selecione serviços dessa lista. As setas contínuas indicam a sequência, não uma garantia de acerto: os próximos slides detalham as ramificações, a pontuação e a diferença entre instruir o modelo e verificar sua saída.

## Slide 18 — Da linha da planilha à descrição de entrada

### Tela

- Colunas descritivas disponíveis → uma entrada textual.
- Exemplo: PVC ACESSÓRIOS · PVC ESGOTO · TUBO PVC PONTA-BOLSA C/ VIROLA · 100 MM · 4".
- Quantidade, unidade e origem são preservadas como metadados; não são evidência de vinculação neste protocolo.

### Fala

Cada instância corresponde a uma linha de uma lista de projeto. Concatenamos as colunas descritivas disponíveis para formar a entrada; quantidade, unidade e origem permanecem como metadados de proveniência. Neste registro, a coluna Descrição contém o tubo com ponta e bolsa, e a coluna Item contém a dimensão. A disposição mostrada acompanha esses campos; não estamos impondo que toda planilha use a mesma ordem de colunas. A dimensão escrita no texto é uma característica do objeto e não deve ser confundida com a quantidade de serviço registrada em outra coluna.

## Slide 19 — O grafo oferece opções em cada decisão

### Tela

- Descrição + opções do grafo → escolha pelo modelo.
- Classe → grupos funcionais → unidades de documentação.
- Exemplo: INHI → contexto de esgoto → caderno de tubos e conexões.
- Roteamento preserva alternativas; escolhas anteriores condicionam as seguintes.

### Fala

O modelo recebe a descrição e opções recuperadas do grafo para cada decisão. Primeiro decide sobre as classes, depois sobre os grupos funcionais e os cadernos compatíveis com o caminho considerado. No exemplo, seguimos por instalações hidrossanitárias, contexto de esgoto e o caderno de tubos e conexões. O artigo descreve a seleção de classe como uma decisão de rótulo único. A implementação inspecionada admite múltiplas classes conhecidas, sem corte para a primeira; sua inspeção não certifica a configuração histórica da avaliação. Para grupos funcionais, cadernos e famílias de componentes, o artigo relata até três opções. Uma escolha inicial inadequada pode retirar o caminho necessário antes da recuperação.

## Slide 20 — Uma família preserva componentes originais distintos

### Tela

- Família normalizada TUBO.
- Originais: instalado em ramal · em prumada · em subcoletor aéreo.
- Seleção da família → navegação inversa de normalizadoComo → originais.
- Cada par caderno/família define uma ramificação de processamento.

### Fala

O modelo seleciona uma família de componentes no contexto dos cadernos escolhidos. A família TUBO reúne originais que preservam diferenças como ramal, prumada e subcoletor aéreo. Na consulta, percorremos a relação normalizadoComo no sentido inverso para recuperar esses originais. Assim, não exigimos decidir antecipadamente uma posição ausente da descrição. Quando restam vários pares de caderno e família, cada ramificação recebe seu próprio contexto de atributos e recuperação.

## Slide 21 — Da torneira aos quatro atributos

### Tela

- Entrada didática
- Torneira cromada de mesa para lavatório, com sensor de presença.
- Ramo do grafo: INHI · Louças e metais · TORNEIRA.
- “cromada” → ACABAMENTO = CROMADA.
- “de mesa” → INSTALACAO = MESA; opções ilustradas: MESA / PAREDE.
- “lavatório” → TIPO = LAVATORIO; opções ilustradas: LAVATORIO / TANQUE.
- “sensor de presença” → ACIONAMENTO = SENSOR DE PRESENÇA; alternativa ilustrada: COM ALAVANCA.
- As combinações vêm dos serviços do ramo, não do produto livre das opções.
- Aplicação não informada: não preencher.
- Dados do grafo derivados de [CAIXA, 2026]; ilustração didática gerada por IA, não saída observada do modelo de vinculação.

### Fala

Retomamos a torneira vista na construção do grafo, agora como entrada didática da vinculação: “Torneira cromada de mesa para lavatório, com sensor de presença”. O ramo INHI, Louças e metais, TORNEIRA contém essas características nos serviços cadastrados [CAIXA, 2026]. O quadro liga os quatro trechos aos pares ACABAMENTO = CROMADA, INSTALACAO = MESA, TIPO = LAVATORIO e ACIONAMENTO = SENSOR DE PRESENÇA. Aqui, interpretamos a descrição para consultar o grafo; não estamos extraindo novamente o caderno. As opções mostradas são uma amostra e suas combinações vêm dos serviços, não de combinar livremente as colunas. Não preenchemos uma aplicação PCD ausente da entrada, embora ela exista em outro registro do ramo. O prompt solicita suporte na descrição e valores das opções, mas a limpeza consultada remove nulos, vazios e n/a sem validar integralmente o vocabulário. Esta é uma ilustração com dados do grafo, não uma resposta observada do modelo; a seguir, usamos os quatro pares para explicar a pontuação.

## Slide 22 — Filtrar o ramo; pontuar coincidências

### Tela

- Mesmo ramo: Louças e metais · componente original TORNEIRA · grupo funcional informado.
- Pedido ilustrativo: CROMADA · MESA · LAVATORIO · SENSOR DE PRESENÇA.
- 100854: CROMADA · MESA · LAVATORIO · SENSOR DE PRESENÇA → 4 pontos.
- 106779: CROMADA · MESA · LAVATORIO · FECHAMENTO AUTOMÁTICO → 3 pontos.
- 106778: CROMADA · MESA · LAVATORIO · COM ALAVANCA → 3 pontos.
- Um predicado com valor coincidente soma um ponto; zero também é permitido.
- Pontuar não é exigir todos os pares nem certificar compatibilidade técnica.
- Unir ramos → deduplicar códigos → ordenar → até k candidatos.
- 106778: PCD (pessoa com deficiência) [CAIXA, 2026]. Cálculo didático, não ranking integral.

### Fala

A consulta ao grafo delimita os serviços pelo caderno, pelos componentes originais e pelo grupo funcional quando informado. Dentro desse ramo, cada predicado com valor coincidente soma um ponto; pontuação zero também é permitida. O serviço 100854 coincide nos quatro pares; 106779 e 106778 diferem no acionamento [CAIXA, 2026]. O cálculo didático resulta em quatro, três e três pontos. O registro 106778 também possui APLICACAO = PCD; não atribuímos esse par à entrada nem o usamos como um quinto acerto. A tabela não é o ranking integral de uma consulta nem uma nova execução do modelo. Os serviços com divergências continuam candidatos pontuados, pois a regra não exige coincidência de todos os pares. A consulta local ordena por pontuação decrescente, código e descrição. Agora falta reunir as listas das ramificações.

## Slide 23 — Das ramificações à lista candidata

### Tela

- Exemplo sintético de consolidação; A, B e C são identificadores didáticos.
- Ramo 1: A = 4 pontos; B = 3 pontos.
- Ramo 2: A = 2 pontos; C = 3 pontos.
- Deduplicar A: conservar a ocorrência com 4 pontos.
- Ordenar: A → B → C; corte ilustrativo k = 2 → A e B.
- No empate B/C, estipulamos igual quantidade de pares coincidentes; prevalece a primeira ramificação associada ao código.
- Ordem global: pontuação ↓ · pares coincidentes ↓ · ordem do ramo · código · descrição.
- k limita candidatos; a seleção final usa outro limite, K = 3.

### Fala

Cada ramificação pode produzir candidatos. Neste exemplo sintético, o ramo um oferece A com quatro pontos e B com três; o ramo dois oferece novamente A, agora com dois pontos, e C com três. Ao unir as listas, conservamos por código uma ocorrência de maior pontuação: A fica com quatro. A ordenação global considera pontuação decrescente, quantidade decrescente de pares coincidentes, ordem da primeira ramificação associada ao código e, depois, código e descrição. Para ilustrar o empate entre B e C, estipulamos a mesma quantidade de pares coincidentes; B vem primeiro pela ordem do ramo. Com o corte didático k igual a dois, A e B seguem para a seleção. As letras e o limite dois explicam a operação; não são códigos SINAPI nem uma condição experimental publicada. Depois desta ilustração, retomamos a torneira para explicar a seleção final.

## Slide 24 — Selecionar da lista: instrução e verificação

### Tela

- Até k candidatos + descrição + metadados → modelo.
- Pedido: copiar até K = 3 serviços da lista, ou devolver vazio.
- Estrutura válida não garante código pertencente à lista.
- A proposta instrui cópia; o baseline também filtra os códigos recebidos.
- Retomando a torneira: candidatos 100854, 106779 e 106778; metadados dos serviços [CAIXA, 2026].

### Fala

Retomamos os candidatos da torneira. Na desambiguação, o modelo recebe a descrição e a lista de candidatos com os metadados dos serviços, como componente, atributos e documentação; não são apenas os campos de origem da planilha. A instrução pede copiar até três códigos e descrições dessa lista, ou retornar vazio. Na implementação da proposta, a recepção limita a quantidade, mas não confere explicitamente se todo código devolvido pertence aos candidatos. O baseline possui essa conferência de pertencimento e reconstrói as descrições a partir dos candidatos. Essa fronteira precisa ficar clara: formato estruturado e pedido de cópia não demonstram validade técnica nem impossibilidade de um código indevido.

## Slide 25 — O percurso completo do exemplo

### Tela

- PVC para esgoto · 100 mm.
- INHI → contexto de esgoto → caderno → família TUBO.
- Dimensão nominal → expansão aos originais → candidatos.
- Alternativas ilustradas: 89714 · 89800 · 89848 [CAIXA, 2023].
- Exemplo didático do mecanismo; não uma nova execução experimental.

### Fala

Para resumir o fluxo, voltamos explicitamente ao exemplo do tubo. A descrição orienta escolhas em opções do grafo; o par caderno e família define o contexto dos atributos; a família é expandida; e a consulta produz candidatos ordenados. A ausência da posição de instalação explica por que ilustramos alternativas de ramal, prumada e subcoletor aéreo, associadas aos códigos 89714, 89800 e 89848 [CAIXA, 2023]. O modelo ainda precisa selecionar entre os candidatos recebidos. Esse percurso é uma explicação didática do mecanismo, não um trace novo ou uma promessa de que toda execução devolva essas três alternativas. A seguir, veremos a outra estratégia: recuperar candidatos por busca textual híbrida antes da seleção.

## Slide 26 — Baseline: da busca híbrida à seleção

### Tela

- Indexação offline
- Serviços do grafo
- Descrição e metadados
- Representações
- Densa + esparsa
- Índice Qdrant
- Vetores e metadados
- Consulta da descrição
- Descrição
- Busca densa
- Vetores do texto
- Busca lexical
- Termos e pesos
- Fusão RRF
- Posições nas listas
- Candidatos
- Deduplicar · até k
- Seleção LLM
- Até K = 3
- Conferir códigos
- Serviços SINAPI
- Dados do índice
- Pertencimento à lista não certifica compatibilidade técnica.
- Esquema da implementação do comparador · RRF: [Cormack et al., 2009].

### Fala

O baseline usa os serviços do mesmo recorte, mas produz os candidatos por busca textual. Na preparação offline, as descrições dos serviços recebem representações densa e esparsa, e o índice conserva também os metadados para a seleção. Na consulta, a descrição percorre duas buscas em paralelo: uma usa os vetores do texto e a outra usa termos e pesos. A fusão por posições recíprocas, ou RRF, combina as posições dos itens nas listas [Cormack et al., 2009]. A implementação deduplica por código e limita os candidatos a k; o modelo recebe a descrição, os candidatos e seus metadados, com pedido de até K igual a três serviços. Depois da resposta, o baseline elimina códigos ausentes da lista e duplicados, preservando as descrições dos candidatos. Essa conferência verifica pertencimento à lista, não demonstra que a seleção é tecnicamente adequada. A seguir, detalhamos a indexação, as duas representações e a fusão.

A representação densa usa qwen3-embedding:0.6b [Qwen3-Embedding]. A representação lexical usa Qdrant/bm25 por meio do FastEmbed [FastEmbed 0.8.0].

## Slide 27 — O comparador indexa descrições e metadados

### Tela

- Um serviço SINAPI → um documento indexado.
- Descrição oficial → representação textual para busca.
- Classe, grupo, caderno, componente, atributos e composição → metadados para a seleção.
- O grafo é origem dos registros offline; não há o mesmo roteamento simbólico antes da busca.

### Fala

O comparador não é uma busca sem informação técnica. Na indexação offline, cada serviço vira um documento: sua descrição oficial é o texto de busca, e os campos do catálogo ficam como metadados para o modelo na seleção final. A entrada é enviada diretamente à recuperação híbrida, sem reproduzir as escolhas intermediárias da proposta. Assim, comparamos formas diferentes de produzir a lista candidata, usando o mesmo universo de serviços e o mesmo limite final.

## Slide 28 — Do texto ao embedding

### Tela

- Embedding: representação numérica do texto produzida pelo codificador [Qwen3-Embedding].
- Entrada textual ou descrição oficial do serviço → qwen3-embedding:0.6b → vetor.
- Na família Qwen3 Embedding: texto + marcador EOS → última camada → vetor do marcador EOS [Qwen3-Embedding].
- EOS: marcador de fim acrescentado à sequência [Qwen3-Embedding].
- Esquema da representação; nenhum vetor observado do benchmark é mostrado.

### Fala

Um embedding é uma representação numérica produzida pelo codificador a partir do texto [Qwen3-Embedding]. No comparador, usamos qwen3-embedding:0.6b para representar tanto a entrada quanto as descrições dos serviços. Vamos acompanhar o esquema: na arquitetura publicada da família Qwen3 Embedding, acrescenta-se ao texto um marcador de fim, chamado EOS, e lê-se seu vetor interno na última camada [Qwen3-Embedding]. Essa representação é calculada no contexto do texto precedente [Qwen3-Embedding]. Estamos explicando de onde vem a saída do codificador, sem mostrar um vetor observado deste benchmark. A próxima tela explica como comparar dois vetores.

## Slide 29 — Comparar vetores pela similaridade

### Tela

- Embedding: representação numérica do texto produzida pelo codificador [Qwen3-Embedding].
- No comparador: qwen3-embedding:0.6b e similaridade de cosseno.
- Cosseno, para vetores não nulos: cos(u,v) = (Σᵢ uᵢvᵢ) / (‖u‖ ‖v‖) [Manning et al., 2008].
- Para vetores não nulos, usamos a norma ‖u‖ = √(Σᵢ uᵢ²), o comprimento euclidiano [Manning et al., 2008].
- Exemplo sintético: u = (1; 0), v = (0,8; 0,6); ambas as normas valem 1; cosseno = 0,8.
- Números estipulados para explicar a conta, não saída medida do codificador.

### Fala

A similaridade de cosseno divide o produto interno pelo produto dos comprimentos euclidianos dos vetores, para vetores não nulos [Manning et al., 2008]. O produto interno soma os produtos das coordenadas correspondentes; a norma é a raiz da soma dos quadrados das coordenadas [Manning et al., 2008]. No exemplo sintético, estipulamos u igual a um e zero, e v igual a zero vírgula oito e zero vírgula seis: as duas normas valem um, e a conta resulta em zero vírgula oito. Não são embeddings medidos do codificador. Esse valor ilustra uma medida de similaridade, não um certificado de compatibilidade técnica. A busca lexical, apresentada a seguir, usa outra representação.

## Slide 30 — Busca lexical: representar os termos

### Tela

- Termos preparados → índices e valores esparsos [FastEmbed 0.8.0].
- Consulta no código próprio: SIFÃO → SIFAO.
- Limpeza, minúsculas e separação de termos na dependência inspecionada [FastEmbed 0.8.0].
- Índice real: abs(mmh3.hash(termo)); chave inteira, não coordenada semântica aprendida [FastEmbed 0.8.0].
- Exemplo didático: tubo · pvc · 100 · 75; frequências (1, 1, 1, 0).
- Guardar posições presentes e valores; índices pequenos e frequências não são hashes reais nem pesos de recuperação.

### Fala

Na busca lexical, comparamos termos preparados. No código próprio inspecionado, retiramos marcas diacríticas da consulta: SIFÃO torna-se SIFAO. Na dependência FastEmbed inspecionada, a preparação limpa caracteres, converte para minúsculas e separa termos [FastEmbed 0.8.0]. O índice de cada termo é obtido por abs(mmh3.hash(termo)), uma transformação determinística em inteiro, não uma coordenada semântica aprendida [FastEmbed 0.8.0]. À direita, usamos índices pequenos apenas para ilustrar a forma esparsa: no vocabulário tubo, pvc, 100 e 75, o texto tubo pvc 100 tem frequências um, um, um e zero. Guardamos as três posições presentes e seus valores. São frequências didáticas, não hashes reais nem os pesos de recuperação que explicaremos nas próximas telas. A próxima tela explica a ponderação documental.

## Slide 31 — Repetição e comprimento no peso documental

### Tela

- BM25: frequência de termos, comprimento documental e raridade na coleção [FastEmbed 0.8.0].
- Parcela documental: w = f(a + 1) / [f + a(1 − b + bL/L₀)] [FastEmbed 0.8.0].
- f: ocorrências; L: número de termos; a: saturação; b: ajuste pelo comprimento; L₀: comprimento de referência [FastEmbed 0.8.0].
- Exemplo sintético: a = 1,2; L = L₀; uma ocorrência → 1; duas → 1,375.
- Repetir o termo aumenta o peso menos que linearmente neste exemplo.
- Parcela documental inspecionada; não é a pontuação histórica completa.

### Fala

BM25 combina frequência de termos, ajuste pelo comprimento do documento e raridade dos termos na coleção [FastEmbed 0.8.0]. Nesta tela, isolamos a parcela documental implementada na dependência: f conta ocorrências, L conta os termos preparados, a controla a saturação, b o ajuste pelo comprimento e L₀ é o comprimento de referência [FastEmbed 0.8.0]. No exemplo sintético, fixamos a em 1,2 e L igual a L₀. Uma ocorrência produz peso um; duas produzem 1,375. A repetição aumenta o peso menos que o dobro. Essa conta não inclui ainda a raridade do termo na coleção e não representa a configuração histórica completa do servidor.

## Slide 32 — Da coincidência dos termos à pontuação

### Tela

- Consulta: termos únicos com peso 1 [FastEmbed 0.8.0].
- Pontuação documentada: somar contribuições dos termos coincidentes, com parcela documental e IDF [FastEmbed 0.8.0].
- IDF: frequência inversa de documentos; maior peso para termos presentes em menos documentos [Manning et al., 2008].
- Definição didática: IDF = log₁₀(N/df); N é o total de documentos, df é quantos contêm o termo [Manning et al., 2008].
- Exemplo sintético: N = 100; df = 10 → IDF = 1; df = 100 → IDF = 0.
- A definição didática não é uma afirmação sobre a fórmula histórica do Qdrant.
- O construtor local não declara o modificador IDF; sua ativação histórica não está comprovada.

### Fala

A consulta usa índices de termos únicos com peso um [FastEmbed 0.8.0]. Na pontuação documentada pela dependência, as contribuições dos termos coincidentes combinam o peso documental e um fator IDF calculado no servidor [FastEmbed 0.8.0]. IDF é a frequência inversa de documentos; ela dá maior peso a termos presentes em menos documentos da coleção [Manning et al., 2008]. Para ilustrar essa definição, usamos logaritmo decimal de N dividido por df: N é o total de documentos e df conta os documentos que contêm o termo [Manning et al., 2008]. Estipulamos cem documentos: presença em dez dá um; presença em todos dá zero. Essa conta explica o conceito, não a fórmula histórica do Qdrant. O construtor local não declara esse modificador; por isso, não afirmamos que ele esteve ativo nos experimentos. Com as duas representações explicadas, podemos combinar suas listas por posições.

## Slide 33 — Combinar posições, depois desambiguar

### Tela

- Lista densa + lista lexical → fusão RRF → candidatos.
- RRF soma contribuições inversamente relacionadas à posição em cada lista [Cormack et al., 2009].
- Deduplicação por código → até k candidatos → seleção pelo modelo.
- Não somamos diretamente cosseno e pontuação lexical.

### Fala

A fusão por posições recíprocas, ou RRF, soma contribuições que diminuem quando um item aparece mais abaixo em cada ordenação [Cormack et al., 2009]. Ela usa posições, sem somar diretamente cosseno e pontuação lexical [Cormack et al., 2009]. Vamos acompanhar B no exemplo: ele está em segundo na lista densa e em primeiro na lexical. Com a constante didática sessenta, somamos um sobre sessenta e dois e um sobre sessenta e um, obtendo aproximadamente 0,03252. Repetindo a conta para A e C, a ordem fundida é B, A, C. A constante é ilustrativa, não uma configuração histórica declarada. Na implementação inspecionada, a fusão é solicitada ao Qdrant; depois são preservados até k códigos distintos para a seleção pelo modelo. Agora que conhecemos as duas estratégias, vamos aos dados usados para compará-las.

## Slide 34 — Dados de projetos públicos

### Tela

- UBS Porte I · Creche Pré-Escola Tipo 1 · CEU da Cultura — Núcleo Básico.
- 7 fontes de planilhas → 813 descrições extraídas.
- Consolidação de duplicatas exatas → 683 descrições únicas.
- Recorte de avaliação → 354 descrições com referência não vazia.
- 332 códigos-alvo distintos.

### Fala

O conjunto foi formado a partir de três projetos públicos: uma Unidade Básica de Saúde, ou UBS, Porte I, uma creche pré-escola Tipo 1 e um CEU da Cultura. Sete fontes de planilhas produziram 813 descrições; a consolidação de duplicatas exatas, preservando proveniência, resultou em 683 descrições únicas. A avaliação publicada utiliza 354 entradas anotadas com ao menos um serviço aceitável, abrangendo 332 códigos-alvo distintos. Linhas fora do recorte, genéricas, administrativas, sem evidência suficiente ou sem item compatível não integram esse benchmark. Logo, seus resultados não medem rejeição correta em todas as entradas excluídas.

## Slide 35 — A referência é um conjunto de códigos aceitáveis

### Tela

- Sugestões automáticas → conferência do autor, engenheiro civil.
- Consulta ao grafo e aos documentos SINAPI.
- Uma descrição pode admitir vários caminhos e códigos compatíveis.
- Referência anotada ≠ catálogo de custos ≠ resposta do modelo avaliado.
- Sem segundo anotador independente documentado.
- 354 descrições avaliadas com códigos conferidos pelo autor, engenheiro civil.

### Fala

Aqui, referência anotada significa o conjunto de respostas que usamos para conferir uma descrição, não o catálogo SINAPI inteiro. A anotação teve sugestões automáticas, mas os códigos aceitos foram conferidos por mim, engenheiro civil, consultando o grafo e os documentos SINAPI. Quando a descrição não permite distinguir alternativas tecnicamente compatíveis, a referência conserva mais de um caminho ou código. Não há segunda anotação independente documentada. Os modelos são avaliados contra esse conjunto; suas próprias respostas não se tornam automaticamente a verdade de avaliação.

## Slide 36 — Configuração da avaliação experimental

### Tela

- 2 estratégias × 2 modelos × 3 limites de candidatos.
- GPT-5.4 nano · Gemini 3.1 Flash Lite.
- k = 5, 10 ou 15 candidatos; K = 3 saídas finais.
- Temperatura 0; saídas não resolvidas contam como erro final.
- Etapas anteriores à recuperação são reutilizadas entre valores de k.
- Mesmas entradas, universo e limite final; núcleo de instruções comum, com pós-controles diferentes.
- Entity Linking: descrição → códigos SINAPI; recuperação, seleção final e decisões intermediárias.

### Fala

Comparamos duas estratégias com dois modelos, GPT-5.4 nano e Gemini 3.1 Flash Lite, usando três limites de candidatos: cinco, dez e quinze. O k minúsculo limita a lista oferecida à decisão; o K maiúsculo limita a resposta final a três serviços. As estratégias usam as mesmas entradas e o mesmo universo de serviços. Na proposta, as etapas anteriores à recuperação são executadas por modelo e descrição e reaproveitadas ao variar k. Portanto, cada condição representa um caminho atribuído; não devemos somar o trabalho compartilhado como se tivesse sido executado de novo. A próxima tela detalha as regras de tratamento e as diferenças dos controles.

## Slide 37 — Regras de execução e de comparação

### Tela

- Temperatura 0; saídas estruturadas quando suportadas pelo modelo e provedor.
- Falhas de estrutura, respostas indisponíveis e rótulos inválidos: condições não resolvidas no protocolo.
- Rótulos: maiúsculas, sem diacríticos e espaços repetidos; valores de atributos também sem espaços internos.
- Exemplo de normalização: 100 MM → 100MM.
- Proposta: recepção limita a quantidade; híbrido: também confere pertencimento e deduplica códigos.
- Saídas finais vazias ou não resolvidas contam como erro de Hit@3.
- Mesmas entradas e limite final; comparação de implementações completas, com pós-controles diferentes.

### Fala

As chamadas usam temperatura zero e solicitamos saídas estruturadas quando o modelo e o provedor oferecem suporte. O protocolo trata falhas de estrutura, respostas indisponíveis e rótulos inválidos como condições não resolvidas; isso não significa que toda recepção execute os mesmos controles. Para comparar rótulos, usamos maiúsculas, removemos diacríticos e reduzimos espaços repetidos. Nos valores de atributos também retiramos espaços internos: 100 MM e 100MM ficam iguais. Na seleção final, a proposta limita a quantidade recebida; o híbrido também confere pertencimento à lista, deduplica códigos e recupera descrições oficiais. Saídas finais vazias ou não resolvidas contam como erro de Hit@3. Estamos comparando implementações completas. A seguir, vamos definir precisamente o que essas métricas contam.

## Slide 38 — Métricas de recuperação e seleção

### Tela

- Candidate Recall@k: ao menos um código aceitável entre os candidatos.
- Hit@3: ao menos um código aceitável entre as até três saídas finais.
- Exemplo didático: referência {A}; candidatos {A, B, C}; saída {B}.
- No exemplo: recuperação acerta; vinculação final erra.
- Hit@3 não exige que todas as saídas sejam aceitáveis.

### Fala

As duas métricas observam momentos diferentes. Candidate Recall@k registra se a lista candidata contém pelo menos um alvo da referência; Hit@3 verifica essa presença na seleção final. No exemplo didático, a referência é A, a recuperação oferece A, B e C, mas o modelo devolve somente B: a recuperação teve sucesso e a vinculação final não. Se a resposta fosse A e B, Hit@3 contaria acerto, embora B não fosse aceitável. Nas etapas intermediárias, usamos métricas próprias dos conjuntos de rótulos ou atributos, que não devem ser confundidas com acerto final.

## Slide 39 — Como avaliamos os conjuntos de decisões

### Tela

- Precisão = acertos previstos / total previsto; revocação = acertos previstos / total esperado [Manning et al., 2008].
- F1 = 2 × precisão × revocação / (precisão + revocação) [Manning et al., 2008].
- Exemplo sintético da torneira: esperado {ACABAMENTO = CROMADA, ACIONAMENTO = SENSOR DE PRESENÇA}; previsto {ACABAMENTO = CROMADA, ACIONAMENTO = FECHAMENTO AUTOMÁTICO}.
- Um acerto, um par indevido, um par ausente: precisão = revocação = F1 = 50%.
- Na avaliação de atributos: calcular por descrição, depois tirar a média dos casos elegíveis.

### Fala

Precisão mede a fração aceitável do que foi previsto, enquanto revocação mede a fração recuperada do conjunto esperado [Manning et al., 2008]. F1 combina as duas pela média harmônica, que é duas vezes seu produto dividido por sua soma quando essa soma é positiva [Manning et al., 2008]. No avaliador de atributos, frações com denominador zero e F1 com soma zero recebem o valor zero. Retomamos a torneira em um exemplo sintético de avaliação: ACABAMENTO = CROMADA coincide, mas ACIONAMENTO = FECHAMENTO AUTOMÁTICO diverge de SENSOR DE PRESENÇA. Temos um par correto, um falso positivo e um falso negativo. As duas frações e o F1 valem cinquenta por cento. Nos resultados de atributos, calculamos o F1 de cada descrição e depois a média entre os casos elegíveis; não somamos todos os pares do benchmark para produzir um único F1 micro.

## Slide 40 — Hit@3 maior nos seis pares observados

### Tela

- N = 354 descrições por condição · mesma escala de 0 a 100%.
- Proposta com grafo × comparador híbrido.
- Gemini · k = 15: 96,61% × 82,49%.
- 342 × 292 descrições com acerto · diferença de 14,12 pontos percentuais.
- Diferenças nos seis pares: 10,73 a 32,77 pontos percentuais.

### Fala

A proposta apresentou Hit@3 maior nos seis pares de modelo e limite de candidatos avaliados. Na condição Gemini com k igual a quinze, foram 342 descrições com acerto, contra 292 no comparador: 96,61% e 82,49%, uma diferença de 14,12 pontos percentuais. O maior Hit absoluto da proposta e o maior ganho comparativo não são a mesma condição: o maior ganho, 32,77 pontos, ocorre com Gemini e k igual a cinco. São comparações descritivas de implementações completas, não prova de superioridade universal ou do efeito isolado da ontologia.

## Slide 41 — Recuperação: Candidate Recall@k

### Tela

- Candidate Recall@k nos mesmos seis pares e 354 casos.
- Gemini · k = 15: 97,46% × 83,05%.
- Proposta: 345 descrições com alvo nos candidatos; 342 com acerto final.
- A ausência do alvo e a seleção final inadequada são falhas distintas.

### Fala

A tabela de recuperação pergunta se um código aceitável estava disponível antes da seleção final. Com Gemini e k igual a quinze, isso ocorreu em 345 descrições na proposta, ou 97,46%, contra 294, ou 83,05%, no comparador. O Hit final da proposta foi 96,61%, correspondente a 342 descrições. A diferença de três casos entre essas contagens ajuda a separar disponibilidade e escolha, mas não substitui examinar os registros de erro. A interpretação de recuperar como condição para selecionar pressupõe que a saída respeite a lista candidata; a fronteira de validação já apresentada continua válida.

## Slide 42 — Resultados por etapa

### Tela

- Gemini · k = 15 · n = 354.
- Classe SINAPI: F1 = 99,72%.
- Grupo funcional: Hit = 98,87%.
- Documentação: Hit = 97,74%.
- Componente: Hit = 98,31%.
- Métricas de etapas, não um funil cumulativo homogêneo.

### Fala

Nesta tabela, componente corresponde à família normalizada escolhida na etapa intermediária. Na configuração destacada, a classe teve F1 de 99,72%; os Hits de grupo funcional, documentação e componente foram 98,87%, 97,74% e 98,31%. O F1 da classe avalia a lista produzida e não deve ser chamado de acerto da primeira opção prevista. O Hit das etapas de roteamento verifica se ao menos um rótulo compatível permaneceu na saída. Esses resultados não formam uma sequência de percentuais cumulativos: métricas e conjuntos de saída têm significados próprios. O diagnóstico localiza etapas a examinar, sem garantir que uma etapa correta preserve todas as combinações necessárias.

## Slide 43 — Extração de atributos: F1

### Tela

- F1 de atributos: 91,32% · n = 348.
- Referência com ao menos um atributo; média de F1 por descrição.
- Com componente top-1 correto: 93,22% · n = 325.
- Subconjunto condicional, não efeito causal demonstrado.

### Fala

O F1 de atributos é calculado por descrição e depois recebe média entre os casos elegíveis. Os 91,32% consideram 348 descrições com atributos na referência. Neste diagnóstico, top-1 designa a primeira opção de componente produzida, não a melhor alternativa escolhida depois de conhecer a resposta. Os 93,22% usam um subconjunto de 325 descrições que também satisfaz a condição de componente top-1 correto no avaliador. Não é o mesmo que selecionar qualquer Hit positivo entre todas as alternativas de componente. A diferença entre as médias descreve esses subconjuntos; não demonstra que corrigir componentes causaria exatamente esse aumento em qualquer entrada.

## Slide 44 — Saídas finais vazias

### Tela

- Sem resposta final · k = 5 → 10 → 15.
- Proposta/GPT: 27 → 23 → 24; proposta/Gemini: 7 → 5 → 6.
- Híbrido/GPT: 53 → 40 → 40; híbrido/Gemini: 67 → 40 → 25.
- Valores centrais do híbrido: detalhe dos registros preservados.
- Todos os 354 casos têm referência não vazia.

### Fala

Os registros mostram menos descrições sem código final na proposta em todas as condições comparadas. O artigo explicita as três contagens da proposta e os extremos do comparador; os valores intermediários do comparador aqui mostrados vêm da conferência dos registros preservados. Isso detalha a mesma avaliação, não acrescenta uma amostra. Como todas as entradas deste benchmark têm referência não vazia, uma saída vazia não demonstra rejeição correta de um serviço incompatível. Tampouco a redução dessas saídas, sozinha, prova o motivo interno pelo qual o modelo decidiu responder.

## Slide 45 — Diagnóstico de erros: descarte do alvo

### Tela

- Rótulos escolhidos · atributos · candidatos · seleção.
- Procurar o primeiro descarte de todas as alternativas compatíveis.
- Erros: informação ausente, roteamento, componente, atributos, recuperação ou seleção.
- Diagnóstico das saídas, não acesso ao raciocínio interno do modelo.
- Círculos: alvos aceitáveis hipotéticos; cheio = mantido; contorno = ausente após recuperação e corte.

### Fala

Trace é o registro das etapas da execução. O método preserva hipóteses intermediárias, atributos, candidatos e serviços selecionados. Podemos confrontar esse percurso com as alternativas da referência e procurar o primeiro estágio em que nenhuma opção compatível permanece. Neste diagrama conceitual, os círculos acompanham apenas alvos aceitáveis hipotéticos, não todos os serviços: cheios significam preservados, e contornos indicam ausência após recuperação e corte. Atributos divergentes podem mudar a pontuação e a ordenação, mas não são uma conjunção rígida que elimine diretamente os serviços; por isso, o destaque fica na lista após recuperação e corte. Ainda podem existir candidatos não aceitáveis nessa lista. Não atribuímos uma causa comprovada a um caso real. No diagnóstico publicado, aparecem informação insuficiente, atributos ausentes ou divergentes, confusões de documento ou componente e ambiguidades entre serviços próximos. O trace torna as saídas examináveis, mas não revela os internos do modelo nem garante que toda consulta expandida esteja preservada: o registro de consulta guardado por ramificação conserva apenas a última consulta expandida. Rastreabilidade é uma condição de inspeção, não prova automática de correção.

## Slide 46 — Consumo: chamadas e tokens

### Tela

- Comparador: uma chamada de LLM por descrição.
- Proposta: médias de 6,31 chamadas com GPT e 6,35 com Gemini.
- Tokens médios por descrição nas seis condições.
- Razão proposta/híbrido: 2,49× a 5,66×.
- Tokens não são preço nem latência.

### Fala

Token é uma unidade de texto processada pelo modelo e pode ser apenas parte de uma palavra (Google, Gemini API, s.d.). Nesta tabela, usamos os totais de tokens registrados nos metadados de uso das chamadas de LLM atribuídas ao caminho completo e calculamos a média por descrição. A proposta usa várias decisões de modelo antes da seleção final, enquanto o comparador usa uma chamada por descrição. As médias atribuídas ao caminho completo foram 6,31 chamadas com GPT e 6,35 com Gemini. As etapas comuns aos valores de k são atribuídas a cada caminho; somar essas condições como execuções físicas independentes mudaria a medida. Nas seis condições, as razões de tokens entre proposta e comparador variaram de 2,49 a 5,66. Para Gemini com quinze candidatos, a razão é 2,64, calculada dos totais não arredondados. A tabela mostra médias arredondadas, por isso não devemos reconstruir a razão dividindo apenas esses números abreviados. Esses indicadores não medem preço, tempo de resposta ou custo integral de implantação.

## Slide 47 — O que esta avaliação não demonstra

### Tela

- Duas classes de instalações e três projetos.
- Referência assistida, sem segunda anotação independente documentada.
- Descrições com referência não vazia; não mede rejeição fora do recorte.
- Dependência da representação, dos metadados e das saídas dos modelos.
- Descrições curtas com termos explícitos podem favorecer a busca híbrida: hipótese interpretativa, não efeito isolado.
- Comparação de sistemas completos, não ablação causal da ontologia.

### Fala

O alcance está limitado ao recorte representado e às descrições dos três projetos. A referência depende da conferência do autor e admite alternativas quando faltam distinções técnicas. Não avaliamos aqui um orçamento completo nem a rejeição correta de entradas incompatíveis com todo o catálogo. As duas abordagens dependem de informações do catálogo, e a proposta também depende das decisões que constroem e percorrem o grafo. Os resultados não isolam a ontologia de todos os demais componentes e não devem ser estendidos automaticamente a outras classes ou tipos de documento. No benchmark, as descrições de planilha frequentemente são curtas e reúnem termos relevantes em um item. Esse formato pode favorecer a busca híbrida quando o serviço correto compartilha termos explícitos com a entrada e se permite uma lista candidata maior; é uma possibilidade discutida, não um efeito causal isolado por esta comparação.

## Slide 48 — Próximas investigações

### Tela

- Ampliar classes SINAPI representadas.
- Aperfeiçoar normalização e mapeamentos.
- Avaliar descrições narrativas mais longas.
- Investigar pós-validação simbólica dos serviços selecionados.
- Propostas de continuidade, não capacidades já demonstradas.

### Fala

O artigo propõe ampliar o grafo, melhorar a normalização, avaliar documentos narrativos e investigar pós-validação simbólica. Documentos mais longos podem distribuir informação por várias frases ou seções; verificar uma vantagem nesse cenário ainda exige outro desenho de avaliação. A pós-validação também é uma agenda pertinente às fronteiras que mostramos, não um controle que vamos declarar retroativamente executado. Essas direções continuam propostas de pesquisa.

## Slide 49 — Representação explícita, uso operacional, evidência

### Tela

- Descrição de projeto → serviços de referência.
- Representação: documentos, componentes, características e serviços conectados.
- Método: opções do grafo + interpretação + consulta + seleção.
- Evidência: Hit@3 maior e mais tokens nos seis pares avaliados.
- Obrigado. Perguntas?
- Código e dados: [github.com/rrdls/sinapi-kg-entity-linking](https://github.com/rrdls/sinapi-kg-entity-linking); QR code para o mesmo endereço declarado no artigo.

### Fala

Voltando à pergunta inicial, a proposta apresentou Hit@3 maior que o comparador nos seis pares avaliados, com maior uso de chamadas e tokens. A contribuição reúne uma representação técnica do catálogo, um modo de utilizá-la durante a interpretação e a recuperação, e evidência comparativa com diagnósticos examináveis. O resultado é vinculação de descrições a serviços no recorte avaliado, não geração de um orçamento completo nem garantia irrestrita de compatibilidade. O QR code e o endereço ao lado levam ao repositório de código e dados. Faço uma pausa para quem quiser acessar. Obrigado.

## Slide 50 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

### Tela

- Renato Ramos · Renato Fileto — Universidade Federal de Santa Catarina
- Diego Calvetti — Pontificia Universidad Católica de Chile
- ENIAC 2026 · Encontro Nacional de Inteligência Artificial e Computacional.
- BRACIS 2026 · marca do evento fornecida pelo autor.

### Fala

Deixo o título e os autores na tela durante as perguntas. As referências completas estão nos próximos slides, para consulta quando necessário.

## Slide 51 — Referências: domínio e vinculação

### Tela

- TRIBUNAL DE CONTAS DA UNIÃO. [Orientações para elaboração de planilhas orçamentárias de obras públicas](https://portal.tcu.gov.br/publicacoes-institucionais/cartilha-manual-ou-tutorial/orientacoes-para-elaboracao-de-planilhas-orcamentarias-de-obras-publicas). Brasília: TCU, 2014.
- IBGE. [Sistema nacional de pesquisa de custos e índices da construção civil: métodos de cálculo](https://biblioteca.ibge.gov.br/visualizacao/livros/liv99992.pdf). Rio de Janeiro: IBGE, 2017. Relatórios metodológicos, v. 43. ISBN 978-85-240-4408-3.
- CAIXA ECONÔMICA FEDERAL. [SINAPI: caderno técnico de composições — instalações prediais de esgoto: tubos e conexões](https://www.caixa.gov.br/sinapi). Última atualização: ago. 2023; aferição: ago. 2022. Versão documental preservada localmente.
- SEVGILI, Özge; SHELMANOV, Artem; ARKHIPOV, Mikhail; PANCHENKO, Alexander; BIEMANN, Chris. Neural Entity Linking: A Survey of Models Based on Deep Learning. Semantic Web, v. 13, n. 3, p. 527–570, 2022. [DOI: 10.3233/SW-222986](https://doi.org/10.3233/SW-222986). Conteúdo consultado: [arXiv:2006.00575v4](https://arxiv.org/abs/2006.00575v4), 7 abr. 2022.
- MANNING, Christopher D.; RAGHAVAN, Prabhakar; SCHÜTZE, Hinrich. [Introduction to Information Retrieval](https://nlp.stanford.edu/IR-book/). Cambridge University Press, 2008. Edição HTML dos autores; seções [Dot products](https://nlp.stanford.edu/IR-book/html/htmledition/dot-products-1.html) e [Evaluation of unranked retrieval sets](https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-of-unranked-retrieval-sets-1.html).
- CAIXA ECONÔMICA FEDERAL. [SINAPI: caderno técnico de composições — louças e metais](https://www.caixa.gov.br/sinapi). AF_02/2026; atualização das composições consultadas: 2 mar. 2026. Versão local consultada: p.176, 230 e 256; árvore da composição 100854.

### Fala

Estas são as fontes de contexto, do catálogo SINAPI, de vinculação de entidades e das medidas de avaliação usadas na apresentação. A entrada de Sevgili distingue a publicação da versão do manuscrito efetivamente consultada; a entrada da CAIXA identifica a atualização do caderno, sem confundi-la com a data de aferição.

## Slide 52 — Referências: trabalhos relacionados

### Tela

- GATTO, Chiara; MIRARCHI, Claudio; PAVAN, Alberto. Towards Automation in Cost Estimation: LLM-based Methodology for Classifying and Extracting Cost Data from Tender Documents. European Conference on Computing in Construction, 2025. [DOI: 10.35490/EC3.2025.370](https://doi.org/10.35490/EC3.2025.370).
- SOUSA, Luís Jacques de; MARTINS, João Poças; SANHUDO, Luís; SILVA, João Miguel. Portuguese Construction Dataset for AI: BOQ Text Extraction and Synthetic Data Augmentation Using LLMs. European Conference on Computing in Construction, 2025. [DOI: 10.35490/EC3.2025.454](https://doi.org/10.35490/EC3.2025.454).
- BOSCARIOL, Marta; MESCHINI, Silvia; TAGLIABUE, Lavinia Chiara. A Methodological Approach to Asset Information Management via Knowledge Graphs and Large Language Models. European Conference on Computing in Construction, 2024. [DOI: 10.35490/EC3.2024.286](https://doi.org/10.35490/EC3.2024.286).
- IRANMANESH, Sima; SAADANY, Hadeel; VAKAJ, Edlira. LLM-assisted Graph-RAG Information Extraction from IFC Data. European Conference on Computing in Construction, 2025. [DOI: 10.35490/EC3.2025.366](https://doi.org/10.35490/EC3.2025.366).

### Fala

Aqui estão os quatro trabalhos relacionados efetivamente usados. A consulta de cada obra tem o alcance registrado na bibliografia de apoio; apresentar a referência completa não significa que tenhamos consultado integralmente todas as suas versões.

## Slide 53 — Referências: representação

### Tela

- HERMAN, Ivan. [Tutorial on Semantic Web Technologies](https://www.w3.org/2005/Talks/1214-Trento-IH/Overview.pdf). W3C, Trento, 14 dez. 2005. Página 49 do PDF: distinção TBox/ABox.
- W3C. [RDF 1.1 Concepts and Abstract Syntax](https://www.w3.org/TR/2014/REC-rdf11-concepts-20140225/). Editores: Richard Cyganiak, David Wood e Markus Lanthaler. W3C Recommendation, 25 fev. 2014.
- SUÁREZ-FIGUEROA, Mari Carmen; GÓMEZ-PÉREZ, Asunción; FERNÁNDEZ-LÓPEZ, Mariano. The NeOn Methodology framework: A scenario-based methodology for ontology development. Applied Ontology, v. 10, n. 2, 2015. [DOI: 10.3233/AO-150145](https://doi.org/10.3233/AO-150145).

### Fala

Aqui estão as referências da representação: a distinção entre terminologia e instâncias, o modelo RDF e a metodologia NeOn. A extensão do conteúdo consultado permanece indicada na bibliografia de apoio.

## Slide 54 — Referências: recuperação e código

### Tela

- ZHANG, Yanzhao; LI, Mingxin; LONG, Dingkun; ZHANG, Xin; LIN, Huan; YANG, Baosong; XIE, Pengjun; YANG, An; LIU, Dayiheng; LIN, Junyang; HUANG, Fei; ZHOU, Jingren. Qwen3 Embedding: Advancing Text Embedding and Reranking Through Foundation Models. [arXiv:2506.05176v1](https://arxiv.org/abs/2506.05176v1), 2025. Versão v1 consultada; o registro informa versão posterior.
- QDRANT. [fastembed/sparse/bm25.py](https://github.com/qdrant/fastembed/blob/v0.8.0/fastembed/sparse/bm25.py). FastEmbed, tag v0.8.0, 2026; release de 23 mar. 2026. Código-fonte versionado; não é prova do ambiente histórico completo.
- CORMACK, Gordon V.; CLARKE, Charles L. A.; BÜTTCHER, Stefan. Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods. SIGIR, 2009, p. 758–759. [DOI: 10.1145/1571941.1572114](https://doi.org/10.1145/1571941.1572114).
- RAMOS, Renato; FILETO, Renato; CALVETTI, Diego. [Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items](../../../artefatos-artigo/template-latex/sbc-template.tex). Artigo apresentado no ENIAC; fonte autoral local preservada.
- AUTORES DO ESTUDO. Implementação da vinculação guiada pelo grafo, comparador híbrido e avaliador. Código-fonte autoral preservado no projeto; arquivos consultados identificados por hashes no inventário. [Repositório declarado no artigo](https://github.com/rrdls/sinapi-kg-entity-linking).
- GOOGLE. [Understand and count tokens](https://ai.google.dev/gemini-api/docs/tokens). Gemini API — Google AI for Developers, s.d. Acesso em: 18 out. 2026. Fonte conceitual; não comprova o tokenizador histórico do experimento.

### Fala

Estas são as referências de recuperação, das dependências técnicas e dos materiais autorais do estudo. As versões de Qwen e FastEmbed identificam o material consultado; não substituem o registro do ambiente histórico dos experimentos. O artigo e a implementação são materiais próprios, separados do crédito aos conceitos e às dependências de terceiros.
