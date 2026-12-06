# Revalidação localizada — telas 1–21, delta v2

Estado: **exame do delta concluído; sem aprovação científica/global; PDF pendente**.

Revisor: `/root/html_article_coverage`, sem autoria das correções. Arquivos de conteúdo, registro canônico eGit não foram alterados.

## Versões e cobertura

O primeiro lote examinou individualmente os PNG 4/5/7/10/11/12/14/16/18/20 da build de45 telas, recibo `COMPLETED` em `2026-10-18T01:53:01.654Z`. Fontes e imagens foram congeladas antes do exame. O [JSON](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/revisao-delta-01-21-v2.json) contém **120 pares**,101 PASS / 1 FAIL / 10 UNKNOWN / 8 NA, mais 17 conexões bilaterais. Catálogo SHA-256: `7bd23eed9972cd2f6ea601a49b005474aee532562fafef6e222c04194a3bafac`.

O único FAILdesse lote foi uma nova colisão da 5. O coordenador corrigiu-a; a rechecagem separada de `2026-10-18T01:58:50.283Z` está preservada no adendo, sem apagar o histórico.

**T01 continua UNKNOWN:** nenhuma página PDF foi examinada nesta rodada. Canvas 1600×900, browsercheck ou contagem do PDF não provam composição pareada.

Foram relidos skill slides/catálogo/protocolo/design/runtime e skill científica/recursos obrigatórios/perfil. Público desta revisão: congresso de Computação, sem pressupor domínio de Engenharia Civil. Artigo e mecanismos foram confrontados com código/TTL e registros primários; não usei README como fonte de verdade. Não foi executado gate científico integral nem aprovado texto da dissertação.

## Matriz da primeira baseline

P=PASS,F=FAIL,U=UNKNOWN,N=NA. A coluna V04da 5é histórica e está substituída apenas no adendo correspondente.

|Tela|T01|T02|T03|V01|V02|V03|V04|V05|C01|C02|C03|C04|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|4|U|P|P|P|P|P|P|P|P|P|P|N|
|5|U|P|P|P|P|P|F|P|P|P|P|N|
|7|U|P|P|P|P|P|P|P|P|P|P|N|
|10|U|P|P|P|P|P|P|P|P|P|P|N|
|11|U|P|P|P|P|P|P|P|P|P|P|N|
|12|U|P|P|P|P|P|P|P|P|P|P|N|
|14|U|P|P|P|P|P|P|P|P|P|P|N|
|16|U|P|P|P|P|P|P|P|P|P|P|P|
|18|U|P|P|P|P|P|P|P|P|P|P|N|
|20|U|P|P|P|P|P|P|P|P|P|P|P|

## Exame por tela

### 4 — O alvo é um serviço, não apenas um material

Definição de SINAPI em24px, com conteúdo/atribuição preservados. Aumentar o texto não cortou o tubo/painel ou o crédito. A oposição material/serviço continua explícita.

PNG SHA-256: `a5cdcaa64e27d2c5c72c2b9e749651ba64d803771b26e7444d41eb576e1330a6`. Todas as decisões dos 12 critérios e evidências específicas estão no JSON.

### 5 — O mesmo tubo, condições diferentes

Solo deslocado com fundo branco e labels28unidadesSVG(23,3311px efetivos). A primeira renderização corrigiu o problema antigo, mas o fim de 'continuação enterrada' passou a cruzar o tubo final. **V04FAILhistórico**, depois resolvido no adendo abaixo.

PNG SHA-256: `70221eb75588f0feb766a2c5abfda 57e448007273c4ef2b25134560f1651362a`. Todas as decisões dos 12 critérios e evidências específicas estão no JSON.

### 7 — Pergunta e contribuições

Glosa de busca híbrida em24px e remissão23–26 aparecem no slide e na fala. Isso resolve a primeira ocorrência opaca do comparador sem exigir antecipar toda sua teoria.

PNG SHA-256: `344342ec12448bbb52ff0b48939b3692d067dec85283fab980b651c10e141615`. Todas as decisões dos 12 critérios e evidências específicas estão no JSON.

### 10 — Duas camadas conectadas

Somente duas setas verticais, rotuladas e alinhadas às decisões intermediárias/candidatos. Foi removida a sugestão de alimentação autônoma adicional da seleção final. Ordem horizontal preservada.

PNG SHA-256: `4ceea0efe52572981d793a51c9f7b7ff235cd8fb08a4140952efcac4dc4f5141`. Todas as decisões dos 12 critérios e evidências específicas estão no JSON.

### 11 — A ontologia organiza o que será consultado

Predicados25unidadesSVGmedidos em22,6544px efetivos; todos acima de22px. Nós, labels e arestas continuam separados. Direção armazenada original→família preservada.

PNG SHA-256: `ffc64dd929cafd6ee37b89d730c4d173f55cceb33e1f5647de5fcd81fe3cc06f`. Todas as decisões dos 12 critérios e evidências específicas estão no JSON.

### 12 — Um serviço concreto no grafo

