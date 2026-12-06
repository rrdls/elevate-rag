# Material composto — apresentação HTML

## Slide 001 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

### Texto HTML

Renato Ramos · Renato Fileto

Universidade Federal de Santa Catarina

Diego Calvetti

Pontificia Universidad Católica de Chile

Descrição

LLM + grafo

Serviços SINAPI

Renato Ramos · Renato Fileto — UFSC | Diego Calvetti — UC Chile

### Texto SVG

### Labels e textos alternativos do DOM

Slide 1: Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

Síntese da tarefa, não o fluxo detalhado do método

Documento técnico ilustrativo

UFSC

Departamento de Informática e Estatística · CTC · UFSC

UC Chile

BRACIS 2026 · Brazilian Conference on Intelligent Systems

### Objeto renderizado

![](../render/slide-01.png)

### Fala canônica

Olá, sou Renato Ramos. Vou apresentar nosso trabalho sobre a associação de descrições de projetos a serviços de referência da construção, combinando modelos de linguagem e um grafo de conhecimento. Usarei LLM como abreviação de modelo de linguagem de grande porte. Renato Fileto e Diego Calvetti são coautores deste trabalho.

## Slide 002 — Renato Ramos

### Texto HTML

APRESENTAÇÃO

Mestrando no
PPGCC/UFSC

linkedin.com/in/rrdls

Bolsista

PPGCC · Universidade Federal de Santa Catarina

### Texto SVG

### Labels e textos alternativos do DOM

Slide 2: Renato Ramos

FAPESC · Fundação de Amparo à Pesquisa e Inovação do Estado de Santa Catarina

Renato Ramos

### Objeto renderizado

![](../render/slide-02.png)

### Fala canônica

Sou mestrando no PPGCC da UFSC e bolsista da FAPESC. Antes de entrar no método, vou situar a tarefa no domínio da construção.

## Slide 003 — Do projeto ao orçamento

### Texto HTML

01

Projeto

02

Serviços e quantidades

03

Custos de referência

04

Planilha orçamentária

Projeto → serviços e quantidades → custos de referência → planilha orçamentária [TCU, 2014].

Nosso recorte: descrição → serviço de referência.

Não calculamos o orçamento completo.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 3: Do projeto ao orçamento

Maquete vetorial ilustrativa de uma edificação e sua prancha, sem escala

Planilha ilustrativa sem valores numéricos

Documento técnico ilustrativo

Planilha ilustrativa sem valores numéricos

### Objeto renderizado

![](../render/slide-03.png)

### Fala canônica

O orçamento de uma obra envolve identificar os serviços previstos, medir suas quantidades e avaliar seus custos unitários [TCU, 2014]. A planilha reúne descrições, unidades, quantidades e valores dos itens [TCU, 2014]. Nosso trabalho se concentra em uma ligação dentro desse processo: associar uma descrição ao serviço correspondente no catálogo de referência. Não estimamos quantidades nem geramos o orçamento completo.

## Slide 004 — O alvo é um serviço, não apenas um material

### Texto HTML

Tubo PVC para esgoto · dimensão nominal de 100 mm.

MATERIAL

Catálogo SINAPI

SERVIÇO DE REFERÊNCIA

Fornecimento
+ instalação

Serviço de referência: fornecimento e instalação do tubo [CAIXA, 2023].

SINAPI: Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017].

### Texto SVG

### Labels e textos alternativos do DOM

Slide 4: O alvo é um serviço, não apenas um material

Ilustração vetorial de tubo com ponta e bolsa, sem escala

Ilustração vetorial de tubo com ponta e bolsa, sem escala

### Objeto renderizado

![](../render/slide-04.png)

### Fala canônica

O SINAPI é o Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Vamos acompanhar um tubo PVC para esgoto, de dimensão nominal de 100 milímetros. No exemplo, o serviço não é o tubo isolado: a composição 89714 inclui seu fornecimento e sua instalação em uma condição específica [CAIXA, 2023]. O desenho destaca o tubo; os demais elementos de uma instalação são contexto, não insumos que estamos atribuindo a essa composição.

## Slide 005 — O mesmo tubo, condições diferentes

### Texto HTML

01

Ramal: trecho horizontal dos pontos de coleta · 89714 [CAIXA, 2023].

02

Prumada: encaminhamento vertical · 89800 [CAIXA, 2023].

03

Subcoletor aéreo: recebe o esgoto dos tubos de queda antes da tubulação enterrada · 89848 [CAIXA, 2023].

Neste exemplo, mantemos PVC série normal e DN 100 mm; a posição não foi especificada.

Esquema didático, sem escala; os códigos identificam serviços de fornecimento e instalação [CAIXA, 2023].

### Texto SVG

solo

continuação enterrada

### Labels e textos alternativos do DOM

Slide 5: O mesmo tubo, condições diferentes

Corte didático sem escala: ramal horizontal, prumada vertical, subcoletor aéreo acima do solo e continuação enterrada

### Objeto renderizado

![](../render/slide-05.png)

### Fala canônica

No caderno de esgoto, os ramais recebem horizontalmente os efluentes dos pontos de coleta; as prumadas são encaminhamentos verticais; e os subcoletores aéreos conduzem o esgoto dos tubos de queda até as tubulações enterradas [CAIXA, 2023]. Mantendo PVC série normal e dimensão nominal de 100 milímetros, essas condições distinguem os serviços 89714, 89800 e 89848 [CAIXA, 2023]. A descrição do nosso exemplo não resolve a posição de instalação. Portanto, não vamos inventar essa informação para forçar um único código.

## Slide 006 — Da descrição a entidades de um catálogo

### Texto HTML

Vinculação de entidades: associar uma menção textual a uma entidade de referência [Sevgili et al., 2022].

Descrição

Tubo PVC para esgoto
100 mm

UNIVERSO DE REFERÊNCIA

89714

ramal

89800

prumada

89848

subcoletor aéreo

Alternativas do exemplo [CAIXA, 2023].

Saída: até três códigos; alternativas compatíveis podem permanecer.

Entrada: descrição do projeto.

Universo: serviços SINAPI do recorte representado.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 6: Da descrição a entidades de um catálogo

### Objeto renderizado

![](../render/slide-06.png)

### Fala canônica

Em vinculação de entidades, uma expressão textual é associada a uma entidade de uma base de referência [Sevgili et al., 2022]. Aqui, a entidade de destino é um serviço SINAPI, não apenas uma categoria como tubulação. A descrição pode omitir distinções do catálogo; por isso, nossa política de avaliação admite conjuntos de códigos aceitáveis. A saída é limitada a até três serviços, e a métrica verificará se ao menos um deles pertence a esse conjunto.

## Slide 007 — Pergunta e contribuições

### Texto HTML

Quanto a vinculação em etapas, guiada pelo grafo, melhora a associação a serviços SINAPI frente à busca híbrida seguida de seleção pelo modelo?

01

Representação: grafo SINAPI.

02

Método: interpretação em etapas e recuperação no grafo.

03

Evidência: comparação e diagnóstico de erros.

Busca híbrida combina representações numéricas dos textos e coincidências de termos [Qwen3-Embedding; FastEmbed 0.8.0]; detalhamento nas telas 23–26.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 7: Pergunta e contribuições

### Objeto renderizado

![](../render/slide-07.png)

### Fala canônica

Nossa pergunta compara duas estratégias completas para a mesma tarefa: decisões intermediárias guiadas pelo grafo ou recuperação textual híbrida, ambas seguidas de desambiguação pelo modelo. No comparador, híbrida significa combinar representações numéricas dos textos e coincidências de termos [Qwen3-Embedding; FastEmbed 0.8.0]; vamos detalhar sua representação e fusão nas telas 23 a 26. A contribuição tem três partes: construir a representação SINAPI, utilizá-la operacionalmente na vinculação e avaliar o resultado junto com os pontos de perda das alternativas aceitáveis. A comparação não foi desenhada para isolar o efeito causal da ontologia sozinha.

## Slide 008 — Trabalhos com textos de custos

### Texto HTML

CLASSIFICAR E ESTRUTURAR

Descrições de custos → classificação em taxonomia e extração de informações [Gatto et al., 2025].

