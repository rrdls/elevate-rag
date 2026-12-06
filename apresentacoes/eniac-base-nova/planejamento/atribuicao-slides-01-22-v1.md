# Atribuição e suporte material — telas 1–22, v1

Parecer independente de `/root/html_article_coverage`. Snapshot estável; não alterar esta v1 após o envio. Revisão localizada de F21/atribuição e suporte, **com falhas e pendências; não aprova o conjunto, C01 ou os demais critérios**.

## Resultado

Foram examinadas 571 unidades: 416 frases/rótulos, 133 títulos/cabeçalhos e 22 objetos. Os 111 cabeçalhos puramente de auditoria foram separados do conteúdo real. O JSON registra 616 segmentos textuais e 71 proposições materiais das figuras, com origem, texto exato, suporte e crédito quando externos. São 563 PASS locais, 3 FAIL e 5 UNKNOWN; isso não é percentual de aprovação científica.

| Achado | Âncoras | Diagnóstico e intervenção proporcional |
| --- | --- | --- |
| AT-07-HIBRIDA · FAIL | F0104, F0107, O0007 | Glosa de mecanismo externo sem citação na própria frase escrita/falada. Inserir crédito pertinente na glosa escrita e falada, reutilizando as referências técnicas verificadas do comparador, após reconciliação do rótulo autor–ano. Não basta remissão23–26 ou referências finais. |
| AT-14-CORRECAO · UNKNOWN | F0239 | 'Corrigem classificações' implica acerto semântico não demonstrado pelos trechos lidos. Preferir 'aplicam ajustes de classificação declarados', preservando a curadoria como operação sem certificar correção universal ou execução histórica. |
| QT-GRAFO-01 · UNKNOWN | F0257, F0259, F0265, O0015 | 133/1227 são publicados; convenção original e vínculo de importação histórica não demonstrados. Preservar a pergunta já existente e os números como reportados; não substituí-los por contagem atual nem chamar a hipótese estrutural de explicação confirmada. |

A glosa da busca híbrida é uma definição de mecanismo externo, não uma nova contribuição. Qwen v1, o código oficial BM25/FastEmbed v0.8.0 e a documentação oficial de consultas híbridas já foram consultados. A intervenção mínima é inserir crédito na própria frase escrita e falada; remissão às telas 23–26 ou bibliografia ao final não basta. As referências técnicas existentes podem ser reutilizadas, após conciliar o rótulo autor–ano de FastEmbed; a documentação Qdrant é apenas candidata adicional, não uma citação já presente.

Na tela 14, o coordenador informou a existência de regras explícitas de alteração semântica em `normalization/normalize.py:53–68`, `rules.py` e `apply_component_normalization.py:352–389`. Isso não foi fingido como nova leitura primária deste revisor: corrobora operações declaradas, não qualidade universal ou configuração histórica. A formulação mais precisa é “aplicam ajustes de classificação declarados”.

`QT-GRAFO-01` permanece exatamente aberta. Artigo e diagnóstico histórico preservado confirmam que 133/1227 foram publicados; não demonstram a convenção original. Não houve nova busca ou recontagem, alteração dos números nem classificação de erro confirmado. Os três primeiros totais têm corroboração no snapshot histórico, não prova de que cada endpoint experimental importou esses bytes.

## Congelamento e contrato

- `apresentacoes/eniac-html/validacao/exportacao-draft.pdf` — SHA-256 `bd95efaa3ba019b286b6354d3090a5448309a8f4e01607906e38b1ccea34ae88`.
- `apresentacoes/eniac-html/validacao/cientifica/material-composto-v6.md` — SHA-256 `e36182004d9705554465b77a5a561045c610952c2a01d1c1c7bf1e8663c35c31`.
- `apresentacoes/eniac-html/validacao/cientifica/manifest-v6.json` — SHA-256 `23b1ab175224c7e85afc39114acc24837201b82596325bd842fa002281f52356`.
- `apresentacoes/eniac-html/validacao/cientifica/extracao-material-v6.json` — SHA-256 `df3ed3b1c58d7a5fa1f9519ba7dbd4d4375b1224c4ba4f57829c4d530b22c9b1`.
- `apresentacoes/eniac-html/validacao/slides-inventory-v4.json` — SHA-256 `12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc`.
- `apresentacoes/eniac-html/planejamento/ROTEIRO-MESTRE.md` — SHA-256 `9cf1ca2965d9ef680d451ffe10e2f8ad6d8b47aca75fcb604df40b89217ff972`.

`manifest-v6.json` tem SHA dos bytes formatados `23b1ab17…` e digest canônico `49421dba…`. `audit_text.py:296/337` compara o segundo, que coincide exatamente com `review-v6.json`. A suspeita inicial de divergência foi retirada após recálculo; não é falha.

Público: pesquisadores de Ciência da Computação em congresso, sem Engenharia Civil, orçamento ou SINAPI pressupostos. A skill científica e seus cinco recursos obrigatórios orientaram a decomposição por origem, o crédito por frase externa e o confronto primário. Perfil e hashes completos estão no JSON. Produção, registro canônico, dados, relatórios anteriores e Git não foram alterados.

## Regra de classificação e limites

Uma palavra que apenas nomeia nó/campo/índice não é tratada como uma definição técnica nova. A relação material entre esses nomes é auditada separadamente no objeto, com proveniência e crédito da figura. Isso não dispensa fonte por “conhecimento comum” nem converte dados externos em autoria própria. Definições e fatos externos em frases possuem exame independente da citação na própria frase.

As declarações de afiliação, mestrado e bolsa vêm de mensagens explícitas do autor; não foram inferidas de logotipos nem receberam referências científicas fictícias. A abreviação adotada para a fala é notação do apresentador, não explicação de arquitetura/treinamento de LLM. Ilustrações, exemplos sintéticos e saídas reais estão separados. Crédito da figura não é autorização para uma frase externa nova não citada.

Todas as 22 imagens do navegador foram abertas individualmente nesta cadeia; 1/17/19 no exame imediatamente anterior, com os mesmos hashes atuais. O presente exame não afirma confronto PDF de 22 páginas nem reaprovação visual. A imagem primária CAIXA e a primeira página Gatto foram reabertas. Código real foi usado, não README. O material atual multiclasse não certifica o protocolo single-label histórico.

## Referências externas efetivamente usadas e extensão da leitura

| ID / identidade | Conteúdo primário consultado | Limite |
| --- | --- | --- |
| TCU2014: Orientações para elaboração de planilhas orçamentárias de obras públicas; Tribunal de Contas da União; 2014; https://portal.tcu.gov.br/publicacoes-institucionais/cartilha-manual-ou-tutorial/orientacoes-para-elaboracao-de-planilhas-orcamentarias-de-obras-publicas | TCU_TEXT · excerpt | Contexto conceitual, não legislação atual. |
| IBGE2017: Sistema nacional de pesquisa de custos e índices da construção civil: métodos de cálculo; Instituto Brasileiro de Geografia e Estatística — IBGE, Coordenação de Índices de Preços; 2017; 978-85-240-4408-3 | IBGE_TEXT · excerpt | Só identificação nominal. |
| CAIXA2023_ESGOTO: CADERNO TÉCNICO DE COMPOSIÇÕES INSTALAÇÕES PREDIAIS DE ESGOTO - TUBOS E CONEXÕES; CAIXA Econômica Federal; 2023; SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES | CAIXA_ID, CAIXA_INTRO, CAIXA_89714, CAIXA_89800, CAIXA_89848, CAIXA_IMAGE · excerpt | Composições específicas e árvore, não validação de catálogo completo ou atualização2026. |
| SEVGILI2022: Neural Entity Linking: A Survey of Models Based on Deep Learning; Özge Sevgili; Artem Shelmanov; Mikhail Arkhipov; Alexander Panchenko; Chris Biemann; 2022; arXiv:2006.00575v4; DOI de publicação 10.3233/SW-222986 | SEVGILI_TEXT · excerpt | Introdução do preprintv4, não íntegra da versão definitiva. |
| GATTO2025: Towards Automation in Cost Estimation: LLM-based Methodology for Classifying and Extracting Cost Data from Tender Documents; Chiara Gatto; Claudio Mirarchi; Alberto Pavan; 2025; 10.35490/EC3.2025.370 | GATTO_TEXT, GATTO_IMAGE · excerpt | Resumo e primeira página, não estudo completo. |
| SOUSA2025: Portuguese Construction Dataset for AI: BOQ Text Extraction and Synthetic Data Augmentation Using LLMs; Luís Jacques de Sousa; João Poças Martins; Luís Sanhudo; João Miguel Silva; 2025; 10.35490/EC3.2025.454 | SOUSA_TEXT · excerpt | Resumo/início do método, primeiras2páginas. |
| BOSCARIOL2024: A Methodological Approach to Asset Information Management via Knowledge Graphs and Large Language Models; Marta Boscariol; Silvia Meschini; Lavinia Chiara Tagliabue; 2024; 10.35490/EC3.2024.286 | BOSCARIOL_TEXT · abstract | Só o resumo primário/institucional; não detalhes de método, tabelas ou resultados integrais. |
| IRANMANESH2025: LLM-assisted Graph-RAG Information Extraction from IFC Data; Sima Iranmanesh; Hadeel Saadany; Edlira Vakaj; 2025; 10.35490/EC3.2025.366 | IRANMANESH_TEXT · abstract | Só o resumo primário/institucional; não detalhes de método, tabelas ou resultados integrais. |
| HERMAN2005: Tutorial on Semantic Web Technologies; Ivan Herman, W3C; 2005; https://www.w3.org/2005/Talks/1214-Trento-IH/Overview.pdf | HERMAN_TEXT · excerpt | Excertos específicos identificados; não leitura integral nem garantia de implementação. |
| RDF2014: RDF 1.1 Concepts and Abstract Syntax; Richard Cyganiak; David Wood; Markus Lanthaler (editores), W3C; 2014; https://www.w3.org/TR/2014/REC-rdf11-concepts-20140225/ | RDF_TEXT · excerpt | Excertos específicos identificados; não leitura integral nem garantia de implementação. |
| NEON2015: The NeOn Methodology framework: a scenario-based methodology for ontology development; Mari Carmen Suárez-Figueroa; Asunción Gómez-Pérez; Mariano Fernández-López; 2015; 10.3233/AO-150145 | NEON_TEXT · abstract | Só o resumo primário/institucional; não detalhes de método, tabelas ou resultados integrais. |

A existência/identidade foi cotejada com originais e a conferência bibliográfica primária preservada em `verificacao-bibliografica-atual-v1`. Esta rodada não recertifica avisos remotamente. As consultas de estado de IBGE/CAIXA continuam inconclusivas; RRF é pendência fora deste bloco. A versão RDF 2014 possui errata documentada; o parecer de impacto do coordenador é separado. Não se afirma ausência universal de retratação, plágio, erro ou correção.

## Fontes e passagens de suporte

Os IDs abaixo são resolvidos pelas unidades e proposições do JSON. Uma passagem curta é preservada uma vez; não se finge leitura integral a partir de um resumo ou metadado.

