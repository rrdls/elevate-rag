# ENIAC — apresentação de 12 minutos

Versão separada da completa. 39 telas; 11:40 de fala planejada e 0:20 para pausas e transições. Duração estimada: confirme em ensaio. As citações são apoio de estudo e não precisam ser pronunciadas.

Somente os exemplos opcionais com tempo zero reservado devem ser pulados para manter este orçamento. As novas telas de planilhas, gold e conclusão têm tempo de fala atribuído. A redistribuição exige novo ensaio; tempo zero não significa explicação gratuita.

| Tela | Original | Tempo | Acumulado | Título |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0:08 | 0:08 | Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items |
| 2 | 2 | 0:08 | 0:16 | Renato Ramos |
| 3 | 3 | 0:22 | 0:38 | Do projeto ao orçamento |
| 4 | 5 | 0:22 | 1:00 | Uma torneira, serviços diferentes |
| 5 | 6 | 0:30 | 1:30 | Da linguagem ao conhecimento técnico |
| 6 | 7 | 0:15 | 1:45 | Pergunta e contribuições |
| 7 | 8, 9 | 0:25 | 2:10 | Trabalhos relacionados |
| 8 | 17 | 0:30 | 2:40 | Do grafo à vinculação: o fluxo completo |
| 9 | 11 | 0:25 | 3:05 | A ontologia organiza o que será consultado |
| 10 | 11 | 0:00 | 3:05 | TBox e ABox no exemplo da torneira |
| 11 | 16 | 0:16 | 3:21 | O recorte do grafo avaliado |
| 12 | 17 | 0:00 | 3:21 | Fluxo de vinculação no exemplo da torneira |
| 13 | 13 | 0:16 | 3:37 | Ler o caminho ativo na documentação |
| 14 | 14 | 0:22 | 3:59 | Do caminho extraído às entidades e relações |
| 15 | 21 | 0:26 | 4:25 | Extração de atributos da descrição |
| 16 | 22 | 0:22 | 4:47 | Filtrar o ramo; pontuar coincidências |
| 17 | 26 | 0:35 | 5:22 | Baseline: da busca híbrida à seleção |
| 18 | 34 | 0:24 | 5:46 | Dados de projetos públicos |
| 19 | 34 | 0:15 | 6:01 | Exemplos reais das planilhas |
| 20 | 35 | 0:24 | 6:25 | A referência é um conjunto de códigos aceitáveis |
| 21 | 35 | 0:25 | 6:50 | Exemplo do padrão de referência |
| 22 | 36 | 0:20 | 7:10 | Modelos e configuração experimental |
| 23 | 36 | 0:15 | 7:25 | Configuração da avaliação experimental |
| 24 | 38 | 0:35 | 8:00 | Métricas da avaliação |
| 25 | 40 | 0:34 | 8:34 | Hit@3 maior nos seis pares observados |
| 26 | 41 | 0:24 | 8:58 | Recuperação: Candidate Recall@k |
| 27 | 42 | 0:22 | 9:20 | Resultados por etapa |
| 28 | 43 | 0:23 | 9:43 | Extração de atributos: F1 |
| 29 | 44 | 0:20 | 10:03 | Saídas finais vazias |
| 30 | 45 | 0:24 | 10:27 | Diagnóstico: dificuldades e local da perda |
| 31 | 46 | 0:30 | 10:57 | Consumo: chamadas e tokens |
| 32 | 49 | 0:20 | 11:17 | Conclusões do trabalho |
| 33 | 48 | 0:14 | 11:31 | Próximas investigações |
| 34 | 49 | 0:08 | 11:39 | Obrigado! |
| 35 | 50 | 0:01 | 11:40 | Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items |
| 36 | 51 | 0:00 | 11:40 | Referências: domínio e vinculação |
| 37 | 52 | 0:00 | 11:40 | Referências: trabalhos relacionados |
| 38 | 53 | 0:00 | 11:40 | Referências: representação |
| 39 | 54 | 0:00 | 11:40 | Referências: recuperação e código |

## 01 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

Original: 1. Fala planejada: 0:08.

Olá, sou Renato Ramos. Apresento nosso trabalho de vinculação de descrições a serviços da construção, com modelos de linguagem e grafo de conhecimento.

