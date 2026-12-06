# Roteiro oral — ENIAC, sem limite de tempo

Versão de estudo alinhada às 36 telas da apresentação ENIAC. As referências entre colchetes apoiam a preparação; não precisam ser lidas em voz alta. Este arquivo não substitui o roteiro cronometrado nem as notas abertas pela tecla N. As indicações em itálico orientam a apresentação e não fazem parte da fala. As telas 09 e 11 são exemplos adicionais opcionais, sem tempo reservado no orçamento anterior: pule-as para mantê-lo ou replaneje a duração em ensaio.

## 01 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

*Título em português (alternativa de fala): “Vinculação de entidades guiada por um grafo de conhecimento com grandes modelos de linguagem para a identificação de itens de custo da construção civil”.*

Olá, pessoal. Eu sou Renato Ramos e vou apresentar um trabalho sobre vinculação de entidades na construção civil. O nosso objetivo é partir de uma descrição de projeto e identificar a quais serviços de um catálogo técnico ela pode corresponder. Para isso, combinamos grandes modelos de linguagem com um grafo de conhecimento. Vou começar pelo problema do domínio, depois mostrar como construímos e utilizamos esse grafo e, por fim, apresentar a avaliação.

## 02 — Renato Ramos

Sou mestrando no Programa de Pós-Graduação em Ciência da Computação da UFSC e bolsista da FAPESC. Também sou pesquisador de Engenharia e Tecnologia na Fundação CERTI. Este trabalho foi desenvolvido com Renato Fileto, também da UFSC, e Diego Calvetti, da Pontificia Universidad Católica de Chile. Para entender a tarefa computacional, vamos primeiro localizar onde ela aparece na elaboração de um orçamento de obra.

## 03 — Do projeto ao orçamento

Orçar uma obra envolve identificar os serviços necessários, levantar suas quantidades e associá-los a custos unitários [TCU, 2014]. Nosso trabalho se concentra na identificação do serviço: dada uma descrição encontrada no projeto, a qual item de referência ela corresponde? Usamos o SINAPI, o Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Não estamos gerando automaticamente o orçamento inteiro; estamos estudando uma associação necessária dentro desse processo. Um exemplo ajuda a mostrar por que essa associação não se resume a encontrar palavras parecidas.

## 04 — Uma torneira, serviços diferentes

Imaginem que a descrição seja “Torneira cromada, de mesa, para lavatório, com sensor de presença”. Os quatro atributos estão destacados no texto. No catálogo, encontramos serviços com sensor de presença, fechamento automático por pressão e alavanca [CAIXA, 2026]. Portanto, reconhecer a palavra “torneira” não resolve qual serviço deve ser associado à descrição. É essa passagem de uma descrição para registros identificáveis do catálogo que vamos tratar computacionalmente.

## 05 — Da linguagem ao conhecimento técnico

O exemplo da torneira mostra por que reconhecer o objeto não basta: precisamos associar a descrição a um serviço tecnicamente compatível. Essa é a tarefa de vinculação de entidades, ou Entity Linking, que associa uma menção textual a uma entidade de referência [Sevgili et al., 2022]. Aqui, as entidades de destino são os serviços SINAPI identificados por códigos.

Os grandes modelos de linguagem, ou LLMs, permitem executar tarefas de processamento de linguagem natural a partir de instruções [Pan et al., 2024]. No domínio da construção, há aplicações à classificação de descrições de serviços e à extração de informações [Gatto et al., 2025]. Para a nossa tarefa, interessa aproveitar essa interpretação para identificar o serviço de referência.

Mas essa possibilidade não é uma garantia de correção. LLMs podem gerar informação factualmente incorreta, problema conhecido como alucinação [Pan et al., 2024]. No nosso problema, uma resposta linguisticamente plausível ainda precisa corresponder às características técnicas de um serviço do catálogo. São questões diferentes: interpretar o que foi escrito e estabelecer uma associação tecnicamente compatível.

Por isso, estruturamos o conhecimento SINAPI em um grafo com serviços, componentes, atributos, valores e relações. Em vez de depender apenas do conhecimento interno do modelo, fornecemos opções explícitas do catálogo; as escolhas do modelo orientam consultas que recuperam candidatos. O papel do grafo é organizar conhecimento técnico consultável e orientar as decisões, não provar automaticamente que toda escolha final está correta. Tampouco passamos a conhecer o acionamento da torneira se a descrição não o informa. É essa combinação entre interpretação e conhecimento técnico explícito que investigamos; a próxima tela apresenta a pergunta e o comparador.

## 06 — Pergunta e contribuições

A pergunta é: em que medida um método em etapas, combinando modelos de linguagem e um grafo de conhecimento, melhora a vinculação de descrições de serviços a itens do catálogo SINAPI, em comparação com recuperação híbrida (busca semântica e por termos) seguida de desambiguação por modelo de linguagem? Nessa comparação, a recuperação híbrida combina similaridade semântica e correspondência de termos para recuperar serviços do catálogo. Comparamos duas estratégias para a mesma tarefa, não um método com modelo contra outro sem modelo. As contribuições acompanham essa pergunta: a representação do SINAPI em grafo, seu uso nas decisões e na recuperação e uma avaliação que observa tanto a resposta final quanto as etapas intermediárias. Antes de entrar no método, vou situar essas escolhas em relação a trabalhos próximos.

## 07 — Trabalhos relacionados

Para situar a proposta, vou organizar os antecedentes por seus objetivos, e não como uma lista de limitações individuais. Na primeira linha, há trabalhos voltados ao processamento de descrições de serviços em documentos de contratação: classificação hierárquica e extração de informações dessas descrições [Gatto et al., 2025], além de dados em português para classificação multirrótulo, com ampliação sintética do treinamento [Sousa et al., 2025]. Esses trabalhos destacados tratam de extrair campos ou atribuir categorias; isso não equivale, por si só, a selecionar uma entidade identificada por um código de serviço SINAPI [Gatto et al., 2025; Sousa et al., 2025]. Nosso objetivo específico é essa vinculação ao catálogo, não tomar a classe ou o campo extraído como resposta final.

Esse objetivo se enquadra na vinculação de entidades, ou Entity Linking, cuja organização pode distinguir geração de candidatos e ordenação ou desambiguação [Sevgili et al., 2022]. No nosso caso, os candidatos são serviços de um catálogo técnico. Portanto, a questão não é somente reconhecer a categoria do objeto ou extrair uma característica, mas usar essas informações para chegar aos registros de referência. A comparação experimental será feita entre estratégias para essa mesma tarefa; os estudos relacionados não são comparadores numéricos diretos.