| Âncora | Fonte / localizador | Passagem curta ou observação / alcance |
| --- | --- | --- |
| BUDGET_FLOW | TCU_TEXT: p.37; extração l.1851–1861 | O ciclo de orçamentação de uma obra começa com uma análise minuciosa dos projetos — Da análise dos projetos à relação/quantificação dos serviços e ao cálculo de custos unitários; sustenta o fluxo conceitual, não execução de orçamento neste estudo. |
| BUDGET_SHEET | TCU_TEXT: p.20; item2.12, extração l.1070–1100 | quantidades e preços unitários — A descrição do orçamento sintético enumera descrição, unidade, quantidade, preço unitário e total. |
| SINAPI_NAME | IBGE_TEXT: Folha de rosto/ficha, excerto l.1–48 | Sistema Nacional de Pesquisa de — Título continua nas linhas seguintes com Custos e Índices da Construção Civil; só a identificação nominal é usada. |
| CAIXA_SERVICE | CAIXA_89714: p.20, cabeçalho l.5–7 | FORNECIDO E INSTALADO — 89714 é tubo PVC série normal DN100MM fornecido/instalado em ramal de descarga/esgoto. Os itens e critérios distinguem serviço de insumo. |
| CAIXA_HORIZONTAL | CAIXA_89714: p.20, critérios de quantificação, l.37–38 | tubulação horizontal — Ramais recebem efluentes diretamente dos pontos de coleta. |
| CAIXA_VERTICAL | CAIXA_89714: p.21, critérios, l.45–46 | encaminhamentos verticais — Prumadas constituídas por tubos de queda e ventilação; caso89714 não passa a ser89800 sem conferir descrição de89800. |
| CAIXA_SUBCOL | CAIXA_89714: p.21, critérios, l.47–49 | recolher e conduzir o esgoto até as tubulações enterradas — Subcoletores aéreos recebem tubos de queda e conduzem esgoto antes do trecho enterrado. Sem escala/geometria construtiva executiva. |
| CAIXA_89800_REC | CAIXA_89800: p.88, cabeçalho de composição | 89800 — PVC série normal DN100MM fornecido/instalado em prumada; conteúdo primário lido, código não inferido só pela posição da figura. |
| CAIXA_89848_REC | CAIXA_89848: p.138, cabeçalho de composição | 89848 — PVC série normal DN100MM fornecido/instalado em subcoletor aéreo; não tubulação enterrada. |
| CAIXA_ACTIVE | CAIXA_IMAGE: image-0005.jpg; árvore da composição89714, p.20 | Inspeção direta do original: raiz preta TUBO PVC...INSTALADO EM RAMAL ligada a100MM preto;40/50/75brancos são alternativas. Imagem é evidência visual, não OCR inventado. — Inspeção direta do original: raiz preta TUBO PVC...INSTALADO EM RAMAL ligada a100MM preto;40/50/75brancos são alternativas. Imagem é evidência visual, não OCR inventado. |
| EL_DEF | SEVGILI_TEXT: Introdução, primeira página, l.81–90; preprintv4 | matching a mention — A definição relaciona menção em contexto textual a registro do grafo/base. Não afirma que a política de múltiplos códigos desta apresentação vem da revisão. |
| GATTO_TAX | GATTO_TEXT: Resumo oficial, l.57; confronto com imagem original da p.1 | three-level hierarchical taxonomy — Classificação de descrições de custos em taxonomia de três níveis; extração organiza informações em base de dados. Não aprova aqui o restante do artigo. |
| GATTO_DB | GATTO_TEXT: Resumo oficial, l.57; p.1 original | database as output — Organização dos dados extraídos em base, além da taxonomia. |
| SOUSA_LABEL | SOUSA_TEXT: Resumo p.1, l.20–35, e início do método p.2 | multilabel classification — Tarefas de contratação pública portuguesas estruturadas/rotuladas para classificação multirrótulo. |
| SOUSA_AUG | SOUSA_TEXT: Resumo p.1, l.28–33 | expanding training data — Ampliação sintética é do conjunto de treinamento do estudo, não novo resultado de nosso experimento. |
| BOSCARIOL_AIM | BOSCARIOL_TEXT: Resumo oficial, l.59 | knowledge extraction phase via queries — Proposta metodológica AIM, grafos/LLMs na criação e consultas. Não é evidência de desempenho comparativo. |
| IRAN_REL | IRANMANESH_TEXT: Resumo oficial, l.57 | retrieve building object properties and their relations — Modelo IFC e Graph-RAG apoiam perguntas em linguagem natural sobre propriedades/relações. Abstract é a extensão efetivamente consultada. |
| TBOX_ABOX | HERMAN_TEXT: Tutorial, p.49; excerto l.19–36 | Terminological axioms — Fonte opõe TBox/terminologia a ABox/assertions. A aplicação na tela é projeção de tipos e instâncias do nosso esquema, não declaração de axiomatização completa. |
| RDF_TRIPLE | RDF_TEXT: Resumo e§1.1, l.70–85/250–292, recomendação25/02/2014 | RDF graphs are sets of subject-predicate-object triples — Triplas sujeito/predicado/objeto sustentam só a definição RDF. Relações de89714 vêm do próprio grafo; não são fatos deduzidos do padrão W3C. |
| NEON_REUSE | NEON_TEXT: Resumo institucional, l.130 | reusing available knowledge resources — Resumo menciona explicitamente ontologias, recursos não ontológicos e padrões; não fornece prova de aplicação integral de todos cenários NeOn. |
| OWN_TITLE | ARTICLE: l.15–25 | \title{Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items} — Título, autores e afiliações do artigo, também confirmados pelo autor na conversa. |
| OWN_SCOPE | ARTICLE: Resumo l.32–33 e introdução/método l.45–61/75–110 | The proposed pipeline applies this KG — Tarefa própria de vincular descrições aos serviços do recorte; não levantamento de quantidades ou orçamento integral. |
| OWN_COMPARE | ARTICLE: Introdução, pergunta de pesquisa, l.49–55 | compared with a dense--sparse retrieval baseline followed by LLM disambiguation — Duas estratégias completas; não ablação causal da ontologia isolada. |
| OWN_CONTRIB | ARTICLE: Introdução, final l.55–59 | The main contributions are: — Representação, vinculação em etapas e avaliação/diagnóstico. Prioridade universal/inexistência de alternativas não é afirmada aqui. |
| OWN_COUNTS | ARTICLE: §3.2, l.83–85 | 3,174 SINAPI services, 35 technical documentation units, 307 normalized component groups, 133 attribute types, and 1,227 attribute values — Todos cinco números são reportados no artigo. O fato de serem publicados é confirmado; a recontagem de133/1227 permanece QT-GRAFO-01. |
| OWN_INPUT | SHEET: l.131–143/178–208 | def _compact_join — Concatena campos descritivos presentes, elimina repetições e preserva metadados; não usa quantidade/unidade como evidência de vínculo. |
| OWN_INPUT_RECORD | RAW0523: project_sources[0..1].csv_metadata | csv_metadata — Campos secao/subsecao/descricao/item e input_columns.Texto do item0523. Não há arquivo provenance.csv separado neste pacote. |
| OWN_SCHEMA | ONTOLOGY: l.1–49 | kg:ServicoSinapi — Oito tipos e propriedades efetivamente declarados; nenhuma garantia de reasoner completar toda compatibilidade. |
| OWN_KG89714 | KGJSON: Recurso servico/...ESGOTO_TUBOS_E_CONEXOES/89714 e objetos referenciados | 89714 — COMPONENTE→original em ramal; DIMENSAO_NOMINAL→100_MM; pertenceAoCaderno→caderno; codigoSinapi literal. Navegação inversa não é owl:sameAs. |
| OWN_MAP | STORE: list_original_components_for_normalized, l.401–431; list_component_attribute_combinations,l.441–516 | kg:normalizadoComo — Consulta dos originais que apontam para a família; opções por ramo documento/família. |
| OWN_CLASSES | PIPE: l.474–477; l.1072–1092; l.3098–3117 | class SinapiClassClassificationResult — Implementação atual conserva múltiplas classes conhecidas, sem cortar para primeira. Não certifica a versão histórica da avaliação. |
| OWN_SINGLE_PUBLISHED | ARTICLE: §3.3, l.98 | Class Selection is single-label — Só descrição publicada da avaliação; contrastada com código atual, sem reconciliar configuração histórica por dedução. |
| OWN_BRANCH | PIPE: l.2508–2579 e processamento por ramos | def _retrieve_class_component_branches — Documento/família é expandido a originais; ramos são tratados e depois fundidos. Opções prévias reais consultadas via GraphStore. |
| OWN_ATTRIBUTE_PROMPT | PIPE: ATTRIBUTE_RESOLUTION_PROMPT,l.788–820; resolve_product_attributes,l.1886–1952 | Não crie nova chave — Instrução pede pares presentes no contexto; é finalidade do prompt, não prova de validação plena de todo par. |
| OWN_ATTRIBUTE_CLEAN | PIPE: l.3306–3309 | attr.value not in (None, "", "n/a") — Filtro explícito elimina vazio/null/n/a; não demonstra que toda chave/valor está no vocabulário ou tem compatibilidade técnica total. |
| OWN_RETRIEVE | STORE: search_services,l.518–627 | ORDER BY DESC(?score) ?code ?desc — Filtro por documento/originais/grupo condicional; COUNT DISTINCT de predicados coincidentes, OPTIONAL e COALESCE0; não exige todos atributos. |
| OWN_GLOBAL_SORT | PIPE: _dedupe_service_candidates,l.1284–1311; l.2508–2579 | -len(item.matched_attributes) — Dedup por código conserva maior score; desempate global por score, número de pares, primeiro ramo, código, descrição; corte globalk. Confirmar literal de código na validação de âncoras. |
| OWN_FINAL_MODEL | PIPE: l.404–424; final_disambiguation,l.2184–2212 | max_length — Modelo limita lista e coerção trunca; retorno da proposta não verifica pertencimento à lista. |
| OWN_FINAL_BASELINE | BASELINE: l.181–215/435–493 | def _selected_candidates — Filtra não pertencentes/duplicados e reconstrói descrição oficial do candidato; não assumir mesmo controle na proposta. |
| OWN_EXTRACT_PROMPT | EXTRACT: SYSTEM_PROMPT,l.74–94; USER_PROMPT,l.97–113 | black — Pede caminho preto ativo e papel semântico; branco só contexto. Não garante extração correta de toda imagem. |
| OWN_PREFIX | EXTRACT: l.399–430 | def insert_path — find_or_create compara rótulos no nível corrente e une prefixos; saída de código vem de etapa distinta. |
| OWN_CODE_ORIGIN | ENRICH: l.758–824 | extract_composition_from_page — Liga imagem/página ao texto da composição e código, não deduz o código do valor100MM. |
| OWN_ACTIVE_RECORD | TREE: records/árvore/composição89714; folha DIMENSAO_NOMINAL100MM | image-0005.jpg — Saída preservada de extração/enriquecimento; caso particular, não garantia de corpus completo. |
| OWN_MATERIALIZE | HBUILDER: Git058b19e86:kg_builder.py,l.199–217/281–298/531–574 | graph.add((servico_uri, KG.COMPONENTE, componente_uri)) — Emite serviço, código literal, caderno, componente, atributos e normalizadoComo; corpo histórico, não pipeline atual deextração. |
| OWN_POLICY | EVAL: Cálculo de acerto/interseção; também artigo§4, conjuntoGold eHit@K | hit — Política própria permite várias referências aceitáveis e prediz até3; não definição geral emprestada de entitylinking. |
| HYBRID_DENSE | QWEN_TEXT: Resumo e descrição da representação, primeiras120linhas da v1 | text embedding — Suporte externo possível para representação vetorial; fonte lida mas NÃO citada na frase104/107. |
| HYBRID_SPARSE | BM25_TEXT: Docstring oficial, primeiras110linhas, tagv0.8.0 | Implements traditional BM25 in a form of sparse embeddings. — Suporte externo ao mecanismo lexical do componente; tag não certifica ambiente histórico. |
| HYBRID_COMBINE | QDRANT_TEXT: HybridQueries, primeiras140linhas, prefetch/fusion | sparse and dense vectors — Documentação oficial explica composição denso/esparso e fusão. Nova referência candidata, ainda não crédito inserido na tela7. |
| HYBRID_OWN | HYBRID: Configuração de vetores e consulta/fusão no comparador | BM25 — Corrobora que a comparação própria usa os dois componentes; não substitui crédito de sua explicação pública. |
| GRAPH_PENDING | QS: Diagnóstico históricov1, convenção de133/1227 | Não foi localizado o comando original — Pergunta não reaberta: snapshot confirma3174/35/307;133/1227 podem ser reproduzidos por convenção estrutural hipotética, não documentada como a original. |
| USER_AFFILIATIONS | USER: Conversa, correção direta de afiliações pelo autor | Eu e Fileto somos da UFSC, o Diego é da PUC chile — Identificação pessoal/institucional declarada; não validação administrativa independente. |
| USER_SELF | USER: Conversa, pedido da tela pessoal; mesma mensagem informa bolsaFAPESC | mas so poe que sou mestrando no ppgcc da ufsc — A autoria fornece diretamente condição de mestrando e bolsa, além de autorizar foto e logotipos; nenhuma checagem documental da bolsa foi alegada. |

## Exame por tela

### Slide 001 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0002 · l.3 | slide_title · own_result | Slide 001 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items | PASS: OWN_TITLE |
| H0003 · l.5 | audit_metadata · organizational | Texto HTML | PASS |
| F0001 · l.7 | projected_text · own_result | Renato Ramos · Renato Fileto | PASS: OWN_TITLE, USER_AFFILIATIONS |
| F0002 · l.9 | projected_text · own_result | Universidade Federal de Santa Catarina | PASS: OWN_TITLE, USER_AFFILIATIONS |
| F0003 · l.11 | projected_text · own_result | Diego Calvetti | PASS: OWN_TITLE, USER_AFFILIATIONS |
| F0004 · l.13 | projected_text · own_result | Pontificia Universidad Católica de Chile | PASS: OWN_TITLE, USER_AFFILIATIONS |
| F0005 · l.15 | projected_text · organizational | Descrição | PASS: OWN_SCOPE |
| F0006 · l.17 | projected_text · organizational | LLM + grafo | PASS: OWN_SCOPE |
| F0007 · l.19 | projected_text · organizational | Serviços SINAPI | PASS: OWN_SCOPE |
| F0008 · l.21 | projected_text · own_result | Renato Ramos · Renato Fileto — UFSC \| Diego Calvetti — UC Chile | PASS: OWN_TITLE, USER_AFFILIATIONS |
| H0004 · l.23 | audit_metadata · organizational | Texto SVG | PASS |
| H0005 · l.25 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0009 · l.27 | accessibility_label · organizational | Slide 1: Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items | PASS: OWN_TITLE, OWN_SCOPE |
| F0010 · l.29 | accessibility_label · organizational | Síntese da tarefa, não o fluxo detalhado do método | PASS: OWN_TITLE, OWN_SCOPE |
| F0011 · l.31 | accessibility_label · organizational | Documento técnico ilustrativo | PASS: OWN_TITLE, OWN_SCOPE |
| F0012 · l.33 | accessibility_label · own_result | UFSC | PASS: OWN_TITLE, USER_AFFILIATIONS |
| F0013 · l.35 | accessibility_label · own_result | Departamento de Informática e Estatística · CTC · UFSC | PASS: OWN_TITLE, USER_AFFILIATIONS |
| F0014 · l.37 | accessibility_label · own_result | UC Chile | PASS: OWN_TITLE, USER_AFFILIATIONS |
| H0006 · l.39 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0001 · l.41 | rendered_object · organizational | ![](../render/slide-01.png) | PASS |
| H0007 · l.43 | audit_metadata · organizational | Fala canônica | PASS |
| F0015 · l.45 | speaker_notes · own_result | Olá, sou Renato Ramos. | PASS: OWN_TITLE, USER_AFFILIATIONS |
| F0016 · l.45 | speaker_notes · own_method | Vou apresentar nosso trabalho sobre a associação de descrições de projetos a serviços de referência da construção, combinando modelos de linguagem e um grafo de conhecimento. | PASS: OWN_SCOPE |
| F0017 · l.45 | speaker_notes · organizational | Usarei LLM como abreviação de modelo de linguagem de grande porte. | PASS: OWN_SCOPE |
| F0018 · l.45 | speaker_notes · own_result | Renato Fileto e Diego Calvetti são coautores deste trabalho. | PASS: OWN_TITLE, USER_AFFILIATIONS |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0001.V01 · PASS · own_result: Autores/afiliações e título identificam o próprio artigo. Suporte: OWN_TITLE, USER_AFFILIATIONS. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0001.V02 · PASS · own_method: Descrição → LLM+grafo → ServiçosSINAPI é uma síntese autoral da tarefa, não diagrama completo da execução. Suporte: OWN_SCOPE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL. Dois arcos unem três nós nomeados; aria-label explicita a síntese. Não substitui o fluxograma de etapas.
- O0001.V03 · PASS · organizational: Documento/ícones de construção são ilustrações de contexto, sem métricas ou insumos atribuídos. Suporte: composição/organização autoral observada. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 002 — Renato Ramos

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0008 · l.47 | slide_title · own_result | Slide 002 — Renato Ramos | PASS: USER_SELF |
| H0009 · l.49 | audit_metadata · organizational | Texto HTML | PASS |
| F0019 · l.51 | projected_text · organizational | APRESENTAÇÃO | PASS: USER_SELF |
| F0020 · l.53 | projected_text · own_result | Mestrando no<br>PPGCC/UFSC | PASS: USER_SELF |
| F0021 · l.56 | projected_text · own_result | Bolsista | PASS: USER_SELF |
| F0022 · l.58 | projected_text · own_result | PPGCC · Universidade Federal de Santa Catarina | PASS: USER_SELF |
| H0010 · l.60 | audit_metadata · organizational | Texto SVG | PASS |
| H0011 · l.62 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0023 · l.64 | accessibility_label · organizational | Slide 2: Renato Ramos | PASS: USER_SELF |
| F0024 · l.66 | accessibility_label · own_result | FAPESC · Fundação de Amparo à Pesquisa e Inovação do Estado de Santa Catarina | PASS: USER_SELF |
| F0025 · l.68 | accessibility_label · own_result | Renato Ramos | PASS: USER_SELF |
| H0012 · l.70 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0002 · l.72 | rendered_object · organizational | ![](../render/slide-02.png) | PASS |
| H0013 · l.74 | audit_metadata · organizational | Fala canônica | PASS |
| F0026 · l.76 | speaker_notes · own_result | Sou mestrando no PPGCC da UFSC e bolsista da FAPESC. | PASS: USER_SELF |
| F0027 · l.76 | speaker_notes · organizational | Antes de entrar no método, vou situar a tarefa no domínio da construção. | PASS |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0002.V01 · PASS · own_result: Condição de mestrandoPPGCC/UFSC e bolsaFAPESC são dados pessoais fornecidos pelo apresentador. Suporte: USER_SELF. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0002.V02 · PASS · organizational: Foto/nomes/logotipos identificam o apresentador e instituições; não são resultados científicos. Suporte: composição/organização autoral observada. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL. Fonte pessoal é a declaração do usuário, não inferência a partir do emblema; licença/propriedade da marca não foi aprovada neste escopo.

