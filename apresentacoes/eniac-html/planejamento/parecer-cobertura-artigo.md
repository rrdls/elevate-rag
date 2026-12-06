# Parecer diagnóstico de cobertura do artigo ENIAC

Data: 17 de outubro de 2026. Responsável: agente revisor `html_article_coverage`.

Este parecer inventaria o artigo diretamente e propõe a cobertura de uma apresentação sem limite de tempo ou de telas. Não aprova cientificamente o roteiro, os slides ou o artigo inteiro, não altera esses materiais e não substitui a conferência final do coordenador. A dissertação pode detalhar conceitos e mecanismos, mas seus resultados adicionais não se tornam resultados publicados no artigo.

## 1. Contrato e material efetivamente examinado

- Operação: diagnóstico de cobertura e dependências explicativas, em português, para cientistas da computação sem pressupor formação em Engenharia Civil.
- Texto-base: [artigo completo](../../../artefatos-artigo/template-latex/sbc-template.tex), 277 linhas; SHA-256 `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d`.
- Bibliografia inventariada: [arquivo BibTeX](../../../artefatos-artigo/template-latex/sbc-template.bib); SHA-256 `45f4b500c370c6ae27dff66e2dd0ec73503bae4eab673c0d0d2bd37de731dcde`.
- Figura examinada visualmente: [visão geral publicada](../../../artefatos-artigo/template-latex/ENIAC-CHAIN_KG.png); SHA-256 `1df2eea796a96f2178ff21bb445e3df8226d4ff1a7c3641b8843a62b0db555ef`.
- Mecanismos confrontados pontualmente: `src/chain_kg/graphdb_store.py:518–689`; `src/chain_kg/pipeline.py:404–424,1284–1311,2128–2212,2505–2579`; `src/sinapi/qdrant_simple.py:350–393`.
- Complementação consultada: trechos de construção, modelo conceitual e fronteiras em `textos/grafo-sinapi.tex`, e recuperação/desambiguação em `textos/metodo-vinculacao.tex`, na dissertação atual. Os títulos do referencial foram inventariados para localizar definições, sem declarar nova auditoria integral desses capítulos.
- Skill aplicada à análise: `write-scientific-text`, versão local; lidos os critérios e os recursos obrigatórios de protocolo, ciclo de fontes, evidências e atribuição.
- Fronteira da evidência: os números abaixo foram transcritos do artigo e cotejados entre seus trechos/tabelas; este parecer não repete a auditoria dos 4.248 registros experimentais nem declara os 19 trabalhos citados relidos integralmente nesta rodada.

## 2. Diagnóstico executivo

Recomendo um roteiro mestre em aproximadamente 43 telas, ajustável durante a criação, sem tentar preencher uma cota. A função desse número é permitir uma ideia e uma operação visual principal por tela, não aumentar o material artificialmente.

O eixo narrativo deve ser: projeto e orçamento → decisão técnica do catálogo → formulação como vinculação de entidades → representação SINAPI → decisões guiadas pelo grafo → comparação experimental → desempenho e contrapartidas → limites e contribuição. Esse encadeamento é minha proposta editorial, não uma sequência obrigatória do artigo.

As maiores perdas de cobertura da versão curta, diante do escopo ampliado, seriam deixar apenas nomeados os mecanismos de normalização/expansão, pontuação/cortes, referência anotada, recuperação híbrida e diagnóstico por etapas. O artigo descreve esses assuntos em sua abordagem e avaliação; a apresentação ampliada deve torná-los reconstruíveis, não apenas copiar os rótulos. [Artigo, abordagem e experimentos](../../../artefatos-artigo/template-latex/sbc-template.tex:82).

Há três cuidados de precisão que não devem ser omitidos:

1. Atributos influenciam o escore de recuperação; na implementação consultada, não são um filtro obrigatório que exija coincidência de todos os pares. [Código, recuperação](../../../src/chain_kg/graphdb_store.py:518).
2. Copiar exclusivamente códigos candidatos é uma regra solicitada ao modelo; o esquema de recepção consultado limita o tamanho, mas não enumera/verifica os códigos permitidos. [Código, esquema e coerção](../../../src/chain_kg/pipeline.py:404), [chamada de desambiguação](../../../src/chain_kg/pipeline.py:2128).
3. Hit@3 significa presença de ao menos um alvo aceitável, não três saídas corretas, código único recuperado ou orçamento completo validado. [Artigo, métricas e limitações](../../../artefatos-artigo/template-latex/sbc-template.tex:151).

