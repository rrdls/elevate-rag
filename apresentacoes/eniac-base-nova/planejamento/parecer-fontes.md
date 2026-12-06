# Parecer de fontes locais para a expansão

Estado: inventário de apoio, não aprovação científica do roteiro, dos slides ou das referências na nova redação. Responsável: `html_method_evidence`. Rodada local de 17/10/2026. Foram reabertas passagens primárias já preservadas; **não houve nova consulta à internet, novo download ou renovação de verificação de erratas/retrações** nesta tarefa.

O registro detalhado está em [fontes-localizadas.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/fontes-localizadas.json): 22 obras/recursos, com caminhos absolutos, hashes SHA-256 de cada artefato, identidade/versão, passagem, alcance e limites. Disponibilidade de uma fonte não equivale à aprovação de uma afirmação; a redação nova ainda precisa ser confrontada com a passagem apropriada.

## Fontes suficientes para preparar a explicação, dentro dos limites registrados

| Tema | Fonte e conteúdo efetivamente reaberto | Uso proporcional e fronteira |
| --- | --- | --- |
| RDF | `RDF2014`: recomendação W3C de 25/02/2014, Abstract e seção 1.1 | Explicar triplas e grafo; não prova a qualidade semântica das triplas próprias. |
| Ontologia | `OWL2012`: W3C OWL2 Primer, 11/12/2012, Abstract e seção 4.1 | Classes, indivíduos, propriedades e asserções; capacidade teórica de inferência não significa execução de reasoner no projeto. |
| TBox/ABox | `HERMAN2005`: tutorial primário de Ivan Herman/W3C, p.49 | Separação didática entre esquema e asserções, sem impor separação física de arquivos. |
| NeOn | `NEON2015`: registro institucional UPM, identidade e Resumen | Reuso de recursos ontológicos/não ontológicos; **somente abstract**, insuficiente para certificar cumprimento integral de cenários/etapas. |
| Entity linking | `SEVGILI2022`: preprint v4, 07/04/2022, introdução, seção2.2 e Figura2 | Menção/contexto→registro e geração/desambiguação de candidatos; não atribuir ao método próprio uma detecção de menções que ele não executa. |
| Recuperação densa | `DPR2020`: artigo EMNLP, introdução e seção3 | Representações aprendidas e comparação vetorial; seus codificadores/treino/resultados não são os do SINAPI. |
| Qwen3 | `QWEN2025`: arXiv v1, Architecture/Embedding Models/Table1 | Arquitetura pública, vetor por estado final e variante0.6B/1024; não configura retrospectivamente o servidor. |
| BM25 | `BM25_2009`: Robertson/Zaragoza, pp.355–360 | Saturação, comprimento e ponderação lexical; não afirmar todos os fatores ativos apenas pelo nome Qdrant/bm25. |
| RRF original | `RRF2009`: Cormack/Clarke/Büttcher, p.758 | Fusão por posições; constante60 e ordenações completas pertencem à formulação/exame original, não automaticamente ao experimento. |
| RRF Qdrant | `QDRANT_RRF`: seção oficial preservada | Convenção documental zero-based e padrão2; não comprova parâmetro histórico do servidor. |
| FastEmbed | `FASTEMBED080`: código primário tag0.8.0 | Índices por hash, pesos documentais, consulta unitária e expectativa de IDF no servidor; versão inspecionada≠versão histórica comprovada. |
| Delegação híbrida | `LANGCHAIN_QDRANT110`: código primário tag1.1.0 | Dois prefetches com o mesmo filtro e fusão RRF na implementação consultada; não inferir HNSW/plano histórico. |
| Exemplo civil | `CAIXA2023_ESGOTO`: caderno institucional, identidade e pp.20–21/88/138 | Tubo/serviço, composição e alternativas por ramal/prumada/subcoletor; não incluir pia/sifão/suportes no fornecimento de89714. |
| Contexto de orçamento | `TCU2014`: manual institucional, p.18/20–22/37–38 | Projeto→serviços/quantitativos→custos unitários e compatibilidade; não alegar legislação vigente nem orçamento integral produzido pelo método. |
| Precisão/revocação/F1 e representação lexical | `MANNING2008`: site primário dos autores, capítulo8 e páginas sobre vetores/IDF/índice invertido | Definições P/R/F1 e eixos por termos; aplicação a pares de atributos é operacionalização própria, não resultado do livro sobre SINAPI. |

As afirmações da tabela correspondem aos recursos primários abertos e localizados por ID em [fontes-localizadas.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/fontes-localizadas.json). Para implementação própria, prevalecem também o código e o [parecer de mecanismos](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/parecer-mecanismos-codigo.md), não a teoria isolada ou o README.