DADOS EM PORTUGUÊS

Itens de contratação em português → classificação multirrótulo e ampliação sintética do treinamento [Sousa et al., 2025].

Nosso alvo: descrição → códigos de serviços SINAPI.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 8: Trabalhos com textos de custos

Documento técnico ilustrativo

Documento técnico ilustrativo

### Objeto renderizado

![](../render/slide-08.png)

### Fala canônica

Gatto e colaboradores tratam classificação de descrições de custos em uma taxonomia de três níveis e extração de informações para uma base de dados [Gatto et al., 2025]. Sousa e colaboradores apresentam tarefas de contratos públicos portugueses rotuladas para classificação multirrótulo, com ampliação do treinamento por dados sintéticos [Sousa et al., 2025]. No nosso método, categorias são decisões intermediárias; o destino pretendido é o serviço codificado. Essa comparação situa tarefas e saídas, sem declarar que todo trabalho anterior se limita a classificar.

## Slide 009 — Grafos e modelos de linguagem: para qual tarefa?

### Texto HTML

Gestão de informações de ativos construídos: proposta com grafos e modelos de linguagem [Boscariol et al., 2024].

Consulta a propriedades e relações de modelos de edificações [Iranmanesh et al., 2025].

Nosso recorte: opções do catálogo nas decisões e na recuperação de serviços.

Comparação de tarefas, não de desempenho entre estudos.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 9: Grafos e modelos de linguagem: para qual tarefa?

Maquete vetorial ilustrativa de uma edificação e sua prancha, sem escala

Maquete vetorial ilustrativa de uma edificação e sua prancha, sem escala

### Objeto renderizado

![](../render/slide-09.png)

### Fala canônica

Boscariol e colaboradoras propõem combinar modelos de linguagem e grafos para organizar informações e apoiar consultas na gestão de ativos construídos [Boscariol et al., 2024]. Iranmanesh e colaboradoras recuperam propriedades e relações de modelos digitais de edificações por perguntas em linguagem natural [Iranmanesh et al., 2025]. Nosso recorte é outro: usar a estrutura de um catálogo de custos para fornecer opções às decisões intermediárias e recuperar serviços candidatos. Não compararemos os números desses estudos com os nossos.

## Slide 010 — Duas camadas conectadas

### Texto HTML

CONSTRUÇÃO

Grafo SINAPI

Documentação SINAPI → representação em grafo.

opções para as decisões

relações para recuperar

Descrição

Decisões intermediárias

Candidatos

Seleção final

O grafo fornece opções desde a interpretação, não somente na consulta final.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 10: Duas camadas conectadas

Documento técnico ilustrativo

### Objeto renderizado

![](../render/slide-10.png)

### Fala canônica

A abordagem tem uma camada de construção da representação e outra de vinculação. Primeiro organizamos as informações dos documentos SINAPI como entidades e relações. Durante a vinculação, essas relações fornecem opções de classe, grupo, documento, componente e atributos ao modelo. O mesmo grafo também sustenta a recuperação de candidatos; ele não aparece apenas depois de uma extração livre.

## Slide 011 — A ontologia organiza o que será consultado

### Texto HTML

Esquema: tipos de entidade e propriedades.

Classe · grupo funcional · caderno · componente original · família normalizada · atributo · valor · serviço.

TBox: terminologia; ABox: asserções sobre instâncias [Herman, 2005].

Projeção das relações implementadas, não axiomatização completa do domínio.

### Texto SVG

COMPONENTE

pertenceAoCaderno

predicado do atributo

normalizadoComo

Serviço SINAPI

Componente
original

Família
normalizada

Caderno técnico

Valor de atributo

### Labels e textos alternativos do DOM

Slide 11: A ontologia organiza o que será consultado

Projeção das relações do esquema entre serviço, componente, família, caderno e valor

### Objeto renderizado

![](../render/slide-11.png)

### Fala canônica

Nossa representação distingue tipos de entidade e as propriedades usadas para relacioná-los. A distinção entre terminologia e asserções sobre instâncias é expressa pelos termos TBox e ABox [Herman, 2005]. Aqui, isso ajuda a separar o esquema dos serviços concretos que o preenchem. Não estamos afirmando que toda compatibilidade técnica é demonstrada por um raciocinador ontológico: as operações que veremos são escolhas e consultas sobre relações registradas.

## Slide 012 — Um serviço concreto no grafo

### Texto HTML

Componente original → normalizadoComo → família TUBO.

RDF: sujeito · predicado · objeto [W3C, 2014]. Subgrafo selecionado; identificadores e rótulos abreviados.

### Texto SVG

COMPONENTE

pertenceAoCaderno

DIMENSAO_NOMINAL

normalizadoComo

Serviço
89714

tubo instalado
em ramal

Família TUBO

caderno de esgoto

recurso 100 MM

navegação inversa

código literal: “89714”

### Labels e textos alternativos do DOM

Slide 12: Um serviço concreto no grafo

Subgrafo do serviço 89714 e expansão por navegação inversa

### Objeto renderizado

![](../render/slide-12.png)

### Fala canônica

RDF representa relações por triplas de sujeito, predicado e objeto [W3C, 2014]. Neste subgrafo, o serviço 89714 é um recurso ligado ao caderno, ao componente original e ao recurso que representa a dimensão nominal. Seu código textual é um literal identificador, não uma segunda entidade de serviço. O componente original se liga à família TUBO; selecionar essa família permitirá recuperar os originais sem declará-los iguais.

## Slide 013 — Ler o caminho ativo na documentação

### Texto HTML

Composição 89714 · caderno de esgoto · página 20 [CAIXA, 2023].

CAMINHO ATIVO

Tubo PVC série normal
instalado em ramal

100 MM

Componente: tubo PVC série normal instalado em ramal [CAIXA, 2023].

Alternativas visíveis: 40 · 50 · 75 · 100 MM; caminho ativo: 100 MM [CAIXA, 2023].

Árvore adaptada; destaque não é garantia de extração correta.

### Texto SVG

TUBO PVC SÉRIE NORMAL
INSTALADO EM RAMAL

40 MM

50 MM

75 MM

100 MM

### Labels e textos alternativos do DOM

Slide 13: Ler o caminho ativo na documentação

Árvore adaptada da composição 89714, com caminho ativo para 100 MM e alternativas 40, 50 e 75 MM

### Objeto renderizado

![](../render/slide-13.png)

### Fala canônica

O caderno apresenta composições com código, descrição e árvores de fatores [CAIXA, 2023]. A leitura multimodal solicita a sequência destacada da raiz até a folha e separa essa sequência das alternativas visíveis. Na composição 89714, o componente instalado em ramal e a dimensão de 100 milímetros formam o caminho ilustrado [CAIXA, 2023]. Pedir esse comportamento ao modelo não garante que toda imagem tenha sido lida corretamente.

## Slide 014 — Do caminho extraído às entidades e relações

### Texto HTML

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

Proveniência permite localizar a origem; não garante extração perfeita.

Reúso de recursos não ontológicos em NeOn [Suárez-Figueroa et al., 2015]; ponte ilustrativa, não nova execução.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 14: Do caminho extraído às entidades e relações

### Objeto renderizado

![](../render/slide-14.png)

### Fala canônica

O extrator pede rótulos e papéis semânticos para os níveis do caminho. Caminhos com prefixos textuais comuns são reunidos; o texto da página é usado para associar código e descrição à folha correspondente. Configurações e mapeamentos do projeto organizam grupos funcionais, aplicam ajustes de classificação declarados e relacionam componentes originais a famílias normalizadas antes da materialização RDF. No exemplo, o caminho contém o componente instalado em ramal e o valor de dimensão 100 MM [CAIXA, 2023]. No RDF do estudo, o serviço 89714 aponta para o recurso do componente pela propriedade COMPONENTE e para o recurso de valor pela propriedade DIMENSAO_NOMINAL. Os rótulos intermediários orientam a atribuição desses papéis; o código do serviço vem da associação à composição, não é inferido apenas do número 100. A ponte mostrada explica a correspondência entre o caminho e as triplas armazenadas, sem alegar uma nova execução do extrator. A metodologia NeOn propõe o reúso de recursos ontológicos e não ontológicos no desenvolvimento de ontologias [Suárez-Figueroa et al., 2015]. Nosso processo reaproveita a documentação técnica, mas não alegamos execução integral dessa metodologia. A proveniência permite localizar a origem, mas não comprova fidelidade documental ou curadoria integral.