## 3. Inventário de cobertura conceitual e metodológica

| Núcleo | Conteúdo que precisa aparecer ou ser explicado | Âncora no artigo / cuidado de apresentação |
| --- | --- | --- |
| Contexto | Projetos geram especificações, listas/planilhas; orçamento precisa associar descrições a itens padronizados. | Introdução, linhas 39–41. Ilustrar projeto → descrição → serviço de referência; não alegar que o método calcula todo o orçamento. |
| SINAPI | Catálogo técnico, não simples tabela de preços ou rótulos; responsabilidade institucional IBGE/CAIXA. | Introdução, linha 41. Retomar fontes institucionais primárias para novas frases externas. |
| Distinções da Engenharia Civil | Material/insumo, componente, serviço/composição, fornecimento e instalação, dimensão nominal, ramal, prumada e subcoletor. | Introdução e exemplo, linhas 41,96–106. Mostrar visualmente o significado; não fazer a pia inteira parecer um insumo da composição do tubo. |
| Problema | Compatibilidade técnica além de proximidade textual; associação a entidades de um catálogo de referência. | Introdução, linhas 39–49; formulação, linha 72. |
| Entrada/saída | Uma descrição `d_i`; saída ordenada de serviços do universo do grafo, limitada posteriormente a `K`. | Linhas 72,96,106. Usar um exemplo antes da notação. |
| Pergunta | Quanto a vinculação em etapas guiada pelo KG melhora a tarefa em relação à recuperação dense–sparse seguida de desambiguação? | Linha 47. Não reformular como prova isolada de que ontologias causam melhoria. |
| Contribuições | Grafo SINAPI, método em etapas e avaliação com diagnóstico de erros. | Linha 51. Cada contribuição deve ter uma evidência/explicação posterior. |
| Trabalhos relacionados: textos de custos | Extração, classificação, datasets/BoQ e vínculo com referências; diferenças de tarefa, saída e restrições. | Seção 2, linhas 57–63. Não transformar apresentação em revisão exaustiva. |
| Trabalhos relacionados: KG+LLM | Integração, consulta de ativos/IFC, extração e seleção de produtos; comparação com decisões intermediárias restringidas pelo catálogo. | Seção 2, linhas 61–63. Confrontar originais antes de ampliar afirmações negativas sobre cada obra. |
| Ontologia versus grafo | Vocabulário/esquema e instâncias; RDF, relações, registros de serviços. | Linhas 85–89. TBox/ABox pode esclarecer, sem sugerir inferência OWL ou axiomatização completa não executada. |
| Processo de construção | Documentação não ontológica → extração/reengenharia → entidades/relações → RDF materializado; orientação NeOn. | Linha 87 e faixa superior da figura. Detalhes executáveis podem vir da dissertação/código com escopo explicitado. |
| Modelo operacional do KG | Classe, grupo funcional, caderno/unidade documental, componente normalizado/original, atributo, valor e serviço. | Linhas 85,94–106. Relações do desenho devem corresponder às relações realmente representadas, não a setas decorativas. |
| Escopo do grafo | Instalações hidrossanitárias e elétricas do recorte, não todo o SINAPI. | Linha 85; contagens na seção 4 deste parecer. |
| Uso do grafo durante a interpretação | Opções admissíveis entram nos prompts intermediários e também na recuperação. | Linha 94 e figura: há setas do KG para as cinco escolhas iniciais e para recuperação. Não mostrar o KG apenas ao final. |
| Preparação de entrada | Concatenar seção, subseção, item e descrição; quantidade, unidade e metadados ficam na proveniência, sem atuar como evidência de vinculação no relato. | Linha 96. Distinguir dimensão nominal escrita na descrição da unidade/quantidade da linha. |
| Roteamento | Uma classe; até três grupos, documentos e componentes; múltiplas rotas preservam alternativas compatíveis. | Linhas 98,140. Não desenhar todas as etapas como classificação exclusivamente de rótulo único. |
| Resolução/expansão | Selecionar grupo normalizado como `TUBO`, expandi-lo aos componentes originais por documentação e processar ramificações. | Linhas 100,104. Mostrar por que uma família abstrata evita exigir antecipadamente a condição de instalação omitida. |
| Atributos | Opções e valores por ramificação; exemplo `DIMENSAO_NOMINAL=100 MM`; retirar vazios/nulos/não aplicáveis/não listados. | Linha 102. Não inventar material ou localização ausentes do texto. |
| Recuperação simbólica | Filtros estruturais, expansão, coincidências exatas de atributos, união, deduplicação, ordenação e corte. | Linha 104; mecanismo preciso no código. Mostrar uma tabela pequena de candidatos/escores, identificando-a como sintética se não for trace real. |
| Desambiguação | Recebe candidatos e metadados; copia até `K` códigos/descrições; pode devolver vazio; múltiplas respostas atendem descrições subespecificadas. | Linhas 106,135. Separar instrução, validação estrutural e compatibilidade semântica. |
| Rastreabilidade | Entrada, hipóteses, atributos, candidatos, seleção; primeiro ponto em que todas as opções de referência se perdem. | Linha 106. Não chamar o trace de garantia de decisão correta ou explicação causal fiel dos internos do LLM. |
| Baseline: indexação | Um registro por serviço, descrição oficial como texto, demais campos como metadados. | Linha 131. Não dizer que o baseline não tem acesso a informação do grafo: ele usa seus registros offline e metadados na desambiguação. |
| Baseline: consulta | Consulta direta, dense com `qwen3-embedding:0.6b`, sparse BM25 via FastEmbed `Qdrant/bm25`, Qdrant e desambiguação. | Linhas 133–135. Explicar representação, ranking e fusão; conferir a versão da dependência antes de atribuir um RRF histórico específico. |
| Comparação | Mesmas entradas, catálogo/escopo, `k` e protocolo final; mudança central é geração de candidatos. | Linhas 114,129–142. Comparação de sistemas completos, não ablação isolada da ontologia. |
| Dados e referência | Origem, extração, deduplicação, exclusões, anotação e conjuntos de alvos aceitáveis. | Linhas 116–122. Apresentar antes das métricas e resultados, separando referência SINAPI de referência anotada. |
| Configuração | Duas estratégias, dois modelos, três `k`; `K=3`; temperatura 0; reaproveitamento das etapas independentes de `k`. | Linhas 140–153. Não confundir temperatura 0 com garantia de determinismo ou correção. |
| Métricas | Hit@3, Candidate Recall@k, métricas por etapa e diagnósticos operacionais. | Linhas 151–159. Dar fórmula verbal e exemplo com conjuntos, não apenas nomes. |
| Discussão | Ganho observado, maior custo em tokens/chamadas, erros, subespecificação, limites e trabalhos futuros. | Linhas 192,221,226–269. Separar observação, hipótese explicativa e proposta. |

