# Replanejamento: função da avaliação na narrativa de dez minutos

Responsável: `/root/conferir_numeros_eniac`, agente de evidências experimentais. Data: 15 de outubro de 2026. Escopo: leitura do artigo e dos capítulos atuais C6, C7 e C8; proposta editorial para aproximadamente dois minutos a dois minutos e meio da apresentação. Este é um parecer de planejamento, não um roteiro aprovado ou uma aprovação de slides. Não foi criada ou alterada apresentação no aplicativo.

## 1. Decisão narrativa recomendada

A avaliação deve responder a uma pergunta que a parte de ontologia e construção do grafo já tornou relevante: **essa organização explícita do catálogo ajuda o sistema completo a vincular descrições a serviços aceitáveis, em comparação com a busca direta?** Não deve inaugurar outra apresentação sobre modelos de linguagem, mecanismos de busca ou métricas.

Terminologia pública obrigatória, conforme orientação mais recente: usar “método proposto” ou “proposta com grafo” para a abordagem e “busca híbrida + modelo” para o comparador. O identificador interno do código não deve aparecer como marca, produto ou nome oficial da CAIXA. A mesma regra deve valer para títulos, legendas, roteiro, diagramas e materiais de apoio futuros; os caminhos de arquivos neste parecer são apenas localizadores técnicos.

O arco experimental recomendado é: depois de explicar o que foi representado, como foi construído e como o método usa essas relações, mostrar uma comparação compreensível; definir exatamente o que conta como acerto; mostrar o resultado com a contrapartida; encerrar delimitando o alcance. Isso mantém a construção da representação como contribuição e a avaliação como evidência de seu uso, em vez de fazer o grafo parecer um acessório para obter um percentual alto.

Há uma fronteira essencial: o experimento compara **implementações completas**, não valida isoladamente a ontologia nem identifica causalmente quanto do ganho veio de cada relação ou atributo. C8 distingue expressamente representação, método e avaliação de uma ontologia externamente validada ou de um orçamento certificado. A narrativa deverá conservar essa distinção, mesmo com mais tempo dedicado à ontologia. Âncoras: artigo, `sec:kg-construction` e `sec:pipeline`; C6, `sec:avaliacao-delineamento`; C8, `Contribuições demonstradas`, especialmente o parágrafo iniciado por “O conjunto dessas contribuições”.

## 2. O que esse público precisa saber antes dos resultados

O público confirmado é de cientistas da computação que não leram o artigo ou a dissertação e não conhecem o domínio de Engenharia Civil. A parte experimental pode pressupor familiaridade geral com comparação de algoritmos, mas não pode pressupor que a plateia já saiba o que é um serviço SINAPI, por que há vários códigos aceitáveis ou qual é a unidade avaliada.

Antes deste bloco, a narrativa deverá ter resolvido quatro dúvidas:

1. **Qual entidade é devolvida?** Um código de serviço do catálogo, com uma descrição técnica, não um preço calculado, um orçamento inteiro ou simplesmente o material comprado.
2. **Por que o mesmo tubo pode levar a códigos diferentes?** A posição/condição de instalação pode distinguir serviços; informação ausente na entrada não deve ser completada como fato pelo sistema. O exemplo de tubo de 100 mm deve tornar isso visualmente reconhecível antes da definição de Hit@3.
3. **Qual é a ligação entre material e serviço?** A descrição abreviada da planilha pode mencionar um tubo, mas o serviço de referência exemplificado especifica fornecimento e instalação. Não representar uma foto de tubo como se ela, sozinha, identificasse o código de execução. O artigo transcreve o serviço 89714 como “FORNECIDO E INSTALADO EM RAMAL DE DESCARGA OU RAMAL DE ESGOTO SANITÁRIO”; a distinção entre insumo e serviço precisa ser preparada na parte de domínio, com fonte técnica própria, não criada por uma metáfora do comparador.
4. **Para que a representação foi construída?** Fornecer opções, preservar relações de contexto e recuperar candidatos. O resultado experimental não deve ser a primeira ocasião em que o público descobre essa finalidade.

