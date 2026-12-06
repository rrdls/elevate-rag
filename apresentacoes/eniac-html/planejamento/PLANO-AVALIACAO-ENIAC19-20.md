# Replanejamento — protocolo19 e métricas20 da ENIAC

**Atualização de execução,19/10/2026:** seção2 implementada e revisada na ENIAC20, com mapa das métricas, referência separada, exemplo e falas sincronizadas. Ver `compacta/REVISAO.md`, seção “Revisão concluída — métricas ENIAC20”, e gate `validacao/cientifica/metricas20-v1.gate.json`. As seções1/3, referentes19/22, continuam pendentes; não considerar este plano inteiro executado. O texto abaixo preserva o planejamento original.

19/10/2026. Público: pesquisadores de Ciência da Computação, sem pressupor Engenharia Civil. Etapa atual: análise e planejamento, sem alteração de slides, roteiro ou PDF. A apresentação completa e os diagramas protegidos continuam fora do escopo de edição.

## 1. Slide19 — separar variável experimental de controle fixo

O problema não é haver relação entre recuperação e seleção. É apresentar `k` e `K` em um único painel, com o mesmo destaque e uma seta, sem separar visualmente o fator variado do limite fixado. Isso exige decifrar a diferença de caixa da letra enquanto o apresentador fala. A fala atual explica melhor essa distinção que a tela.

Manter o título formal “Configuração da avaliação experimental”. Substituir a frase introdutória longa por uma indicação curta da unidade de avaliação. Reorganizar o corpo em duas áreas independentes:

| Área | Conteúdo a apresentar | Decisão de composição |
| --- | --- | --- |
| Fatores comparados | Duas estratégias; dois LLMs; três limites da lista candidata | Esquerda, aproximadamente60% da largura útil. Três linhas, com nome do fator antes dos valores. |
| **Limite de candidatos — variável** | `k = 5, 10 ou 15`: máximo de serviços candidatos que chegam ao LLM para seleção | Terceira linha da área esquerda, destacada. Texto funcional maior que a letra isolada; não chamar de quantidade necessariamente recuperada. |
| **Limite da resposta — fixo** | `K = 3`: máximo de serviços SINAPI que o LLM pode retornar, em todas as condições | Área direita, aproximadamente40%. Mostrar “FIXO” e “até3 serviços na resposta”, não somente `K`. Sem seta ligando os parâmetros. |
| Condições comuns | Mesmas354 descrições, catálogo e temperatura0 | Faixa inferior, separada dos fatores. Não afirmar que todos os pós-controles são idênticos. |

Preservar os nomes GPT-5.4 nano e Gemini 3.1 Flash Lite. Explicar no roteiro que cada comparação fixa modelo e `k` e confronta as duas estratégias. As combinações dão 12 condições, organizadas em seis pares; não chamá-las de 12 repetições independentes nem usar `K` como número obrigatório de códigos retornados.

O reaproveitamento das etapas anteriores à recuperação pertence somente à proposta. Manter a explicação no roteiro e uma nota curta, sem competir com a distinção principal. A regra sobre saídas não resolvidas continua na fala e se conecta à definição de Hit na tela20.

## 2. Slide20 — preparar todas as famílias usadas nos resultados

Diagnóstico: o slide atual explica Candidate Recall@k e Hit@3, mas não apresenta F1, Hit de roteamento, saídas vazias, chamadas ou tokens. Logo, ainda não funciona como mapa das métricas das telas21–27. Não introduzir latência, preço ou métricas que não aparecem nesses resultados.

Título proposto: **“Métricas da avaliação”**. Priorizar leitura em três faixas, mantendo o exemplo didático útil:

| Faixa | Conteúdo e finalidade | Destino nos resultados |
| --- | --- | --- |
| Superior: recuperação versus seleção | Dois blocos: Candidate Recall@k e Hit@3. Preservar a referência `{A}`, candidatos `{A,B,C}` e saída `{B}`, com “acerto na recuperação” e “erro final”. Distinguir máximo da lista e máximo da resposta. | 21/22 |
| Intermediária: diagnóstico das etapas | Dois blocos menores: Hit para preservar ao menos um rótulo compatível em grupo/caderno/componente; F1 para comparar rótulos de classe e pares de atributos. Preparar a distinção entre essas medidas, sem chamar tudo de acurácia. | 23/24 |
| Inferior: indicadores operacionais | Quatro itens com unidade: vazios = contagem sem código final; chamadas = média por descrição; tokens = média por descrição, exibida em milhares; razão = tokens proposta/híbrido. | 25/27 |

