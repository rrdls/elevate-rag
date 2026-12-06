# Tela 04 — O alvo é um serviço, não apenas um material

O SINAPI é o Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Vamos acompanhar um tubo PVC para esgoto, de dimensão nominal de 100 milímetros. No exemplo, a composição 89714 é o registro do serviço de fornecimento e instalação do tubo em uma condição específica [CAIXA, 2023]. Portanto, nosso alvo não é o material isolado. O desenho destaca o tubo; os demais elementos de uma instalação são contexto, não insumos que estamos atribuindo a essa composição.

# Tela 07 — Pergunta e contribuições

Nossa pergunta compara duas estratégias completas para a mesma tarefa: decisões intermediárias guiadas pelo grafo ou recuperação textual híbrida, ambas seguidas de desambiguação pelo modelo. No comparador, híbrida significa combinar representações numéricas dos textos e coincidências de termos [Qwen3-Embedding; FastEmbed 0.8.0]; vamos detalhar sua representação e fusão no bloco do comparador híbrido. A contribuição tem três partes: construir a representação SINAPI, utilizá-la operacionalmente na vinculação e avaliar o resultado junto com os pontos de perda das alternativas aceitáveis. A comparação não foi desenhada para isolar o efeito causal da ontologia sozinha. Antes de explicar nossa solução, situaremos duas linhas de trabalhos: textos de custos e uso de grafos com modelos de linguagem.

# Tela 08 — Trabalhos com textos de custos

Gatto e colaboradores tratam classificação de descrições de custos em uma taxonomia de três níveis e extração de informações para uma base de dados [Gatto et al., 2025]. Sousa e colaboradores apresentam tarefas de contratos públicos portugueses rotuladas para classificação multirrótulo, com ampliação do treinamento por dados sintéticos [Sousa et al., 2025]. No nosso método, categorias são decisões intermediárias; o destino pretendido é o serviço codificado. Essa comparação situa tarefas e saídas, sem declarar que todo trabalho anterior se limita a classificar. Passamos agora da análise de textos de custos ao uso de grafos e modelos de linguagem.

# Tela 11 — A ontologia organiza o que será consultado

Nossa representação distingue tipos de entidade e propriedades. Partimos do serviço, à esquerda: ele se liga ao componente original, ao caderno técnico e ao valor de um atributo. Na parte superior, o componente original se liga à família normalizada, que reúne alternativas usadas nas consultas. Caderno é a unidade de documentação técnica; família é o agrupamento de componentes do nosso grafo. A lista abaixo inclui também classe SINAPI e grupo funcional, usados para organizar o roteamento, mas omitidos desta projeção. Classe SINAPI, como INHI ou INEL, é uma categoria do catálogo; não é sinônimo de tipo ontológico, como Serviço ou Componente. TBox designa a terminologia, e ABox, as asserções sobre instâncias [Herman, 2005]. A próxima tela preenche este esquema com um serviço concreto. Não alegamos que um raciocinador demonstre toda compatibilidade técnica: usaremos escolhas e consultas sobre relações registradas.

# Tela 12 — Um serviço concreto no grafo

RDF representa relações por triplas de sujeito, predicado e objeto [W3C, 2014]. Neste subgrafo, o serviço 89714 é um recurso ligado ao caderno, ao componente original e ao recurso que representa a dimensão nominal. Seu código textual é um literal identificador, não uma segunda entidade de serviço. O componente original se liga à família TUBO; selecionar essa família permitirá recuperar os originais sem declará-los iguais. Vimos o serviço já representado; agora vamos voltar ao documento de origem e acompanhar sua construção.

# Tela 14 — Do caminho extraído às entidades e relações

```text
01
Imagem
Imagem → caminho com rótulos e classes semânticas.
02
Caminho
Prefixos comuns → árvore estruturada.
03
Código e origem
Página e texto → código, descrição e origem.
04
Curadoria
Curadoria e mapeamentos → componentes, atributos e famílias.
05
RDF
RDF materializado; proveniência preservada quando disponível.
Proveniência permite localizar a origem; não garante extração perfeita.
Reúso de recursos não ontológicos em NeOn [Suárez-Figueroa et al., 2015].
```