Na segunda linha, a combinação de grafos e grandes modelos de linguagem já está presente: há propostas para gestão de informações de ativos, incluindo criação do grafo e consultas [Boscariol et al., 2024]. Também há recuperação de propriedades e relações de modelos de edificações em IFC, um padrão de representação dessas informações [Iranmanesh et al., 2025]. E há seleção de produtos sustentáveis que estrutura informações e as relaciona a requisitos em um grafo [Stellmacher et al., 2025]. Por isso, não apresentamos a simples combinação de LLM e grafo como a novidade, nem afirmamos que os antecedentes não utilizam requisitos técnicos.

A lacuna que delimitamos no artigo está no tratamento conjunto da vinculação a serviços padronizados e do uso operacional do conhecimento do catálogo nas etapas que antecedem a seleção final. Em nossa proposta, esse conhecimento é representado no grafo SINAPI: classes, cadernos técnicos, componentes e pares de atributo e valor oferecem opções para as decisões e permitem recuperar os serviços candidatos. Assim, a contribuição não é apenas consultar um grafo ao final ou trocar o nome de uma base por SINAPI, mas organizar essa interação ao longo da vinculação. A delimitação se refere ao recorte e às tarefas dos estudos examinados, não a uma afirmação de inexistência de toda solução semelhante na literatura.

O procedimento também preserva saídas intermediárias para examinar em que etapa se perde a referência; isso é uma característica da nossa proposta, não uma alegação de que todos os outros trabalhos sejam desprovidos de rastreabilidade. No próximo slide, vou mostrar como essa organização aparece no fluxo completo, separando a preparação do grafo e seu uso na vinculação.

## 08 — Do grafo à vinculação: o fluxo completo

*Percorrer primeiro os três blocos superiores. Depois apontar a entrada à esquerda e explicar, na ordem, as sete etapas inferiores e a saída. Acompanhar as setas com a fala.*

Agora vou mostrar como as partes se conectam. O desenho tem dois fluxos, e é importante não confundir suas entradas: em cima, trabalhamos com a documentação do catálogo; embaixo, com a descrição de um projeto que queremos vincular a serviços.

Começando pela parte superior, o primeiro bloco é a documentação SINAPI, de onde retiramos as informações usadas para montar a base. O segundo é a extração e integração: transformamos o conteúdo documental em uma representação estruturada, com as associações entre serviços e características. O terceiro é o grafo SINAPI, representado em RDF e armazenado no GraphDB. O RDF representa relações por triplas de sujeito, predicado e objeto [W3C, 2014]. O método consulta essa representação. Essa preparação fornece a base que será utilizada no fluxo de baixo; não significa reconstruir o grafo para cada descrição recebida.

Na faixa inferior, a entrada é a descrição textual. Vou usar a torneira como fio condutor, mas o diagrama representa o procedimento, não uma execução observada desse exemplo. O objetivo é sair desse texto e chegar aos serviços identificados por seus códigos, sem pedir ao modelo que produza a resposta final de uma só vez.

A primeira etapa é a classificação SINAPI. O programa consulta as classes disponíveis no grafo e apresenta essas opções ao LLM junto da descrição. O modelo identifica quais classes são compatíveis com o que foi descrito; essa saída define de quais classes virão as opções para a etapa seguinte. No exemplo didático, a torneira é encaminhada para INHI, a classe de instalações hidrossanitárias.

A segunda etapa escolhe o grupo funcional dentro das classes identificadas. A pergunta deixa de ser apenas de qual classe o texto trata e passa a ser qual grupo representa a função técnica do item. O resultado orienta a consulta que reúne os cadernos e componentes associados aos grupos selecionados. Portanto, o grupo não é ainda o serviço de saída: é uma decisão de encaminhamento para continuar a busca.

A terceira etapa identifica o caderno técnico compatível com a descrição, entre os cadernos disponíveis naquele contexto. No exemplo didático, seguimos para o caderno de louças e metais. Essa escolha delimita a documentação usada na seleção dos componentes; não é o mesmo que já escolher o código de uma torneira.

A quarta etapa identifica o componente normalizado, ainda considerando a descrição e as opções fornecidas pelo grafo. No nosso exemplo, esse componente é a família TORNEIRA. Assim, separamos a identificação da família do item da identificação das características que distinguem os seus serviços. A etapa seguinte recebe esse contexto para interpretar os atributos.

A quinta etapa extrai os pares de atributo e valor sustentados pelo texto, diante das combinações disponíveis para o componente. Por exemplo, a descrição pode informar acabamento cromado e instalação de mesa. Se ela também mencionar sensor de presença, essa informação pode compor a consulta; se não mencionar, o prompt orienta a não completar o acionamento por suposição. Estamos descrevendo o papel e a instrução da etapa, não uma garantia de que toda extração será correta.

A sexta etapa é diferente das anteriores: a recuperação dos candidatos é executada por consultas ao grafo. No backend GraphDB, o programa constrói o texto das consultas SPARQL a partir dos valores selecionados; não pede ao LLM que escreva essas consultas. O programa expande o componente normalizado para os componentes originais associados e busca serviços no contexto selecionado, pontuando as coincidências de atributos. Quando há mais de um ramo, os candidatos são reunidos, códigos repetidos são consolidados e a lista é ordenada e limitada. A saída desse bloco é uma lista candidata, ainda não a resposta final.

A sétima etapa é a seleção de serviços pelo LLM, também chamada aqui de desambiguação. O modelo recebe a descrição original e os candidatos com seus metadados, com a instrução de selecionar até três alternativas compatíveis ou retornar uma lista vazia. No último bloco, estão os serviços SINAPI retornados como resultado da vinculação. Mais adiante, vou separar o que essa instrução pede dos controles que o programa efetivamente aplica.

As setas contínuas mostram a sequência de processamento. As tracejadas mostram que o grafo fornece opções e contexto às decisões; elas não representam um treinamento do modelo nem uma segunda sequência de classificação. É essa divisão que quero destacar: o LLM interpreta e seleciona, enquanto o grafo fornece a representação e a recuperação estruturada. Agora que temos o mapa completo, vou explicar primeiro como construímos a base e depois retomar o seu uso com os atributos da torneira.