## Slide 015 — O recorte do grafo avaliado

### Texto HTML

Instalações
hidrossanitárias

INHI

Instalações
elétricas

INEL

3.174

serviços

35

unidades de documentação

307

grupos normalizados

133

tipos de atributos

1.227

valores de atributos

Contagens do recorte publicado, não de todo o SINAPI.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 15: O recorte do grafo avaliado

Instalações hidrossanitárias: lavatório, torneira e tubulação de esgoto. Ilustração esquemática, sem escala.

Instalações elétricas: quadro de distribuição, eletrodutos, tomada e luminária. Ilustração esquemática, não um diagrama de ligação elétrica.

### Objeto renderizado

![](../render/slide-15.png)

### Fala canônica

O recorte do estudo cobre instalações hidrossanitárias e elétricas, incluindo água fria, esgoto, eletrificação e iluminação externa. A representação avaliada reúne 3.174 serviços, 35 unidades de documentação, 307 grupos normalizados, 133 tipos de atributos e 1.227 valores. Esses números descrevem o universo representado no artigo; não são contagens de todo o catálogo SINAPI nem de qualquer versão posterior do grafo. Com essa base definida, podemos acompanhar como uma descrição é processada.

## Slide 016 — Da linha da planilha à descrição de entrada

### Texto HTML

Seção

Subseção

Descrição

Item

PVC ACESSÓRIOS

PVC ESGOTO

TUBO PVC PONTA-BOLSA C/ VIROLA

100 MM · 4"

Exemplo: PVC ACESSÓRIOS · PVC ESGOTO · TUBO PVC PONTA-BOLSA C/ VIROLA · 100 MM · 4".

Colunas descritivas disponíveis → uma entrada textual.

Quantidade, unidade e origem são preservadas como metadados; não são evidência de vinculação neste protocolo.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 16: Da linha da planilha à descrição de entrada

### Objeto renderizado

![](../render/slide-16.png)

### Fala canônica

Cada instância corresponde a uma linha de uma lista de projeto. Concatenamos as colunas descritivas disponíveis para formar a entrada; quantidade, unidade e origem permanecem como metadados de proveniência. Neste registro, a coluna Descrição contém o tubo com ponta e bolsa, e a coluna Item contém a dimensão. A disposição mostrada acompanha esses campos; não estamos impondo que toda planilha use a mesma ordem de colunas. A dimensão escrita no texto é uma característica do objeto e não deve ser confundida com a quantidade de serviço registrada em outra coluna.

## Slide 017 — O grafo oferece opções em cada decisão

### Texto HTML

Descrição + opções do grafo → escolha pelo modelo.

opções do grafo

01

Classe

INHI

opções do grafo

02

Grupo funcional

Contexto de esgoto

opções do grafo

03

Documentação

Tubos e conexões

Classe → grupos funcionais → unidades de documentação.

Exemplo: INHI → contexto de esgoto → caderno de tubos e conexões.

Roteamento preserva alternativas; escolhas anteriores condicionam as seguintes.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 17: O grafo oferece opções em cada decisão

### Objeto renderizado

![](../render/slide-17.png)

### Fala canônica

O modelo recebe a descrição e opções recuperadas do grafo para cada decisão. Primeiro decide sobre as classes, depois sobre os grupos funcionais e os cadernos compatíveis com o caminho considerado. No exemplo, seguimos por instalações hidrossanitárias, contexto de esgoto e o caderno de tubos e conexões. O artigo descreve a seleção de classe como uma decisão de rótulo único. A implementação inspecionada admite múltiplas classes conhecidas, sem corte para a primeira; sua inspeção não certifica a configuração histórica da avaliação. Para grupos funcionais, cadernos e famílias de componentes, o artigo relata até três opções. Uma escolha inicial inadequada pode retirar o caminho necessário antes da recuperação.

## Slide 018 — Uma família preserva componentes originais distintos

### Texto HTML

FAMÍLIA NORMALIZADA

TUBO

instalado em ramal

instalado em prumada

instalado em subcoletor aéreo

Seleção da família → navegação inversa de normalizadoComo → originais.

Cada par caderno/família define uma ramificação de processamento.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 18: Uma família preserva componentes originais distintos

Ilustração vetorial de tubo com ponta e bolsa, sem escala

Ilustração vetorial de tubo com ponta e bolsa, sem escala

Ilustração vetorial de tubo com ponta e bolsa, sem escala

### Objeto renderizado

![](../render/slide-18.png)

### Fala canônica

O modelo seleciona uma família de componentes no contexto dos cadernos escolhidos. A família TUBO reúne originais que preservam diferenças como ramal, prumada e subcoletor aéreo. Na consulta, percorremos a relação normalizadoComo no sentido inverso para recuperar esses originais. Assim, não exigimos decidir antecipadamente uma posição ausente da descrição. Quando restam vários pares de caderno e família, cada ramificação recebe seu próprio contexto de atributos e recuperação.

## Slide 019 — Atributos: contexto do ramo e saída do modelo

### Texto HTML

Descrição + atributos/valores disponíveis no ramo → pares estruturados.

Descrição

Tubo PVC para esgoto,
100 mm

+

Amostra de opções

40 MM

50 MM

75 MM

100 MM

Par estruturado

DIMENSAO_NOMINAL
= 100 MM

A instrução pede valores das opções fornecidas.

A limpeza remove nulos, vazios e n/a; não equivale a conferir todo o vocabulário.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 19: Atributos: contexto do ramo e saída do modelo

### Objeto renderizado

![](../render/slide-19.png)

### Fala canônica

Para cada ramificação, o grafo fornece atributos e valores que aparecem nos serviços daquele contexto. A figura mostra apenas uma amostra dessas opções, não o conjunto completo. O modelo recebe as opções do ramo junto da descrição e produz pares estruturados; no exemplo, dimensão nominal igual a 100 milímetros. É importante separar a intenção do protocolo da garantia do programa: o prompt pede valores das opções, enquanto a rotina consultada remove nulos, vazios e n/a, sem verificar integralmente o pertencimento de cada valor ao vocabulário permitido. Não acrescentamos material ou posição que a descrição não permita sustentar.

## Slide 020 — Filtros estruturais e coincidências não são a mesma coisa

### Texto HTML

ELEGIBILIDADE

Filtros estruturais

caderno selecionado

componentes originais

grupo funcional informado

EXEMPLO SINTÉTICO · NÃO OBSERVADO

Pedido: dimensão = 100 MM

Serviço A · 100 MM

1

Serviço B · 75 MM

0

Serviço C · 40 MM

0

1 coincidência = 1 ponto; zero é permitido.

Atributos coincidentes somam pontos; não é obrigatório coincidir com todos.

Unir ramificações → deduplicar códigos → ordenar → até k candidatos.

Ordem global: escore ↓, pares coincidentes ↓, ordem do ramo ↑, código ↑, descrição ↑.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 20: Filtros estruturais e coincidências não são a mesma coisa

### Objeto renderizado

![](../render/slide-20.png)

### Fala canônica

A consulta SPARQL delimita os serviços pelo caderno, pelos componentes originais e pelo grupo funcional quando informado. Os pares de atributos funcionam de outro modo: cada predicado com uma coincidência exata contribui para a pontuação, e um serviço pode continuar no resultado com pontuação zero. No exemplo sintético, pedimos dimensão nominal igual a 100 MM: o serviço A apresenta esse valor e soma um ponto; B e C têm outros valores e somam zero. Portanto, não se trata de exigir que todos os atributos coincidam. A consulta local ordena por pontuação decrescente, código e descrição. Após reunir as ramificações, a deduplicação conserva por código uma ocorrência de maior pontuação; na ordenação global, empates passam pela quantidade decrescente de pares coincidentes, pela ordem da primeira ramificação associada ao código e, depois, por código e descrição. Só então aplicamos o limite global k. A estrutura do ramo restringe a busca; o escore ordena coincidências, sem certificar sozinho toda compatibilidade técnica.