Vamos acompanhar as cinco etapas da construção, da imagem ao RDF. O extrator pede rótulos e papéis semânticos para os níveis do caminho. Caminhos com prefixos textuais comuns são reunidos; o texto da página é usado para associar código e descrição à folha correspondente. Configurações e mapeamentos do projeto organizam grupos funcionais, aplicam ajustes de classificação declarados e relacionam componentes originais a famílias normalizadas antes da materialização RDF. A proveniência permite localizar a origem, mas não comprova fidelidade documental ou curadoria integral. A referência a NeOn situa o reúso de recursos não ontológicos na construção de ontologias [Suárez-Figueroa et al., 2015]; não significa adoção integral dessa metodologia. A seguir, veremos uma correspondência concreta entre caminho e relações.

# Tela 15 — Do caminho do tubo às triplas

```text
Caminho documental → papéis semânticos → relações do serviço.
CAMINHO DA COMPOSIÇÃO 89714
Tubo PVC série normal
instalado em ramal
100 MM
Adaptado de CAIXA (2023).
RELAÇÕES ARMAZENADAS NO GRAFO DO ESTUDO
Serviço 89714
COMPONENTE
Tubo instalado em ramal
Serviço 89714
DIMENSAO_NOMINAL
Recurso 100 MM
Rótulos abreviados. Código associado à composição, não inferido da folha.
Código associado à composição; não inferido apenas do valor 100.
Correspondência didática com o grafo do estudo, não nova execução do extrator.
```

À esquerda está o caminho: componente instalado em ramal e dimensão de 100 milímetros [CAIXA, 2023]. À direita estão as duas relações armazenadas no grafo do estudo. O serviço 89714 aponta para o recurso do componente pela propriedade COMPONENTE e para o recurso de valor pela propriedade DIMENSAO_NOMINAL. Os rótulos do caminho orientam esses papéis; o código vem da associação à composição na página, não é inferido apenas do número 100. Esta ponte é didática e não representa uma nova execução do extrator. Depois de entender a transformação, podemos dimensionar o recorte construído.

# Tela 22 — Filtrar o ramo; pontuar coincidências

```text
Mesmo ramo: caderno de iluminação · componente original · grupo funcional informado.
Pedido ilustrativo: EMBUTIR · QUADRADA · LED · 18 W.
Serviço
Fixação
Formato
Tipo
Potência
Pontos
103787
EMBUTIR
QUADRADA
LED
18 W
4
103784
SOBREPOR
QUADRADA
LED
18 W
3
103786
EMBUTIR
QUADRADA
LED
12 W
3
Um predicado com valor coincidente soma um ponto; zero também é permitido.
Pontuar não é exigir todos os pares nem certificar compatibilidade técnica.
Unir ramos → deduplicar códigos → ordenar → até k candidatos.
Serviços do grafo derivados de [CAIXA, 2024]; cálculo didático, não ranking integral ou execução do modelo.
Coincide
Coincide
Coincide
Coincide
Difere
Coincide
Coincide
Coincide
Coincide
Coincide
Coincide
Difere
```

A consulta ao grafo delimita os serviços pelo caderno, pelos componentes originais e pelo grupo funcional quando informado. Dentro desse ramo, cada predicado com valor coincidente soma um ponto; pontuação zero também é permitida. Vamos ler a tabela por linha: 103787 coincide nos quatro atributos; 103784 difere na fixação; 103786 difere na potência [CAIXA, 2024]. O cálculo didático resulta em quatro, três e três pontos. A tabela não é o ranking integral de uma consulta nem uma nova execução do modelo. Os serviços com divergências continuam candidatos pontuados, pois a regra não exige coincidência de todos os pares. A consulta local ordena por pontuação decrescente, código e descrição. Agora falta reunir as listas das ramificações.

# Tela 23 — Das ramificações à lista candidata

