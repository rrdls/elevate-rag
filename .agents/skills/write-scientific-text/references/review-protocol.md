# Protocolo de revisão e aceitação

## 1. Contrato e unidade de trabalho

Identificar idioma, área, público, finalidade, operação, material permitido e escopo de certificação. Usar `fragment` para uma frase, trecho, parágrafo ou seção selecionada e `document` somente quando todo o documento entregue estiver sob análise. O inventário pode conter seções dentro de um fragmento: isso não amplia o escopo da declaração final.

O perfil é configuração do projeto, não uma característica fixa da skill. `scan` procura `perfil-escrita.json` nos ancestrais da entrada, do mais próximo para o mais distante; `--profile` seleciona outro arquivo explicitamente. Seus valores preenchem idioma, área, público e pressupostos do leitor, sem preencher finalidade, fontes permitidas ou julgamentos. O manifesto preserva caminho, conteúdo e hash. Sem perfil, preencher o contrato com o contexto efetivo. Para mudar apenas o público desta tarefa, registrar `profile_overrides` com `audience` e `reader_context` completos e aplicar os mesmos valores ao contrato. Não usar essa sobrescrita para relaxar citações nem gravar a mudança como padrão sem pedido.

Um trecho autônomo pode ser compreendido sem uma inserção em material existente. Para um trecho inserido, inspecionar os contextos anterior e posterior e as definições necessárias; declarar quando uma fronteira corresponde realmente ao começo ou fim do documento. Se o usuário proibir uma fonte, preservar a proibição e registrar a dependência não resolvida, em vez de consultá-la.

Revisão não autoriza mudar a pesquisa. Corrigir linguagem mantendo proposições, condições, números e autoria. Se o conteúdo precisar mudar para ficar cientificamente válido, explicar a alteração e sua base; não completar uma evidência inexistente.

## 2. Testes semânticos replicáveis

Aplicar os seguintes procedimentos às unidades e aos critérios pertinentes do catálogo:

**Decomposição de proposições.** Separar cada afirmação, incluindo oração subordinada, comparação, exceção e pressuposto. Classificar sua natureza e registrar de onde vem a autorização para afirmá-la. A lista deve cobrir toda a frase; uma declaração central correta não aprova uma consequência indevida.

**Paráfrase sem acréscimos.** Reescrever a proposição em forma simples, explicitando agente, objeto e condição. Se a paráfrase exigir preencher um detalhe não informado, localizar a lacuna. Se admitir duas paráfrases incompatíveis e plausíveis, resolver a ambiguidade ou delimitar a incerteza.

**Leitura alternativa.** Procurar interpretação diferente para pronomes, quantificadores, negações e expressões abertas. Verificar se a evidência exclui essa interpretação. Precisão significa limitar as interpretações materialmente diferentes; não eliminar incerteza real ou pretender uma garantia matemática sobre linguagem natural.

**Contraexemplo.** Tentar construir um caso compatível com os dados que contradiga a conclusão. Um contraexemplo possível dentro do escopo exige qualificação, premissa adicional verificada ou rejeição da conclusão. Esse teste é especialmente importante para universais, equivalência, causalidade e generalização.

**Reconstrução do argumento.** Para grupos e parágrafos, nomear função dominante, premissas, evidências, inferência e resultado local. Associar cada frase a um papel. Para seções, identificar a informação assumida, o produto que elas entregam e os consumidores posteriores.

**Conexão bilateral.** Para cada transição, indicar origem, destino, entidade retomada e relação lógica. Conferir os dois lados, inclusive escopo e grau de certeza. “Portanto” não cria uma inferência; ausência de conectivo não prova falta de coesão.

**Leitura do público.** Simular um leitor da área acadêmica que não domina o domínio aplicado. Verificar se ele consegue explicar os objetos e o mecanismo sem conhecimento privado. Registrar as definições ou exemplos necessários, em vez de acrescentar uma introdução genérica sem função.

**Teste de preservação.** Em revisão ou tradução, comparar proposição a proposição. Examinar números, negações, condições, modalidades, unidades e atribuições. Melhoria estilística não permite mudar a força da conclusão.

**Regressão.** Toda alteração exige nova inspeção automática e invalida o relatório completo anterior. Rever a unidade alterada, as conexões, os pais e os dependentes. É possível reutilizar raciocínio de uma revisão anterior, mas conferir e registrar novamente na versão atual; não copiar aprovação pelo identificador de unidade.

## 3. Inventário e cobertura

O script cria unidades com identificadores: `F` frase, `H` título, `P` parágrafo, `T` transição, `S` seção, `O` objeto, `G` fragmento e `D` escopo global. Uma frase sem ponto final continua sendo unidade. Os critérios de frase também se aplicam aos títulos, ajustando a função de rótulo: não exigir verbo finito em um título nominal.

