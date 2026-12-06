# Revisão independente do roteiro — avaliação, resultados e fecho

Revisor: `/root/html_article_coverage`. Data: 18 de outubro de 2026, UTC.

Escopo: slides 26–39, texto de tela, fala e conexões; fronteiras 25→26 e 39→40, com consulta às definições anteriores relevantes. Versão examinada de `ROTEIRO-MESTRE.md`: SHA-256 `d970cfc1a32adcedf71593d843ca251b42a9567ee19ece373632730f2d2f8079`. Nenhuma alteração aplicada ao roteiro.

Este é um parecer diagnóstico localizado para integração ao registro canônico, não aprovação integral da prosa ou das telas. Os critérios científicos considerados incluem F01/F06/F09/F10/F12/F16/F19, conexões T01–T05, S02/S04/S07 e consistência D02/D05/D06/D09. Da skill de slides, foram lidos o catálogo e o protocolo; este exame incide em C01–C04 e nas conexões de G01/G02. Geometria, tipografia, legibilidade efetiva e PDF continuam `UNKNOWN` nesta rodada porque não foram fornecidas renderizações desta versão.

## Evidências consultadas

- [Roteiro examinado](ROTEIRO-MESTRE.md), linhas 313–548 e preparações conceituais anteriores.
- [Artigo publicado](../../../artefatos-artigo/template-latex/sbc-template.tex), em especial linhas 114–159, 181–269; SHA-256 `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d`.
- [Recontagem independente dos registros](parecer-numeros-publicados.json) e sua [explicação](parecer-numeros-publicados.md): 4.248 arquivos, 12 condições, 354 descrições em cada uma; não resultados da dissertação usados como substituto dos originais.
- [Avaliador](../../../src/evaluation_kg/evaluator.py), especialmente os cálculos por descrição e os filtros/agregações de subconjuntos.
- [Registro autoral 1](../../../dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v1.txt) e [registro autoral 2](../../../dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v2.txt), usados como declarações do autor, não como auditoria independente das anotações.
- Código do [armazenamento da consulta na ramificação](../../../src/chain_kg/pipeline.py:2505) e do [campo da última consulta](../../../src/chain_kg/graphdb_store.py:629).

## Achados que exigem reparo localizado

| ID | Localização e âncora | Julgamento diagnóstico | Reparo necessário |
| --- | --- | --- | --- |
| RA-32-01 | Slide 32, tela: “Classe SINAPI: F1 = 99,72%”; fala: “O F1 da classe avalia a lista produzida” | `FAIL`, F12/F16/S02 e C02: F1 estreia sem definição; dizer que avalia a lista não explica como falsas inclusões e omissões entram no cálculo. A classe mistura listas com uma ou duas respostas nos registros. | Antes ou durante o primeiro uso, definir precisão, revocação/recall e a combinação F1, delimitando a média por descrição. Pode ser exemplo curto com uma classe válida e uma indevida, sem fingir que o número didático é uma execução nova. |
| RA-33-01 | Slide 33, fala: “O F1 de atributos é calculado por descrição e depois recebe média” | `FAIL`, F16/S02 e C02 enquanto o defeito anterior persistir: a média e o subconjunto estão corretos, mas ainda não se explica o que é comparado para obter o F1 da descrição. | Mostrar pares de atributo–valor previstos versus referência, e como uma divergência conta como uma inclusão indevida e uma omissão. Explicar primeiro a pontuação por descrição, depois a média e os denominadores. |
| RA-33-02 | Slides 32–33: “acurácia top-1”, “componente top-1 correto” | `FAIL` localizado de preparação, F12 e C02: o corpo anterior do roteiro não apresenta o significado de top-1. A condição do subconjunto permanece nomeada, embora a distinção para Hit esteja correta. | Explicar que se considera a primeira opção de componente e que a condição do avaliador é F1 top-1 igual a 1, com atributos gold presentes; não confundir com qualquer alternativa aceitável da lista. |
| RA-34-01 | Slide 34, tela: “Comparador: uma chamada de LLM por descrição” | `FAIL` de sigla sem expansão no corpo, F12: há “LLMs” no título original, mas não uma apresentação explícita da sigla no desenvolvimento. O conceito “modelo de linguagem” já foi explicado em linguagem comum, portanto o reparo é pequeno. | Apresentar uma vez “modelo de linguagem de grande porte (LLM)” ou usar “modelo” neste rótulo, sem alterar o título original do artigo. O coordenador pode corrigir no primeiro ponto adequado da apresentação. |
| RA-36-01 | Slide 36, fala: “a ramificação consultada conserva apenas a última consulta nesse campo” | `FAIL` localizado de referente F04/F16 e C02: “nesse campo” não tem um campo previamente identificado nessa fala; também não explicita que se trata da última consulta entre os componentes originais expandidos. O mecanismo apontado é real. | Nomear o registro/campo de consulta da ramificação e dizer que ele conserva só a última consulta dos originais, em vez de todas as consultas. Preservar a diferença entre “algumas saídas são rastreáveis” e “log integral de todas as consultas”. |