### Slide 003 — Do projeto ao orçamento

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0014 · l.78 | slide_title · organizational | Slide 003 — Do projeto ao orçamento | PASS: OWN_SCOPE |
| H0015 · l.80 | audit_metadata · organizational | Texto HTML | PASS |
| F0028 · l.82 | projected_text · organizational | 01 | PASS |
| F0029 · l.84 | projected_text · organizational | Projeto | PASS: OWN_SCOPE |
| F0030 · l.86 | projected_text · organizational | 02 | PASS |
| F0031 · l.88 | projected_text · organizational | Serviços e quantidades | PASS: OWN_SCOPE |
| F0032 · l.90 | projected_text · organizational | 03 | PASS |
| F0033 · l.92 | projected_text · organizational | Custos de referência | PASS: OWN_SCOPE |
| F0034 · l.94 | projected_text · organizational | 04 | PASS |
| F0035 · l.96 | projected_text · organizational | Planilha orçamentária | PASS: OWN_SCOPE |
| F0036 · l.98 | projected_text · external | Projeto → serviços e quantidades → custos de referência → planilha orçamentária [TCU, 2014]. | PASS: BUDGET_FLOW |
| F0037 · l.100 | projected_text · own_method | Nosso recorte: descrição → serviço de referência. | PASS: OWN_SCOPE, OWN_FINAL_MODEL |
| F0038 · l.102 | projected_text · own_method | Não calculamos o orçamento completo. | PASS: OWN_SCOPE, OWN_FINAL_MODEL |
| H0016 · l.104 | audit_metadata · organizational | Texto SVG | PASS |
| H0017 · l.106 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0039 · l.108 | accessibility_label · organizational | Slide 3: Do projeto ao orçamento | PASS: OWN_SCOPE |
| F0040 · l.110 | accessibility_label · organizational | Maquete vetorial ilustrativa de uma edificação e sua prancha, sem escala | PASS: OWN_SCOPE |
| F0041 · l.112 | accessibility_label · organizational | Planilha ilustrativa sem valores numéricos | PASS: OWN_SCOPE |
| F0042 · l.114 | accessibility_label · organizational | Documento técnico ilustrativo | PASS: OWN_SCOPE |
| F0043 · l.116 | accessibility_label · organizational | Planilha ilustrativa sem valores numéricos | PASS: OWN_SCOPE |
| H0018 · l.118 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0003 · l.120 | rendered_object · organizational | ![](../render/slide-03.png) | PASS |
| H0019 · l.122 | audit_metadata · organizational | Fala canônica | PASS |
| F0044 · l.124 | speaker_notes · external | O orçamento de uma obra envolve identificar os serviços previstos, medir suas quantidades e avaliar seus custos unitários [TCU, 2014]. | PASS: BUDGET_FLOW |
| F0045 · l.124 | speaker_notes · external | A planilha reúne descrições, unidades, quantidades e valores dos itens [TCU, 2014]. | PASS: BUDGET_SHEET |
| F0046 · l.124 | speaker_notes · own_method | Nosso trabalho se concentra em uma ligação dentro desse processo: associar uma descrição ao serviço correspondente no catálogo de referência. | PASS: OWN_SCOPE, OWN_FINAL_MODEL |
| F0047 · l.124 | speaker_notes · own_method | Não estimamos quantidades nem geramos o orçamento completo. | PASS: OWN_SCOPE, OWN_FINAL_MODEL |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0003.V01 · PASS · external: Projeto → identificação/quantidades de serviços → custos → planilha é o fluxo conceitual adaptado do manualTCU. Suporte: BUDGET_FLOW, BUDGET_SHEET. Crédito: F0036.
- O0003.V02 · PASS · own_method: O recorte autoral é a associação descrição→serviço, sem medir quantidades ou gerar orçamento integral. Suporte: OWN_SCOPE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL. Ressalvas em F0037/38 eF0046/47 delimitam a parcela própria.
- O0003.V03 · PASS · organizational: Maquete/prancha/planilha são desenhos ilustrativos sem valores medidos. Suporte: composição/organização autoral observada. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 004 — O alvo é um serviço, não apenas um material

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0020 · l.126 | slide_title · organizational | Slide 004 — O alvo é um serviço, não apenas um material | PASS: CAIXA_SERVICE |
| H0021 · l.128 | audit_metadata · organizational | Texto HTML | PASS |
| F0048 · l.130 | projected_text · synthetic_example | Tubo PVC para esgoto · dimensão nominal de 100 mm. | PASS: OWN_INPUT_RECORD, CAIXA_SERVICE |
| F0049 · l.132 | projected_text · organizational | MATERIAL | PASS: CAIXA_SERVICE |
| F0050 · l.134 | projected_text · organizational | Catálogo SINAPI | PASS: CAIXA_SERVICE |
| F0051 · l.136 | projected_text · organizational | SERVIÇO DE REFERÊNCIA | PASS: CAIXA_SERVICE |
| F0052 · l.138 | projected_text · organizational | Fornecimento<br>+ instalação | PASS: CAIXA_SERVICE |
| F0053 · l.141 | projected_text · external | Serviço de referência: fornecimento e instalação do tubo [CAIXA, 2023]. | PASS: CAIXA_SERVICE |
| F0054 · l.143 | projected_text · external | SINAPI: Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. | PASS: SINAPI_NAME |
| H0022 · l.145 | audit_metadata · organizational | Texto SVG | PASS |
| H0023 · l.147 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0055 · l.149 | accessibility_label · organizational | Slide 4: O alvo é um serviço, não apenas um material | PASS: CAIXA_SERVICE |
| F0056 · l.151 | accessibility_label · organizational | Ilustração vetorial de tubo com ponta e bolsa, sem escala | PASS: CAIXA_SERVICE |
| F0057 · l.153 | accessibility_label · organizational | Ilustração vetorial de tubo com ponta e bolsa, sem escala | PASS: CAIXA_SERVICE |
| H0024 · l.155 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0004 · l.157 | rendered_object · organizational | ![](../render/slide-04.png) | PASS |
| H0025 · l.159 | audit_metadata · organizational | Fala canônica | PASS |
| F0058 · l.161 | speaker_notes · external | O SINAPI é o Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. | PASS: SINAPI_NAME |
| F0059 · l.161 | speaker_notes · synthetic_example | Vamos acompanhar um tubo PVC para esgoto, de dimensão nominal de 100 milímetros. | PASS: OWN_INPUT_RECORD, CAIXA_SERVICE |
| F0060 · l.161 | speaker_notes · external | No exemplo, o serviço não é o tubo isolado: a composição 89714 inclui seu fornecimento e sua instalação em uma condição específica [CAIXA, 2023]. | PASS: CAIXA_SERVICE |
| F0061 · l.161 | speaker_notes · organizational | O desenho destaca o tubo; os demais elementos de uma instalação são contexto, não insumos que estamos atribuindo a essa composição. | PASS: CAIXA_SERVICE |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0004.V01 · PASS · external: Distingue tubo material de serviço de fornecimento/instalação;89714 é o caso documentado. Suporte: CAIXA_SERVICE. Crédito: F0053.
- O0004.V02 · PASS · external: Nome institucionalSINAPI é identificação externa creditada aoIBGE2017. Suporte: SINAPI_NAME. Crédito: F0054.
- O0004.V03 · PASS · synthetic_example: DN100 MM é seleção do exemplo; desenho não enumera insumos e não tem escala executiva. Suporte: OWN_INPUT_RECORD, CAIXA_SERVICE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL. A composição não inclui automaticamente todos elementos de contexto desenhados.

### Slide 005 — O mesmo tubo, condições diferentes

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0026 · l.163 | slide_title · organizational | Slide 005 — O mesmo tubo, condições diferentes | PASS: CAIXA_HORIZONTAL, CAIXA_VERTICAL, CAIXA_SUBCOL, CAIXA_89800_REC, CAIXA_89848_REC |
| H0027 · l.165 | audit_metadata · organizational | Texto HTML | PASS |
| F0062 · l.167 | projected_text · organizational | 01 | PASS |
| F0063 · l.169 | projected_text · external | Ramal: trecho horizontal dos pontos de coleta · 89714 [CAIXA, 2023]. | PASS: CAIXA_HORIZONTAL, CAIXA_SERVICE |
| F0064 · l.171 | projected_text · organizational | 02 | PASS |
| F0065 · l.173 | projected_text · external | Prumada: encaminhamento vertical · 89800 [CAIXA, 2023]. | PASS: CAIXA_VERTICAL, CAIXA_89800_REC |
| F0066 · l.175 | projected_text · organizational | 03 | PASS |
| F0067 · l.177 | projected_text · external | Subcoletor aéreo: recebe o esgoto dos tubos de queda antes da tubulação enterrada · 89848 [CAIXA, 2023]. | PASS: CAIXA_SUBCOL, CAIXA_89848_REC |
| F0068 · l.179 | projected_text · synthetic_example | Neste exemplo, mantemos PVC série normal e DN 100 mm; a posição não foi especificada. | PASS: OWN_INPUT_RECORD, CAIXA_SERVICE |
| F0069 · l.181 | projected_text · synthetic_example+external | Esquema didático, sem escala; os códigos identificam serviços de fornecimento e instalação [CAIXA, 2023]. | PASS: CAIXA_SERVICE, CAIXA_89800_REC, CAIXA_89848_REC |
| H0028 · l.183 | audit_metadata · organizational | Texto SVG | PASS |
| F0070 · l.185 | projected_text · organizational | solo | PASS: CAIXA_HORIZONTAL, CAIXA_VERTICAL, CAIXA_SUBCOL, CAIXA_89800_REC, CAIXA_89848_REC |
| F0071 · l.187 | projected_text · organizational | continuação enterrada | PASS: CAIXA_HORIZONTAL, CAIXA_VERTICAL, CAIXA_SUBCOL, CAIXA_89800_REC, CAIXA_89848_REC |
| H0029 · l.189 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0072 · l.191 | accessibility_label · organizational | Slide 5: O mesmo tubo, condições diferentes | PASS: CAIXA_HORIZONTAL, CAIXA_VERTICAL, CAIXA_SUBCOL, CAIXA_89800_REC, CAIXA_89848_REC |
| F0073 · l.193 | accessibility_label · organizational | Corte didático sem escala: ramal horizontal, prumada vertical, subcoletor aéreo acima do solo e continuação enterrada | PASS: CAIXA_HORIZONTAL, CAIXA_VERTICAL, CAIXA_SUBCOL, CAIXA_89800_REC, CAIXA_89848_REC |
| H0030 · l.195 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0005 · l.197 | rendered_object · organizational | ![](../render/slide-05.png) | PASS |
| H0031 · l.199 | audit_metadata · organizational | Fala canônica | PASS |
| F0074 · l.201 | speaker_notes · external | No caderno de esgoto, os ramais recebem horizontalmente os efluentes dos pontos de coleta; as prumadas são encaminhamentos verticais; e os subcoletores aéreos conduzem o esgoto dos tubos de queda até as tubulações enterradas [CAIXA, 2023]. | PASS: CAIXA_HORIZONTAL, CAIXA_VERTICAL, CAIXA_SUBCOL |
| F0075 · l.201 | speaker_notes · external | Mantendo PVC série normal e dimensão nominal de 100 milímetros, essas condições distinguem os serviços 89714, 89800 e 89848 [CAIXA, 2023]. | PASS: CAIXA_SERVICE, CAIXA_89800_REC, CAIXA_89848_REC |
| F0076 · l.201 | speaker_notes · synthetic_example | A descrição do nosso exemplo não resolve a posição de instalação. | PASS: OWN_INPUT_RECORD, CAIXA_SERVICE |
| F0077 · l.201 | speaker_notes · own_proposal | Portanto, não vamos inventar essa informação para forçar um único código. | PASS: OWN_ATTRIBUTE_PROMPT |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0005.V01 · PASS · external: Ramal é horizontal, prumada vertical, subcoletor aéreo recebe quedas antes da continuação enterrada. Suporte: CAIXA_HORIZONTAL, CAIXA_VERTICAL, CAIXA_SUBCOL. Crédito: F0063, F0065, F0067, F0069.
- O0005.V02 · PASS · external: PVC série normal/DN100 MM correspondem aos serviços89714/89800/89848 segundo posição. Suporte: CAIXA_SERVICE, CAIXA_89800_REC, CAIXA_89848_REC. Crédito: F0063, F0065, F0067, F0069.
- O0005.V03 · PASS · synthetic_example: Corte, altura do solo, fixtures e continuação são composição didática sem escala, não projeto ou prova de regras normativas adicionais. Suporte: composição/organização autoral observada. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL. Não há ângulos/dimensões executivas nem novos insumos inferidos.