## 4. Registro numérico completo do artigo

### 4.1 Escopo, amostra e parâmetros

Os valores desta tabela pertencem ao escopo publicado, não a uma versão potencialmente posterior do grafo ou da dissertação. [Artigo, grafo e desenho experimental](../../../artefatos-artigo/template-latex/sbc-template.tex:85).

| Objeto | Valor publicado | Condição que deve acompanhar o número |
| --- | --- | --- |
| Serviços SINAPI no recorte do KG | 3.174 | Não é todo o catálogo SINAPI. |
| Unidades de documentação técnica | 35 | Recorte do grafo avaliado. |
| Grupos normalizados de componentes | 307 | Não confundir com todos os componentes originais. |
| Tipos de atributos | 133 | Não confundir com valores. |
| Valores de atributos | 1.227 | Recorte representado. |
| Projetos públicos | 3 | UBS Porte I, Creche Pré-Escola Tipo 1, CEU da Cultura — Núcleo Básico. |
| Fontes de planilhas | 7 | Origem da extração, não sete projetos. |
| Descrições extraídas | 813 | Antes de consolidação de duplicatas exatas. |
| Descrições únicas | 683 | Com proveniência preservada. |
| Descrições anotadas avaliadas | 354 | Após exclusões; todas com ao menos um alvo válido. |
| Códigos-alvo distintos | 332 | Não significa um código único por descrição. |
| Modelos de LLM | 2 | `openai/gpt-5.4-nano`, `google/gemini-3.1-flash-lite`. |
| Tamanhos de lista candidata | `k=5,10,15` | Máximo global passado à desambiguação. |
| Limite de saída | `K=3` | Até três serviços finais; diferente de `k`. |
| Limite de grupos/documentos/componentes | Até 3 em cada etapa | Preserva múltiplas rotas; classe é de rótulo único. |
| Temperatura | 0 | Configuração publicada, não garantia de acerto. |

