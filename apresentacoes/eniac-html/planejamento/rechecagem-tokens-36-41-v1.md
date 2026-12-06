# Rechecagem de tokens — telas 36/41, v1

Resultado localizado: **C02 PASS nas telas 36 e 41; três conexões reexaminadas sem falha.** Os dois FAIL anteriores de preparação estão resolvidos na versão v6 examinada. Não é aprovação global de F21, do gate científico ou da apresentação.

Revisor: `/root/html_method_evidence`. Data: 2026-10-18T04:08:17.465353+00:00. Skills científica e HTML aplicadas; público de Computação sem Engenharia Civil pressuposta. O parecer 32–45 v1 foi preservado, com seus hashes anteriores conferidos.

## Versão

- master: [ROTEIRO-MESTRE.md](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/ROTEIRO-MESTRE.md), SHA `9cf1ca2965d9ef680d451ffe10e2f8ad6d8b47aca75fcb604df40b89217ff972`.
- deck: [deck.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/src/content/deck.json), SHA `aa7a00998e8d35db8262704db0706257c047ecd3d071a947d8c06575f4ac092e`.
- compound: [material-composto-v6.md](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/cientifica/material-composto-v6.md), SHA `e36182004d9705554465b77a5a561045c610952c2a01d1c1c7bf1e8663c35c31`.
- manifest: [manifest-v6.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/cientifica/manifest-v6.json), SHA `23b1ab175224c7e85afc39114acc24837201b82596325bd842fa002281f52356`.
- inventory: [slides-inventory-v4.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/slides-inventory-v4.json), SHA `12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc`.
- pdf: [exportacao-draft.pdf](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/exportacao-draft.pdf), SHA `bd95efaa3ba019b286b6354d3090a5448309a8f4e01607906e38b1ccea34ae88`.
- catalog: [review-criteria.json](/home/rrdls/eqm-code-renato-ramos/.agents/skills/create-html-slides/references/review-criteria.json), SHA `7bd23eed9972cd2f6ea601a49b005474aee532562fafef6e222c04194a3bafac`.
- previous_md: [revisao-semantica-32-45-v1.md](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/revisao-semantica-32-45-v1.md), SHA `a594428a74e12b2a1c4d2b1c442e1013ac6aebebddc99164f1b0329ca355d1f3`.
- previous_json: [revisao-semantica-32-45-v1.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/revisao-semantica-32-45-v1.json), SHA `061526eb78413c55046768f07bbb5a536a76c733e1837aa7b61c2f6eb2a81729`.
- preparation: [preparacao-reparo-tokens-v1.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/preparacao-reparo-tokens-v1.json), SHA `f8a7470c8dfab6a995f7b8aaa885de893d63c31a8b115b5d736f74d1b0830c88`.
- pipeline: [pipeline.py](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py), SHA `0bae46d982ba579bdf60a548de5b9fd21dd7e6b890965095929f14f3fb0d16f8`.
- baseline: [pipeline.py](/home/rrdls/eqm-code-renato-ramos/src/semantic_baseline/pipeline.py), SHA `515ccccd36c7e57d5134da788c3ab36e4b91377c145d76f29c3201948c91c2cb`.
- evaluator: [evaluator.py](/home/rrdls/eqm-code-renato-ramos/src/evaluation_kg/evaluator.py), SHA `f3f70757b1292190bc03bb7ad42a3dedfd9f3102ba113cf10092f01c09135a59`.

## O que foi corrigido e efetivamente conferido

A fala 36 começa agora por:

> Token é uma unidade de texto processada pelo modelo e pode ser apenas parte de uma palavra (Google, Gemini API, s.d.).