Esses são defeitos de explicação/preparação, não divergências dos números publicados. Não corrigir os números para resolver os achados.

## Exame por slide

### Slide 26 — Das planilhas ao benchmark

**Tela, linhas 330–334.** Três projetos, sete fontes de planilhas, 813 descrições extraídas, 683 únicas, 354 avaliadas e 332 códigos-alvo distintos correspondem ao relato do artigo. Os 354 casos e os 332 códigos também foram recontados nos resultados preservados; os 813/683 e sete fontes foram, neste parecer, confrontados com o artigo, não novamente extraídos das planilhas originais. [Artigo, dados](../../../artefatos-artigo/template-latex/sbc-template.tex:116), [recontagem](parecer-numeros-publicados.json).

**Fala, linha 338.** A âncora “preservando proveniência” corresponde ao relato; as exclusões são descritas sem inventar quantidades por motivo. “Seus resultados não medem rejeição correta em todas as entradas excluídas” mantém o universo adequado, em vez de apresentar a filtragem como evidência de rejeição automática. Não identifiquei defeito numérico ou ampliação indevida nessa unidade. [Artigo, seleção](../../../artefatos-artigo/template-latex/sbc-template.tex:118).

**Conexões.** A passagem 25→26 muda de mecanismo para avaliação sem inferir eficácia do mecanismo antes dos dados; 26→27 apresenta primeiro a amostra e depois a origem do que conta como resposta aceitável. Recomendo que o desenho da filtragem não sugira que todos os 329 casos retirados tenham sido “erros” ou “serviços incompatíveis”: são várias razões de exclusão, sem partição quantitativa publicada nesse trecho.

### Slide 27 — A referência é um conjunto de códigos aceitáveis

**Tela, linhas 344–348.** Sugestões automáticas, conferência pelo próprio autor engenheiro civil e consulta a grafo/documentos têm apoio nos relatos primários do usuário. A âncora “Sem segundo anotador independente documentado” limita a afirmação ao registro disponível; não transforma ausência de documentação em prova de que nenhuma outra pessoa jamais viu os dados. [Relato 1](../../../dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v1.txt), [relato 2](../../../dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v2.txt).

**Fala, linha 352.** A distinção entre referência anotada, catálogo e resposta do sistema está correta e evita a ambiguidade encontrada na versão curta. A preservação de mais de um caminho/código quando a descrição não discrimina alternativas corresponde à política do artigo. A frase final não promete independência entre a assistência à anotação e o desenvolvimento dos sistemas. Não identifiquei reparo obrigatório nessa unidade. [Artigo, anotação](../../../artefatos-artigo/template-latex/sbc-template.tex:120).

**Conexões.** O conceito vem antes de Hit@3/Recall e dos percentuais, portanto a audiência pode interpretar “aceitável” sem esperar uma explicação posterior. Uma visualização deve mostrar código proposto → conferência → aceitação/rejeição, sem fazer a seta da sugestão automática desembocar diretamente na verdade de referência.

### Slide 28 — O protocolo distingue k de K

**Tela, linhas 358–362.** Duas estratégias × dois modelos × três valores de k correspondem às 12 condições. `k=5,10,15` é o limite global de candidatos; `K=3` é o máximo de serviços finais; os nomes curtos correspondem aos IDs de modelo publicados. Temperatura zero e reaproveitamento das etapas anteriores à recuperação estão relatados no artigo. [Artigo, configuração](../../../artefatos-artigo/template-latex/sbc-template.tex:140), [12 condições preservadas](parecer-numeros-publicados.json).

**Fala, linha 366.** Não transforma temperatura zero em garantia de correção/determinismo. A condição de contabilização evita somar três vezes etapas compartilhadas. “O protocolo considera” é uma regra declarada, não uma afirmação de que todo desvio é verificado programaticamente; a fronteira da implementação foi explicitada no slide 21. Nos 4.248 registros recontados, todos os status são `success`; não generalizar esse exame para o tratamento de toda falha de infraestrutura possível. [Registro da recontagem](parecer-numeros-publicados.json).

