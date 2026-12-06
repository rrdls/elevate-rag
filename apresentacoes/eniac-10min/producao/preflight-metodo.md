# Preflight metodológico — especificação visual, slides 4–7

Escopo: exame preliminar, somente leitura, de `slides-v1.json` (SHA256 `fb547f3acd64d6adc2e818fdbf6acfe26b8315835f8835290b5f853dfcff0e13`). Aplicados o protocolo local de escrita científica e o mesmo público da fala: cientistas da computação sem conhecimento presumido de Engenharia Civil. Não é aprovação de slides renderizados ou substituto do gate composto posterior.

## Resultado preliminar

Não identifiquei relação explicitamente falsa nos pontos científicos dos slides 4–7. Reabri o esquema, o registro RDF de 89714, a expansão de componentes, a recuperação/pontuação, a deduplicação e a coerção da resposta final. A separação entre esquema, instância, construção e aplicação está consistente com esses artefatos. As instruções visuais já proíbem inversa RDF fictícia, MATERIAL separado inexistente no caminho, inferência OWL imaginária e instrução tratada como garantia.

### Pendência efetiva da especificação

**Slide 7, `design`: a lista de candidatos e a seleção ilustrada ainda não têm conteúdo congelado.** A instrução exige mostrar mudanças de estado, grafo e lista, mas não fornece os códigos/rótulos que serão desenhados, eventuais escores ou qual resposta ilustrativa poderá aparecer. Isso não é uma relação falsa já observada: é liberdade de geração ainda sem critério verificável para esses conteúdos.

Reparo proposto antes da versão final desse slide: explicitar os elementos didáticos autorizados, separar alternativas da referência de uma lista efetivamente recuperada e não inventar escores, confiança ou seleção observada. Se houver números de pontuação, fornecer previamente sua derivação; se não forem necessários, omiti-los. Qualquer seleção ilustrativa deve continuar identificada como didática, não nova execução ou demonstração de correção. Os códigos 89714/89800/89848 podem identificar os serviços já documentados, mas sua existência não prova que uma execução particular retornou os três.

## Inventário para conferir nas imagens

| Tela | O que precisa ser visto, não apenas solicitado ao gerador |
| --- | --- |
| 4 — esquema | A rede é uma projeção informal das relações entre registros dos tipos indicados, não triplas que ligam diretamente classes OWL entre si por `COMPONENTE`. Manter o aviso de que não são axiomas de domínio/alcance/cardinalidade. Predicados e direções devem ser legíveis. Não inserir INHI como subclasse de `ServicoSinapi`. |
| 5 — construção | O recorte documental real conserva componente original em ramal → 100 MM. Alternativas brancas da árvore não viram serviços codificados por mera presença. O desenho deve mostrar intermediários, não apenas ícones PDF/LLM/banco; tampouco pode sugerir que o builder atual relê PDFs. |
| 6 — instância | O nó de serviço usa 89714 como identificação abreviada; não confundir esse recurso com o literal de `codigoSinapi` ou com o tipo `ServicoSinapi`. `DIMENSAO_NOMINAL` liga serviço a recurso de valor, cujo rótulo é 100 MM, não diretamente a um número/comprimento. Aresta sólida original → família tem `normalizadoComo`; percurso inverso tracejado é navegação, sem novo nome de propriedade RDF. |
| 7 — vinculação | Entrada, interpretação, expansão/consulta, candidatos e solicitação final têm continuidade visual. O modelo interpreta e seleciona; as operações do grafo filtram contexto, pontuam, deduplicam e ordenam. `k` é máximo e até três é solicitação de saída, não quantidade obrigatória ou prova de validade. Não inserir selo de acerto ou conjunção obrigatória de todos os atributos. |

Nas telas 4 e 6, conservar a mesma gramática gráfica: tipo conceitual na primeira, recurso concreto na segunda. Abreviações devem estar declaradas; arestas sólidas e percurso tracejado precisam de legenda distinguível. O contexto é o caderno de esgoto do exemplo, não uma família TUBO universal independente de caderno. Conferir também créditos locais, ausência da marca interna do código e legibilidade efetiva das relações.

## Bases reabertas nesta rodada

- `src/chain_kg/ontology/base.ttl`: classes e propriedades efetivamente declaradas; não foram encontrados ali axiomas de domínio/alcance/cardinalidade.
- `src/sinapi_graphdb/kg/sinapi_kg.ttl`, registro de 89714, linhas 181009–181034: tipo, código, componente original, valor de dimensão, caderno, página 20 e imagem de origem.
- `src/chain_kg/graphdb_store.py`, `original_components_for_normalized` (401+): consulta a relação original → normalizado em sentido inverso, dentro do caderno; `search_services` (511+): coincidências em trecho opcional, contagem e escore zero permitido.
- `src/chain_kg/pipeline.py`, `_retrieve_class_component_branches` (2505+) e `_dedupe_service_candidates` (1284+): expansão, união, deduplicação e ordenação por pontuação decrescente; `_coerce_disambiguation_result` (417+): corte da resposta, não validação de pertinência dos códigos.
- `src/sinapi_extract_taxonomy_deprecated/generate_composicao_v2_pipeline.py`, instruções de extração: blocos pretos formam o caminho ativo; alternativas brancas não são intercambiáveis com ele.
- `src/sinapi_graphdb/scripts/kg_builder.py`, `build_graph`/`build_ttl`: materialização atual parte do JSON-LD e compara triplas; não executa nova leitura multimodal ou inferência.

Estado: preflight concluído; permanece a pendência de concretizar o conteúdo didático da tela 7 e conferir todas as imagens atuais. Não foram repetidos experimentos, alterados dados ou examinados números sem necessidade.
