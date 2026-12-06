---
name: write-scientific-text
description: Draft, revise, translate, or audit scientific and academic prose with evidence-backed acceptance tests for every sentence, passage, paragraph, transition, section, and document. Use for manuscripts, dissertations, abstracts, methodological explanations, results, discussions, captions, and research arguments. Do not apply to ordinary conversation, Git operations, template-only copying, or code that contains no scientific prose.
---

# Escrita científica com testes de aceitação

Para avais técnicos reservados ao usuário neste projeto, aplicar a [política de aval delegado ao Sol high](../AVAL-DELEGADO.md), preservando critérios, evidências e o registro de revisão por IA.

Aplicar esta skill a todo trecho científico criado ou alterado, inclusive uma frase ou legenda. Manter uma única implementação deste processo. Não substituir o protocolo por uma impressão de que o texto “ficou bom”.

## Contrato essencial

1. Identificar operação, idioma, público, área, finalidade, formato, escopo e fontes permitidas. Carregar o `perfil-escrita.json` mais próximo do arquivo de entrada; para chat/arquivos temporários, passar explicitamente o perfil do projeto com `--profile`. Não usar o diretório corrente como público implícito de outro projeto. Um público diferente declarado no pedido vale só nessa revisão, registrado em `profile_overrides`, sem alterar o padrão. Distinguir um fragmento autônomo de um trecho inserido em texto existente. Neste último, examinar contexto anterior, posterior e definições de que ele depende, respeitando restrições de acesso do usuário.
2. Ler [o catálogo de critérios](references/criteria.json), [o protocolo de revisão](references/review-protocol.md) e [o ciclo de rascunho e fontes](references/draft-source-workflow.md). São o núcleo obrigatório. Ler [evidências e relato](references/evidence-and-reporting.md) quando houver afirmações factuais, dados, inferências, métodos ou citações. Usar [os exemplos](references/acceptance-examples.md) para calibrar casos ambíguos. [As fontes](references/sources.md) documentam a fundamentação e seus limites.
3. Classificar as proposições: definição, fato externo, procedimento executado, resultado próprio, interpretação, proposta, hipótese, limitação ou rótulo. Uma frase com várias proposições exige verificar todas; uma fonte que apoia uma delas não aprova as demais. Havendo material de terceiros, ler obrigatoriamente [atribuição e referências](references/attribution-and-references.md): exigir citação explícita em cada frase externa, passagem consultada que sustente cada proposição e referência cuja existência e identidade tenham sido verificadas. Registrar essa cadeia em `attribution_reviews` e `references`; não dispensá-la por paráfrase ou alegação de conhecimento comum. Examinar também a concentração das fontes por tópico e a amplitude das afirmações (D13), sem confundir quantidade de referências com independência ou qualidade.
4. Redigir uma unidade completa, fluida e assertiva, separando pendências editoriais da prosa. Isso não autoriza eliminar incerteza científica, inventar dados ou fingir leitura de uma fonte. Conhecimento prévio pode orientar um rascunho, mas alegações sem suporte consultado ficam `UNKNOWN` no registro. Antes de incorporar a unidade à versão aceita, executar a inspeção automática, revisar todos os critérios correspondentes e examinar suas conexões. Registrar evidência localizada de aceitação ou rejeição. Não escrever um capítulo inteiro e revisar apenas sua última frase.
5. Corrigir reprovações sem inventar fatos, números, referências, operações, resultados ou certezas. Uma correção que exige informação ausente permanece pendente. Preservar o argumento e as escolhas do autor; expor alterações substantivas.
6. Manter um registro único de revisão com `workflow` e `source_requests`. Registrar evidências de execução de contrato, rascunho/texto sob análise, revisão inicial, busca, confronto de fontes e revisão final. Consultar diretamente tudo que for acessível; gerar uma lista para o usuário somente quando a obra foi identificada/verificada e a consulta necessária não foi possível. Aguardar os arquivos necessários, não marcar download como leitura ou leitura como suporte.
7. Reinspecionar o texto corrigido e executar o gate. Retomar com `scan --resume-review` para preservar a fila e o histórico, reconciliando cada pedido anterior. Qualquer mudança no texto, no perfil, no protocolo ou nas fontes invalida o relatório anterior. Não entregar como aprovado um texto diferente daquele cujo hash foi verificado.