**Conexões.** Referência anotada → condições → métricas é uma sequência apropriada. Até este ponto, não há confusão numérica k/K. O gráfico final deve manter o k minúsculo na legenda das três listas e não usar “top-3 recuperados” para a configuração k=15.

### Slide 29 — Recuperar um alvo não é o mesmo que selecioná-lo

**Tela, linhas 372–376.** As duas definições preservam o teste de presença de ao menos um alvo. O exemplo {A}/{A,B,C}/{B} é identificado como didático; não transforma letras em serviços reais ou em frequência observada. A ressalva “Hit@3 não exige que todas as saídas sejam aceitáveis” é necessária e correta. [Artigo, métricas](../../../artefatos-artigo/template-latex/sbc-template.tex:153).

**Fala, linha 380.** O contrafactual “Se a resposta fosse A e B” explicita corretamente que Hit@3 não é precisão de todas as respostas. Candidate Recall aqui é o indicador operacional de presença de algum código aceitável, não a fração de todos os códigos-alvo recuperados. Não identifiquei erro conceitual nessa definição. [Avaliador, interseções](../../../src/evaluation_kg/evaluator.py:728).

**Conexões.** A métrica é definida antes do resultado. A frase final anuncia métricas intermediárias, mas não define F1; esse anúncio não resolve RA-32-01 retroativamente.

### Slide 30 — Hit@3 maior nos seis pares observados

**Tela, linhas 386–390.** N=354; Gemini k=15 com 342/354 e 292/354; 96,61% e 82,49%; diferença de 14,12 pp; intervalo dos seis ganhos 10,73–32,77 pp: todos conferem. A escala 0–100% é uma instrução de composição ainda não verificada geometricamente. [Tabela 1](../../../artefatos-artigo/template-latex/sbc-template.tex:181), [recontagem](parecer-numeros-publicados.json).

**Fala, linha 394.** O maior ganho comparativo, 32,77 pp, está corretamente atribuído a Gemini k=5, não ao maior Hit absoluto de 96,61%. A restrição a comparações descritivas de sistemas completos impede causalidade indevida e universalização. Não identifiquei defeito numérico ou inferencial no texto atual.

**Condições para o objeto.** O gráfico deve conter os seis pares, não apenas o par destacado; os demais valores constam de `table1` no JSON de recontagem. Sem a renderização e seus dados geradores, C04 permanece `UNKNOWN` para o gráfico, mesmo com o texto correto. Não aprovar comprimentos de barras por inferência da lista textual.

### Slide 31 — Disponibilidade de códigos aceitáveis na lista candidata

**Tela/fala, linhas 400–407.** Os 345/354 e 294/354 resultam em 97,46% e 83,05%, respectivamente; o resultado final de 342/354 é 96,61%. A diferença é de três descrições, não três códigos exclusivos ou três falhas independentes de todas as outras etapas. [Tabela 1](../../../artefatos-artigo/template-latex/sbc-template.tex:186), [recontagem](parecer-numeros-publicados.json).

**Conferência cruzada adicional.** Reabri os 354 arquivos da condição Gemini k=15 para verificar a relação entre as duas presenças, e não apenas subtrair os totais: 342 casos têm alvo nos candidatos e na saída; três têm alvo nos candidatos mas não na saída; nove não têm alvo em nenhum dos dois; nenhum tem acerto final sem alvo candidato. Os três casos são chunks `0270`, `0348`, `0431`; nenhum código final fora da lista foi observado nessa condição. Isso é um detalhamento dos mesmos registros, não um resultado adicional do artigo. [Diretório primário](../../../src/chain_kg/results/consolidated-gemini-3.1-flash-lite-chain-kg-graphdb-consolidated-spreadsheet-fgtop3-cadtop3-ctop3-distop3-reasoning-low-k15).

**Limite de interpretação.** A ressalva da fala sobre pertencimento à lista é cientificamente apropriada: essa propriedade observada não prova que o programa sempre a imponha. Não converter a taxa agregada em diagnóstico de causa interna do LLM. A revisão do objeto continua pendente para todos os seis pares.

### Slide 32 — Diagnóstico das decisões de roteamento