```text
Exemplo sintético de consolidação; A, B e C são identificadores didáticos.
Ramo 1
A
4 pontos
B
3 pontos
Ramo 2
A
2 pontos
C
3 pontos
UNIR · DEDUPLICAR · ORDENAR
A conserva 4 pontos
1º
A
4 pontos
2º
B
3 pontos
3º
C
3 pontos
k = 2 → seguem A e B
No empate B/C, estipulamos igual quantidade de pares coincidentes; prevalece a primeira ramificação associada ao código.
Ordem global: pontuação ↓ · pares coincidentes ↓ · ordem do ramo · código · descrição.
k limita candidatos; a seleção final usa outro limite, K = 3.
```

Cada ramificação pode produzir candidatos. Neste exemplo sintético, o ramo um oferece A com quatro pontos e B com três; o ramo dois oferece novamente A, agora com dois pontos, e C com três. Ao unir as listas, conservamos por código uma ocorrência de maior pontuação: A fica com quatro. A ordenação global considera pontuação decrescente, quantidade decrescente de pares coincidentes, ordem da primeira ramificação associada ao código e, depois, código e descrição. Para ilustrar o empate entre B e C, estipulamos a mesma quantidade de pares coincidentes; B vem primeiro pela ordem do ramo. Com o corte didático k igual a dois, A e B seguem para a seleção. As letras e o limite dois explicam a operação; não são códigos SINAPI nem uma condição experimental publicada. Depois desta ilustração, retomamos o tubo para explicar a seleção final.

# Tela 24 — Selecionar da lista: instrução e verificação

```text
Retomando o tubo PVC para esgoto · 100 mm
Até k candidatos
89714
89800
89848
…
Modelo
Descrição + candidatos
+ metadados dos serviços
Até K = 3
Pedido de cópia
ou saída vazia
Estrutura válida não garante código pertencente à lista.
A proposta instrui cópia; o baseline também filtra os códigos recebidos.
```

Retomamos o tubo de 100 milímetros. Na desambiguação, o modelo recebe a descrição e a lista de candidatos com os metadados dos serviços, como componente, atributos e documentação; não são apenas os campos de origem da planilha. A instrução pede copiar até três códigos e descrições dessa lista, ou retornar vazio. Na implementação da proposta, a recepção limita a quantidade, mas não confere explicitamente se todo código devolvido pertence aos candidatos. O baseline possui essa conferência de pertencimento e reconstrói as descrições a partir dos candidatos. Essa fronteira precisa ficar clara: formato estruturado e pedido de cópia não demonstram validade técnica nem impossibilidade de um código indevido.

# Tela 25 — O percurso completo do exemplo

Agora podemos percorrer o exemplo inteiro sem saltar operações. A descrição orienta escolhas em opções do grafo; o par caderno e família define o contexto dos atributos; a família é expandida; e a consulta produz candidatos ordenados. A ausência da posição de instalação explica por que ilustramos alternativas de ramal, prumada e subcoletor aéreo, associadas aos códigos 89714, 89800 e 89848 [CAIXA, 2023]. O modelo ainda precisa selecionar entre os candidatos recebidos. Esse percurso é uma explicação didática do mecanismo, não um trace novo ou uma promessa de que toda execução devolva essas três alternativas. A seguir, veremos a outra estratégia: recuperar candidatos por busca textual híbrida antes da seleção.

# Tela 28 — Do texto ao embedding

```text
Embedding: representação numérica do texto produzida pelo codificador [Qwen3-Embedding].
Um texto
Entrada ou descrição
oficial do serviço
Texto
EOS
Codificador
qwen3-embedding:0.6b
Última camada:
representação de EOS
SAÍDA
Um vetor por texto
[ v1 · v2 · … · vn ]
Coordenadas numéricas
Na família Qwen3 Embedding: texto + marcador EOS → última camada → vetor do marcador EOS [Qwen3-Embedding].
EOS: marcador de fim acrescentado à sequência [Qwen3-Embedding].
Esquema da representação; nenhum vetor observado do benchmark é mostrado.
```

