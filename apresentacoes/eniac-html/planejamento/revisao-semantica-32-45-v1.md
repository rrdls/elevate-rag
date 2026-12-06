# Revisão semântica localizada — telas 32–45, v1

Snapshot: 2026-10-18T03:57:09.571709+00:00. Revisor: `/root/html_method_evidence`.

Resultado: **31 PASS, 2 FAIL e 9 NA em 42 pares** C02/C03/C04. Os dois FAIL têm a mesma lacuna de preparação: definição de token na tela 36 e sua dependência no fechamento 41. Não foi encontrada divergência numérica nos resultados recontados. **Não é aprovação do deck, de C01/F21 ou do gate científico integral.**

## Versão e contrato

Público do ENIAC: Computação, sem pressupor Engenharia Civil nem toda técnica específica de NLP. Sem duração imposta. Foram lidas as skills HTML/científica e suas referências obrigatórias; o perfil do projeto foi conferido. O escopo corresponde somente aos critérios C02/C03/C04 das catorze telas indicadas.

- inventory: [slides-inventory-v3.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/slides-inventory-v3.json), SHA `3e63496ae698473efcd0cd3d9d7223e8037e8060edd883484455e7779f23fb26`.
- master: [ROTEIRO-MESTRE.md](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/ROTEIRO-MESTRE.md), SHA `cf2135605c085a91f497b8e29e73d902e992de7c3e80f0702776e9c3f41b4ad2`.
- deck: [deck.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/src/content/deck.json), SHA `93a1f015b0dc77dd141087b4fbe57fb9bc7f3287e1ddae84b8ce5bc61f037e8f`.
- compound: [material-composto-v5.md](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/cientifica/material-composto-v5.md), SHA `10a0c3cc1aa8acb6f7ba7e46ac14d171b61b93c37cf0218b37b1ca822869d302`.
- manifest: [manifest-v5.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/cientifica/manifest-v5.json), SHA `510fd5bc2cf74a557bd1035ca78e45fce86f0fcf2551d0cecb7beaa9920379fb`.
- extraction: [extracao-material-v5.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/cientifica/extracao-material-v5.json), SHA `7f807366b17906c2b4ab34b8a62d3ca53b5f548c5ed5541f8820a5e678b78c54`.
- browser: [navegador.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/navegador.json), SHA `65839ca46e7da97826166b3c4b23ea8564c053eb99d4a3a3bba74ec56a9ab74a`.
- export: [exportacao-pdf.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/exportacao-pdf.json), SHA `63a464cf88c83dc66c461484de009255cdf147120e551eba263131350a6ecad3`.
- pdf: [exportacao-draft.pdf](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/exportacao-draft.pdf), SHA `982ae018cd7d7e93fa883018af59e4fc889ab49ab9b4971bf868287acf3c7c3a`.
- catalog: [review-criteria.json](/home/rrdls/eqm-code-renato-ramos/.agents/skills/create-html-slides/references/review-criteria.json), SHA `7bd23eed9972cd2f6ea601a49b005474aee532562fafef6e222c04194a3bafac`.

As 14 screenshots e as 14 páginas PDF da versão atual foram abertas individualmente e confrontadas; não foram usados pixels antigos como aprovação da versão nova. As falas foram reconciliadas literalmente com o composto v5. As 24 barras dos gráficos 32/33 foram verificadas no DOM capturado desta versão.

## Reparo necessário e propagação

Na tela 36, “tokens” é a unidade central do consumo, mas a fala não define o conceito. A explicação do tokenizador lexical na 25 trata de termos de busca; não apresenta automaticamente a unidade de consumo do modelo de linguagem. A ressalva “não são preço nem latência” limita inferências, mas não substitui a definição.

Correção proporcional: após consultar fonte primária permitida, acrescentar uma frase curta definindo token, distinguindo-o de palavra/preço, e identificar que os números são contadores de uso retornados pelos provedores. O coletor real registra retornos `on_llm_end`; não prova contar toda tentativa física que falhou antes do retorno. Não é necessário ensinar tokenização completa ou treinamento do modelo.

A tela 41 retoma “mais tokens” sem preparação anterior resolvida. O reparo primário na 36 deve ser seguido de rechecagem da conexão 36→41, sem repetir toda a definição no fechamento. Nenhuma fonte foi inventada e nenhuma correção de produção foi feita neste parecer.

## Julgamentos 42/42