## 09 — A ontologia organiza o que será consultado

A representação conecta serviços, cadernos técnicos, componentes e valores de atributos. O serviço não fica isolado como uma descrição textual: ele se relaciona à documentação e às características que o distinguem. Também usamos famílias normalizadas para reunir componentes originais nas consultas; classe SINAPI e grupo funcional organizam o roteamento. Na terminologia de representação do conhecimento, TBox designa a parte terminológica e ABox as asserções sobre instâncias [Herman, 2005].

Vamos ler essas relações a partir do serviço, em vez de olhar o desenho como um conjunto de nomes. No nosso grafo, podemos consultar a qual caderno um serviço pertence, qual componente original ele utiliza e a qual família normalizada esse componente está associado. Na recuperação, percorremos essa organização no sentido necessário à consulta: partimos da família selecionada, encontramos os componentes originais associados e, a partir deles, buscamos os serviços. A normalização não apaga os registros originais; cria uma ligação que permite consultá-los em conjunto.

Essa é uma entrega para a construção civil: a documentação técnica deixa de ser apenas texto e imagem de consulta manual e passa a ter relações entre serviços, componentes e características que pessoas e sistemas podem consultar. Não demonstramos adoção externa ou economia em orçamentos completos; mostramos a representação implementada e seu uso na identificação de serviços.

Aqui, usamos as relações registradas para consultar e organizar alternativas; não estamos alegando que a ontologia prove automaticamente a compatibilidade de qualquer descrição. A próxima tela opcional concretiza o esquema com o serviço 100854; depois retomaremos a pipeline da torneira.

## 10 — TBox e ABox no exemplo da torneira

*Exemplo opcional: ler primeiro o esquema à esquerda e depois as duas relações concretas à direita.*

A distinção é entre a terminologia e as afirmações sobre instâncias: TBox é a parte terminológica, enquanto ABox reúne as asserções sobre instâncias [Herman, 2005]. No nosso recorte, os tipos ServicoSinapi, Componente e ValorAtributo pertencem ao esquema; os predicados COMPONENTE e ACIONAMENTO também fazem parte do vocabulário declarado. Não estamos dizendo que esse recorte seja uma axiomatização completa da Engenharia Civil.

À direita, o serviço 100854 é um recurso concreto do tipo ServicoSinapi. Ele se liga pelo predicado COMPONENTE ao recurso TORNEIRA, que tem o tipo Componente. Também se liga por ACIONAMENTO ao recurso SENSOR DE PRESENÇA, que tem o tipo ValorAtributo. É essa utilização do vocabulário em registros determinados que queremos destacar como ABox. Os nomes longos dos identificadores foram abreviados na tela, sem criar novos recursos no grafo.

Uma sutileza importante: a categoria INHI não é o tipo ontológico do serviço. No nosso grafo, INHI é uma instância de ClasseSinapi, isto é, um registro que representa uma categoria do catálogo. O tipo do serviço 100854 é ServicoSinapi. Da mesma forma, TORNEIRA é uma instância de Componente, e não uma subclasse OWL de serviço.

O desenho mostra apenas declarações e relações que estão no RDF. Não acrescenta axiomas de domínio, alcance ou cardinalidade e não representa uma prova automática de compatibilidade. Por exemplo, ACIONAMENTO foi declarado genericamente como propriedade RDF; não o promovemos aqui a uma declaração OWL mais específica que o arquivo não contém. Com o esquema e as instâncias distinguidos, primeiro dimensionamos o recorte do grafo; depois retomamos o fluxo da torneira.

## 11 — O recorte do grafo avaliado
O recorte tem duas classes SINAPI: INHI, de instalações hidrossanitárias, e INEL, de instalações elétricas. São doze grupos funcionais, 35 cadernos técnicos, 500 componentes originais e 3.174 serviços. Não confundimos grupos funcionais com os grupos normalizados de componentes. Os grupos funcionais organizam a função técnica; os componentes originais são os registros extraídos dos cadernos; sua normalização os reúne em famílias usadas na consulta.

O artigo caracteriza esse universo com 307 grupos normalizados, 133 tipos de atributos e 1.227 valores. Mantemos essas contagens publicadas, sem apresentá-las como uma recontagem do arquivo atual. A inspeção dos artefatos históricos confirma duas classes, doze grupos e 500 componentes originais; o arquivo atual reúne também outras classes, que não foram todas avaliadas. O percurso da contagem importa: contar atributos e valores usados pelos serviços não é o mesmo que contar tudo o que foi declarado ou alcançado nos cadernos.

Isso dimensiona a entrega do grafo: não são apenas dois nomes de classe ou uma lista de códigos, mas uma organização consultável de serviços, documentos e características. Com esse recorte dimensionado, acompanhamos o fluxo de vinculação no exemplo da torneira.

## 12 — Fluxo de vinculação no exemplo da torneira

*Exemplo opcional: os valores vêm do grafo; escolhas e saída do LLM são ilustradas, não uma execução histórica observada.*

Retomamos exatamente a descrição da torneira cromada, de mesa, para lavatório, com sensor de presença. O serviço 100854 e as suas características estão efetivamente armazenados no grafo. Aqui usamos esses dados para concretizar cada produto intermediário do fluxo; não estamos exibindo um trace histórico do modelo para essa frase.

Na primeira etapa, ilustramos a escolha da classe INHI. Na segunda, o grupo é o de aparelhos sanitários, metais, válvulas e registros. A terceira mantém o caderno SINAPI-CT-LOUCAS-E-METAIS, abreviado na tela como Louças e metais. A quarta mantém a família normalizada TORNEIRA. Cada escolha orienta quais opções o grafo oferece na etapa seguinte; são valores existentes na base, não rótulos inventados para preencher o desenho.

A quinta etapa ilustra a interpretação das quatro informações explícitas: acabamento CROMADA, instalação MESA, tipo LAVATORIO e acionamento SENSOR DE PRESENÇA. Não acrescentamos aplicação PCD porque a descrição não informa essa condição. Também não tratamos o conjunto de opções como combinações técnicas livres: são as relações cadastradas que fornecem o contexto da consulta.