Um embedding é uma representação numérica produzida pelo codificador a partir do texto [Qwen3-Embedding]. No comparador, usamos qwen3-embedding:0.6b para representar tanto a entrada quanto as descrições dos serviços. Vamos acompanhar o esquema: na arquitetura publicada da família Qwen3 Embedding, acrescenta-se ao texto um marcador de fim, chamado EOS, e lê-se seu vetor interno na última camada [Qwen3-Embedding]. Essa representação é calculada no contexto do texto precedente [Qwen3-Embedding]. Estamos explicando de onde vem a saída do codificador, sem mostrar um vetor observado deste benchmark. A próxima tela explica como comparar dois vetores.

# Tela 29 — Comparar vetores pela similaridade

```text
DOIS VETORES SINTÉTICOS
‖u‖ = 1 · ‖v‖ = 1
COMPARAR VETORES NÃO NULOS
cos(u,v) = Σi uivi / (||u|| ||v||)
Cosseno: produto interno normalizado [Manning et al., 2008].
Para vetores não nulos, usamos a norma ‖u‖ = √(Σᵢ uᵢ²), o comprimento euclidiano [Manning et al., 2008].
EXEMPLO NUMÉRICO SINTÉTICO
u = (1; 0); v = (0,8; 0,6)
(1 × 0,8 + 0 × 0,6) / (1 × 1)
0,8
Números estipulados para explicar a conta, não saída medida do codificador.
Similaridade ordena aproximações; não certifica compatibilidade técnica.
u = (1; 0)
v = (0,8; 0,6)
Vetores unitários sintéticos u igual a um zero e v igual a zero vírgula oito zero vírgula seis
```

A similaridade de cosseno divide o produto interno pelo produto dos comprimentos euclidianos dos vetores, para vetores não nulos [Manning et al., 2008]. O produto interno soma os produtos das coordenadas correspondentes; a norma é a raiz da soma dos quadrados das coordenadas [Manning et al., 2008]. No exemplo sintético, estipulamos u igual a um e zero, e v igual a zero vírgula oito e zero vírgula seis: as duas normas valem um, e a conta resulta em zero vírgula oito. Não são embeddings medidos do codificador. Esse valor ilustra uma medida de similaridade, não um certificado de compatibilidade técnica. A busca lexical, apresentada a seguir, usa outra representação.

# Tela 30 — Busca lexical: representar os termos

```text
Termos preparados → índices e valores esparsos [FastEmbed 0.8.0].
PREPARAR E IDENTIFICAR
SIFÃO → SIFAO
Remoção de diacríticos no código próprio
Limpeza, minúsculas e separação de termos na dependência inspecionada [FastEmbed 0.8.0].
termo → chave inteira
Índice real: abs(mmh3.hash(termo)); chave inteira, não coordenada semântica aprendida [FastEmbed 0.8.0].
FORMA ESPARSA · EXEMPLO DIDÁTICO
“tubo pvc 100”
Vocabulário: tubo · pvc · 100 · 75
Frequências
(1, 1, 1, 0)
Índices presentes
[0, 1, 2]
Valores
[1, 1, 1]
Índices pequenos e frequências são didáticos, não hashes reais nem pesos de recuperação.
Guardar apenas as posições presentes e seus valores.
```

Na busca lexical, comparamos termos preparados. No código próprio inspecionado, retiramos marcas diacríticas da consulta: SIFÃO torna-se SIFAO. Na dependência FastEmbed inspecionada, a preparação limpa caracteres, converte para minúsculas e separa termos [FastEmbed 0.8.0]. O índice de cada termo é obtido por abs(mmh3.hash(termo)), uma transformação determinística em inteiro, não uma coordenada semântica aprendida [FastEmbed 0.8.0]. À direita, usamos índices pequenos apenas para ilustrar a forma esparsa: no vocabulário tubo, pvc, 100 e 75, o texto tubo pvc 100 tem frequências um, um, um e zero. Guardamos as três posições presentes e seus valores. São frequências didáticas, não hashes reais nem os pesos de recuperação que explicaremos nas próximas telas. A próxima tela explica a ponderação documental.