Âncoras: artigo, `sec:pipeline`, exemplo de 89714/89800/89848; C6, `sec:avaliacao-referencia` e `sec:avaliacao-hit`; C8, `Retomada do problema e do objetivo`. Foi consultado adicionalmente o início de `textos/grafo-sinapi.tex`: `sec:grafo-escopo` distingue serviço, componente original e componente normalizado. Isso não equivale a uma nova revisão integral de C4 por este agente. Para a futura redação da distinção institucional serviço/insumo, o responsável pelo domínio deverá usar o trecho primário correspondente; este parecer não cria uma definição geral não conferida.

## 3. Argumento experimental em 140 segundos

Proponho reservar **2 min 20 s**, dentro de uma fala total planejada para nove minutos, mantendo um minuto de margem. O orçamento abaixo é editorial; não é resultado de ensaio humano. Cabe à coordenação ajustar a soma com o bloco mais longo de construção da ontologia/grafo.

| Movimento e finalidade | Tempo-alvo | Informação necessária | Carga visual prevista |
| --- | ---: | --- | --- |
| Tornar a comparação inteligível | 30 s | Busca direta versus decisões sobre a estrutura do catálogo; ambos chegam a candidatos e a uma escolha final | Duas rotas curtas com a mesma entrada e saída; representar transformações, não logotipos |
| Fixar contrato e acerto | 30 s | 354 descrições com referência, três projetos; dois modelos e três limites de candidatos; até três códigos finais; algum código aceitável basta | Denominador e limite junto a um miniexemplo de alternativa aceitável, retomado do domínio |
| Apresentar evidência principal | 35 s | Maior Hit@3 nos seis pares; melhor condição identificada; 96,61% contra 82,49%, diferença de 14,12 pp | Um gráfico comparativo, não tabela lida em voz alta; base N=354 e métrica visíveis |
| Mostrar a contrapartida | 15 s | Na mesma melhor condição, 2,64 vezes os tokens registrados; maior qualidade observada não é gratuidade operacional | Destaque pequeno associado à condição, sem segundo painel cheio de números |
| Delimitar o que foi demonstrado | 25 s | Recorte positivo de instalações; referência assistida pelo autor sem segundo anotador documentado; comparação descritiva de sistemas completos | Duas ou três restrições agrupadas, mantendo detalhe de execução nos apoios |
| Devolver a conclusão à contribuição | 5 s | Resultado sustenta utilidade do método no recorte; não certifica ontologia ou orçamento | Retomada do mesmo exemplo/estrutura, sem novo mecanismo |

Esse bloco pede cerca de 280–310 palavras claras, dependendo da cadência e das pausas, a confirmar em ensaio posterior. Não é uma autorização para comprimir explicações por falar mais depressa. Se o ensaio exceder o tempo, retirar primeiro diagnósticos secundários ou a enumeração oral dos três valores de `k`, mantendo-os visíveis; não eliminar a definição de acerto ou a ressalva de escopo.

## 4. Explicar o comparador sem caixa-preta e sem disputar o tempo da ontologia

A função do comparador é responder se recuperar diretamente por proximidade textual, seguido de uma decisão do modelo, é suficiente frente à navegação estruturada proposta. A explicação precisa expor o contrato, não ensinar recuperação de informação do zero.

Planejar duas rotas a partir da mesma descrição. Na rota direta, uma busca por similaridade vetorial e uma busca lexical produzem ordenações; a fusão combina suas posições e forma uma lista de até `k` códigos distintos; o modelo escolhe até três códigos dessa lista. Na rota proposta, a descrição alimenta as decisões intermediárias já explicadas; as relações do grafo delimitam ramificações e organizam candidatos; há uma decisão final. O público deve conseguir apontar onde as rotas diferem e o que ambas devolvem.

Para cientistas da computação, não é necessário gastar tempo com um vetor numérico fictício, equação de cosseno, fórmula de BM25 ou uma conta de RRF nesta fala curta. É necessário dizer o que entra, que tipo de sinal cada busca utiliza, que suas listas são combinadas e que o resultado não é ainda a decisão final. Usar Qdrant, embeddings ou BM25 como nomes sem esse percurso criaria outra caixa-preta. Em contrapartida, dedicar um slide inteiro a esses detalhes deslocaria o centro do trabalho para uma dependência do comparador.