O parser reconhece construções comuns de texto, Markdown e fragmentos LaTeX. Não é um compilador nem um analisador linguístico completo. Conferir sua segmentação: abreviaturas, fórmulas, títulos compostos, legendas, listas e conteúdo de tabelas podem exigir uma representação de trabalho mais explícita. Não declarar cobertura integral com base apenas na quantidade de unidades.

Um crédito visível imediatamente após um objeto LaTeX, na forma de uma linha completa `\noindent\textit{Fonte: ...}` ou `\noindent\textit{Source: ...}`, integra o intervalo do objeto. Linhas vazias e comentários excluídos não rompem essa adjacência; prosa intermediária a rompe. O crédito também recebe exame de frase, ligado ao objeto por `role: source_credit`. Esse vínculo permite conferir a atribuição no local publicado, mas não aprova o suporte nem empresta a citação às frases vizinhas. Crédito incompleto ou com prosa adicional fora do invólucro impede a segmentação suportada; outras representações precisam de correspondência explícita e verificação.

Inclusões LaTeX sem conteúdo expandido impedem aceitação. Expandir somente materiais autorizados ou auditar um fragmento explicitamente delimitado. Para manuscritos compostos, conferir as conexões entre arquivos e a correspondência com a renderização. Objetos incluem código e fórmulas; sua aceitação exige examinar o conteúdo, e não apenas o parágrafo externo.

O inventário indica exclusões, como comentários LaTeX e preâmbulo. Confirmar que elas não escondem parte publicada material: título e outras afirmações científicas do preâmbulo precisam de revisão própria ou de representação correspondente no material auditado. Nunca usar a exclusão do parser como dispensa de revisão científica.

## 4. Preenchimento do registro

Executar `scan` para criar o manifesto e o registro inicial. O registro nasce com `UNKNOWN`; não há função para preencher todas as decisões com `PASS`. Cada par unidade–critério precisa ser examinado.

Os campos essenciais são:

- `contract`: operação (`draft`, `revise`, `review` ou `translate`), escopo, idioma, público, disciplina, finalidade e posição (`standalone` ou `embedded`). Para inserção, `before_is_boundary` e `after_is_boundary` são booleanos; quando falsos, fornecer fonte de contexto do lado correspondente.
- `reviewer`: identificador do responsável, tipo (`agent` ou `human`) e independência declarada. O script não comprova a independência do revisor.
- `coverage`: confirmação da segmentação e do material entregue, com justificativa e âncora. Uma quantidade de unidades não substitui essa confirmação.
- `checks`: exatamente um registro por unidade–critério esperado, sem omissões, duplicações ou critérios inventados.
- `risk_reviews`: uma resolução específica por alerta lexical. Um termo apontado pode ser adequado; sua interpretação precisa ser conferida.
- `sources`: arquivos de evidência e contexto explicitamente permitidos, identificados por hash e papel. Não colocar manuscritos confidenciais em serviços externos como parte automática da revisão.
- `attribution_reviews`: exatamente um exame de origem por frase, título e objeto, com todas as proposições, inclusive as próprias e organizacionais. Nas externas, ligar suporte, citação explícita nesta unidade e referência verificada. A classificação também nasce `UNKNOWN`.
- `references`: somente obras citadas no escopo, ligando entrada bibliográfica, identidade, metadados de verificação, estado da publicação e conteúdo consultado. Ler o contrato completo em [atribuição e referências](attribution-and-references.md).
- `workflow`: checklist obrigatório de execução com motivo, evidências, responsável, data e assinatura do material examinado, mais histórico e reconciliação de retomadas. Ler [o ciclo de rascunho e fontes](draft-source-workflow.md).
- `source_requests`: fila única de necessidades de evidência, vinculada aos IDs estáveis de proposições. A lista de downloads é uma vista gerada dessa fila, não outro registro editável.

Cada julgamento precisa conter `unit`, `criterion`, `status`, `reason` e `anchors`. Para `FAIL`, descrever defeito e reparo no motivo; para `UNKNOWN`, indicar a informação ausente. `NA` precisa demonstrar a ausência da condição prevista no catálogo. Ausência de fonte exigida é `UNKNOWN`, não `NA`.

Cada registro de `attribution_reviews` conserva o `unit_sha256` gerado pelo scan. Cada proposição em `claims` também tem um `id` único e estável no ciclo de trabalho. Não reutilizar o ID para uma afirmação diferente nem abandonar seu pedido porque a unidade F/P foi renumerada. Uma reescrita precisa preservar ou reconciliar expressamente o vínculo, inclusive quando a afirmação é removida.

Uma âncora local tem a forma:

```json
{"unit": "F0001", "quote": "trecho literal da unidade"}
```

Uma evidência externa registrada tem a forma:

```json
{"source": "E1", "quote": "trecho literal da fonte congelada"}
```

Para registrar a fonte:

```json
{"id": "E1", "path": "/caminho/fonte.txt", "sha256": "hash real do conteúdo UTF-8", "role": "evidence"}
```

Os papéis admitidos são `evidence`, `context_before`, `context_after`, `original`, `rendered`, `metadata` e `bibliography`. Caminhos relativos são resolvidos a partir da pasta do registro de revisão. Fontes remotas precisam ser efetivamente consultadas e, se utilizadas pelo gate, representadas por um arquivo autorizado com identificação e conteúdo fiel. Um URL ou DOI sozinho não demonstra leitura nem suporte.

Toda aprovação precisa de uma âncora do trecho analisado ou de unidade contida nele. Evidência externa complementa essa âncora. Em transições, ancorar as duas unidades relacionadas. Âncoras devem ser específicas e suficientes para a interpretação do teste; a validação de existência literal não comprova que sustentam a conclusão.

Para reduzir repetição, registrar âncoras diretas uma vez em `witnesses` e referenciá-las em vários testes. Por exemplo, `"witnesses": {"W1": {"unit": "F0001", "quote": "trecho literal"}}` permite usar `"anchors": [{"ref": "W1"}]`. O gate resolve a referência e aplica as mesmas verificações. Não são permitidas referências em cadeia, ciclos ou referências inexistentes. Essa economia não elimina critérios, motivos específicos ou revisão dos dois lados das transições.

O motivo deve registrar uma observação concreta: referente identificado, condição delimitada, medida conferida ou relação reconstruída. “Correto”, “fluido” e “atende ao critério” não são resultados de teste. Não gerar motivos em massa que repetem o nome do critério sem examinar o texto.

O registro inicial serve para organizar a revisão, não para imprimir todas as linhas ao usuário. Trabalhar em blocos de unidades completas, conservar evidências reutilizáveis e entregar um resumo. Repetição de campos não acrescenta confiança científica; deixar um critério sem exame reduz a confiança e impede aceitação.

## 5. Critérios negativos e conflitos

Procurar ativamente o que não deve existir: inferência sem premissa, ambiguidade material, avaliação sem medida, condição escondida, inconsistência, citação sem suporte, repetição vazia, mecanismo opaco e alegação que excede dados. A presença de características positivas não elimina um defeito negativo.

Se dois critérios entrarem em tensão, resolver preservando conteúdo e escopo. Concisão não permite omitir a condição necessária. Fluidez não permite trocar um termo controlado por sinônimo inexato. Clareza não permite fingir certeza. Conectividade não permite inventar um vínculo causal.

Não estabelecer listas cegas de palavras proibidas. Termos como “significativo”, “sempre”, “melhor” e “robusto” podem ser aceitáveis com definição, escopo e evidência. Os alertas servem para exigir exame contextual.

Marcadores de redação também exigem contexto. Para um alerta de categoria `placeholder`, `interpretation: "literal"` é admitido somente quando a expressão tem uso textual legítimo definido no contexto, por exemplo em citação, código, objeto de estudo ou quantificador, com justificativa e âncora verificadas. Um espaço a preencher permanece bloqueado, mesmo se seu registro disser `PASS`. O auditor confere a classificação e a evidência registradas; o revisor responde por sua correção. Não chamar um marcador pendente de literal apenas para liberar o texto.

## 6. Gate e saída

`gate` reconstrói o inventário atual, confere hashes, fontes e âncoras, verifica o contrato e exige todos os julgamentos. A assinatura `protocol_sha256` inclui as instruções, os recursos de referência e o auditor: uma mudança nesses componentes também invalida o registro antigo. Uma entrada incompleta ou alterada não recebe aprovação. Os códigos são: `0` registro aceito, `1` registro rejeitado e `2` entrada ou execução inválida. `scan` retornar zero significa apenas que conseguiu inspecionar sem falha mecânica: seu texto ainda exige revisão semântica.

Se houver defeito, corrigir a redação e gerar novo manifesto. Se faltar evidência, preservar uma marca de rascunho e informar a pendência. Não rodar correções sem limite; depois de duas tentativas sem informação nova, explicitar a lacuna e prosseguir apenas no trabalho independente que possa avançar.

Para a nova versão, usar `scan --resume-review` com uma saída nova; o auditor preserva histórico/pedidos e reinicia as decisões e etapas. Não executar um novo scan sobre o registro existente para apagar pendências. Conferir novamente os critérios e preencher a reconciliação antes de liberar outra lista ou aprovação. Receber um PDF atualiza a disponibilidade, não aprova suas afirmações: registrar leitura, suporte, citações e atribuição antes de encerrar o pedido.

Para a entrega, apresentar texto, escopo revisado e resumo do gate. Manter o registro detalhado disponível quando acordado. Uma análise de fragmento aprova apenas esse fragmento com seu contexto conferido. A decisão mecânica é reproduzível para as mesmas entradas; os julgamentos precisam continuar sujeitos a revisão científica e humana.