# Tela 31 — Repetição e comprimento no peso documental

```text
BM25: frequência de termos, comprimento documental e raridade na coleção [FastEmbed 0.8.0].
PARCELA DOCUMENTAL · FASTEMBED 0.8.0
w = f(a+1) / [f+a(1−b+bL/L0)]
f: ocorrências; L: número de termos; a: saturação; b: ajuste pelo comprimento; L₀: comprimento de referência [FastEmbed 0.8.0].
EXEMPLO SINTÉTICO · a = 1,2 · L = L₀
1 ocorrência
1
2 ocorrências
1,375
Dobrar ocorrências ≠ dobrar peso
Repetir o termo aumenta o peso menos que linearmente neste exemplo.
Parcela documental inspecionada; não é a pontuação histórica completa.
```

BM25 combina frequência de termos, ajuste pelo comprimento do documento e raridade dos termos na coleção [FastEmbed 0.8.0]. Nesta tela, isolamos a parcela documental implementada na dependência: f conta ocorrências, L conta os termos preparados, a controla a saturação, b o ajuste pelo comprimento e L₀ é o comprimento de referência [FastEmbed 0.8.0]. No exemplo sintético, fixamos a em 1,2 e L igual a L₀. Uma ocorrência produz peso um; duas produzem 1,375. A repetição aumenta o peso menos que o dobro. Essa conta não inclui ainda a raridade do termo na coleção e não representa a configuração histórica completa do servidor.

# Tela 32 — Da coincidência dos termos à pontuação

```text
Consulta: termos únicos com peso 1 [FastEmbed 0.8.0].
TERMOS COINCIDENTES
Peso documental × IDF
Pontuação documentada: somar contribuições dos termos coincidentes, com parcela documental e IDF [FastEmbed 0.8.0].
IDF: frequência inversa de documentos; maior peso para termos presentes em menos documentos [Manning et al., 2008].
EXEMPLO DIDÁTICO · MANNING ET AL., 2008
IDF = log10(N/df)
N = total de documentos
df = documentos com o termo
N = 100
df = 10
IDF = 1
df = 100
IDF = 0
O construtor local não declara o modificador IDF; sua ativação histórica não está comprovada.
A definição didática não é uma afirmação sobre a fórmula histórica do Qdrant.
```

A consulta usa índices de termos únicos com peso um [FastEmbed 0.8.0]. Na pontuação documentada pela dependência, as contribuições dos termos coincidentes combinam o peso documental e um fator IDF calculado no servidor [FastEmbed 0.8.0]. IDF é a frequência inversa de documentos; ela dá maior peso a termos presentes em menos documentos da coleção [Manning et al., 2008]. Para ilustrar essa definição, usamos logaritmo decimal de N dividido por df: N é o total de documentos e df conta os documentos que contêm o termo [Manning et al., 2008]. Estipulamos cem documentos: presença em dez dá um; presença em todos dá zero. Essa conta explica o conceito, não a fórmula histórica do Qdrant. O construtor local não declara esse modificador; por isso, não afirmamos que ele esteve ativo nos experimentos. Com as duas representações explicadas, podemos combinar suas listas por posições.

# Tela 33 — Combinar posições, depois desambiguar

A fusão por posições recíprocas, ou RRF, soma contribuições que diminuem quando um item aparece mais abaixo em cada ordenação [Cormack et al., 2009]. Ela usa posições, sem somar diretamente cosseno e pontuação lexical [Cormack et al., 2009]. Vamos acompanhar B no exemplo: ele está em segundo na lista densa e em primeiro na lexical. Com a constante didática sessenta, somamos um sobre sessenta e dois e um sobre sessenta e um, obtendo aproximadamente 0,03252. Repetindo a conta para A e C, a ordem fundida é B, A, C. A constante é ilustrativa, não uma configuração histórica declarada. Na implementação inspecionada, a fusão é solicitada ao Qdrant; depois são preservados até k códigos distintos para a seleção pelo modelo. Agora que conhecemos as duas estratégias, vamos aos dados usados para compará-las.