## Slide 021 — Selecionar da lista: instrução e verificação

### Texto HTML

Até k candidatos

89714
89800
89848
…

Modelo

Descrição + candidatos
+ metadados

Até K = 3

Pedido de cópia
ou saída vazia

Estrutura válida não garante código pertencente à lista.

A proposta instrui cópia; o baseline também filtra os códigos recebidos.

Pedido: copiar até K = 3 serviços da lista, ou devolver vazio.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 21: Selecionar da lista: instrução e verificação

### Objeto renderizado

![](../render/slide-21.png)

### Fala canônica

Na desambiguação, o modelo recebe a descrição e a lista de candidatos com seus metadados. A instrução pede copiar até três códigos e descrições dessa lista, ou retornar vazio. Na implementação da proposta, a recepção limita a quantidade, mas não confere explicitamente se todo código devolvido pertence aos candidatos. O baseline possui essa conferência de pertencimento e reconstrói as descrições a partir dos candidatos. Essa fronteira precisa ficar clara: formato estruturado e pedido de cópia não demonstram validade técnica nem impossibilidade de um código indevido.

## Slide 022 — O percurso completo do exemplo

### Texto HTML

PVC para esgoto · 100 mm.

ENTRADA ILUSTRATIVA

01

Classe

INHI

02

Grupo

Esgoto

03

Caderno

Tubos e conexões

04

Família

TUBO

05

Atributo

100 MM

06

Recuperação

Originais → serviços

07

Seleção

até 3 códigos

Alternativas ilustradas: 89714 · 89800 · 89848 [CAIXA, 2023].

Exemplo didático do mecanismo; não uma nova execução experimental. Rótulos de contexto abreviados.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 22: O percurso completo do exemplo

### Objeto renderizado

![](../render/slide-22.png)

### Fala canônica

Agora podemos percorrer o exemplo inteiro sem saltar operações. A descrição orienta escolhas em opções do grafo; o par caderno e família define o contexto dos atributos; a família é expandida; e a consulta produz candidatos ordenados. A ausência da posição de instalação explica por que ilustramos alternativas de ramal, prumada e subcoletor aéreo, associadas aos códigos 89714, 89800 e 89848 [CAIXA, 2023]. O modelo ainda precisa selecionar entre os candidatos recebidos. Esse percurso é uma explicação didática do mecanismo, não um trace novo ou uma promessa de que toda execução devolva essas três alternativas.

## Slide 023 — O comparador indexa descrições e metadados

### Texto HTML

Um serviço SINAPI → um documento indexado.

TEXTO DE BUSCA

Descrição oficial

Descrição oficial → representação textual para busca.

CONTEXTO PARA O MODELO

Classe, grupo, caderno, componente, atributos e composição → metadados para a seleção.

Índice híbrido

O grafo é origem dos registros offline; não há o mesmo roteamento simbólico antes da busca.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 23: O comparador indexa descrições e metadados

Documento técnico ilustrativo

### Objeto renderizado

![](../render/slide-23.png)

### Fala canônica

O comparador não é uma busca sem informação técnica. Na indexação offline, cada serviço vira um documento: sua descrição oficial é o texto de busca, e os campos do catálogo ficam como metadados para o modelo na seleção final. A entrada é enviada diretamente à recuperação híbrida, sem reproduzir as escolhas intermediárias da proposta. Assim, comparamos formas diferentes de produzir a lista candidata, usando o mesmo universo de serviços e o mesmo limite final.

## Slide 024 — Texto, embeddings e similaridade

### Texto HTML

REPRESENTAÇÃO DOS TEXTOS

Embedding: representação numérica do texto produzida pelo codificador [Qwen3-Embedding].

Entrada textual
Descrição do serviço

Codificador
qwen3-embedding:0.6b

Um vetor por texto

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

### Texto SVG

### Labels e textos alternativos do DOM

Slide 24: Texto, embeddings e similaridade

### Objeto renderizado

![](../render/slide-24.png)

### Fala canônica

Um embedding é uma representação numérica produzida pelo codificador a partir do texto [Qwen3-Embedding]. Na arquitetura publicada da família Qwen3 Embedding, acrescenta-se à sequência de entrada um marcador de fim chamado EOS; o embedding é o vetor interno desse marcador na última camada do modelo [Qwen3-Embedding]. A representação nessa posição é calculada no contexto do texto precedente [Qwen3-Embedding]. Isso identifica de onde se lê a saída do codificador; não estamos recuperando seus pesos nem apresentando um vetor observado deste benchmark. No comparador, usamos qwen3-embedding:0.6b para representar a entrada e as descrições dos serviços.

A similaridade de cosseno divide o produto interno pelo produto dos comprimentos euclidianos dos vetores, para vetores não nulos [Manning et al., 2008]. O produto interno soma os produtos das coordenadas correspondentes; a norma é a raiz da soma dos quadrados das coordenadas [Manning et al., 2008]. No exemplo sintético, estipulamos u igual a um e zero, e v igual a zero vírgula oito e zero vírgula seis: as duas normas valem um, e a conta resulta em zero vírgula oito. Não são embeddings medidos do codificador. Esse valor ilustra uma medida de similaridade, não um certificado de compatibilidade técnica. A busca lexical, apresentada a seguir, usa outra representação.

## Slide 025 — Busca lexical: dos termos aos pesos

### Texto HTML

Termos preparados → índices e pesos de ocorrências [FastEmbed 0.8.0].

FORMA ESPARSA · EXEMPLO DIDÁTICO

“tubo pvc 100”

Vocabulário: tubo · pvc · 100 · 75

Frequências

(1, 1, 1, 0)

Índices presentes

[0, 1, 2]

Valores

[1, 1, 1]

Índices pequenos e frequências são didáticos, não hashes reais nem pesos BM25.

PESO DOCUMENTAL · DEPENDÊNCIA INSPECIONADA

w = f(a+1) / [f+a(1−b+bL/L0)]

[FastEmbed 0.8.0]

f: ocorrências; L: número de termos; a: saturação; b: ajuste pelo comprimento; L₀: comprimento de referência [FastEmbed 0.8.0].

a = 1,2 · L = L₀ · exemplo sintético

1 ocorrência

1

2 ocorrências

1,375

A repetição aumenta o peso menos que linearmente; a parcela L/L₀ ajusta o comprimento [FastEmbed 0.8.0].

Consulta: índices únicos com peso 1; comparação por índices coincidentes [FastEmbed 0.8.0].

Parcela documental inspecionada ≠ configuração histórica completa do servidor.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 25: Busca lexical: dos termos aos pesos

### Objeto renderizado

![](../render/slide-25.png)

### Fala canônica

BM25 é uma função de pontuação lexical que combina frequência de termos, ajuste pelo comprimento do documento e raridade dos termos na coleção [FastEmbed 0.8.0]. No código próprio inspecionado, a consulta perde marcas diacríticas por decomposição Unicode e descarte dos sinais combinantes; SIFÃO torna-se SIFAO. A mesma transformação é aplicada ao texto do documento quando a opção de normalização da indexação está habilitada. Na dependência FastEmbed 0.8.0 inspecionada, a limpeza substitui por espaços caracteres que não sejam alfanuméricos, sublinhado ou espaço; o tokenizador converte para minúsculas e separa o texto em termos [FastEmbed 0.8.0]. As opções da dependência podem ainda excluir termos de uma lista e aplicar redução morfológica, isto é, regras do idioma que reduzem variantes a uma forma usada na contagem [FastEmbed 0.8.0]. O índice real é calculado por abs(mmh3.hash(termo)), uma transformação determinística do termo em um inteiro, e o documento associa esse índice a um peso de ocorrências [FastEmbed 0.8.0]. Essa chave não é uma coordenada semântica aprendida. Não inferimos dessas operações a versão, o idioma ou todas as opções efetivamente usados no servidor histórico.

