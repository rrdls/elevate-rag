# Evidências, mecanismos e relato científico

Aplicar estes perfis conforme a função e o desenho do estudo. Uma exigência de outro domínio não se torna universal. Informações desconhecidas ficam visíveis; exigências materiais ausentes impedem aprovar a alegação correspondente.

## Afirmações e fontes

Para cada proposição externa, identificar entidade, relação, contexto e força da afirmação. Consultar a fonte que apoia exatamente esse conteúdo. Conferir identidade, versão e trecho de suporte. Distinguir fonte primária, revisão, preprint, documentação técnica, dado próprio e interpretação do autor.

Aplicar obrigatoriamente [atribuição e referências](attribution-and-references.md). Conceitos, definições, métodos, números, sínteses e resultados de terceiros exigem citação explícita em cada frase que os afirma, mesmo reescritos. O crédito não pode existir apenas no registro interno: precisa aparecer no texto entregue e apontar para uma entrada bibliográfica existente e verificada. Não fabricar citações para frases exclusivamente próprias; comprovar sua origem e suas evidências correspondentes.

Uma citação na frase não prova suporte. Se a fonte mostra associação em uma amostra, ela não sustenta automaticamente causalidade ou universalidade. Se apenas parte de uma frase é apoiada, dividir atribuições. Se a fonte só foi localizada por metadados, registrar a leitura como pendente.

Na redação científica, separar observação, explicação plausível e proposta. Não usar o modelo de linguagem como fonte primária de fatos. Não inventar DOI, número de página, autoria, trecho citado ou referência para preencher lacunas. Conferir condições de citação, atribuição e uso quando materiais ao trabalho.

## Números, medidas e comparações

Registrar nome da medida, fórmula, unidade, direção, universo, denominador, agregação e condição experimental. Confrontar com os registros geradores. Percentual, ponto percentual e variação relativa são distintos. Média exige identificar sobre quais unidades e com que ponderação foi calculada.

Um acerto entre três saídas não significa que as três são corretas. Uma recuperação que encontra um alvo não mede necessariamente a recuperação de todos os alvos. Medidas com o mesmo nome podem ter definições diferentes entre trabalhos; a comparação exige conferir essas definições.

Explicitar comparador e condições. Evitar selecionar apenas a melhor configuração de um método e a pior do outro. Identificar mudanças de amostra, filtros e subconjuntos. Manter arredondamentos consistentes e não apresentar precisão superior à permitida pelos dados.

Custos financeiros exigem base de preços, período e convenção de contabilização; tokens, chamadas e tempo são indicadores próprios. Não transformar ganho de uma métrica em benefício econômico, ganho de segurança ou adoção prática sem avaliação dessas propriedades.

## Estatística e causalidade

Adequar inferência ao desenho, dependência entre observações, amostragem e medida. Quando aplicáveis, relatar magnitude e incerteza, hipóteses do modelo, repetições e análises planejadas ou exploratórias. Não inventar testes ou intervalos para satisfazer a redação.

Significância estatística não é magnitude prática. Um p-valor não fornece, por si, probabilidade de a hipótese ser verdadeira. Um resultado não significativo não demonstra equivalência ou ausência de efeito. Ausência de detecção precisa ser ligada à capacidade do procedimento.

Alegações causais exigem desenho e pressupostos de identificação documentados. Uma comparação de sistemas completos não isola automaticamente o efeito de um componente. Uma explicação plausível deve ser identificada como interpretação ou hipótese e considerar alternativas compatíveis com a evidência.

Não tornar um teste específico obrigatório em todo estudo. Estudos formais, qualitativos, de projeto e exploratórios têm evidências e critérios diferentes; a precisão do relato permanece obrigatória.

## Métodos empíricos e computacionais

Descrever por que o desenho responde à pergunta e como produz evidências. Identificar unidade de observação, seleção, critérios de exclusão, transformação, análise e controles. Registrar desvios e falhas relevantes. Distinguir descrição do artefato de demonstração de eficácia.

Para cada mecanismo material, tornar recuperáveis entrada, representação, operações, parâmetros, saída, limites e falhas. Nome de produto ou biblioteca não explica uma transformação. Informar versões e fronteiras delegadas; dependência opaca ou mutável exige limitação explícita.

Quando a afirmação descreve um artefato computacional próprio, confrontar código, configurações e registros autorizados, não somente READMEs, Markdown ou uma síntese de artigo. Distinguir instrução no prompt de validação executada, valor padrão de configuração experimental e possibilidade de execução de resultado efetivamente registrado. O código explica o mecanismo, mas não comprova sozinho amostra, configuração usada ou desempenho. Divergência entre relato e implementação exige esclarecer a versão e corrigir a afirmação ou manter a pendência; não alterar o código para fazer uma narrativa prévia parecer verdadeira sem autorização para essa implementação.

Em recuperação de informação, explicar representação indexada, consulta, similaridade, filtros, combinação, ordenação, desempates e corte quando afetarem resultados. Em modelos de linguagem, explicar contexto oferecido, instrução, estruturação, validação, configuração, tentativas e tratamento de erro. Temperatura zero e JSON válido não garantem correção semântica.

Em processamento documental, explicar unidade, segmentação, limpeza, duplicidades e proveniência. Em ontologias, distinguir esquema e instâncias, relações e axiomas, consultas e inferência efetiva. Contagens ou leitura sintática não verificam sozinhas qualidade conceitual ou fidelidade às fontes.