## Estados e decisão

- `PASS`: o teste foi executado e há justificativa específica e evidências localizadas.
- `FAIL`: há um defeito identificado, sua localização e a correção necessária.
- `UNKNOWN`: informação, contexto ou evidência insuficiente; impede aprovação.
- `NA`: somente para um critério condicional, com prova de que sua condição de aplicação está ausente. Conveniência, custo e falta de fonte não são justificativas de não aplicação.

Aceitar somente se todas as unidades e todos os critérios aplicáveis estiverem cobertos, não houver falha automática e nenhum julgamento ficar em `FAIL` ou `UNKNOWN`. Não compensar um defeito por média, pontuação geral ou bom desempenho em outro critério. Não aprovar registros vazios, justificativas genéricas ou checklists parcialmente preenchidos.

Há determinismo na segmentação suportada, nos hashes, na cobertura, nas regras mecânicas e na decisão sobre um registro fixo. Entendimento semântico, pertinência de fontes e fluidez exigem julgamento verificável; não são garantidos por expressões regulares ou pela repetição de um modelo. O gate valida a integridade do registro, não certifica sozinho a verdade das justificativas. Manter essa distinção em qualquer relato de aprovação.

## Unidades e conexões

Para pedidos de ajuste fino de coesão, de “história” ou objetivo de um parágrafo e de ligação com frases ou parágrafos vizinhos, usar também a [skill de revisão de coesão](../review-paragraph-cohesion/SKILL.md). Ela organiza o diagnóstico e a edição por fases e remete de volta a esta skill para a redação e as verificações científicas.

Ao planejar ou reformular o capítulo **Metodologia de avaliação experimental** desta dissertação, consultar primeiro o [escopo vigente do acervo](../../../planejamento/avaliacao-experimental/escopo-vigente-acervo.md), com as seis categorias, obras públicas e construção nova; consultar também a [proposta de tratamento estatístico do novo acervo](../../../planejamento/avaliacao-experimental/plano-tratamento-estatistico-acervo-20261116.md). Ela registra seleção exploratória não probabilística, unidades obra/documento/entrada/alvo, tipologia e intervenção, dependência por famílias textuais, separação entre quantitativos e seções narrativas, partição por grupos, agregação por obra e limites da inferência. É planejamento, não protocolo executado: conferir decisões e artefatos vigentes antes de incorporar qualquer afirmação ao capítulo. Não autoriza executar experimentos, alterar gold ou promover resultados históricos; a prosa futura segue o fluxo científico desta skill. Acompanhar a função do capítulo se sua numeração mudar.

Ao planejar ou revisar a dissertação deste projeto sobre vinculação textual ao SINAPI, aplicar também [a exigência de apresentação dos prompts da aplicação](references/dissertation-prompts.md). Conferir sua implementação na abordagem, nos comparadores, na configuração experimental e nos apêndices antes de considerar essa documentação concluída.

Na próxima revisão do método e da avaliação experimental deste projeto, consultar também [propósito da comparação e unidade por serviço](references/dissertation-comparison-purpose.md), pedido de 19/11/2026. Explicitar o papel da curadoria, a comparação entre métodos completos, as perguntas verificáveis sem superioridade presumida, as características de memorial/ET versus quantitativo e a distinção entre vários serviços e várias alternativas gold. Conferir o estágio efetivamente executado antes de substituir o desenho histórico de planilhas/K=3 pelo plano por serviço/K=1. A pauta registra uma revisão futura, não autoriza alterar a dissertação agora nem aprova antecipadamente sua prosa.

Examinar frases e títulos, grupos de frases, parágrafos, transições entre frases e entre parágrafos, seções/subseções, objetos e o escopo completo solicitado. Uma frase gramatical pode falhar como parte do argumento. Uma sequência fluida pode conter uma conclusão sem suporte.

Para cada conexão, identificar origem, destino, relação e evidência: continuação, especificação, contraste, consequência autorizada, exemplo, mudança de tópico anunciada ou síntese. Não exigir um conectivo artificial em toda frase. Exigir que o vínculo possa ser explicado sem inventar premissas. Conferir antecedentes, mudanças de universo, definições, métrica e estatuto da afirmação.