**Números, linhas 413–417.** Gemini k=15, n=354; F1 de classe 99,72%; Hits 98,87%, 97,74% e 98,31%: todos coincidem com o artigo e com o recálculo do avaliador. Não trocar F1 de classe por acurácia top-1; a métrica top-1 preservada é 99,15%, que não é o número mostrado. [Tabela 2](../../../artefatos-artigo/template-latex/sbc-template.tex:209), [detalhe de classe](parecer-numeros-publicados.json).

**Explicação, linha 422.** A distinção entre F1 da lista e Hit preservador de algum rótulo é correta; a advertência “não [...] percentuais cumulativos” evita um funil enganoso. Porém, a própria definição de F1 está ausente, assim como “top-1”: RA-32-01/RA-33-02 devem ser resolvidos antes de aceitar F12/F16/C02. Mostrar fórmula ou exemplo suficiente; não exigir que o ouvinte conheça uma métrica especializada por ser de Computação.

**Média e casos.** O número 99,72% é a média dos F1 por descrição, com três saídas multiclasse nesse conjunto. A classe não deve aparecer num desenho como “99,72% das descrições com a única classe correta” ou equivalente. A frase final, que não garante preservação de todas as combinações, está bem delimitada.

### Slide 33 — Atributos: medida e subconjuntos diferentes

**Tela, linhas 428–431.** 91,32%/n=348 e 93,22%/n=325 foram confirmados. A condição de atributos na referência e a qualificação de subconjunto estão corretas. [Tabela 2](../../../artefatos-artigo/template-latex/sbc-template.tex:213), [IDs/denominadores recalculados](parecer-numeros-publicados.json).

**Fala, linha 435.** A média por descrição, o condicionamento top-1 e a negativa de causalidade estão corretos. O subconjunto n=325 usa `component_top1.f1==1.0` e atributos gold, e não qualquer Hit positivo. Persistem RA-33-01/02: falta explicar como se calcula o F1 da descrição e o significado da primeira opção. [Filtros](../../../src/evaluation_kg/evaluator.py:1011), [agregação](../../../src/evaluation_kg/evaluator.py:1142).

**Exemplo necessário.** Um atributo previsto com valor divergente do gold contribui para FP e FN, enquanto um par correto contribui para TP; duas descrições podem ter F1 diferentes e a média macro não deve virar o F1 de todos os pares somados. O cálculo global alternativo seria 92,17%, não os 91,32% publicados, portanto o exemplo precisa respeitar a média efetivamente usada. Esse 92,17% é um diagnóstico de discriminação entre métricas, não sugestão de novo resultado para o slide. [Cálculo multiconjunto](../../../src/evaluation_kg/evaluator.py:677), [discriminador numérico](parecer-numeros-publicados.json).

### Slide 34 — Mais chamadas e tokens no caminho completo

**Tela, linhas 441–445.** Uma chamada/descrição no baseline; 6,31 e 6,35 no método em etapas; razões de tokens 2,49–5,66: todos conferem. Esses são contadores do caminho completo atribuído a cada condição; não sete chamadas fixas nem preço em dinheiro. [Artigo, custo](../../../artefatos-artigo/template-latex/sbc-template.tex:226), [somatórios brutos](parecer-numeros-publicados.json).

**Fala, linha 449.** A razão 2,64 de Gemini k=15 usa corretamente totais não arredondados (6.875.714 / 2.608.078); não reconstrói a razão com 19,4/7,4. A distinção para preço, tempo e implantação está explícita. RA-34-01 é um reparo de sigla, não de conteúdo quantitativo.

**Objeto pendente.** A fala diz “A tabela mostra médias arredondadas”, mas a tabela ainda não existe como objeto inspecionado neste parecer. Ela precisa conter os seis pares de médias/razões ou usar outra forma que preserve toda a cobertura da Tabela 3 do artigo; não limitar a apresentação ao único 2,64×. Não duplicar os contadores reutilizados para afirmar gasto físico total da campanha.

### Slide 35 — Menos saídas vazias não significa rejeição correta

**Tela, linhas 455–459.** KG/GPT 27→23→24; KG/Gemini 7→5→6; Base/GPT 53→40→40; Base/Gemini 67→40→25: todos conferem. Os valores centrais do baseline são corretamente classificados como detalhe dos registros, não como números explicitamente publicados no parágrafo do artigo. [Contagens publicadas](../../../artefatos-artigo/template-latex/sbc-template.tex:255), [recontagem](parecer-numeros-publicados.json).

