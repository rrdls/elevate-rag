# Apresentação ENIAC — texto visível e objetos

Representação para revisão da versão congelada. O texto de fala é examinado separadamente no roteiro aceito e conferido literalmente nas onze notas. As descrições de objetos abaixo documentam o que foi visto nas imagens, não são conteúdo adicional para pronunciar.

## Tela 01 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

ENIAC

Renato Ramos · Renato Fileto — Universidade Federal de Santa Catarina (UFSC)

Diego Calvetti — Pontificia Universidad Católica de Chile

```text
Motivo editorial: documento → rede → lista. Não é subgrafo RDF nem evidência de uma execução. Título e autoria ocupam a hierarquia principal; não há código ou taxa neste motivo.
```

## Tela 02 — Da descrição ao serviço de referência

Descrição do projeto → serviço do catálogo SINAPI

Exemplo: tubo para esgoto · dimensão nominal 100 mm

O alvo é um serviço de fornecimento e instalação, não só o material [CAIXA, 2023].

SINAPI: Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017].

MATERIAL

SERVIÇO DE REFERÊNCIA · Fornecimento + instalação

```text
Contraste ilustrativo: tubo isolado grande à esquerda → catálogo SINAPI → contexto de instalação ligado a ponto de coleta à direita. Não há abraçadeiras, bases ou suportes no cartão do serviço. Dimensão nominal de 100 mm escrita, sem cota de comprimento. O alvo é fornecimento e instalação, não a lista de todos os objetos contextuais desenhados [CAIXA, 2023].
```

## Tela 03 — O mesmo tubo, condições diferentes

Ramal: trecho horizontal dos pontos de coleta · serviço 89714 [CAIXA, 2023].

Prumada: encaminhamento vertical · serviço 89800 [CAIXA, 2023].

Subcoletor aéreo: recebe o esgoto dos tubos de queda antes da tubulação enterrada · serviço 89848 [CAIXA, 2023].

A descrição não informa a posição de instalação.

Esquema didático, sem escala; códigos de serviços de fornecimento e instalação, não do tubo isolado.

Solo · Tubulação enterrada

```text
Corte didático sem escala: coleta → ramal horizontal (89714) → queda vertical/prumada (89800) → subcoletor aéreo (89848) → tubulação enterrada. Subcoletor permanece acima do solo. Chamadas estão ligadas aos trechos correspondentes; setas acompanham esgoto, sem linha de ventilação desenhada. São códigos de serviços de fornecimento e instalação [CAIXA, 2023].
```

## Tela 04 — A ontologia organiza o que será consultado

Esquema: tipos de entidade e propriedades

Serviço SINAPI → COMPONENTE → Componente original

Serviço SINAPI → pertenceAoCaderno → Caderno técnico

Serviço SINAPI → predicado do atributo → Valor de atributo

Componente original → normalizadoComo → Família normalizada

TBox: terminologia · ABox: asserções sobre instâncias [Herman, 2005].

Projeção das relações implementadas; não representa axiomas de domínio, alcance ou cardinalidade.

```text
Projeção esquemática de relações implementadas: Serviço SINAPI —COMPONENTE→ Componente original; Serviço SINAPI —pertenceAoCaderno→ Caderno técnico; Serviço SINAPI —predicado do atributo→ Valor de atributo; Componente original —normalizadoComo→ Família normalizada. Não são arestas entre classes OWL nem axiomas de domínio/alcance/cardinalidade. Distinção terminológica TBox/ABox explicitada no crédito local [Herman, 2005].
```

## Tela 05 — Da documentação ao grafo

Composição 89714 · caderno de esgoto · página 20 [CAIXA, 2023].

Caminho ativo: componente instalado em ramal → 100 MM [CAIXA, 2023].

Leitura multimodal → caminhos reunidos → associação de código e origem

Organização e normalização → entidades e relações

Proveniência não garante extração documental perfeita.

Árvore adaptada de CAIXA, 2023 · p.20

Resumo do registro · Relações conceituais; rótulos abreviados

