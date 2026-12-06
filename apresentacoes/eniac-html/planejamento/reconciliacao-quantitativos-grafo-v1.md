# Reconciliação dos quantitativos do grafo — v1

Estado: **reconciliação parcial; não aprovado integralmente**. Snapshot estável desta frente, consultado em 2026-10-18T03:50:50.246020+00:00. Revisor: `/root/html_article_coverage`.

## Resultado

O histórico reproduz exatamente **3.174 serviços, 35 documentos e 307 grupos normalizados**. A diferença de 306 grupos alcançáveis no JSON-LD atual não demonstra erro do artigo: há um TTL histórico compatível com os 307 publicados. [HGRAPH, HARTICLE_NORMALIZED]

Os **133 tipos e 1.227 valores** também admitem uma reconstrução aritmética exata, mas **não sob a definição técnica de atributos implementada no código consultado**: são 132 predicados/1.215 valores técnicos, mais a relação `pertenceAGrupoFuncional` e os seus 12 recursos de grupo. Essa é uma hipótese documentada de mistura de categorias, **não uma prova do comando original nem um veredito de erro**. [HGRAPH, HSTORE]

| Quantitativo publicado | Recontagem histórica | Juízo localizado |
| --- | --- | --- |
| 3.174 serviços | 3.174 recursos e 3.174 códigos distintos nas classes INHI/INEL | PASS |
| 35 documentos técnicos | 35 destinos distintos dos serviços dessas classes | PASS |
| 307 grupos normalizados | 307 destinos `normalizadoComo` dos 500 componentes originais | PASS |
| 133 tipos de atributos | 132 predicados técnicos; 133 somente incluindo a relação de grupo funcional | UNKNOWN para a definição histórica publicada |
| 1.227 valores de atributos | 1.215 valores técnicos; 1.227 incluindo os 12 recursos de grupo funcional | UNKNOWN para a definição histórica publicada |

Esses julgamentos só cobrem as quantidades e definições indicadas. **C04 integral da tela 15 continua UNKNOWN**; C01, F21, aprovação científica do texto e aprovação do conjunto não decorrem deste parecer. Nenhum número, slide, fonte, código ou dado original foi alterado.

## Contrato e método

A tarefa é uma auditoria numérica restrita, em português, para público de Computação sem Engenharia Civil pressuposta. Foram usadas as skills locais `write-scientific-text` e `create-html-slides`, com seus recursos obrigatórios de critérios, revisão, evidências e atribuição. Os testes pertinentes são população/cardinalidade (F09), identidade da medida (F19), consistência e versões (D02/D06), proveniência/cálculo dos objetos (O03/O04) e C04 do catálogo HTML.

Fontes autorizadas: artigo, código/materialização e registros locais permitidos, inclusive os antigos caminhos recuperáveis pelo Git. **README e outros resumos Markdown não foram usados como prova do mecanismo ou da contagem.** O parecer semântico anterior é apenas baseline de comparação, não substitui a recontagem.

A execução usou `.venv/bin/python` e RDFLib **7.6.0**, sem instalar dependências, alterar o Git, importar grafos em servidor ou executar os experimentos. Os blobs históricos foram lidos em memória por `git show`, analisados como Turtle e contados como conjuntos de termos RDF. O JSON registra scripts efetivamente executados, resultados, hashes e tentativas descartadas.

## Snapshot histórico localizado

1. **19/06/2026, 00:45:26 −03, `4d7721fd35efd2e9b76650467e6dcfde962a4ef1`**: o diff do artigo troca a descrição global por um recorte INHI/INEL com 3.174/35/500/133/1.227. A redação histórica diz que os valores são usados pelos serviços dessas classes. Isso localiza a alegação no histórico, não comprova a consulta que a gerou. [HARTICLE_FIRST]
2. **20/06/2026, 14:30:35 −03, `058b19e8695cec8e49b74b401e05b93e5e1bec98`**: o commit “graphdb updated with the normalized componentes” materializa grupos normalizados no TTL. [HGRAPH, HBUILDER]
3. **20/06/2026, 15:42:54 −03, `3ba9f08bff4e3360d278ee71c48af85b4673fea4`**: o artigo passa a distinguir 500 rótulos originais e 307 grupos normalizados. O TTL desse commit tem **os mesmos bytes** de HGRAPH, conferidos por SHA-256. [HARTICLE_NORMALIZED, HGRAPH]

