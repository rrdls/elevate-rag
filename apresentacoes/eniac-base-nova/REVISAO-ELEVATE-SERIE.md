# Elevate · revisão visual da série

## Módulo 2 · Arquitetura RAG

35 telas do visualizador e 35 páginas PDF em 16:9. Conferidos o enquadramento, os espaços internos dos blocos, a direção e a consistência das setas, a legibilidade dos rótulos e a proporção da composição. A revisão independente confrontou os slides com os modais do percurso de gravação. Foram ajustados o grafo da aplicação, a indicação de tempo após o treinamento, os avisos de exemplos fictícios, as ligações da pergunta ao prompt e os rótulos do pipeline de ingestão. As notas preservam as referências às seções e aos exemplos complementares. [Percurso do Módulo 2](http://localhost:5173/gravacao/capitulo-2)

| Tela | Seção | Slide |
| --- | --- | --- |
| 01 | Abertura | Arquitetura RAG: do contexto à resposta |
| 02 | 2.1 | Por que fornecer conhecimento externo? |
| 03 | 2.1.1 | A pergunta depende da política da empresa |
| 04 | 2.1.1 | Uma pergunta sobre dados do usuário |
| 05 | 2.1.2 | Conhecimento aprendido e informação fornecida |
| 06 | 2.1.2 | A aplicação conecta modelo e fonte |
| 07 | 2.1.3 | Os dados mudam depois do treinamento |
| 08 | 2.1.3 | Qual é o preço vigente do plano Enterprise? |
| 09 | 2.1.3 | Outras informações que mudam |
| 10 | 2.1.4 | Grounding · responder com evidências |
| 11 | 2.1.4 | A evidência muda o caminho da resposta |
| 12 | 2.2 | A primeira resposta apoiada em documentos |
| 13 | 2.2.1 | Da base disponível ao retrieval |
| 14 | 2.2.2 | Quais documentos ajudam a acessar a rede? |
| 15 | 2.2.2 | A evidência sustenta a resposta |
| 16 | 2.2.3 | O que RAG acrescenta à geração |
| 17 | 2.2.4 | Prompt engineering, fine-tuning e RAG |
| 18 | 2.2.4 | Instruções, exemplos e evidências podem coexistir |
| 19 | 2.2.5 | Exemplo complementar · devolução de equipamentos |
| 20 | 2.3 | Acompanhe a pergunta até a resposta |
| 21 | 2.3 | O que a geração recebe? |
| 22 | 2.3.1 | Do PDF da política ao índice |
| 23 | 2.3.1 | Separe os trechos, mantenha a origem |
| 24 | 2.3.2 | Dos candidatos ao contexto selecionado |
| 25 | 2.3.3 | Montar o prompt · context assembly |
| 26 | 2.3.3 | Conferir a resposta e a fonte |
| 27 | 2.3.4 | Quando a evidência é insuficiente |
| 28 | 2.3.5 | Exemplo complementar · cancelamento de reserva |
| 29 | 2.3.6 | Template · contexto e pergunta em runtime |
| 30 | 2.4 | Preparar é diferente de consultar |
| 31 | 2.4.1 | Dois fluxos de um sistema RAG |
| 32 | 2.4.2 | Ingestão · preparar e publicar conhecimento |
| 33 | 2.4.3 | Consulta · dos candidatos ao contexto final |
| 34 | 2.4.4 | Localize a falha por etapa |
| 35 | 2.4.5 | Arquitetura consolidada do RAG |

## Módulo 3 · Ingestão, Parsing e Chunking

54 telas do visualizador e 54 páginas PDF em 16:9. Conferidos slide por slide os blocos, rótulos, setas, alinhamento, proporções e hierarquia. As 42 seções do percurso estão na sequência original. A revisão confirmou a relação de país, moeda e valor, a distinção entre OCR e texto extraível, os exemplos de identidade e vigência, a regra de compras com exceção e as janelas de 500 tokens com 100 de overlap. O visual de overlap tem controle web e um estado padrão legível no PDF. [Percurso do Módulo 3](http://localhost:5173/gravacao/capitulo-3)

| Tela | Seção | Slide |
| --- | --- | --- |
| 01 | Abertura | Ingestão, Parsing e Chunking |
| 02 | 3.1 | Da fonte à prévia de ingestão |
| 03 | 3.1.1 | Onde a ingestão pode buscar conteúdo |
| 04 | 3.1.2 | Uma unidade pronta para recuperar |
| 05 | 3.1.2 | A unidade leva sua origem e suas condições |
| 06 | 3.1.3 | Responsabilidades na preparação do conteúdo |
| 07 | 3.1.4 | Loading · preservar a identidade da fonte |
| 08 | 3.2 | Compare a extração antes de dividir |
| 09 | 3.2.1 | Cada país precisa conservar seu limite |
| 10 | 3.2.2 | Duas colunas podem virar uma ordem errada |
| 11 | 3.2.3 | PDF textual, imagem e erro de OCR |
| 12 | 3.2.4 | Encontre as quebras introduzidas na extração |
| 13 | 3.2.5 | Use a hierarquia que a fonte oferece |
| 14 | 3.3 | O que mudou entre original e limpo? |
| 15 | 3.3.1 | Remova repetições sem apagar a regra |
| 16 | 3.3.2 | Normalize espaços e preserve códigos |
| 17 | 3.3.3 | Remover uma palavra pode inverter a regra |
| 18 | 3.3.4 | Cinco resultados podem repetir a mesma política |
| 19 | 3.4 | Metadados acompanham o trecho |
| 20 | 3.4 | Volte do chunk à origem |
| 21 | 3.4 | Identifique o texto usado como evidência |
| 22 | 3.4.1 | A hierarquia dá assunto ao trecho |
| 23 | 3.4.2 | Documento e chunk têm identidades próprias |
| 24 | 3.4.3 | O que a busca representa e o que a geração usa |
| 25 | 3.4.4 | Aplique autorização antes de enviar evidências |
| 26 | 3.4.5 | Rastreie a resposta até a fonte |
| 27 | 3.5 | Compare tamanhos no mesmo arquivo |
| 28 | 3.5 | Mude só a sobreposição entre janelas |
| 29 | 3.5.1 | Por que dividir um documento? |
| 30 | 3.5.2 | Um corte também pode separar condições |
| 31 | 3.5.3 | Overlap · veja onde os tokens se repetem |
| 32 | 3.5.4 | Separe a regra da exceção e teste o resultado |
| 33 | 3.5.4 | Recupere a regra com a exceção aplicável |
| 34 | 3.6 | Veja onde o corte fixo cai |
| 35 | 3.6 | Compare fronteiras com estrutura |
| 36 | 3.6.1 | Três formas de escolher as fronteiras |
| 37 | 3.6.1 | Do título à unidade estrutural |
| 38 | 3.6.2 | Preserve linha, cabeçalho e valor |
| 39 | 3.6.3 | Preserve a unidade lógica do código |
| 40 | 3.6.4 | Quando faz sentido manter a unidade inteira? |
| 41 | 3.7 | Documento, processamento e conteúdo |
| 42 | 3.7 | Publique uma alteração controlada |
| 43 | 3.7 | Repita a mesma publicação |
| 44 | 3.7.1 | Do texto aos canais de busca |
| 45 | 3.7.2 | Identifique de onde veio cada chunk |
| 46 | 3.7.3 | Atualize os chunks usados na consulta |
| 47 | 3.7.3 | Vigência, atualização e publicação |
| 48 | 3.7.4 | A exclusão precisa chegar à busca |
| 49 | 3.7.5 | Repetir a ingestão deve preservar a quantidade |
| 50 | 3.8 | Inspecione o que ficou pesquisável |
| 51 | 3.8 | Compare prévias e formule uma hipótese |
| 52 | 3.8.1 | Se o valor de Portugal saiu errado |
| 53 | 3.8.2 | Passe pela prévia antes de publicar |
| 54 | 3.8.3 | Altere uma decisão e meça novamente |

## Módulo 4 · Embeddings, representação e mecanismos de busca

34 telas do visualizador e 34 páginas PDF em 16:9. As 28 seções foram conferidas na ordem da gravação. Inspecionados texto→vetor, mapa semântico, ângulos, fluxos de busca e fusão, listas e tabelas. Corrigidos o enquadramento da abertura, a quebra do rótulo Top-K e a escala do vetor no laboratório. O visualizador testa a magnitude, os resultados numéricos e a troca de canais RRF. O PDF registra um estado canônico de cada interação. [Percurso do Módulo 4](http://localhost:5173/gravacao/capitulo-4)

| Tela | Seção | Slide |
| --- | --- | --- |
| 01 | Abertura | Embeddings, representação e mecanismos de busca |
| 02 | 4.1 | A mesma busca compara pergunta e documentos |
| 03 | 4.1.1 | O mecanismo retorna candidatos ordenados |
| 04 | 4.1.2 | O mesmo texto pode ter representações diferentes |
| 05 | 4.1.2 | Sparse e dense enfatizam sinais diferentes |
| 06 | 4.1.3 | Embedding · veja o texto virar vetor |
| 07 | 4.1.4 | Espaço vetorial e proximidade semântica |
| 08 | 4.1.5 | Pergunta e documento precisam ser compatíveis |
| 09 | 4.2 | Leia Top-K, posição e score |
| 10 | 4.2.1 | “Mais próximo” depende da métrica |
| 11 | 4.2.1 | O cosseno compara a direção dos vetores |
| 12 | 4.2.2 | Veja a magnitude mudar as outras métricas |
| 13 | 4.2.3 | O índice fica pronto antes da pergunta |
| 14 | 4.2.4 | Top-K limita a contagem. Limiar limita o score. |
| 15 | 4.2.5 | Busca aproximada pode perder um vizinho |
| 16 | 4.2.5 | HNSW navega do amplo para o local |
| 17 | 4.2.6 | O que existe em um registro vetorial? |
| 18 | 4.3 | Busque um identificador exato |
| 19 | 4.3.1 | ERR-84921 identifica um erro específico |
| 20 | 4.3.2 | Do documento ao índice invertido |
| 21 | 4.3.3 | O analisador define os termos da busca |
| 22 | 4.3.4 | Três sinais ajudam a interpretar BM25 |
| 23 | 4.3.4 | “Certificado” distingue um documento do corpus |
| 24 | 4.4 | Inspecione os dois canais no projeto |
| 25 | 4.4 | Veja a fusão pelas posições |
| 26 | 4.4.1 | Uma query pode pedir precisão e semântica |
| 27 | 4.4.2 | Dois canais convergem em um ranking |
| 28 | 4.4.3 | RRF combina posições nas listas |
| 29 | 4.4.4 | Identidade e conteúdo repetido exigem decisões diferentes |
| 30 | 4.5 | Proximidade precisa de aplicabilidade |
| 31 | 4.5.1 | Um corpus para três tipos de consulta |
| 32 | 4.5.2 | Compare código exato e paráfrase |
| 33 | 4.5.3 | Consulta mista · inspecione os três rankings |
| 34 | 4.5.4 | O que conferir antes de enviar o contexto |

## Módulo 5 · Retrieval e Estratégias de Recuperação

40 telas do visualizador e 40 páginas PDF em 16:9. As 33 seções foram conferidas na sequência da gravação. A revisão confrontou as escalas, posições dos IDs, exemplos de filtros, orçamento, etapas do trace e soma sequencial. O limiar foi conferido no estado padrão e nos limites interativos. No gráfico de reordenação, as linhas conectam o mesmo ID entre etapas, com destaque para D2. [Percurso do Módulo 5](http://localhost:5173/gravacao/capitulo-5)

| Tela | Seção | Slide |
| --- | --- | --- |
| 01 | Abertura | Retrieval e Estratégias de Recuperação |
| 02 | 5.1 | Compare a pergunta com a consulta executada |
| 03 | 5.1.1 | Prepare a query preservando a necessidade |
| 04 | 5.1.2 | A consulta pode fornecer três tipos de sinal |
| 05 | 5.1.3 | O pool vem antes da seleção de contexto |
| 06 | 5.2 | Confira a aplicabilidade antes de executar |
| 07 | 5.2 | Veja quais candidatos o filtro exclui |
| 08 | 5.2.1 | Defina o universo elegível da consulta |
| 09 | 5.2.2 | Antes da busca, o filtro restringe o universo |
| 10 | 5.2.3 | O documento pode usar outro valor de país |
| 11 | 5.2.4 | Autorização vale antes de recuperar e gerar |
| 12 | 5.3 | Ajuste os limites uma etapa por vez |
| 13 | 5.3 | Veja o que um limiar remove |
| 14 | 5.3.1 | Um limite por etapa do pipeline |
| 15 | 5.3.2 | O significado do score depende do mecanismo |
| 16 | 5.3.3 | Combine Top-K com um limiar de score |
| 17 | 5.3.4 | Um candidato relevante pode ficar fora do corte |
| 18 | 5.4 | Observe a reordenação no projeto |
| 19 | 5.4.1 | O refinamento trabalha com o pool disponível |
| 20 | 5.4.2 | Como cada método compara query e trecho |
| 21 | 5.4.3 | O mesmo conjunto, em outra ordem |
| 22 | 5.4.4 | Mais candidatos mudam cobertura e latência |
| 23 | 5.5 | Veja quais evidências cabem no orçamento |
| 24 | 5.5.1 | Selecione pela evidência necessária |
| 25 | 5.5.2 | Preserve condições e evidências complementares |
| 26 | 5.5.3 | 5.400 tokens em um espaço de 4.000 |
| 27 | 5.6 | Localize a etapa onde a evidência se perdeu |
| 28 | 5.6 | Compare o que foi configurado e executado |
| 29 | 5.6.1 | A pergunta define a evidência necessária |
| 30 | 5.6.1 | Cadeira elegível, limite diferente |
| 31 | 5.6.2 | Deixe a resposta declarar evidência insuficiente |
| 32 | 5.6.3 | Da pergunta aos sinais que entram na busca |
| 33 | 5.6.3 | Dois Top-30 produzem 45 candidatos únicos |
| 34 | 5.6.4 | Do pool para o contexto efetivamente usado |
| 35 | 5.6.4 | Confira a resposta nas duas passagens |
| 36 | 5.7 | Use o trace para explicar a execução |
| 37 | 5.7.1 | 295 ms em uma execução sequencial |
| 38 | 5.7.2 | O volume muda o custo da operação |
| 39 | 5.7.3 | Registre os sinais da execução e proteja os dados |
| 40 | 5.7.4 | De uma execução à avaliação sistemática |

## Módulo 6 · Avaliação de Sistemas RAG

58 telas do visualizador e 58 páginas PDF em 16:9. Conferidos os 47 modais da gravação e a seção 6.2.2, cujo cálculo aparece reunido ao modal anterior. Revisados os cálculos, os casos com e sem referência, os rankings do trace português, o limite de compras, as comparações de sistemas, os fluxos de concordância e o ciclo de produção. Os três cortes de precision e recall têm tabela fixa no PDF e controles interativos no visualizador. [Percurso do Módulo 6](http://localhost:5173/gravacao/capitulo-6)

| Tela | Seção | Slide |
| --- | --- | --- |
| 01 | Abertura | Avaliação de Sistemas RAG |
| 02 | 6.1 | Avalie com critérios e referências |
| 03 | 6.1.1 | Escolha casos que representem a aplicação |
| 04 | 6.1.2 | Recuperação, contexto e resposta têm critérios próprios |
| 05 | 6.2 | A unidade muda a interpretação da métrica |
| 06 | 6.2.1 | Defina o que é relevante para a pergunta |
| 07 | 6.2.2 | Precision e recall usam denominadores diferentes |
| 08 | 6.2.3 | Mude K sem trocar o ranking |
| 09 | 6.2.3 | Como o corte muda precision e recall |
| 10 | 6.2.4 | Quando aparece o primeiro relevante? |
| 11 | 6.2.5 | Relevância pode ter níveis |
| 12 | 6.2.6 | Duas configurações, duas coberturas |
| 13 | 6.3 | Abra a citação e verifique a frase |
| 14 | 6.3.1 | A resposta traz o valor pedido? |
| 15 | 6.3.2 | Compare os fatos com a referência |
| 16 | 6.3.3 | Verifique o suporte de cada afirmação |
| 17 | 6.3.4 | A resposta cobriu os fatos necessários? |
| 18 | 6.3.5 | A citação sustenta só parte da frase |
| 19 | 6.4 | Leia as referências de um teste |
| 20 | 6.4.1 | Cada caso precisa de referências explícitas |
| 21 | 6.4.2 | Diversifique as dificuldades do dataset |
| 22 | 6.4.2 | Uma compra pode exigir mais de um trecho |
| 23 | 6.4.3 | Teste a abstenção e as falsas recusas |
| 24 | 6.4.4 | A composição do dataset afeta a média |
| 25 | 6.5 | Compare decisões do juiz com a referência |
| 26 | 6.5.1 | A rubrica dá critérios comuns aos revisores |
| 27 | 6.5.2 | Automatize contratos verificáveis |
| 28 | 6.5.3 | O juiz recebe a referência adequada ao critério |
| 29 | 6.5.4 | Combine métodos no relatório |
| 30 | 6.5.5 | A mesma escala pode medir três coisas |
| 31 | 6.5.6 | Um status permite comparação determinística |
| 32 | 6.5.7 | Valide o juiz nos mesmos casos |
| 33 | 6.5.8 | Três objetos alimentam o relatório |
| 34 | 6.6 | Localize a primeira perda no trace |
| 35 | 6.6.1 | Onde procurar a causa do erro |
| 36 | 6.6.2 | Trace de Portugal · siga os IDs |
| 37 | 6.6.2 | Cada resposta orienta o próximo diagnóstico |
| 38 | 6.6.3 | A política vigente foi recuperada e ficou fora |
| 39 | 6.6.4 | Parsing e metadados podem falhar antes da busca |
| 40 | 6.6.5 | Descubra a primeira fronteira que exclui a fonte |
| 41 | 6.6.6 | O tema certo pode vir sem o valor |
| 42 | 6.6.6 | Acima de R$ 5.000 exclui a igualdade |
| 43 | 6.7 | Compare perfis no mesmo snapshot |
| 44 | 6.7 | Observe uma regressão por caso |
| 45 | 6.7.1 | Fixe a versão de referência |
| 46 | 6.7.2 | Teste uma mudança com as mesmas perguntas |
| 47 | 6.7.2 | O mesmo K afeta várias medidas |
| 48 | 6.7.3 | A média pode esconder uma regressão em IDs |
| 49 | 6.7.4 | Identifique e meça o baseline |
| 50 | 6.7.5 | Isole representação, ranking e geração |
| 51 | 6.7.6 | Recuperação do caso de reembolso |
| 52 | 6.7.6 | O contexto mantém os fatos e também ruído |
| 53 | 6.7.6 | A mesma evidência permite avaliar três respostas |
| 54 | 6.7.7 | Dois sistemas sobre 1.000 consultas |
| 55 | 6.7.7 | Compare a qualidade e o custo de cada sistema |
| 56 | 6.8 | Produção fornece novos casos para avaliar |
| 57 | 6.8.1 | Sinais operacionais orientam a investigação |
| 58 | 6.8.2 | Atualize o dataset com casos revisados |

## Módulo 7 · Arquiteturas Avançadas de RAG

55 telas do visualizador e 55 páginas PDF em 16:9. As 41 seções do percurso foram conferidas em ordem. Revisados os rótulos dos ramos, a clara distinção entre transformações de query, a autorização do agente e a dependência do serviço para a consulta do runbook. O rótulo da regra de Portugal ganhou duas linhas e folga verificada na caixa. A estratégia multimodal foi repartida em duas telas. A navegação de três etapas do caso fictício INC-9218 foi testada e o PDF contém os três estados. [Percurso do Módulo 7](http://localhost:5173/gravacao/capitulo-7)

| Tela | Seção | Slide |
| --- | --- | --- |
| 01 | Abertura | Arquiteturas Avançadas de RAG |
| 02 | 7.1 | Comece pelo que a avaliação mostrou |
| 03 | 7.1.1 | Associe cada falha à investigação |
| 04 | 7.1.1 | O baseline fornece a referência de comparação |
| 05 | 7.1.2 | Mude o módulo responsável pela falha |
| 06 | 7.2 | Torne a pergunta dependente autocontida |
| 07 | 7.2 | Veja as variações da mesma necessidade |
| 08 | 7.2 | Observe a hipótese usada pelo HyDE |
| 09 | 7.2.1 | Reescreva a pergunta preservando o país |
| 10 | 7.2.2 | Multi-query amplia as formulações disponíveis |
| 11 | 7.2.3 | HyDE busca documentos reais a partir de uma hipótese |
| 12 | 7.2.4 | A reescrita precisa manter as condições |
| 13 | 7.3 | Uma pergunta pode pedir evidências distintas |
| 14 | 7.3.1 | Decomponha necessidades independentes |
| 15 | 7.3.2 | Uma descoberta fornece a próxima consulta |
| 16 | 7.3.2 | Busque outra vez quando faltar suporte |
| 17 | 7.3.3 | Três descobertas no caso INC-8429 |
| 18 | 7.4 | Comprima sem reescrever a fonte |
| 19 | 7.4 | Veja qual bloco acompanha o chunk |
| 20 | 7.4 | Recupere o que veio antes e depois |
| 21 | 7.4.1 | A compressão precisa manter a exceção |
| 22 | 7.4.2 | Busque no filho e devolva o pai associado |
| 23 | 7.4.2 | Amplie o fragmento aos chunks vizinhos |
| 24 | 7.5 | Direcione a busca ao domínio adequado |
| 25 | 7.5.1 | Use a operação que corresponde à fonte |
| 26 | 7.5.2 | O roteador escolhe onde buscar |
| 27 | 7.5.3 | Federação reúne resultados de fontes diferentes |
| 28 | 7.5.4 | SQL agrega. A API localiza pelo ID. |
| 29 | 7.5.4 | O identificador pode levar direto ao registro |
| 30 | 7.6 | Use a hierarquia para localizar a passagem |
| 31 | 7.6.1 | Uma decisão inicial pode excluir a evidência |
| 32 | 7.6.2 | Da área à passagem sobre hospedagem |
| 33 | 7.7 | Quando a pergunta depende de relações explícitas |
| 34 | 7.7.1 | Do subgrafo à evidência de origem |
| 35 | 7.7.2 | Relações em organizações e sistemas |
| 36 | 7.7.2 | Relações na cadeia de produto e na pesquisa |
| 37 | 7.8 | A próxima ação depende do que foi observado |
| 38 | 7.8.1 | Siga as ferramentas no caso INC-9218 |
| 39 | 7.8.1 | Uma observação decide se é hora de parar |
| 40 | 7.8.2 | A aplicação limita a autoridade do agente |
| 41 | 7.9 | Busque, avalie e tente corrigir |
| 42 | 7.9.1 | A pergunta orienta o esforço de busca |
| 43 | 7.9.2 | O Self-RAG publicado usa reflexão aprendida |
| 44 | 7.9.3 | A evidência decide se o fluxo tenta corrigir |
| 45 | 7.9.4 | Preserve “usado” também na segunda busca |
| 46 | 7.10 | Encontre a evidência fora do texto |
| 47 | 7.10.1 | Preserve o vínculo entre modalidade e fonte |
| 48 | 7.10.2 | Conserve plano, país e valor ao recuperar |
| 49 | 7.10.2 | Represente a imagem e a tabela conforme sua estrutura |
| 50 | 7.11 | Evolua a arquitetura depois de medir |
| 51 | 7.11.1 | Feche o ciclo com uma hipótese testada |
| 52 | 7.11.2 | Apresente a evolução do projeto em três etapas |
| 53 | 7.11.3 | O serviço descoberto orienta a busca do runbook |
| 54 | 7.11.3 | Reúna status e procedimento com suas origens |
| 55 | 7.11.3 | Gere a resposta usando as duas fontes |

## Conferência da série completa

A série reúne **306 telas e 306 páginas em 16:9**. A revisão final percorreu o conjunto em ordem, conferiu a capa, perfil, índice, aberturas e transições de módulo, e comparou as capturas de todos os slides com as renderizações já examinadas nos módulos. A diferença visual relevante no índice vem dos links dos sete módulos agora ativos. As 306 páginas da exportação completa preservam o texto extraído dos PDFs individuais.

As setas, proporções, margens dos textos SVG, posição dos blocos, rótulos e estados de impressão dos controles foram revisados por tela. A seta “Não” da tela 22 do Módulo 1 recebeu uma segunda conferência, registrada na [revisão do Módulo 1](REVISAO-ELEVATE-M1.md). Os diagramas com nós SVG agora incluem verificação de folga interna no exportador.

Os testes verificaram a navegação por módulo e seção, início/fim do percurso, comandos do visualizador e atividades de token, contexto, overlap, métricas vetoriais, RRF, limiar, precision/recall e agente. A suíte existente concluiu 80 testes. As atividades sob medida funcionam no visualizador local e mostram estados fixos no PDF. Os links ao RAG Lab dependem do servidor da fonte em `localhost:5173`; foram mantidos para conduzir as demonstrações.