Título em português (alternativa de fala): “Vinculação de entidades guiada por um grafo de conhecimento com grandes modelos de linguagem para a identificação de itens de custo da construção civil”.

## 02 — Renato Ramos

Original: 2. Fala planejada: 0:08.

Sou mestrando no PPGCC da UFSC e bolsista da FAPESC. Também sou pesquisador de Engenharia e Tecnologia na Fundação CERTI. Vou começar pelo problema na construção civil.

## 03 — Do projeto ao orçamento

Original: 3. Fala planejada: 0:22.

Orçar uma obra envolve identificar serviços, quantidades e custos unitários [TCU, 2014]. Nosso recorte é associar a descrição de um projeto ao serviço de referência. Usamos o SINAPI, Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Não geramos o orçamento completo.

## 04 — Uma torneira, serviços diferentes

Original: 5. Fala planejada: 0:22.

O alvo é o serviço SINAPI, não apenas o objeto. A descrição informa torneira cromada, de mesa, para lavatório e com sensor de presença. Há opções com sensor, botão de pressão e alavanca [CAIXA, 2026]. São exemplos, não uma saída observada do modelo.

## 05 — Da linguagem ao conhecimento técnico

Original: 6. Fala planejada: 0:30.

O exemplo mostra por que reconhecer o objeto não basta. Grandes modelos de linguagem, ou LLMs, já foram aplicados à classificação de descrições de serviços de construção e à extração de informações [Gatto et al., 2025]. Mas podem gerar informação incorreta, problema conhecido como alucinação [Pan et al., 2024]. Nesta tarefa, interpretar o texto não assegura compatibilidade com o catálogo. Por isso, estruturamos o conhecimento SINAPI em um grafo: serviços, componentes, atributos, valores e relações. Na proposta, fornecemos opções do grafo para orientar escolhas e consultas. Investigamos essa combinação na vinculação de entidades; a pergunta vem a seguir.

## 06 — Pergunta e contribuições

Original: 7. Fala planejada: 0:15.

Comparamos duas estratégias completas: decisões intermediárias guiadas pelo grafo e recuperação híbrida, que combina similaridade semântica e correspondência de termos; ambas são seguidas de seleção pelo modelo. As contribuições são a representação SINAPI, seu uso na vinculação e a avaliação com diagnóstico das perdas.

## 07 — Trabalhos relacionados

Original: 8, 9. Fala planejada: 0:25.

Os trabalhos de custos destacados tratam de extração e classificação [Gatto et al., 2025; Sousa et al., 2025]. Outras linhas combinam grafos e LLMs para ativos, consultas e produtos [Boscariol et al., 2024; Iranmanesh et al., 2025; Stellmacher et al., 2025]. Nossa lacuna é vincular descrições a códigos SINAPI usando o conhecimento do catálogo nas decisões e na recuperação. Não alegamos ausência universal de Entity Linking.

## 08 — Do grafo à vinculação: o fluxo completo

Original: 17. Fala planejada: 0:30.

Aqui está o fluxo geral. O grafo fornece opções ao modelo nas decisões de classe, grupo, caderno, componente e atributos. Famílias são expandidas em componentes originais para recuperar serviços. No backend GraphDB, o programa constrói consultas SPARQL; não pede ao LLM que escreva a consulta. Os candidatos são reunidos, ordenados e limitados antes da seleção final. As setas tracejadas representam opções e contexto. O artigo descreve classe de rótulo único; o código inspecionado admite múltiplas classes. Essa inspeção não certifica a configuração histórica da avaliação. RDF representa as relações por triplas de sujeito, predicado e objeto [W3C, 2014].

## 09 — A ontologia organiza o que será consultado

Original: 11. Fala planejada: 0:25.

Começamos pelo fluxo 01: a construção do grafo. O esquema conecta serviço, caderno técnico, componente original e valores dos atributos. A família normalizada reúne componentes originais para as consultas. Classe SINAPI e grupo funcional organizam o roteamento. TBox designa a terminologia; ABox, as asserções sobre instâncias [Herman, 2005]. Consultamos relações registradas; não alegamos uma prova automática de compatibilidade. A entrega transforma documentação técnica em relações consultáveis, permitindo buscar serviços e suas características sem limitar a base a uma classificação de textos.

