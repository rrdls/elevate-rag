# Planejamento de revisão dos trabalhos relacionados — ENIAC

19/10/2026. Planejamento editorial concluído; implementação e aprovação científica da nova redação ainda não executadas. Escopo: apresentação ENIAC, slide07 e falas curta/N e oral, com fronteiras06/08. Não alterar o artigo publicado, a dissertação, a apresentação completa ou os diagramas protegidos. Público: pesquisadores de Ciência da Computação. Linguagem formal, sem títulos retóricos. A dissertação não substitui o posicionamento do artigo nesta tarefa.

## 1. Diagnóstico do material atual

- O slide07 agrupa os antecedentes em textos de custos e grafos/modelos de linguagem, mas a fala07 ainda percorre os quatro autores em sequência. O bloco inferior informa nosso alvo/recorte, sem desenvolver a lacuna que conecta as linhas. Fontes: `compacta/deck.json`, tela07, e `compacta/ROTEIRO-ORAL-SEM-LIMITE.md`, fala07.
- A seção Related Work do artigo contém uma articulação adicional sobre Entity Linking e geração/desambiguação de candidatos. Essa articulação não é explicada na fala07 atual. Fonte: [artigo, segundo parágrafo da seção](../../../artefatos-artigo/template-latex/sbc-template.tex), linhas59–60; comparação com a fala07.
- O artigo inclui Stellmacher2025 no grupo de grafos/LLMs, mas esse estudo não aparece no slide07 nem na fala correspondente. Fonte: artigo, terceiro parágrafo da seção, e seleção atual das telas08/09 da completa.
- Não há necessidade de reproduzir toda a revisão bibliográfica do artigo na tela. É necessário conservar o raciocínio e os antecedentes que afetam a delimitação da lacuna, em vez de escolher apenas estudos fáceis de diferenciar.

## 2. Conteúdo efetivamente confrontado nesta análise

Consulta focal à bibliografia já citada no artigo, não busca temática exaustiva nem atualização da revisão da dissertação. Páginas primárias consultadas em19/10/2026; as representações locais anteriores foram usadas para confronto. Resumos não foram tratados como leitura integral.