### 4.2 Tabela 1: desempenho final e recuperação

Reproduzir todos os seis pares em gráfico/tabela legível, separando a métrica final da métrica de candidatos; os valores abaixo são percentuais, salvo a diferença, em pontos percentuais. [Artigo, Tabela 1](../../../artefatos-artigo/template-latex/sbc-template.tex:181).

| Modelo | k | KG Hit@3 | Base Hit@3 | Δ pp | KG Candidate Recall@k | Base Candidate Recall@k |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-5.4-nano | 5 | 86,72 | 61,86 | 24,86 | 87,01 | 62,71 |
| GPT-5.4-nano | 10 | 87,85 | 71,47 | 16,38 | 88,42 | 74,01 |
| GPT-5.4-nano | 15 | 87,85 | 77,12 | 10,73 | 88,42 | 82,77 |
| Gemini-3.1-flash-lite | 5 | 95,20 | 62,43 | 32,77 | 96,05 | 62,99 |
| Gemini-3.1-flash-lite | 10 | 96,33 | 72,60 | 23,73 | 96,89 | 73,73 |
| Gemini-3.1-flash-lite | 15 | 96,61 | 82,49 | 14,12 | 97,46 | 83,05 |

A tese descritiva autorizada é superioridade observada de Hit@3 nos seis pares avaliados, com diferenças de 10,73–32,77 pp; isso não é prova estatística de superioridade universal. [Artigo, Tabela 1 e interpretação](../../../artefatos-artigo/template-latex/sbc-template.tex:192).

### 4.3 Tabela 2: diagnóstico por etapa

Estes valores são somente da configuração Gemini-3.1-flash-lite com `k=15`; conservar métrica e denominador em cada linha. [Artigo, Tabela 2 e contexto](../../../artefatos-artigo/template-latex/sbc-template.tex:197).

| Etapa | Métrica | n | Valor (%) |
| --- | --- | ---: | ---: |
| Classe SINAPI | F1 | 354 | 99,72 |
| Grupo funcional | Hit | 354 | 98,87 |
| Documentação | Hit | 354 | 97,74 |
| Componente | Hit | 354 | 98,31 |
| Atributos | F1 | 348 | 91,32 |
| Atributos após componente correto | F1 | 325 | 93,22 |
| Recuperação no KG | Candidate Recall@15 | 354 | 97,46 |
| Desambiguação final | Hit@3 | 354 | 96,61 |

Não desenhar esses percentuais como um funil cumulativo homogêneo: misturam F1/Hit e subconjuntos distintos; a própria pontuação de componentes aumenta em relação à documentação. [Artigo, definições e Tabela 2](../../../artefatos-artigo/template-latex/sbc-template.tex:157).

A diferença final de 0,85 pp entre Candidate Recall@15 e Hit@3 deve ser apresentada como diferença entre taxas nesse benchmark, não como uma taxa geral de erro independente do LLM. [Artigo, discussão por etapa](../../../artefatos-artigo/template-latex/sbc-template.tex:221).

### 4.4 Tabela 3: tokens e chamadas

Os tokens são médias por descrição, arredondadas no artigo; a razão publicada usa valores subjacentes e não precisa ser numericamente idêntica à divisão dos valores já arredondados. Não chamar tokens de preço, latência ou consumo energético medido. [Artigo, Tabela 3 e contexto](../../../artefatos-artigo/template-latex/sbc-template.tex:226).