## 10 — TBox e ABox no exemplo da torneira

Original: 11. Fala planejada: 0:00.

Exemplo opcional. TBox declara a terminologia e ABox afirma dados sobre instâncias [Herman, 2005]. No nosso esquema há os tipos ServicoSinapi, Componente e ValorAtributo e os predicados COMPONENTE e ACIONAMENTO. No grafo,100854 é um serviço concreto: liga-se ao componente TORNEIRA e ao valor SENSOR DE PRESENÇA. TORNEIRA é instância de Componente, não subclasse OWL de serviço. INHI é categoria do catálogo, instância de ClasseSinapi. As ligações mostram dados armazenados, sem demonstrar uma validação automática de compatibilidade.

## 11 — O recorte do grafo avaliado

Original: 16. Fala planejada: 0:16.

O recorte tem duas classes SINAPI, doze grupos funcionais, 35 cadernos, 500 componentes originais e 3.174 serviços. O artigo publica 307 grupos normalizados, 133 tipos de atributos e 1.227 valores. São unidades diferentes e contagens do estudo, não de todo o SINAPI nem uma recontagem do arquivo atual.

## 12 — Fluxo de vinculação no exemplo da torneira

Original: 17. Fala planejada: 0:00.

Exemplo opcional, fora do orçamento de fala anterior. Mantemos a descrição da torneira com sensor. Os valores de classe, grupo, caderno, família e atributos estão no grafo, mas as escolhas do LLM e a seleção 100854 são ilustradas, não uma execução histórica observada. A consulta local ao ramo TORNEIRA com os quatro pares retornou 12 candidatos, com quatro coincidências para 100854. A presença dos outros candidatos mostra que coincidências pontuam, sem exigir compatibilidade integral.

## 13 — Ler o caminho ativo na documentação

Original: 13. Fala planejada: 0:16.

Na árvore, seguimos torneira, lavatório, cromada, mesa e sensor [CAIXA, 2026]. Aqui construímos o grafo a partir do caderno; depois interpretamos a descrição para consultá-lo. A instrução não garante extração correta.

## 14 — Do caminho extraído às entidades e relações

Original: 14. Fala planejada: 0:22.

A construção passa por leitura da imagem, consolidação dos caminhos, associação do código e da descrição pela página, curadoria e materialização das relações em RDF. Configurações explícitas ajustam papéis semânticos e mapeiam originais para famílias. A proveniência localiza a origem, mas não comprova fidelidade. NeOn situa o reúso de recursos não ontológicos [Suárez-Figueroa et al., 2015].

## 15 — Extração de atributos da descrição

Original: 21. Fala planejada: 0:26.

Retomamos a descrição com sensor de presença. Temos quatro atributos da torneira: acabamento cromado, instalação de mesa, tipo lavatório e acionamento por sensor [CAIXA, 2026]. Interpretamos a descrição para consultar o grafo, não para reconstruir o caderno. As combinações vêm dos serviços cadastrados; não preenchemos aplicação PCD ausente. É uma ilustração, não resposta observada do modelo.

## 16 — Filtrar o ramo; pontuar coincidências

Original: 22. Fala planejada: 0:22.

Cada predicado coincidente soma um ponto: quatro para sensor, três para as alternativas do exemplo [CAIXA, 2026]. Divergências não excluem automaticamente. Unimos ramos, deduplicamos, ordenamos e cortamos em k. O LLM recebe descrição, candidatos e metadados para escolher até três serviços ou retornar vazio; essa instrução não certifica compatibilidade técnica. Na fronteira de k, o empate não amplia a lista. A ordem global usa pontuação, quantidade de coincidências, ordem do ramo, código textual e descrição; os últimos critérios não medem compatibilidade.

## 17 — Baseline: da busca híbrida à seleção

Original: 26. Fala planejada: 0:35.

