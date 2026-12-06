# Ponte entre problema, abordagem e pergunta — planejamento

18/10/2026. Estado: implementação e conferência concluídas. Público: Computação, sem pressupor domínio de construção civil. Manter o padrão navy/teal, a torneira como exemplo e a apresentação compacta de12 minutos. Não confundir a apresentação do artigo com a defesa da dissertação.

## Ajuste autorizado após a primeira implementação

- Título: “Da descrição ao catálogo SINAPI”. Apresentar os recursos antes de pressupor que o público já conhece a razão da combinação.
- Nomear “Grande modelo de linguagem (LLM)”, sem alterar a pergunta literal da dissertação na tela seguinte.
- Explicitar um limite específico da tarefa: interpretar o texto não comprova compatibilidade técnica com o catálogo. Trata-se da motivação do método, não de uma alegação geral sobre frequência de alucinações nem de eficácia já demonstrada pelo grafo.
- Manter dois painéis e duas setas rotuladas. À esquerda: papel do LLM, descrição curta e limite. À direita: papel do grafo e opções de acionamento do mesmo exemplo. Retirar códigos e chips que repetem a contextualização04; não repetir as três ilustrações.
- Não promover as opções a uma resposta: sensor, fechamento automático e alavanca continuam alternativas; o acionamento omitido permanece indefinido. O grafo não é uma garantia de seleção correta.
- Decisão posterior do autor: retirar a faixa azul do comparador e seu rodapé de recuperação. Baseline fica no bloco próprio, sem antecipação neste slide. Manter somente crédito CAIXA junto às opções e identificação “Exemplo didático” junto à entrada.
- Conteúdo em26–30px; opções e ressalva em24px; créditos em18px. Manter margens e espaço entre painéis, faixa e rodapé. Se houver excesso, reduzir redundância, não comprimir a fonte.
- Atualizar fala completa e compacta e recompilar; conferir04→05→06→07 na compacta. Não editar resultados, diagramas gerais, capas ou referências.
- Verificação localizada: confronto com artigo, introdução nova e código, gate científico do fragmento, testes existentes, navegador e PDF das duas versões. Reutilizar as inspeções comprovadamente preservadas.

Os itens a seguir preservam o planejamento inicial e seus fundamentos; a decisão atual acima substitui o título e a repetição de códigos da primeira composição.

## Diagnóstico nas fontes atuais

- Dissertação: `dissertacao-nova-versao-template-ufsc/textos/introducao.tex`, linhas18–40, distingue informação ausente, compatibilidade e semelhança textual;44–69 apresenta vinculação de entidades e os papéis dos modelos e do grafo;73–76 prepara a recuperação híbrida antes da pergunta.
- Artigo publicado: `artefatos-artigo/template-latex/sbc-template.tex`, introdução, linhas39–47. Encadeamento: identificação técnica não se reduz à semelhança; interpretação textual e conhecimento explícito; procedimento proposto; pergunta comparativa. Esta é a fonte do artigo vinculada ao compilador dos slides. `artefatos-artigo/tex-artefatos/introduction.tex` não é o texto canônico publicado e não deve substituí-lo.
- Compacta atual: fontes03→05→07 da completa. A tela06 da completa, que apresenta vinculação de entidades, ficou fora da seleção. A pergunta chega antes de uma preparação suficiente dos papéis de LLM, grafo, candidatos e desambiguação. A glosa da busca híbrida está abaixo da própria pergunta e não é pronunciada na fala compacta.
- Código consultado: `src/chain_kg/kg_store.py`, funções `get_component_attribute_combinations` e `search_services`, confirma opções derivadas dos registros, restrições de ramo e ordenação por coincidências. Não ilustrar o grafo como uma garantia de compatibilidade integral ou como preenchimento de atributos ausentes.

## Pergunta a transpor literalmente

Fonte: introdução da nova dissertação, seção “Questão de pesquisa e objetivo geral”, texto em `\textit{...}`. São38 palavras,245 caracteres; não substituir por uma paráfrase.

> em que medida um método em etapas, combinando modelos de linguagem e um grafo de conhecimento, melhora a vinculação de descrições de serviços a itens SINAPI, em comparação com recuperação híbrida seguida de desambiguação por modelo de linguagem?

A reprodução na tela deve preservar inclusive a redação “recuperação híbrida” e “desambiguação”. Quebras de linha e destaques tipográficos podem mudar; palavras e pontuação, não. A mesma pergunta deve permanecer consistente na completa e na compacta.

## Sequência recomendada

| Compacta | Função |
| --- | --- |
|03, mantida | Projeto, orçamento e referência SINAPI |
|04, mantida visualmente | Torneira: descrição informa algumas características, mas não o acionamento |
|05, nova na compacta | Preparar vinculação de entidades, complementaridade LLM/grafo e alternativa híbrida |
|06, atual05 | Exibir a pergunta literal e manter as três contribuições |
|07 em diante | Trabalhos relacionados e blocos atuais, sem eliminar conteúdo |

Implementação preferida: aproveitar a posição/fonte06 da completa para a ponte, reformulando essa composição antes da pergunta07, e incluí-la na seleção compacta. Assim, a completa continua com54 telas e a compacta passa de34 para35, sem duplicar uma definição de vinculação na completa. A numeração da compacta avança; os diagramas gerais mudam de11/15 para12/16 apenas no contador, sem editar figura, texto ou fala.

## Conteúdo e desenho da ponte

Título de trabalho: “Por que combinar modelos e grafo?”. O texto final ainda será redigido e revisado; os itens abaixo são requisitos de comunicação, não prosa cientificamente aprovada.