O TTL é recuperável sem checkout:

```bash
git show 058b19e8695cec8e49b74b401e05b93e5e1bec98:src/chain_kg/generated/sinapi_kg.ttl
```

Identidade: blob Git `c79297fbd0201842b2d0c7630131f37b7f089e89`; SHA-256 `87cb0002edf451ffaa69c608656b7bcb2200b61764cbd176a9fd1c0ea663903d`; 22.610.836 bytes; 259.235 triplas lidas. Esse é o snapshot que reproduz os 307, **não o JSON-LD atual**. [HGRAPH]

Não foi estabelecido um recibo histórico de importação GraphDB contendo esse checksum. A contemporaneidade documental/Git está comprovada; o vínculo estrito com os bytes servidos pelo endpoint experimental permanece UNKNOWN.

## Definições executadas

Seja `S` o conjunto dos recursos tipados `kg:ServicoSinapi` que têm `kg:classeSinapiCodigo` igual a `INHI` ou `INEL`.

- Serviços: cardinalidade de `S`; códigos são conferidos separadamente por `kg:codigoSinapi`.
- Documentos: destinos distintos de `kg:pertenceAoCaderno` a partir de `S`.
- Componentes originais: destinos distintos de `kg:COMPONENTE` a partir de `S`.
- Grupos normalizados: destinos distintos de `kg:normalizadoComo` a partir dos componentes anteriores.
- Pares técnicos: `(p,v)` em que existe `s ∈ S` com `s p v` e `v rdf:type kg:ValorAtributo`. Tipos e valores são as projeções distintas desse conjunto de pares.

Essas definições usam os predicados efetivamente emitidos pelo materializador histórico. `_emit_component_normalization` cria `component_uri kg:normalizadoComo normalized_uri`; `_add_value` tipa valores como `kg:ValorAtributo`. O vínculo de grupo funcional é emitido separadamente, como `servico_uri kg:pertenceAGrupoFuncional group_uri`. [HBUILDER]

A cardinalidade técnica também foi conferida por duas alternativas observáveis no código/grafo: exclusão dos `STRUCTURAL_PREDICATES` extraídos via AST do `kg_store.py` histórico e seleção dos predicados declarados `rdf:Property`. Todas deram **132/1.215** para `S`. A lista de exclusão do KGStore inclui expressamente `pertenceAGrupoFuncional`; a consulta SPARQL histórica também a exclui de atributos. [HSTORE, HGSTORE, HGRAPH]

## Comparação de variantes preservadas

| Variante histórica | Triplas | Serviços em S | Documentos | Componentes originais | Grupos normalizados | Atributos técnicos | Valores técnicos |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| TTL em 4d7721fd, antes da normalização | 256.581 | 3.174 | 35 | 500 | 0 | 132 | 1.215 |
| TTL em 058b19e86 | 259.235 | 3.174 | 35 | 500 | 307 | 132 | 1.215 |
| Variante enriched disponível em 058b19e86 | 251.731 | 3.174 | 35 | 500 | 0 | 132 | 1.215 |

A variante `enriched` examinada não contém grupos funcionais ou normalizados no recorte; seu nome não comprova que fosse a versão mais recente ou a usada nos experimentos. Os totais foram recontados, não inferidos pelo nome. [HENRICH]

## A identidade 133/1.227 e seu limite

No TTL normalizado, os serviços de `S` apontam para **12 recursos distintos de grupo funcional**: cinco de INEL e sete de INHI. Esses objetos são recursos de grupo funcional, não recursos `ValorAtributo`. [HGRAPH]

Se o conjunto de pares técnicos for unido aos pares de `pertenceAGrupoFuncional` usados por `S`, o recálculo retorna:

```text
predicados distintos: 132 + 1 = 133
objetos distintos:  1.215 + 12 = 1.227
```

A igualdade é exata e foi executada, mas não autoriza concluir que essa foi a contagem original. Também não autoriza chamar os 12 grupos de valores técnicos. O script/consulta/recibo original da estatística não foi localizado nas buscas delimitadas registradas no JSON. A hipótese permanece **UNKNOWN quanto à origem histórica**, mesmo sendo numericamente compatível.