O comparador indexa as descrições dos mesmos serviços e conserva os metadados. A consulta percorre buscas densa e lexical. A RRF, Reciprocal Rank Fusion, combina posições nas duas listas [Cormack et al., 2009]. Depois há deduplicação, corte em k e seleção pelo modelo, limitada a três serviços. O comparador confere os códigos recebidos e mantém as descrições oficiais. Esse controle de pertencimento também não certifica compatibilidade técnica. A representação densa usa qwen3-embedding:0.6b [Qwen3-Embedding]. A representação lexical usa Qdrant/bm25 por meio do FastEmbed [FastEmbed 0.8.0].

## 18 — Dados de projetos públicos

Original: 34. Fala planejada: 0:24.

Três projetos públicos e sete fontes de planilhas produziram 813 descrições, consolidadas em 683 únicas. O benchmark contém 354 entradas com referência não vazia e 332 códigos-alvo. A entrada concatena campos descritivos; quantidade e origem ficam como metadados. Itens fora do recorte ou sem serviço compatível foram excluídos, portanto não avaliamos sua rejeição correta.

## 19 — Exemplos reais das planilhas

Original: 34. Fala planejada: 0:15.

As tabelas mostram linhas reais das listas de materiais da UBS com descrição e item já concatenados. Mantivemos número, quantidade, unidade e origem. O contexto de seção e subseção também compõe a entrada do método; quantidade e unidade permanecem nos metadados. Não são códigos SINAPI já vinculados.

## 20 — A referência é um conjunto de códigos aceitáveis

Original: 35. Fala planejada: 0:24.

São 354 descrições avaliadas com códigos de referência. A referência admite conjuntos de códigos aceitáveis. Houve sugestões automáticas, conferidas por mim, engenheiro civil, consultando o grafo e os documentos SINAPI. Preservamos alternativas quando faltam distinções na descrição. Não há segunda anotação independente documentada. A saída do modelo não se torna automaticamente a referência.

## 21 — Exemplo do padrão de referência

Original: 35. Fala planejada: 0:25.

Este é o registro real 0523: tubo PVC de 100 mm. A referência reúne classificação, atributo e códigos aceitáveis. O texto não define a posição de instalação; a anotação aceita 89714, 89800 e 89848, cujos serviços diferem nessa aplicação [CAIXA, 2023]. É uma descrição com um item de referência e três alternativas, não três acertos exigidos. A referência é usada na avaliação posterior, não enviada como entrada ao modelo.

## 22 — Modelos e configuração experimental

Original: 36. Fala planejada: 0:20.

O artigo escolhe dois LLMs orientados a custo, de provedores distintos. Usa temperatura zero e saída estruturada quando suportada. O comparador combina Qwen na busca densa e BM25 na lexical. Os registros acrescentam raciocínio low e dimensão densa configurada de 1.024. O artigo não informa janela de contexto ou limite de saída; não inventamos esses valores.

## 23 — Configuração da avaliação experimental

Original: 36. Fala planejada: 0:15.

São duas estratégias e três limites de candidatos: cinco, dez e quinze, mantendo até três serviços finais. Usamos as mesmas entradas e universo. Na proposta, decisões anteriores à recuperação são reutilizadas entre valores de k; as condições não são repetições físicas independentes do prefixo.

## 24 — Métricas da avaliação

Original: 38. Fala planejada: 0:35.

Candidate Recall verifica se há algum código aceitável entre até k candidatos; Hit@3, entre até três serviços finais. No exemplo, recuperar A e selecionar só B dá acerto na recuperação e erro final. O gabarito só entra na avaliação. Na proposta, Hits diagnosticam grupo, caderno e componente; F1 combina precisão e revocação [Manning et al., 2008]. Também reportamos saídas sem código final, médias de chamadas e tokens por descrição e razão de tokens proposta/híbrido.

## 25 — Hit@3 maior nos seis pares observados

Original: 40. Fala planejada: 0:34.

A proposta teve Hit@3 maior nos seis pares. Com Gemini e quinze candidatos, acertou 342 das 354 descrições: 96,61%, contra 82,49% do comparador, diferença de 14,12 pontos percentuais. O maior ganho foi de 32,77 pontos, com Gemini e cinco candidatos. São comparações descritivas de sistemas completos; não isolam o efeito da ontologia.

## 26 — Recuperação: Candidate Recall@k

Original: 41. Fala planejada: 0:24.