### Slide 006 — Da descrição a entidades de um catálogo

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0032 · l.203 | slide_title · organizational | Slide 006 — Da descrição a entidades de um catálogo | PASS: OWN_SCOPE, OWN_POLICY |
| H0033 · l.205 | audit_metadata · organizational | Texto HTML | PASS |
| F0078 · l.207 | projected_text · external | Vinculação de entidades: associar uma menção textual a uma entidade de referência [Sevgili et al., 2022]. | PASS: EL_DEF |
| F0079 · l.209 | projected_text · organizational | Descrição | PASS: OWN_SCOPE, OWN_POLICY |
| F0080 · l.211 | projected_text · synthetic_example | Tubo PVC para esgoto<br>100 mm | PASS: OWN_INPUT_RECORD |
| F0081 · l.214 | projected_text · organizational | UNIVERSO DE REFERÊNCIA | PASS: OWN_SCOPE, OWN_POLICY |
| F0082 · l.216 | projected_text · organizational | 89714 | PASS: OWN_SCOPE, OWN_POLICY |
| F0083 · l.218 | projected_text · organizational | ramal | PASS: OWN_SCOPE, OWN_POLICY |
| F0084 · l.220 | projected_text · organizational | 89800 | PASS: OWN_SCOPE, OWN_POLICY |
| F0085 · l.222 | projected_text · organizational | prumada | PASS: OWN_SCOPE, OWN_POLICY |
| F0086 · l.224 | projected_text · organizational | 89848 | PASS: OWN_SCOPE, OWN_POLICY |
| F0087 · l.226 | projected_text · organizational | subcoletor aéreo | PASS: OWN_SCOPE, OWN_POLICY |
| F0088 · l.228 | projected_text · external | Alternativas do exemplo [CAIXA, 2023]. | PASS: CAIXA_SERVICE, CAIXA_89800_REC, CAIXA_89848_REC |
| F0089 · l.230 | projected_text · own_method | Saída: até três códigos; alternativas compatíveis podem permanecer. | PASS: OWN_SCOPE, OWN_POLICY, OWN_FINAL_MODEL |
| F0090 · l.232 | projected_text · own_method | Entrada: descrição do projeto. | PASS: OWN_SCOPE |
| F0091 · l.234 | projected_text · own_method | Universo: serviços SINAPI do recorte representado. | PASS: OWN_SCOPE |
| H0034 · l.236 | audit_metadata · organizational | Texto SVG | PASS |
| H0035 · l.238 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0092 · l.240 | accessibility_label · organizational | Slide 6: Da descrição a entidades de um catálogo | PASS: OWN_SCOPE, OWN_POLICY |
| H0036 · l.242 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0006 · l.244 | rendered_object · organizational | ![](../render/slide-06.png) | PASS |
| H0037 · l.246 | audit_metadata · organizational | Fala canônica | PASS |
| F0093 · l.248 | speaker_notes · external | Em vinculação de entidades, uma expressão textual é associada a uma entidade de uma base de referência [Sevgili et al., 2022]. | PASS: EL_DEF |
| F0094 · l.248 | speaker_notes · own_method | Aqui, a entidade de destino é um serviço SINAPI, não apenas uma categoria como tubulação. | PASS: OWN_SCOPE, OWN_POLICY, OWN_FINAL_MODEL |
| F0095 · l.248 | speaker_notes · own_method | A descrição pode omitir distinções do catálogo; por isso, nossa política de avaliação admite conjuntos de códigos aceitáveis. | PASS: OWN_SCOPE, OWN_POLICY, OWN_FINAL_MODEL |
| F0096 · l.248 | speaker_notes · own_method | A saída é limitada a até três serviços, e a métrica verificará se ao menos um deles pertence a esse conjunto. | PASS: OWN_SCOPE, OWN_POLICY, OWN_FINAL_MODEL |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0006.V01 · PASS · external: Vinculação de menção textual a entidade de referência é definição externa. Suporte: EL_DEF. Crédito: F0078.
- O0006.V02 · PASS · external: As três associações código↔posição são do cadernoCAIXA, não três classes inventadas pelo desenho. Suporte: CAIXA_SERVICE, CAIXA_89800_REC, CAIXA_89848_REC. Crédito: F0088.
- O0006.V03 · PASS · own_method: Entrada e universo de serviços são do estudo, com até 3 saídas e política de conjuntosaceitáveis. Suporte: OWN_SCOPE, OWN_POLICY, OWN_FINAL_MODEL. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0006.V04 · PASS · synthetic_example: A descrição curta não determina a posição; alternativas do exemplo não são predição experimental nova. Suporte: OWN_INPUT_RECORD. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 007 — Pergunta e contribuições

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0038 · l.250 | slide_title · organizational | Slide 007 — Pergunta e contribuições | PASS: OWN_COMPARE, OWN_CONTRIB |
| H0039 · l.252 | audit_metadata · organizational | Texto HTML | PASS |
| F0097 · l.254 | projected_text · own_proposal | Quanto a vinculação em etapas, guiada pelo grafo, melhora a associação a serviços SINAPI frente à busca híbrida seguida de seleção pelo modelo? | PASS: OWN_COMPARE |
| F0098 · l.256 | projected_text · organizational | 01 | PASS |
| F0099 · l.258 | projected_text · own_method | Representação: grafo SINAPI. | PASS: OWN_CONTRIB |
| F0100 · l.260 | projected_text · organizational | 02 | PASS |
| F0101 · l.262 | projected_text · own_method | Método: interpretação em etapas e recuperação no grafo. | PASS: OWN_CONTRIB |
| F0102 · l.264 | projected_text · organizational | 03 | PASS |
| F0103 · l.266 | projected_text · own_method | Evidência: comparação e diagnóstico de erros. | PASS: OWN_CONTRIB |
| F0104 · l.268 | projected_text · external+organizational | Busca híbrida combina representações numéricas dos textos e coincidências de termos; detalhamento nas telas 23–26. | FAIL: HYBRID_DENSE, HYBRID_SPARSE, HYBRID_COMBINE, HYBRID_OWN · AT-07-HIBRIDA |
| H0040 · l.270 | audit_metadata · organizational | Texto SVG | PASS |
| H0041 · l.272 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0105 · l.274 | accessibility_label · organizational | Slide 7: Pergunta e contribuições | PASS: OWN_COMPARE, OWN_CONTRIB |
| H0042 · l.276 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0007 · l.278 | rendered_object · organizational | ![](../render/slide-07.png) | FAIL |
| H0043 · l.280 | audit_metadata · organizational | Fala canônica | PASS |
| F0106 · l.282 | speaker_notes · own_method | Nossa pergunta compara duas estratégias completas para a mesma tarefa: decisões intermediárias guiadas pelo grafo ou recuperação textual híbrida, ambas seguidas de desambiguação pelo modelo. | PASS: OWN_COMPARE, HYBRID_OWN |
| F0107 · l.282 | speaker_notes · external+organizational | No comparador, híbrida significa combinar representações numéricas dos textos e coincidências de termos; vamos detalhar sua representação e fusão nas telas 23 a 26. | FAIL: HYBRID_DENSE, HYBRID_SPARSE, HYBRID_COMBINE, HYBRID_OWN · AT-07-HIBRIDA |
| F0108 · l.282 | speaker_notes · own_method | A contribuição tem três partes: construir a representação SINAPI, utilizá-la operacionalmente na vinculação e avaliar o resultado junto com os pontos de perda das alternativas aceitáveis. | PASS: OWN_CONTRIB |
| F0109 · l.282 | speaker_notes · own_method | A comparação não foi desenhada para isolar o efeito causal da ontologia sozinha. | PASS: OWN_COMPARE, HYBRID_OWN |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0007.V01 · PASS · own_method: Pergunta compara duas estratégias completas e as três contribuições são as declaradas pelo artigo. Suporte: OWN_COMPARE, OWN_CONTRIB. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0007.V02 · FAIL · external: A glosa de busca híbrida combina vetores/textos e evidência lexical, mas não possui crédito local. Suporte: HYBRID_DENSE, HYBRID_SPARSE, HYBRID_COMBINE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL. F0104 é proposição material visível sem citação; bibliografia final/remissão posterior não supre F21.
- O0007.V03 · PASS · own_method: A comparação não isola causalmente ontologia sozinha. Suporte: OWN_COMPARE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 008 — Trabalhos com textos de custos

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0044 · l.284 | slide_title · organizational | Slide 008 — Trabalhos com textos de custos | PASS: OWN_SCOPE |
| H0045 · l.286 | audit_metadata · organizational | Texto HTML | PASS |
| F0110 · l.288 | projected_text · organizational | CLASSIFICAR E ESTRUTURAR | PASS: OWN_SCOPE |
| F0111 · l.290 | projected_text · external | Descrições de custos → classificação em taxonomia e extração de informações [Gatto et al., 2025]. | PASS: GATTO_TAX, GATTO_DB |
| F0112 · l.292 | projected_text · organizational | DADOS EM PORTUGUÊS | PASS: OWN_SCOPE |
| F0113 · l.294 | projected_text · external | Itens de contratação em português → classificação multirrótulo e ampliação sintética do treinamento [Sousa et al., 2025]. | PASS: SOUSA_LABEL, SOUSA_AUG |
| F0114 · l.296 | projected_text · own_method | Nosso alvo: descrição → códigos de serviços SINAPI. | PASS: OWN_SCOPE, GATTO_TAX, SOUSA_LABEL, BOSCARIOL_AIM, IRAN_REL |
| H0046 · l.298 | audit_metadata · organizational | Texto SVG | PASS |
| H0047 · l.300 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0115 · l.302 | accessibility_label · organizational | Slide 8: Trabalhos com textos de custos | PASS: OWN_SCOPE |
| F0116 · l.304 | accessibility_label · organizational | Documento técnico ilustrativo | PASS: OWN_SCOPE |
| F0117 · l.306 | accessibility_label · organizational | Documento técnico ilustrativo | PASS: OWN_SCOPE |
| H0048 · l.308 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0008 · l.310 | rendered_object · organizational | ![](../render/slide-08.png) | PASS |
| H0049 · l.312 | audit_metadata · organizational | Fala canônica | PASS |
| F0118 · l.314 | speaker_notes · external | Gatto e colaboradores tratam classificação de descrições de custos em uma taxonomia de três níveis e extração de informações para uma base de dados [Gatto et al., 2025]. | PASS: GATTO_TAX, GATTO_DB |
| F0119 · l.314 | speaker_notes · external | Sousa e colaboradores apresentam tarefas de contratos públicos portugueses rotuladas para classificação multirrótulo, com ampliação do treinamento por dados sintéticos [Sousa et al., 2025]. | PASS: SOUSA_LABEL, SOUSA_AUG |
| F0120 · l.314 | speaker_notes · own_method | No nosso método, categorias são decisões intermediárias; o destino pretendido é o serviço codificado. | PASS: OWN_SCOPE, GATTO_TAX, SOUSA_LABEL, BOSCARIOL_AIM, IRAN_REL |
| F0121 · l.314 | speaker_notes · own_method | Essa comparação situa tarefas e saídas, sem declarar que todo trabalho anterior se limita a classificar. | PASS: OWN_SCOPE, GATTO_TAX, SOUSA_LABEL, BOSCARIOL_AIM, IRAN_REL |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0008.V01 · PASS · external: Taxonomia de três níveis e extração/base representam o alvo do estudoGatto, sem reproduzir uma taxonomia real de categorias. Suporte: GATTO_TAX, GATTO_DB. Crédito: F0111.
- O0008.V02 · PASS · external: Tarefas portuguesas multirrótulo e ampliação sintética de treino são deSousa. Suporte: SOUSA_LABEL, SOUSA_AUG. Crédito: F0113.
- O0008.V03 · PASS · own_method: Nossos códigos são alvo do estudo; comparação dos alvos não afirma superioridade sobre todos trabalhos anteriores. Suporte: OWN_SCOPE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 009 — Grafos e modelos de linguagem: para qual tarefa?

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0050 · l.316 | slide_title · organizational | Slide 009 — Grafos e modelos de linguagem: para qual tarefa? | PASS: OWN_SCOPE |
| H0051 · l.318 | audit_metadata · organizational | Texto HTML | PASS |
| F0122 · l.320 | projected_text · external | Gestão de informações de ativos construídos: proposta com grafos e modelos de linguagem [Boscariol et al., 2024]. | PASS: BOSCARIOL_AIM |
| F0123 · l.322 | projected_text · external | Consulta a propriedades e relações de modelos de edificações [Iranmanesh et al., 2025]. | PASS: IRAN_REL |
| F0124 · l.324 | projected_text · own_method | Nosso recorte: opções do catálogo nas decisões e na recuperação de serviços. | PASS: OWN_SCOPE, GATTO_TAX, SOUSA_LABEL, BOSCARIOL_AIM, IRAN_REL |
| F0125 · l.326 | projected_text · own_method | Comparação de tarefas, não de desempenho entre estudos. | PASS: OWN_SCOPE, GATTO_TAX, SOUSA_LABEL, BOSCARIOL_AIM, IRAN_REL |
| H0052 · l.328 | audit_metadata · organizational | Texto SVG | PASS |
| H0053 · l.330 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0126 · l.332 | accessibility_label · organizational | Slide 9: Grafos e modelos de linguagem: para qual tarefa? | PASS: OWN_SCOPE |
| F0127 · l.334 | accessibility_label · organizational | Maquete vetorial ilustrativa de uma edificação e sua prancha, sem escala | PASS: OWN_SCOPE |
| F0128 · l.336 | accessibility_label · organizational | Maquete vetorial ilustrativa de uma edificação e sua prancha, sem escala | PASS: OWN_SCOPE |
| H0054 · l.338 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0009 · l.340 | rendered_object · organizational | ![](../render/slide-09.png) | PASS |
| H0055 · l.342 | audit_metadata · organizational | Fala canônica | PASS |
| F0129 · l.344 | speaker_notes · external | Boscariol e colaboradoras propõem combinar modelos de linguagem e grafos para organizar informações e apoiar consultas na gestão de ativos construídos [Boscariol et al., 2024]. | PASS: BOSCARIOL_AIM |
| F0130 · l.344 | speaker_notes · external | Iranmanesh e colaboradoras recuperam propriedades e relações de modelos digitais de edificações por perguntas em linguagem natural [Iranmanesh et al., 2025]. | PASS: IRAN_REL |
| F0131 · l.344 | speaker_notes · own_method | Nosso recorte é outro: usar a estrutura de um catálogo de custos para fornecer opções às decisões intermediárias e recuperar serviços candidatos. | PASS: OWN_SCOPE, GATTO_TAX, SOUSA_LABEL, BOSCARIOL_AIM, IRAN_REL |
| F0132 · l.344 | speaker_notes · own_method | Não compararemos os números desses estudos com os nossos. | PASS: OWN_SCOPE, GATTO_TAX, SOUSA_LABEL, BOSCARIOL_AIM, IRAN_REL |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0009.V01 · PASS · external: Grafos/LLMs apoiam proposta de informação de ativos emBoscariol. Suporte: BOSCARIOL_AIM. Crédito: F0122.
- O0009.V02 · PASS · external: Graph-RAG/IFC apoia perguntas sobre propriedades e relações de objetos emIranmanesh. Suporte: IRAN_REL. Crédito: F0123.
- O0009.V03 · PASS · organizational: Ícones/prédios são contextuais; contraste é entre tarefas, não números de desempenho de estudos. Suporte: composição/organização autoral observada. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 010 — Duas camadas conectadas

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0056 · l.346 | slide_title · organizational | Slide 010 — Duas camadas conectadas | PASS: OWN_SCOPE, OWN_BRANCH |
| H0057 · l.348 | audit_metadata · organizational | Texto HTML | PASS |
| F0133 · l.350 | projected_text · organizational | CONSTRUÇÃO | PASS: OWN_SCOPE, OWN_BRANCH |
| F0134 · l.352 | projected_text · organizational | Grafo SINAPI | PASS: OWN_SCOPE, OWN_BRANCH |
| F0135 · l.354 | projected_text · own_method | Documentação SINAPI → representação em grafo. | PASS: OWN_SCHEMA, OWN_BRANCH, OWN_MAP |
| F0136 · l.356 | projected_text · own_method | opções para as decisões | PASS: OWN_SCHEMA, OWN_BRANCH, OWN_MAP |
| F0137 · l.358 | projected_text · own_method | relações para recuperar | PASS: OWN_SCHEMA, OWN_BRANCH, OWN_MAP |
| F0138 · l.360 | projected_text · organizational | Descrição | PASS: OWN_SCOPE, OWN_BRANCH |
| F0139 · l.362 | projected_text · organizational | Decisões intermediárias | PASS: OWN_SCOPE, OWN_BRANCH |
| F0140 · l.364 | projected_text · organizational | Candidatos | PASS: OWN_SCOPE, OWN_BRANCH |
| F0141 · l.366 | projected_text · organizational | Seleção final | PASS: OWN_SCOPE, OWN_BRANCH |
| F0142 · l.368 | projected_text · own_method | O grafo fornece opções desde a interpretação, não somente na consulta final. | PASS: OWN_SCHEMA, OWN_BRANCH, OWN_MAP |
| H0058 · l.370 | audit_metadata · organizational | Texto SVG | PASS |
| H0059 · l.372 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0143 · l.374 | accessibility_label · organizational | Slide 10: Duas camadas conectadas | PASS: OWN_SCOPE, OWN_BRANCH |
| F0144 · l.376 | accessibility_label · organizational | Documento técnico ilustrativo | PASS: OWN_SCOPE, OWN_BRANCH |
| H0060 · l.378 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0010 · l.380 | rendered_object · organizational | ![](../render/slide-10.png) | PASS |
| H0061 · l.382 | audit_metadata · organizational | Fala canônica | PASS |
| F0145 · l.384 | speaker_notes · own_method | A abordagem tem uma camada de construção da representação e outra de vinculação. | PASS: OWN_SCHEMA, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT |
| F0146 · l.384 | speaker_notes · own_method | Primeiro organizamos as informações dos documentos SINAPI como entidades e relações. | PASS: OWN_SCHEMA, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT |
| F0147 · l.384 | speaker_notes · own_method | Durante a vinculação, essas relações fornecem opções de classe, grupo, documento, componente e atributos ao modelo. | PASS: OWN_SCHEMA, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT |
| F0148 · l.384 | speaker_notes · own_method | O mesmo grafo também sustenta a recuperação de candidatos; ele não aparece apenas depois de uma extração livre. | PASS: OWN_SCHEMA, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0010.V01 · PASS · own_method: Camada de construção: documentaçãoSINAPI→grafo do estudo. Suporte: OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0010.V02 · PASS · own_method: Camada de vinculação: descrição→decisõesintermediárias→candidatos→seleçãofinal. Suporte: OWN_BRANCH, OWN_ATTRIBUTE_PROMPT, OWN_FINAL_MODEL. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0010.V03 · PASS · own_method: Grafo fornece opções nas decisões e relações para recuperação, antes da seleção final. Suporte: OWN_MAP, OWN_BRANCH, OWN_RETRIEVE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL. As duas setas superiores possuem destinos próprios; não são apenas uma lista de nomes.