Na sexta etapa, o programa expande a família para os componentes originais associados. Neste ramo, a expansão retorna o componente original TORNEIRA. A recuperação local foi conferida com esses quatro pares e o grupo funcional: retornou 12 serviços, e 100854 recebeu quatro coincidências. A amostra mostrada também contém 106779 e 106778, com três coincidências cada; não é a lista inteira nem a ordem completa de todos os candidatos. Os demais serviços não são automaticamente eliminados por divergirem em algum atributo: as coincidências contribuem para a pontuação. Depois, o programa reúne, deduplica, ordena e limita os candidatos antes de fornecer a lista ao LLM. No backend GraphDB, as consultas são expressas em SPARQL e construídas pelo programa.

A sétima etapa mostra a seleção 100854 apenas como saída ilustrada. Em uma execução, essa decisão depende da resposta efetiva do LLM ao receber descrição, candidatos e metadados; não pode ser obtida simplesmente afirmando que o maior escore será sempre escolhido. Assim, a tela torna o fluxo concreto sem transformar dados reais do catálogo em evidência de uma resposta do modelo que não observamos. Já distinguimos o esquema e as instâncias; agora podemos olhar como esses registros foram obtidos na documentação técnica.

## 13 — Ler o caminho ativo na documentação

Na árvore do caderno, seguimos as distinções até o serviço: torneira, lavatório, cromada, de mesa e com sensor de presença [CAIXA, 2026]. A árvore mostra como essas características se combinam na organização documental, e não apenas uma lista de palavras soltas. Neste momento, a entrada é o documento técnico usado para construir a base. Isso é diferente da descrição de um projeto que vamos interpretar depois. Para que a informação documental possa ser consultada, precisamos transformar os caminhos extraídos em entidades e relações.

## 14 — Do caminho extraído às entidades e relações

A construção passa pelas cinco transformações mostradas aqui. Partimos da imagem, extraímos caminhos e consolidamos seus prefixos em uma árvore estruturada. Depois associamos código, descrição e origem usando a página e o texto documental. A curadoria e os mapeamentos explícitos ajustam os papéis semânticos e a organização das famílias antes de materializar o grafo. O RDF representa essas relações por triplas de sujeito, predicado e objeto [W3C, 2014].

O que muda de uma caixa para outra é o tipo de informação disponível. Na primeira, temos a imagem documental; na segunda, o caminho que foi identificado nela; na terceira, os caminhos já organizados em uma estrutura comum. Ao consolidar os caminhos, os prefixos compartilhados não precisam virar várias raízes independentes: os ramos são reunidos pela sequência dos seus rótulos. A curadoria e a integração atribuem os papéis usados na representação, e a última etapa entrega as entidades e relações consultáveis. Não se trata, portanto, de colocar a imagem no banco e esperar que ela se torne um grafo sem transformação intermediária.

A proveniência permite voltar à origem quando ela foi preservada, mas não elimina a necessidade de conferir a extração. O reúso desses recursos documentais é situado pela referência ao NeOn, sem reivindicar a adoção integral da metodologia [Suárez-Figueroa et al., 2015]. O resultado dessa construção é o recorte que vemos a seguir.

## 15 — Extração de atributos da descrição

Para acompanhar essa consulta, retomamos a mesma descrição apresentada no início. Os quatro pares são acabamento cromado, instalação de mesa, tipo lavatório e acionamento por sensor de presença [CAIXA, 2026]. Neste exemplo didático, o modelo interpreta a descrição diante das opções do grafo; não está reconstruindo a árvore documental.

É importante ler as duas tabelas com funções diferentes: uma mostra as opções oferecidas pelo grafo; a outra, os pares associados ao texto do exemplo. Ter um valor disponível na base não significa que ele esteja informado na entrada. O que liga uma tabela à outra é a evidência textual: cromada sustenta o acabamento, de mesa sustenta a instalação, e a menção ao sensor sustenta o acionamento. Assim, a saída que nos interessa não é uma descrição livre da torneira, mas pares que o programa possa usar na recuperação.

O modelo também não deve preencher uma aplicação que a entrada não declarou. As tabelas ilustram as opções e os pares usados na consulta, não uma nova resposta experimental do modelo. Com esses pares, podemos entender a recuperação dos candidatos.

## 16 — Filtrar o ramo; pontuar coincidências

Primeiro restringimos o ramo de componentes considerado; dentro dele, cada par de atributo e valor coincidente acrescenta um ponto. Os serviços mostrados diferem no acionamento: sensor, fechamento automático e alavanca [CAIXA, 2026]. Por isso, nesta ilustração, o primeiro coincide nos quatro pares e os outros dois em três. O atributo de aplicação do registro com alavanca é uma característica adicional cadastrada, não um quinto acerto extraído da entrada.

Vamos acompanhar o cálculo: os quatro pares consultados são os mesmos para os três candidatos do desenho. O candidato com sensor coincide também no acionamento e recebe quatro pontos; os outros deixam de coincidir nesse par e ficam com três. Esses quatro pontos não são uma probabilidade nem uma porcentagem de confiança do modelo: são a contagem de coincidências usada nesta ordenação. A pontuação permite ordenar coincidências; não exige que todo candidato coincida em todos os atributos.

Depois da união dos ramos e da deduplicação, aplicamos a ordenação e o corte global em k, o limite de candidatos oferecidos à seleção. Deduplicar aqui significa não ocupar várias posições da lista final com o mesmo código recuperado por caminhos diferentes. Essa lista ainda não é a resposta final do Entity Linking: ela será oferecida à seleção.

Se dois candidatos empatam na fronteira de dez, não devolvemos onze para preservar o empate. A ordenação global usa primeiro o escore decrescente, depois a quantidade de atributos correspondentes, a primeira posição de ramificação em que o código apareceu, o código como texto e a descrição. Os últimos critérios são desempates operacionais, não novas medidas de compatibilidade. A ordem do ramo é a primeira aparição do código, que não precisa ser a ocorrência de maior escore.

Como exemplo sintético, suponha nove candidatos com mais pontos e dois empatados, 100854 e 89714, no mesmo ramo e com a mesma quantidade de coincidências. A ordem textual coloca 100854 antes de 89714; não é comparação numérica dos códigos. Se 89714 apareceu em um ramo anterior, esse critério vem antes do código e pode mudar qual deles ocupa a décima posição. O corte é estrito em k e pode excluir uma alternativa correta empatada. Antes da união global, cada busca do backend ordena por escore, código e descrição; não devemos confundir essa ordem local com os critérios adicionais da união.

