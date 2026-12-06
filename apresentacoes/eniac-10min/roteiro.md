# Roteiro de fala · ENIAC

Estimativa editorial: 9 minutos, com 1 minuto de margem. Slides 11–12 apenas para perguntas; não avançar automaticamente para eles. Não substitui ensaio cronometrado.

## 1. Da descrição ao código SINAPI · 40s

Olá, eu sou Renato Ramos, da UFSC. Este é um trabalho com Renato Fileto, também da UFSC, e Diego Calvetti, da Pontificia Universidad Católica de Chile. SINAPI significa Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Investigamos como associar descrições de serviços de construção aos códigos desse sistema. A proposta combina a interpretação de um modelo de linguagem com a estrutura técnica de um grafo de conhecimento. Vou mostrar o problema, como o método funciona e o que encontramos na comparação experimental.

## 2. Uma descrição, mais de uma alternativa · 55s

Comecemos pelo exemplo do artigo, aqui abreviado: um tubo de PVC para esgoto com dimensão nominal de cem milímetros. A descrição não informa onde o tubo será instalado. Na referência do estudo, há alternativas para ramal, prumada e subcoletor aéreo. O ramal é um trecho horizontal dos pontos de coleta; a prumada é o encaminhamento vertical; o subcoletor é o trecho inferior que conduz às tubulações enterradas [CAIXA, 2023]. Portanto, não estamos simplesmente escolhendo a descrição com palavras mais parecidas. Queremos ligar o texto a códigos tecnicamente aceitáveis, respeitando o que foi informado e sem inventar a informação que falta. Essa ausência também explica por que admitimos mais de um código como resposta. O exemplo é didático: não representa uma nova execução feita para esta apresentação.

## 3. O catálogo vira uma estrutura de decisão · 45s

Em vez de tratar o SINAPI apenas como uma lista de textos, representamos seus serviços por entidades e relações. O recorte experimental reúne três mil cento e setenta e quatro serviços de instalações hidrossanitárias e elétricas. A estrutura conecta classe, grupo funcional, caderno técnico, componente, serviço e seus atributos e valores. Na nossa representação, o caderno identifica a documentação técnica daquela família de serviços. Essa organização permite consultar quais opções existem em cada contexto. Não estamos afirmando que o grafo comprova a compatibilidade sozinho: ele fornece opções e relações para as decisões seguintes.

## 4. Interpretar o texto, consultar o grafo · 65s

O método tem sete etapas. Nas cinco primeiras, o modelo de linguagem interpreta a descrição para selecionar classe, grupo funcional, caderno, componente e atributos. As opções oferecidas são obtidas do grafo. Um componente normalizado agrupa nomes originais do catálogo: TUBO reúne variantes de instalação. O código verifica rótulos e prepara as consultas; uma instrução ao modelo, sozinha, não seria uma garantia de validade. Na sexta etapa, o grafo expande esse agrupamento para componentes originais e recupera uma lista de serviços. Na sétima, o modelo faz a desambiguação, isto é, escolhe os códigos finais a partir dos candidatos apresentados. Aqui é importante distinguir dois limites: k minúsculo limita os candidatos; K maiúsculo vale três e limita a saída final. Sete etapas não significam sete chamadas obrigatórias ao modelo.

## 5. Do tubo descrito às alternativas do catálogo · 60s

Retomando o tubo, a interpretação identifica instalações hidrossanitárias, o grupo de esgoto, o caderno de tubos e conexões e o componente normalizado TUBO. A dimensão informada vira o par atributo–valor dimensão nominal igual a cem milímetros. O grafo expande esse componente para as variantes originais. A consulta restringe o ramo e pontua os serviços pelas coincidências exatas com os atributos extraídos. Depois, os candidatos são reunidos, deduplicados e limitados a k. Essa pontuação não exige que todo atributo coincida: não devemos confundir preferência de ordenação com uma restrição absoluta. Como a posição de instalação não foi informada, os três códigos mostrados são alternativas da referência, não uma promessa de que toda execução retornará os três.

## 6. Comparar métodos completos, nas mesmas entradas · 65s