# Tela 34 — Das planilhas ao benchmark

O conjunto foi formado a partir de três projetos públicos: uma Unidade Básica de Saúde, ou UBS, Porte I, uma creche pré-escola Tipo 1 e um CEU da Cultura. Sete fontes de planilhas produziram 813 descrições; a consolidação de duplicatas exatas, preservando proveniência, resultou em 683 descrições únicas. A avaliação publicada utiliza 354 entradas anotadas com ao menos um serviço aceitável, abrangendo 332 códigos-alvo distintos. Linhas fora do recorte, genéricas, administrativas, sem evidência suficiente ou sem item compatível não integram esse benchmark. Logo, seus resultados não medem rejeição correta em todas as entradas excluídas.

# Tela 36 — O protocolo distingue k de K

```text
ESTRATÉGIAS
2
Grafo + modelo
Híbrido + modelo
MODELOS
2
GPT-5.4 nano
Gemini 3.1 Flash Lite
CANDIDATOS
k
5 · 10 · 15
SAÍDAS FINAIS
K
até 3
Etapas anteriores à recuperação são reutilizadas entre valores de k.
Mesmas entradas, universo e limite final; núcleo de instruções comum, com pós-controles diferentes.
```

Comparamos duas estratégias com dois modelos, GPT-5.4 nano e Gemini 3.1 Flash Lite, usando três limites de candidatos: cinco, dez e quinze. O k minúsculo limita a lista oferecida à decisão; o K maiúsculo limita a resposta final a três serviços. As estratégias usam as mesmas entradas e o mesmo universo de serviços. Na proposta, as etapas anteriores à recuperação são executadas por modelo e descrição e reaproveitadas ao variar k. Portanto, cada condição representa um caminho atribuído; não devemos somar o trabalho compartilhado como se tivesse sido executado de novo. A próxima tela detalha as regras de tratamento e as diferenças dos controles.

# Tela 37 — Regras de execução e de comparação

```text
Temperatura 0; saídas estruturadas quando suportadas pelo modelo e provedor.
COMPARAR RÓTULOS
Normalização
Rótulos: maiúsculas, sem diacríticos e espaços repetidos; valores de atributos também sem espaços internos.
100 MM → 100MM
RECEBER A SAÍDA FINAL
Controles diferentes
Proposta: recepção limita a quantidade; híbrido: também confere pertencimento e deduplica códigos.
Saídas finais vazias ou não resolvidas contam como erro de Hit@3.
Falhas de estrutura, respostas indisponíveis e rótulos inválidos: condições não resolvidas no protocolo.
Mesmas entradas e limite final; comparação de implementações completas, com pós-controles diferentes.
```

As chamadas usam temperatura zero e solicitamos saídas estruturadas quando o modelo e o provedor oferecem suporte. O protocolo trata falhas de estrutura, respostas indisponíveis e rótulos inválidos como condições não resolvidas; isso não significa que toda recepção execute os mesmos controles. Para comparar rótulos, usamos maiúsculas, removemos diacríticos e reduzimos espaços repetidos. Nos valores de atributos também retiramos espaços internos: 100 MM e 100MM ficam iguais. Na seleção final, a proposta limita a quantidade recebida; o híbrido também confere pertencimento à lista, deduplica códigos e recupera descrições oficiais. Saídas finais vazias ou não resolvidas contam como erro de Hit@3. Estamos comparando implementações completas. A seguir, vamos definir precisamente o que essas métricas contam.

# Tela 39 — Como avaliamos os conjuntos de decisões

```text
Precisão = acertos previstos / total previsto; revocação = acertos previstos / total esperado [Manning et al., 2008].
F1 = 2 × precisão × revocação / (precisão + revocação) [Manning et al., 2008].
ESPERADO · EXEMPLO SINTÉTICO
FIXACAO
EMBUTIR
POTENCIA
18 W
PREVISTO · EXEMPLO SINTÉTICO
FIXACAO
EMBUTIR
POTENCIA
12 W
50%
Precisão · revocação · F1
1 acerto · 1 indevido · 1 ausente
Na avaliação de atributos: calcular por descrição, depois tirar a média dos casos elegíveis.
Convenção do avaliador: denominadores nulos produzem zero; quando precisão + revocação = 0, F1 = 0.
```