### Slide 011 — A ontologia organiza o que será consultado

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0062 · l.386 | slide_title · organizational | Slide 011 — A ontologia organiza o que será consultado | PASS: OWN_SCHEMA, OWN_MAP |
| H0063 · l.388 | audit_metadata · organizational | Texto HTML | PASS |
| F0149 · l.390 | projected_text · own_method | Esquema: tipos de entidade e propriedades. | PASS: OWN_SCHEMA, OWN_MAP, OWN_RETRIEVE |
| F0150 · l.392 | projected_text · own_method | Classe · grupo funcional · caderno · componente original · família normalizada · atributo · valor · serviço. | PASS: OWN_SCHEMA, OWN_MAP, OWN_RETRIEVE |
| F0151 · l.394 | projected_text · external | TBox: terminologia; ABox: asserções sobre instâncias [Herman, 2005]. | PASS: TBOX_ABOX |
| F0152 · l.396 | projected_text · own_method | Projeção das relações implementadas, não axiomatização completa do domínio. | PASS: OWN_SCHEMA, OWN_MAP, OWN_RETRIEVE |
| H0064 · l.398 | audit_metadata · organizational | Texto SVG | PASS |
| F0153 · l.400 | projected_text · organizational | COMPONENTE | PASS: OWN_SCHEMA, OWN_MAP |
| F0154 · l.402 | projected_text · organizational | pertenceAoCaderno | PASS: OWN_SCHEMA, OWN_MAP |
| F0155 · l.404 | projected_text · organizational | predicado do atributo | PASS: OWN_SCHEMA, OWN_MAP |
| F0156 · l.406 | projected_text · organizational | normalizadoComo | PASS: OWN_SCHEMA, OWN_MAP |
| F0157 · l.408 | projected_text · organizational | Serviço SINAPI | PASS: OWN_SCHEMA, OWN_MAP |
| F0158 · l.410 | projected_text · organizational | Componente<br>original | PASS: OWN_SCHEMA, OWN_MAP |
| F0159 · l.413 | projected_text · organizational | Família<br>normalizada | PASS: OWN_SCHEMA, OWN_MAP |
| F0160 · l.416 | projected_text · organizational | Caderno técnico | PASS: OWN_SCHEMA, OWN_MAP |
| F0161 · l.418 | projected_text · organizational | Valor de atributo | PASS: OWN_SCHEMA, OWN_MAP |
| H0065 · l.420 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0162 · l.422 | accessibility_label · organizational | Slide 11: A ontologia organiza o que será consultado | PASS: OWN_SCHEMA, OWN_MAP |
| F0163 · l.424 | accessibility_label · organizational | Projeção das relações do esquema entre serviço, componente, família, caderno e valor | PASS: OWN_SCHEMA, OWN_MAP |
| H0066 · l.426 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0011 · l.428 | rendered_object · organizational | ![](../render/slide-11.png) | PASS |
| H0067 · l.430 | audit_metadata · organizational | Fala canônica | PASS |
| F0164 · l.432 | speaker_notes · own_method | Nossa representação distingue tipos de entidade e as propriedades usadas para relacioná-los. | PASS: OWN_SCHEMA, OWN_MAP, OWN_RETRIEVE |
| F0165 · l.432 | speaker_notes · external | A distinção entre terminologia e asserções sobre instâncias é expressa pelos termos TBox e ABox [Herman, 2005]. | PASS: TBOX_ABOX |
| F0166 · l.432 | speaker_notes · own_method | Aqui, isso ajuda a separar o esquema dos serviços concretos que o preenchem. | PASS: OWN_SCHEMA, OWN_MAP, OWN_RETRIEVE |
| F0167 · l.432 | speaker_notes · own_method | Não estamos afirmando que toda compatibilidade técnica é demonstrada por um raciocinador ontológico: as operações que veremos são escolhas e consultas sobre relações registradas. | PASS: OWN_SCHEMA, OWN_MAP, OWN_RETRIEVE |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0011.V01 · PASS · own_method: O esquema do estudo inclui os oito tipos listados e propriedades; projeção mostra5 tipos/4 arestas, não todos axiomas. Suporte: OWN_SCHEMA, OWN_MATERIALIZE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0011.V02 · PASS · own_method: Serviço→Componente porCOMPONENTE, Serviço→Caderno porpertenceAoCaderno, Serviço→Valor pelo predicado deatributo, Original→Família pornormalizadoComo. Suporte: OWN_SCHEMA, OWN_MATERIALIZE, OWN_MAP. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0011.V03 · PASS · external: TBox/ABox nomeiam terminologia/assertions no tutorialHerman; aplicação ao nosso esquema não garante compatibilidade por reasoner. Suporte: TBOX_ABOX. Crédito: F0151.

### Slide 012 — Um serviço concreto no grafo

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0068 · l.434 | slide_title · organizational | Slide 012 — Um serviço concreto no grafo | PASS: OWN_KG89714, OWN_MAP |
| H0069 · l.436 | audit_metadata · organizational | Texto HTML | PASS |
| F0168 · l.438 | projected_text · own_method | Componente original → normalizadoComo → família TUBO. | PASS: OWN_KG89714, OWN_MAP, OWN_SCHEMA |
| F0169 · l.440 | projected_text · external | RDF: sujeito · predicado · objeto [W3C, 2014]. | PASS: RDF_TRIPLE |
| F0170 · l.440 | projected_text · own_method | Subgrafo selecionado; identificadores e rótulos abreviados. | PASS: OWN_KG89714, OWN_MAP, OWN_SCHEMA |
| H0070 · l.442 | audit_metadata · organizational | Texto SVG | PASS |
| F0171 · l.444 | projected_text · organizational | COMPONENTE | PASS: OWN_KG89714, OWN_MAP |
| F0172 · l.446 | projected_text · organizational | pertenceAoCaderno | PASS: OWN_KG89714, OWN_MAP |
| F0173 · l.448 | projected_text · organizational | DIMENSAO_NOMINAL | PASS: OWN_KG89714, OWN_MAP |
| F0174 · l.450 | projected_text · organizational | normalizadoComo | PASS: OWN_KG89714, OWN_MAP |
| F0175 · l.452 | projected_text · organizational | Serviço<br>89714 | PASS: OWN_KG89714, OWN_MAP |
| F0176 · l.455 | projected_text · organizational | tubo instalado<br>em ramal | PASS: OWN_KG89714, OWN_MAP |
| F0177 · l.458 | projected_text · organizational | Família TUBO | PASS: OWN_KG89714, OWN_MAP |
| F0178 · l.460 | projected_text · organizational | caderno de esgoto | PASS: OWN_KG89714, OWN_MAP |
| F0179 · l.462 | projected_text · organizational | recurso 100 MM | PASS: OWN_KG89714, OWN_MAP |
| F0180 · l.464 | projected_text · own_method | navegação inversa | PASS: OWN_KG89714, OWN_MAP, OWN_SCHEMA |
| F0181 · l.466 | projected_text · own_method | código literal: “89714” | PASS: OWN_KG89714, OWN_MAP, OWN_SCHEMA |
| H0071 · l.468 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0182 · l.470 | accessibility_label · organizational | Slide 12: Um serviço concreto no grafo | PASS: OWN_KG89714, OWN_MAP |
| F0183 · l.472 | accessibility_label · organizational | Subgrafo do serviço 89714 e expansão por navegação inversa | PASS: OWN_KG89714, OWN_MAP |
| H0072 · l.474 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0012 · l.476 | rendered_object · organizational | ![](../render/slide-12.png) | PASS |
| H0073 · l.478 | audit_metadata · organizational | Fala canônica | PASS |
| F0184 · l.480 | speaker_notes · external | RDF representa relações por triplas de sujeito, predicado e objeto [W3C, 2014]. | PASS: RDF_TRIPLE |
| F0185 · l.480 | speaker_notes · own_method | Neste subgrafo, o serviço 89714 é um recurso ligado ao caderno, ao componente original e ao recurso que representa a dimensão nominal. | PASS: OWN_KG89714, OWN_MAP, OWN_SCHEMA |
| F0186 · l.480 | speaker_notes · own_method | Seu código textual é um literal identificador, não uma segunda entidade de serviço. | PASS: OWN_KG89714, OWN_MAP, OWN_SCHEMA |
| F0187 · l.480 | speaker_notes · own_method | O componente original se liga à família TUBO; selecionar essa família permitirá recuperar os originais sem declará-los iguais. | PASS: OWN_KG89714, OWN_MAP, OWN_SCHEMA |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0012.V01 · PASS · own_method: 89714→originalemramal,→cadernodeesgoto,→100 MM; original→famíliaTUBO são quatro relações armazenadas. Suporte: OWN_KG89714, OWN_MATERIALIZE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0012.V02 · PASS · own_method: 89714literal é propriedade/código do recurso de serviço, não um segundo nó do tipoValorAtributo. Suporte: OWN_KG89714, OWN_MATERIALIZE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0012.V03 · PASS · own_method: Seta pontilhada indica consulta inversa família→originais, não axioma owl:inverseOf nem equivalência entre recursos. Suporte: OWN_MAP, OWN_KG89714. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0012.V04 · PASS · external: RDF por triplas sujeito/predicado/objeto é definição externa localmente creditada. Suporte: RDF_TRIPLE. Crédito: F0169.