| Tela | Critério | Estado | Observação localizada |
| --- | --- | --- | --- |
| 032 | C02 | PASS | Hit@3, conjunto aceitável, k/K e N foram preparados nas telas 27–31. A fala distingue maior Hit absoluto de maior ganho comparativo e pontos percentuais de generalização; a figura permite ler modelo, k, dois métodos e a mesma base 354 sem conhecimento de Engenharia Civil. |
| 032 | C03 | PASS | Barras teal e azul remetem respectivamente à proposta e ao comparador, com rótulos redundantes e seis pares modelo/k. O destaque Gemini/k 15 não é chamado de maior ganho; não há seta causal entre ontologia e percentual, e a fala limita a comparação aos sistemas completos. |
| 032 | C04 | PASS | Os 12 valores foram refeitos dos registros e coincidem com artigo/dados. Escala 0–100%, N354, acertos 342/292 e diferença 14,12 pp conferem. As 12 larguras SVG do DOM v 5 são valor/100 ×724, mesmo x 117, com ticks 117–841; maior delta 32,77 pp é Gemini/k 5, não k 15. |
| 033 | C02 | PASS | A métrica de presença na lista retoma a definição existencial da tela 30, separada da escolha final. A fala explica 345 contra 342 e ressalva a hipótese de que a seleção respeita a lista, sem transformar diferença agregada em diagnóstico causal automático. |
| 033 | C03 | PASS | A figura associa presença de alvo à recuperação, não à correção de todas as saídas. A fronteira de pertencimento 21 é mantida na fala. A recontagem confirmou os três casos de alvo disponível sem Hit final e nenhum Hit sem alvo candidato nesta condição; isso não é garantia do código. |
| 033 | C04 | PASS | Recontagem:345/354=97,46% na proposta e 294/354=83,05% no híbrido;342 acertos finais dão diferença de três casos. Todos os 12 percentuais e suas larguras DOM v 5 conferem na escala 0–100%; a legenda diz ao menos um alvo, não recuperação integral. |
| 034 | C02 | PASS | F1 e Hit foram preparados 30/31; classe, grupo, documentação e componente têm funções anteriores 17–22. A fala e a legenda explicitam que o F1 usa a lista de classes e que o Hit preserva ao menos um rótulo, não acurácia da primeira opção ou preservação de toda combinação. |
| 034 | C03 | PASS | As linhas representam métricas marginais de etapas, não um funil cumulativo. O código da classe usa todos os rótulos; grupo/documentação/componente usam presença em conjuntos. Componente 98,31% acima de documentação 97,74% não é mostrado como aumento impossível de uma mesma população sobrevivente. |
| 034 | C04 | PASS | Gemini/k 15,N354: recálculo dos resumos deu F1 classe 0,9972, Hitgrupo 0,9887, Hitdocumentação 0,9774 e Hitcomponente 0,9831. Percentuais 99,72/98,87/97,74/98,31 e denominadores 354 conferem. F1 classe não foi convertido indevidamente em contagem binária de acertos. |
| 035 | C02 | PASS | A tela define top-1 como primeira opção produzida, antes do uso no subconjunto. Atributos e macroF1 foram preparados 19/31. A fala explica que a condição não é qualquer Hit entre alternativas e que as médias pertencem a conjuntos distintos. |
| 035 | C03 | PASS | ‘Com componente top-1 correto’ é condição de inclusão do avaliador, não intervenção que corrigiu o componente. O código usa component_top 1.f 1==1 e exige atributos gold; o campo de extração continua o resumo do resultado, sem afirmar que foi reextraído exclusivamente do primeiro ramo. A faixa nega interpretação causal. |
| 035 | C04 | PASS | Recalculados 348 casos com TP+FN>0 e 325 que também satisfazem a condição top-1; médias de F1 por descrição 0,9132 e 0,9322. Os percentuais 91,32%/93,22% e as bases 348/325 estão corretos. Não se subtraiu como ganho pareado causal nem se usou 354 como denominador de ambas. |
| 036 | C02 | FAIL | ‘Tokens’ é a unidade central da tabela e da comparação operacional, mas não há definição na fala 36 nem no contexto anterior examinado. A tokenização lexical 25 explica termos de busca e não a unidade de consumo do LLM. O público de Computação não autoriza pressupor todo conceito especializado. Acrescentar definição curta com fonte primária e distinguir os contadores retornados pelo provedor de palavras, preço e tentativas físicas completas. |
| 036 | C03 | PASS | Razão é proposta/híbrido e relaciona consumo ao mesmo modelo/k, não preço ou latência. A fala limita os contadores ao caminho atribuído e a nota explicita prefixo compartilhado. O coletor soma retornos on_llm_end, e o executor copia o prefixo às variantes; não se demonstrou contagem de toda tentativa física falhada nem se somam variantes como execuções independentes. |
| 036 | C04 | PASS | Nos 354 registros por condição: chamadas 2234/354=6,31(GPT),2248/354=6,35(Gemini),354/354=1(híbrido). Todas as médias abreviadas e razões dos totais conferem:2,49–5,66 ×; Gemini/k 15=6875714/2608078=2,6363→2,64. A legenda declara milhares, pp e arredondamento; a falta de definição conceitual fica em C02, não altera as contas. |
| 037 | C02 | PASS | Referência não vazia foi preparada 27/28. A tela identifica a unidade como descrição sem código final; a fala distingue esse estado de todo erro e de rejeição correta, explicando por que não se avalia rejeição de incompatíveis neste benchmark. |
| 037 | C03 | PASS | As colunas são três condições de k, não uma sequência monotônica obrigatória; por isso 23→24 e 5→6 não são escondidos. Valores centrais do híbrido são declarados detalhe dos registros preservados, não nova amostra nem números publicados integralmente no artigo. Menor vazio não é narrado como causa interna comprovada. |
| 037 | C04 | PASS | Recontagem integral: proposta/GPT27,23,24; proposta/Gemini 7,5,6; híbrido/GPT53,40,40; híbrido/Gemini 67,40,25. N354 em todas as condições e referência com código em todos os casos. São contagens sem código final, não percentual de erros finais totais ou de negativos rejeitados. |
| 038 | C02 | PASS | A fala define o trace operacional pelas hipóteses, atributos, candidatos e seleção preservados. Círculos cheios/contornos são explicados como alvos hipotéticos; recuperação/corte foi preparada 20. Também explica por que atributos divergentes mudam score/ordem sem constituir eliminação rígida. |
| 038 | C03 | PASS | Quatro setas representam progressão de estados, não predicados RDF. Três alvos hipotéticos permanecem até atributos e desaparecem após recuperação/corte; não se conclui que a lista ficou vazia de todos os serviços. A legenda diz diagrama conceitual, e a fala não finge diagnóstico de caso real nem acesso ao raciocínio interno. O código conserva só last_sparql_query por ramo após expandir originais. |
| 038 | C04 | PASS | Os três círculos repetidos são alvos aceitáveis hipotéticos, não contagem observada ou taxa de erro. A transição cheia→contorno indica ausência desses alvos após recuperação/corte, sem representar todos os candidatos. Não há eixo proporcional ou percentagem implícita de desempenho; a cardinalidade didática não é extrapolada ao benchmark. |
| 039 | C02 | PASS | Recorte, referência assistida, metadados e comparação de sistemas completos foram preparados 15/27–29/32. A fala explica ‘não isolar a ontologia’ sem depender do nome ablação; hipótese sobre textos curtos e lista maior é apresentada como possibilidade discutida, não mecanismo causal demonstrado. |
| 039 | C03 | PASS | O escudo rotulado ‘alcance da evidência’ não é selo de certificação técnica. A relação é entre seleção do corpus, dependências do sistema e limites da inferência; não há atribuição causal isolada ao grafo ou equivalência entre vincular serviços e elaborar orçamento completo. |
| 039 | C04 | PASS | As duas classes e os três projetos são universo do estudo, já delimitado 15/27 e no artigo, não catálogo completo nem amostra aleatória nacional. Nenhum resultado dos 329 casos excluídos é inferido. A ausência de segundo anotador é declaração documental, não contagem de concordância. |
| 040 | C02 | PASS | As direções retomam fronteiras já preparadas: ampliar recorte 15, normalização 18/25, entrada textual 16 e controles 21. A fala declara que documentos narrativos requerem novo desenho e que pós-validação simbólica é agenda, não receita executada. Explicação proporcional de uma proposta de investigação, sem exigir algoritmo ainda não desenvolvido. |
| 040 | C03 | PASS | O ícone ramificado marca agenda, não fluxo implementado ou novo predicado. Os verbos ampliar/aperfeiçoar/avaliar/investigar e o aviso ‘não capacidades demonstradas’ impedem tomar pós-validação por etapa retroativamente executada. A fonte primária do artigo apresenta essas direções como future work. |
| 040 | C04 | NA | 01–04 são ordinais dos itens de agenda, não medições, metas quantitativas ou tabela de dados; não há representação quantitativa no slide. Datas ou promessas de desempenho também não são introduzidas. |
| 041 | C02 | FAIL | O fechamento retoma representação, método e evidência sem introduzir mecanismo novo, mas volta a usar ‘mais tokens’ após a definição ainda ausente na 36. A lacuna daquela unidade permanece na síntese. Reparo primário: definir token proporcionalmente na fala 36 e reexaminar a conexão 36→41; não é necessário repetir a definição toda no fechamento. |
| 041 | C03 | PASS | Descrição→serviços é a tarefa de vinculação, não geração integral de orçamento. Os três painéis distinguem representação, uso operacional e evidência; a fala mantém o recorte e nega garantia irrestrita. Os ícones de banco/ramificação/checklist não acrescentam validação técnica ou mecanismo não implementado. |
| 041 | C04 | PASS | A síntese ‘Hit@3 maior nos seis pares’ e ‘mais chamadas/tokens’ corresponde aos seis pares recontados 32/36, não superioridade em toda descrição ou ganho universal. Não adiciona novas taxas, preços ou orçamento completo; o detalhe numérico permanece nas telas de resultados já apresentadas. |
| 042 | C02 | PASS | É uma lista bibliográfica, não uma explicação de mecanismos pela simples citação de livros. A fala localiza papéis de domínio, catálogo, vinculação e medidas já preparados; distingue edição CAIXA de aferição e Sevgili publicado do manuscrito consultado. O PASS é de acessibilidade/papel, não identidade/suporte F21 completos. |
| 042 | C03 | NA | As entradas e links identificam obras; não há diagrama, fluxo de método, predicado ou relação científica sendo explicada nesta tela. Autoria, data e identidade bibliográfica não são tratados aqui como mecanismo. A conferência de atribuição permanece em C01/F21, fora deste julgamento. |
| 042 | C04 | NA | Anos, volume 43, ISBN, páginas 527–570 e nomes de seções são identificadores/localizadores bibliográficos, não valores de gráfico ou tabela de dados quantitativos. Não há escala ou denominador empírico a aprovar nesta tela. |
| 043 | C02 | PASS | Os títulos nomeiam as quatro obras discutidas anteriormente, não introduzem arquitetura nova como premissa. A fala delimita que exibir referência completa não equivale a consultar todas as versões integralmente. Abstracts primários reabertos situam o papel das obras; isso não é aprovação da prosa comparativa ou de F21. |
| 043 | C03 | NA | Não há fluxo, diagrama de arquitetura ou relação científica desenvolvida: são quatro entradas bibliográficas. Títulos como ‘Graph-RAG’ fazem parte da identidade da obra, não afirmam que aquele mecanismo foi executado no estudo apresentado. |
| 043 | C04 | NA | Anos 2024/2025 e números dos DOI são campos identificadores de obras, não grandezas ou tabela de resultados. A tela não faz comparação quantitativa entre os trabalhos. |
| 044 | C02 | PASS | TBox/ABox,RDF e NeOn remetem às explicações anteriores 11/12/14; títulos e nomes aqui identificam suas fontes. A fala não transforma referências em execução integral de metodologia ou inferência ontológica. Não se usaNA genérico por ser bibliografia; o papel dos rótulos foi efetivamente conferido. |
| 044 | C03 | NA | A tela contém entradas e localizadores bibliográficos, sem aresta RDF, fluxo ou mecanismo científico sendo representado. O tutorial p 49 é uma remissão de fonte, não um novo grafo. A existência/suporte das referências segue fora deste C03. |
| 044 | C04 | NA | Página 49, versão 1.1, volume 10,número 2 e datas são localizadores/identidades bibliográficas; não há gráfico quantitativo nem tabela de dados científicos. |
| 045 | C02 | PASS | As entradas distinguem modelos/dependências, mecanismoRRF e materiais próprios; esses conceitos já foram preparados. A fala explicita material consultado versus ambiente histórico, e artigo/código próprios versus crédito externo. Release 2026 identifica a tag consultada, não prova qual versão gerou experimentos; F21 não foi aprovado por esse exame. |
| 045 | C03 | NA | Os links e a lista são identificação de fontes/artefatos, não diagrama de execução ou validação. Versão consultada e ponteiro de repositório não são tratados como mecanismo que prove reprodução do experimento. Não há relação científica diagramada a aprovar em C03. |
| 045 | C04 | NA | v 0.8.0,2026,data 23 março,arXiv,DOI e páginas 758–759 identificam versões/publicações; não são observações quantitativas nem tabela de resultados. O valor temporal da release foi lido no recibo primário, mas não é confundido com data do ambiente histórico. |