DefiniçãoRDF em24px; relações em25px e navegação/literal em22px. Tripla, recurso/literal e navegação inversa continuam distintos e conferem noTTL.

PNG SHA-256: `0e8602bd69815850bf2ac3fcf76d5918714a66d756e56ffc4ccbc39b4a713642`. Todas as decisões dos 12 critérios e evidências específicas estão no JSON.

### 14 — Do caminho extraído às entidades e relações

Ponte mostra caminho em ramal/100MM→duas relações do serviço 89714, com predicados e objetos concretos. Associação do código por página/texto permanece operação separada; exemplo declarado ilustrativo, não nova execução. Fecha a lacuna de reconstrução no nível da apresentação.

PNG SHA-256: `a6c69dffcb5f979e039c533c0568321848d3a98fe5f4f75b43334be6f623e77c`. Todas as decisões dos 12 critérios e evidências específicas estão no JSON.

### 16 — Da linha da planilha à descrição de entrada

Headers Seção/Subseção/Descrição/Item em24px conferem com project_sources[].csv_metadata. Concatenação inclui PVCACESSÓRIOS e todos os campos mostrados. Não impõe ordem universal de colunas nem usa quantidade como evidência.

PNG SHA-256: `8aa5b5e405dbf83e95b0418c8e7192185e668e432571828cc21289fc92cb84fb`. Todas as decisões dos 12 critérios e evidências específicas estão no JSON.

### 18 — Uma família preserva componentes originais distintos

Condição caderno/família→ramificação agora24px, preparando opções porramo da 19. Agrupamento não declara identidade dos originais; navegação inversa não inverte predicado armazenado.

PNG SHA-256: `ceef5a49a477e9c064c0a2e7ed4c8ff8edb175152d2bdaa02e670791b900e28a`. Todas as decisões dos 12 critérios e evidências específicas estão no JSON.

### 20 — Filtros estruturais e coincidências não são a mesma coisa

Pedido100MM e serviços sintéticos A100MM/B75MM/C40MM permitem recalcular1/0/0. Fala distingue sort interno eglobal; caption24px inclui score, pares coincidentes, ordem do ramo, código e descrição. Não se transforma atributoopcional em filtroobrigatório.

PNG SHA-256: `e856473da74bfd2aff432e9012e24f632bda 19c8d40a91927f997864e1d69dfc`. Todas as decisões dos 12 critérios e evidências específicas estão no JSON.

## 20 — recálculo e desempate

Pedido sintético: `DIMENSAO_NOMINAL=100 MM`. Um predicado solicitado e um valor por serviço:

| Serviço sintético | Valor | Predicados distintos coincidentes | Escore |
| --- | --- | --- | --- |
| A | 100 MM | DIMENSAO_NOMINAL | 1 |
| B | 75 MM | nenhum | 0 |
| C | 40 MM | nenhum | 0 |

Não são candidatos observados nem novo resultado experimental. A regra foi confrontada com [graphdb_store.py](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/graphdb_store.py:518): `COUNT(DISTINCT...)` em `OPTIONAL`, com zero permitido. Ordenação interna ao final da consulta: `(-score,codigo_sinapi,descricao)`.

Ordenação global em [_dedupe_service_candidates](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:1284):

```text
(-score,
 -len(matched_attributes),
 branch_order_by_code.get(codigo_sinapi, 0),
 codigo_sinapi,
 descricao)
```

A fala agora distingue as duas ordens e o corte global. A primeira ramificação associada ao código é preservada na construção do mapa em [pipeline.py](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:2563). Isso explica o desempate, não garante compatibilidade técnica integral.

## 14/16 — fontes concretas

A imagem-fonte image-0005.jpg foi novamente aberta: raiz em ramal, alternativas 40/50/75/100MM,100 MM ativa. O [TTL](/home/rrdls/eqm-code-renato-ramos/src/sinapi_graphdb/kg/sinapi_kg.ttl:181009) contém serviço 89714→COMPONENTE→original em ramal e serviço 89714→DIMENSAO_NOMINAL→recurso 100 MM, além de página 20/imagem/código. A folha não identifica sozinha o código; o novo slide/fala preserva associação via composição.

Na 16, foram reabertos os campos [JSON 0523](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/results/consolidated-gemini-3.1-flash-lite-chain-kg-graphdb-consolidated-spreadsheet-fgtop3-cadtop3-ctop3-distop3-reasoning-low-k15/consolidated-spreadsheet-chunk-0523.json:24): `project_sources[0].csv_metadata` e `[1].csv_metadata`, com `descricao=Tubo PVC ponta-bolsa c/ virola`, `item=100 mm - 4"` e Texto completo. Os cabeçalhos/valores atuais coincidem.

Hashes das fontes primárias e das composições estão no JSON. Fontes externas foram consultadas localmente nos limites de excerto/resumo já identificados; não foi certificada ausência atual de erratas/retrações.

## Conexões