### Slide 013 — Ler o caminho ativo na documentação

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0074 · l.482 | slide_title · organizational | Slide 013 — Ler o caminho ativo na documentação | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD |
| H0075 · l.484 | audit_metadata · organizational | Texto HTML | PASS |
| F0188 · l.486 | projected_text · external | Composição 89714 · caderno de esgoto · página 20 [CAIXA, 2023]. | PASS: CAIXA_SERVICE, CAIXA_ACTIVE |
| F0189 · l.488 | projected_text · organizational | CAMINHO ATIVO | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD |
| F0190 · l.490 | projected_text · organizational | Tubo PVC série normal<br>instalado em ramal | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD |
| F0191 · l.493 | projected_text · organizational | 100 MM | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD |
| F0192 · l.495 | projected_text · external | Componente: tubo PVC série normal instalado em ramal [CAIXA, 2023]. | PASS: CAIXA_SERVICE, CAIXA_ACTIVE |
| F0193 · l.497 | projected_text · external | Alternativas visíveis: 40 · 50 · 75 · 100 MM; caminho ativo: 100 MM [CAIXA, 2023]. | PASS: CAIXA_SERVICE, CAIXA_ACTIVE |
| F0194 · l.499 | projected_text · own_method | Árvore adaptada; destaque não é garantia de extração correta. | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD, CAIXA_ACTIVE |
| H0076 · l.501 | audit_metadata · organizational | Texto SVG | PASS |
| F0195 · l.503 | projected_text · organizational | TUBO PVC SÉRIE NORMAL<br>INSTALADO EM RAMAL | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD |
| F0196 · l.506 | projected_text · organizational | 40 MM | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD |
| F0197 · l.508 | projected_text · organizational | 50 MM | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD |
| F0198 · l.510 | projected_text · organizational | 75 MM | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD |
| F0199 · l.512 | projected_text · organizational | 100 MM | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD |
| H0077 · l.514 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0200 · l.516 | accessibility_label · organizational | Slide 13: Ler o caminho ativo na documentação | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD |
| F0201 · l.518 | accessibility_label · organizational | Árvore adaptada da composição 89714, com caminho ativo para 100 MM e alternativas 40, 50 e 75 MM | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD |
| H0078 · l.520 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0013 · l.522 | rendered_object · organizational | ![](../render/slide-13.png) | PASS |
| H0079 · l.524 | audit_metadata · organizational | Fala canônica | PASS |
| F0202 · l.526 | speaker_notes · external | O caderno apresenta composições com código, descrição e árvores de fatores [CAIXA, 2023]. | PASS: CAIXA_SERVICE, CAIXA_ACTIVE |
| F0203 · l.526 | speaker_notes · own_method | A leitura multimodal solicita a sequência destacada da raiz até a folha e separa essa sequência das alternativas visíveis. | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD, CAIXA_ACTIVE |
| F0204 · l.526 | speaker_notes · external | Na composição 89714, o componente instalado em ramal e a dimensão de 100 milímetros formam o caminho ilustrado [CAIXA, 2023]. | PASS: CAIXA_SERVICE, CAIXA_ACTIVE |
| F0205 · l.526 | speaker_notes · own_method | Pedir esse comportamento ao modelo não garante que toda imagem tenha sido lida corretamente. | PASS: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD, CAIXA_ACTIVE |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0013.V01 · PASS · external: Árvore adaptada tem raiz componente emramal e dimensão100 MM no caminho ativo;40/50/75são alternativas visíveis. Suporte: CAIXA_ACTIVE, CAIXA_SERVICE. Crédito: F0188, F0192, F0193.
- O0013.V02 · PASS · external: Código89714 e página 20 vêm da composição primária, não da folha100 MM. Suporte: CAIXA_SERVICE. Crédito: F0188.
- O0013.V03 · PASS · own_method: Papéis semânticos e caminho são pedidos ao extrator; destaque didático não prova fidelidade em todo corpus. Suporte: OWN_EXTRACT_PROMPT, OWN_ACTIVE_RECORD. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 014 — Do caminho extraído às entidades e relações

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0080 · l.528 | slide_title · organizational | Slide 014 — Do caminho extraído às entidades e relações | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| H0081 · l.530 | audit_metadata · organizational | Texto HTML | PASS |
| F0206 · l.532 | projected_text · organizational | 01 | PASS |
| F0207 · l.534 | projected_text · own_method | Imagem | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0208 · l.536 | projected_text · own_method | Imagem → caminho com rótulos e classes semânticas. | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0209 · l.538 | projected_text · organizational | 02 | PASS |
| F0210 · l.540 | projected_text · own_method | Caminho | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0211 · l.542 | projected_text · own_method | Prefixos comuns → árvore estruturada. | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0212 · l.544 | projected_text · organizational | 03 | PASS |
| F0213 · l.546 | projected_text · own_method | Código e origem | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0214 · l.548 | projected_text · own_method | Página e texto → código, descrição e origem. | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0215 · l.550 | projected_text · organizational | 04 | PASS |
| F0216 · l.552 | projected_text · own_method | Curadoria | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0217 · l.554 | projected_text · own_method | Curadoria e mapeamentos → componentes, atributos e famílias. | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0218 · l.556 | projected_text · organizational | 05 | PASS |
| F0219 · l.558 | projected_text · own_method | RDF | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0220 · l.560 | projected_text · own_method | RDF materializado; proveniência preservada quando disponível. | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0221 · l.562 | projected_text · own_method | CAMINHO DA COMPOSIÇÃO 89714 | PASS: CAIXA_ACTIVE, CAIXA_SERVICE, OWN_CODE_ORIGIN, OWN_KG89714 |
| F0222 · l.564 | projected_text · own_method | Tubo PVC série normal<br>instalado em ramal | PASS: CAIXA_ACTIVE, CAIXA_SERVICE, OWN_CODE_ORIGIN, OWN_KG89714 |
| F0223 · l.567 | projected_text · own_method | 100 MM | PASS: CAIXA_ACTIVE, CAIXA_SERVICE, OWN_CODE_ORIGIN, OWN_KG89714 |
| F0224 · l.569 | projected_text · organizational | Adaptado de CAIXA (2023). | PASS: CAIXA_ACTIVE, CAIXA_SERVICE |
| F0225 · l.571 | projected_text · own_method | RELAÇÕES ARMAZENADAS NO GRAFO DO ESTUDO | PASS: CAIXA_ACTIVE, CAIXA_SERVICE, OWN_CODE_ORIGIN, OWN_KG89714 |
| F0226 · l.573 | projected_text · organizational | Serviço 89714 | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0227 · l.575 | projected_text · organizational | COMPONENTE | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0228 · l.577 | projected_text · organizational | Tubo instalado em ramal | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0229 · l.579 | projected_text · organizational | Serviço 89714 | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0230 · l.581 | projected_text · organizational | DIMENSAO_NOMINAL | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0231 · l.583 | projected_text · organizational | Recurso 100 MM | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| F0232 · l.585 | projected_text · own_method | Rótulos abreviados. | PASS: CAIXA_ACTIVE, CAIXA_SERVICE, OWN_CODE_ORIGIN, OWN_KG89714 |
| F0233 · l.585 | projected_text · own_method | Código associado à composição, não inferido da folha. | PASS: CAIXA_ACTIVE, CAIXA_SERVICE, OWN_CODE_ORIGIN, OWN_KG89714 |
| F0234 · l.587 | projected_text · own_method | Proveniência permite localizar a origem; não garante extração perfeita. | PASS: CAIXA_ACTIVE, CAIXA_SERVICE, OWN_CODE_ORIGIN, OWN_KG89714 |
| F0235 · l.589 | projected_text · external+organizational | Reúso de recursos não ontológicos em NeOn [Suárez-Figueroa et al., 2015]; ponte ilustrativa, não nova execução. | PASS: NEON_REUSE |
| H0082 · l.591 | audit_metadata · organizational | Texto SVG | PASS |
| H0083 · l.593 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0236 · l.595 | accessibility_label · organizational | Slide 14: Do caminho extraído às entidades e relações | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE |
| H0084 · l.597 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0014 · l.599 | rendered_object · organizational | ![](../render/slide-14.png) | PASS |
| H0085 · l.601 | audit_metadata · organizational | Fala canônica | PASS |
| F0237 · l.603 | speaker_notes · own_method | O extrator pede rótulos e papéis semânticos para os níveis do caminho. | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE, OWN_KG89714 |
| F0238 · l.603 | speaker_notes · own_method | Caminhos com prefixos textuais comuns são reunidos; o texto da página é usado para associar código e descrição à folha correspondente. | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE, OWN_KG89714 |
| F0239 · l.603 | speaker_notes · own_method | Configurações e mapeamentos do projeto organizam grupos funcionais, corrigem classificações e relacionam componentes originais a famílias normalizadas antes da materialização RDF. | UNKNOWN: OWN_MATERIALIZE, OWN_ACTIVE_RECORD · AT-14-CORRECAO |
| F0240 · l.603 | speaker_notes · external | No exemplo, o caminho contém o componente instalado em ramal e o valor de dimensão 100 MM [CAIXA, 2023]. | PASS: CAIXA_ACTIVE, CAIXA_SERVICE |
| F0241 · l.603 | speaker_notes · own_method | No RDF do estudo, o serviço 89714 aponta para o recurso do componente pela propriedade COMPONENTE e para o recurso de valor pela propriedade DIMENSAO_NOMINAL. | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE, OWN_KG89714 |
| F0242 · l.603 | speaker_notes · own_method | Os rótulos intermediários orientam a atribuição desses papéis; o código do serviço vem da associação à composição, não é inferido apenas do número 100. | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE, OWN_KG89714 |
| F0243 · l.603 | speaker_notes · own_method | A ponte mostrada explica a correspondência entre o caminho e as triplas armazenadas, sem alegar uma nova execução do extrator. | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE, OWN_KG89714 |
| F0244 · l.603 | speaker_notes · external | A metodologia NeOn propõe o reúso de recursos ontológicos e não ontológicos no desenvolvimento de ontologias [Suárez-Figueroa et al., 2015]. | PASS: NEON_REUSE |
| F0245 · l.603 | speaker_notes · own_method | Nosso processo reaproveita a documentação técnica, mas não alegamos execução integral dessa metodologia. | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE, OWN_KG89714 |
| F0246 · l.603 | speaker_notes · own_method | A proveniência permite localizar a origem, mas não comprova fidelidade documental ou curadoria integral. | PASS: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE, OWN_KG89714 |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0014.V01 · PASS · own_method: As5fases desenho são extração, prefixos, origem do código, mapeamentos e materialização; não uma execução nova. Suporte: OWN_EXTRACT_PROMPT, OWN_PREFIX, OWN_CODE_ORIGIN, OWN_MATERIALIZE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0014.V02 · PASS · external: Caminho de89714 é adaptação do documentoCAIXA. Suporte: CAIXA_ACTIVE, CAIXA_SERVICE. Crédito: F0224, F0240. F0224 é crédito visível AdaptadodeCAIXA(2023); a falaF0240 repete atribuição local.
- O0014.V03 · PASS · own_method: Ponte emite Serviço89714→COMPONENTE→Originalemramal e Serviço89714→DIMENSAO_NOMINAL→Recurso100 MM. Suporte: OWN_KG89714, OWN_MATERIALIZE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL. Dois predicados sobre o serviço; não uma tripla que incorpore caminho inteiro ou código deduzido100 MM.
- O0014.V04 · PASS · external: NeOn propõe reúso; a apresentação não certifica implantação integral da metodologia. Suporte: NEON_REUSE. Crédito: F0235.
- O0014.V05 · PASS · own_method: Proveniência rastreia origem quando disponível, não prova leitura semerro de todos documentos. Suporte: OWN_CODE_ORIGIN, OWN_ACTIVE_RECORD. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

O verbo 'corrigem' está na falaF0239 e é UNKNOWN separadamente; não é afirmação literal da ponte gráfica.

