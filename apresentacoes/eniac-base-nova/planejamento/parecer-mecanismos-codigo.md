# Parecer independente — mecanismos conferidos no código

Estado: diagnóstico técnico para o novo roteiro, não aprovação científica dos slides ou do conjunto. Responsável: agente revisor `html_method_evidence`. Data: 17/10/2026. O escopo é o mecanismo implementado, confrontado com o artigo e com o detalhamento metodológico da dissertação; não inclui reexecução de modelos, GraphDB ou Qdrant nem conferência de todos os resultados experimentais.

## Contrato e fronteiras

Aplicou-se a skill científica local, com leitura integral do contrato e dos cinco recursos obrigatórios: critérios, protocolo, ciclo de fontes, evidências e atribuição. Público deste parecer: coordenador da apresentação; público final: pesquisadores de Computação sem pressupor conhecimentos de Engenharia Civil. A operação é revisão técnica independente, sem alterar a pesquisa. O artigo determina o estudo apresentado; a dissertação pode explicar mecanismos omitidos por espaço, mas não substitui os resultados publicados por resultados posteriores.

Foram consultados diretamente o artigo LaTeX, funções do fluxo ativo, consultas GraphDB, esquema ontológico, baseline, invólucro Qdrant, avaliador e passagens pertinentes de `metodo-vinculacao.tex`, `grafo-sinapi.tex` e `referencial-teorico.tex`. Dois snapshots primários já preservados na validação da fundamentação foram abertos apenas para conferir a delegação da fusão e sua convenção documental. Nenhum README foi usado como prova de funcionamento. Não foram modificados código-fonte, dissertação, dados, slides ou registros canônicos.

## Síntese para decisões do roteiro