A etapa final usa essa lista, a descrição original e os metadados para pedir ao LLM até três serviços ou uma saída vazia. O maior escore não determina sozinho a resposta. A proposta limita a quantidade final; o comparador que veremos agora também filtra pertencimento à lista e duplicatas. Nenhum desses controles certifica compatibilidade técnica.

## 17 — Baseline: da busca híbrida à seleção

O comparador usa os mesmos serviços do catálogo, mas gera candidatos diretamente a partir de suas descrições. Na indexação, conserva a descrição oficial como texto de busca e os demais campos como metadados. A representação densa usa qwen3-embedding:0.6b [Qwen3-Embedding]. Nesse tipo de representação, o codificador transforma o texto em um vetor que permite comparar a consulta e os documentos por similaridade [Qwen3-Embedding]. A representação lexical usa Qdrant/bm25 por meio do FastEmbed [FastEmbed 0.8.0]. Nela, os termos ativos recebem pesos associados à frequência e ao comprimento do documento, preservando evidência lexical [FastEmbed 0.8.0]. Na consulta, há uma lista da busca densa e outra da lexical; a Reciprocal Rank Fusion, ou RRF, soma contribuições inversas à posição acrescida de uma constante, combinando as listas sem exigir escores na mesma escala [Cormack et al., 2009]. Depois vêm a deduplicação, o corte em k e a seleção pelo modelo. A diferença central é, portanto, como os candidatos são obtidos: interpretação guiada pelo grafo ou recuperação direta sobre descrições.

Neste desenho também há uma separação entre preparar a base e consultar a base. A parte superior prepara os registros dos serviços para a busca; a inferior começa com a nova descrição e a encaminha para as duas recuperações. Depois da fusão, ainda temos candidatos, não códigos já aprovados como resposta. A seleção pelo LLM continua presente, como na proposta: o que não aparece aqui é a sequência anterior de decisões sobre classe, grupo, caderno, componente e atributos. É por isso que esta comparação permite examinar duas formas de montar o contexto candidato antes da decisão final. Com as duas estratégias apresentadas, entramos na avaliação experimental.

## 18 — Dados de projetos públicos

As entradas vieram de três projetos públicos de referência: uma unidade básica de saúde, uma creche e um equipamento cultural. As sete fontes de planilhas produziram 813 descrições; a consolidação de duplicatas exatas resultou em 683 descrições únicas. O conjunto efetivamente avaliado contém 354 descrições com referência não vazia, envolvendo 332 códigos-alvo distintos. Ou seja, 354 é a quantidade de exemplos avaliados, e 332 a quantidade de códigos distintos nesses exemplos. Quantidade e origem são preservadas como metadados; os campos descritivos formam a entrada textual. As exclusões delimitam o benchmark: não estamos medindo a rejeição correta de todos os itens sem serviço compatível.

As três ilustrações à esquerda indicam de onde os dados vieram; as contagens à direita pertencem ao conjunto agregado dos projetos. As contagens mostradas não são valores individuais da unidade de saúde, da creche e do equipamento cultural. A leitura correta acompanha a sequência de preparação do conjunto e, só depois, distingue a quantidade de descrições da quantidade de códigos-alvo. Para interpretar os acertos, falta explicar como definimos a referência de cada descrição.

## 19 — Exemplos reais das planilhas

Aqui mostramos os registros antes de qualquer vinculação ao SINAPI. São recortes dos dois arquivos da UBS, na folha chamada Lista de Materiais. Mantivemos número, quantidade, unidade, arquivo e linhas de origem; nesta vista preparada, a descrição e o item já estão concatenados em uma única coluna. Não é a reprodução literal do layout da planilha completa.

Na parte hidrossanitária, a mesma descrição de tubo PVC aparece com três itens: 100 mm, 50 mm e 75 mm, e cada linha possui sua quantidade. Na parte elétrica, temos caixas de PVC e uma curva para eletroduto. O item concatenado especifica a variação do produto; não é um código SINAPI. Quantidade e unidade também não dizem qual serviço deve ser vinculado.

A preparação combina seção, subseção, descrição e item, omitindo campos vazios ou campos inteiros repetidos, consolida espaços e converte o texto para maiúsculas. Quantidade, unidade e origem continuam como metadados. O tubo de 100 mm da primeira linha reaparecerá no exemplo do padrão de referência: é o caso 0523, cuja descrição foi consolidada a partir de duas ocorrências com quantidades diferentes. Isso nos permite distinguir a linha original, a descrição consolidada e a anotação usada na avaliação.

## 20 — A referência é um conjunto de códigos aceitáveis

Essa referência foi conferida por mim, que sou engenheiro civil. Houve sugestões automáticas como auxílio de consulta, mas eu conferia os códigos usando o grafo e os documentos SINAPI. A sugestão não virava referência só porque o sistema a apresentou. Quando a descrição não permite distinguir alternativas compatíveis, a referência admite mais de um código. Por isso, a avaliação não exige arbitrariamente um único serviço em todos os casos. Não há uma segunda anotação independente documentada, o que deve ser considerado ao interpretar o estudo.

Aqui, referência não significa a própria saída do método que queremos avaliar. É o conjunto de códigos aceitos na conferência de domínio, contra o qual comparamos a resposta produzida. Essa distinção é importante: recuperar uma sugestão da IA e aceitá-la sem conferência não seria o procedimento de anotação que estou relatando. Com a referência definida, podemos fixar as condições em que os métodos foram comparados.

Na próxima tela, vamos abrir um registro real para separar a descrição de entrada dos campos anotados e dos códigos que compõem sua referência.

## 21 — Exemplo do padrão de referência

Este é um registro efetivo do conjunto de referência, e não uma resposta fabricada para ilustrar o modelo. O identificador 0523 liga a descrição consolidada ao seu registro de anotação. O texto informa tubo PVC, a conexão descrita como ponta-bolsa com virola e a dimensão de 100 mm, mas não especifica a posição de instalação.

O registro possui um único item em gold_items. Dentro dele, gold_classification reúne classe INHI, grupo funcional, caderno técnico e a lista com o componente normalizado TUBO. Mostramos os nomes do grupo e do caderno em forma legível; o arquivo mantém seus identificadores completos. O bloco gold_extraction contém o par DIMENSAO_NOMINAL=100 MM. Não estamos acrescentando atributos só porque eles aparecem nos serviços do catálogo.