```text
Painéis em sequência: Documento → Caminho estruturado → Código e origem → Resumo do registro. Árvore adaptada, não fac-símile: TUBO PVC SÉRIE NORMAL INSTALADO EM RAMAL com alternativas 40 MM, 50 MM, 75 MM e 100 MM; somente 100 MM é caminho ativo preto. Registro intermediário conserva componente original → 100 MM, código 89714, caderno de esgoto, página 20 e fonte CAIXA 2023. A rede final resume serviço 89714 → componente/dimensão nominal/código/origem; os rótulos são conceituais e origem agrega documento/página/fonte, sem declarar um predicado RDF implementado. Não existe nó extra MATERIAL extraído [CAIXA, 2023].
```

## Tela 06 — Um serviço concreto no grafo

Serviço 89714 → COMPONENTE → tubo instalado em ramal

Serviço 89714 → pertenceAoCaderno → caderno de esgoto

Serviço 89714 → DIMENSAO_NOMINAL → recurso 100 MM

Componente original → normalizadoComo → família TUBO

RDF: sujeito · predicado · objeto [W3C, 2014].

Expansão da família: navegação inversa até os componentes originais

Subgrafo selecionado; identificadores e rótulos abreviados para apresentação.

INSTÂNCIA · ServicoSinapi

código literal: “89714”

relação · navegação

```text
O recurso do serviço 89714 é instância de ServicoSinapi, distinto do código literal 89714. Arestas sólidas: serviço —COMPONENTE→ componente original tubo instalado em ramal; serviço —pertenceAoCaderno→ caderno de esgoto; serviço —DIMENSAO_NOMINAL→ recurso 100 MM; original —normalizadoComo→ família TUBO. A curva azul tracejada retorna de TUBO ao original como navegação inversa, não como propriedade RDF nova. A legenda diferencia relação sólida de navegação tracejada. RDF é sujeito/predicado/objeto [W3C, 2014].
```

## Tela 07 — Interpretar, consultar, selecionar

INTERPRETAR · categoria → grupo funcional → caderno → componente → atributos

Exemplo didático

Categoria: instalações hidrossanitárias

Grupo funcional: esgoto

Caderno: caderno de esgoto

Componente normalizado: TUBO

Dimensão nominal: 100 MM

CONSULTAR · expandir originais → filtrar ramo → pontuar coincidências

Reunir → remover códigos duplicados → ordenar por pontuação decrescente → até k candidatos

Coincidências de atributos somam pontos; não exigimos que todos coincidam.

Excerto didático, não retorno observado

89714 (ramal)

89800 (prumada)

89848 (subcoletor aéreo)

SELECIONAR

PEDIDO: ATÉ 3 CÓDIGOS DA LISTA

Instruir a copiar códigos não garante, sozinho, sua validade.

Categoria: instalações hidrossanitárias

Grupo funcional: esgoto

Caderno: caderno de esgoto

Componente normalizado: TUBO

Dimensão nominal: 100 MM

Descrição: tubo para esgoto, dimensão nominal 100 mm

Excerto didático, não retorno observado [CAIXA, 2023].

89714 (ramal) · 89800 (prumada) · 89848 (subcoletor aéreo) [CAIXA, 2023].

```text
Três macrozonas ligadas: INTERPRETAR → CONSULTAR → SELECIONAR. A interpretação fornece cinco campos; o exemplo está marcado como didático. Pequeno fluxo sob Operações: família TUBO → navegação inversa → componentes originais → consulta de serviços. Não é rede RDF nem aresta família → dimensão. A lista com 89714/89800/89848 é excerto didático explicitamente não observado, com crédito CAIXA local. A pontuação por coincidências não exige todas; há deduplicação, ordem decrescente e corte até k. A saída mostrada é PEDIDO: ATÉ 3 CÓDIGOS DA LISTA, não código selecionado ou garantia. Sem escores ou confiança inventados [CAIXA, 2023].
```

## Tela 08 — Duas rotas, uma regra de acerto

Proposta: interpretação em etapas → consulta ao grafo → seleção pelo modelo

Comparador híbrido: vetores por similaridade [Qwen3-Embedding] + termos ponderados [FastEmbed 0.8.0] → fusão POR posições [Qdrant, s.d.] → seleção pelo modelo

354 descrições com referência não vazia · 3 projetos · catálogo do recorte: 3.174 serviços