### Slide 015 — O recorte do grafo avaliado

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0086 · l.605 | slide_title · organizational | Slide 015 — O recorte do grafo avaliado | PASS: OWN_COUNTS, GRAPH_PENDING |
| H0087 · l.607 | audit_metadata · organizational | Texto HTML | PASS |
| F0247 · l.609 | projected_text · organizational | Instalações<br>hidrossanitárias | PASS: OWN_COUNTS, GRAPH_PENDING |
| F0248 · l.612 | projected_text · organizational | INHI | PASS: OWN_COUNTS, GRAPH_PENDING |
| F0249 · l.614 | projected_text · organizational | Instalações<br>elétricas | PASS: OWN_COUNTS, GRAPH_PENDING |
| F0250 · l.617 | projected_text · organizational | INEL | PASS: OWN_COUNTS, GRAPH_PENDING |
| F0251 · l.619 | projected_text · own_result | 3.174 | PASS: OWN_COUNTS, GRAPH_PENDING |
| F0252 · l.621 | projected_text · organizational | serviços | PASS: OWN_COUNTS, GRAPH_PENDING |
| F0253 · l.623 | projected_text · organizational | 35 | PASS |
| F0254 · l.625 | projected_text · organizational | unidades de documentação | PASS: OWN_COUNTS, GRAPH_PENDING |
| F0255 · l.627 | projected_text · own_result | 307 | PASS: OWN_COUNTS, GRAPH_PENDING |
| F0256 · l.629 | projected_text · organizational | grupos normalizados | PASS: OWN_COUNTS, GRAPH_PENDING |
| F0257 · l.631 | projected_text · own_result | 133 | UNKNOWN: OWN_COUNTS, GRAPH_PENDING · QT-GRAFO-01 |
| F0258 · l.633 | projected_text · organizational | tipos de atributos | PASS: OWN_COUNTS, GRAPH_PENDING |
| F0259 · l.635 | projected_text · own_result | 1.227 | UNKNOWN: OWN_COUNTS, GRAPH_PENDING · QT-GRAFO-01 |
| F0260 · l.637 | projected_text · organizational | valores de atributos | PASS: OWN_COUNTS, GRAPH_PENDING |
| F0261 · l.639 | projected_text · own_method | Contagens do recorte publicado, não de todo o SINAPI. | PASS: OWN_COUNTS, OWN_SCOPE |
| H0088 · l.641 | audit_metadata · organizational | Texto SVG | PASS |
| H0089 · l.643 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0262 · l.645 | accessibility_label · organizational | Slide 15: O recorte do grafo avaliado | PASS: OWN_COUNTS, GRAPH_PENDING |
| F0263 · l.647 | accessibility_label · organizational | Maquete vetorial ilustrativa de uma edificação e sua prancha, sem escala | PASS: OWN_COUNTS, GRAPH_PENDING |
| H0090 · l.649 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0015 · l.651 | rendered_object · organizational | ![](../render/slide-15.png) | UNKNOWN |
| H0091 · l.653 | audit_metadata · organizational | Fala canônica | PASS |
| F0264 · l.655 | speaker_notes · own_method | O recorte do estudo cobre instalações hidrossanitárias e elétricas, incluindo água fria, esgoto, eletrificação e iluminação externa. | PASS: OWN_COUNTS, OWN_SCOPE |
| F0265 · l.655 | speaker_notes · own_result | A representação avaliada reúne 3.174 serviços, 35 unidades de documentação, 307 grupos normalizados, 133 tipos de atributos e 1.227 valores. | UNKNOWN: OWN_COUNTS, GRAPH_PENDING · QT-GRAFO-01 |
| F0266 · l.655 | speaker_notes · own_method | Esses números descrevem o universo representado no artigo; não são contagens de todo o catálogo SINAPI nem de qualquer versão posterior do grafo. | PASS: OWN_COUNTS, OWN_SCOPE |
| F0267 · l.655 | speaker_notes · organizational | Com essa base definida, podemos acompanhar como uma descrição é processada. | PASS |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0015.V01 · PASS · own_result: 3174 serviços,35 documentos,307 grupos são reportados no artigo e corroborados em snapshot histórico. Suporte: OWN_COUNTS, GRAPH_PENDING. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0015.V02 · UNKNOWN · own_result: 133tiposdeatributos/1227valores são reportados, mas falta a convenção original da contagem. Suporte: OWN_COUNTS, GRAPH_PENDING. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL. QT-GRAFO-01 preservada; esta revisão não executou nova busca/recontagem nem chamou os números de erro.
- O0015.V03 · PASS · own_method: RecorteINHI/INEL inclui água/esgoto e instalaçõeselétricas/iluminação, não catálogoSINAPIinteiro. Suporte: OWN_SCOPE, OWN_COUNTS. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 016 — Da linha da planilha à descrição de entrada

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0092 · l.657 | slide_title · organizational | Slide 016 — Da linha da planilha à descrição de entrada | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| H0093 · l.659 | audit_metadata · organizational | Texto HTML | PASS |
| F0268 · l.661 | projected_text · own_method | Seção | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0269 · l.663 | projected_text · own_method | Subseção | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0270 · l.665 | projected_text · own_method | Descrição | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0271 · l.667 | projected_text · own_method | Item | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0272 · l.669 | projected_text · own_method | PVC ACESSÓRIOS | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0273 · l.671 | projected_text · own_method | PVC ESGOTO | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0274 · l.673 | projected_text · own_method | TUBO PVC PONTA-BOLSA C/ VIROLA | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0275 · l.675 | projected_text · own_method | 100 MM · 4" | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0276 · l.677 | projected_text · own_method | Exemplo: PVC ACESSÓRIOS · PVC ESGOTO · TUBO PVC PONTA-BOLSA C/ VIROLA · 100 MM · 4". | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0277 · l.679 | projected_text · own_method | Colunas descritivas disponíveis → uma entrada textual. | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0278 · l.681 | projected_text · own_method | Quantidade, unidade e origem são preservadas como metadados; não são evidência de vinculação neste protocolo. | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| H0094 · l.683 | audit_metadata · organizational | Texto SVG | PASS |
| H0095 · l.685 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0279 · l.687 | accessibility_label · organizational | Slide 16: Da linha da planilha à descrição de entrada | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| H0096 · l.689 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0016 · l.691 | rendered_object · organizational | ![](../render/slide-16.png) | PASS |
| H0097 · l.693 | audit_metadata · organizational | Fala canônica | PASS |
| F0280 · l.695 | speaker_notes · own_method | Cada instância corresponde a uma linha de uma lista de projeto. | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0281 · l.695 | speaker_notes · own_method | Concatenamos as colunas descritivas disponíveis para formar a entrada; quantidade, unidade e origem permanecem como metadados de proveniência. | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0282 · l.695 | speaker_notes · own_method | Neste registro, a coluna Descrição contém o tubo com ponta e bolsa, e a coluna Item contém a dimensão. | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0283 · l.695 | speaker_notes · own_method | A disposição mostrada acompanha esses campos; não estamos impondo que toda planilha use a mesma ordem de colunas. | PASS: OWN_INPUT, OWN_INPUT_RECORD |
| F0284 · l.695 | speaker_notes · own_method | A dimensão escrita no texto é uma característica do objeto e não deve ser confundida com a quantidade de serviço registrada em outra coluna. | PASS: OWN_INPUT, OWN_INPUT_RECORD |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0016.V01 · PASS · own_method: Seção/subseção/descrição/item da linha0523 são campos reais; concatenação mostrada preserva seus valores. Suporte: OWN_INPUT_RECORD, OWN_INPUT. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0016.V02 · PASS · own_method: Quantidade/unidade/proveniência são metadados preservados, não evidência para vincular;100 MM é atributo dimensional. Suporte: OWN_INPUT, OWN_INPUT_RECORD. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0016.V03 · PASS · organizational: Ordem de colunas é do exemplo, não convenção universal de todas planilhas. Suporte: composição/organização autoral observada. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 017 — O grafo oferece opções em cada decisão

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0098 · l.697 | slide_title · organizational | Slide 017 — O grafo oferece opções em cada decisão | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SINGLE_PUBLISHED |
| H0099 · l.699 | audit_metadata · organizational | Texto HTML | PASS |
| F0285 · l.701 | projected_text · own_method | Descrição + opções do grafo → escolha pelo modelo. | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| F0286 · l.703 | projected_text · own_method | opções do grafo | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| F0287 · l.705 | projected_text · organizational | 01 | PASS |
| F0288 · l.707 | projected_text · own_method | Classe | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| F0289 · l.709 | projected_text · own_method | INHI | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| F0290 · l.711 | projected_text · own_method | opções do grafo | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| F0291 · l.713 | projected_text · organizational | 02 | PASS |
| F0292 · l.715 | projected_text · own_method | Grupo funcional | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| F0293 · l.717 | projected_text · own_method | Contexto de esgoto | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| F0294 · l.719 | projected_text · own_method | opções do grafo | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| F0295 · l.721 | projected_text · organizational | 03 | PASS |
| F0296 · l.723 | projected_text · own_method | Documentação | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| F0297 · l.725 | projected_text · own_method | Tubos e conexões | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| F0298 · l.727 | projected_text · own_method | Classe → grupos funcionais → unidades de documentação. | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| F0299 · l.729 | projected_text · own_method | Exemplo: INHI → contexto de esgoto → caderno de tubos e conexões. | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| F0300 · l.731 | projected_text · own_method | Roteamento preserva alternativas; escolhas anteriores condicionam as seguintes. | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SCOPE |
| H0100 · l.733 | audit_metadata · organizational | Texto SVG | PASS |
| H0101 · l.735 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0301 · l.737 | accessibility_label · organizational | Slide 17: O grafo oferece opções em cada decisão | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SINGLE_PUBLISHED |
| H0102 · l.739 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0017 · l.741 | rendered_object · organizational | ![](../render/slide-17.png) | PASS |
| H0103 · l.743 | audit_metadata · organizational | Fala canônica | PASS |
| F0302 · l.745 | speaker_notes · own_method | O modelo recebe a descrição e opções recuperadas do grafo para cada decisão. | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SINGLE_PUBLISHED |
| F0303 · l.745 | speaker_notes · own_method | Primeiro decide sobre as classes, depois sobre os grupos funcionais e os cadernos compatíveis com o caminho considerado. | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SINGLE_PUBLISHED |
| F0304 · l.745 | speaker_notes · own_method | No exemplo, seguimos por instalações hidrossanitárias, contexto de esgoto e o caderno de tubos e conexões. | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SINGLE_PUBLISHED |
| F0305 · l.745 | speaker_notes · own_result | O artigo descreve a seleção de classe como uma decisão de rótulo único. | PASS: OWN_SINGLE_PUBLISHED |
| F0306 · l.745 | speaker_notes · own_method | A implementação inspecionada admite múltiplas classes conhecidas, sem corte para a primeira; sua inspeção não certifica a configuração histórica da avaliação. | PASS: OWN_CLASSES |
| F0307 · l.745 | speaker_notes · own_method | Para grupos funcionais, cadernos e famílias de componentes, o artigo relata até três opções. | PASS: OWN_CLASSES, OWN_BRANCH, OWN_SINGLE_PUBLISHED |
| F0308 · l.745 | speaker_notes · own_inference | Uma escolha inicial inadequada pode retirar o caminho necessário antes da recuperação. | PASS: OWN_BRANCH, OWN_MAP |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0017.V01 · PASS · own_method: Descrição e opções do grafo alimentam decisões classe→grupo→caderno. Suporte: OWN_CLASSES, OWN_BRANCH. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0017.V02 · PASS · synthetic_example: INHI/Esgoto/caderno é caminho didático, não todas alternativas ou garantia de escolhacorreta. Suporte: OWN_KG89714, OWN_BRANCH. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0017.V03 · PASS · own_method: Figura com uma classe não certifica corte uniformemente single-label; fala distingue relato do artigo e multiclasse atual. Suporte: OWN_SINGLE_PUBLISHED, OWN_CLASSES. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 018 — Uma família preserva componentes originais distintos

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0104 · l.747 | slide_title · organizational | Slide 018 — Uma família preserva componentes originais distintos | PASS: OWN_MAP, OWN_BRANCH |
| H0105 · l.749 | audit_metadata · organizational | Texto HTML | PASS |
| F0309 · l.751 | projected_text · own_method | FAMÍLIA NORMALIZADA | PASS: OWN_MAP, OWN_KG89714 |
| F0310 · l.753 | projected_text · own_method | TUBO | PASS: OWN_MAP, OWN_KG89714 |
| F0311 · l.755 | projected_text · own_method | instalado em ramal | PASS: OWN_MAP, OWN_KG89714 |
| F0312 · l.757 | projected_text · own_method | instalado em prumada | PASS: OWN_MAP, OWN_KG89714 |
| F0313 · l.759 | projected_text · own_method | instalado em subcoletor aéreo | PASS: OWN_MAP, OWN_KG89714 |
| F0314 · l.761 | projected_text · own_method | Seleção da família → navegação inversa de normalizadoComo → originais. | PASS: OWN_MAP, OWN_KG89714 |
| F0315 · l.763 | projected_text · own_method | Cada par caderno/família define uma ramificação de processamento. | PASS: OWN_MAP, OWN_KG89714 |
| H0106 · l.765 | audit_metadata · organizational | Texto SVG | PASS |
| H0107 · l.767 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0316 · l.769 | accessibility_label · organizational | Slide 18: Uma família preserva componentes originais distintos | PASS: OWN_MAP, OWN_BRANCH |
| F0317 · l.771 | accessibility_label · organizational | Ilustração vetorial de tubo com ponta e bolsa, sem escala | PASS: OWN_MAP, OWN_BRANCH |
| F0318 · l.773 | accessibility_label · organizational | Ilustração vetorial de tubo com ponta e bolsa, sem escala | PASS: OWN_MAP, OWN_BRANCH |
| F0319 · l.775 | accessibility_label · organizational | Ilustração vetorial de tubo com ponta e bolsa, sem escala | PASS: OWN_MAP, OWN_BRANCH |
| H0108 · l.777 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0018 · l.779 | rendered_object · organizational | ![](../render/slide-18.png) | PASS |
| H0109 · l.781 | audit_metadata · organizational | Fala canônica | PASS |
| F0320 · l.783 | speaker_notes · own_method | O modelo seleciona uma família de componentes no contexto dos cadernos escolhidos. | PASS: OWN_MAP, OWN_BRANCH, OWN_KG89714 |
| F0321 · l.783 | speaker_notes · own_method | A família TUBO reúne originais que preservam diferenças como ramal, prumada e subcoletor aéreo. | PASS: OWN_MAP, OWN_BRANCH, OWN_KG89714 |
| F0322 · l.783 | speaker_notes · own_method | Na consulta, percorremos a relação normalizadoComo no sentido inverso para recuperar esses originais. | PASS: OWN_MAP, OWN_BRANCH, OWN_KG89714 |
| F0323 · l.783 | speaker_notes · own_method | Assim, não exigimos decidir antecipadamente uma posição ausente da descrição. | PASS: OWN_MAP, OWN_BRANCH, OWN_KG89714 |
| F0324 · l.783 | speaker_notes · own_method | Quando restam vários pares de caderno e família, cada ramificação recebe seu próprio contexto de atributos e recuperação. | PASS: OWN_MAP, OWN_BRANCH, OWN_KG89714 |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0018.V01 · PASS · own_method: FamíliaTUBO preserva componentesoriginais emramal/prumada/subcoletor, com contexto do caderno. Suporte: OWN_MAP, OWN_KG89714. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0018.V02 · PASS · own_method: Expansão percorre em sentido inverso a relação original→normalizadoComo→família. Suporte: OWN_MAP. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0018.V03 · PASS · own_method: Cada par documento/família é ramo; a figura não demonstra instância genérica de herançaOWL ou equivalência. Suporte: OWN_BRANCH, OWN_SCHEMA. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 019 — Atributos: contexto do ramo e saída do modelo

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0110 · l.785 | slide_title · organizational | Slide 019 — Atributos: contexto do ramo e saída do modelo | PASS: OWN_ATTRIBUTE_PROMPT, OWN_ATTRIBUTE_CLEAN, OWN_MAP |
| H0111 · l.787 | audit_metadata · organizational | Texto HTML | PASS |
| F0325 · l.789 | projected_text · synthetic_example | Descrição + atributos/valores disponíveis no ramo → pares estruturados. | PASS: OWN_MAP, OWN_KG89714, OWN_ATTRIBUTE_PROMPT |
| F0326 · l.791 | projected_text · synthetic_example | Descrição | PASS: OWN_MAP, OWN_KG89714, OWN_ATTRIBUTE_PROMPT |
| F0327 · l.793 | projected_text · synthetic_example | Tubo PVC para esgoto,<br>100 mm | PASS: OWN_MAP, OWN_KG89714, OWN_ATTRIBUTE_PROMPT |
| F0328 · l.796 | projected_text · synthetic_example | + | PASS: OWN_MAP, OWN_KG89714, OWN_ATTRIBUTE_PROMPT |
| F0329 · l.798 | projected_text · synthetic_example | Amostra de opções | PASS: OWN_MAP, OWN_KG89714, OWN_ATTRIBUTE_PROMPT |
| F0330 · l.800 | projected_text · synthetic_example | 40 MM | PASS: OWN_MAP, OWN_KG89714, OWN_ATTRIBUTE_PROMPT |
| F0331 · l.802 | projected_text · synthetic_example | 50 MM | PASS: OWN_MAP, OWN_KG89714, OWN_ATTRIBUTE_PROMPT |
| F0332 · l.804 | projected_text · synthetic_example | 75 MM | PASS: OWN_MAP, OWN_KG89714, OWN_ATTRIBUTE_PROMPT |
| F0333 · l.806 | projected_text · synthetic_example | 100 MM | PASS: OWN_MAP, OWN_KG89714, OWN_ATTRIBUTE_PROMPT |
| F0334 · l.808 | projected_text · synthetic_example | Par estruturado | PASS: OWN_MAP, OWN_KG89714, OWN_ATTRIBUTE_PROMPT |
| F0335 · l.810 | projected_text · synthetic_example | DIMENSAO_NOMINAL<br>= 100 MM | PASS: OWN_MAP, OWN_KG89714, OWN_ATTRIBUTE_PROMPT |
| F0336 · l.813 | projected_text · own_method | A instrução pede valores das opções fornecidas. | PASS: OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_ATTRIBUTE_CLEAN |
| F0337 · l.815 | projected_text · own_method | A limpeza remove nulos, vazios e n/a; não equivale a conferir todo o vocabulário. | PASS: OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_ATTRIBUTE_CLEAN |
| H0112 · l.817 | audit_metadata · organizational | Texto SVG | PASS |
| H0113 · l.819 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0338 · l.821 | accessibility_label · organizational | Slide 19: Atributos: contexto do ramo e saída do modelo | PASS: OWN_ATTRIBUTE_PROMPT, OWN_ATTRIBUTE_CLEAN, OWN_MAP |
| H0114 · l.823 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0019 · l.825 | rendered_object · organizational | ![](../render/slide-19.png) | PASS |
| H0115 · l.827 | audit_metadata · organizational | Fala canônica | PASS |
| F0339 · l.829 | speaker_notes · own_method | Para cada ramificação, o grafo fornece atributos e valores que aparecem nos serviços daquele contexto. | PASS: OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_ATTRIBUTE_CLEAN |
| F0340 · l.829 | speaker_notes · own_method | A figura mostra apenas uma amostra dessas opções, não o conjunto completo. | PASS: OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_ATTRIBUTE_CLEAN |
| F0341 · l.829 | speaker_notes · own_method | O modelo recebe as opções do ramo junto da descrição e produz pares estruturados; no exemplo, dimensão nominal igual a 100 milímetros. | PASS: OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_ATTRIBUTE_CLEAN |
| F0342 · l.829 | speaker_notes · own_method | É importante separar a intenção do protocolo da garantia do programa: o prompt pede valores das opções, enquanto a rotina consultada remove nulos, vazios e n/a, sem verificar integralmente o pertencimento de cada valor ao vocabulário permitido. | PASS: OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_ATTRIBUTE_CLEAN |
| F0343 · l.829 | speaker_notes · own_method | Não acrescentamos material ou posição que a descrição não permita sustentar. | PASS: OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_ATTRIBUTE_CLEAN |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0019.V01 · PASS · synthetic_example: 40/50/75/100 MM são amostra válida do ramo, não lista completa de valores. Suporte: OWN_MAP, OWN_KG89714. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL. O registro de rechecagem e os dados mostram inclusive150 MM. Nenhuma nova busca de quantitativos foi feita.
- O0019.V02 · PASS · synthetic_example: Texto100 MM+opções ilustra parDIMENSAO_NOMINAL=100 MM; não novo resultado observado. Suporte: OWN_INPUT_RECORD, OWN_ATTRIBUTE_PROMPT. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0019.V03 · PASS · own_method: Prompt pede valores do contexto; limpeza real elimina vazio/null/n/a sem garantia de vocabulário ou compatibilidade plena. Suporte: OWN_ATTRIBUTE_PROMPT, OWN_ATTRIBUTE_CLEAN. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 020 — Filtros estruturais e coincidências não são a mesma coisa

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0116 · l.831 | slide_title · organizational | Slide 020 — Filtros estruturais e coincidências não são a mesma coisa | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT |
| H0117 · l.833 | audit_metadata · organizational | Texto HTML | PASS |
| F0344 · l.835 | projected_text · own_method | ELEGIBILIDADE | PASS: OWN_RETRIEVE |
| F0345 · l.837 | projected_text · own_method | Filtros estruturais | PASS: OWN_RETRIEVE |
| F0346 · l.839 | projected_text · own_method | caderno selecionado | PASS: OWN_RETRIEVE |
| F0347 · l.841 | projected_text · own_method | componentes originais | PASS: OWN_RETRIEVE |
| F0348 · l.843 | projected_text · own_method | grupo funcional informado | PASS: OWN_RETRIEVE |
| F0349 · l.845 | projected_text · synthetic_example | EXEMPLO SINTÉTICO · NÃO OBSERVADO | PASS: OWN_RETRIEVE |
| F0350 · l.847 | projected_text · synthetic_example | Pedido: dimensão = 100 MM | PASS: OWN_RETRIEVE |
| F0351 · l.849 | projected_text · synthetic_example | Serviço A · 100 MM | PASS: OWN_RETRIEVE |
| F0352 · l.851 | projected_text · synthetic_example | 1 | PASS: OWN_RETRIEVE |
| F0353 · l.853 | projected_text · synthetic_example | Serviço B · 75 MM | PASS: OWN_RETRIEVE |
| F0354 · l.855 | projected_text · synthetic_example | 0 | PASS: OWN_RETRIEVE |
| F0355 · l.857 | projected_text · synthetic_example | Serviço C · 40 MM | PASS: OWN_RETRIEVE |
| F0356 · l.859 | projected_text · synthetic_example | 0 | PASS: OWN_RETRIEVE |
| F0357 · l.861 | projected_text · own_method | 1 coincidência = 1 ponto; zero é permitido. | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_BRANCH |
| F0358 · l.863 | projected_text · own_method | Atributos coincidentes somam pontos; não é obrigatório coincidir com todos. | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_BRANCH |
| F0359 · l.865 | projected_text · own_method | Unir ramificações → deduplicar códigos → ordenar → até k candidatos. | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_BRANCH |
| F0360 · l.867 | projected_text · own_method | Ordem global: escore ↓, pares coincidentes ↓, ordem do ramo ↑, código ↑, descrição ↑. | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_BRANCH |
| H0118 · l.869 | audit_metadata · organizational | Texto SVG | PASS |
| H0119 · l.871 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0361 · l.873 | accessibility_label · organizational | Slide 20: Filtros estruturais e coincidências não são a mesma coisa | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT |
| H0120 · l.875 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0020 · l.877 | rendered_object · organizational | ![](../render/slide-20.png) | PASS |
| H0121 · l.879 | audit_metadata · organizational | Fala canônica | PASS |
| F0362 · l.881 | speaker_notes · own_method | A consulta SPARQL delimita os serviços pelo caderno, pelos componentes originais e pelo grupo funcional quando informado. | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_BRANCH |
| F0363 · l.881 | speaker_notes · own_method | Os pares de atributos funcionam de outro modo: cada predicado com uma coincidência exata contribui para a pontuação, e um serviço pode continuar no resultado com pontuação zero. | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_BRANCH |
| F0364 · l.881 | speaker_notes · synthetic_example | No exemplo sintético, pedimos dimensão nominal igual a 100 MM: o serviço A apresenta esse valor e soma um ponto; B e C têm outros valores e somam zero. | PASS: OWN_RETRIEVE |
| F0365 · l.881 | speaker_notes · own_method | Portanto, não se trata de exigir que todos os atributos coincidam. | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_BRANCH |
| F0366 · l.881 | speaker_notes · own_method | A consulta local ordena por pontuação decrescente, código e descrição. | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_BRANCH |
| F0367 · l.881 | speaker_notes · own_method | Após reunir as ramificações, a deduplicação conserva por código uma ocorrência de maior pontuação; na ordenação global, empates passam pela quantidade decrescente de pares coincidentes, pela ordem da primeira ramificação associada ao código e, depois, por código e descrição. | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_BRANCH |
| F0368 · l.881 | speaker_notes · own_method | Só então aplicamos o limite global k. | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_BRANCH |
| F0369 · l.881 | speaker_notes · own_method | A estrutura do ramo restringe a busca; o escore ordena coincidências, sem certificar sozinho toda compatibilidade técnica. | PASS: OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_BRANCH |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0020.V01 · PASS · own_method: Filtros de elegibilidade são documento, componentesoriginais e grupo condicional. Suporte: OWN_RETRIEVE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0020.V02 · PASS · synthetic_example: Exemplo sintéticoA100 MM→1,B75 MM→0,C40 MM→0 com pedido100 MM demonstra a regra, não observação experimental. Suporte: OWN_RETRIEVE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0020.V03 · PASS · own_method: Coincidência distinta de predicados soma; zero permitido; não requer satisfazer todos atributos. Suporte: OWN_RETRIEVE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0020.V04 · PASS · own_method: Fusão/dedup/ordenação global precedem corte k; desempates completos incluemscore,pares,ramo,código,descrição. Suporte: OWN_GLOBAL_SORT, OWN_BRANCH. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 021 — Selecionar da lista: instrução e verificação

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0122 · l.883 | slide_title · organizational | Slide 021 — Selecionar da lista: instrução e verificação | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| H0123 · l.885 | audit_metadata · organizational | Texto HTML | PASS |
| F0370 · l.887 | projected_text · own_method | Até k candidatos | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| F0371 · l.889 | projected_text · synthetic_example | 89714<br>89800<br>89848<br>… | PASS: CAIXA_SERVICE, CAIXA_89800_REC, CAIXA_89848_REC |
| F0372 · l.894 | projected_text · own_method | Modelo | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| F0373 · l.896 | projected_text · own_method | Descrição + candidatos<br>+ metadados | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| F0374 · l.899 | projected_text · own_method | Até K = 3 | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| F0375 · l.901 | projected_text · own_method | Pedido de cópia<br>ou saída vazia | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| F0376 · l.904 | projected_text · own_method | Estrutura válida não garante código pertencente à lista. | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| F0377 · l.906 | projected_text · own_method | A proposta instrui cópia; o baseline também filtra os códigos recebidos. | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| F0378 · l.908 | projected_text · own_method | Pedido: copiar até K = 3 serviços da lista, ou devolver vazio. | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| H0124 · l.910 | audit_metadata · organizational | Texto SVG | PASS |
| H0125 · l.912 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0379 · l.914 | accessibility_label · organizational | Slide 21: Selecionar da lista: instrução e verificação | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| H0126 · l.916 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0021 · l.918 | rendered_object · organizational | ![](../render/slide-21.png) | PASS |
| H0127 · l.920 | audit_metadata · organizational | Fala canônica | PASS |
| F0380 · l.922 | speaker_notes · own_method | Na desambiguação, o modelo recebe a descrição e a lista de candidatos com seus metadados. | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| F0381 · l.922 | speaker_notes · own_method | A instrução pede copiar até três códigos e descrições dessa lista, ou retornar vazio. | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| F0382 · l.922 | speaker_notes · own_method | Na implementação da proposta, a recepção limita a quantidade, mas não confere explicitamente se todo código devolvido pertence aos candidatos. | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| F0383 · l.922 | speaker_notes · own_method | O baseline possui essa conferência de pertencimento e reconstrói as descrições a partir dos candidatos. | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |
| F0384 · l.922 | speaker_notes · own_method | Essa fronteira precisa ficar clara: formato estruturado e pedido de cópia não demonstram validade técnica nem impossibilidade de um código indevido. | PASS: OWN_FINAL_MODEL, OWN_FINAL_BASELINE |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0021.V01 · PASS · own_method: Atékcandidatos entram no modelo e saída desejada tem atéK=3códigos ou vazio. Suporte: OWN_FINAL_MODEL. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0021.V02 · PASS · synthetic_example: A lista89714/89800/89848/... é exemplo; não resultado registrado novo. Suporte: CAIXA_SERVICE, CAIXA_89800_REC, CAIXA_89848_REC. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0021.V03 · PASS · own_method: JSON válido/limite de tamanho não garantem pertencimento: proposta trunca; baseline filtra e usa descriçãooficial. Suporte: OWN_FINAL_MODEL, OWN_FINAL_BASELINE. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