Os motivos e as evidências por par constam do JSON: imagem atual, raster PDF, fala, código/fontes com SHA e localizador. Nenhuma falha foi compensada por outro PASS.

## Nós, relações e preparação

### S032

Nós/objetos: eixo percentual0–100; seis condições modelo/k; barras proposta/híbrido; destaque Gemini/k15.

Relações: percentual → largura da barra (geometria valor/100×724); método → cor e rótulo (teal=proposta;azul=híbrido); acertos342/292 → percentuais96,61/82,49 (base354); pares → diferença14,12pp (contraste descritivo, não seta causal).

Preparação: 27 N354; 29 k/K/modelos; 30 Hit existencial; 31 métricas.  

### S033

Nós/objetos: candidatos com alvo; N354; duas séries; 345/294; 342final.

Relações: 345 → 97,46% (base354); 294 → 83,05% (base354); 345 e342 → 3casos (diferença conferida também por registros individuais); score de recuperação → largura (mesma escala0–100).

Preparação: 30 recuperação versus seleção; 21 recepção diferente.  

### S034

Nós/objetos: classe/lista; grupo; documentação; componente; métricas marginais.

Relações: classe → F1 (multiconjunto de rótulos, não primeira opção); grupo/documentação/componente → Hit (pelo menos uma opção compatível); linhas → n354 (não funil de sobreviventes cumulativo).