Foram examinadas bilateralmente 17 fronteiras, pelos textos/falas atuais e pelas fontes aplicáveis, sem reapresentar isso como revisão visual integral dos vizinhos:

- **3→4 (Especificação):** Do orçamento geral ao subproblema de identificar serviço, não preço ou material isolado; ressalva de não gerar orçamento completo preservada.
- **4→5 (Exemplo e discriminação):** Serviço fornecimento/instalação ganha condições ramal/prumada/subcoletor;PVCsérie normal100mmpermanece comum, sem inferir posição da entrada.
- **5→6 (Abstração da tarefa):** Diferenças de serviço explicam múltiplas entidades compatíveis; vinculação a códigos não vira classificação simples.
- **6→7 (Pergunta):** Alvo/saída preparados antes da comparação; glosa de híbrida e remissão tornam comparador acessível.
- **7→8 (Posicionamento):** Contribuições passam a trabalhos de classificação/extração sem declarar que todo estudo se limita aclassificar; não vira prova de superioridade.
- **9→10 (Mudança ao próprio método):** Comparação de tarefas termina e arquitetura própria apresenta duas camadas; não se transfere resultado ou arquitetura de terceiros.
- **10→11 (Detalhamento da representação):** Duas interfaces doKG dão lugar a tipos/propriedades que sustentam as consultas; projeção do esquema não é raciocinador integral.
- **11→12 (Instanciação):** Esquema tipado recebe serviço 89714;direções mantidas;RDF/triplae literal explicados antes de depender da representação.
- **12→13 (Proveniência documental):** Subgrafo concreto remete ao componente/dimensão e à árvore da composição, sem afirmar leitura correta garantida.
- **13→14 (Transformação trabalhada):** Raiz em ramal e folha100MMviram duas relações específicas com89714; código é associado via composição/página, não inferido da folha.
- **14→15 (Universo):** Depois do exemplo de materialização, contagens descrevem recorte publicado, não qualidade integral de extração nem versão atual doTTL.
- **15→16 (Uso da representação):** Recorte definido antes de acompanhar entrada de planilha; todos os campos do exemplo estão preservados, sem quantidade como evidência.
- **16→17 (Roteamento):** Entrada concatenada torna-se descrição+opções para cada decisão; rótulos da família/contexto não substituem código final.
- **17→18 (Expansão):** Depois de classe/grupo/documento, família permite navegação aos originais; diferenças deinstalação continuam preservadas.
- **18→19 (Contextualização dos atributos):** Par caderno/família define o ramo que fornece as opções; a regra agora24pxse conecta diretamente a 'opções do ramo' na19.
- **19→20 (Pontuação):** Par de dimensão100MMproduz coincidência de um predicado:microexemplo1/0/0explica ordenação, não filtro obrigatório de todos os atributos.
- **20→21 (Seleção e fronteira de validação):** Lista atékpassa ao modelo com saídaK=3; ordem/corte não passam a comprovar pertencimento ou validade semântica. Avisos21continuam distinguindo proposta/baseline.

A nova ponte 14 não converte proveniência em garantia, a 16 não perde campo, a 18 prepara o ramo da 19, e o exemplo 20 usa o mesmo predicado de dimensão em vez de fabricar um segundo atributo. A 21 continua distinguindo pedido de cópia e conferência efetiva de pertencimento. Não foi aprovado G02 do conjunto45 telas.

## Adendo — rechecagem da 5 após correção

Nova baseline: `COMPLETED / ACCEPTANCE_TEST`, `2026-10-18T01:58:50.283Z`,45 telas. PNG 5 SHA-256: `4f37cad8d12b383ec67dcb8e0436b82417e66d0a2f50aa1549f5bb9f23e5ddf8`. Recibo SHA-256: `dec65f6f5922425db35a5540f1ea646694e904021ac44946ee220d9765581898`.

A imagem foi aberta novamente. O rótulo mudou de x435 para x340, mantendo 28 unidades SVG / 23,3311 px efetivos. O fim da tinta passa de ≈711,78 para ≈616,78 unidades SVG, antes da envoltória do tubo em x658,5: folga aproximada 41,72 unidades SVG. Os pixels mostram separação, sem corte, colisão com solo ou mudança do sentido aéreo/enterrado.

Rechecados **T02, V02, V04, V05: PASS**, com evidências da nova versão. Isso substitui apenas oFAIL V04da 5e os critérios locais indicados; não aprova alterações deCSS/JSON fora desse deslocamento, outras telas da build posterior ou PDF.

## Limites e continuação

A revisão é diagnóstico independente localizado, não revisão por pares, garantia contra plágio ou aprovação científica integral. Não há duração avaliada: o usuário retirou o limite. Fontes/números experimentais originais não foram alterados.

Próximo passo: receber o PDF de 45 páginas, conferir a versão de fonte, abrir as páginas correspondentes e confrontar composição real; integrar com os demais pareceres e gate canônico. Não trocar UNKNOWN por PASS com base em recibo técnico sozinho. Mudanças posteriores invalidam as verificações afetadas. Nenhum commit.