| Modelo | k | Tokens Base | Tokens KG | Razão KG/Base | Δ Hit@3 pp |
| --- | ---: | ---: | ---: | ---: | ---: |
| GPT-5.4-nano | 5 | 2,9 mil | 14,6 mil | 4,99× | 24,86 |
| GPT-5.4-nano | 10 | 5,0 mil | 16,2 mil | 3,25× | 16,38 |
| GPT-5.4-nano | 15 | 7,0 mil | 17,4 mil | 2,49× | 10,73 |
| Gemini-3.1-flash-lite | 5 | 2,8 mil | 16,1 mil | 5,66× | 32,77 |
| Gemini-3.1-flash-lite | 10 | 5,1 mil | 17,8 mil | 3,50× | 23,73 |
| Gemini-3.1-flash-lite | 15 | 7,4 mil | 19,4 mil | 2,64× | 14,12 |

O artigo relata uma chamada LLM por descrição no baseline, contra médias de 6,31 no método proposto com GPT e 6,35 com Gemini; explicar que ramificações podem alterar a quantidade de chamadas. [Artigo, custos](../../../artefatos-artigo/template-latex/sbc-template.tex:226).

### 4.5 Sem resposta e outros diagnósticos

O texto publica os seguintes números de ausência de resposta; nos valores intermediários do baseline, apenas os extremos são informados nesse parágrafo. Não preencher o centro por interpolação ou memória de outro artefato. [Artigo, padrões de erro](../../../artefatos-artigo/template-latex/sbc-template.tex:255).

| Método/modelo | k=5 | k=10 | k=15 |
| --- | ---: | --- | ---: |
| Baseline GPT | 53 | Não informado nesse trecho | 40 |
| Baseline Gemini | 67 | Não informado nesse trecho | 25 |
| KG GPT | 27 | 23 | 24 |
| KG Gemini | 7 | 5 | 6 |

Execução, tamanho de conjunto candidato, taxa de resolução/recuperação e saídas não resolvidas são enumerados como diagnósticos coletados, mas o artigo não apresenta nesta versão uma tabela com todos os seus valores; não inventar uma tabela de latência ou taxas completas para preencher essa promessa. [Artigo, configuração e diagnósticos](../../../artefatos-artigo/template-latex/sbc-template.tex:140).

## 5. Proposta de unidades visuais suficientes

As 43 unidades abaixo são uma proposta de roteiro mestre, não a imposição de 43 arquivos nem de uma duração. Capa, perfil e referências são elementos da apresentação; as unidades científicas derivam dos núcleos da seção 3. Cada unidade precisa de fala própria e representação visual com função identificável.