| Estudo | Conteúdo positivo que pode fundamentar o planejamento | Extensão consultada nesta rodada | Consequência para a revisão |
| --- | --- | --- | --- |
| Gatto2025 | Classificação hierárquica de descrições de custos e extração de informações para uma base de dados. [Fonte primária](https://ec-3.org/publication/ec32025_370/) | Resumo da editora e transcrição local do Abstract | Distinguir a saída relatada da identificação de um serviço SINAPI; não inferir ausência de todo mecanismo de vinculação apenas pelo resumo. |
| Sousa2025 | Dataset de itens de contratação pública em português para classificação multirrótulo, com ampliação sintética por LLM. [Fonte primária](https://ec-3.org/publication/ec32025_454/) | Resumo da editora e snapshot local | Reconhecer a contribuição de dados/classificação; não apresentá-lo como tentativa fracassada de resolver nossa tarefa. |
| Boscariol2024 | Proposta de combinação de grafos e LLMs para gestão de informações de ativos, contemplando criação do grafo e consultas. [Fonte primária](https://ec-3.org/publication/ec32024_286/) | Resumo primário e trecho local anteriormente preservado | Rejeitar a alegação de que a combinação de LLM e grafo é ausente ou exclusiva do nosso trabalho. |
| Iranmanesh2025 | Uso de Graph-RAG para recuperar propriedades e relações em dados IFC por consultas em linguagem natural. [Fonte primária](https://ec-3.org/publication/ec32025_366/) | Resumo da editora e snapshot local | Reconhecer consulta apoiada em grafo; delimitar nosso alvo e a organização das decisões sem negar capacidades não examinadas. |
| Stellmacher2025 | Seleção de produtos sustentáveis com extração/estruturação de dados, requisitos e grafo; o texto também descreve classificação STLB, correspondência com requisitos e consultas GraphRAG. [Página](https://ec-3.org/publication/ec32025_236/) e [PDF](https://ec-3.org/wp-content/uploads/2025/10/EC32025_236.pdf) | Resumo, objetivo p.3, processamento p.5–6, resultados/consultas e conclusão p.6–7 do PDF; não se declara revisão integral de todas as referências | Incluir no exame de posicionamento. É inadequado opor nosso trabalho a um conjunto supostamente sem padrões, restrições, etapas ou apoio à seleção. |

Identidade dos cinco trabalhos confrontada com título/autoria/DOI das páginas oficiais e com `artefatos-artigo/template-latex/sbc-template.bib`. Não se compararam os números de desempenho dessas pesquisas com os nossos.

## 3. Delimitação da lacuna

### Conclusão para orientar a redação

O posicionamento apresentado no último parágrafo de Related Work é o uso do grafo derivado do SINAPI como camada de restrições nas decisões intermediárias e na recuperação de candidatos de uma vinculação em etapas a serviços padronizados; o artigo também destaca a preservação de saídas para diagnóstico por etapa. Fonte: artigo ENIAC, Related Work, parágrafo final, e Proposed Approach.

Recomendo trabalhar com **uma lacuna central de integração**, com aspectos técnicos associados, não fabricar três ausências independentes a partir das três contribuições. A nova redação deverá explicar qual necessidade de vinculação a serviços de um catálogo técnico permanece no recorte comparado e como a organização proposta responde a ela. A lacuna não deve se resumir ao nome SINAPI nem à mera adoção de grafos.

Aspectos a confrontar antes de fechar uma afirmação negativa:

1. Alvo: correspondência de descrições de projeto com entidades de um catálogo de serviços de custos, e não apenas categoria, campo extraído ou resposta textual.
2. Representação: conhecimento técnico do próprio catálogo, com classes, cadernos, componentes e pares atributo–valor relacionados aos serviços.
3. Uso na vinculação: opções desse conhecimento nas decisões intermediárias e consultas para produzir a lista de candidatos antes da desambiguação final.

Essa enumeração define a combinação a investigar, **não prova que cada aspecto esteja ausente em todos os antecedentes**. A evidência positiva consultada permite comparar objetivos e saídas; os resumos, isoladamente, não autorizam a negativa ampla sobre mecanismos. Antes da implementação, conferir as seções metodológicas necessárias dos estudos mais próximos, em particular Stellmacher, Boscariol e Iranmanesh. Não pedir ao usuário fontes acessíveis ao agente.

Não transformar diagnóstico intermediário em uma lacuna geral de ausência de rastreabilidade: nesta análise não foi demonstrado que todos os estudos relacionados careçam desse recurso. Apresentá-lo como propriedade/contribuição do nosso trabalho, se necessário à fala, sem alegação de exclusividade.

### Formulações a rejeitar

- “Não existe Entity Linking nesses trabalhos/na construção”, sem delimitação e exame suficiente.
- “Os trabalhos não combinam LLM e grafo.”
- “Os grafos existentes apenas armazenam dados/não apoiam decisões.”
- “Não há uso de padrões, restrições ou etapas.”
- “Nosso grafo garante compatibilidade ou elimina alucinações.”
- Confundir diferença de objetivo com deficiência de uma pesquisa que não pretende resolver nossa tarefa.

## 4. Planejamento do slide07

Manter uma tela de trabalhos relacionados na mesma posição, entre pergunta/contribuições06 e fluxo geral08. Título formal: “Trabalhos relacionados”; manter moldura, cores navy/teal, tipografia e ícones atuais.

Composição prevista:

1. Duas sínteses de antecedentes, sem um cartão ou uma crítica por autor: processamento de textos de custos/contratação; grafos e LLMs na construção. Manter créditos explícitos junto de cada afirmação externa. Considerar Stellmacher no segundo grupo, sem encolher fontes para acomodar uma lista.
2. Área inferior com maior hierarquia para a lacuna delimitada, relacionando tarefa e uso operacional do conhecimento do catálogo. Não repetir apenas “nosso alvo” nem apresentar lista genérica de tecnologias ausentes.
3. Uma conexão breve com a abordagem apresentada, sem reexplicar o slide05 nem copiar o diagrama08. Se lacuna e resposta ficarem redundantes, manter a lacuna na tela e desenvolver a resposta na fala/transição.

Não usar uma matriz de verificações que transforme UNKNOWN em ausência. Não adicionar desenhos decorativos. Reservar o detalhamento por estudo ao material de preparação e às referências; as citações continuam visíveis e a síntese não elimina sua rastreabilidade.

## 5. Planejamento da fala

A fala deve recuperar os quatro movimentos argumentativos da seção Related Work, sem tradução literal e sem catálogo de autores:

1. Explicar quais problemas de textos de custos os antecedentes tratam e qual é a natureza de suas saídas. Usar Gatto/Sousa como apoio, não como uma lista de defeitos.
2. Situar formalmente Entity Linking e relacionar geração de candidatos e desambiguação à tarefa do trabalho. Não dizer que a tarefa é inédita; aproveitar a definição já dada05, sem repeti-la integralmente. Distinguir enquadramento conceitual de configuração da baseline, que será detalhada depois.
3. Reconhecer explicitamente as combinações de grafos e LLMs em gestão de ativos, consulta de edificações e seleção de produtos, conforme o artigo. Não reduzir o terceiro caso a simples similaridade textual ou omitir requisitos/padrões que enfraqueceriam uma crítica genérica.
4. Explicar a lacuna específica adotada pelo artigo, com escopo proporcional à evidência consultada. Conectar cada aspecto relevante às decisões/candidatos da proposta, sem alegar garantia de correção ou novidade absoluta.
5. Encerrar com a transição para08: o diagrama seguinte apresenta a organização concreta dessa proposta, e não uma repetição da motivação geral para usar LLM e grafo.

Produzir duas versões sincronizadas: notasN/fala curta para apresentação; fala oral desenvolvida para estudo, sem limite de extensão. Não presumir que a fala longa cabe no tempo de30s atualmente atribuído07. Na versão curta, testar uma síntese aproximadamente65–80 palavras e verificar o tempo em ensaio; reajustar o orçamento do roteiro apenas se autorizado/necessário, sem retirar conteúdo essencial de outros slides silenciosamente.

## 6. Execução proposta e critérios de aceitação

1. Fechar o confronto focal dos mecanismos necessários. Registrar suporte positivo, inferências e negativas não verificadas; não iniciar uma nova revisão sistemática nem modificar o capítulo3.
2. Redigir o conteúdo do slide e as duas falas como um pacote argumentativo com fronteiras06/08; usar a skill científica, citação por frase externa e gate atual antes de chamar a redação de aprovada. O planejamento não é esse gate e os registros antigos não aprovam a nova versão.
3. Conferir identidade/versão/entrada de qualquer referência acrescentada, principalmente Stellmacher; reaproveitar fontes preservadas quando íntegras. Conservar as referências existentes.
4. Implementar somente após a decisão de executar este plano. Não alterar a pergunta, dados, resultados, conclusões, completa ou diagramas08/16.
5. Inspecionar composição e legibilidade web/PDF07; build/testes e sincronização de notasN/página oral; comparar as demais telas/páginas para preservar os exames válidos. Usar os scripts e o relatório existentes, sem novo integrador.
6. Fechar relatório e pacote Git com evidência e limitações. Não confundir planejamento concluído, consulta de resumo, fechamento bibliográfico e aprovação da nova prosa.

Aceitar somente se o público puder explicar: o que os antecedentes já contemplam; qual necessidade conjunta está sendo destacada como lacuna no recorte analisado; como o método proposto a aborda; e quais limitações permanecem. Rejeitar ausência universal sem suporte, desconhecimento do objetivo dos estudos, afirmação de superioridade sem comparação pertinente e títulos de efeito no lugar de conceitos explícitos.

## 7. Estado da entrega

Realizado: exame do artigo, slide/roteiro e fontes primárias listadas; confronto do argumento próprio com trechos do código `src/chain_kg/pipeline.py` (opções de classes e atributos) e `graphdb_store.py` (recuperação/ordenação de candidatos); diagnóstico e plano acima.

Pendente para execução: confronto metodológico focal restante, nova redação e seu gate, composição implementada, notasN/página, PDF e regressão. Não há pedido de download ao usuário neste momento. Nenhum slide, roteiro de produção, dado ou PDF foi alterado nesta tarefa de planejamento. A alegação geral de ausência da combinação nos antecedentes ainda não recebeu nova aprovação científica.