Preparação: 17–22 roteamento; 30–31 métricas.  

### S035

Nós/objetos: 348com atributos; 325com atributos+top1; F1por descrição.

Relações: 348 → 91,32% (média dos F1); 325 → 93,22% (subconjunto condicional); 325 → 348 (inclusão, não tratamento causal).

Preparação: 19 pares; 31 macroF1; 35 primeira opção definida.  

### S036

Nós/objetos: contadores por descrição; método/modelo/k; totais preservados; médias em milhares; razão proposta/híbrido.

Relações: retorno on_llm_end → coletor (contadores reportados, não todas tentativas físicas); prefixo → variantes k (cópia de atribuição compartilhada); totais → médias (divisão por354); totaisproposta/híbrido → razão (sem arredondar antes).

Preparação: 29 protocolo/reúso.  Definição da unidade token ausente; não é a mesma explicação do tokenizador lexical25.

### S037

Nós/objetos: quatro pares método/modelo; três k; número sem código final; benchmark com gold não vazio.

Relações: condição → contagem (estado de saída, não todo erro); referência não vazia → limite da inferência (não mede rejeição de negativos).

Preparação: 27/28 referência; 29 k; 30 erro final.  

### S038

Nós/objetos: roteamento; componente; atributos; recuperação e corte; seleção; três alvos hipotéticos.

Relações: roteamento → componente (seta de estados); componente → atributos (seta de estados); atributos → recuperação/corte (pontuação/ordenação, não conjunção rígida); recuperação/corte → seleção (nenhum alvo aceitável ilustrado restou; podem restar outros serviços).

Preparação: 20 recuperação e ranking; 22 exemplo não trace novo. Círculos não são todos candidatos; sem caso real ou raciocínio interno; só última consulta expandida preservada por ramo. 

### S039

Nós/objetos: universo duas classes/três projetos; referência do autor; corpus com gold; dependências; alcance da comparação.

Relações: seleção do corpus → generalização limitada (não mede orçamento/rejeição fora do recorte); sistemas completos → efeito isolado da ontologia (não identificado); termos explícitos e kmaior → possível favorecimento do híbrido (hipótese, não efeito causal isolado).

Preparação: 15 escopo; 27/28 dados; 32/33 comparação.  

### S040

Nós/objetos: classes adicionais; normalização/mapeamentos; narrativas longas; pós-validação simbólica.

Relações: limites observados → agenda (propostas do artigo, não implementação já executada); pós-validação → serviços selecionados (fronteira de controle a investigar).

Preparação: 15/18/21/25 fronteiras. Ícone ramificado é agenda, não arquitetura implementada. 

### S041

Nós/objetos: descrição; serviços de referência; representação; método; evidência.

Relações: descrição → serviços (tarefa de vinculação, não orçamento); opções+interpretação+consulta+seleção → contribuição metodológica (síntese do que foi explicado); resultados32–37 → conclusão (sem nova evidência ou causalidade universal).

Preparação: 32–37 evidência.  Token usado novamente sem definição anterior na36.

### S042

Nós/objetos: cinco entradas bibliográficas; fontes e versões.

Identificação bibliográfica; não explicação de mecanismo, gráfico ou relação científica nova.

  

### S043

Nós/objetos: quatro entradas de trabalhos relacionados.

Títulos são rótulos de obras; sem comparação quantitativa ou reprodução de arquitetura.

  

### S044

Nós/objetos: tutorialHerman; recomendaçãoRDF; artigoNeOn.

Bibliografia de conceitos já preparados; página/versão não são dados científicos.

  

### S045

Nós/objetos: Qwen; FastEmbed; RRF; artigo próprio; implementação própria.

Versões e autoria de materiais; não demonstração automática do ambiente histórico.

  


## Recontagem independente dos registros preservados

Foram lidos e reavaliados 4.248 JSONs: 354 registros em cada uma das doze condições. As funções reais do avaliador foram carregadas por AST com o auxiliar inspecionado; não foi executado o aplicativo, não houve chamadas a modelos/servidores, nem nova rodada experimental. Todos os doze resumos recalculados coincidiram com os salvos. Os hashes dos relatórios e os digests dos inventários por condição estão no JSON.

| Método | Modelo | k | Hit | Alvo candidato | Sem código final | Tokens totais | Chamadas atribuídas |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| grafo | gemini-3.1-flash-lite | 10 | 341 | 343 | 5 | 6308493 | 2248 |
| grafo | gemini-3.1-flash-lite | 15 | 342 | 345 | 6 | 6875714 | 2248 |
| grafo | gemini-3.1-flash-lite | 5 | 337 | 340 | 7 | 5704032 | 2248 |
| grafo | gpt-5.4-nano-openai | 10 | 311 | 313 | 23 | 5722310 | 2234 |
| grafo | gpt-5.4-nano-openai | 15 | 311 | 313 | 24 | 6172795 | 2234 |
| grafo | gpt-5.4-nano-openai | 5 | 307 | 308 | 27 | 5154651 | 2234 |
| hibrido | gemini-3.1-flash-lite | 10 | 257 | 261 | 40 | 1801340 | 354 |
| hibrido | gemini-3.1-flash-lite | 15 | 292 | 294 | 25 | 2608078 | 354 |
| hibrido | gemini-3.1-flash-lite | 5 | 221 | 223 | 67 | 1008582 | 354 |
| hibrido | gpt-5.4-nano-openai | 10 | 253 | 262 | 40 | 1760633 | 354 |
| hibrido | gpt-5.4-nano-openai | 15 | 273 | 293 | 40 | 2482585 | 354 |
| hibrido | gpt-5.4-nano-openai | 5 | 219 | 222 | 53 | 1033565 | 354 |

Na proposta Gemini/k=15: 342/354→96,61% Hit; 345/354→97,46% presença de alvo. No híbrido: 292/354→82,49% e 294/354→83,05%. Os três casos com alvo candidato e sem Hit foram encontrados individualmente. Não apareceu código final fora da lista fornecida nem Hit sem alvo candidato nos registros examinados; isso é observação do corpus, não garantia do programa.