| Tela sugerida | Pergunta respondida / conteúdo | Objeto visual principal |
| --- | --- | --- |
| 01. Capa | Qual é o artigo e quem o assina? | Título original em inglês; autores e afiliações. |
| 02. Apresentador | Quem está falando? | Foto autorizada; mestrando no PPGCC/UFSC; apoio FAPESC. Não criar biografia adicional. |
| 03. Do projeto ao orçamento | Por que é necessário identificar um serviço? | Prancha/lista/planilha e posição da referência de custos. |
| 04. O que o catálogo representa | O que é item SINAPI e por que não basta um preço? | Serviço/composição contrastado com material isolado. |
| 05. Mesmo tubo, serviços diferentes | Qual diferença técnica muda o código? | Corte predial com ramal/prumada/subcoletor e DN 100 mm. |
| 06. A tarefa computacional | Qual é a entrada e qual é a saída? | Descrição → entidades aceitáveis; formulação de vinculação. |
| 07. Pergunta e contribuições | O que investigamos e entregamos? | Três contribuições conectadas à pergunta comparativa. |
| 08. Textos de custos: extração e classificação | O que as linhas anteriores resolvem? | Matriz curta de tarefa/saída/relação com esta tarefa. |
| 09. Grafos e LLMs: posicionamento | O que muda no uso do conhecimento? | Consulta/integração versus restrição das decisões. |
| 10. Duas camadas conectadas | Como o artefato e a vinculação se relacionam? | Construção offline acima, execução abaixo; KG acessa decisões. |
| 11. Ontologia e instâncias | Qual é a diferença entre esquema e dados? | TBox/ABox com um exemplo de tipo e um serviço real. |
| 12. Modelo conceitual | Como os objetos SINAPI se relacionam? | Grafo rotulado e legível, sem todas as instâncias. |
| 13. Da documentação ao RDF | Como o conhecimento foi construído? | Uma composição/página → caminho → registros RDF. |
| 14. Normalizar sem perder os originais | Por que agrupar componentes? | Um grupo TUBO ligado a diferentes componentes originais. |
| 15. Um serviço concreto no grafo | Como um alvo fica representado? | Subgrafo do código 89714 com relações e valor 100 MM. |
| 16. Escopo do artefato | Qual pedaço do SINAPI foi representado? | Instalações cobertas e cinco contagens publicadas. |
| 17. Da linha à descrição de entrada | Quais campos entram no método? | Linha de planilha com campos usados/proveniência separados. |
| 18. Fluxo completo guiado pelo KG | Quais são as sete etapas? | Visão completa com legenda interpretação/operação simbólica. |
| 19. Preservar rotas compatíveis | Como classe/grupo/documento restringem escolhas? | Caminho do exemplo e seleção múltipla onde permitida. |
| 20. Resolver e expandir o componente | Como TUBO chega às famílias originais? | Zoom na expansão e ramificações documento/componente. |
| 21. Extrair atributos controlados | Como 100 MM vira restrição representada? | Entrada, opções admissíveis, JSON selecionado, valores rejeitados. |
| 22. Consultar e pontuar | Por que um candidato recebe escore? | Filtro estrutural versus coincidências de atributos; exemplo pequeno. |
| 23. Unir, deduplicar, ordenar e cortar | Como se chega aos k candidatos globais? | Listas de duas ramificações; códigos repetidos; top-k. |
| 24. Desambiguar sem fabricar certeza | Quando podem sair vários códigos ou nenhum? | Candidatos 89714/89800/89848, evidência disponível e ausente. |
| 25. Onde uma rota se perde | O que o trace permite diagnosticar? | Entrada/etapas/candidatos/saída e primeira perda de todos os alvos. |
| 26. Comparador: recuperação direta | O que muda no baseline? | Consulta direta a registros indexados e mesma decisão final. |
| 27. Similaridade densa | O que é um embedding e para que serve? | Texto → codificador → vetor → ranking; exemplo sintético rotulado. |
| 28. Evidência esparsa e fusão | Por que combinar lexical e semântico? | Termos/pesos BM25 e união de rankings; parâmetros verificados. |
| 29. O que é mantido igual | A comparação é de quê? | Entradas, catálogo, k e protocolo final compartilhados; geração diferente. |
| 30. Origem e seleção dos dados | Como chegamos às 354 descrições? | Três projetos e fluxo 813→683→354; critérios de exclusão. |
| 31. Referência anotada | Quem decide o que conta como aceitável? | Consulta assistida + conferência humana; conjunto de códigos válidos. |
| 32. Configuração experimental | Quais modelos, limites e execuções? | Matriz 2 estratégias × 2 modelos × 3 k; K=3; temperatura 0. |
| 33. Como medimos acerto | Qual é a diferença entre recuperar e selecionar? | Dois conjuntos com interseção; Candidate Recall@k versus Hit@3. |
| 34. Resultado final em seis pares | O método teve maior Hit@3 em quais condições? | Todos os valores de Hit@3 por modelo e k, escala comparável. |
| 35. Candidatos antes da seleção | Quanto da diferença já aparece na recuperação? | Todos os valores de Candidate Recall@k, comparação com saída final. |
| 36. Diagnóstico das etapas | Que pontos preservam ou perdem caminhos? | Tabela/pequenos gráficos com F1/Hit e n explicitamente distintos. |
| 37. Atributos e subconjuntos | Por que olhar 91,32% e 93,22% separadamente? | Universo 348 versus subconjunto 325 e exemplos de erros de atributo. |
| 38. Mais acerto, mais chamadas e tokens | Qual é a contrapartida? | Todas as razões/valores da Tabela 3 e médias de chamadas. |
| 39. Ausências de resposta | O que acontece quando não sai resposta? | Contagens publicadas, sem inventar intermediários ausentes. |
| 40. Padrões de erro | Quais problemas permanecem? | Subespecificação, ramo incorreto, atributo perdido, ambiguidade final. |
| 41. Limites da evidência | O que o experimento não demonstra? | Escopo, referência multialvo, completude do grafo, modelos e ausência de orçamento integral. |
| 42. Síntese e próximos passos | O que foi demonstrado e o que segue em aberto? | Retorno à descrição→serviço; contribuições; expansão/normalização/documentos longos/pós-validação. |
| 43. Referências e encerramento | Onde conferir fontes e artefatos? | Bibliografia legível/artefatos; distribuir em mais telas se necessário. |