**Fala, linha 463.** A proposta tem menos ausências de código final em todos os pares. A descrição da procedência dos valores centrais é transparente; a negativa de inferência sobre motivo interno do modelo é necessária. Não confunde saída vazia num caso com alvo válido com rejeição correta de um caso incompatível. Não identifiquei reparo obrigatório nessa unidade.

**Transição.** Custos → ausência de resposta muda de contrapartida operacional para comportamento observado; a fala anuncia “Os registros mostram”, evitando apresentar a redução como consequência causal comprovada da organização do grafo.

### Slide 36 — O trace ajuda a localizar onde o alvo se perde

**Tela, linhas 469–472.** Inventaria saídas intermediárias e separa inspeção de acesso ao raciocínio interno. “Procurar o primeiro descarte” descreve uma operação de diagnóstico, sem afirmar que toda causa é identificável por simples diferença de métricas. [Artigo, trace](../../../artefatos-artigo/template-latex/sbc-template.tex:106).

**Fala, linha 476.** As famílias de erro citadas constam da discussão. A limitação de consulta armazenada é correta: a expansão executa várias buscas por original e o campo da ramificação lê o atributo `last_sparql_query` após o laço. Persistem RA-36-01 e a necessidade de localizar o referente desse campo. [Código da expansão e registro](../../../src/chain_kg/pipeline.py:2524).

**Exemplo a avaliar na composição.** Um mini-trace didático com referência A, ramo descartado numa escolha e ausência de A entre os candidatos ajudaria a distinguir causa a investigar de sintoma final. Se a tela mostrar apenas uma enumeração de etapas/erros, revisar C02/S02; o exemplo não precisa ser um novo experimento e não deve fingir que todos os logs históricos são integrais.

### Slide 37 — O que esta avaliação não demonstra

**Tela, linhas 482–486.** Duas classes de instalações e três projetos delimitam o recorte; anotação assistida, ausência de segunda anotação independente documentada, conjunto com gold não vazio, dependências e comparação de sistemas completos são limites compatíveis com as fontes. [Artigo, dados e limitações](../../../artefatos-artigo/template-latex/sbc-template.tex:116), [relatos autorais](../../../dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v2.txt).

**Fala, linha 490.** A saída é vinculação, não orçamento completo; não valida rejeição no restante do catálogo nem generalização a outras classes/documentos. Não identifiquei ampliação de escopo ou reparo obrigatório. A referência é descrita como dependente de conferência autoral, sem prometer validação externa independente.

**Conexão.** Os limites sucedem a apresentação dos resultados e do diagnóstico e preparam a agenda futura; não aparecem só depois de uma conclusão universal já proclamada.

### Slide 38 — Próximas investigações

**Tela, linhas 496–500.** Expansão de classes, normalização, documentos narrativos e pós-validação simbólica correspondem à agenda da conclusão do artigo. “Propostas de continuidade” preserva o estatuto futuro. [Artigo, conclusão](../../../artefatos-artigo/template-latex/sbc-template.tex:269).

**Fala, linha 504.** A possível distribuição de evidência em documentos longos é uma motivação/hipótese, acompanhada de exigência de outra avaliação; não é ganho já medido. A pós-validação não é aplicada retroativamente ao experimento. Não identifiquei defeito de estatuto nessa unidade. [Discussão sobre documentos longos](../../../artefatos-artigo/template-latex/sbc-template.tex:259).

**Conexão.** Limitação → investigação é autorizada; investigação → fecho não transforma proposta em capacidade implementada.

### Slide 39 — Representação explícita, uso operacional, evidência

**Tela, linhas 510–514.** Retoma a tarefa concreta descrição→serviço, sintetiza as três contribuições e mantém a contrapartida de tokens. “Mais tokens no caminho destacado” é verdadeiro; a fala é mais ampla, mas também verdadeira nos seis pares examinados. Não há resultado numérico novo. [Tabelas 1 e 3 do artigo](../../../artefatos-artigo/template-latex/sbc-template.tex:181).

**Fala, linha 518.** Responde à pergunta comparativa sem transformar Hit@3 em correção irrestrita e sem confundir a tarefa com geração do orçamento. A síntese é sustentada pelo material anterior; não identifiquei reparo obrigatório nessa unidade.

**Fronteira com 40.** O fecho oral é adequado para perguntas. As três telas de referências estão assumidamente pendentes e precisam ser preenchidas para cada obra realmente citada antes de se declarar completude bibliográfica; este parecer não aprova seus placeholders, nem obriga pronunciar a bibliografia. A navegação pode manter o encerramento como tela de perguntas e as referências acessíveis depois.