O terceiro bloco, gold_disambiguation, contém três códigos aceitos pelo anotador. O serviço 89714 trata do ramal de descarga ou esgoto; 89800, da prumada de esgoto ou ventilação; e 89848, do subcoletor aéreo de esgoto [CAIXA, 2023]. As aplicações estão resumidas na tela para mostrar o que distingue as alternativas; o arquivo preserva as descrições oficiais. A descrição de entrada não resolve essa diferença de posição, e a anotação mantém as três alternativas. Isso é um conjunto de códigos aceitáveis para uma descrição, não três descrições e não uma exigência de selecionar todos os códigos.

Na avaliação de presença que apresentaremos, retornar pelo menos um código pertencente à referência já pode contar como acerto final. Os campos de referência são usados depois da geração das previsões, para conferir as saídas; não fornecemos esse gabarito ao método durante a inferência. Aqui estamos mostrando a anotação preservada, não afirmando que uma nova validação independente tenha sido realizada. Antes de fixar a comparação, apresento os modelos e as configurações que conseguimos documentar.

## 22 — Modelos e configuração experimental
O artigo informa exatamente quais modelos foram avaliados e apresenta uma razão para a escolha dos LLMs: usar modelos orientados a custo de provedores diferentes. São openai/gpt-5.4-nano e google/gemini-3.1-flash-lite. Isso não demonstra que sejam os melhores modelos possíveis para a tarefa; é a seleção adotada na avaliação.

Nas chamadas aos LLMs, o protocolo publicado usa temperatura zero e saídas estruturadas quando o modelo e o provedor oferecem esse suporte. Os registros experimentais acrescentam reasoning_effort igual a low. Não inferimos essa configuração a partir do cadastro padrão atual: usamos o valor preservado nos registros do experimento.

Na recuperação densa do comparador, o artigo identifica qwen3-embedding:0.6b. Os registros e o código documentam a execução via Ollama, dimensão configurada de 1.024 e coleção com similaridade de cosseno. Na parte lexical, o recurso é Qdrant/bm25 por meio de FastEmbed. A opção densa e o recurso lexical são os usados na baseline apresentada anteriormente. A documentação consultada do FastEmbed não comprova sua versão histórica instalada.

Não encontrei no artigo uma justificativa particular para selecionar esse Qwen ou esse BM25 em lugar de alternativas; explicar suas funções não equivale a inventar uma comparação que não foi feita. O artigo também não informa janela de contexto ou limite de tokens de saída, e os artefatos consultados não estabelecem um limite específico. Não substituímos essa lacuna por especificações atuais do provedor como se comprovassem a configuração histórica. A próxima tela fixa os limites de candidatos e de serviços finais usados na comparação.

## 23 — Configuração da avaliação experimental

Com os modelos apresentados, fixamos as condições da comparação entre as duas estratégias. Variamos o limite da lista candidata em cinco, dez e quinze, mas mantivemos em três o máximo de serviços finais. Essa é a distinção entre k minúsculo e K maiúsculo: um limita o que chega à seleção; o outro limita o que pode sair dela. As entradas e o universo de serviços são os mesmos, com temperatura zero e saídas estruturadas quando suportadas. Na proposta, as etapas anteriores à recuperação são reaproveitadas entre os valores de k. Os contadores representam o caminho atribuído a cada condição, não três execuções físicas independentes de todas as etapas. Avaliamos o Entity Linking na resposta final, a disponibilidade de candidatos e o comportamento das decisões intermediárias.

Para ler uma comparação entre os métodos, fixamos o modelo e o valor de k e observamos as duas estratégias nesse mesmo par de condições. Ao passar de cinco para quinze candidatos, aumentamos o que pode chegar à seleção, não o número máximo de respostas finais. Isso permite separar o limite da recuperação do limite da resposta, em vez de tratar os dois números como se fossem o mesmo parâmetro. Essas observações exigem medidas diferentes, que a próxima tela separa.

## 24 — Métricas da avaliação

*Percorrer a faixa superior, depois o diagnóstico da proposta e os quatro indicadores inferiores.*

Antes dos resultados, esta tela organiza o que será medido. Na faixa superior, distinguimos duas saídas: a lista de serviços candidatos e a seleção final do LLM. O conjunto de referência é o gabarito usado para conferir essas saídas depois da predição; ele não é fornecido ao método para gerar a resposta.

Candidate Recall@k recebe um acerto quando ao menos um código aceitável aparece entre os até k candidatos entregues à seleção. Hit@3 recebe um acerto quando ao menos um aparece entre os até três serviços finais. Nos gráficos seguintes, mostramos o percentual de descrições com acerto segundo cada regra. Não estamos medindo a fração de todos os códigos aceitáveis recuperados. Uma descrição com várias alternativas aceitáveis já conta acerto se uma delas estiver presente.

No exemplo didático, A é o único código aceitável. A lista candidata contém A, B e C, mas a resposta final contém somente B: portanto, houve acerto na recuperação e erro final. Se a resposta contivesse A e B, Hit@3 já contaria acerto, embora B continuasse indevido; Hit@3 não certifica que todas as opções retornadas sejam corretas. Saídas finais vazias ou não resolvidas contam como erro. As letras ilustram a regra; não são códigos SINAPI reais nem uma condição experimental com k igual a três.

A faixa intermediária apresenta diagnósticos exclusivos da proposta. Nos grupos funcionais, cadernos e componentes, o Hit verifica se a saída da etapa preservou ao menos uma alternativa compatível com a referência. Já as classes SINAPI e os pares de atributo e valor são avaliados com F1. Precisão mede a proporção de previsões corretas entre as produzidas; revocação mede a proporção dos elementos esperados que foram recuperados; F1 combina as duas pela média harmônica [Manning et al., 2008]. Assim, previsões indevidas e elementos esperados ausentes afetam essa medida. No avaliador, o F1 é calculado por descrição e depois recebe média, separadamente para cada saída; não juntamos classes e atributos em uma única pontuação. Os subconjuntos e seus denominadores aparecerão junto dos resultados.

Por fim, a faixa inferior prepara os indicadores operacionais. Token é uma unidade de texto processada pelo modelo e pode corresponder a parte de uma palavra [Google, Gemini API, s.d.]. Saídas vazias contam os casos sem código final. Chamadas representam a média de chamadas ao LLM por descrição; tokens representam a média de tokens por descrição, mostrada em milhares. A razão divide os tokens da proposta pelos tokens do comparador híbrido, sob a mesma condição. Esses indicadores permitem ler o consumo ao lado da qualidade da vinculação, sem confundir tokens com preço ou tempo de execução. Com esse mapa em mente, começo pelo resultado final, medido por Hit@3.

