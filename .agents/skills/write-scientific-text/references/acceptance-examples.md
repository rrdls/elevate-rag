# Exemplos de aceitação, rejeição e evidência insuficiente

Os exemplos são sintéticos. Números, estudos e nomes aqui não representam experimentos reais. As versões aceitáveis dependem do contexto explicitamente fornecido; não copiar suas informações para um manuscrito.

## 1. Avaliação aberta

Rejeitar: “O método é muito eficiente e robusto.” Faltam propriedade, condição e evidência.

Aceitar sob registros correspondentes: “Nas dez execuções avaliadas, o método processou cada entrada em até 2 s; sob as três perturbações definidas na seção de avaliação, a taxa de acerto variou de 80% a 82%.” Essa formulação informa medidas e condições. Não implica eficiência ou robustez em qualquer cenário.

## 2. Comparação incompleta

Rejeitar: “O resultado foi 10% melhor.” Falta medida, comparador e base da diferença.

Aceitar sob registro: “A taxa de acerto aumentou de 70% para 80%, uma diferença de 10 pontos percentuais, no mesmo conjunto de 100 entradas.” A variação relativa seria outra medida e não deve ser confundida com pontos percentuais.

## 3. Pronome ambíguo

Rejeitar: “O modelo consulta o índice e o grafo. Ele elimina os candidatos.” Há referentes possíveis e agente indeterminado.

Aceitar se corresponde ao mecanismo: “O sistema consulta o índice e o grafo. Uma regra aplicada aos candidatos recuperados elimina aqueles cujo diâmetro contradiz o da entrada.” Se a regra não foi documentada, o reparo fica em UNKNOWN, não se inventa essa operação.

## 4. Conectivo sem inferência

Rejeitar: “O catálogo contém 500 serviços. Portanto, o método é preciso.” O tamanho não implica a qualidade.

Aceitar se o objetivo for apresentar o universo: “O catálogo contém 500 serviços. Esse conjunto define o universo de entidades utilizado na avaliação.” A precisão exige resultados próprios, apresentados em outro movimento.

## 5. Causalidade excessiva

Rejeitar numa comparação observacional: “O uso do grafo causou a melhoria.” A comparação do método completo não isola essa causa.

Aceitar no escopo descritivo: “O método que utiliza o grafo apresentou maior taxa de acerto nas configurações avaliadas.” Uma explicação do mecanismo pode ser discutida como hipótese; sua comprovação exigiria desenho adequado.

## 6. Métrica mal interpretada

Rejeitar quando a medida é existencial: “A saída de três itens estava correta em 90% das entradas.” Pode sugerir que todos os itens estão corretos.

Aceitar com definição: “Em 90% das entradas, ao menos um dos até três itens retornados pertencia ao conjunto de referência.” Isso não avalia a correção dos demais itens.

## 7. Significância e ausência

Rejeitar: “p > 0,05 demonstra que os métodos são equivalentes.” O teste de diferença não fornece automaticamente evidência de equivalência.

Aceitar quando sustentado: “O teste aplicado não rejeitou a hipótese nula sob o limiar adotado. Essa análise não estabeleceu equivalência entre os métodos.” Descrever o teste e a incerteza conforme o registro real.

## 8. Fonte que apoia apenas parte da frase

Contexto: a fonte relata uso de planilhas, mas não mede erros financeiros.

Rejeitar: “Planilhas são usadas na construção e sua automatização elimina os erros de orçamento [Fonte].” A segunda proposição excede a fonte.

Aceitar apenas a proposição apoiada: “A fonte descreve o uso de planilhas no fluxo analisado [Fonte].” Para a alegação de eliminação de erros, exigir evidência própria ou remover a promessa.

## 9. Proposta narrada como resultado

Contexto: há somente um plano de experimento.

Rejeitar: “O experimento confirmou a superioridade do método.” Não houve execução.

Aceitar: “O experimento proposto comparará as estratégias pela medida definida no protocolo.” Não prometer o resultado antes da execução.

## 10. Ferramenta como explicação

Rejeitar como descrição completa: “O banco recupera os serviços adequados.” A adequação e a transformação estão ocultas.

Aceitar se confirmado: “A consulta seleciona serviços vinculados ao componente escolhido e ao valor nominal extraído; os resultados são ordenados pela regra definida no algoritmo.” Documentar a regra e suas falhas. Se o mecanismo não é observável, explicitar a fronteira, não preenchê-la por suposição.

## 11. Palavra de risco legítima

Contexto: o domínio e a demonstração estão apresentados.