Se a tela 42 ficar sobrecarregada, separar síntese e trabalhos futuros é preferível a diminuir excessivamente a fonte. Se a tela 43 não comportar as obras efetivamente usadas, ampliar a bibliografia; essa expansão é cobertura, não conteúdo decorativo.

## 6. Fronteiras artigo, dissertação e código

### 6.1 Complementos autorizados, com rastreabilidade

Podem entrar explicações adicionais de orçamento, insumo/composição, ontologia/RDF, TBox/ABox, SPARQL, normalização, exemplo metodológico, dense/sparse/BM25 e fusão, desde que correspondam ao método apresentado e tenham suporte primário consultado. A dissertação pode orientar a didática e indicar as fontes; não deve substituir a consulta das referências externas para afirmações externas novas.

Para reconstrução, localizar as seções `sec:fund-sinapi`, `sec:fund-grafos`, `sec:fund-recuperacao`, `sec:grafo-rdf`, `sec:grafo-normalizacao`, `sec:metodo-recuperacao` e `sec:metodo-desambiguacao`. Esses são pontos de partida verificáveis na [fundamentação](../../../dissertacao-nova-versao-template-ufsc/textos/referencial-teorico.tex), [construção do grafo](../../../dissertacao-nova-versao-template-ufsc/textos/grafo-sinapi.tex) e [método](../../../dissertacao-nova-versao-template-ufsc/textos/metodo-vinculacao.tex), não aprovações importadas.

### 6.2 Não importar silenciosamente

- Resultados de outro benchmark, outra amostra, outra versão do grafo ou outro modelo; os resultados apresentados como publicados devem continuar sendo os da seção 4 deste parecer.
- Tratar classes SINAPI como subclasses ontológicas de serviço: o esquema distingue os tipos `ClasseSinapi` e `ServicoSinapi`, e a categoria INHI é um registro relacionado ao serviço. [Dissertação, TBox/ABox](../../../dissertacao-nova-versao-template-ufsc/textos/grafo-sinapi.tex:152).
- Substituir consultas ao grafo materializado por um mecanismo genérico de raciocínio ontológico que não foi comprovado. [Artigo, operação GraphDB/SPARQL](../../../artefatos-artigo/template-latex/sbc-template.tex:89).
- Apresentar todos os atributos como filtros rígidos ou escores como probabilidades de compatibilidade; o backend consultado conta coincidências e permite zero coincidências. [Código, pontuação](../../../src/chain_kg/graphdb_store.py:532).
- Apresentar `JSON válido` como saída semanticamente válida ou como código comprovadamente contido na lista; a coerção consultada não realiza essa verificação. [Código, coerção](../../../src/chain_kg/pipeline.py:417).
- Apresentar as etapas como sete chamadas LLM fixas: há operações simbólicas, opções e ramificações, e o artigo relata médias distintas de chamadas. [Artigo, custos](../../../artefatos-artigo/template-latex/sbc-template.tex:226).
- Usar os identificadores internos “Chain KG” como nome público do método; manter termos públicos como “vinculação em etapas guiada pelo grafo SINAPI”, conforme orientação do usuário.

### 6.3 Pontos que pedem redação cuidadosa na expansão

O artigo emprega linguagem forte sobre códigos restritos e validação, enquanto o caminho de desambiguação consultado materializa instruções e esquema sem verificação completa da pertinência do código. A apresentação ampliada não deve esconder essa diferença: descrever a regra do protocolo e a fronteira da implementação separadamente, sem alterar o artigo ou o código para fazê-los coincidir. [Artigo, linhas 72,94,144](../../../artefatos-artigo/template-latex/sbc-template.tex:72), [código da desambiguação](../../../src/chain_kg/pipeline.py:2128).

O artigo diz que a comparação isola a estratégia, mas isso não autoriza atribuir toda a diferença especificamente à ontologia: o método em etapas também muda quantidade/contexto de chamadas e a geração de candidatos. Usar a formulação “comparação das duas estratégias completas, sob as condições mantidas iguais”, não “efeito causal isolado do grafo”. [Artigo, desenho e custos](../../../artefatos-artigo/template-latex/sbc-template.tex:114).

