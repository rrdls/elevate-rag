# Revisão do delta — slides 24–26, 29 e 38

Revisor: `/root/html_method_evidence`. Versão:45 telas. Parecer diagnóstico localizado, **não aprovação da apresentação**.

Foram reinspecionadas as cinco telas, suas falas, componentes, fontes primárias locais e mecanismos no código. Não reaproveitei os estados do parecer anterior por renumeração. O [registro JSON](revisao-delta-24-38-v2.json) contém23 proposições,27 testes localizados, definições, âncoras, hashes, cálculos e histórico.

## Resultado

Os reparos científicos de cosseno, representação esparsa, parcela documental, delimitação dos pós-controles e legenda do trace estão sustentados nos testes executados. Dois defeitos visuais encontrados nesta rodada foram corrigidos e reconferidos: condição não nula em corpo 24 px no slide 24 e parâmetros do exemplo em24px no 25. A fala 25também passou a explicitar a soma das contribuições lexicais.

Não há `FAIL` localizado aberto nesses27 testes. Isso não equivale a aprovação integral da prosa, do PDF ou do deck. O PDF 45ficou disponível após esta revisão e será inspecionado em pacote separado.

## Versões examinadas

O recibo final de navegador tem estado `COMPLETED`, modo `ACCEPTANCE_TEST`,45 telas e data 18/10/2026, 02:01:27 UTC. Não registra erro, acesso externo, falha de recurso ou overflow. As cinco notas foram verificadas na interface contra os hashes canônicos. Isso é evidência técnica, não aprovação científica.

Snapshots iniciais em `/tmp/eniac-delta45-audit.T6kppF/`; regressão visual em `/tmp/eniac-delta45-regressao.BeLOxV/`; conjunto final em `/tmp/eniac-delta45-final.TBBpAD/`. Os caminhos e hashes dos componentes, CSS, roteiro, compilados, recibo e pixels estão no JSON.

As imagens 24/25foram reabertas após os reparos; seus bytes coincidem com os arquivos finais. As imagens 26/29/38foram abertas nesta rodada 45 e seus bytes permaneceram iguais no conjunto final. A nova frase da fala 25foi lida depois da alteração, sem inferir sua correção pela identidade dos pixels.

## Exame por tela

### Slide 24 — Texto, embeddings e similaridade

`PASS` localizado em F12/F16/S02/C02: embedding é definido, o codificador tem papel identificável, e cosseno, produto interno e norma estão explicados na tela/fala. A fórmula foi confrontada com a equação 24 e as definições adjacentes de [Manning](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/ir-passagens-identificadas.txt:106); a representação produzida pelo codificador foi confrontada com [Qwen3](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/qwen.txt:9).

Recalculei os vetores estipulados: normas 1/1, produto interno 0,8 e cosseno 0,8. A condição de não nulidade reaparece no corpo 24 px. O texto diz expressamente que não são saídas medidas do codificador; não se atribui certificação técnica ao escore.

`PASS` visual localizado: os painéis, a fórmula, a norma, a conta e a faixa final não se encobrem. O ponto entre as atribuições u/v foi substituído por separador não multiplicativo. Os captions 18 px são crédito/proveniência ou repetição, não a única definição das operações.

### Slide 25 — Busca lexical: dos termos aos pesos

`PASS` localizado em F12/F16/S02/O02/O04/O06: a forma completa (1,1,1,0) é ligada aos índices presentes [0,1,2] e aos valores [1,1,1]. O exemplo é de frequência simples; não é chamado de hash real ou peso BM25 observado.

A parcela documental foi conferida em [`_term_frequency`](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed.txt:145). O parâmetro `a` renomeia `self.k`, evitando confusão com o limite de candidatos. Para `L=L₀` e `a=1,2`, uma ocorrência resulta em 1 e duas em 1,375. A consulta usa IDs únicos e pesos unitários em [`query_embed`](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed.txt:177).

A nova fala fecha a operação de pontuação: somam-se contribuições dos termos coincidentes, multiplicando a parcela documental pelo fator do servidor conforme a fórmula documentada. Essa operação está no [cabeçalho primário](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed.txt:9). Mantém-se a distinção entre contrato documentado e ativação histórica não comprovada; o [construtor local](../../../src/sinapi/qdrant_simple.py:134) não declara o modificador.