**A referência é gabarito para avaliar as saídas, não entrada do recuperador.** Colocá-la acima dos dois blocos superiores como critério comum de conferência; não manter uma seta “referência→recuperação”. A única seta de processamento liga candidatos à seleção. Os códigosA/B/C permanecem explicitamente didáticos, não códigos SINAPI reais ou uma configuração experimental de três candidatos.

Explicitar na tela/fala que as medidas de presença contam descrições com ao menos uma alternativa aceitável, não a fração de todos os códigos-alvo. Hit@3 não certifica que todos os códigos devolvidos sejam corretos. Na faixa de etapas, indicar “diagnóstico da proposta”; nos resultados23/24 continuar mostrando métrica, configuração e denominador de cada subconjunto.

Reutilizar a definição de F1 e o crédito já presentes na fala23 e na completa, sem inventar nova convenção. Para atributos, preservar a média por descrição e o subconjunto com componente top-1 correto, com suporte do avaliador. Não transformar a síntese em uma fórmula microagregada diferente do resultado publicado.

Dimensionamento preliminar do corpo: cerca de300px para os blocos superiores,150px para diagnóstico e120px para operação, com intervalos coerentes com a grade. Corpo26–28px, títulos28–32px, sem diminuir fontes para acomodar excesso. Usar navy/teal/azul, painéis e ícones existentes; sem imagens novas. Medidas são um ponto de partida, não layout aprovado sem renderização. Se houver excesso no protótipo, cortar duplicações e revisar a composição antes de sacrificar legibilidade ou eliminar uma família de métricas.

## 3. Ajuste de fidelidade a encaminhar junto do pacote

O painel22 apresenta345/354 da proposta e294/354 do híbrido, mas depois mostra `Δ = 3`, cuja base é345 recuperados versus342 acertos finais **da proposta**. O342 não está no painel. Portanto, não basta manter a fala correta.

Recomendação: preservar o gráfico comparativo e separar os contrastes. No destaque entre métodos, usar a diferença correspondente ou não exibir delta. Se mantiver o destaque3, criar uma comparação explicitamente rotulada “Somente proposta · Gemini · k=15:345 com alvo nos candidatos→342 com alvo na resposta”. Não tratar a diferença de totais como identificação de três casos concretos sem examinar os registros por descrição. Não substituir cegamente3 por51 sem decidir qual pergunta o painel deve responder.

As duas contagens40 da baseline/k10 na tela25 são detalhes dos registros, não valores explicitados no artigo. A legenda atual já informa essa proveniência; preservar. Valores, barras, tabelas e ilustrações das outras telas não precisam mudar.

## 4. Sequência e aceitação da futura execução

1. Implementar apenas19/20 e o reparo semântico22, mantendo a completa e os dois diagramas protegidos.
2. Reexaminar redação e conexões18→19→20→21, além de22→23 e20→23/24/25/27, pela skill científica; não alterar os números publicados.
3. Ajustar a fala curta/N e a oral somente nos trechos necessários; recompilar a página oral se o canônico mudar.
4. Conferir em cada tela: qual entrada/saída é medida, regra de acerto, unidade, método e denominador. Nenhuma métrica pode surgir nos resultados sem preparação na20 ou definição explícita no uso.
5. Aplicar teste de leitura: o leitor identifica sem depender de maiúscula/minúscula o que varia e o que fica fixo; explica por que recuperar um alvo não implica selecioná-lo; distingue Hit de roteamento, F1 e indicadores de consumo.
6. Executar testes/build e inspeção localizada web/PDF, com padding, rótulos e conservações pertinentes. Reexportar o PDF somente depois das mudanças, conferir páginas afetadas e preservar as demais. Commit/push por pacote coerente.

Planejamento não equivale a implementação nem aprovação científica de um protótipo futuro. A auditoria atual e suas fontes estão em `compacta/REVISAO.md`; permanece necessária a revisão da versão efetivamente implementada.