A avaliação usa as mesmas trezentas e cinquenta e quatro descrições elegíveis de três projetos públicos. O comparador troca as decisões intermediárias por uma busca híbrida. A parte densa transforma o texto em um vetor numérico e compara vetores [Qwen3-Embedding]. A parte lexical pondera correspondências de termos com a implementação BM25 do FastEmbed [FastEmbed 0.8.0]. A fusão RRF, Reciprocal Rank Fusion, combina as posições nas duas listas antes da decisão do modelo [Qdrant, s.d.]. Avaliamos dois modelos e três limites de candidatos: cinco, dez e quinze. O indicador principal, Hit em três, conta uma descrição como acerto quando pelo menos um dos até três códigos finais é aceitável. É uma comparação de métodos completos: há diferenças no contexto final e na pós-validação, então não isolamos causalmente o efeito do grafo.

## 7. Hit@3 maior nas seis configurações avaliadas · 60s

Os gráficos mostram o resultado final para todas as seis configurações, sempre com a mesma base de avaliação. Em azul está o comparador híbrido; em turquesa, a proposta com grafo. A proposta apresentou Hit em três maior em todas as configurações, com diferenças entre dez vírgula setenta e três e trinta e dois vírgula setenta e sete pontos percentuais. O comparador melhora quando ampliamos a lista de candidatos. A melhor condição foi Gemini com quinze candidatos: noventa e seis vírgula sessenta e um por cento, contra oitenta e dois vírgula quarenta e nove do comparador. São diferenças observadas neste conjunto, não uma afirmação de significância estatística ou de superioridade em toda descrição individual.

## 8. Recuperar um código não basta: é preciso escolhê-lo · 50s

Podemos separar a recuperação da escolha final. Na melhor condição, trezentas e quarenta e cinco descrições tinham pelo menos um código aceitável entre os quinze candidatos. Esse é o Candidate Recall usado no artigo: presença de algum alvo, não recuperação de todos os alvos possíveis. Após a decisão final, trezentas e quarenta e duas descrições continuaram com algum código aceitável. Portanto, três casos perderam esse acerto na última etapa. Essa distinção ajuda a localizar o problema sem concluir que uma boa recuperação garante uma boa resposta. E nenhum dos dois indicadores garante que todos os códigos devolvidos estejam corretos.

## 9. O ganho veio com mais consumo registrado · 55s

O ganho não veio de graça em termos operacionais. Os tokens médios registrados foram de duas vírgula quarenta e nove a cinco vírgula sessenta e seis vezes os do comparador. A proposta teve cerca de seis vírgula três chamadas atribuídas por descrição, contra uma no comparador. Esses contadores não medem diretamente dinheiro ou latência, e o prefixo compartilhado entre valores de k impede somar as variantes como execuções totalmente independentes. Há também limites de validade: o recorte cobre duas classes de instalações, a avaliação usa apenas referências não vazias e não mede rejeição dos casos excluídos. Não temos repetições independentes nem concordância entre anotadores documentada.

## 10. Interpretar com o modelo. Estruturar com o grafo. · 45s

Para concluir: a contribuição é combinar a interpretação do texto com uma representação consultável do catálogo técnico. O modelo faz as escolhas linguísticas; o grafo organiza opções e candidatos, sem substituir a necessidade de avaliar os erros. No recorte estudado, a proposta teve Hit em três maior nas seis configurações e chegou a noventa e seis vírgula sessenta e um por cento, com mais consumo de tokens. Ampliar o recorte e avaliar entradas sem correspondência são próximos passos, não capacidades demonstradas aqui. Muito obrigado. Fico à disposição para as perguntas.

## 11. Os seis pares de comparação · apoio

Slide de apoio, fora dos nove minutos estimados. Usar se houver pergunta sobre uma configuração específica. Comparar sempre mesmo modelo e mesmo k. O ganho é a subtração das taxas de Hit em três, em pontos percentuais; não é variação percentual relativa. As colunas de candidatos usam a presença de ao menos um código aceitável. Não chamar essa medida de recuperação integral de todos os códigos da referência.

## 12. Como a referência foi construída · apoio

Slide de apoio. As oitocentas e treze descrições extraídas foram consolidadas em seiscentas e oitenta e três únicas. O benchmark usa as trezentas e cinquenta e quatro com códigos de referência; as outras trezentas e vinte e nove não entram nas métricas reportadas. A referência foi anotada por Renato Ramos, engenheiro civil, com sugestões automáticas e conferência no grafo e na documentação SINAPI. Um código sugerido não era aceito automaticamente. Quando a descrição permite variantes compatíveis, a referência pode aceitar mais de um código. Não há segundo anotador independente documentado, nem motivos individuais completos para todas as exclusões.