Reabri diretamente a [documentação primária Google](https://ai.google.dev/gemini-api/docs/tokens), abertura e seção **About tokens**: o texto sustenta granularidade de processamento e divisão de palavras longas. A citação está na própria frase; a referência completa aparece na tela 45, com título, produto, URL e **s.d.**, sem inventar publicação no ano de acesso. A documentação atual é usada somente para o conceito, não para provar tokenizador, modelo ou faturamento históricos.

A frase seguinte explica a medida própria:

> Nesta tabela, usamos os totais de tokens registrados nos metadados de uso das chamadas de LLM atribuídas ao caminho completo e calculamos a média por descrição.

Confrontei-a com o coletor real: `pipeline.py:91–156` recebe contadores dos metadados; `:177–215` soma chamadas com uso; `evaluator.py:858–909` calcula média sobre descrições com totais. A redação integrada usa **totais registrados**, não redefine universalmente todas as categorias do provedor como uma soma nova.

O teste puro da função real conserva um total informado de 300 mesmo quando entrada+saída=150; sem total informado, retorna 150. Não soma reasoning novamente. Na recontagem delimitada, as doze condições tinham 354 descrições com totais, sem chamada registrada sem uso nem divergência entre total do registro e soma de suas chamadas. Nenhum modelo/servidor foi invocado.

Também foi conferida a frase nova do prefixo:

> As etapas comuns aos valores de k são atribuídas a cada caminho; somar essas condições como execuções físicas independentes mudaria a medida.

A clonagem do coletor em `pipeline.py:218–223,3324–3357,3384–3389` sustenta essa distinção. Não se afirma contagem de toda tentativa física que falhou antes de um retorno `on_llm_end`.

## Julgamentos e conexões

| Unidade/conexão | Estado | Diagnóstico |
| --- | --- | --- |
| S036 / C02 | PASS | Define a unidade antes da leitura dos valores e explica metadados, total atribuído, média por descrição e prefixo. Fonte conceitual e mecanismo próprio estão separados. |
| S041 / C02 | PASS | “Mais tokens” retoma agora a preparação da 36, mantendo recorte e limites. Não precisa repetir a definição no fecho. |
| 35→36 | PASS | O título e “Nesta tabela” anunciam a mudança de F1 em subconjuntos para consumo do caminho completo; não comparam F1 com tokens nem transferem as bases 348/325 à média operacional. |
| 36→37 | PASS | Mudança explícita de consumo para descrição sem código final; N=354 e limites da rejeição continuam visíveis. |
| 36→41 | PASS | Síntese do trade-off já explicado, sem converter token em palavra, preço ou latência, nem somar prefixos compartilhados como execuções físicas independentes. |

As novas proposições e as frases mantidas que dependem delas foram examinadas no JSON. Não houve aprovação apenas por presença da palavra “token” ou por regex.

## Proporcionalidade e limites

A explicação permite reconstruir unidade, fonte do contador, soma, denominador, saída e limites. Não foi necessário inventar tokenização de “PVC” ou “100 MM”, porque o argumento não compara tokenizadores. O exemplo real 0523, consultado como apoio de contabilização, tem 15.130 entrada + 2.029 saída = 17.159 total em seis chamadas; reasoning=730 não é somado novamente. Isso não é segmentação nova nem configuração histórica reconstruída.

Foram abertas as screenshots 35/36/37/41/45 e as páginas PDF 36/41/45 atuais. A definição está no início da fala, antes da leitura da tabela; a entrada Google é identificável na bibliografia renderizada. O exame é da combinação fala+figura prevista por C02, não de um suposto texto novo projetado na 36.

O JSON conserva hashes/localizadores de falas, imagens, fontes, relatórios e código. A consulta direta Google não é apresentada como novo download dos mesmos bytes HTML cujo recibo foi preservado pelo revisor preparatório. A fonte e a citação novas foram confrontadas proporcionalmente, **sem preencher F21 global**.

Somente estes dois pareceres novos foram escritos. Não houve alteração de conteúdo de produção, registro canônico, dados ou Git. Mudanças posteriores exigem reconciliação; os demais critérios não recebem aprovação por consequência.