`PASS` visual após regressão: a condição central `a=1,2 · L=L₀` agora tem 24 px, medidos em sessão própria de navegador; fórmula 26 px, parâmetros/índices 24 px e valores 25 px. Os dois painéis e o rodapé permanecem separados. O pequeno crédito e a observação que repete a saturação não foram usados para dispensar tamanho dos parâmetros centrais.

### Slide 26 — Combinar posições, depois desambiguar

A fonte [Cormack](../../../dissertacao-nova-versao-template-ufsc/validacao/referencial/fontes/rrf.txt:39) foi reaberta e a conta foi refeita: B=0,03252247488; A=0,03226645850; C=0,03200204813. A ordem B > A > C e os arredondamentos conferem. A constante 60 é declaradamente didática, não configuração histórica atribuída ao servidor.

Reexaminei o [invólucro](../../../src/sinapi/qdrant_simple.py:350) e a [integração inspecionada](../../../dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/langchain-qdrant.txt:6): duas recuperações, fusão por posições, deduplicação e corte. A soma lexical da tela 25 não foi confundida com soma de cosseno e escore lexical.

`PASS` visual localizado: direções esquerda→direita, listas, fórmula 28 px e constante 24 px estão legíveis e sem colisão. Valores auxiliares 18 px apenas detalham a ordem já mostrada pelos rótulos grandes.

### Slide 29 — O protocolo distingue k de K

`PASS` na nova delimitação: mesmo limite e núcleo de instruções não são apresentados como pós-controles idênticos. A fala retoma explicitamente a tela 21. Reabri o [corte da proposta](../../../src/chain_kg/pipeline.py:404)e a [validação/deduplicação do comparador](../../../src/semantic_baseline/pipeline.py:181).

Os cartões distinguem candidatos `k=5/10/15` e até três saídas finais. O prefixo reutilizado não é contado como trabalho físico independente somável três vezes. O [artigo](../../../artefatos-artigo/template-latex/sbc-template.tex:140) e o [código](../../../src/chain_kg/pipeline.py:3320) sustentam essa delimitação; não houve novo experimento neste pacote.

`PASS` visual localizado: corpo 26 px, retomada 28 px e caption de fronteira 18 px, com explicação completa já presente na fala/tela 21; não há corte ou colisão observado.

### Slide 38 — O trace ajuda a localizar onde o alvo se perde

`PASS` em O02/O06/C02/C03: a legenda define os círculos como alvos aceitáveis hipotéticos; a mudança para contorno ocorre em Recuperação e corte, não diretamente em Atributos. A fala esclarece que podem restar serviços não aceitáveis na lista, e não alega um erro observado.

A figura agora é compatível com a [pontuação suave](../../../src/chain_kg/graphdb_store.py:529) e a [ordenação/corte](../../../src/chain_kg/pipeline.py:1284). O limite da última consulta expandida foi reconferido no [laço de recuperação](../../../src/chain_kg/pipeline.py:2520). Isso não revela raciocínio interno nem prova causa de falha.

`PASS` visual localizado: nós 26 px, legenda 23 px — acima do mínimo 22 px para rótulo de diagrama — e setas sem atravessar os rótulos. O caption 18 px é limitação adicional, não substitui a nova legenda semântica.

## Integridade, limites e próximo pacote

As contas de cosseno, pesos e RRF foram refeitas. Os pares de contraste calculados têm mínimo 4,7565:1; a inspeção não depende só da cor. O scan científico temporário final retornou `NEEDS_REVIEW`,341 unidades e 7 alertas, sem falhas automáticas. Esse estado não foi convertido em aprovação; o registro canônico e seu gate continuam com a coordenação.

Permanecem `UNKNOWN` aqui: inspeção do PDF 45, configuração histórica integral não comprovada e aprovação científica/visual integral da apresentação. Não há download necessário ao usuário para os testes realizados. O próximo pacote examinará páginas 22–40 do PDF 45; seus resultados ficarão em parecer próprio, sem alterar o app ou estes registros.