Não recomendo substituir os dados publicados por 132/1.215 a partir deste parecer. Essa substituição exigiria resolver a convenção e o estatuto editorial do artigo, não escolher os números que melhor se ajustam a uma leitura atual.

## Armadilhas de população conferidas

**Documentos não equivalem a classes.** Reunir todos os serviços presentes nos mesmos 35 documentos, em vez de filtrar a classe de cada serviço, produz 3.182 serviços, 503 componentes e 1.221 valores técnicos. Entram oito serviços de INES/DROP: 101795, 101796, 101797, 101800, 101801, 101806, 101807 e 101808. Portanto, essa regra não reproduz a população de 3.174. A lista completa dos recursos e classes está no JSON. [HGRAPH]

**Valores possíveis globais não equivalem a valores usados pelo recorte.** Os 132 recursos de atributo possíveis dos componentes de `S` apontam globalmente para 2.337 valores; isso permite incluir valores ligados a serviços de outras classes e não mede os valores efetivamente usados por `S`. [HGRAPH]

**Atual não equivale a histórico.** O baseline do parecer semântico v1 registrou 306 grupos alcançáveis por serviços e 308 grupos associados às classes no JSON-LD atual. Ele não foi reapresentado como recontagem histórica. O snapshot HGRAPH já resolve especificamente a compatibilidade do número 307. O builder atual apenas carrega o JSON-LD canônico e serializa TTL sem inferir ou reescrever os dados; seu validador de round-trip conta tipos globais e equivalência, não certifica por si a convenção da estatística publicada. [PRIOR, BUILDER_CURRENT, ROUNDTRIP_CURRENT]

## Integridade das evidências

| ID | Fonte | SHA-256 |
| --- | --- | --- |
| HGRAPH | TTL normalizado no Git, 058b19e86 | `87cb0002edf451ffaa69c608656b7bcb2200b61764cbd176a9fd1c0ea663903d` |
| HGRAPH_EARLY | TTL no Git, 4d7721fd | `5989b6f6b5b497945657e222c95fd3efd044b790774ae531dc6ce70b12d541c0` |
| HENRICH | enriched no Git, disponível em 058b19e86 | `05669f588a43792a5c7ffd15882dd37e0b15af1c400a9068f8b313e3cf155a42` |
| HBUILDER | Materializador histórico, 058b19e86 | `9a57c1d2e32f96041578e538556659936a8a537f37add7b1c0803e00dbf050e5` |
| HSTORE | KGStore histórico, 058b19e86 | `561e81865912b071e4c2057dda5fb1939f78c3ffacb27369c959eb23e820e4ad` |
| HGSTORE | Consulta GraphDB histórica, 4d7721fd | `db1e273415a6fc898a94168973364111d2864f8d112453d99bbf737caa9de3c5` |
| ARTICLE | Artigo atual, linha 85 | `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d` |
| PRIOR | Parecer semântico v1 preservado | `f955039f714acd181f1029d3c51c1e86e54d5c36cff524b1645f47aa7217ef33` |

Todos os demais blobs, fontes e comandos efetivamente usados constam do JSON acompanhante. Referências H* designam conteúdo primário preservado no Git, não notas de terceiros. Não houve consulta externa nem envio de manuscrito a serviços.

## Pendência e encerramento desta frente

Faltam, para reconciliação integral:

1. O comando/consulta/registro que gerou os 133 tipos e 1.227 valores e explicitou a convenção então adotada.
2. Se for exigida reprodução estrita da execução histórica, um recibo/checksum que vincule o snapshot ao grafo importado no GraphDB experimental.

Não há pedido de download ao usuário: a primeira busca foi feita nos recursos acessíveis. O limite de busca foi respeitado; não se insistiu sem informação nova nem se modificou dado para fazer a conta fechar. A integração pode usar a prova localizada dos três primeiros totais e a hipótese aritmética dos dois últimos, mantendo a pendência explícita.

**Este arquivo e o JSON são novos e estáveis; o parecer semântico v1 anterior permanece intacto.** Não foi executado gate científico integral nem foi declarada aprovação do slide/conjunto.