“Para todo inteiro par n, n² é par” pode ser aceitável. “Todo” não é proibido: o domínio e a demonstração sustentam a universalidade. “O método sempre acerta” exige uma evidência muito diferente e não é autorizado por dez casos favoráveis.

## 12. Negação e condição

Rejeitar se a intenção era excluir apenas uma condição: “O método não usa atributos inconsistentes com o catálogo e componentes.” A ligação da negação e do segundo objeto é ambígua.

Reparar conforme a intenção real: explicitar separadamente quais atributos são rejeitados e como os componentes são usados. Nenhuma versão é automaticamente correta sem confirmar essa intenção.

## 13. Parágrafos desconectados

Rejeitar como sequência argumentativa: um parágrafo define classes do catálogo e o seguinte começa relatando redução de custo sem procedimento ou transição.

Revisar a função do segundo parágrafo. Se ele apresenta avaliação, anunciar o movimento e definir a base da medida. Se o custo não foi medido, remover ou qualificar a alegação. Um conectivo entre os dois não corrige a lacuna científica.

## 14. Revisão que altera autoria intelectual

Contexto: o autor descreve um estudo exploratório com resultado misto.

Rejeitar a transformação em “demonstramos a superioridade definitiva”. A edição muda desenho e conclusão. Aceitar uma reorganização que preserve o caráter exploratório, os resultados mistos e as condições.

## 15. Gate verde sem revisão válida

Um arquivo JSON com todos os estados em PASS e motivos genéricos não é revisão. O gate deve rejeitar motivos vazios, ausência de âncoras, NAs indevidos, critérios omitidos e hashes antigos.

Mesmo um registro estruturalmente aceito pode conter um julgamento científico incorreto. A responsabilidade do revisor é examinar os testes e as fontes; a função do código é impedir omissões e adulterações do protocolo, não resolver o significado científico sozinho.

## 16. Fonte única competente versus concentração insuficiente

Uma descrição delimitada das definições de um catálogo pode usar seu manual oficial como fonte principal, com citação em cada frase factual e versão consultada explícita. Não se rejeita esse caso apenas por haver uma obra nem se acrescentam artigos sem função.

Em contraste, afirmar consenso de toda uma área com base em um estudo e em textos que o reproduzem é concentração inadequada. As reproduções não acrescentam independência. Exigir cobertura proporcional ou restringir a afirmação; deixar a lacuna UNKNOWN até o confronto. Não há um número universal de referências que transforme o segundo caso no primeiro.

## 17. Instrução não é validação executada

Contexto sintético: o prompt pede copiar um código da lista, mas o programa só limita o número de saídas e preserva as strings retornadas. Rejeitar “o programa rejeita todo código fora da lista”. Descrever a instrução e o limite realmente implementados, ou registrar a divergência como pendência. Não implementar uma validação nova para justificar o texto se o pedido é apenas de redação/revisão.

## 18. Algoritmo apenas nomeado e fronteira realmente indisponível

Rejeitar como fundamentação completa: “Usa-se busca híbrida com embeddings e BM25 no banco vetorial [Documentação].” A referência não explica vetor, evidência lexical, pontuação, fusão, ordenação nem corte. Acrescentar esses mecanismos com fontes consultadas e, quando necessário, um exemplo que o leitor consiga acompanhar; conferir os conceitos dependentes, não só a ferramenta final.

Não reparar com “a biblioteca é uma caixa-preta” quando seu algoritmo e contrato são públicos. Tampouco inventar a arquitetura privada de um modelo: explicar o mecanismo publicado usado como referência e separar o que foi efetivamente observado na interface. Se a configuração histórica do servidor não foi preservada, dizer isso e limitar a alegação; o padrão de uma documentação atual não prova o valor usado no experimento.

## 19. Termo não apresentado numa ressalva

Contexto sintético: o público não conhece o termo técnico, e a definição só aparece na seção seguinte.

Rejeitar em F12: “Os vetores estipulados não são embeddings observados.” O caráter ilustrativo está claro, mas a negação ainda exige compreender embedding. Ter explicado coordenadas e multiplicação matricial não cobre essa dependência terminológica.

Reparar conforme o mecanismo e a fonte consultada: apresentar antes o embedding de token como o vetor selecionado na tabela aprendida do vocabulário; ao introduzir a representação da descrição inteira, distinguir explicitamente as duas unidades. O reparo deve preservar a ressalva sobre números estipulados e rever usos posteriores, não chamar o exemplo de execução real. O gate rejeita um F12 reprovado mesmo quando os cálculos e a classificação sintética passam; não identifica sozinho termos indefinidos.