Para explicar apenas a forma esparsa, nosso vocabulário didático tem tubo, pvc, 100 e 75: o texto tubo pvc 100 teria frequências um, um, um e zero; guardamos índices zero, um e dois, com valores um, um e um. Esses índices pequenos são convenção didática, não os hashes reais; as frequências simples também não são os pesos documentais BM25. A fórmula mostrada é a parcela documental implementada na dependência: f conta ocorrências do termo preparado, L conta os termos preparados do documento, a controla a saturação, b o ajuste pelo comprimento e L₀ o comprimento de referência [FastEmbed 0.8.0]. Fixando a em 1,2 e L igual a L₀ no exemplo, uma ocorrência dá peso um, e duas dão 1,375: cresce menos que o dobro. São contas sintéticas. A consulta usa índices de termos únicos com peso um [FastEmbed 0.8.0].

A frequência documental conta quantos documentos contêm um termo, não quantas vezes ele se repete dentro de um documento [Manning et al., 2008]. A frequência inversa de documentos, ou IDF, dá maior peso aos termos presentes em menos documentos da coleção [Manning et al., 2008]. Uma definição didática é IDF = log₁₀(N/df), em que N é o total de documentos e df é o número dos que contêm o termo [Manning et al., 2008]. Num exemplo sintético com cem documentos, um termo presente em dez recebe IDF um; um termo presente em todos recebe zero. Essa conta ilustra a definição do livro, não a fórmula ou a configuração histórica do Qdrant.

Na pontuação documentada pela dependência, somam-se as contribuições dos termos coincidentes; cada contribuição multiplica a parcela documental pelo fator IDF calculado no servidor [FastEmbed 0.8.0]. O construtor local não declara esse modificador; por isso, não afirmamos que ele esteve ativo nos experimentos nem que a parcela documental isolada seja a pontuação histórica completa. O nome Qdrant/bm25 identifica a dependência usada, não comprova sua configuração histórica integral.

## Slide 026 — Combinar posições, depois desambiguar

### Texto HTML

Densa

1

A

2

B

3

C

Lexical

1

B

2

C

3

A

RRF · EXEMPLO DIDÁTICO

Σ 1 / (c + posição)

c = 60 · posições desde 1

Constante ilustrativa, não configuração histórica declarada.

Lista fundida

1

B

2

A

3

C

RRF soma contribuições inversamente relacionadas à posição em cada lista [Cormack et al., 2009].

Deduplicação por código → até k candidatos → seleção pelo modelo.

Não somamos diretamente cosseno e pontuação lexical. Pontuações do exemplo: B ≈ 0,03252; A ≈ 0,03227; C ≈ 0,03200.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 26: Combinar posições, depois desambiguar

### Objeto renderizado

![](../render/slide-26.png)

### Fala canônica

A fusão por posições recíprocas, ou RRF, soma contribuições que diminuem quando um item aparece mais abaixo em cada ordenação [Cormack et al., 2009]. Esse procedimento usa posições, não exige somar pontuações brutas de escalas diferentes [Cormack et al., 2009]. Na integração inspecionada, a consulta híbrida solicita essa fusão ao Qdrant; o invólucro preserva a primeira ocorrência de cada código e corta a lista ao atingir k serviços distintos. Um exemplo com listas A, B, C e B, C, A ilustrará a operação, com constante declaradamente didática. Não atribuímos essa constante à configuração histórica do servidor.

## Slide 027 — Das planilhas ao benchmark

### Texto HTML

UBS Porte I

Creche Pré-Escola Tipo 1

CEU da Cultura

7

fontes de planilhas

813

descrições extraídas

683

descrições únicas

354

casos avaliados

332 códigos-alvo distintos.

Recorte de avaliação → 354 descrições com referência não vazia. Duplicatas exatas consolidadas; casos sem referência não vazia não integram a avaliação publicada.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 27: Das planilhas ao benchmark

Maquete vetorial ilustrativa de uma edificação e sua prancha, sem escala

Maquete vetorial ilustrativa de uma edificação e sua prancha, sem escala

Maquete vetorial ilustrativa de uma edificação e sua prancha, sem escala

### Objeto renderizado

![](../render/slide-27.png)

### Fala canônica

O conjunto foi formado a partir de três projetos públicos: uma UBS Porte I, uma creche pré-escola Tipo 1 e um CEU da Cultura. Sete fontes de planilhas produziram 813 descrições; a consolidação de duplicatas exatas, preservando proveniência, resultou em 683 descrições únicas. A avaliação publicada utiliza 354 entradas anotadas com ao menos um serviço aceitável, abrangendo 332 códigos-alvo distintos. Linhas fora do recorte, genéricas, administrativas, sem evidência suficiente ou sem item compatível não integram esse benchmark. Logo, seus resultados não medem rejeição correta em todas as entradas excluídas.

## Slide 028 — A referência é um conjunto de códigos aceitáveis

### Texto HTML

Sugestões automáticas

Auxílio de consulta

Conferência técnica

Autor · engenheiro civil
Grafo + documentos SINAPI

Conjunto aceitável

{ 89714, 89800, 89848 }

Alternativas do exemplo; não regra para toda entrada.

Referência anotada ≠ catálogo de custos ≠ resposta do modelo avaliado.

Uma descrição pode admitir vários caminhos e códigos compatíveis.

Sem segundo anotador independente documentado. Códigos SINAPI: CAIXA (2023). Aceitabilidade: anotação do estudo.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 28: A referência é um conjunto de códigos aceitáveis

### Objeto renderizado

![](../render/slide-28.png)

### Fala canônica

Aqui, referência anotada significa o conjunto de respostas que usamos para conferir uma descrição, não o catálogo SINAPI inteiro. A anotação teve sugestões automáticas, mas os códigos aceitos foram conferidos por mim, engenheiro civil, consultando o grafo e os documentos SINAPI. Quando a descrição não permite distinguir alternativas tecnicamente compatíveis, a referência conserva mais de um caminho ou código. Não há segunda anotação independente documentada. Os modelos são avaliados contra esse conjunto; suas próprias respostas não se tornam automaticamente a verdade de avaliação.

## Slide 029 — O protocolo distingue k de K

### Texto HTML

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

Temperatura 0; saídas não resolvidas contam como erro final.

Etapas anteriores à recuperação são reutilizadas entre valores de k.

Mesmas entradas, universo e limite final; núcleo de instruções comum, com pós-controles diferentes. Ver fronteiras de recepção na tela 21.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 29: O protocolo distingue k de K

### Objeto renderizado

![](../render/slide-29.png)

### Fala canônica

Comparamos as duas estratégias com GPT-5.4 nano e Gemini 3.1 Flash Lite, usando limites de cinco, dez e quinze candidatos. O k minúsculo limita a lista oferecida à decisão; o K maiúsculo limita a resposta final a três serviços. As chamadas usam temperatura zero, e o protocolo considera saídas finais vazias ou não resolvidas como erros de Hit@3. Solicitamos saídas estruturadas quando o modelo e o provedor oferecem suporte. No protocolo relatado, falhas de estrutura, respostas indisponíveis e rótulos inválidos são condições não resolvidas; isso não significa que todas as recepções executem os mesmos controles de validade. Antes da comparação, normalizamos rótulos textuais para maiúsculas, removemos diacríticos e reduzimos sequências de espaços a um; nos valores de atributos, também retiramos os espaços internos. Assim, os valores 100 MM e 100MM têm a mesma forma normalizada. Na proposta, as etapas anteriores à recuperação são executadas por modelo e descrição e reaproveitadas ao variar k. Os contadores de cada condição representam o caminho completo atribuído a ela, não autorização para somar repetidamente o trabalho compartilhado. Mesmas entradas e limite final não significam pós-controles idênticos: como vimos na tela 21, o híbrido também confere pertencimento à lista, deduplica códigos e recupera as descrições oficiais, enquanto a recepção da proposta limita a quantidade. Comparamos implementações completas.

## Slide 030 — Recuperar um alvo não é o mesmo que selecioná-lo

### Texto HTML

Referência anotada

{ A }

EXEMPLO DIDÁTICO

Lista candidata

A

B

C

Candidate Recall: acerto

Saída final