Precisão mede a fração aceitável do que foi previsto, enquanto revocação mede a fração recuperada do conjunto esperado [Manning et al., 2008]. F1 combina as duas pela média harmônica, que é duas vezes seu produto dividido por sua soma quando essa soma é positiva [Manning et al., 2008]. No avaliador de atributos, frações com denominador zero e F1 com soma zero recebem o valor zero. Retomamos a luminária em um exemplo sintético de avaliação: FIXACAO igual a EMBUTIR coincide, mas POTENCIA igual a 12 W não coincide com 18 W. Temos um par correto, um falso positivo e um falso negativo. As duas frações e o F1 valem cinquenta por cento. Nos resultados de atributos, calculamos o F1 de cada descrição e depois a média entre os casos elegíveis; não somamos todos os pares do benchmark para produzir um único F1 micro.

# Tela 41 — Alvos disponíveis na lista candidata

```text
N = 354 descrições por condição
Proposta com grafo
Comparador híbrido
GEMINI · k = 15
97,46%
345 / 354 · proposta
83,05%
294 / 354 · híbrido
Δ = 3
diferença entre contagens, não identificação de três erros
Candidate Recall@k (%) · escala de 0 a 100. Presença de ao menos um alvo nos candidatos, não de todos.
0
20
40
60
80
100
GPT-5.4 nano
k = 5
87,01%
62,71%
k = 10
88,42%
74,01%
k = 15
88,42%
82,77%
Gemini 3.1 Flash Lite
k = 5
96,05%
62,99%
k = 10
96,89%
73,73%
k = 15
97,46%
83,05%
Candidate Recall dos dois métodos nas seis condições publicadas, em escala de 0 a 100 por cento
```

# Tela 42 — Diagnóstico das decisões de roteamento

Nesta tabela, componente corresponde à família normalizada escolhida na etapa intermediária. Na configuração destacada, a classe teve F1 de 99,72%; os Hits de grupo funcional, documentação e componente foram 98,87%, 97,74% e 98,31%. O F1 da classe avalia a lista produzida e não deve ser chamado de acerto da primeira opção prevista. O Hit das etapas de roteamento verifica se ao menos um rótulo compatível permaneceu na saída. Esses resultados não formam uma sequência de percentuais cumulativos: métricas e conjuntos de saída têm significados próprios. O diagnóstico localiza etapas a examinar, sem garantir que uma etapa correta preserve todas as combinações necessárias.

# Tela 43 — Atributos: medida e subconjuntos diferentes

```text
Top-1: primeira opção de componente produzida.
COM ATRIBUTOS NA REFERÊNCIA
91,32%
n = 348 descrições
Média de F1 por descrição
COMPONENTE TOP-1 CORRETO
93,22%
n = 325 descrições
Subconjunto dos 348 casos, com
componente top-1 correto
Subconjunto condicional, não efeito causal demonstrado.
Gemini 3.1 Flash Lite · k = 15. Os conjuntos e denominadores são diferentes; não interpretar como uma correção causal controlada.
```

# Tela 45 — O trace ajuda a localizar onde o alvo se perde

```text
Rótulos escolhidos · atributos · candidatos · seleção.
01
Roteamento
Alvos aceitáveis
02
Componente
Alvos aceitáveis
03
Atributos
Alvos aceitáveis
04
Recuperação e corte
Alvos aceitáveis
05
Seleção
Alvos aceitáveis
Círculos: alvos aceitáveis hipotéticos; cheio = mantido; contorno = ausente após recuperação e corte.
Procurar o primeiro descarte de todas as alternativas compatíveis.
Erros: informação ausente, roteamento, componente, atributos, recuperação ou seleção.
Diagrama conceitual, não erro observado específico. Diagnóstico das saídas, não acesso ao raciocínio interno do modelo. O registro de consulta da ramificação conserva a última consulta expandida.
```