### Slide 022 — O percurso completo do exemplo

| Unidade / linha | Papel e origem | Texto exato | Juízo / suporte |
| --- | --- | --- | --- |
| H0128 · l.924 | slide_title · organizational | Slide 022 — O percurso completo do exemplo | PASS: OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| H0129 · l.926 | audit_metadata · organizational | Texto HTML | PASS |
| F0385 · l.928 | projected_text · synthetic_example | PVC para esgoto · 100 mm. | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0386 · l.930 | projected_text · synthetic_example | ENTRADA ILUSTRATIVA | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0387 · l.932 | projected_text · organizational | 01 | PASS |
| F0388 · l.934 | projected_text · synthetic_example | Classe | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0389 · l.936 | projected_text · synthetic_example | INHI | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0390 · l.938 | projected_text · organizational | 02 | PASS |
| F0391 · l.940 | projected_text · synthetic_example | Grupo | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0392 · l.942 | projected_text · synthetic_example | Esgoto | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0393 · l.944 | projected_text · organizational | 03 | PASS |
| F0394 · l.946 | projected_text · synthetic_example | Caderno | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0395 · l.948 | projected_text · synthetic_example | Tubos e conexões | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0396 · l.950 | projected_text · organizational | 04 | PASS |
| F0397 · l.952 | projected_text · synthetic_example | Família | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0398 · l.954 | projected_text · synthetic_example | TUBO | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0399 · l.956 | projected_text · organizational | 05 | PASS |
| F0400 · l.958 | projected_text · synthetic_example | Atributo | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0401 · l.960 | projected_text · synthetic_example | 100 MM | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0402 · l.962 | projected_text · organizational | 06 | PASS |
| F0403 · l.964 | projected_text · synthetic_example | Recuperação | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0404 · l.966 | projected_text · synthetic_example | Originais → serviços | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0405 · l.968 | projected_text · organizational | 07 | PASS |
| F0406 · l.970 | projected_text · synthetic_example | Seleção | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0407 · l.972 | projected_text · synthetic_example | até 3 códigos | PASS: OWN_INPUT_RECORD, OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| F0408 · l.974 | projected_text · external | Alternativas ilustradas: 89714 · 89800 · 89848 [CAIXA, 2023]. | PASS: CAIXA_SERVICE, CAIXA_89800_REC, CAIXA_89848_REC |
| F0409 · l.976 | projected_text · organizational | Exemplo didático do mecanismo; não uma nova execução experimental. | PASS |
| F0410 · l.976 | projected_text · organizational | Rótulos de contexto abreviados. | PASS |
| H0130 · l.978 | audit_metadata · organizational | Texto SVG | PASS |
| H0131 · l.980 | audit_metadata · organizational | Labels e textos alternativos do DOM | PASS |
| F0411 · l.982 | accessibility_label · organizational | Slide 22: O percurso completo do exemplo | PASS: OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL |
| H0132 · l.984 | audit_metadata · organizational | Objeto renderizado | PASS |
| O0022 · l.986 | rendered_object · organizational | ![](../render/slide-22.png) | PASS |
| H0133 · l.988 | audit_metadata · organizational | Fala canônica | PASS |
| F0412 · l.990 | speaker_notes · organizational | Agora podemos percorrer o exemplo inteiro sem saltar operações. | PASS |
| F0413 · l.990 | speaker_notes · own_method | A descrição orienta escolhas em opções do grafo; o par caderno e família define o contexto dos atributos; a família é expandida; e a consulta produz candidatos ordenados. | PASS: OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_FINAL_MODEL |
| F0414 · l.990 | speaker_notes · own_inference | A ausência da posição de instalação explica por que ilustramos alternativas de ramal, prumada e subcoletor aéreo, associadas aos códigos 89714, 89800 e 89848 [CAIXA, 2023]. | PASS: OWN_INPUT_RECORD, CAIXA_SERVICE, CAIXA_89800_REC, CAIXA_89848_REC |
| F0415 · l.990 | speaker_notes · own_method | O modelo ainda precisa selecionar entre os candidatos recebidos. | PASS: OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_GLOBAL_SORT, OWN_FINAL_MODEL |
| F0416 · l.990 | speaker_notes · organizational | Esse percurso é uma explicação didática do mecanismo, não um trace novo ou uma promessa de que toda execução devolva essas três alternativas. | PASS |

Proposições materiais do objeto (não inferidas do ponteiro Markdown):

- O0022.V01 · PASS · own_method: Cadeia de7 passos reúne decisões, ramo/família, extração, consulta e desambiguação do método. Suporte: OWN_BRANCH, OWN_MAP, OWN_ATTRIBUTE_PROMPT, OWN_RETRIEVE, OWN_FINAL_MODEL. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0022.V02 · PASS · synthetic_example: INHI/Esgoto/TUBO/100 MM são escolhas didáticas ligadas ao caso, não trace novo de uma execução. Suporte: OWN_INPUT_RECORD, OWN_KG89714. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.
- O0022.V03 · PASS · external: Alternativas89714/89800/89848 correspondem às posições no caderno e são creditadas na figura. Suporte: CAIXA_SERVICE, CAIXA_89800_REC, CAIXA_89848_REC. Crédito: F0408.
- O0022.V04 · PASS · own_inference: A ausência de posição motiva mostrar três opções; não garante que toda configuração recupere ou selecione todas. Suporte: OWN_INPUT_RECORD, OWN_BRANCH, OWN_FINAL_MODEL. Crédito: sem proposição externa nova/sem marca local quando indicado FAIL.

## Conexões e integrações dependentes

| Origem → destino | Relação / evidência |
| --- | --- |
| H0002, F0016, O0001 → O0010, O0022 | Síntese da tarefa→mecanismo detalhado — OWN_SCOPE/OWN_BRANCH; não tomar 3nós da capa por fluxo operacional completo. |
| F0036, F0044, F0045, O0003 → F0037, F0038, F0046, F0047 | Contexto externo→recorte próprio — TCU tem o processo de orçamento; artigo/código só vinculam descrições. A citação não é herdada para uma alegação externa nova. |
| F0063, F0065, F0067, O0005 → O0006, O0018, O0022 | Condições externas de instalação→ambiguidade e alternativas do exemplo — CAIXA89714/89800/89848; entrada curta semposição. Não inferir posição ou insumos de figuras contextuais. |
| F0078, F0093 → F0089, F0095, F0096 | Definição externa deentitylinking→política operacional própria — SEVGILI define vínculo menção/registro; artigo/EVAL explicam conjuntoGold e limite3, não o survey. |
| F0104, F0107 → Slides23–26 | Definição antecipada→detalhamento posterior — A remissão não é citação local; fonte pertinente já consultada não corrige frase congelada sem edição. |
| F0111, F0113, F0122, F0123 → F0120, F0121, F0125, F0131, F0132 | Alvos de quatro estudos→contraste delimitado de tarefas — Gatto/Sousa/originais e Boscariol/Iranmanesh/abstracts; sem números comparativos ou revisão exaustiva. |
| O0011, F0151, F0165 → O0012, O0014, O0018 | Terminologia/estrutura→instâncias e navegação — HERMANp49/RDFdefinição têm crédito; base.ttl/JSONLD/consultas apoiam relações específicas. Sem herançaOWL fictícia. |
| O0013, F0188, F0193, F0204 → O0014, F0238, F0241, F0242 | Imagem primária→caminho/ligação da composição→duas relações RDF — CAIXA_IMAGE/TREE/ENRICH/HBUILDER/KGJSON. Código vem da página da composição, não folha100MM. |
| F0257, F0259, F0265, O0015 → QT-GRAFO-01 | Relato publicado→convenção ainda não demonstrada — OWN_COUNTS+QS/HGRAPH; manter aberto, não repetir busca ou alterar números para caber no JSONLD atual. |
| O0016, F0281, F0284 → O0019, O0020 | Entrada descritiva/metadata→par100MM→pontuação sintética — RAW0523/SHEET/PIPE/STORE;100MMnãoéquantidadedomaterialnemresultadoexperimental. |
| F0305, F0306, O0017 → Slides29/31/34 | Relato single-label/história→protocolo/denominadores — Artigol98vsPIPEatual; código atual não certifica configuração histórica nem muda totais publicados. |
| O0019, F0336, F0337, F0342 → O0020, F0369, O0021, F0382, F0383 | Pedido de atributos→limpeza real→recuperação→validação final distinta — PIPEprompt/cleanup e STORE/Baseline; opções não são garantia de pertinência nem JSONgarantia de cópia. |
| O0020, F0366, F0367, F0368 → O0021, F0370, F0374 | Cortekde candidatos→limiteKfinal — STOREordemlocal,PIPEdedupeglobal,cortek;schemaK3. Não fundir k eK. |

## Conferência final e próximo passo

Integridade verificada: 571 IDs únicos, cobertura textual integral e offsets, 22 objetos/71 proposições, 11 referências, fontes/hashes e passagens existentes. Os dados completos e as justificativas específicas estão no JSON acompanhante; as tabelas acima são a vista localizada.

Não executei gate científico de aceitação: o próprio escopo contém FAIL/UNKNOWN, não abrange os demais critérios e não autoriza escrever no canônico. `support_refs` resolve para a passagem em `witnesses`; o coordenador deve integrar/conciliar no registro único e reexaminar as unidades/dependentes após qualquer alteração.

Próximos passos: corrigir a atribuição escrita/falada da tela 7, ajustar proporcionalmente o verbo da tela 14 ou apresentar validação específica, e preservar a pergunta metodológica dos totais15. Nenhum download é necessário ao usuário para os dois primeiros reparos. Nenhum arquivo congelado, dado, artigo, parecer histórico ou Git foi modificado.