B

Hit@3: erro

Candidate Recall@k: ao menos um código aceitável entre os candidatos.

Hit@3: ao menos um código aceitável entre as até três saídas finais.

Hit@3 não exige que todas as saídas sejam aceitáveis.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 30: Recuperar um alvo não é o mesmo que selecioná-lo

### Objeto renderizado

![](../render/slide-30.png)

### Fala canônica

As duas métricas observam momentos diferentes. Candidate Recall@k registra se a lista candidata contém pelo menos um alvo da referência; Hit@3 verifica essa presença na seleção final. No exemplo didático, a referência é A, a recuperação oferece A, B e C, mas o modelo devolve somente B: a recuperação teve sucesso e a vinculação final não. Se a resposta fosse A e B, Hit@3 contaria acerto, embora B não fosse aceitável. Nas etapas intermediárias, usamos métricas próprias dos conjuntos de rótulos ou atributos, que não devem ser confundidas com acerto final.

## Slide 031 — Como avaliamos os conjuntos de decisões

### Texto HTML

Precisão = acertos previstos / total previsto; revocação = acertos previstos / total esperado [Manning et al., 2008].

F1 = 2 × precisão × revocação / (precisão + revocação) [Manning et al., 2008].

ESPERADO · EXEMPLO SINTÉTICO

material

PVC

dimensão

100 mm

PREVISTO · EXEMPLO SINTÉTICO

material

PVC

dimensão

75 mm

50%

Precisão · revocação · F1

1 acerto · 1 indevido · 1 ausente

Na avaliação de atributos: calcular por descrição, depois tirar a média dos casos elegíveis.

Convenção do avaliador: denominadores nulos produzem zero; quando precisão + revocação = 0, F1 = 0.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 31: Como avaliamos os conjuntos de decisões

### Objeto renderizado

![](../render/slide-31.png)

### Fala canônica

Precisão mede a fração aceitável do que foi previsto, enquanto revocação mede a fração recuperada do conjunto esperado [Manning et al., 2008]. F1 combina as duas pela média harmônica, que é duas vezes seu produto dividido por sua soma quando essa soma é positiva [Manning et al., 2008]. No avaliador de atributos, frações com denominador zero e F1 com soma zero recebem o valor zero. Neste exemplo sintético, material PVC coincide, mas dimensão 75 milímetros não coincide com dimensão 100 milímetros: temos um par correto, um falso positivo e um falso negativo. As duas frações e o F1 valem cinquenta por cento. Nos resultados de atributos, calculamos o F1 de cada descrição e depois a média entre os casos elegíveis; não somamos todos os pares do benchmark para produzir um único F1 micro.

## Slide 032 — Hit@3 maior nos seis pares observados

### Texto HTML

N = 354 descrições por condição

Proposta com grafo

Comparador híbrido

GEMINI · k = 15

96,61%

342 / 354 · proposta

82,49%

292 / 354 · híbrido

+14,12

pontos percentuais

Hit@3 (%) · escala de 0 a 100. Comparação descritiva de sistemas completos; não isola o efeito causal da ontologia.

### Texto SVG

0

20

40

60

80

100

GPT-5.4 nano

k = 5

86,72%

61,86%

k = 10

87,85%

71,47%

k = 15

87,85%

77,12%

Gemini 3.1 Flash Lite

k = 5

95,20%

62,43%

k = 10

96,33%

72,60%

k = 15

96,61%

82,49%

### Labels e textos alternativos do DOM

Slide 32: Hit@3 maior nos seis pares observados

Hit@3 dos dois métodos nas seis condições publicadas, em escala de 0 a 100 por cento

### Objeto renderizado

![](../render/slide-32.png)

### Fala canônica

A proposta apresentou Hit@3 maior nos seis pares de modelo e limite de candidatos avaliados. Na condição Gemini com k igual a quinze, foram 342 descrições com acerto, contra 292 no comparador: 96,61% e 82,49%, uma diferença de 14,12 pontos percentuais. O maior Hit absoluto da proposta e o maior ganho comparativo não são a mesma condição: o maior ganho, 32,77 pontos, ocorre com Gemini e k igual a cinco. São comparações descritivas de implementações completas, não prova de superioridade universal ou do efeito isolado da ontologia.

## Slide 033 — Alvos disponíveis na lista candidata

### Texto HTML

N = 354 descrições por condição

Proposta com grafo

Comparador híbrido

GEMINI · k = 15

97,46%

345 / 354 · proposta

83,05%

294 / 354 · híbrido

3 casos

entre presença e seleção final na proposta

Candidate Recall@k (%) · escala de 0 a 100. Presença de ao menos um alvo nos candidatos, não de todos.

### Texto SVG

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

### Labels e textos alternativos do DOM

Slide 33: Alvos disponíveis na lista candidata

Candidate Recall dos dois métodos nas seis condições publicadas, em escala de 0 a 100 por cento

### Objeto renderizado

![](../render/slide-33.png)

### Fala canônica

A tabela de recuperação pergunta se um código aceitável estava disponível antes da seleção final. Com Gemini e k igual a quinze, isso ocorreu em 345 descrições na proposta, ou 97,46%, contra 294, ou 83,05%, no comparador. O Hit final da proposta foi 96,61%, correspondente a 342 descrições. A diferença de três casos entre essas contagens ajuda a separar disponibilidade e escolha, mas não substitui examinar os registros de erro. A interpretação de recuperar como condição para selecionar pressupõe que a saída respeite a lista candidata; a fronteira de validação já apresentada continua válida.

## Slide 034 — Diagnóstico das decisões de roteamento

### Texto HTML

Gemini · k = 15 · n = 354.

Etapa

Métrica

n

Valor

Classe SINAPI

F1

354

99,72%

Grupo funcional

Hit

354

98,87%

Documentação

Hit

354

97,74%

Componente

Hit

354

98,31%

Métricas de etapas, não um funil cumulativo homogêneo.

F1 de classe avalia a lista de rótulos; não é acerto da primeira opção. Hit preserva ao menos uma alternativa compatível.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 34: Diagnóstico das decisões de roteamento

### Objeto renderizado

![](../render/slide-34.png)

### Fala canônica

Na configuração destacada, a classe teve F1 de 99,72%; os Hits de grupo funcional, documentação e componente foram 98,87%, 97,74% e 98,31%. O F1 da classe avalia a lista produzida e não deve ser chamado de acerto da primeira opção prevista. O Hit das etapas de roteamento verifica se ao menos um rótulo compatível permaneceu na saída. Esses resultados não formam uma sequência de percentuais cumulativos: métricas e conjuntos de saída têm significados próprios. O diagnóstico localiza etapas a examinar, sem garantir que uma etapa correta preserve todas as combinações necessárias.

## Slide 035 — Atributos: medida e subconjuntos diferentes

### Texto HTML

Top-1: primeira opção de componente produzida.

COM ATRIBUTOS NA REFERÊNCIA

91,32%

n = 348 descrições

Média de F1 por descrição

COMPONENTE TOP-1 CORRETO

93,22%

n = 325 descrições

Subconjunto com atributos gold e
componente top-1 correto

Subconjunto condicional, não efeito causal demonstrado.

Gemini 3.1 Flash Lite · k = 15. Os conjuntos e denominadores são diferentes; não interpretar como uma correção causal controlada.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 35: Atributos: medida e subconjuntos diferentes

### Objeto renderizado

![](../render/slide-35.png)

### Fala canônica

O F1 de atributos é calculado por descrição e depois recebe média entre os casos elegíveis. Os 91,32% consideram 348 descrições com atributos na referência. Neste diagnóstico, top-1 designa a primeira opção de componente produzida, não a melhor alternativa escolhida depois de conhecer a resposta. Os 93,22% usam um subconjunto de 325 descrições que também satisfaz a condição de componente top-1 correto no avaliador. Não é o mesmo que selecionar qualquer Hit positivo entre todas as alternativas de componente. A diferença entre as médias descreve esses subconjuntos; não demonstra que corrigir componentes causaria exatamente esse aumento em qualquer entrada.

## Slide 036 — Mais chamadas e tokens no caminho completo

### Texto HTML