O exemplo com tubo mostra alternativas compatíveis sob as condições de interpretação adotadas; o texto de entrada não explicita a condição ramal/prumada/subcoletor, e as descrições finais são de PVC série normal. Mostrar o que está explícito, o que foi mantido em aberto e o que pertence ao recorte/família consultada; não atribuir à frase abreviada todas as condições das descrições oficiais. [Artigo, exemplo](../../../artefatos-artigo/template-latex/sbc-template.tex:96).

## 7. Referências inventariadas e fontes locais a reutilizar

O artigo contém 19 chaves citadas e seu BibTeX contém 25 entradas, sem chave citada ausente no arquivo; isso é uma conferência de integridade local, não de existência/identidade de todas as obras em registros primários. [Texto](../../../artefatos-artigo/template-latex/sbc-template.tex), [bibliografia](../../../artefatos-artigo/template-latex/sbc-template.bib).

| Função no artigo | Chaves citadas que devem orientar a seleção |
| --- | --- |
| Documentos de construção, custos, extração/classificação | `akanbi2021design`, `sousa2025boq`, `deza2022icms`, `gatto2025cost`, `ding2022nlpconstruction`, `shamshiri2024textmining` |
| SINAPI e enquadramento institucional | `caixa2026sinapi`, `ibge2026sinapi`, `brasil2021lei14133` |
| Vinculação de entidades | `shen2015entitylinking`, `sevgili2022neuralel` |
| Grafos/ontologias em AEC e combinação com LLM | `rasmussen2019aeckg`, `farghaly2024csite`, `boscariol2024aim`, `iranmanesh2025graphrag`, `stellmacher2025products` |
| Construção ontológica | `suarez2015neon` |
| Recuperação híbrida | `robertson2009bm25`, `qdrant2026hybridqueries` |

As seis entradas presentes no BibTeX mas não citadas no corpo são `zhao2023llmsurvey`, `zheng2021dicon`, `elshaboury2024nlp`, `pan2024llmkg`, `delong2024neurosymbolic`, `jafary2025qto`; sua mera presença não obriga criar telas ou lhes atribuir apoio científico. [Inventário do BibTeX](../../../artefatos-artigo/template-latex/sbc-template.bib).

Fontes primárias locais disponíveis para novas consultas, sem alegar que foram todas revalidadas neste parecer:

- Caderno SINAPI de esgoto: `src/sinapi_extract_taxonomy_deprecated/cadernos_tecnicos/pdfs/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES.pdf`.
- Esquema e instâncias implementados: `src/chain_kg/ontology/base.ttl`, `src/sinapi_graphdb/kg/sinapi_kg.ttl`.
- Representações consultáveis de RDF/OWL/SPARQL: `dissertacao-nova-versao-template-ufsc/validacao/referencial/fontes/{rdf*,owl2-primer.txt,sparql11.txt}`; conferir proveniência e original de cada fonte escolhida.
- NeOn: `dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/neon-primario.{html,txt,json}` e recibos associados.
- BM25 e fusão: representações/recibos em `validacao/referencial/fontes/bm25-*` e `rrf-*`; implementação delegada e documentação em `validacao/fundamentacao-mecanismos/fontes/qdrant-rrf.txt` e `langchain-qdrant.txt`.
- Artigos relacionados previamente localizados: trilhas de consulta em `apresentacoes/eniac-10min/expansao-12min/consultas-fontes-texto.json` e fontes da introdução. Usar os originais/passagens de conteúdo, não um recibo como se contivesse a conclusão da obra.
- Contextualização de orçamento: original `dissertacao-nova-versao-template-ufsc/validacao/introducao/fontes/originais/tcu-2014.pdf`; seu uso institucional localizado não equivale a evidência independente para todo o estado da arte.

### Handoff ao coordenador

Diagnóstico concluído para cobertura do artigo, suas três tabelas, figura e dependências conceituais; nenhuma alteração aplicada ao deck/roteiro. Prioridades de integração: representar o KG ao longo das decisões; explicar a recuperação sem filtros de atributos inexistentes; separar instrução de validação; apresentar anotação antes de métricas; preservar todos os resultados e limites, sem importação de resultados posteriores. A aprovação da nova prosa exige inventário/gate próprios na versão efetivamente produzida.
