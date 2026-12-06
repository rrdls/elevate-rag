# Aprofundamento do exemplo de atributos — 18/10/2026

## Pedido e contrato

Detalhar a riqueza dos atributos no roteiro e na apresentação existente, seguindo `create-html-slides` e `write-scientific-text`. Público: pesquisadores de Computação sem pressupor Engenharia Civil. Manter48 slides, identidade navy/teal, fala canônica, resultados publicados, capas e referências. Não alterar grafo, código da pesquisa, anotações ou dissertação. Versão compacta fora do escopo.

## Evidência consultada e decisão

Consulta local ao RDF `src/sinapi_graphdb/kg/sinapi_kg.ttl`:89714/89800/89848 possuem somente `DIMENSAO_NOMINAL=100 MM` como atributo separado; material/posição permanecem no componente. Não criar propriedades para enriquecer artificialmente o tubo.

Complemento escolhido: ramo INEL / iluminação e monitoramento / caderno de iluminação predial / família normalizada **LUMINÁRIA TIPO PLAFON**. Serviço103787:FIXACAO=EMBUTIR, FORMATO=QUADRADA, TIPO=LED, POTENCIA=18 W. Comparadores do mesmo ramo:103784 (SOBREPOR,18 W) e103786 (EMBUTIR,12 W), mantendo quadrada/LED. O caminho destacado da imagem documental `image-0031.jpg` foi examinado; não será copiado para o slide. O exemplo descreve o grafo do estudo, não certifica o catálogo vigente.

Confronto com código: `get_component_attribute_combinations` fornece combinações por serviço, não produto cartesiano de opções; prompt de atributos pede suporte na descrição, sem escolher componente original; `search_services` pontua predicados coincidentes, admite zero e não exige todos os pares. Não executar LLM nem anunciar nova observação experimental.

## Execução prevista

1. Slide20: substituir a demonstração mínima por descrição ilustrativa de luminária, desenho vetorial próprio, contexto do ramo, quatro correspondências trecho→chave/valor e amostras de opções. Distinguir opções do grafo de informação efetivamente presente na entrada; não preencher dimensão física ausente.
2. Slide21: usar os mesmos quatro pares para explicar pontuação4/3/3 sobre três serviços reais do ramo; destacar as divergências, declarar amostra e cálculo didáticos, conservar filtros/união/deduplicação/corte e limites. Não apresentar amostra como ranking integral ou seleção final.
3. Rever conexões19→20→21→22→23: anunciar segundo exemplo e retorno ao tubo. Preservar numeração, remissões e todos os resultados.
4. Inspecionar/gate científico do delta real (objetos, títulos e falas), com fontes e contextos; registro único localizado, sem reconstruir inventário global. Exame local devido à indisponibilidade de revisores por quota já registrada; não criar substitutos para contorná-la.
5. Compilar conteúdo/build, testes existentes e regressão dos dados do exemplo, navegador/PDF e comparação tela/impressão. Rever telas afetadas e demonstrar preservação das demais. Atualizar relatório único, README/andamento e commit/push seletivos.

## Aceitação

- Quatro pares são propriedades reais do mesmo ramo, cada valor encontra suporte explícito na descrição ilustrativa.
- Códigos, rótulos, contexto, opções e pontuação correspondem ao RDF e ao código; instalação/material não são inventados.
- Desenho representa luminária, não lâmpada solta; é esquemático, sem dimensão/escala observada atribuída.
- A amostra mostra por que atributos discriminam serviços; quatro coincidências não são garantia técnica ou resultado experimental.
- Fala/tela sincronizadas,48 páginas16:9, fonte/créditos legíveis, sem cortes/colisões ou mudanças nos dados da pesquisa.
- Gate científico do fragmento aceito e testes pertinentes reais; limites herdados preservados.

## Resultado

Executado na v13, mantendo48 slides. Slides20/21 e entrada bibliográfica45 alterados; os demais45 objetos de conteúdo/fala e as45 capturas/rasterizações de cada mídia são idênticos a `d1770c5e4`. Roteiro anuncia o segundo exemplo e o retorno ao tubo. Regressões dos quatro pares, opções do mesmo ramo, três serviços e cálculo4/3/3 acrescentadas aos testes existentes;60 testes passaram. Build, navegador48/falas48, PDF48 páginas e comparação tela/impressão concluídos. O corte inicialmente detectado em21 foi corrigido encurtando o título, sem reduzir fonte ou ocultar a legenda.

Gate científico localizado: `validacao/cientifica/atributos-v13-final.gate.json`,44 unidades/565 critérios e2 alertas resolvidos; todos os seis passos registrados. Não há download necessário ao usuário. Dados do RDF e código não foram alterados. Verificação visual e ressalvas no relatório único de fechamento; gates de outros checkpoints permanecem históricos. Não houve nova revisão independente por indisponibilidade já registrada, nem tentativa de contornar quota.