## 25 — Hit@3 maior nos seis pares observados

A proposta teve Hit@3 maior nas seis comparações entre métodos sob o mesmo modelo e k. Na condição destacada, Gemini com quinze candidatos, foram 342 acertos em 354 descrições: 96,61%, contra 82,49% do comparador. A diferença é de 14,12 pontos percentuais. O maior ganho observado foi de 32,77 pontos, com Gemini e cinco candidatos. Isso responde à pergunta no recorte avaliado, mas não significa que isolamos o efeito da ontologia sozinha: comparamos sistemas completos.

O gráfico deve ser lido em pares de barras: uma é da proposta com grafo e a outra do comparador, mantendo modelo e k. Um acerto aqui significa que a saída final incluiu ao menos um código aceitável, e não que todos os códigos devolvidos foram corretos. A mesma regra é aplicada aos dois métodos, o que permite interpretar a diferença apresentada sem mudar o significado da medida entre eles.

Para relembrar a conta destacada, dividimos os 342 acertos pelas 354 descrições avaliadas e expressamos o resultado em porcentagem. O ganho de 14,12 pontos percentuais vem de subtrair 82,49 de 96,61; não é uma estimativa de redução de custo nem uma taxa de acerto de cada código individual devolvido. O que observamos foi mais descrições com pelo menos um alvo aceitável na saída final, nessa comparação entre sistemas completos. Para entender de onde pode vir uma perda entre etapas, vamos voltar um passo e observar a recuperação.

## 26 — Recuperação: Candidate Recall@k

Na mesma condição destacada, a proposta disponibilizou ao menos um alvo em 345 das 354 descrições: 97,46%, contra 83,05% no comparador. O resultado final anterior correspondia a 342 acertos. A diferença entre essas contagens mostra por que disponibilidade e seleção não são a mesma medida, mas sozinha não identifica quais descrições foram perdidas. É preciso examinar os registros de cada caso e os controles de pertencimento da saída à lista.

Aqui estamos parando a execução conceitualmente antes da escolha final: olhamos a lista que chegou ao LLM, e não os códigos que ele devolveu. Ter um alvo disponível nessa lista é uma condição diferente de selecioná-lo. Os totais de 345 e 342 correspondem a esses dois exames; não vou transformar a diferença dos totais em um diagnóstico individual sem conferir as descrições e suas saídas. Além da recuperação, o método com grafo produz decisões intermediárias que também podemos confrontar com a referência.

## 27 — Resultados por etapa

Esta tabela compara as quatro etapas iniciais da proposta nos dois modelos, com 354 descrições por modelo. Os valores são iguais em k cinco, dez e quinze para cada modelo; por isso, apresentamos uma coluna para GPT e outra para Gemini. As decisões anteriores à recuperação são reutilizadas ao variar k, sem repetir essas etapas para cada limite de candidatos.

Na classe, o F1 foi 98,87% para GPT e 99,72% para Gemini. Nos grupos funcionais, os Hits foram 93,79% e 98,87%; na documentação, 90,68% e 97,74%; no componente normalizado, 92,09% e 98,31%, respectivamente. Aqui, componente significa a família normalizada usada no método. O Hit verifica se a saída da etapa contém ao menos uma alternativa compatível com a referência; opções adicionais incorretas não anulam esse acerto. O F1 da lista de classes também considera previsões indevidas e classes esperadas ausentes, portanto não é uma medida apenas da primeira opção.

São avaliações de saídas distintas, cada uma confrontada com sua referência. Não devemos multiplicar esses percentuais como etapas cumulativas de um único funil, nem concluir que um percentual maior de componente recuperou um caminho perdido na documentação. A próxima tabela examina os pares de atributos extraídos nos mesmos modelos e nos três valores de k.

## 28 — Extração de atributos: F1

A tabela apresenta os seis resultados: dois modelos, cada um com k cinco, dez e quinze. O F1 é calculado por descrição e depois recebe média. A coluna geral considera as 348 descrições com algum atributo na referência; as seis descrições sem atributos anotados não entram nessa média.

Para GPT, os F1 gerais são 78,50%, 79,07% e 78,78%, nessa ordem de k. Para Gemini, são 91,61%, 91,32% e 91,32%. O avaliador compara os pares de atributo e valor previstos com os anotados, considerando pares corretos, previstos indevidamente e esperados que não foram recuperados.

A coluna condicional usa somente os casos em que a primeira opção de componente está correta: 277 descrições para GPT e 325 para Gemini. Nesse subconjunto, GPT tem F1 de 84,90% nos três valores de k; Gemini tem 93,53%, 93,22% e 93,22%. Esses subconjuntos diferem entre os modelos, portanto os percentuais condicionais não são calculados sobre exatamente as mesmas descrições. Também não representam uma intervenção em que corrigimos o componente e repetimos o restante da execução; a diferença não demonstra um efeito causal dessa correção.

A variação de alguns F1 com k não significa que o modelo repetiu a extração de atributos. O resultado avaliado usa um campo resumido de atributos, cujo ramo representativo pode mudar com os candidatos recuperados, mesmo com as extrações anteriores reutilizadas. Depois desses diagnósticos, vamos observar as saídas sem código final.

## 29 — Saídas finais vazias

A tabela mostra as contagens de descrições sem código final em todas as condições. A proposta teve menos saídas vazias nos seis pares comparados. Isso complementa os resultados de Hit, mas não deve ser lido como capacidade demonstrada de rejeitar itens incompatíveis: todos os 354 exemplos avaliados têm ao menos um código aceitável na referência. Uma saída vazia indica ausência de resposta final para um caso do benchmark; a contagem isolada não revela em que etapa a alternativa foi perdida.

Não devemos confundir deixar de responder com responder corretamente. Um método pode produzir um código e ainda errar a vinculação, se nenhum código retornado pertencer à referência. Por isso, esta tabela não substitui o Hit: ela descreve um tipo de ausência de resposta, enquanto o Hit verifica a presença de uma resposta aceitável. Para localizar em que ponto um alvo deixou de estar disponível, usamos os registros intermediários.