1. **Nomear a tarefa concretamente.** Descrição de projeto→serviço identificado por código SINAPI; introduzir “vinculação de entidades”, com crédito a Sevgili já usado na apresentação. O alvo não é apenas reconhecer que o objeto é uma torneira.
2. **Explicar o papel do modelo neste método.** Interpretar o texto e escolher entre opções fornecidas. Usar a descrição da torneira já apresentada, sem inventar uma resposta observada nem inferir sensor a partir da entrada que omite o acionamento.
3. **Explicar o papel do grafo neste método.** Organizar opções, relações, atributos e serviços do catálogo e disponibilizá-los às decisões e à recuperação. Mostrar que o grafo participa das escolhas intermediárias, não somente como filtro depois de uma resposta livre.
4. **Tornar a complementaridade visível.** Uma composição coordenada: trecho textual destacado à esquerda, pequena representação do catálogo à direita; chamadas identificam interpretação e conhecimento consultável. Setas rotuladas para opções fornecidas pelo grafo e escolhas usadas na consulta, sem reproduzir o pipeline completo. Evitar apenas duas caixas genéricas intituladas “LLM” e “KG”.
5. **Preparar a comparação na parte inferior.** Mini-fluxo de uma linha: busca por semântica+termos (recuperação híbrida)→serviços candidatos→escolha pelo modelo (desambiguação). Esta introdução funcional vem antes de esses termos aparecerem na pergunta. Embeddings, pesos, fusão e RRF continuam no bloco próprio do comparador.

Prioridades: uma mensagem central, pouco texto, elementos nativos HTML/SVG e a linguagem visual já aprovada. Não gerar outro bitmap de diagrama. Não repetir as três ilustrações do slide04 ou a tabela de atributos posterior. A figura é uma explicação do procedimento, não um novo resultado experimental.

## Ajuste da tela da pergunta

- Substituir somente a pergunta abreviada pela redação literal da dissertação.
- Conservar representação, método e avaliação como as três contribuições.
- Transferir a definição introdutória de recuperação híbrida para a ponte, onde prepara a pergunta, liberando espaço.
- Reequilibrar a altura dos cartões para acomodar a pergunta mais longa, preservando a leitura e o tamanho do texto; não reduzir indiscriminadamente as fontes.
- A fala pode sintetizar a pergunta exibida, sem exigir a leitura de cada palavra. Não confundir “comparar duas estratégias completas” com “isolar o efeito causal do grafo”.

## Limites que não podem desaparecer

- O grafo não revela uma informação omitida no projeto; alternativas podem continuar abertas.
- Restringir opções e pontuar correspondências não garante que toda resposta final seja tecnicamente correta.
- A comparação não é “conhecimento versus ausência de conhecimento”: o comparador também utiliza os mesmos serviços e seus metadados. Diferem os caminhos de geração dos candidatos e os controles/contextos descritos no trabalho.
- A motivação deve explicar por que investigar a combinação; não declarar sua eficácia antes dos resultados nem prometer que o LLM resolve o problema sozinho.
- Usar a dissertação para detalhar a explicação do artigo, sem apresentar seus aprofundamentos como experimentos adicionais publicados.

## Tempo e fala — proposta inicial

Orçamento atual:11:16 de fala+0:44 de reserva. Proposta de encaixe, a confirmar com o texto e o ensaio:

- Ponte: cerca de30s.
- Contexto04:28→22s, retirando da fala repetições das chamadas já visíveis e a antecipação dos quatro atributos, sem perder a ambiguidade nem o estatuto didático.
- Pergunta/contribuições: manter inicialmente15s de síntese, com a pergunta completa disponível na tela; rever após ensaio, sem prometer que sua leitura integral cabe nesse tempo.
- Total inicial:11:40 de fala+0:20 de reserva. Não retirar resultados, conclusões, próximos passos, capas ou referências. Se a fala exigir mais tempo, reequilibrar a abertura antes de declarar cumprido o limite.

Sincronizar a fonte editável dos dois roteiros, suas saídas compiladas e a teclaN após implementação. Conferir a transição torneira→ponte→pergunta→relacionados, não apenas a nova tela isolada.

## Fontes e verificação na implementação

- Reaproveitar fontes consultadas e referências existentes para o mesmo conteúdo. Se a redação acrescentar uma afirmação externa geral sobre LLMs ou grafos, consultar a fonte primária pertinente antes de aprová-la; a introdução da dissertação não substitui essa consulta. Pan2024 é uma possibilidade identificada pela dissertação, não uma leitura nova realizada neste planejamento.
- Aplicar a skill científica às frases novas/alteradas e suas conexões, com revisão localizada e gate do escopo efetivo; este plano não aprova texto ainda não redigido nem os gates exaustivos históricos.
- Conferir a pergunta renderizada contra a extração literal do LaTeX.
- Preservar os diagramas protegidos, resultados e falas não afetadas; ajustar somente as dependências reais da sequência.
- Build, testes existentes, navegador e notas integrais; exportar ambos os PDFs e inspecionar as páginas alteradas. Reaproveitar inspeções comprovadamente preservadas, sem iniciar outra auditoria gigante.
- Atualizar andamento e salvar um pacote coerente com commit/push.

Fechamento:54/35 telas; build e66 testes, navegador e PDFs atualizados; gate localizado24/308 aceito. Falas/tecla N sincronizadas; orçamento11:40+0:20 sujeito a ensaio. Checkpoint8a502997d enviado; evidências e documentação no pacote final. Novas demandas do autor compõem uma etapa separada.