Na recuperação, Gemini com quinze candidatos disponibilizou um alvo em 345 descrições na proposta: 97,46%, contra 83,05% no comparador. A seleção final acertou 342. A diferença entre as contagens separa disponibilidade e escolha, mas não identifica os casos de erro. Essa interpretação continua sujeita à fronteira de pertencimento da saída à lista.

## 27 — Resultados por etapa

Original: 42. Fala planejada: 0:22.

Agora comparamos as quatro etapas nos dois modelos. Esses resultados são iguais em k cinco, dez e quinze, com 354 descrições por modelo. A classe usa F1; os Hits de grupo, documentação e componente verificam ao menos uma alternativa compatível. São medidas das saídas de cada etapa, não percentuais cumulativos de um único funil.

## 28 — Extração de atributos: F1

Original: 43. Fala planejada: 0:23.

A tabela reúne os dois modelos nos três valores de k. O F1 geral considera 348 descrições com atributos na referência. A condição de primeira opção de componente correta seleciona 277 casos para GPT e 325 para Gemini. Os F1 são médias por descrição; os subconjuntos diferem entre modelos. Isso não demonstra o efeito causal de corrigir o componente.

## 29 — Saídas finais vazias

Original: 44. Fala planejada: 0:20.

A tabela preserva todas as contagens de saídas vazias. A proposta teve menos vazios em todas as condições. Os valores intermediários do comparador detalham os registros preservados da mesma avaliação. Como os 354 casos têm referência não vazia, isso não mede rejeição correta de entradas incompatíveis.

## 30 — Diagnóstico: dificuldades e local da perda

Original: 45. Fala planejada: 0:24.

Aqui o objetivo não é repetir a pipeline, mas interpretar as falhas. O artigo relata descrições pouco específicas, atributos ausentes ou divergentes e confusões entre contextos ou serviços semelhantes. Confrontamos o registro com a referência: o alvo se perdeu no ramo, na recuperação e no corte ou na seleção? Isso localiza a perda, mas não comprova sua causa nem mostra frequências por motivo.

## 31 — Consumo: chamadas e tokens

Original: 46. Fala planejada: 0:30.

O ganho veio com mais uso de modelo: uma chamada por descrição no comparador, contra médias de 6,31 com GPT e 6,35 com Gemini na proposta. As razões de tokens variaram de 2,49 a 5,66; com Gemini e quinze candidatos, 2,64. Etapas compartilhadas são atribuídas ao caminho. Tokens não medem preço, latência nem custo integral de implantação.

## 32 — Conclusões do trabalho

Original: 49. Fala planejada: 0:20.

O trabalho formula a identificação de serviços SINAPI como Entity Linking com decisões intermediárias registradas. A proposta teve maior Hit@3 nos seis pares avaliados. No destaque, 96,61% contra 82,49%, com Gemini e quinze candidatos. Essa vantagem veio com mais chamadas e tokens. São resultados do recorte estudado e de sistemas completos, não efeito causal isolado da ontologia.

## 33 — Próximas investigações

Original: 48. Fala planejada: 0:14.

Os próximos passos são ampliar classes SINAPI, avaliar descrições narrativas mais longas e experimentar outros LLMs, comparando qualidade da vinculação e consumo nas mesmas condições. São propostas de continuidade, ainda dependentes de avaliação.

## 34 — Obrigado!

Original: 49. Fala planejada: 0:08.

Código e dados estão disponíveis no endereço e no QR. Muito obrigado! Fico à disposição para perguntas.

## 35 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

Original: 50. Fala planejada: 0:01.

Fico à disposição para perguntas.

## 36 — Referências: domínio e vinculação

Original: 51. Fala planejada: 0:00.

Referências preservadas para consulta; sem leitura na exposição.

## 37 — Referências: trabalhos relacionados

Original: 52. Fala planejada: 0:00.

Referências preservadas para consulta; sem leitura na exposição.

## 38 — Referências: representação

Original: 53. Fala planejada: 0:00.

Referências preservadas para consulta; sem leitura na exposição.

## 39 — Referências: recuperação e código

Original: 54. Fala planejada: 0:00.

Referências preservadas para consulta; sem leitura na exposição.