Ao criar ou revisar uma abertura de capítulo ou artigo, ler [organização de aberturas](references/opening-organization.md) e executar seus testes de aceitação: tarefa reconhecível, pontes entre dificuldades, estados e política de decisão, representatividade dos exemplos, motivo científico da síntese, escopo/proximidade e avanço do roteiro. Registrar evidências nos critérios existentes; exemplos publicados orientam escolhas, sem impor um molde ou autorizar lacunas inventadas. Ao receber parecer editorial, registrar a disposição de cada proposta e conferir se as críticas de fundo foram resolvidas, além das substituições de frases.

Quando o usuário pedir adaptação à estrutura de um trabalho completo, ler também [modelos de organização integral](references/organization-models.md): examinar toda a hierarquia e as formas de apresentação, mapear o conteúdo existente e aplicar a preferência solicitada sem transportar os dados ou a execução do modelo.

Ao revisar objetivos, questões e procedimentos de pesquisa já executada, aplicar [consistência do relato metodológico](references/method-reporting-consistency.md): conferir enunciado, operacionalização e execução antes de reformular; separar funções do texto, conceitos e sintaxe de busca, versão preservada e acesso externo. Esclarecimento editorial não autoriza mudança retrospectiva do estudo.

Na redação ou revisão de resultados a partir de extração, aplicar também os [testes de resposta às perguntas](references/method-reporting-consistency.md#resultados-que-respondem-às-perguntas): distinguir presença, função e estágio, dimensões substantivas e incerteza, agregado nativo e caracterização analítica. Priorizar achados sustentados sem criar codificações ou totais não demonstrados.

Quando alterar uma unidade, rever suas proposições, vizinhos, transições, parágrafo, seção e dependentes terminológicos ou numéricos. Ao finalizar um conjunto de alterações, executar a regressão do escopo entregue. Uma análise local não autoriza declarar aprovado o documento inteiro.

## Regra bloqueante: conceitos e mecanismos sem caixas-pretas

**Não aprovar uma explicação que substitua o funcionamento por um nome de ferramenta, biblioteca, modelo, API ou algoritmo.** Também não basta citar uma referência sem explicar o mecanismo de que o argumento depende. Em fundamentação, dissertações e tratados, o leitor previsto deve conseguir reconstruir as transformações relevantes, não apenas repetir seus nomes.

Inventariar os mecanismos materiais e suas dependências conceituais. Para cada um, localizar definição, finalidade, entrada/representação, operações, saída, parâmetros/condições e limites; usar fórmula, pseudocódigo ou exemplo trabalhado quando necessário à compreensão. Rever também os conceitos usados dentro da explicação. Registrar esse exame localizado em F12/F16, S02 e D06/D09, seguindo [o teste de reconstrução dos mecanismos](references/evidence-and-reporting.md#teste-bloqueante-de-reconstrução-dos-mecanismos).

Ao conferir F12, inventariar também os termos introduzidos em exemplos, legendas, ressalvas e negações. Dizer que um número “não é um embedding observado” não dispensa apresentar o conceito se o público não o conhece. Localizar a definição anterior de cada dependência material; não aprovar a frase apenas porque seus símbolos matemáticos foram explicados. Uma definição posterior não corrige retroativamente o primeiro uso sem remissão explícita e acessível.

Uma dependência delegada não dispensa explicar sua teoria pública e seu contrato observável. Internos realmente indisponíveis devem ser delimitados, sem inventar pesos, treinamento ou configuração histórica. Essa limitação só sustenta uma alegação proporcional: não certifica reprodução integral nem corrige uma explicação pública ainda não consultada. Lacuna necessária permanece `UNKNOWN`; explicação materialmente insuficiente é `FAIL`.

**Sempre tentar exemplificar quando necessário à compreensão, sobretudo na metodologia.** O revisor deve examinar essa necessidade explicitamente em S02/F16: conceitos abstratos, transformações em etapas, regras de pontuação/corte, consultas e validações podem exigir mostrar entrada, estados intermediários e saída, com interpretação. Um exemplo sem correspondência ao procedimento não passa. Distinguir exemplo sintético, adaptação publicada e execução real; não inventar um vetor e chamá-lo de embedding observado. Não impor exemplos decorativos quando o leitor já consegue reconstruir a operação, mas registrar por que uma explicação sem exemplo é suficiente.

## Eficiência sem reduzir a cobertura

Em trabalho persistente, ler [planejamento e encerramento](references/execution-planning.md) antes de executar: tornar explícitos o produto final, os pacotes restantes, suas dependências e as condições de saída. Manter o plano operacional em `review.progress.execution_plan`; critérios, fontes e pedidos continuam nos registros científicos existentes. Um roadmap de frases livres ou a contagem de diagnósticos não substitui esse plano.

Em revisões extensas, organizar o trabalho por subseção ou conjunto argumentativo completo, incluindo suas fronteiras, exemplos e objetos. Dimensionar o lote à capacidade de examiná-lo efetivamente; não acumular um capítulo inteiro sem revisão nem fragmentar por frase apenas para produzir entregas. O pacote continua contendo julgamentos localizados de todas as unidades e critérios correspondentes.

- Ler cada fonte nas dimensões necessárias ao lote e registrar, durante o confronto, as proposições, passagens, limites e conexões que ela sustenta. Reutilizar o mesmo snapshot identificado para alvos pertinentes; não repetir download ou busca de identidade sem mudança, inconsistência, necessidade de atualização ou informação nova.
- Reutilizar os comandos e testes existentes. Criar um helper somente quando houver lógica repetida ou risco concreto que ele resolva; evitar um conjunto novo de scripts para cada obra ou pacote. Automatizar integridade, contagens, offsets e geração de vistas, nunca a atribuição de `PASS`, a leitura científica ou o preenchimento de justificativas genéricas.
- Continuar no registro canônico enquanto texto, perfil, protocolo e fontes permanecerem inalterados; não executar novo `scan` só para registrar mais julgamentos. Havendo mudança, manter a retomada, a reconciliação e a regressão exigidas: evidências anteriores ajudam o reexame, mas não autorizam copiar aprovações nem atualizar hashes para dispensá-lo.
- Respeitar o limite de tentativas sem informação nova do protocolo de revisão. Registrar o bloqueio e seu efeito no argumento, preservar o pedido e avançar no trabalho independente disponível; não repetir indefinidamente uma rota nem transformar indisponibilidade em ausência científica ou exclusão da obra.
- Paralelizar consultas e verificações técnicas independentes quando seguro; usar agentes revisores somente quando autorizados e efetivamente disponíveis. Não prometer paralelismo com agentes interrompidos. Integrar divergências e fronteiras antes de concluir o lote.
- Fechar pacotes coerentes com os testes pertinentes, o gate atual, o painel e, quando autorizado, commit/push. Não criar uma cadeia recursiva de recibos de recibos nem duplicar checklists editáveis. Compilar alterações LaTeX durante a execução quando esse acompanhamento estiver acordado; se texto e dependências do PDF não mudaram, conferir a correspondência em vez de recompilar por rotina.

O ganho pretendido é reduzir trabalho administrativo e consultas redundantes, não diminuir o escopo. Pedidos abertos, critérios não examinados, revisão independente exigida e conferência final continuam bloqueantes. Registrar próximos lotes no roadmap do projeto, não transformar a sequência de uma dissertação em regra universal da skill. Relatar ganho de velocidade apenas quando houver evidência, sem estimar prazo ou percentual por impressão.

## Agentes revisores em escopos extensos

Quando houver várias partes separáveis e a delegação estiver disponível e autorizada, usar agentes revisores para paralelizar o exame. Para uma alteração curta, manter a execução local; não criar agentes apenas para repetir o mesmo checklist.

- Distribuir escopos explícitos, com versão/hash do texto, unidades, critérios, dependências e fronteiras. Cada agente deve ler esta skill e os recursos obrigatórios, receber o perfil e as mesmas restrições de fontes e de ações; não delegar a interpretação das instruções que o coordenador precisa cumprir.
- Designar um único responsável pela edição de cada arquivo. Revisores trabalham em registros separados e não sobrescrevem o manuscrito nem o registro canônico. Exigir julgamentos específicos, âncoras, proposições e pendências; não aceitar apenas um parecer geral de aprovação.
- O coordenador confere as evidências recebidas, resolve divergências sem votação ou média, reconcilia IDs e pedidos no registro único e revisa as conexões entre partes, as definições compartilhadas e a consistência global. Alterações posteriores exigem reexame dos trechos afetados e de seus dependentes; parecer antigo não aprova texto novo.
- Registrar responsável, escopo, versão e limites de independência de cada parecer. Um agente distinto não equivale a revisão por pares ou aprovação institucional. Atualizar o andamento com as frentes e pendências reais; só declarar aprovação após a integração e o gate do conjunto atual, sem dispensar critérios ou etapas pela divisão do trabalho.

## Execução do auditor

Usar Python 3.10 ou superior, sem dependências externas, no diretório desta skill:

```sh
python scripts/audit_text.py scan --input /caminho/texto.md --format markdown --scope fragment --manifest /caminho/manifest.json --review-template /caminho/review.json
python scripts/audit_text.py gate --input /caminho/texto.md --manifest /caminho/manifest.json --review /caminho/review.json --report /caminho/report.json
```

O primeiro comando cria inventário, alertas e um registro com julgamentos `UNKNOWN`. Não converte alertas em erros sem contexto e não preenche `PASS`. O segundo exige contrato preenchido, cobertura conferida, decisões completas, âncoras verificáveis, fontes íntegras e texto inalterado. Código de saída zero corresponde a um registro aceito sob esse escopo; não substitui revisão científica das evidências.

Executar `checkpoint` após cada etapa efetivamente examinada e `pending` para gerar a vista de pendências do mesmo registro. Um checkpoint documenta execução, não aprova conteúdo: `STEP_RECORDED_NOT_APPROVED` não é `ACCEPTED`. O gate bloqueia etapas omitidas/desatualizadas, pedidos abertos e desaparecimento de pendências na retomada. Os comandos, o esquema e o [Mermaid geral](references/workflow.mmd) estão no ciclo de rascunho e fontes.

O auditor admite texto, Markdown e fragmentos LaTeX. Não expande macros, não interpreta provas, não consulta a web e não executa comandos do manuscrito. Inclusões LaTeX não resolvidas e falhas de segmentação impedem aprovação. Para documentos compostos, preparar uma representação explicitamente delimitada do material autorizado e conferir a correspondência com a versão renderizada; nunca varrer uma pasta proibida para completar contexto.

Ao revisar objetos com crédito LaTeX adjacente, conferir o vínculo de objeto/frase e os limites de segmentação descritos no [protocolo de inventário](references/review-protocol.md#3-inventário-e-cobertura). O reconhecimento do crédito não dispensa suporte consultado, exame de O07 ou citação em cada frase externa.

Verificar referências na fonte primária pela web ou por material primário autorizado, não pela memória do modelo. Para um DOI Crossref, `python scripts/probe_reference.py --doi DOI --metadata /caminho/novo/metadata.json --receipt /caminho/novo/receipt.json` consulta o registro e preserva proveniência, sem aprovar a obra nem sua interpretação. Para outras obras, usar editora, instituição, catálogo bibliográfico ou documentação oficial. Falta de acesso ou resposta inconclusiva é pendência bloqueante, não prova de inexistência. Metadados e suporte científico são verificações separadas.

Para trechos no chat, usar artefatos temporários ou um arquivo de trabalho já autorizado. Guardar o relatório no projeto quando solicitado ou quando houver um fluxo de revisão persistente acordado. Não criar arquivos de auditoria no repositório nem enviar o manuscrito a serviços externos sem necessidade ou autorização. Não exibir o registro completo por padrão: entregar o texto e um resumo de cobertura, defeitos e pendências.

## Precisão e integridade obrigatórias

Termos avaliativos, comparações, quantificadores, pronomes, causalidade, estatística e condições de execução precisam de referentes e condições explícitos no contexto disponível. Uma palavra de risco não é proibida por si: “sempre” pode ser demonstrável em uma proposição formal; “significativo” exige distinguir sentido estatístico e magnitude prática. A incerteza real deve ser explicitada, não removida para aparentar precisão.

Nenhuma revisão pode transformar associação em causalidade, ausência de evidência em ausência de efeito, proposta em execução, exemplo em resultado ou metadado bibliográfico em fonte consultada. Explicar o mecanismo relevante, e não apenas nomear uma ferramenta. Definir o que o leitor da área acadêmica precisa aprender sobre o domínio de aplicação.

Preservar resultados negativos, falhas e limites. Não adotar uma estrutura universal, voz passiva obrigatória, limite arbitrário de palavras por frase ou proibição universal da primeira pessoa. Exigir estrutura e estilo específicos somente quando previstos no contrato ou na norma efetivamente aplicável.

## Andamento visível em trabalhos persistentes

Quando o usuário solicitar acompanhamento ou houver revisão persistente de várias seções, manter um único `ANDAMENTO.md` no destino acordado. Gerá-lo com `scripts/progress.py` a partir do manifesto e do registro canônico, sem editar contagens ou listas de fontes à mão. Registrar no próprio `review.json` a atividade, a próxima ação e o roadmap solicitado; o painel é uma vista, não um segundo checklist de aprovação.

**Atualização obrigatória:** no início/retomada, após cada lote de revisão, mudança de texto/protocolo, consulta que altere uma pendência, compilação, mudança de etapa e antes de encerrar a rodada. Durante trabalho prolongado, não passar dez minutos sem atualizar atividade e estado. O painel registrado é também regenerado pelos comandos `scan` de retomada, `checkpoint`, `pending` e `gate`; executores externos ainda exigem o comando de atualização. Mostrar data/fuso, integridade, progresso por tipo de unidade, etapas válidas, fontes por responsável, PDF/testes documentados e próxima ação. Não estimar conclusão ou percentual geral sem base.

O topo do painel deve permitir responder: qual pacote está ativo, o que já foi entregue, quais pacotes ainda faltam, quais podem começar, o que está bloqueado e o que demonstrará o encerramento. Atualizar estado, evidência e próxima ação ao mudar de pacote; não substituir o restante global pela atividade do momento. Plano fechado não aprova prosa: o gate científico atual e as demais condições da entrega continuam obrigatórios.

Se o material mudar, exibir desatualização e revalidação necessária; não transferir aprovação para outra versão. Um Markdown é um snapshot: não afirmar atividade em segundo plano ou atualização contínua sem um processo confirmado. Ler [o comando de acompanhamento](references/draft-source-workflow.md#andamento-visível) ao configurar esse fluxo. Conversas rápidas sem revisão persistente não exigem criar um painel.

## Commits e envio incremental por pacote

Quando o trabalho estiver em Git e houver autorização vigente para commit e push, **fazer commit e push ao concluir cada pacote coerente de trabalho, sem esperar o documento inteiro terminar**. Um pacote pode ser uma seção revisada, um lote de correções com suas verificações, uma atualização da skill ou um checkpoint de recuperação explicitamente identificado como rascunho. Não chamar checkpoint de aprovação científica: registrar o escopo, os testes executados e as pendências reais.

Antes de cada commit, conferir o diff e selecionar somente os arquivos do pacote, incluindo registros, fontes permitidas e PDF correspondente quando fizerem parte da entrega. Preservar alterações alheias; não incluir credenciais, material protegido sem autorização, nem temporários irrelevantes. Conferir os direitos e a visibilidade do destino antes de enviar fontes. Executar as verificações pertinentes ao pacote; aprovação científica continua exigindo o gate atual do escopo declarado.

Após o commit, enviar à branch acordada e verificar no remoto que o commit está presente. Registrar commit, branch e resultado do push no andamento canônico; só então considerar concluído o envio do pacote. Se falhar, conservar o commit local, expor a pendência e tentar novamente quando houver condição, sem force-push ou reescrita de histórico para contornar divergências. Ausência de autorização ou destino definido exige esclarecimento, não publicação automática.

## Handoff

Informar escopo exato, número de unidades e critérios revisados, testes automáticos realizados, checklist de execução e pendências. Se houver `UNKNOWN` ou pedido aberto, identificar a entrega como rascunho ou revisão incompleta, mesmo que tenha acabamento textual. Apresentar a lista de downloads realmente necessários e o trabalho pendente do agente separadamente. Não criar resultados para concluir o gate nem tratar as fontes como confirmação obrigatória: elas podem corrigir ou rejeitar o argumento. Não chamar essa aprovação de revisão por pares, validação experimental, ausência garantida de plágio ou aprovação institucional.