### Teste bloqueante de reconstrução dos mecanismos

Construir um inventário localizado dos mecanismos materiais do escopo, incluindo conceitos necessários à sua explicação. Para cada mecanismo, o revisor deve conseguir responder, somente com o texto e suas remissões acessíveis:

1. O que é, qual problema local resolve e em que difere dos conceitos próximos?
2. O que entra, como a informação é representada e quais transformações produzem a saída?
3. Quais parâmetros, condições e regras de ordenação, decisão ou validação afetam essa transformação?
4. É possível acompanhar um exemplo, uma consulta, um cálculo ou um pseudocódigo quando a descrição verbal não basta?
5. O que a saída significa, o que não demonstra e quais falhas ou limitações permanecem?
6. O que pertence à teoria publicada, ao código observado e à configuração efetivamente comprovada, inclusive nas fronteiras delegadas?

Registrar o percurso de reconstrução, as definições dependentes e as âncoras correspondentes em F12/F16, S02 e D06/D09; não marcar esses critérios por mera presença de termos ou citações. As seis perguntas são um teste funcional, não títulos obrigatórios nem exigência de uma fórmula para toda frase. Dimensionar a profundidade ao público e à importância no argumento.

Examinar sempre se um exemplo trabalhado é necessário. Na metodologia, dar atenção especial à transformação dos campos de entrada, às escolhas intermediárias, a consultas, pontuações, desempates, cortes e validações: se a descrição não permite acompanhá-los, mostrar uma instância completa ou casos contrastantes e interpretá-los. Na representação vetorial, distinguir texto de entrada, codificador, vetor de saída e cálculo posterior; uma ilustração numérica inventada não pode ser chamada de saída real. Na regra de rejeição, um caso negativo pode ser necessário para tornar seu alcance verificável. Exemplos não substituem definições, evidências do método nem avaliação de frequência de sucesso.

Rejeitar mecanismos materialmente apenas nomeados, exemplos sem interpretação, fórmulas sem notação e remissões que remetem novamente a uma marca. Não promover instrução a validação, similaridade a aceitabilidade nem documentação atual a configuração histórica. Explicação algorítmica não exige acesso a todos os pesos de um modelo, mas uma fronteira fechada não pode ocultar operações públicas que poderiam ser consultadas.

Ao alegar reprodução, dizer o que pode ser reproduzido: análise de registros preservados, execução do artefato ou estudo independente. Relacionar tabelas e figuras aos dados e comandos geradores. Um repositório disponível não comprova que a execução foi verificada.

## Estudos qualitativos, formais e secundários

Em estudos qualitativos, relacionar interpretações a registros, categorias e procedimentos de análise; explicitar contexto, posição do pesquisador, variação e casos discordantes quando pertinentes. Frequência de menções não substitui a justificativa de uma interpretação.

Em trabalhos formais, definir objetos, hipóteses, domínio, notação e conclusão. Conferir quantificadores e a cadeia de demonstração. Exemplo não prova universalidade; hipótese necessária não pode ser omitida para melhorar a frase.

Em revisões, explicar como as fontes foram escolhidas e comparadas. Um estudo denominado sistemático exige procedimento compatível e documentado. Uma leitura narrativa não pode ser apresentada como busca exaustiva. “Não relatado” e “não realizado” são afirmações diferentes.

## Funções de seções

- Introdução: contexto suficiente, problema delimitado, necessidade sustentada, propósito e escopo.
- Fundamentação: conceitos de que o leitor depende, suas definições e consequências para a pesquisa.
- Trabalhos relacionados: síntese e comparação por dimensões explícitas, com lacuna proporcional às fontes consultadas.
- Método: lógica científica e procedimentos examináveis; artefato especificado e decisões justificadas.
- Avaliação: unidades, dados, referências, comparadores, medidas, condições e análise.
- Resultados: observações com denominadores, configuração, falhas e incerteza pertinente.
- Discussão: resposta, interpretação, alternativas, comparação e limites.
- Conclusão: síntese e contribuições demonstradas, sem nova evidência ou expansão silenciosa de escopo.
- Resumo e título: correspondência com o estudo efetivamente relatado; formato conforme contrato e venue.

Essas funções não impõem uma arquitetura fixa. Resultados e discussão podem coexistir; a distinção entre observar e interpretar deve continuar visível.

## Figuras, tabelas, fórmulas e legendas

Conferir função, fonte, unidades, símbolos, denominadores, escala, configuração e legibilidade. Uma legenda deve permitir interpretar o objeto sem conhecimento privado. Ilustração, registro real e simulação precisam estar identificados.

Confrontar valores e relações com a narrativa e com os materiais geradores. Examinar a renderização quando disposição, fórmulas, eixos ou tamanho alterarem a interpretação. Um diagrama não deve incluir mecanismo inexistente; um apêndice não deve esconder uma explicação central.

## Ética, autoria e transparência

Verificar declarações materiais de consentimento, aprovação, privacidade, licença, conflitos, financiamento, autoria e uso de IA conforme desenho e regras aplicáveis. Não inventar registros nem aplicar automaticamente exigências de outra disciplina. Manter revisão humana responsável sobre conteúdo científico, fontes e submissão.

Não remover resultados negativos ou restrições para criar uma narrativa de sucesso. Não modificar dados, perguntas, limiares ou rótulos silenciosamente depois de observar resultados. Mudanças legítimas precisam de explicação e distinção entre planejado e exploratório.