Etapas Gemini/k=15: classe F1=0,9972; grupo Hit=0,9887; documentação Hit=0,9774; componente Hit=0,9831, todos n=354. A classe compara a lista; não converter F1 em acurácia top-1 nem contar automaticamente 353 acertos binários.

Atributos: n=348 quando TP+FN>0; n=325 quando também `component_top1.f1==1`. Médias por descrição: 0,9132 e 0,9322. O mesmo campo resumido de atributos é usado sob essa condição; não foi narrada uma intervenção que corrigiu componentes nem reextração exclusiva do primeiro ramo.

Razões de tokens usam totais inteiros, não médias abreviadas. Gemini/k=15: 6.875.714/2.608.078=2,636314558→2,64. Chamadas: 2.234/354→6,31 e 2.248/354→6,35; híbrido 354/354=1. Os prefixos compartilhados por k não devem ser somados como execuções independentes; tokens não foram convertidos em preço ou latência.

## Geometria e estatuto dos objetos

Nos gráficos 32/33, cada uma das 12 barras por tela tem `width=value/100*724`, origem SVG x=117 e ticks 0/20/40/60/80/100 nas posições 117/261,8/406,6/551,4/696,2/841. As cores e rótulos preservam proposta/híbrido. Os valores e o arredondamento foram confrontados com o artigo e com os registros, não desenhados a olho.

O trace 38 é explicitamente conceitual: os círculos representam apenas alvos aceitáveis hipotéticos, não todos os candidatos. O primeiro desaparecimento está depois de recuperação/corte, coerente com atributos como escore opcional. Não é atribuído erro a um caso empírico inventado, nem se declara acesso ao raciocínio interno. O código conserva somente a última consulta expandida por ramo.

## Condicionais NA e referências

As condições do catálogo foram preservadas literalmente:

- C02: “Tela puramente institucional/autoria, sem mecanismo ou conceito científico.” — não usado como dispensa genérica para bibliografia; o papel acessível dos rótulos foi examinado.
- C03: “Não há relação, fluxo, mecanismo ou diagrama no slide.” — demonstrado nas quatro telas bibliográficas, sem representação de mecanismo ou relação científica nova.
- C04: “Não há representação quantitativa ou tabela de dados.” — demonstrado na agenda 40 e nas quatro bibliografias; ordinais, anos, volumes, ISBN/DOI e páginas não foram tratados como métricas experimentais.

Nas referências, a leitura limitou-se ao papel na apresentação, às identidades e aos trechos primários indicados no inventário de fontes deste parecer. Os títulos são rótulos de obras, não novas definições de mecanismos. Isso não é recertificação de F21/C01, nem leitura integral de todas as versões. O recibo primário GitHub confirma release v0.8.0 em 23/03/2026, coerente com a entrada 45 corrigida, mas não com a versão presumida do ambiente experimental.

## Evidências atuais por tela

| Tela | Screenshot SHA256 | Raster PDF SHA256 | Fala/composto |
| --- | --- | --- | --- |
| 32 | `c8775fded87ad39cfe41c46912a278bcb850d517a0c23e4acb80f2151b8eb686` | `e1550253fd23a7f1a2afbc99711fcc557961c521f83c95df7555138eeb8e597c` | linhas 437–437; composto linhas 1461–1554 |
| 33 | `7cb86770ff03dc5c528532dce4149184f9d73ba4663d50806283c3ceca3bc307` | `a58cc090aac1138aafc864aed14e3fde03e79f9925169e3c1b3e176ab6c5e8a3` | linhas 450–450; composto linhas 1555–1648 |
| 34 | `ecc378623f25764eeb8c200931c524a08dc8822b41065e09bd2c6d5c27fb594d` | `995fe8ec646f1ac3dba37f850967abf0fc3292a507f005f281c91439f462a256` | linhas 465–465; composto linhas 1649–1712 |
| 35 | `77b41a4ed616eab6d6a15dce5a058152232431bf4ebae2abd2cd2d5e70807e0d` | `bbeb7fee575d9ceb54cb03b2e75df602732f85758fb5a0339e205f0a8fc3772a` | linhas 478–478; composto linhas 1713–1753 |
| 36 | `97c82da223496f3341e7f787a812771c42ab791bb0f907c2d032a404ae6058de` | `6153da01f1df5620d870a5087baf43b39ca05b6cac1ca1725b39f48ae2dae6b8` | linhas 492–492; composto linhas 1754–1867 |
| 37 | `585c907700b0303183e5a63c1f0d4491ab02302edca417b9152af3941255869c` | `3b77b0ac9c0c301f76206a78917bb88bada461f9284ac224fe3c665432b8208b` | linhas 506–506; composto linhas 1868–1931 |
| 38 | `861b7ebdfefec1a35d78847c00c5fd9cccfc14dc80fafe510b139dfb47b0d2d4` | `8c2d3291ead105ceabd022e7d63fbefe7d43bca578d672a9c317422be4c7dea4` | linhas 520–520; composto linhas 1932–1979 |
| 39 | `dca7e63c85a5538178e09e188fab769d89ec8b1592df217b78785c45b17fb212` | `3fd8b57db090bedc01c643c7d3ee937c7a7e46a76d49d42e9801a002e6aba56f` | linhas 534–534; composto linhas 1980–2017 |
| 40 | `30ae90ed29f6e720629f552f805a347950a4acc986def79dba43fdee28832bff` | `8d14e8e014e520b56cf9c0b6b7c325d0d5b1bb07209db72c3c82d1c13b42aa04` | linhas 548–548; composto linhas 2018–2055 |
| 41 | `04f35bc8207f068c77086b8175ee124a9d9c37e830065677c099da562e3d4c9e` | `8f9a99eba19a0b311b5b153552dc9c1f8e516cf1ba28f6b1a33a3c1053a92121` | linhas 562–562; composto linhas 2056–2088 |
| 42 | `c6e9898eb60dc75f35b0ee997cd49f9b8cc14c9f083f5ca125beacf534e4cb83` | `a0a5bead7646d1e4f4fdb218c795afcd1d1d05dd1ad09e275cf986265a53f0b0` | linhas 576–576; composto linhas 2089–2126 |
| 43 | `350e0efd69933df97f45afcc756b1713df0b95aa321bfb52e57e957dd92cb898` | `7368fb82aea9a7d1f5953a6ad0e6feceb20f1e1e73d7e0bf1e94d4eea2eb8c34` | linhas 589–589; composto linhas 2127–2160 |
| 44 | `b66691df04b140a826e4e514dd4c59f42330a1685d0defb28854853b0b03ef6e` | `ba9950c8335a9c51b246ce953922806e92fd1067f3dc4bfe732035dd4ee5b68a` | linhas 601–601; composto linhas 2161–2190 |
| 45 | `e0ecfa529e10132488509f5044222a9d9ed312d8b8ea44c7f96bdee758e2a613` | `1fc5a01e55da52801dc40472b90d289a0de2ae93ad3a6c5e41c9807131ab5856` | linhas 615–615; composto linhas 2191–2229 |

