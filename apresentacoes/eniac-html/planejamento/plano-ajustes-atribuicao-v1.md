# Próximo pacote: atribuição localizada e clareza editorial

Estado: planejamento anterior à edição. Após a interrupção de dois revisores, o coordenador assumiu a continuação e registrou o alcance efetivamente recebido em `retomada-pareceres-interrompidos-v1.md`. Os quatro reparos delimitados foram confrontados com as fontes necessárias e serão executados; isso não transforma o parecer parcial em aprovação de F21 ou do conjunto.

## Intervenções delimitadas

| Tela | Problema examinado | Intervenção candidata | Verificação necessária |
| --- | --- | --- | --- |
| 7 | A glosa escrita e falada apresenta a combinação densa/lexical sem crédito local. | Acrescentar as fontes pertinentes já consultadas na própria glosa e na frase correspondente da fala, sem antecipar o detalhamento das telas 23–26. | Confrontar as duas representações com as passagens primárias; conferir frase, objeto, conexão e quebra de linha. |
| 14 | O verbo “corrigem” pode sugerir qualidade assegurada, além da existência de alterações configuradas. | Considerar “aplicam ajustes de classificação declarados”, preservando a distinção entre operação e validação de qualidade/histórica. | Confrontar o achado estável com `normalization/normalize.py`, suas regras e o aplicador de curadoria; não inferir execução histórica pela mera existência do código. |
| 28 | A figura reapresenta códigos SINAPI reais sem crédito documental local. | Creditar a origem dos códigos na legenda do exemplo, distinguindo origem documental de aceitabilidade anotada pelo estudo. | Conferir os três códigos no caderno e a anotação própria; reabrir a figura nas duas mídias. |
| 31 | O título faz uma afirmação conceitual e ocupa duas linhas. | Usar “Como avaliamos os conjuntos de decisões”, título organizacional; preservar definições, fórmulas creditadas, exemplo de atributos e denominadores. | Conferir preparação dos termos, correspondência título/conteúdo, imagem e fala; não mudar nenhuma métrica ou resultado. |

## Não alterar por efeito do extrator

O coordenador reabriu as imagens atuais das telas 24–26, 28 e 31 e leu seus componentes. Nas telas 24 e 25, as fórmulas têm crédito imediatamente abaixo dentro do mesmo painel. A segmentação em unidades distintas não basta para concluir que o leitor ficou sem atribuição. Na 26, a explicação creditada de RRF acompanha o diagrama e o cálculo. O alcance exato desses créditos deve ser registrado no exame, sem duplicar referências dentro de expressões apenas para atender um parser. Se houver ambiguidade material demonstrada, a intervenção deverá melhorar a leitura e identificar precisamente sua origem.

## Execução e aceitação do pacote

1. Ler os dois pareceres estáveis e decidir cada intervenção; preservar seus limites e divergências.
2. Escrever testes discriminadores de preservação/crédito antes das alterações pertinentes. Não aprovar mérito semântico só porque o teste encontra uma string.
3. Alterar somente as unidades decididas; gerar o conteúdo e compilar durante o pacote.
4. Executar a suíte, inspeção de navegador e exportação PDF widescreen; reabrir todas as telas afetadas no navegador e na impressão. Não reduzir fonte para esconder cortes.
5. Capturar nova versão científica e novo inventário visual sem sobrescrever os históricos. Reavaliar frases, objetos, conexões e critérios afetados; reconciliar somente correspondências demonstradas.
6. Atualizar o painel com as pendências reais e salvar um commit seletivo com push verificado. Sem alteração dos números publicados, artigo, dissertação, dados ou frentes de terceiros.

Aplicam-se as skills HTML e científica. Os gates integrais permanecem obrigatórios e abertos; um pacote editorial aprovado não equivale à aprovação da apresentação.