O diagrama futuro deve mostrar a etapa de fusão explicitamente, sem sugerir que valores brutos de similaridade densa e pesos lexicais são simplesmente somados. Pode deixar “fusão por posições” como texto principal e “RRF” como identificador secundário. Não prometer que as duas buscas retornam exatamente `k` serviços distintos; `k` é limite da lista final entregue ao modelo. A preparação do índice deve aparecer em pequena faixa separada ou ficar no apoio, para não desenhá-la como reconstruída a cada descrição.

Âncoras: artigo, `sec:compared-methods`; C6, `sec:avaliacao-baseline`, figura `fig:avaliacao-hibrida-fluxo`, `sec:avaliacao-documentos` e `sec:avaliacao-fusao`. C6 registra duas recuperações preliminares, fusão por RRF, deduplicação e corte; também delimita a impossibilidade de recuperar as duas listas históricas e suas posições somente pela lista final preservada. Este planejamento não certifica uma versão histórica das bibliotecas ou do servidor.

Uma frase de delimitação metodológica deve impedir que o desenho com duas rotas parecidas seja interpretado como uma ablação perfeitamente controlada: os métodos compartilham entradas, recorte, limites e núcleo de regras, mas contexto e pós-validação finais não são idênticos. O apoio deve conter os controles completos. Âncora: C6, `sec:avaliacao-desambiguacao`, parágrafo iniciado por “O contexto final não é idêntico”.

## 5. Quais números entram — decisão, não inventário de tudo

### Núcleo que deve ficar na fala

- **354 descrições**, de **três projetos**, com códigos aceitáveis anotados: define o universo, não é número decorativo.
- **Até três saídas** e acerto pela presença de **algum código aceitável**: impede ler 96,61% como precisão de todos os retornos.
- **Dois modelos e três limites de candidatos**, formando seis comparações pareadas: prepara a abrangência da afirmação “nas seis”. Os valores 5, 10 e 15 devem estar visíveis; a enumeração oral é dispensável se houver pressão de tempo.
- **Maior Hit@3 nos seis pares** e, na melhor condição explicitada, **96,61% versus 82,49%**, com **14,12 pontos percentuais** de diferença. A condição é Gemini 3.1 Flash Lite com quinze candidatos, não uma mistura entre melhores resultados de métodos diferentes.
- **2,64 vezes os tokens na mesma condição**: a contrapartida usa o mesmo modelo e `k`, evitando misturar maior ganho de uma condição com menor razão de outra. Precisa ser chamada de consumo registrado/atribuído, não de dinheiro ou latência.

Os **3.174 serviços** devem aparecer no bloco de construção/recorte do grafo, onde respondem ao que foi representado. Repeti-los com 354, 683, 813 e 332 no início da avaliação adicionaria entidades numéricas antes de elas terem função narrativa. O grafo local completo tem 9.888 serviços; 3.174 designa o recorte INHI/INEL, não todo o SINAPI. Âncoras: artigo, `sec:kg-construction`; C6, `sec:avaliacao-documentos`.

### O que pode aparecer no gráfico sem ser recitado

Os seis pares de Hit@3 devem permanecer disponíveis visualmente, para não sustentar a afirmação “em todas” com uma única barra da melhor condição. Recomendo dois painéis pequenos, um por modelo, com o mesmo eixo de 0 a 100%, três limites de candidatos no eixo horizontal e duas séries contrastantes. A alternativa é um gráfico de pontos pareados com seis linhas. A escolha entre os dois formatos deve depender do teste de leitura, não de preferência estética; não criar os dois e duplicar o assunto.

Não ler doze percentuais. A fala deve orientar a leitura das séries, explicar que a comparação direta melhora com mais candidatos e identificar a melhor condição. O título não deve anunciar “a ontologia causa ganho de 32,77%”; uma diferença em pontos percentuais não é variação relativa, e o experimento não isola o componente.

### Números para apoios ou material escrito