## Fontes diretamente examinadas

- `ARTICLE`: [sbc-template.tex](/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.tex), SHA `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d`; 116–157;160–269. Artigo primário: números, desenho, erros, limites, conclusão e agenda.
- `EVAL`: [evaluator.py](/home/rrdls/eqm-code-renato-ramos/src/evaluation_kg/evaluator.py), SHA `f3f70757b1292190bc03bb7ad42a3dedfd9f3102ba113cf10092f01c09135a59`; 45–140;155–410;587–835;835–916;969–1027;1030–1221. Funções reais relidas: listas, top-1, Hit, extração, denominadores e tokens.
- `METRICS`: [metrics.py](/home/rrdls/eqm-code-renato-ramos/src/evaluation_kg/metrics.py), SHA `3ad1e210598de0b12a97db003890326468e55e803e70ec36b3d75a21127db8ef`; 18–32; funções puras carregadas por AST para recálculo. Normalização e comparação real.
- `PIPE`: [pipeline.py](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py), SHA `0bae46d982ba579bdf60a548de5b9fd21dd7e6b890965095929f14f3fb0d16f8`; 153–250;2521–2554;3319–3355. Coletor on_llm_end, prefixo compartilhado e consulta final guardada por ramo.
- `STORE`: [graphdb_store.py](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/graphdb_store.py), SHA `439d645f6c7559005b26b7586d66953205227a97406669c180f09cff247ba0f1`; 518–689, fonte já confrontada novamente com fala38 nesta rodada. OPTIONAL/COALESCE e ordenação, sem filtro rígido de todos os atributos.
- `BASE`: [pipeline.py](/home/rrdls/eqm-code-renato-ramos/src/semantic_baseline/pipeline.py), SHA `515ccccd36c7e57d5134da788c3ab36e4b91377c145d76f29c3201948c91c2cb`; 181–208;455–493, leitura do caminho real e da recepção; não reexecução do pipeline. Pertencimento real na lista do comparador; não garantia universal da proposta.
- `HELPER`: [recontar_quantitativo_v5.py](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/resultados-discussao-mecanismos/recontar_quantitativo_v5.py), SHA `1144a08022e9a3d8edf87bd16d4d4a12b6327022511524a279f8af9f04e21503`; 1–195; chamada somente engine() por runpy com run_name diferente de __main__. Auxiliar inspecionado completamente; usado para carregar as funções AST, sem chamar main() ou escrever artefatos.
- `DATA`: [results.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/src/content/results.json), SHA `341df51c713987c1687b6c8395429782971451af9668d652413962b9b70cdd76`; arquivo completo. Dados de apresentação confrontados com artigo e recontagem dos4.248JSONs.
- `HTML`: [SlideBodyMore.tsx](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/src/SlideBodyMore.tsx), SHA `6f3d95a3139b3db6eacd7882f8e51f2fa8b06ffb5824c6c5ea7321a8f9063185`; 24–44; casos hit-chart/recall-chart/stage-table/attribute-table/tokens/noanswers/trace/limitations/future/closing/references. Composição real, incluindo SVG, tabelas e legendas.
- `GOLD`: [dataset_gold.json](/home/rrdls/eqm-code-renato-ramos/data/consolidated/gold/dataset_gold.json), SHA `acb6a34214d3e1fa6ef04b84f839fd30991219c3c0b68787e8be743465cb5c37`; Leitura mecânica: todas as683entradas;354com código;348com atributos. Referência e denominadores; não nova curadoria técnica.
- `AUTHOR1`: [relato-autor-referencia-v1.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v1.txt), SHA `b7dd3f19be10e37c0d40ac25e4e5c9ab85b316cae7eb384811881d23124ad9b4`; 1–11; relato transcrito consultado. Relato do próprio autor, não segunda anotação independente.
- `AUTHOR2`: [relato-autor-referencia-v2.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v2.txt), SHA `2bf8aa7ec87f45b65cc2e4965736192b1d2321a47fa406bfbe84d4ad86ade922`; 1–17; relato transcrito consultado. Consulta de grafo/documentos e limitações do relato.
- `PRF`: [metricas.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/manning-v6/metricas.txt), SHA `15e21137ace82c77350c93b9300b0b3588c93b7d3d8ef0c1ed0e0af16a3070d5`; 12–51;98–132. Fonte primária de precisão, revocação e F1; regras aplicadas conferidas no avaliador.
- `MANNING_ID`: [identidade.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/manning-v6/identidade.txt), SHA `c00bd469a4f22e815f0dd019a2990bca28ab0ce18a4907ccb8e0984478f93bc6`; 1–55. Identidade do livro e edição HTML; não recertificação remota.
- `TCU`: [tcu-2014.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/introducao/fontes/extracoes/tcu-2014.txt), SHA `07410c6692960ea7da5bbaaa7997bb46ee9c6ce0d7dc3f8840e9050e9b597c7e`; 1–75;85–122. Identidade primária da edição2014; não legislação vigente.
- `IBGE`: [ibge2017sinapi.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/ibge2017sinapi.txt), SHA `1eef82baba8b0fe4c4fc44317d2b0bff26f89b2477e5bbbaff28bdc4952e8d89`; 1–50. Folha de rosto/ficha catalográfica; título,2017,série43,ISBN.
- `CAIXA`: [esgoto-identidade.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-identidade.txt), SHA `9360f53b6946388d4110fd242b8944143d91d6c4f86133332102fcbc06f3e8f0`; arquivo completo. Atualização08/2023 distinta de aferição08/2022.
- `SEVGILI`: [sevgili-2022.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/introducao/fontes/extracoes/sevgili-2022.txt), SHA `19fa8789f0e5d2bb512deb9b85b299be5336c281b905d8b6c259bb6b2318ab31`; 1–70. Identidade/abstract do arXivv4, não leitura integral da publicação definitiva.
- `SEVGILI_META`: [sevgili-crossref-v9.json](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/sevgili-crossref-v9.json), SHA `a402973d37b0c54782d10574485a139ef8ce0c80d0d7dcc65258da5ca83066ea`; message.DOI/title/author/published/volume/issue/page. Metadados primários locais para distinguir publicação e manuscrito, sem revisão F21 do escopo.
- `GATTO`: [fonte-ec32025_370.txt](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-10min/expansao-12min/fonte-ec32025_370.txt), SHA `8281eb89b6102510511aadd4ad103d846daa02361930cb3bc27b26dea1eac3c3`; 1–65. Página primária EC3, identidade e abstract; não artigo integral.
- `SOUSA`: [fonte-ec32025_454.txt](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-10min/expansao-12min/fonte-ec32025_454.txt), SHA `292bd0a1da8a150a9d79a65431ba795fa3f2b0f1e7aedbe1b6d6794ed4be231b`; 1–65. Página primária EC3, identidade e abstract.
- `BOSCARIOL`: [fonte-ec32024_286.txt](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-10min/expansao-12min/fonte-ec32024_286.txt), SHA `2c10e70ab8c25174d2abeb2d74955afb65c813b475b20ec25bf5b399c0b5056a`; 1–65. Página primária EC3, identidade e abstract; proposta de pipeline preservada como tal.
- `IRANMANESH`: [fonte-ec32025_366.txt](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-10min/expansao-12min/fonte-ec32025_366.txt), SHA `5a5725607f587fbe212ed7e1afd9ab0cb05ecce243abef138e8196e3b4d1b9f4`; 1–65. Página primária EC3, identidade e abstract, não métricas não consultadas.
- `HERMAN`: [herman-excerto.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/herman-excerto.txt), SHA `6261cc3104593bffcd41b2afdb37eabbadb18110e200f522ae6b25c5225f7f8e`; arquivo completo; capa e p.49 do PDF. Tutorial primário: TBox/ABox; não prova de inferência do grafo.
- `RDF`: [rdf-texto.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/rdf-texto.txt), SHA `d8348ce24d797ddf9257906dfadbb3ad30c14eb10d98fd8d86d50bc1edeed546`; 1–80. Recomendação primária: identidade e abstract; não qualidade do grafo próprio.
- `NEON`: [neon-primario.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/neon-primario.txt), SHA `1bcac16cfd9f4fe8e3561f62cd65209dc1aec06f1d15e2dd44ad9ce05bc73190`; 1–100. Registro institucional UPM: identidade; preservado conflito de paginação já delimitado, sem ampliar consulta.
- `QWEN_META`: [qwen-metadata.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/qwen-metadata.txt), SHA `920d3107e948caed6e094cd5e7b138ac5bf6bcc6741a8aeac131b3b639440edb`; 1–75. Identidade da versão v1 e indicação de v3 no snapshot; não novo exame de versão vigente.
- `FAST_META`: [fastembed-metadata.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed-metadata.txt), SHA `61bee485cd765eb8578ba9926aec446c45bb53b141b635ec0f759d3b30b8c7e2`; arquivo completo. Identidade da tag/arquivo versionado.
- `FAST_RELEASE`: [fastembed-release-consulta.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/fontes/verificacao-bibliografica-atual-v1/fastembed-release-consulta.json), SHA `c323d8aa281b0e5cf3f5bf366974cda5239987a3b98b313852b67429a8223842`; metadata_response.tag_name/published_at; HTTP200 e origem GitHub preservados. Recibo primário: v0.8.0 publicado2026-03-23, não usado como suporte ao mecanismo científico.
- `RRF`: [rrf.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/referencial/fontes/rrf.txt), SHA `51f700e419a8787e7326847bbc674ddd37cfc4848862fe45f6bb94ec0ccc913e`; 1–72. Identidade primária do artigoSIGIR2009 e mecanismo já preparado26.
- `BIB`: [bibliografia-conferida.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/bibliografia-conferida.json), SHA `2d4f8cbc36c0409299df7fcb3d392e159173f5c454eea20e7b1e99c4a1b2a02d`; 15entradas e âncoras locais; usado como índice, não como substituto de fonte primária. Apoio bibliográfico histórico de43telas, não approval dos45slides atuais.
- `PROFILE`: [perfil-escrita.json](/home/rrdls/eqm-code-renato-ramos/perfil-escrita.json), SHA `115e7ff7e58d6cd0eed4578bdc927176d3d340bfca70e80b40c7f1ead89e700d`; arquivo completo. Público Computing com desconhecimento de EngenhariaCivil; nesta revisão público do congresso, sem duração imposta.
- `RAW_REPORT_1`: [report.json](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/results/consolidated-gemini-3.1-flash-lite-chain-kg-graphdb-consolidated-spreadsheet-fgtop3-cadtop3-ctop3-distop3-reasoning-low-k10/report.json), SHA `8d31973b90e13213357563d46f70d8cbc825efba858b4ba89e227438a960853d`; /summary; /per_query; confronto integral com recálculo dos354JSONs individuais da condição. grafo, gemini-3.1-flash-lite, k=10; relatório próprio preservado, não experimento novo.
- `RAW_REPORT_2`: [report.json](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/results/consolidated-gemini-3.1-flash-lite-chain-kg-graphdb-consolidated-spreadsheet-fgtop3-cadtop3-ctop3-distop3-reasoning-low-k15/report.json), SHA `d2febfb8ffb2a7e8ab7a0e001f7fcabe8cc91b81fce19f1989c1871b2f7b9ca1`; /summary; /per_query; confronto integral com recálculo dos354JSONs individuais da condição. grafo, gemini-3.1-flash-lite, k=15; relatório próprio preservado, não experimento novo.
- `RAW_REPORT_3`: [report.json](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/results/consolidated-gemini-3.1-flash-lite-chain-kg-graphdb-consolidated-spreadsheet-fgtop3-cadtop3-ctop3-distop3-reasoning-low-k5/report.json), SHA `2711072e3fc6804a5ba4e59b89487c64ba606d0ff7146a0326316b3cfb74203e`; /summary; /per_query; confronto integral com recálculo dos354JSONs individuais da condição. grafo, gemini-3.1-flash-lite, k=5; relatório próprio preservado, não experimento novo.
- `RAW_REPORT_4`: [report.json](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/results/consolidated-gpt-5.4-nano-openai-chain-kg-graphdb-consolidated-spreadsheet-fgtop3-cadtop3-ctop3-distop3-reasoning-low-k10/report.json), SHA `ba2119d7a765d8e1b78ee1bfb8446bf2d76790a0a8f8b1466c50b05aee1f084f`; /summary; /per_query; confronto integral com recálculo dos354JSONs individuais da condição. grafo, gpt-5.4-nano-openai, k=10; relatório próprio preservado, não experimento novo.
- `RAW_REPORT_5`: [report.json](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/results/consolidated-gpt-5.4-nano-openai-chain-kg-graphdb-consolidated-spreadsheet-fgtop3-cadtop3-ctop3-distop3-reasoning-low-k15/report.json), SHA `803727cb3e1306e2c3a56e56da0c596a0e4e92bb490dfb39a3e73bda256a3f2e`; /summary; /per_query; confronto integral com recálculo dos354JSONs individuais da condição. grafo, gpt-5.4-nano-openai, k=15; relatório próprio preservado, não experimento novo.
- `RAW_REPORT_6`: [report.json](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/results/consolidated-gpt-5.4-nano-openai-chain-kg-graphdb-consolidated-spreadsheet-fgtop3-cadtop3-ctop3-distop3-reasoning-low-k5/report.json), SHA `fb2bd6404cedde4b16e8b2854de4f5385ad87dbdc3dba518f6a2ef56f82ae5fa`; /summary; /per_query; confronto integral com recálculo dos354JSONs individuais da condição. grafo, gpt-5.4-nano-openai, k=5; relatório próprio preservado, não experimento novo.
- `RAW_REPORT_7`: [report.json](/home/rrdls/eqm-code-renato-ramos/src/semantic_baseline/results/consolidated-gemini-3.1-flash-lite-semantic-baseline-consolidated-spreadsheet-inhi-inel-distop3-reasoning-low-k10/report.json), SHA `7024775a060aea3da02feb09ee90490ef61da8852bac620508969b4d1d76e817`; /summary; /per_query; confronto integral com recálculo dos354JSONs individuais da condição. hibrido, gemini-3.1-flash-lite, k=10; relatório próprio preservado, não experimento novo.
- `RAW_REPORT_8`: [report.json](/home/rrdls/eqm-code-renato-ramos/src/semantic_baseline/results/consolidated-gemini-3.1-flash-lite-semantic-baseline-consolidated-spreadsheet-inhi-inel-distop3-reasoning-low-k15/report.json), SHA `e43d1fdafb8c54c26d4345ab6449638935886d669ff9de878a1d4d21dcd97ee8`; /summary; /per_query; confronto integral com recálculo dos354JSONs individuais da condição. hibrido, gemini-3.1-flash-lite, k=15; relatório próprio preservado, não experimento novo.
- `RAW_REPORT_9`: [report.json](/home/rrdls/eqm-code-renato-ramos/src/semantic_baseline/results/consolidated-gemini-3.1-flash-lite-semantic-baseline-consolidated-spreadsheet-inhi-inel-distop3-reasoning-low-k5/report.json), SHA `caf87d0b7b6d61f93abc7f431a92b8fbdedd4f2d54adcdadb5ea6bbaead2bfb8`; /summary; /per_query; confronto integral com recálculo dos354JSONs individuais da condição. hibrido, gemini-3.1-flash-lite, k=5; relatório próprio preservado, não experimento novo.
- `RAW_REPORT_10`: [report.json](/home/rrdls/eqm-code-renato-ramos/src/semantic_baseline/results/consolidated-gpt-5.4-nano-openai-semantic-baseline-consolidated-spreadsheet-inhi-inel-distop3-reasoning-low-k10/report.json), SHA `10c8bd5a4df1653e86bf407596b778bfb4616bd01b6034b2223b93fbe6274da1`; /summary; /per_query; confronto integral com recálculo dos354JSONs individuais da condição. hibrido, gpt-5.4-nano-openai, k=10; relatório próprio preservado, não experimento novo.
- `RAW_REPORT_11`: [report.json](/home/rrdls/eqm-code-renato-ramos/src/semantic_baseline/results/consolidated-gpt-5.4-nano-openai-semantic-baseline-consolidated-spreadsheet-inhi-inel-distop3-reasoning-low-k15/report.json), SHA `6129c49b4037f67373ac27b95574ff37aa85b3f5e074e1815101a2600486f056`; /summary; /per_query; confronto integral com recálculo dos354JSONs individuais da condição. hibrido, gpt-5.4-nano-openai, k=15; relatório próprio preservado, não experimento novo.
- `RAW_REPORT_12`: [report.json](/home/rrdls/eqm-code-renato-ramos/src/semantic_baseline/results/consolidated-gpt-5.4-nano-openai-semantic-baseline-consolidated-spreadsheet-inhi-inel-distop3-reasoning-low-k5/report.json), SHA `2cae9ace28ebd8afef6844adfc7751996ee69d31081cfd15a97ebf24e50a86ca`; /summary; /per_query; confronto integral com recálculo dos354JSONs individuais da condição. hibrido, gpt-5.4-nano-openai, k=5; relatório próprio preservado, não experimento novo.

## Limites e handoff

Permanecem desconhecidos o ambiente remoto histórico integral, pesos/configurações efetivos de dependências não preservados e toda tentativa física não capturada antes do retorno. A referência é assistida segundo relato do autor, não segunda anotação independente. Não houve nova curadoria de códigos nem atribuição individual de motivos aos 329 vazios excluídos.

Corrigir a preparação na 36, rever sua dependência na 41 e reconciliar a nova versão. Estes 42 julgamentos valem somente para os hashes registrados; não se aplicam por IDs a texto ou pixels alterados. Nenhum canônico, conteúdo de produção, dado ou Git foi modificado.