## 30 — Diagnóstico: dificuldades e local da perda
Esta tela não apresenta outra execução da pipeline. Sua função é interpretar os resultados: o que os registros intermediários permitem investigar quando a resposta final está errada? O artigo relata descrições pouco específicas, atributos ausentes ou divergentes, confusões de caderno ou componente e ambiguidades entre serviços tecnicamente semelhantes. Essas categorias descrevem dificuldades discutidas no estudo; não estamos apresentando frequências por motivo nem uma classificação causal independente de cada erro.

A tabela separa três situações. Na primeira, as escolhas de classe, grupo, caderno ou componente já não preservam uma alternativa compatível com a referência. Devemos então examinar o encaminhamento e suas opções; não esperar que a seleção final recupere um serviço fora do contexto que recebeu.

Na segunda, o alvo não aparece na lista de candidatos entregue ao LLM. É preciso conferir os atributos, a consulta, a expansão dos componentes, a ordenação e o corte. Os atributos contribuem para a pontuação, e não funcionam como uma exigência de correspondência de todos os pares; por isso, uma divergência pode deslocar o alvo no ranking sem eliminá-lo diretamente por um filtro conjuntivo. O empate na fronteira de k também pode ser relevante nessa investigação.

Na terceira, ao menos um código aceitável estava na lista, mas nenhum foi selecionado na resposta. A perda está então na seleção final ou em seu tratamento, e não na indisponibilidade de candidato. Para localizar o primeiro ponto de perda, confrontamos as saídas de cada caso com todas as alternativas aceitáveis da referência, não apenas as médias de etapas.

Localizar essa perda não explica automaticamente por que o modelo tomou a decisão nem revela seu raciocínio interno. Também há limites do registro: por ramificação, fica preservada a última consulta expandida, não necessariamente todas as expansões. O foco é tornar o comportamento examinável. Essa capacidade de diagnóstico acompanha o consumo adicional que veremos a seguir.

## 31 — Consumo: chamadas e tokens

O ganho de Hit veio acompanhado de mais chamadas e tokens. O comparador utiliza uma chamada por descrição; na proposta, as médias foram 6,31 com GPT e 6,35 com Gemini. As razões de tokens variaram de 2,49 a 5,66 vezes; na condição Gemini com quinze candidatos, foram 2,64 vezes. A contabilização atribui ao caminho as etapas compartilhadas entre valores de k. Esses números descrevem uso de modelo, não um preço monetário nem uma medida de latência.

Na tabela, cada linha mantém o mesmo modelo e o mesmo k para comparar as duas estratégias. A razão é o consumo de tokens da proposta dividido pelo do comparador: 2,64 vezes significa que, nessa condição, a proposta usou 2,64 vezes o volume de tokens do comparador. Os valores de tokens e as razões são os reportados no artigo; como os volumes aparecem arredondados em milhares, a divisão dos valores visíveis serve apenas como uma conferência aproximada.

Também não devemos ler as sete etapas do diagrama como sete chamadas obrigatórias ao LLM: a recuperação é feita no grafo, e os contadores registram as chamadas efetivamente atribuídas ao caminho. As médias de chamadas não significam que toda descrição percorreu um número fracionário de chamadas. Assim, a comparação precisa considerar conjuntamente qualidade da vinculação e consumo, em vez de apresentar somente o melhor percentual. Isso nos leva ao que concluímos e ao que ainda queremos investigar.

Com os resultados de qualidade e consumo apresentados, podemos sintetizar a contribuição e a conclusão do trabalho.

## 32 — Conclusões do trabalho

A contribuição do trabalho é organizar a identificação de serviços SINAPI como um problema de Entity Linking: a descrição de entrada deve ser vinculada a registros identificáveis do catálogo, e não apenas classificada de forma geral. O grafo representa serviços, documentação, componentes e atributos; o LLM interpreta a descrição diante das opções oferecidas e seleciona serviços. O registro das saídas intermediárias permite confrontar as etapas com a referência e localizar perdas. Isso não significa acesso ao raciocínio interno do modelo.

A evidência comparativa foi favorável à proposta nos seis pares de modelo e limite de candidatos avaliados. Destacamos Gemini 3.1 Flash Lite com quinze candidatos:342 das 354 descrições tiveram ao menos um código aceitável entre as saídas finais, ou 96,61%, contra 82,49% no comparador híbrido. A diferença nesse par é de 14,12 pontos percentuais. O alcance dessa conclusão é o recorte de instalações hidrossanitárias e elétricas e o benchmark com referência não vazia; não estamos demonstrando o mesmo resultado para todas as classes SINAPI ou todas as descrições de projeto.

A contrapartida é o consumo. A proposta fez mais chamadas e usou entre 2,49 e 5,66 vezes os tokens do comparador nos seis pares. Portanto, a conclusão não é que o grafo resolveu o problema sem custo adicional, mas que a estratégia completa apresentou maior Hit@3 com mais uso de modelo nas condições avaliadas. Como comparamos sistemas completos, o experimento não isola causalmente quanto do ganho pertence à ontologia, aos prompts ou a outra etapa. A partir desse alcance, apresentamos as próximas investigações.

## 33 — Próximas investigações

A continuidade que destacamos aqui tem três direções. A primeira é ampliar as classes SINAPI representadas no grafo. A segunda é avaliar descrições narrativas mais longas, porque nosso benchmark é formado por descrições provenientes de planilhas. Esse cenário ainda precisa ser investigado; os resultados mostrados não demonstram uma vantagem em documentos narrativos.

A terceira é executar a comparação com outros LLMs, observando tanto a qualidade da vinculação quanto o consumo de modelo sob condições equivalentes. São novas avaliações propostas, não resultados já obtidos. Com isso, encerro a apresentação e fico à disposição para perguntas.

## 34 — Obrigado!

Obrigado pela atenção. O endereço e o QR code levam ao repositório com o código e os dados do estudo. Fico à disposição para perguntas.

## 35 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

*Capa de retorno. Manter na tela durante as perguntas; não repetir a abertura.*

## 36 — Referências: domínio e vinculação

*Referências para consulta; sem fala programada.*

## 37 — Referências: trabalhos relacionados

*Referências para consulta; sem fala programada.*

## 38 — Referências: representação

*Referências para consulta; sem fala programada.*

## 39 — Referências: recuperação e código

*Referências para consulta; sem fala programada.*