Chamadas por descrição

1 híbrido

6,31 proposta/GPT

6,35 proposta/Gemini

Modelo

k

Híbrido

Proposta

Razão

Δ Hit@3

GPT-5.4 nano

5

2,9k

14,6k

4,99×

24,86 pp

GPT-5.4 nano

10

5,0k

16,2k

3,25×

16,38 pp

GPT-5.4 nano

15

7,0k

17,4k

2,49×

10,73 pp

Gemini 3.1 Flash Lite

5

2,8k

16,1k

5,66×

32,77 pp

Gemini 3.1 Flash Lite

10

5,1k

17,8k

3,50×

23,73 pp

Gemini 3.1 Flash Lite

15

7,4k

19,4k

2,64×

14,12 pp

Tokens não são preço nem latência.

Tokens médios por descrição em milhares, como no artigo; razões calculadas dos totais não arredondados. Contadores atribuídos ao caminho completo, com etapas compartilhadas entre valores de k.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 36: Mais chamadas e tokens no caminho completo

### Objeto renderizado

![](../render/slide-36.png)

### Fala canônica

Token é uma unidade de texto processada pelo modelo e pode ser apenas parte de uma palavra (Google, Gemini API, s.d.). Nesta tabela, usamos os totais de tokens registrados nos metadados de uso das chamadas de LLM atribuídas ao caminho completo e calculamos a média por descrição. A proposta usa várias decisões de modelo antes da seleção final, enquanto o comparador usa uma chamada por descrição. As médias atribuídas ao caminho completo foram 6,31 chamadas com GPT e 6,35 com Gemini. As etapas comuns aos valores de k são atribuídas a cada caminho; somar essas condições como execuções físicas independentes mudaria a medida. Nas seis condições, as razões de tokens entre proposta e comparador variaram de 2,49 a 5,66. Para Gemini com quinze candidatos, a razão é 2,64, calculada dos totais não arredondados. A tabela mostra médias arredondadas, por isso não devemos reconstruir a razão dividindo apenas esses números abreviados. Esses indicadores não medem preço, tempo de resposta ou custo integral de implantação.

## Slide 037 — Menos saídas vazias não significa rejeição correta

### Texto HTML

Descrições sem código final · N = 354 por condição

Método / modelo

k = 5

k = 10

k = 15

Proposta · GPT-5.4 nano

27

23

24

Proposta · Gemini 3.1 Flash Lite

7

5

6

Híbrido · GPT-5.4 nano

53

40

40

Híbrido · Gemini 3.1 Flash Lite

67

40

25

Todos os 354 casos têm referência não vazia.

Valores centrais do híbrido: detalhe dos registros preservados. Menos saídas vazias não demonstra rejeição correta de casos incompatíveis nem o motivo interno de uma decisão.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 37: Menos saídas vazias não significa rejeição correta

### Objeto renderizado

![](../render/slide-37.png)

### Fala canônica

Os registros mostram menos descrições sem código final na proposta em todas as condições comparadas. O artigo explicita as três contagens da proposta e os extremos do comparador; os valores intermediários do comparador aqui mostrados vêm da conferência dos registros preservados. Isso detalha a mesma avaliação, não acrescenta uma amostra. Como todas as entradas deste benchmark têm referência não vazia, uma saída vazia não demonstra rejeição correta de um serviço incompatível. Tampouco a redução dessas saídas, sozinha, prova o motivo interno pelo qual o modelo decidiu responder.

## Slide 038 — O trace ajuda a localizar onde o alvo se perde

### Texto HTML

Rótulos escolhidos · atributos · candidatos · seleção.

01

Roteamento

02

Componente

03

Atributos

04

Recuperação e corte

05

Seleção

Círculos: alvos aceitáveis hipotéticos; cheio = mantido; contorno = ausente após recuperação e corte.

Procurar o primeiro descarte de todas as alternativas compatíveis.

Erros: informação ausente, roteamento, componente, atributos, recuperação ou seleção.

Diagrama conceitual, não erro observado específico. Diagnóstico das saídas, não acesso ao raciocínio interno do modelo. O registro de consulta da ramificação conserva a última consulta expandida.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 38: O trace ajuda a localizar onde o alvo se perde

### Objeto renderizado

![](../render/slide-38.png)

### Fala canônica

O método preserva hipóteses intermediárias, atributos, candidatos e serviços selecionados. Podemos confrontar esse percurso com as alternativas da referência e procurar o primeiro estágio em que nenhuma opção compatível permanece. Neste diagrama conceitual, os círculos acompanham apenas alvos aceitáveis hipotéticos, não todos os serviços: cheios significam preservados, e contornos indicam ausência após recuperação e corte. Atributos divergentes podem mudar a pontuação e a ordenação, mas não são uma conjunção rígida que elimine diretamente os serviços; por isso, o destaque fica na lista após recuperação e corte. Ainda podem existir candidatos não aceitáveis nessa lista. Não atribuímos uma causa comprovada a um caso real. No diagnóstico publicado, aparecem informação insuficiente, atributos ausentes ou divergentes, confusões de documento ou componente e ambiguidades entre serviços próximos. O trace torna as saídas examináveis, mas não revela os internos do modelo nem garante que toda consulta expandida esteja preservada: o registro de consulta guardado por ramificação conserva apenas a última consulta expandida. Rastreabilidade é uma condição de inspeção, não prova automática de correção.

## Slide 039 — O que esta avaliação não demonstra

### Texto HTML

ALCANCE DA EVIDÊNCIA

01

Duas classes de instalações e três projetos.

02

Referência assistida, sem segunda anotação independente documentada.

03

Descrições com referência não vazia; não mede rejeição fora do recorte.

04

Dependência da representação, dos metadados e das saídas dos modelos.

Comparação de sistemas completos, não ablação causal da ontologia.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 39: O que esta avaliação não demonstra

### Objeto renderizado

![](../render/slide-39.png)

### Fala canônica

O alcance está limitado ao recorte representado e às descrições dos três projetos. A referência depende da conferência do autor e admite alternativas quando faltam distinções técnicas. Não avaliamos aqui um orçamento completo nem a rejeição correta de entradas incompatíveis com todo o catálogo. As duas abordagens dependem de informações do catálogo, e a proposta também depende das decisões que constroem e percorrem o grafo. Os resultados não isolam a ontologia de todos os demais componentes e não devem ser estendidos automaticamente a outras classes ou tipos de documento. No benchmark, as descrições de planilha frequentemente são curtas e reúnem termos relevantes em um item. Esse formato pode favorecer a busca híbrida quando o serviço correto compartilha termos explícitos com a entrada e se permite uma lista candidata maior; é uma possibilidade discutida, não um efeito causal isolado por esta comparação.

## Slide 040 — Próximas investigações

### Texto HTML

AGENDA DE PESQUISA

01

Ampliar classes SINAPI representadas.

02

Aperfeiçoar normalização e mapeamentos.

03

Avaliar descrições narrativas mais longas.

04

Investigar pós-validação simbólica dos serviços selecionados.

Propostas de continuidade, não capacidades já demonstradas.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 40: Próximas investigações

### Objeto renderizado

![](../render/slide-40.png)

### Fala canônica

O artigo propõe ampliar o grafo, melhorar a normalização, avaliar documentos narrativos e investigar pós-validação simbólica. Documentos mais longos podem distribuir informação por várias frases ou seções; verificar uma vantagem nesse cenário ainda exige outro desenho de avaliação. A pós-validação também é uma agenda pertinente às fronteiras que mostramos, não um controle que vamos declarar retroativamente executado. Essas direções continuam propostas de pesquisa.

## Slide 041 — Representação explícita, uso operacional, evidência

### Texto HTML

Descrição de projeto

Serviços de referência

Representação: documentos, componentes, características e serviços conectados.

Método: opções do grafo + interpretação + consulta + seleção.

Evidência: Hit@3 maior nos seis pares; mais tokens no caminho destacado.

Obrigado. Perguntas?

Renato Ramos · Renato Fileto — UFSC
Diego Calvetti — UC Chile

Código e dados

github.com/rrdls/
sinapi-kg-entity-linking