- A faixa completa de ganhos, **10,73–32,77 pp**, pode constar como síntese visual ou apoio; na fala principal, não é necessário recitá-la além de 96,61/82,49/14,12. Se for adotada como a manchete, evitar repetir três formas numéricas da mesma vantagem.
- A tabela inteira de Hit@3 e Candidate Recall das seis condições, com `N=354`, `k` e `K` definidos.
- O fluxo **813 → 683 → 354**, o complemento **329** e os **332 códigos distintos** de referência. Essencial para perguntas sobre seleção/anotação, mas não obrigatório recitar cada etapa na fala principal.
- **345/354** com algum alvo candidato e **342/354** com algum alvo final; **97,46%** e **96,61%**. Esse é um bom apoio para distinguir recuperar de escolher. Só promover à fala se substituir outra informação, não como um terceiro bloco quantitativo adicional.
- **6,31/6,35 chamadas versus uma**, e todas as razões de tokens **2,49–5,66**. O apoio deve explicar retornos registrados e prefixo compartilhado. A fala principal já terá uma contrapartida do mesmo par da melhor condição.
- F1 de classe, grupos, cadernos, componentes e atributos, com seus denominadores distintos. Não juntar como se todos medissem caminhos completamente corretos ou subtrair F1 de um Hit.
- Diagnóstico das doze falhas em Gemini/15: **4 grupo + 4 documentação + 1 recuperação/corte + 3 decisão**. É reanálise conjunta da dissertação, não tabela originalmente apresentada no artigo; sinalizar isso caso seja usada em perguntas.
- Pareamento da melhor condição: **282 ambos**, **60 só grafo**, **10 só híbrido**, **2 nenhum**. Ajuda a responder se o grafo ganha em toda entrada: não ganha.

Todos esses números foram conferidos no parecer numérico anterior e permanecem nos mesmos arquivos-fonte com hashes reconferidos nesta rodada; não se executou um novo experimento para o replanejamento. Âncoras: artigo, tabelas `tab:final-performance`, `tab:stage-wise-results` e `tab:cost-tradeoff`; C7, tabelas `tab:resultados-pareamento`, `tab:resultados-candidatos` e `tab:resultados-primeiro-descarte`.

## 6. Limites que precisam sobreviver à compressão

Três limites merecem expressão oral, por serem necessários para interpretar o próprio resultado:

1. **O que conta como acerto:** algum dos até três códigos corresponde à referência; isso não certifica todos os retornos nem orçamento completo.
2. **O universo:** descrições de instalações com referência não vazia. Não se mediu a rejeição correta de casos sem serviço compatível. A referência foi anotada pelo autor com sugestões automáticas e conferência no grafo/documentação, sem segundo anotador independente documentado.
3. **A força da conclusão:** comparação descritiva dos sistemas completos nas configurações preservadas; não ablação causal da ontologia/grafo, nem significância estatística demonstrada. O ganho veio com maior consumo de tokens.

Não é necessário ler uma lista defensiva com todos os detalhes de dependências, temporizadores e snapshots durante os 25 segundos de limites. Eles precisam existir em apoio inspecionável e não podem ser contraditos na fala. Não substituir essas ressalvas por uma promessa universal de segurança técnica. Âncoras: C6, `sec:avaliacao-hit`, `sec:avaliacao-referencia`, `sec:avaliacao-analise` e `sec:avaliacao-reprodutibilidade`; C8, `Limitações`.

## 7. Inequivalências entre artigo e dissertação que o planejamento deve assumir

As métricas centrais e médias de consumo coincidem, mas os textos não são equivalentes em precisão metodológica. O uso da dissertação como base mais madura é útil justamente para não transportar algumas simplificações do artigo para um roteiro oral assertivo.

| Ponto | Evidência atual | Consequência para o planejamento |
| --- | --- | --- |
| Controle final | Artigo, configuração, descreve códigos fora da lista como não resolvidos; C6 explica que a proposta não faz a mesma conferência/deduplicação do híbrido | Não desenhar um validador semântico final que não existe; não falar em controles finais idênticos |
| Restrição de atributos | A recuperação pontua coincidências; C7 explicita que não é filtro conjuntivo de todos os valores | Na parte de método, distinguir filtro de ramificação de preferência de ordenação; não prometer candidatos todos tecnicamente certificados |
| Comparação isolada | Artigo diz que a estratégia é isolada; C6/C8 delimitam diferenças de contexto e pós-processamento | Usar comparação entre métodos completos, sem causalidade isolada da ontologia |
| Anotação e motivos de exclusão | Artigo lista categorias possíveis; C6 e relatos não têm razões individuais completas para as 329 entradas vazias | Não criar percentuais por motivo, nem alegar 329 rejeições corretas |
| Multiplicidade | O artigo descreve várias possibilidades de caminhos anotados; C6 registra classe/grupo/caderno escalares e um componente por entrada, códigos finais de um a nove | Explicar alternativas efetivamente anotadas nos códigos, sem sugerir todas as camadas multirrótulo na referência usada |
| Diagnóstico | C7 adiciona reconstrução conjunta do primeiro descarte e casos discordantes | Útil em apoio, identificado como análise posterior; não preencher a narrativa do artigo com resultados novos sem transparência |
| Ontologia e NeOn | Artigo fala em princípios de NeOn; C4 restringe a orientação ao reaproveitamento/reengenharia, sem relato de aplicação integral | Mais destaque à construção não autoriza inventar cumprimento integral de uma metodologia ou validação externa |
| Reprodutibilidade | C6 distingue reanalisar previsões de repetir serviços/modelos históricos | Não dizer que a comparação foi reexecutada integralmente agora ou que serviços externos são imutáveis |