## Trabalhos relacionados: o que pode ser dito sem fingir leitura integral

| Fonte | Exame realizado nesta rodada | Alegação proporcional | Evitar |
| --- | --- | --- | --- |
| Gatto et al.,2025 | Capa/Abstract da p.1 do PDF **reabertos visualmente**, transcrição identificada e abstract institucional | Classificação de descrições de custos em taxonomia de três níveis e extração para banco | Negar mecanismos ausentes do abstract; comparar F1 diretamente com Hit@3. |
| Sousa et al.,2025 | Texto primário legível pp.1–2 e abstract institucional | Corpus BoQ português de Portugal, rótulos hierárquicos e aumento sintético com LLM | Confundir Portugal/SINAPI ou transformar corpus em mesmo benchmark do artigo. |
| Boscariol et al.,2024 | Abstract oficial e excerto identificado da p.4 do PDF | Gestão de informações de ativos com KG/LLM, incluindo papel proposto em criação/consulta do grafo | Chamar pipeline teorizado de validação ampla; alegar ausência universal de outras funções. |
| Iranmanesh et al.,2025 | **Somente abstract oficial** | Graph-RAG para extrair propriedades/relações de objetos IFC e consultar em linguagem natural | Inventar arquitetura, métricas, controles ou alegar ausência de vínculo a catálogo com base apenas no resumo. |
| Deza et al.,2022 | **Abstract do registro primário DataCite**, identidade e autores | Classificação multiclasse de descrições BoQ em ICMS | Descrever treinamento/tabelas/versionamento não consultados; usar números do resumo como se tivessem sido auditados. |
| Akanbi/Zhang,2021 | Abstract/preview da **página primária ScienceDirect exibida em resposta indexada preservada**, mais Crossref | Modelagem semântica/NLP para extrair especificações, associar materiais a banco e obter preços | Fingir download integral ou trocar pelo artigo de conferência de2020, que é outra obra. |
| Stellmacher et al.,2025 | Apenas semente bibliográfica preexistente localizada | Nenhuma alegação substantiva está apoiada nesta frente | Usar a referência como evidência antes de verificar identidade primária e abrir conteúdo. |

Os localizadores e as passagens curtas efetivamente examinadas estão nos IDs `GATTO2025` a `STELLMACHER2025` do [inventário](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/fontes-localizadas.json). Ausência de relato em um abstract não demonstra ausência de mecanismo no artigo inteiro.

## Adendo de métricas para a nova tela30

A fonte primária de Manning, Raghavan e Schütze disponível localmente apresenta `P=TP/(TP+FP)` e `R=TP/(TP+FN)` nas equações38/39, linhas42–50, e identifica o F1 balanceado com a média harmônica `2PR/(P+R)` na equação41, linhas112–124. O HTML primário e o recibo HTTP de15/10/2026 estão preservados com hashes no ID `MANNING2008`. A leitura desta tarefa é das passagens, não de todo o livro. [Conteúdo primário das métricas](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/manning-v6/metricas.txt)

No exemplo **sintético** proposto pelo coordenador, referência `{MATERIAL=PVC,DIMENSAO_NOMINAL=100 MM}` e previsão `{MATERIAL=PVC,DIMENSAO_NOMINAL=75 MM}` produzem TP1, FP1 e FN1: o material coincide; o valor previsto incorreto de dimensão é FP e o valor esperado ausente é FN. Assim, P=0,5, R=0,5 e F1=0,5. A aplicação a pares de atributos corresponde à regra do avaliador próprio, sem transformar esse cálculo didático em registro de inferência real. [Contagem e fórmulas implementadas](/home/rrdls/eqm-code-renato-ramos/src/evaluation_kg/evaluator.py:682)

Para representação lexical, Manning local explica vetor com uma componente por termo, frequência documental/IDF e índice invertido. Os excertos preservados não contêm literalmente uma explicação de armazenamento apenas das coordenadas não nulas; a identificação explícita de vetores esparsos de alta dimensão está na introdução do DPR já aberta. Convém combinar esses apoios, sem fingir que um trecho de metadados contém a definição ausente. [Manning: conteúdo vetorial](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/ir-passagens-identificadas.txt); [DPR: conteúdo primário, p.6769](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/referencial/fontes/dpr.txt)

## Pendências reais de acesso/alcance