## Condições de integração e regressão

1. Resolver F1 e top-1 antes de aceitar os slides 32–33; registrar definição, exemplo e agregação compatíveis com o avaliador, com fonte primária para conceitos externos adotados.
2. Resolver a sigla localizada e o referente da consulta no trace; não transformar reparos pequenos em uma nova exposição longa sem função.
3. Preservar o contraste instrução/validação dos slides 17/19/21 e a qualificação da fala do slide 31; os números não autorizam apagar essas fronteiras.
4. Confrontar os gráficos/tabelas renderizados dos slides 30/31/34 com todos os seis pares do registro numérico. Conferir escala, eixos, rótulos, percentuais, média/denominador, legenda e fontes; a correção desta prosa não aprova o objeto ainda inexistente.
5. Após mudança, reinspecionar unidades alteradas e dependentes, inclusive 29→32→33 e 34→39; o hash deste parecer não aprova uma versão posterior automaticamente.

Disposição final: números e restrições examinados com os achados acima; há reparos de explicação/preparação e verificações visuais/bibliográficas pendentes. Não emitir aprovação integral a partir deste parecer.

## Adendo — conferência da inserção de F1

Versão ulterior conferida: SHA-256 `c1a2815322e0e9cfec78f7bcb956c683b7e872198aa11368f8df4da9befc6116`. O coordenador inseriu uma tela nova como slide 30, deslocando os antigos 30–39 para 31–40. As unidades já examinadas foram reencontradas pelo título; o conteúdo científico do bloco 26–29 e dos antigos 30–39 permaneceu igual nessa consulta. A inserção altera a sequência e exige registrar a nova tela e atualizar a numeração, não transferir silenciosamente o parecer por ID.

### Nova tela 30 — Precisão, revocação e F1 medem conjuntos de decisões

- **Definições e fonte:** a tela agora define precisão, revocação e F1, com citação a Manning et al. (2008). Consultei a [representação primária local da seção de avaliação](../../../dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/manning-v6/metricas.txt), a [identificação do livro](../../../dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/manning-v6/identidade.txt) e o [recibo da consulta original](../../../dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/manning-v6/recibo-consulta.json). As frações e a média harmônica correspondem às equações 38–41 da fonte.
- **Exemplo sintético:** esperado `{dimensão=100, material=PVC}` e previsto `{dimensão=75, material=PVC}` dão TP=1, FP=1, FN=1; precisão=recall=F1=0,5. O resultado está correto e é explicitamente didático, não uma execução atribuída ao experimento. A comparação por pares corresponde ao [avaliador](../../../src/evaluation_kg/evaluator.py:677).
- **Agregação:** a fala distingue F1 por descrição e média entre casos elegíveis de um cálculo micro global, em acordo com o backend de avaliação. A nova preparação ocorre antes das tabelas e resolve o núcleo de RA-32-01 e RA-33-01 para esta versão, sem aprovar a futura renderização.
- **Condição ainda a explicitar — RA-30-02:** a fórmula tem denominador `precisão+revocação`; a tela/fala não apresentam a convenção para soma zero ou previsão vazia. Como o conjunto avaliado contém falhas/ausências, a explicação operacional deve dizer que o avaliador atribui zero quando os denominadores necessários não são positivos, inclusive F1=0 quando a soma é zero. Não calcular `0/0` nem deixar a audiência deduzir uma convenção não declarada. [Código da convenção](../../../src/evaluation_kg/evaluator.py:714). Julgamento localizado: `FAIL` em F16/O04/C02 até essa condição ser explicada ou a fórmula ser explicitamente restrita ao caso de denominador positivo.

### Disposição atualizada dos demais achados

- RA-33-02, top-1, permanece no atual slide 33 (“acurácia top-1”) e 34 (“componente top-1 correto”): a primeira opção ainda não foi apresentada explicitamente.
- RA-34-01, sigla LLM, passa ao atual slide 35 e permanece nessa versão.
- RA-36-01, referente do campo da consulta, passa ao atual slide 37 e permanece nessa versão.
- Os valores das tabelas e seus denominadores continuam inalterados; os achados não justificam mudar os números.
- A regressão de sequência deve incluir 29→30→31→33→34. O novo exemplo explica a operação que antes estava só nomeada, mas não substitui o confronto visual dos gráficos ou o gate científico da versão final.