GPT-5.4 nano · Gemini 3.1 Flash Lite · k = 5, 10 ou 15 candidatos

Hit@3: ao menos um código aceitável entre até 3 saídas

Métrica de presença de um alvo, não de correção de todas as saídas.

Categoria → Grupo funcional → Caderno → Componente → Atributos

EXEMPLO DIDÁTICO · Alvo: A · Saídas: A, B, C · A aceitável

```text
A entrada Descrição alimenta duas pistas. Proposta: decisões categoria → grupo funcional → caderno → componente → atributos, depois consulta ao grafo e seleção pelo modelo. Comparador: vetores por similaridade [Qwen3-Embedding] e termos ponderados [FastEmbed 0.8.0] convergem à fusão POR posições [Qdrant, s.d.], depois seleção pelo modelo. As pistas terminam em até 3 códigos; ícones de rede e listas são esquemáticos, não dados observados. O contrato distingue 354 descrições de 3.174 serviços. Exemplo explicitamente didático: referência A, saídas A/B/C, apenas A marcado aceitável; ilustra um acerto existencial, não correção de todas as saídas.
```

## Tela 09 — Hit@3 maior nos seis pares observados

N = 354 descrições por condição · até 3 códigos finais

Proposta com grafo · Comparador híbrido

Gemini · k = 15: 96,61% e 342/354 na proposta; 82,49% e 292/354 no comparador híbrido.

+14,12 pontos percentuais · Mesmos modelo, k e conjunto.

Comparação descritiva de sistemas completos; não isola o efeito causal da ontologia.

```text
Gráfico de barras horizontais pareadas: Hit@3 em %, eixo comum 0–100; teal = proposta com grafo, azul = comparador híbrido. N = 354 por condição, até 3 saídas. Valores grafo/híbrido: GPT-5.4 nano, k5 = 86,72/61,86; k10 = 87,85/71,47; k15 = 87,85/77,12. Gemini 3.1 Flash Lite, k5 = 95,20/62,43; k10 = 96,33/72,60; k15 = 96,61/82,49. Origem x = 240; largura de 100% = 870 pixels; cada barra = 870 × taxa / 100. Destaque Gemini k15: 342/354 contra 292/354, com 14,12 pontos percentuais. Doze valores e seis pares preservados, sem intervalo, significância ou efeito causal inventados. O PNG nativo é idêntico ao PNG determinístico verificado.
```

## Tela 10 — Contrapartida e alcance

2,64× · tokens médios atribuídos por descrição: proposta / híbrido

Mesma condição: Gemini 3.1 Flash Lite · k = 15 · N = 354

Não é medida de preço nem de latência.

Referências não vazias · duas classes de instalações

Anotação assistida, conferida por engenheiro civil; sem segundo anotador independente documentado

Não avaliamos aqui a rejeição dos casos sem referência.

```text
Destaque textual 2,64× com denominador explícito proposta/híbrido: tokens médios atribuídos por descrição. Mesma condição Gemini 3.1 Flash Lite, k = 15 e N = 354. Duas filas de blocos removidas; não há barras ou pictogramas contáveis sugerindo outra proporção. Ícones de documento, duas classes e anotação são contextuais, não preços, relógios, chamadas ou certificação independente. Limites legíveis: referências não vazias, duas classes, anotação assistida conferida por engenheiro civil sem segundo anotador independente documentado, rejeição não avaliada.
```

## Tela 11 — Representação explícita, uso operacional, evidência

Representação: serviços, documentos, componentes e características conectados

Método: interpretar → consultar → selecionar

No recorte avaliado: Hit@3 maior nos seis pares, com mais tokens na condição destacada

Obrigado. Perguntas?

Renato Ramos · Renato Fileto — UFSC

Diego Calvetti — Pontificia Universidad Católica de Chile

```text
Síntese em três zonas: representação documental e relações; documento → grafo → lista para o método; seis pares simbólicos para os seis pares avaliados, sem escala quantitativa. Ícones são motivos editoriais, não afirmação de armazenamento em nuvem, execução observada ou taxa adicional. O texto limita Hit@3 e consumo ao recorte e à condição já apresentados. Fecho Obrigado. Perguntas? e afiliações UFSC/PUC Chile preservados.
```