Trace é o registro das etapas da execução. O método preserva hipóteses intermediárias, atributos, candidatos e serviços selecionados. Podemos confrontar esse percurso com as alternativas da referência e procurar o primeiro estágio em que nenhuma opção compatível permanece. Neste diagrama conceitual, os círculos acompanham apenas alvos aceitáveis hipotéticos, não todos os serviços: cheios significam preservados, e contornos indicam ausência após recuperação e corte. Atributos divergentes podem mudar a pontuação e a ordenação, mas não são uma conjunção rígida que elimine diretamente os serviços; por isso, o destaque fica na lista após recuperação e corte. Ainda podem existir candidatos não aceitáveis nessa lista. Não atribuímos uma causa comprovada a um caso real. No diagnóstico publicado, aparecem informação insuficiente, atributos ausentes ou divergentes, confusões de documento ou componente e ambiguidades entre serviços próximos. O trace torna as saídas examináveis, mas não revela os internos do modelo nem garante que toda consulta expandida esteja preservada: o registro de consulta guardado por ramificação conserva apenas a última consulta expandida. Rastreabilidade é uma condição de inspeção, não prova automática de correção.

# Tela 46 — Mais chamadas e tokens no caminho completo

```text
Chamadas por descrição
1 híbrido
6,31 proposta/GPT
6,35 proposta/Gemini
Modelo
k
Híbrido
(mil tokens)
Proposta
(mil tokens)
Razão
Δ Hit@3
GPT-5.4 nano
5
2,9
14,6
4,99×
24,86 pp
GPT-5.4 nano
10
5,0
16,2
3,25×
16,38 pp
GPT-5.4 nano
15
7,0
17,4
2,49×
10,73 pp
Gemini 3.1 Flash Lite
5
2,8
16,1
5,66×
32,77 pp
Gemini 3.1 Flash Lite
10
5,1
17,8
3,50×
23,73 pp
Gemini 3.1 Flash Lite
15
7,4
19,4
2,64×
14,12 pp
Tokens não são preço nem latência.
Tokens médios por descrição em milhares, como no artigo; razões calculadas dos totais não arredondados. Contadores atribuídos ao caminho completo, com etapas compartilhadas entre valores de k.
```

# Tela 47 — O que esta avaliação não demonstra

```text
ALCANCE DA EVIDÊNCIA
01
Duas classes de instalações e três projetos.
02
Referência assistida, sem segunda anotação independente documentada.
03
Descrições com referência não vazia; não mede rejeição fora do recorte.
04
Dependência da representação, dos metadados e das saídas dos modelos.
05
Descrições curtas com termos explícitos podem favorecer a busca híbrida: hipótese interpretativa, não efeito isolado.
Comparação de sistemas completos, não ablação causal da ontologia.
```

# Tela 49 — Representação explícita, uso operacional, evidência

```text
Descrição de projeto
Serviços de referência
Representação: documentos, componentes, características e serviços conectados.
Método: opções do grafo + interpretação + consulta + seleção.
Evidência: Hit@3 maior e mais tokens nos seis pares avaliados.
Obrigado. Perguntas?
Renato Ramos · Renato Fileto — UFSC
Diego Calvetti — UC Chile
Código e dados
github.com/rrdls/
sinapi-kg-entity-linking
Abrir repositório do estudo no GitHub
QR code para https://github.com/rrdls/sinapi-kg-entity-linking
```

Voltando à pergunta inicial, a proposta apresentou Hit@3 maior que o comparador nos seis pares avaliados, com maior uso de chamadas e tokens. A contribuição reúne uma representação técnica do catálogo, um modo de utilizá-la durante a interpretação e a recuperação, e evidência comparativa com diagnósticos examináveis. O resultado é vinculação de descrições a serviços no recorte avaliado, não geração de um orçamento completo nem garantia irrestrita de compatibilidade. O QR code e o endereço ao lado levam ao repositório de código e dados. Faço uma pausa para quem quiser acessar. Obrigado.