O PDF NeOn referido pelo recibo antigo estava em `/tmp/neon-artigo-primario.pdf`; a conferência atual retornou arquivo inexistente. O conteúdo institucional preservado inclui abstract e identificação, mas não substitui o artigo integral. Não declarar leitura integral atual com base naquele recibo. [Recibo preservado](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/neon-pdf-receipt.json)

Para Boscariol e Iranmanesh, não foi localizado um PDF integral entre os artefatos desta frente; seus abstracts oficiais estão disponíveis, e Boscariol possui também excerto identificado da p.4. Isso permite posicionamento curto e limitado, não uma negação detalhada de capacidades. [Boscariol: conteúdo primário preservado](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-10min/expansao-12min/fonte-ec32024_286.txt); [Iranmanesh: conteúdo primário preservado](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-10min/expansao-12min/fonte-ec32025_366.txt)

No caso Akanbi2021, o recibo antigo de acesso direto registra HTTP403, enquanto outra resposta preservada contém o Abstract/preview da página primária. Não apagar essa distinção nem confundir o artigo de revista de2021 com o trabalho de conferência de2020. [Tentativa direta preservada](/home/rrdls/eqm-code-renato-ramos/planejamento/cap3/execucao/frente-diretas/R-C01-sd-recibo.json); [conteúdo da resposta indexada](/home/rrdls/eqm-code-renato-ramos/planejamento/cap3/execucao/frente-diretas/downloads/consulta-identidades-web.json)

Deza possui abstract primário; Stellmacher permanece uma necessidade de localização/verificação. **Nenhum novo pedido de download foi atribuído ao usuário nesta tarefa**: se a nova redação exigir detalhes além das passagens disponíveis, o coordenador deve primeiro buscar a fonte necessária ou restringir a afirmação. O registro lista seis lacunas de alcance com responsável `agent`; não apresenta tentativas de acesso imaginárias.

## Bibliografias locais úteis e identidade das versões

São arquivos auxiliares de entradas; não são fontes de suporte científico por si:

- [Bibliografia do artigo](/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.bib), SHA-256 `45f4b500c370c6ae27dff66e2dd0ec73503bae4eab673c0d0d2bd37de731dcde`: chaves `suarez2015neon`, `gatto2025cost`, `sousa2025boq`, `boscariol2024aim`, `iranmanesh2025graphrag`, `akanbi2021design`, `deza2022icms`, `stellmacher2025products`, `sevgili2022neuralel`, `robertson2009bm25`, `qdrant2026hybridqueries`.
- [Referências do capítulo do grafo](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/ReferenciasGrafoSinapi.bib), SHA-256 `a7b70719e6c22b09108682bf26e8c00d6ab458d80ae38c663017ae82d40faee9`: `caixa2023esgoto`, `suarez2015neon`, `w3c2014rdf`, `w3c2012owl`, `herman2005tutorial`.
- [Bibliografia usada na fundamentação v25](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/bibliografia-usada-v25.bib), SHA-256 `ef70b81cc7f5e20d7005627e25386b9f1c11444b14bb60fac369428e084608f3`: `karpukhin2020dense`, `zhang2025qwenembedding`, `robertson2009bm25`, `cormack2009rrf`, `fastembed080bm25`, `langchainqdrant110`, `qdrantHybrid`, `tcu2014planilhas`, além dos recursos RDF/OWL.

As chaves foram localizadas nos arquivos reais; a entrada final da apresentação deve refletir a versão consultada. Em especial, Sevgili é o preprint v4 e Qwen3 é v1; o snapshot de Qwen registra versão posterior, sem que esta rodada a tenha lido. Data de reabertura local não deve aparecer como novo recibo de aquisição remota.

## Verificação e escopo de certificação

Foi conferida a existência de todos os caminhos do JSON e calculados seus hashes na rodada local. O registro geral de cap3 sofreu manutenção independente durante a conferência: para Stellmacher, conservou-se também o registro individual de descoberta e seu hash, sem promovê-lo a evidência primária. As passagens curtas de conteúdo tiveram cotejo textual com os arquivos abertos, decodificando os campos JSON de Deza/Akanbi quando necessário; quebras de linha de PDFs de duas colunas não foram tratadas como autorização para inventar texto. A página de Gatto foi examinada por imagem porque sua extração textual geral está corrompida.

Este inventário não certifica todos os artigos integralmente, não renova o estado atual das publicações e não aprova qualquer slide ainda não redigido. A integração ainda exige citação por frase externa, limite de alcance, bibliografia correspondente e exame do objeto renderizado quando figura/tabela for material. Nenhuma alteração foi feita na dissertação, no código, nos dados ou nos slides.