1. Mostrar o grafo alimentando **cada contexto intermediário**, não apenas uma consulta depois de uma extração livre. A seleção de classes recebe códigos/descrições do grafo; grupos derivam das classes; documentação deriva dos grupos; componentes derivam das associações mantidas. [Código: montagem dos contextos](../../../src/chain_kg/pipeline.py#L1616)
2. Distinguir **filtro estrutural**, **pontuação por coincidências** e **decisão técnica pelo LLM**. Os atributos aumentam o escore, mas não são uma conjunção de filtros obrigatórios. [Código: busca GraphDB](../../../src/chain_kg/graphdb_store.py#L518)
3. Distinguir **instrução no prompt**, **conformidade ao esquema** e **verificação programática de pertencimento**. A última existe para classes/grupos/documentação/componentes; não é integral para atributos nem para a saída final da cadeia proposta. [Código: extração e saída final](../../../src/chain_kg/pipeline.py#L2981); [dissertação: níveis de validação](../../../dissertacao-nova-versao-template-ufsc/textos/metodo-vinculacao.tex#L245)
4. Não desenhar a resposta final como código obrigatoriamente validado no catálogo: o contrato solicita cópia de candidatos, mas o fluxo proposto não confere esse pertencimento após a resposta. O baseline possui essa conferência explícita. [Cadeia proposta](../../../src/chain_kg/pipeline.py#L417); [baseline](../../../src/semantic_baseline/pipeline.py#L181)
5. Explicar `k` como limite de candidatos e `K=3` como limite de saídas; Hit@3 significa **ao menos um código aceitável**, não três códigos corretos nem reconstrução de um orçamento. [Artigo: medidas](../../../artefatos-artigo/template-latex/sbc-template.tex#L148); [avaliador](../../../src/evaluation_kg/evaluator.py#L732)

## 1. Entrada, identidade e saída

No fluxo ativo, `run_pipeline` retira espaços nas extremidades do texto recebido e cria exatamente um `TextualProduct` com a descrição inteira; não há chamada prévia de segmentação em vários produtos. `source_excerpt` repete esse texto, e não um trecho recuperado de um PDF. [Código: entrada ativa, linhas 3405–3485](../../../src/chain_kg/pipeline.py#L3405)

O artigo descreve a preparação de linhas de planilha com campos descritivos e a preservação de quantidade, unidade e proveniência em metadados. O capítulo metodológico especifica a concatenação de seção, subseção, descrição e item, nessa ordem, e diferencia a consolidação de textos completos da remoção de campos repetidos. Esses detalhes de preparação foram lidos na dissertação, **não revalidados aqui contra o extrator**; antes de mostrar sua implementação linha a linha em um slide, o coordenador deve conferir o extrator correspondente. [Artigo: entrada](../../../artefatos-artigo/template-latex/sbc-template.tex#L96); [dissertação: preparação, linhas 7–17](../../../dissertacao-nova-versao-template-ufsc/textos/metodo-vinculacao.tex#L7)

Para a ilustração principal, preservar o exemplo efetivo do artigo: `PVC ACESSÓRIOS - PVC ESGOTO - TUBO PVC PONTA-BOLSA C/ VIROLA - 100 MM - 4"`. `100 MM` é uma dimensão declarada no texto técnico; não deve ser desenhada como quantidade de metros do projeto. A relação de equivalência entre `100 MM` e `4"` neste registro não foi objeto de um cálculo de conversão neste parecer. [Artigo: exemplo](../../../artefatos-artigo/template-latex/sbc-template.tex#L96); [dissertação: distinção entre item e unidade de quantidade](../../../dissertacao-nova-versao-template-ufsc/textos/metodo-vinculacao.tex#L13)

## 2. O que o grafo faz em cada etapa

| Etapa | Opções/contexto fornecidos | Conferência executada e fronteira | Âncora de código |
| --- | --- | --- | --- |
| Classe SINAPI | Códigos, descrições e escopos disponíveis, eventualmente restritos por configuração | Retira espaços, converte código para maiúsculas, elimina inexistentes e duplicados; não prova adequação técnica ao texto | `pipeline.py:1048–1092`, `1616–1667` |
| Grupo funcional | Grupos das classes mantidas, seus cadernos e componentes associados | Procura o par classe–grupo; pode recuperar metadados por identificador de grupo não ambíguo; deduplica e mantém as primeiras opções válidas até o limite | `pipeline.py:1095–1218`, `1670–1724` |
| Documentação | Entradas de caderno/grupo e escopos técnicos armazenados | Confere par caderno–grupo; admite recuperação pelo caderno quando há uma única entrada; deduplica e limita | `pipeline.py:1433–1481`, `1727–1782` |
| Componente normalizado | Triplas caderno–componente–grupo que continuam admissíveis | Confere a tripla; preenche grupo omitido somente se for único para o par; elimina repetições e aplica limite global | `pipeline.py:2867–2964` |
| Atributos por ramificação | Combinações de atributos realmente representadas nos serviços dos componentes originais associados ao normalizado | Solicita nomes/valores do contexto, mas constrói dicionário removendo só ausências especificadas; não testa integralmente se cada par pertence às opções | `pipeline.py:1886–1952`, `2981–3009`; `graphdb_store.py:441–516` |

As âncoras da tabela são as funções consultadas diretamente em [pipeline.py](../../../src/chain_kg/pipeline.py) e [graphdb_store.py](../../../src/chain_kg/graphdb_store.py). O conjunto de opções apresentado ao LLM não deve ser confundido com o subconjunto posteriormente aceito pelo programa.

O identificador “classe SINAPI” designa uma categoria de catálogo, como `INHI`, enquanto `kg:ClasseSinapi` e `kg:ServicoSinapi` são tipos do vocabulário ontológico. O esquema declara classes e propriedades; ele não contém uma regra que torne `INHI` automaticamente uma subclasse OWL de serviço. As consultas examinadas seguem relações explícitas. Não há base neste exame para desenhar um motor de raciocínio OWL como etapa do método. [Esquema: linhas 9–49](../../../src/chain_kg/ontology/base.ttl#L9); [dissertação: distinção das camadas](../../../dissertacao-nova-versao-template-ufsc/textos/grafo-sinapi.tex#L159)

Na apresentação, “seleção da documentação” precisa significar seleção de **identificadores, escopos e associações já representados**; essa etapa não reabre o caderno PDF nem busca passagens vetoriais nele. [Código: contexto documental](../../../src/chain_kg/pipeline.py#L1727); [dissertação: fronteira documental](../../../dissertacao-nova-versao-template-ufsc/textos/metodo-vinculacao.tex#L56)

## 3. Ramificações e expansão da família

Uma ramificação operacional conserva caderno, componente normalizado, grupo funcional e seus atributos. O fluxo mantém até o limite global de componentes, processa cada ramificação separadamente na extração e depois combina os serviços recuperados. As hipóteses não são multiplicadas automaticamente pelo produto cartesiano de todas as classes, todos os grupos e todos os cadernos. [Código: opções válidas e ramificações](../../../src/chain_kg/pipeline.py#L2867); [extração por opção mantida](../../../src/chain_kg/pipeline.py#L2981)

A expansão procura o componente normalizado no caderno por rótulo sem distinguir maiúsculas e minúsculas e percorre a relação inversa de `kg:normalizadoComo` para obter componentes originais. Os originais são ordenados por rótulo; quando a consulta não devolve nenhum, o método retorna `[componente]` como fallback. Não há nova inferência linguística nessa expansão. [Código: `original_components_for_normalized`, linhas 401–431](../../../src/chain_kg/graphdb_store.py#L401)

O desenho indicado é uma família normalizada **TUBO** ligada por relações reais a vários componentes originais, cada qual levando aos respectivos serviços. A família não é um serviço SINAPI e não possui, por si, um único código correto. As alternativas `89714`, `89800` e `89848` pertencem ao exemplo do artigo; apresentá-las como alternativas de contexto omitido, não como saídas garantidas para qualquer tubo de 100 mm. [Artigo: resolução, expansão e alternativas](../../../artefatos-artigo/template-latex/sbc-template.tex#L100)

O contexto de extração de atributos consulta combinações por caderno/componente normalizado, **sem o filtro de grupo funcional** aplicado mais tarde na busca de serviços. Logo, “opções específicas da ramificação” não deve sugerir que todo valor apresentado já passou por esse mesmo filtro de grupo. [Código: consulta de combinações](../../../src/chain_kg/graphdb_store.py#L441); [busca com grupo](../../../src/chain_kg/graphdb_store.py#L558)

## 4. Busca: filtros duros, escore e cortes

Os vínculos obrigatórios da consulta são o caderno identificado, o componente original desse caderno e o serviço ligado a ambos. Quando informado, o grupo funcional é outro filtro obrigatório. A igualdade dos rótulos de componente é insensível a caixa; identificadores de caderno e grupo são comparados como strings. [Código: construção da consulta, linhas 558–598](../../../src/chain_kg/graphdb_store.py#L558)

Para atributos, a consulta produz uma contagem de **predicados distintos** solicitados cujo rótulo de valor coincide, sem distinguir caixa. Essa contagem está em uma subconsulta opcional, e `COALESCE` transforma ausência de correspondências em zero. Portanto, um candidato pode sobreviver mesmo com uma dimensão contraditória ou sem qualquer coincidência de atributo, desde que satisfaça os vínculos estruturais. O escore não é probabilidade, não conta todos os campos da descrição e não penaliza explicitamente contradições. [Código: `OPTIONAL`, `COUNT` e `COALESCE`, linhas 529–557](../../../src/chain_kg/graphdb_store.py#L529)

Exemplo didático proposto para um slide, **não execução nem dados experimentais**: dentro da mesma ramificação, peça `MATERIAL=PVC` e `DIMENSAO_NOMINAL=100 MM`; estipule um serviço A com ambos os pares e um serviço B com PVC e 75 mm. A regra confere escore 2 a A e 1 a B; B não é eliminado automaticamente. Com `k=1`, só A chega ao corte dessa lista. Se nenhum atributo for solicitado, ambos recebem zero e os desempates passam a decidir. Esse exemplo explica uma propriedade verificável da consulta, sem fabricar códigos ou pontuações observadas. [Regra implementada](../../../src/chain_kg/graphdb_store.py#L529); [exemplo equivalente já detalhado na dissertação](../../../dissertacao-nova-versao-template-ufsc/textos/grafo-sinapi.tex#L311)

A preparação dos pares de busca aplica `slugify` ao nome e escapa o valor para a string SPARQL; não acrescenta um teste de vocabulário admissível. A compreensão anterior elimina `None`, `""` e a forma literal `"n/a"`; o backend também ignora formas de `n/a` sem distinguir caixa. Nomes não listados e cadeias de espaços podem atravessar esse caminho e simplesmente deixar de pontuar. Dois pares com o mesmo nome tornam-se uma só chave, conservando o último valor não descartado. [Código: preparação dos pares](../../../src/chain_kg/graphdb_store.py#L103); [dicionário de extração](../../../src/chain_kg/pipeline.py#L2998)

Os cortes são aplicados em níveis diferentes: até `k` serviços por componente original; deduplicação e até `k` por ramificação; união, deduplicação por código, ordenação e até `k` na lista **global** entregue à desambiguação. Não são `k` candidatos finais por ramificação nem `k` códigos de saída do LLM. [Código: busca/união/cortes, linhas 2505–2579](../../../src/chain_kg/pipeline.py#L2505)

Na busca GraphDB, a ordem final é escore decrescente, código e descrição. Na união de ramificações, a ordem acrescenta quantidade de atributos coincidentes decrescente e primeira ocorrência do código nas ramificações, antes de código/descrição. Para um código duplicado, preserva-se a representação de maior escore; a ramificação vinculada a ele pode ser uma posterior que lhe atribuiu escore maior, enquanto seu critério de ordem global continua usando a primeira ocorrência. Essa diferença deve permanecer no roteiro técnico ou material de apoio se forem exibidos rankings exatos. [Busca local da consulta](../../../src/chain_kg/graphdb_store.py#L688); [deduplicação e ordem global](../../../src/chain_kg/pipeline.py#L1284); [associação código–ramificação](../../../src/chain_kg/pipeline.py#L2557)

## 5. Desambiguação e o alcance real da validação

A desambiguação global recebe descrição inteira, ramificações e candidatos com metadados. O schema limita a lista a até `K` elementos e exige código, descrição e justificativa como strings. A regra de copiar da lista é incluída no prompt; o pós-processamento conserva os primeiros `K` elementos, **sem conferir se seus códigos existem na lista recuperada**. Portanto, “o modelo não pode inventar código” só é fiel como requisito/instrução, não como garantia programática demonstrada. [Código: schema e coerção](../../../src/chain_kg/pipeline.py#L392); [contexto e chamada final](../../../src/chain_kg/pipeline.py#L2128)

Na construção do registro, os códigos escolhidos são usados para associar ramificações e preencher campos auxiliares; se nenhum candidato coincide e há candidatos globais, o primeiro é usado nesses campos. Esse fallback **não substitui a resposta bruta estruturada em `disambiguation` por um código validado**. O avaliador lê `disambiguation.candidates`; por isso, não confundir os campos auxiliares com um mecanismo de saneamento da previsão final. [Código: campos de saída e fallback, linhas 2638–2694](../../../src/chain_kg/pipeline.py#L2638); [avaliador: leitura da resposta final](../../../src/evaluation_kg/evaluator.py#L446)

O baseline difere nesse ponto: `_selected_candidates` descarta código ausente da lista, retira repetições e reconstrói a descrição oficial a partir do candidato recuperado, conservando a descrição devolvida pelo LLM em um campo auxiliar. Dizer “mesmo protocolo de desambiguação” não deve apagar essa diferença de pós-processamento ou as diferenças do contexto de prompt. [Código: seleção validada do baseline](../../../src/semantic_baseline/pipeline.py#L173); [uso no fluxo ativo](../../../src/semantic_baseline/pipeline.py#L477)

Saída estruturada, temperatura zero e pertencimento de um identificador não demonstram compatibilidade técnica. O código registra `correction.enabled=false`, `max_retries=0` e tentativas vazias no fluxo ativo; não há ciclo de crítica e revisão técnica a desenhar. Esse limite do método não informa o número de tentativas internas de comunicação de bibliotecas/provedores. [Código: resultado ativo](../../../src/chain_kg/pipeline.py#L2695); [dissertação: distinção entre correção e comunicação](../../../dissertacao-nova-versao-template-ufsc/textos/metodo-vinculacao.tex#L284)

## 6. Baseline denso–esparso: não chamar apenas de “busca Qdrant”

O caminho consultado constrói dois codificadores: um denso configurável, cujo padrão do baseline é `qwen3-embedding:0.6b`, dimensão declarada 1024; outro esparso `FastEmbedSparse(model_name="Qdrant/bm25")`. A coleção criada pelo invólucro usa distância de cosseno para `dense` e configuração esparsa separada. Isso prova o código padrão disponível, não a configuração histórica de cada execução sem seus registros. [Baseline: padrões](../../../src/semantic_baseline/pipeline.py#L25); [invólucro: codificadores e coleção](../../../src/sinapi/qdrant_simple.py#L94)

O texto consultado é submetido diretamente à recuperação; o invólucro aplica NFKD e remove marcas combinantes tanto no conteúdo indexado quanto na consulta antes da delegação ao vector store. Embora os comentários enfatizem BM25, o mesmo `page_content` normalizado alimenta os dois caminhos de codificação nessa implementação. [Código: `ascii_fold`](../../../src/sinapi/qdrant_simple.py#L29); [indexação](../../../src/sinapi/qdrant_simple.py#L170); [consulta](../../../src/sinapi/qdrant_simple.py#L384)

Para explicar o mecanismo visualmente, separar **texto → vetor denso → similaridade**, **texto → índices/pesos esparsos → evidência lexical** e **duas listas → fusão de posições → candidatos**. Não desenhar uma média entre cosseno e BM25 como se ela fosse a busca usada: a função auxiliar `hybrid_similarity` faz uma combinação ponderada, mas `similarity_search` delega ao modo `HYBRID` do vector store, e o baseline chama esta última. [Código: funções diferentes](../../../src/sinapi/qdrant_simple.py#L337); [caminho chamado pelo baseline](../../../src/semantic_baseline/pipeline.py#L160)

O snapshot primário da integração `langchain-qdrant` 1.1.0 mostra dois prefetches, com o mesmo filtro recebido, e `FusionQuery(fusion=Fusion.RRF)` na ausência de fusão alternativa. Isso sustenta explicar RRF como a delegação inspecionada, mas não fixa retrospectivamente versão, constante de fusão, parâmetros do índice ou plano de execução histórico do servidor. [Fonte primária preservada: código da integração](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/langchain-qdrant.txt); [dissertação: fronteiras](../../../dissertacao-nova-versao-template-ufsc/textos/referencial-teorico.tex#L594)

A documentação primária preservada descreve RRF como soma de contribuições inversas às posições; usa posições iniciadas em zero e constante padrão 2 sem pesos explícitos. Um exemplo pedagógico com outra constante deve ser rotulado como sintético e não como configuração experimental. Na apresentação, pode bastar mostrar que um documento bem colocado em ambas as listas acumula contribuições; uma fórmula deve definir todos os símbolos e distinguir a constante da fusão do limite `k` de candidatos. [Documentação Qdrant consultada em snapshot](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/qdrant-rrf.txt); [página institucional de origem](https://qdrant.tech/documentation/search/hybrid-queries/)

Não afirmar “BM25 completo com IDF da coleção SINAPI” somente pelo nome do modelo: `create_collection` não solicita modificador IDF. Tampouco declarar com este exame que o servidor nunca teve IDF ativado por outra configuração: isso exigiria configuração histórica preservada. A formulação proporcional é “vetores esparsos produzidos por `Qdrant/bm25`”, com a fronteira documentada se houver detalhamento matemático. [Código da coleção](../../../src/sinapi/qdrant_simple.py#L139); [dissertação: IDF e limites históricos](../../../dissertacao-nova-versao-template-ufsc/textos/referencial-teorico.tex#L575)

A recuperação pede `2k` resultados quando a deduplicação está ativada e conserva a primeira ocorrência de cada código até `k` distintos; pode devolver menos. Classes configuradas no baseline viram alternativas de filtro de metadados, não uma previsão por classe equivalente à da cadeia guiada pelo grafo. Não há verificação estrutural prévia de caderno/componente/grupo/atributos no caminho de recuperação do baseline. [Código: classes e consulta](../../../src/semantic_baseline/pipeline.py#L127); [deduplicação](../../../src/sinapi/qdrant_simple.py#L53); [limites](../../../src/sinapi/qdrant_simple.py#L384)

## 7. Limites, registros, falhas e métricas

`k` controla a exposição de candidatos; `K` controla a cardinalidade da resposta final. Na função pública, os padrões atuais são `limit_candidates=20` e `disambiguation_top_k=1`; os valores publicados `k∈{5,10,15}` e `K=3` são parâmetros experimentais, não valores dedutíveis desses padrões. Os limites de grupos, documentos e componentes também são parâmetros separados. [Código: assinatura e metadados](../../../src/chain_kg/pipeline.py#L3405); [artigo: configuração experimental](../../../artefatos-artigo/template-latex/sbc-template.tex#L140)

O caminho de variantes calcula seleções e extração antes do laço dos diferentes `k`; clona o coletor de uso e os passos prefixados e repete recuperação/desambiguação. Assim, tokens atribuídos a cada variante incluem o prefixo clonado: não se deve somar variantes e chamar essa soma de gasto físico de chamadas sem examinar o regime de contabilização. [Código: variantes, linhas 3320–3401](../../../src/chain_kg/pipeline.py#L3320); [artigo: reuso do prefixo](../../../artefatos-artigo/template-latex/sbc-template.tex#L142)

O trace local pode preservar nome da etapa, prompt, metadados, saída estruturada interpretada ou erro, duração e chamadas com tokens. Ele não contém necessariamente a mensagem bruta completa do provedor nem raciocínio interno do modelo. Na recuperação de uma família com vários originais, `sparql_query` da ramificação recebe `last_sparql_query` após o laço: registra a última consulta, não necessariamente todas as consultas expandidas daquela ramificação. [Código: trace](../../../src/chain_kg/pipeline.py#L265); [última consulta conservada](../../../src/chain_kg/pipeline.py#L2521)

Há estados diferentes a ilustrar sem reuni-los sob “rejeição”: seleção intermediária sem continuidade gera objeto parcial com etapa de falha; ausência de candidatos impede a chamada final e deixa `disambiguation=None`; rejeição explícita do LLM pode gerar objeto com lista vazia; exceção da invocação é registrada no trace e propagada. Status externo de erro do executor não foi revalidado integralmente neste parecer. [Código: resultados parciais](../../../src/chain_kg/pipeline.py#L2703); [sem candidatos](../../../src/chain_kg/pipeline.py#L2597); [invocação com erro](../../../src/chain_kg/pipeline.py#L333)

O avaliador forma o conjunto de códigos finais lendo `disambiguation`; para cada item de referência com ao menos um código aceitável, conta acerto se houver interseção com os códigos previstos. O código lê o limite `K` dos metadados, mas a contagem usa todos os elementos presentes nas respostas registradas, sem um novo corte em `K` no avaliador. No fluxo normal, o corte é feito antes pela cadeia. Entradas sem código de referência não entram no denominador dessa medida. [Código: resposta e denominador](../../../src/evaluation_kg/evaluator.py#L738)

“Candidate Recall@k” é o nome publicado para o indicador de presença de **ao menos um** código aceitável entre os candidatos, agregado sobre as descrições; não é a fração de todos os códigos aceitáveis que foram recuperados. O avaliador limita a lista candidata ao `k` registrado e verifica essa interseção; a comparação com Hit@3 ajuda a distinguir disponibilidade de alvo e seleção final, respeitando a diferença de pós-processamento já descrita. [Código: candidatos](../../../src/evaluation_kg/evaluator.py#L774); [artigo: definição operacional](../../../artefatos-artigo/template-latex/sbc-template.tex#L155)

Precisão, revocação e F1 de atributos são calculadas por contadores de pares nome/valor normalizado: coincidências são interseções dos contadores; valores previstos excedentes são falsos positivos e valores de referência faltantes são falsos negativos. O avaliador usa `extracted_attributes` do item de resultado, associado à ramificação selecionada, não simplesmente toda extração de toda ramificação como um conjunto indiscriminado. Os números por etapa devem ser apresentados com seus denominadores específicos, sem chamar todos de acurácia. [Código: contadores e medidas](../../../src/evaluation_kg/evaluator.py#L682); [campo da ramificação selecionada](../../../src/chain_kg/pipeline.py#L2685)

## 8. Divergências ou formulações a qualificar

| Formulação no artigo | Evidência examinada | Qualificação para o novo roteiro |
| --- | --- | --- |
| “Class Selection is single-label” (`sbc-template.tex:98`) | O schema aceita lista e o prompt instrui a não forçar classe única em descrições multiclasse; o filtro não corta em 1 (`pipeline.py:474–477`, `578–608`, `1072–1092`) | Dizer que as entradas e referências do experimento têm uma classe anotada; não alegar exclusividade imposta pelo programa. A frequência de saídas multiclasse requer os registros, não este parecer. |
| Valores não listados são descartados (`:102`) | O dicionário retira ausências; não contém membership check (`pipeline.py:2998–3002`) | “LLM orientado pelas opções; ausências retiradas; verificação integral de vocabulário não implementada.” |
| Apenas serviços em configurações de atributos compatíveis são recuperados (`:89`, `:104`, `:127`) | Correspondências são opcionais e escore zero é permitido (`graphdb_store.py:529–557`) | “Filtros estruturais do grafo e ranking por coincidências de atributos”; reservar compatibilidade técnica para o julgamento final e sua avaliação. |
| O LLM não pode gerar código arbitrário e códigos fora da lista ficam não resolvidos (`:72`, `:94`, `:144`) | Coerção final só corta em K; saída estruturada é guardada sem membership check (`pipeline.py:417–424`, `2638–2694`) | Tratar cópia dos candidatos como contrato do prompt; explicitar que falta pós-validação simbólica final. Não declarar ocorrência empírica sem consultar registros. |
| Mesmo protocolo de desambiguação (`:114`, `:129`) | Há regras compartilhadas, mas contexto e pós-processamento não são idênticos; baseline filtra códigos e reconstrói descrição (`semantic_baseline/pipeline.py:181–215`) | Comparação entre implementações completas com o mesmo limite de saída e regras técnicas comuns; não desenho idêntico em todos os detalhes. |
| “Isolates the linking strategy” (`:168`) | Várias etapas, contextos, chamadas e validações diferem | Interpretar o resultado como comparação das duas estratégias implementadas, não efeito causal isolado da ontologia ou de um único mecanismo. |
| Cada erro pode ser atribuído ao primeiro descarte de todas as alternativas (`:106`) | Trace permite investigação, mas hits marginais de etapas não provam um caminho completo consistente | Distinguir diagnóstico marginal por etapa de rastreamento manual de caminhos completos; usar um trace real para demonstrar o segundo. |

Fontes da tabela: [artigo LaTeX](../../../artefatos-artigo/template-latex/sbc-template.tex), [cadeia proposta](../../../src/chain_kg/pipeline.py), [consulta GraphDB](../../../src/chain_kg/graphdb_store.py), [baseline](../../../src/semantic_baseline/pipeline.py). A dissertação já preserva qualificações compatíveis em [método, linhas 245–261](../../../dissertacao-nova-versao-template-ufsc/textos/metodo-vinculacao.tex#L245), [classe e limites, linha 58](../../../dissertacao-nova-versao-template-ufsc/textos/metodo-vinculacao.tex#L58) e [rastreamento de caminhos, linha 300](../../../dissertacao-nova-versao-template-ufsc/textos/metodo-vinculacao.tex#L300).

## 9. Recursos visuais que este exame recomenda

- **Contexto e entrada:** linha de planilha, campos descritivos destacados e metadados fora da seta de evidência; explicitar a distinção entre dimensão do item e quantidade orçamentária.
- **Representação:** TBox e ABox em painéis separados, com tipos, indivíduos e relações reais; um componente normalizado apontando para vários originais. Não desenhar raciocínio automático OWL.
- **Fluxo do método:** sete etapas com grafo lateral fornecendo opções às etapas 1–5, processamento programático entre chamadas e convergência de ramificações antes da única lista global.
- **Pontuação:** o exemplo sintético A/B mostra que contradizer um atributo não elimina o candidato; depois, um corte em `k` e uma decisão técnica distinta.
- **Baseline:** duas listas de recuperação e fusão por posições; metadados chegam à desambiguação sem transformar recuperação em teste de compatibilidade.
- **Validação:** quadro com três colunas — instrução, verificação executada, limite remanescente — para evitar promessas de garantia inexistente.
- **Avaliação:** conjuntos de referência/candidatos/resposta final com uma única interseção destacada; separar os dois limites e explicar Hit@3 antes dos resultados.
- **Diagnóstico:** um trace real de acerto ou falha, explicitando os campos preservados e a primeira perda de caminho; não simular números de execução para preencher o desenho.

Esses itens são propostas de organização visual decorrentes dos mecanismos conferidos, não objetos já implementados ou aprovados.

## 10. Checklist deste parecer e pendências de integração

| Verificação desta revisão | Resultado e limite |
| --- | --- |
| Leitura do código do caminho ativo | Executada nas funções e consultas citadas; não baseada em README. |
| Entrada, opções, transformações, saída e parâmetros | Inventariados nas seções 1–7; pré-processamento de planilhas ainda exige confronto com seu extrator se for detalhado como execução. |
| Instrução versus validação | Examinada explicitamente para cada classe de saída; divergências localizadas na seção 8. |
| F12/F16, S02 e D06/D09 | Dependências materiais localizadas; exemplos e diagramas necessários propostos, mas dependem da versão efetivamente redigida/renderizada para revisão final. |
| Códigos, limites e medidas | Distinções de `k`, `K`, escores, Hit e presença de alvo conferidas; nenhum número experimental foi recalculado neste parecer. |
| Configuração histórica e dependências delegadas | Não inferidas de padrões atuais; constantes, IDF e plano de busca históricos permanecem fora da certificação. |
| Originalidade/atribuição | As afirmações de implementação remetem ao código próprio; teoria RRF limitada ao snapshot primário consultado; exemplos propostos rotulados como sintéticos. |
| Aprovação científica dos novos slides | Não emitida; conteúdo, roteiro, imagens e PDF ainda exigem revisão integrada e gate do coordenador. |

Não há pedido de download ao usuário decorrente deste parecer: a pendência principal é de integração e verificação do agente, não de acesso a artigo fechado. Os qualificadores acima não devem desaparecer por concisão de layout ou linguagem oral.

### Verificações executáveis limitadas

Além da leitura, foram extraídas via AST e executadas localmente funções puras do código atual, com objetos substitutos e entradas sintéticas. As quatro asserções passaram: a coerção final da cadeia conserva um código arbitrário e apenas corta em `K`; a seleção do baseline elimina código fora da lista e recupera a descrição canônica; a compreensão de atributos conserva nome não listado, o último valor homônimo e `N/A`, removendo a forma literal `n/a`; a união de candidatos conserva o maior escore por código e o ordena decrescentemente. Essa execução testa essas funções/compreensão sem importar provedores ou bibliotecas de rede; não testa Pydantic, o servidor SPARQL, a geração dos modelos nem a frequência desses casos no experimento.

## Snapshot das fontes centrais

Hashes SHA-256 calculados durante esta revisão; mudanças posteriores exigem reexaminar as âncoras afetadas.

| Arquivo | SHA-256 |
| --- | --- |
| `artefatos-artigo/template-latex/sbc-template.tex` | `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d` |
| `src/chain_kg/pipeline.py` | `0bae46d982ba579bdf60a548de5b9fd21dd7e6b890965095929f14f3fb0d16f8` |
| `src/chain_kg/graphdb_store.py` | `439d645f6c7559005b26b7586d66953205227a97406669c180f09cff247ba0f1` |
| `src/chain_kg/ontology/base.ttl` | `83422971f40753ab21b1ec5ede8f3c2c096043db7313e30277881fe0599deba7` |
| `src/semantic_baseline/pipeline.py` | `515ccccd36c7e57d5134da788c3ab36e4b91377c145d76f29c3201948c91c2cb` |
| `src/sinapi/qdrant_simple.py` | `afa356c478b29f55a2f7219288f5dee0ca97623c999cb55145185b98af5859cc` |
| `src/evaluation_kg/evaluator.py` | `f3f70757b1292190bc03bb7ad42a3dedfd9f3102ba113cf10092f01c09135a59` |
| `textos/metodo-vinculacao.tex`, na nova dissertação | `f95e6485162a15300ee6426f3ef2ca7c6c92c32b4b6f4f872d82efb8bbe64c4e` |
| `textos/referencial-teorico.tex`, na nova dissertação | `90dc57346bd375036aafe43656129ef8a33e43c5ffd28c807c7ae9b351d1a873` |
| `textos/grafo-sinapi.tex`, na nova dissertação | `007b749f45015334c2cbafafd9defc8c235e5b2853c68068a2699aad588c883f` |