### Texto SVG

### Labels e textos alternativos do DOM

Slide 41: Representação explícita, uso operacional, evidência

Abrir repositório do estudo no GitHub

QR code para https://github.com/rrdls/sinapi-kg-entity-linking

### Objeto renderizado

![](../render/slide-41.png)

### Fala canônica

Voltando à pergunta inicial, a proposta apresentou Hit@3 maior que o comparador nos seis pares avaliados, com maior uso de chamadas e tokens. A contribuição reúne uma representação técnica do catálogo, um modo de utilizá-la durante a interpretação e a recuperação, e evidência comparativa com diagnósticos examináveis. O resultado é vinculação de descrições a serviços no recorte avaliado, não geração de um orçamento completo nem garantia irrestrita de compatibilidade. Obrigado.

## Slide 042 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

### Texto HTML

Renato Ramos · Renato Fileto

Universidade Federal de Santa Catarina

Diego Calvetti

Pontificia Universidad Católica de Chile

Descrição

LLM + grafo

Serviços SINAPI

Renato Ramos · Renato Fileto — UFSC | Diego Calvetti — UC Chile

### Texto SVG

### Labels e textos alternativos do DOM

Slide 42: Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

Síntese da tarefa, não o fluxo detalhado do método

Documento técnico ilustrativo

UFSC

Departamento de Informática e Estatística · CTC · UFSC

UC Chile

BRACIS 2026 · Brazilian Conference on Intelligent Systems

### Objeto renderizado

![](../render/slide-42.png)

### Fala canônica

Deixo o título e os autores na tela durante as perguntas. As referências completas estão nos próximos slides, para consulta quando necessário.

## Slide 043 — Referências: domínio e vinculação

### Texto HTML

01

TRIBUNAL DE CONTAS DA UNIÃO. Orientações para elaboração de planilhas orçamentárias de obras públicas. Brasília: TCU, 2014.

02

IBGE. Sistema nacional de pesquisa de custos e índices da construção civil: métodos de cálculo. Rio de Janeiro: IBGE, 2017. Relatórios metodológicos, v. 43. ISBN 978-85-240-4408-3.

03

CAIXA ECONÔMICA FEDERAL. SINAPI: caderno técnico de composições — instalações prediais de esgoto: tubos e conexões. Última atualização: ago. 2023; aferição: ago. 2022. Versão documental preservada localmente.

04

SEVGILI, Özge; SHELMANOV, Artem; ARKHIPOV, Mikhail; PANCHENKO, Alexander; BIEMANN, Chris. Neural Entity Linking: A Survey of Models Based on Deep Learning. Semantic Web, v. 13, n. 3, p. 527–570, 2022. DOI: 10.3233/SW-222986. Conteúdo consultado: arXiv:2006.00575v4, 7 abr. 2022.

05

MANNING, Christopher D.; RAGHAVAN, Prabhakar; SCHÜTZE, Hinrich. Introduction to Information Retrieval. Cambridge University Press, 2008. Edição HTML dos autores; seções Dot products e Evaluation of unranked retrieval sets.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 43: Referências: domínio e vinculação

### Objeto renderizado

![](../render/slide-43.png)

### Fala canônica

Estas são as fontes de contexto, do catálogo SINAPI, de vinculação de entidades e das medidas de avaliação usadas na apresentação. A entrada de Sevgili distingue a publicação da versão do manuscrito efetivamente consultada; a entrada da CAIXA identifica a atualização do caderno, sem confundi-la com a data de aferição.

## Slide 044 — Referências: trabalhos relacionados

### Texto HTML

01

GATTO, Chiara; MIRARCHI, Claudio; PAVAN, Alberto. Towards Automation in Cost Estimation: LLM-based Methodology for Classifying and Extracting Cost Data from Tender Documents. European Conference on Computing in Construction, 2025. DOI: 10.35490/EC3.2025.370.

02

SOUSA, Luís Jacques de; MARTINS, João Poças; SANHUDO, Luís; SILVA, João Miguel. Portuguese Construction Dataset for AI: BOQ Text Extraction and Synthetic Data Augmentation Using LLMs. European Conference on Computing in Construction, 2025. DOI: 10.35490/EC3.2025.454.

03

BOSCARIOL, Marta; MESCHINI, Silvia; TAGLIABUE, Lavinia Chiara. A Methodological Approach to Asset Information Management via Knowledge Graphs and Large Language Models. European Conference on Computing in Construction, 2024. DOI: 10.35490/EC3.2024.286.

04

IRANMANESH, Sima; SAADANY, Hadeel; VAKAJ, Edlira. LLM-assisted Graph-RAG Information Extraction from IFC Data. European Conference on Computing in Construction, 2025. DOI: 10.35490/EC3.2025.366.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 44: Referências: trabalhos relacionados

### Objeto renderizado

![](../render/slide-44.png)

### Fala canônica

Aqui estão os quatro trabalhos relacionados efetivamente usados. A consulta de cada obra tem o alcance registrado na bibliografia de apoio; apresentar a referência completa não significa que tenhamos consultado integralmente todas as suas versões.

## Slide 045 — Referências: representação

### Texto HTML

01

HERMAN, Ivan. Tutorial on Semantic Web Technologies. W3C, Trento, 14 dez. 2005. Página 49 do PDF: distinção TBox/ABox.

02

W3C. RDF 1.1 Concepts and Abstract Syntax. Editores: Richard Cyganiak, David Wood e Markus Lanthaler. W3C Recommendation, 25 fev. 2014.

03

SUÁREZ-FIGUEROA, Mari Carmen; GÓMEZ-PÉREZ, Asunción; FERNÁNDEZ-LÓPEZ, Mariano. The NeOn Methodology framework: A scenario-based methodology for ontology development. Applied Ontology, v. 10, n. 2, 2015. DOI: 10.3233/AO-150145.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 45: Referências: representação

### Objeto renderizado

![](../render/slide-45.png)

### Fala canônica

Aqui estão as referências da representação: a distinção entre terminologia e instâncias, o modelo RDF e a metodologia NeOn. A extensão do conteúdo consultado permanece indicada na bibliografia de apoio.

## Slide 046 — Referências: recuperação e código

### Texto HTML

01

ZHANG, Yanzhao; LI, Mingxin; LONG, Dingkun; ZHANG, Xin; LIN, Huan; YANG, Baosong; XIE, Pengjun; YANG, An; LIU, Dayiheng; LIN, Junyang; HUANG, Fei; ZHOU, Jingren. Qwen3 Embedding: Advancing Text Embedding and Reranking Through Foundation Models. arXiv:2506.05176v1, 2025. Versão v1 consultada; o registro informa versão posterior.

02

QDRANT. fastembed/sparse/bm25.py. FastEmbed, tag v0.8.0, 2026; release de 23 mar. 2026. Código-fonte versionado; não é prova do ambiente histórico completo.

03

CORMACK, Gordon V.; CLARKE, Charles L. A.; BÜTTCHER, Stefan. Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods. SIGIR, 2009, p. 758–759. DOI: 10.1145/1571941.1572114.

04

RAMOS, Renato; FILETO, Renato; CALVETTI, Diego. Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items. Artigo apresentado no ENIAC; fonte autoral local preservada.

05

AUTORES DO ESTUDO. Implementação da vinculação guiada pelo grafo, comparador híbrido e avaliador. Código-fonte autoral preservado no projeto; arquivos consultados identificados por hashes no inventário. Repositório declarado no artigo.

06

GOOGLE. Understand and count tokens. Gemini API — Google AI for Developers, s.d. Acesso em: 18 out. 2026. Fonte conceitual; não comprova o tokenizador histórico do experimento.

### Texto SVG

### Labels e textos alternativos do DOM

Slide 46: Referências: recuperação e código

### Objeto renderizado

![](../render/slide-46.png)

### Fala canônica

Estas são as referências de recuperação, das dependências técnicas e dos materiais autorais do estudo. As versões de Qwen e FastEmbed identificam o material consultado; não substituem o registro do ambiente histórico dos experimentos. O artigo e a implementação são materiais próprios, separados do crédito aos conceitos e às dependências de terceiros.