Âncoras literais para os pontos mais sensíveis:

- C6: “O contexto final não é idêntico entre as estratégias.”
- C7: “Os atributos não constituem um filtro conjuntivo de todos os valores na consulta implementada: as correspondências contribuem para a ordenação dos serviços.”
- C6: “O arquivo de referência não registra um motivo individual para cada entrada vazia”.
- C8: “não uma ontologia externamente validada, um orçamento certificado ou uma ferramenta cuja implantação profissional tenha sido avaliada”.
- C4, início de `sec:grafo-fontes`: “Essa correspondência conceitual não equivale a um relato de aplicação integral da metodologia NeOn.”

## 8. Critério de autossuficiência para o próximo roteiro

Ao terminar o bloco experimental, um cientista da computação que nunca viu este projeto deve conseguir responder, sem notas privadas: qual era a entrada; qual entidade o sistema escolhia; por que podia haver mais de um código aceitável; como a alternativa de comparação encontrava candidatos; qual diferença foi observada, sob qual base e limite; qual foi a contrapartida; e por que isso não certifica todos os códigos, a ontologia isolada ou um orçamento inteiro.

Se ele só lembrar “96,61% com grafo”, a narrativa experimental ficou incompleta. Se ele souber explicar BM25, mas não como a estrutura construída foi utilizada e avaliada, o tempo foi distribuído de maneira incompatível com o foco solicitado. Recomendo testar essas perguntas sobre o roteiro escrito antes de definir o número final de telas. O desenho visual deve vir depois desse teste de conteúdo.

## 9. Registro de evidências e limites desta rodada

Fontes principais reconferidas por hash:

| Arquivo | SHA-256 |
| --- | --- |
| `artefatos-artigo/template-latex/sbc-template.tex` | `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d` |
| `dissertacao-nova-versao-template-ufsc/textos/avaliacao-experimental.tex` | `3947b887444d753c7beefae2430dfd317c09d83f850fdcff2e3a2b812a7b5672` |
| `dissertacao-nova-versao-template-ufsc/textos/resultados-discussao.tex` | `540a1baf6e345ee4fdf36edae38b9de95a9c734d1cc3c9a2b2e6081ee05dcaa9` |
| `dissertacao-nova-versao-template-ufsc/textos/conclusoes.tex` | `4eeec45c630191bd98432ab19b3917925fbefc8b113eb3fd3a7f026d1cfe84bb` |

O protocolo local permanece `6e88e0ee0de1d16a3e99f31aaccd71e5efe6611a0cf0604cea2f3322cff09571`; os arquivos da skill e seus cinco recursos obrigatórios tiveram seus hashes reconferidos, mantendo as instruções já lidas integralmente. Aplicaram-se nesta análise decomposição de números/estatutos, preservação de escopo, comparação justa, reconstrução mínima do comparador, leitura do público e busca de extrapolações. O conteúdo do artigo foi lido por completo; C6/C7/C8 atuais e trechos pertinentes de C4 foram confrontados. Nenhum novo texto oral, diagrama ou projeto foi aprovado por esse procedimento.

Foi escrito somente este arquivo de parecer. Permanecem pendentes da coordenação a síntese com o plano da ontologia/construção, a escolha final da narrativa, o roteiro completo e autossuficiente, sua revisão científica e o planejamento visual autorizado. Não houve alteração em aplicativo, slides, LaTeX, dados ou Git.
