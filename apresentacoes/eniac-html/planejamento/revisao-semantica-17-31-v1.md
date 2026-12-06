# Revisão semântica localizada — telas17–31, v1

Snapshot: 2026-10-18T03:43:22.895248+00:00. Revisor: `/root/html_method_evidence`.

Resultado: **39 PASS, 3 FAIL, 3 NA** em45pares C02/C03/C04. Há duas falhas materiais, nas telas17 e19. **Não é aprovação da apresentação nem do gate científico.** C01/F21 e demais critérios não foram julgados por consequência.

## Contrato e versão

Público: Computação sem especialização em Engenharia Civil. Revisão da imagem projetada, da fala e das relações do mecanismo, proporcional ao papel de cada conceito. As skills HTML e científica e suas referências obrigatórias foram lidas integralmente. O parecer anterior de74pares foi apoio, não aprovação transferida.

- inventory: [slides-inventory-v2.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/slides-inventory-v2.json), SHA `f653652d1f00740acde492e72b197308957749fe10843e707f77723920cefc6d`.
- master: [ROTEIRO-MESTRE.md](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/ROTEIRO-MESTRE.md), SHA `774b329fdd05a17a99240ba2116bb050c6a1e2904c1e88fc97cfb531b74b38ab`.
- deck: [deck.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/src/content/deck.json), SHA `66d5d3b1c462dc58c60665db1b45194e80adf4c16733fcf4b591c3b6d66614a3`.
- compound: [material-composto-v4.md](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/cientifica/material-composto-v4.md), SHA `cfe90a2c9370225b0e6d3e0c7afec44e7dfcc33636eb0d3619e17a59e805890b`.
- manifest: [manifest-v4.json](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/cientifica/manifest-v4.json), SHA `5379b41b9ab78c2a62c253388244f15520b2127d9f5b770413902b38751a1d8a`.
- pdf: [exportacao-draft.pdf](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/validacao/exportacao-draft.pdf), SHA `7d10a5c50563233875bf36f6fa4fa2876a59da4e90d04c0ada6c2c06eff657b1`.
- catalog: [review-criteria.json](/home/rrdls/eqm-code-renato-ramos/.agents/skills/create-html-slides/references/review-criteria.json), SHA `7bd23eed9972cd2f6ea601a49b005474aee532562fafef6e222c04194a3bafac`.

Foram abertas individualmente as15screenshots de navegador e as15páginas correspondentes do PDF. A fala de cada tela foi reconciliada literalmente com o composto-v4. As relações registradas abaixo foram confrontadas com código real e passagens primárias; nenhum README foi usado como prova do comportamento.

## Reparos necessários

1. **Tela17, C03:** a frase “O protocolo solicita uma classe” não distingue o single-label relatado no artigo(linha98) do prompt atual(`pipeline.py:591`), que manda não escolher uma única classe em entradas com itens executáveis de classes diferentes. O campo é lista sem limite1(474–477), e o filtro atual preserva múltiplas classes conhecidas(1072–1092). O teste puro conservou INHI e INEL. Ressalvar que o modelo pode violar um limite não explica essa divergência de solicitação.

   Reparo proposto: “O artigo descreve a seleção de uma classe. Na implementação atual inspecionada, a etapa admite uma ou mais classes conhecidas; as decisões seguintes continuam condicionadas às opções do grafo. Os limites intermediários relatados no artigo são de até três opções.” Não atribuir o código atual ao ambiente histórico sem prova.

2. **Tela19, C03/C04:** o quadro “Opções do ramo” mostra40/50/75/100MM sem declarar ser amostra. A consulta de atributos(`graphdb_store.py:443–517`) reúne serviços de todos os originais da família. O serviço89849 tem150MM no mesmo caderno e família(`sinapi_kg.ttl:182618–182625`; relação do original em294868–294879). O universo local verificado é40/50/75/100/150MM.

   Reparo mínimo: incluir150MM ou rotular “Exemplos de opções do ramo”. Preservar a explicação correta sobre prompt versus limpeza sem validação completa.

## Julgamentos45/45

`NA` foi usado somente quando a figura não tem representação quantitativa/tabela; códigos SINAPI e ordinais de etapas não foram tratados como medidas. Em todos os outros casos a não aplicabilidade foi rejeitada; não se usouNA para resolver pendência.

| Tela | Critério | Estado | Diagnóstico localizado |
| --- | --- | --- | --- |
| 017 | C02 | PASS | A fala parte da descrição construída na tela16 e distingue opções do grafo de decisões do modelo; classe, grupo e caderno têm papel sequencial identificável. INHI/esgoto/tubos são instâncias abreviadas, preparadas nas telas5/12/15. A acessibilidade do percurso não elimina a falha de fidelidade em C03. |
| 017 | C03 | FAIL | A fala ‘O protocolo solicita uma classe’ não demarca a seleção single-label descrita no artigo da implementação atual mostrada como mecanismo. O prompt atual manda não escolher uma única classe se houver itens de classes diferentes; classes é lista sem max_length1 e o filtro conserva múltiplas classes conhecidas. A ressalva de que o modelo pode violar um limite não corrige uma solicitação que o prompt atual não faz. |
| 017 | C04 | NA | Os numerais01–03 numeram decisões; INHI é identificador. A figura não codifica magnitude nem apresenta tabela de dados; a menção oral a limites não transforma essa sequência qualitativa em gráfico quantitativo. |
| 018 | C02 | PASS | Família foi preparada pela relação original→normalizadoComo→TUBO da tela12; ramal/prumada/subcoletor foram definidos na tela5. A fala explica seleção de família, expansão inversa e contextos separados por ramificação, sem exigir que o público conheça instalações prediais. |
| 018 | C03 | PASS | O colchete de TUBO para os três originais representa navegação inversa, declarada no aviso e na fala, não três novos predicados armazenados nem igualdade entre originais. No TTL cada original aponta para a mesma família; a consulta busca sujeitos de normalizadoComo no caderno selecionado. |
| 018 | C04 | NA | As três ilustrações distinguem posições, não quantidades, diâmetros em escala ou frequências; não há gráfico quantitativo nem tabela de dados. Seu número é cardinalidade do exemplo, não resultado empírico. |
| 019 | C02 | PASS | A figura mostra descrição e opções como entradas conjuntas e o par DIMENSAO_NOMINAL=100MM como saída; dimensão nominal já tem exemplo físico e RDF nas telas5/12. A fala explica contexto por ramo, formato estruturado e a diferença entre solicitar vocabulário fechado e apenas limpar nulos/vazios/n/a. |
| 019 | C03 | FAIL | O quadro rotulado ‘Opções do ramo’ mostra40/50/75/100MM, sem identificá-lo como amostra. O método consultado reúne atributos dos serviços de todos os originais TUBO no caderno; o TTL inclui também150MM no serviço89849, ligado ao original subcoletor e à mesma família. Como entrada aparentemente fechada do mecanismo, o quadro omite uma opção real. A distinção prompt/limpeza está correta e deve ser preservada. |
| 019 | C04 | FAIL | Os valores dimensionais usam MM corretamente e100MM pertence ao contexto, mas o universo do quadro de opções não está marcado como subconjunto: falta150MM. A extração dos nove serviços ligados aos três originais TUBO dá40,50,75,100,150MM. Acrescentar150MM ou marcar explicitamente ‘Exemplos de opções do ramo’; não tratar a figura atual como lista exaustiva. |
| 020 | C02 | PASS | Depois de família/atributos, a fala separa elegibilidade estrutural, pontuação opcional e corte global. O exemplo A/B/C ilustra justamente por que zero pontos não exclui um serviço. Ordenação local, merge, deduplicação e desempates globais são explicitados, não atribuídos genericamente a ‘SPARQL’. |
| 020 | C03 | PASS | Caderno e original são obrigatórios na consulta; grupo é filtro quando informado. Atributos entram em OPTIONAL com COUNT DISTINCT por predicado e COALESCE0, não conjunção obrigatória. A fala distingue ordem local(-score,código,descrição) e global(-score,-pares,primeiro ramo,código,descrição), seguida do corte. Nenhuma seta do quadro cria predicado RDF. |
| 020 | C04 | PASS | Exemplo declarado sintético/não observado: um pedido de dimensão100MM gera A=1 e B/C=0; esses números são contagens de coincidência, não probabilidades nem medidas de compatibilidade. A/B/C são rótulos sintéticos. O teste da função real de deduplicação preservou maior score e reproduziu os níveis de desempate declarados. |
| 021 | C02 | PASS | Descrição+lista+metadados alimentam a decisão; k limita candidatos e K=3 limita saídas, com possibilidade de vazio. A fala explicita o que o formato estruturado não garante, permitindo seguir a decisão sem confundir seleção com verdade técnica. |
| 021 | C03 | PASS | As setas lista→modelo→pedido de cópia correspondem ao caminho real. A proposta coage a quantidade mas conserva código externo; o comparador exclui códigos ausentes/duplicados e recupera a descrição do candidato. O ícone de check acompanha pedido, com ressalva explícita logo abaixo, não constitui garantia irrestrita de validação. |
| 021 | C04 | PASS | ‘Até k’ e ‘até K=3’ são limites, não promessa de exatamente três saídas. Código SINAPI é identificador, não quantidade. O teste puro da recepção da proposta cortou quatro escolhas para três sem validar pertencimento; o comparador reteve apenas A/B conhecidos e únicos. |
| 022 | C02 | PASS | A cadeia de sete passos retoma operações preparadas17–21: contexto→família→atributo→expansão/consulta→seleção. A fala recupera os passos internos que a caixa ‘Originais→serviços’ resume; não salta diretamente da família ao código. |
| 022 | C03 | PASS | As seis setas são fluxo computacional ilustrativo, não relações RDF. INHI/esgoto/caderno são rótulos abreviados, e a expansão precede a recuperação de serviços. A fala e a legenda negam que se trate de trace novo ou de garantia de retorno das três alternativas em toda execução. |
| 022 | C04 | PASS | 100MM é dimensão, não quantidade de serviço;01–07 são ordem; os três códigos são alternativas identificadas, não amostra de desempenho. ‘Até3’ conserva o limite K, e a nota didática impede interpretar os códigos como saída empírica recém-observada. |
| 023 | C02 | PASS | A figura divide explicitamente texto de busca e metadados para decisão; a fala situa indexação offline e busca direta sem as etapas simbólicas da proposta. O índice híbrido é introduzido aqui e decomposto nas telas seguintes24–26; não é usado como explicação final do mecanismo. |
| 023 | C03 | PASS | Um serviço elegível vira Document(page_content=description,metadata=...). Classe/grupo/caderno/componente/atributos/composição não são apresentados como texto concatenado do embedding. A fonte é o grafo offline; a recuperação pode usar filtro global de escopo, mas não inventa escolhas simbólicas por entrada antes da busca. |
| 023 | C04 | PASS | A cardinalidade ‘um serviço→um documento’ corresponde ao laço de serviços com código e descrição não vazios, sem fragmentação em múltiplos documentos por atributo. Não é alegada cardinalidade para registros sem descrição/código, ignorados pelo construtor; não há eixo proporcional a conferir. |
| 024 | C02 | PASS | Embedding e codificador são definidos; a fala proporcional apresenta sequência, marcador final EOS e leitura do estado da última camada como arquitetura publicada, sem inventar pesos/runtime histórico. Produto interno e norma são definidos antes da conta; condição de vetores não nulos está na figura e fala. O exemplo é necessário para ligar texto/vetor/comparação, não decoração. |
| 024 | C03 | PASS | Entrada textual→codificador→vetor é mecanismo, não mera consulta a banco. A comparação usa duas representações e comprimentos euclidianos; a saída0,8 não é embedding Qwen medido nem certificado de compatibilidade. Qwen público e exemplo numérico são separados do uso experimental do modelo pelo artigo. |
| 024 | C04 | PASS | Refeito: ||(1,0)||=1; ||(0,8,0,6)||=1; produto interno=0,8; cosseno=0,8. A notação com ponto-e-vírgula separa coordenadas da vírgula decimal, e a conta é explicitamente sintética, não medição do codificador nem vetor de dimensão histórica2. |
| 025 | C02 | PASS | A fala abre definindo BM25 antes de percorrer a figura. Explica preparo próprio, preparo/tokenização condicional da dependência, redução morfológica, hash/índice, frequência, documento/consulta, saturação, comprimento, df e IDF. Índices pequenos/frequências são ilustração da forma esparsa, não encobrem o mecanismo real por trás do nome FastEmbed. |
| 025 | C03 | PASS | O índice real é hash determinístico e o peso documental vem da fórmula efetivamente inspecionada; consulta usa índices únicos com peso1. O fluxo de pontuação documentado multiplica pela parcela IDF no servidor, mas a fala ressalva que o construtor local não declara esse modificador. Não atribui idioma/opções/IDF ativo ao servidor histórico; NFKD próprio não é confundido com tokenizer da dependência. |
| 025 | C04 | PASS | Refeito: vetor de frequências(1,1,1,0), índices0/1/2 e valores1/1/1 são coerentes com vocabulário dado. Com a=1,2 e L=L0, f=1 dá1 e f=2 dá1,375. IDF didático log10(100/10)=1 e log10(100/100)=0. Símbolo a evita confusão com k de candidatos; fórmula documental não é rotulada como score histórico completo. |
| 026 | C02 | PASS | Densa e lexical remetem às representações24/25; a fala define RRF como soma de contribuições das posições e explica por que não se somam escores brutos de escalas distintas. Figura oferece duas listas, regra e lista fundida; a faixa final liga deduplicação/corte à seleção já explicada21. |
| 026 | C03 | PASS | As setas listas→RRF→lista fundida são fusão de rankings. A integração primária inspecionada usa dois prefetches e Fusion.RRF; o wrapper real sobrebusca2k quando deduplica e conserva a primeira ocorrência por código até k únicos. A constante60 é explicitamente didática, não alegação de configuração histórica. |
| 026 | C04 | PASS | Refeito com posições desde1 e c=60: B=1/62+1/61=0,03252247; A=1/61+1/63=0,03226646; C=1/63+1/62=0,03200205. Ordem B>A>C e arredondamentos0,03252/0,03227/0,03200 corretos. Ranks são ordinais; não há soma de cosseno com score lexical. |
| 027 | C02 | PASS | As setas descrevem extração→consolidação→recorte avaliado, e a fala enuncia exclusões e a restrição a referências não vazias. Os prédios identificam projetos, não arquiteturas reproduzidas. A entrada concatenada foi preparada16; o público não precisa conhecer previamente UBS/creche/CEU para seguir a formação do benchmark. |
| 027 | C03 | PASS | Fluxo não implica que todas as813 linhas sejam avaliadas: a etapa683→354 é seleção por gold não vazio, não deduplicação adicional. Proveniência é preservada. O algoritmo usa casefold+compactação de espaços, mais geral que igualdade literal, mas os dois critérios produzem os mesmos683 textos neste corpus; nenhuma falsa divergência foi inferida. |
| 027 | C04 | PASS | Recontagem dos arquivos: UBS273+creche301+CEU239=813; sete pares projeto/arquivo de origem;683 textos únicos tanto literalmente quanto por normalização;354 entradas com código e332 códigos distintos. A figura não usa comprimento proporcional e não divide332 por354 como taxa. O recorte excluído não é usado para alegar rejeição correta. |
| 028 | C02 | PASS | Referência anotada é definida como conjunto usado para conferir uma entrada, distinto do catálogo. Sugestão→conferência técnica→conjunto aceitável é explicado em linguagem acessível; ambiguidades de posição já foram preparadas5/18/22. |
| 028 | C03 | PASS | Arestas representam procedimento relatado, não autovalidação do modelo. Relatos primários confirmam auxílio automático e conferência pelo autor com grafo/documentos; não há alegação de segundo anotador. O conjunto exibido pertence ao exemplo e não se torna regra de toda entrada ou auditoria independente de todos os códigos. |
| 028 | C04 | NA | Os números entre chaves são identificadores SINAPI de alternativas, não medidas, frequências ou eixos quantitativos; o slide não apresenta tabela de dados nem gráfico quantitativo. A ressalva ‘alternativas do exemplo’ evita tomá-los por cardinalidade obrigatória. |
| 029 | C02 | PASS | k e K são nomeados pela função e contrapostos em cartões; a fala distingue limite de candidatos, limite final, chamadas compartilhadas e condições não resolvidas. Explica normalização com exemplo100MM, sem confundir temperatura0 com garantia de determinismo. Não pressupõe classe top-1. |
| 029 | C03 | PASS | O prefixo anterior à recuperação fica fora do laço de valores de k; somente recuperação/desambiguação variam. A fala distingue núcleo de instruções de controles de recepção diferentes e remete21; não transforma ‘mesmo limite’ em implementações idênticas. Normalização de rótulos e remoção adicional dos espaços em atributos conferidas no código. |
| 029 | C04 | PASS | Dois métodos, dois modelos, k∈{5,10,15}, K=3 e temperatura0 são parâmetros do protocolo publicado, não contagens inventadas de chamadas. O teste real normaliza ‘100 MM’ e ‘100MM’ para100MM. O relatório não soma novamente o prefixo compartilhado para alegar custo total entre condições. |
| 030 | C02 | PASS | Referência e lista candidata foram preparadas28/29. A figura isola recuperação de seleção; as definições dizem ao menos um alvo em cada estágio, e a fala dá também o contrafactual A+B. Assim, Hit@3 não é confundido com precisão de todas as saídas. |
| 030 | C03 | PASS | Seta candidatos→saída representa decisão, não descarte automático de B por validação. Referência{A}, candidatos{A,B,C} e final{B} produzem presença intermediária e falha final. No corpus verificado cada uma das354 referências codificadas possui um gold_item; a forma por item do avaliador coincide aqui com o teste existencial por descrição do artigo, sem generalizá-la a formatos futuros. |
| 030 | C04 | PASS | Refeito: {A}∩{A,B,C} não vazio→CandidateRecall=1; {A}∩{B} vazio→Hit=0; final{A,B}→Hit=1 apesar do B indevido. Até três não exige exatamente três saídas. Não é chamada de recall de todos os códigos aceitáveis nem apresentada como resultado empírico. |
| 031 | C02 | PASS | Precisão, revocação e média harmônica são definidas antes do exemplo; esperado/previsão tornam os pares corretos/indevidos/ausentes observáveis. A fala separa cálculo por descrição de agregação macro e do F1 micro. Não trata F1 de atributos como acurácia top-1 da classe; elegibilidade do resultado agregado é especificada na tela35, não usada como denominador do exemplo sintético. |
| 031 | C03 | PASS | O confronto usa chave+valor: PVC coincide,75MM não satisfaz100MM e gera um FP e um FN, em vez de um único erro sem alvo. O avaliador usa contadores por chave e normalização por valor; soma métricas por descrição e faz média entre entradas com TP+FN>0. A figura ilustra um caso simples, sem prometer ignorar multiplicidade de pares no avaliador real. |
| 031 | C04 | PASS | Refeito: TP1/FP1/FN1→P=1/2,R=1/2,F1=2×0,5×0,5/(0,5+0,5)=0,5=50%. Os dois conjuntos exibidos têm dois pares; convenção de denominador/soma nulos é explícita e corresponde ao código. A média final é de F1 por descrição elegível, não F1 sobre contagens globais. |

Cada linha tem no JSON evidências próprias: screenshot, páginaPDF, fala e fonte/código com SHA/localizador. O catálogo condicionaNA à frase exata “Não há representação quantitativa ou tabela de dados.”; as trêsNA contêm essa condição e sua demonstração.

## Inventário de relações e preparação

### S017

Nós: descrição de entrada; opções de classe do grafo; decisão Classe/INHI; opções de grupos; decisão Grupo/Contexto de esgoto; opções de documentação; decisão Documentação/Tubos e conexões.

Arestas/papéis: opções de classe → decisão Classe (seta vertical; entrada); opções de grupos → decisão Grupo (seta vertical; entrada); opções de documentação → decisão Documentação (seta vertical; entrada); Classe → Grupo (seta horizontal; condicionamento do próximo contexto); Grupo → Documentação (seta horizontal; condicionamento do próximo contexto).

Preparação: 16 descrição; 5 posições e exemplo; 12 serviço/caderno/família; 15 INHI/INEL. Limite: Fluxo correto; fala de cardinalidade precisa separar artigo single-label de código multilista.

### S018

Nós: família TUBO; original instalado em ramal; original instalado em prumada; original instalado em subcoletor aéreo.

Arestas/papéis: TUBO → ramal (colchete: navegação inversa de normalizadoComo); TUBO → prumada (colchete: navegação inversa); TUBO → subcoletor aéreo (colchete: navegação inversa).

Preparação: 5 definições de posição; 12 original→normalizadoComo→família. Limite: Relação armazenada é original→família; não owl:sameAs ou nova propriedade inversa.

### S019

Nós: descrição TuboPVC100mm; quadro de opções40/50/75/100MM; par DIMENSAO_NOMINAL=100MM.

Arestas/papéis: descrição+opções → par (entrada conjunta ao modelo; seta de transformação, não validação).

Preparação: 12 atributo como relação; 18 contexto da família. Limite: Conjunto da família inclui150MM; figura precisa declarar amostra ou incluir o quinto valor.

### S020

Nós: caderno/original/grupo informado; serviços elegíveis; par dimensão100MM; A100MMscore1/B75MMscore0/C40MMscore0; lista global até k.

Arestas/papéis: filtros estruturais → serviços elegíveis (delimitação real); par pedido → pontuação (OPTIONAL COUNT DISTINCT;zero permitido); ramos → lista global (reunir→deduplicar→ordenar→cortar).

Preparação: 18 originais; 19 pares. Limite: Nenhum escore certifica sozinho compatibilidade técnica; tabela é sintética.

### S021

Nós: até k candidatos; modelo+descrição+metadados; pedido até K3 ou vazio.

Arestas/papéis: candidatos → modelo (entrada); modelo → pedido de seleção (saída estruturada; não comprovação de validade).

Preparação: 20 lista recuperada. Limite: Proposta apenas limita quantidade; comparador verifica pertencimento/deduplica/copia descrição.

### S022

Nós: ClasseINHI; GrupoEsgoto; CadernoTubosConexões; FamíliaTUBO; Atributo100MM; Originais→serviços; Seleçãoaté3.

Arestas/papéis: Classe → Grupo (decisão condiciona contexto); Grupo → Caderno (decisão condiciona contexto); Caderno → Família (seleção de par válido); Família → Atributo (contexto do ramo); Atributo → Recuperação (expansão da família antes da consulta); Recuperação → Seleção (lista candidata, não garantia de aceitação).

Preparação: 5 exemplo mantidoPVCsérienormal100mm; 17–21 mecanismos. Limite: Exemplo didático, não trace novo; abreviações não substituem identificadores do KG.

### S023

Nós: serviço do grafo offline; descrição oficial/page_content; metadados; índice híbrido; contexto da seleção final.

Arestas/papéis: serviço → descrição (texto vetorizado); serviço → metadados (armazenamento de contexto); documento → índice (indexação offline); metadados → seleção final (contexto ao modelo, explicado na fala).

Preparação: 21 seleção por lista. Limite: Filtro global de escopo não equivale a roteamento simbólico por entrada.

### S024

Nós: texto de entrada/descrição; Qwen3embedding0.6b; vetor por texto; u e v sintéticos; produto interno/normas; cosseno0.8.

Arestas/papéis: texto → codificador (sequência comEOS na arquitetura publicada); codificador → vetor (estado doEOS na última camada); u+v → cosseno (produto interno dividido pelas normas não nulas).

Preparação: 23 texto da busca. Limite: 2D e valores são sintéticos; dimensão/pesos/quantização históricos não inferidos.

### S025

Nós: consulta/documento; preparo próprioNFKD; preparoFastEmbed/tokenização/opções; termos; hash/índice; peso documental; consultaíndicesúnicospeso1; IDFdoServidor documentado.

Arestas/papéis: texto → preparo (transformações distintas próprio/dependência); termos → índice (hash determinístico, não coordenada semântica); termos+f+L+a+b+L0 → peso documental (fórmula da dependência); índicescoincidentes → score documentado (soma de parcelas×IDF; ativação histórica não demonstrada).

Preparação: 24 outra representação; fala25 definiçãoBM25 antes da figura. Limite: Esparsofrequências/índicespequenos e log10 são didáticos; sem alegar IDF ativo no histórico.

### S026

Nós: rankingdensoA/B/C; rankinglexicalB/C/A; RRF; rankingfundidoB/A/C; dedup/corte k; modelo seletor.

Arestas/papéis: doisrankings → RRF (contribuições1/(c+posição)); RRF → rankingfundido (ordena soma); rankingfundido → seleção (dedup por código→até k→modelo).

Preparação: 24 densa; 25 lexical; 21 seleção. Limite: c60 didático; versões examinadas não comprovam constante do servidor histórico.

### S027

Nós: trêsprojetos; setefontes; 813descrições; 683únicas; 354comgoldcodificado; 332códigosdistintos.

Arestas/papéis: fontes → 813 (extração); 813 → 683 (consolidação com proveniência); 683 → 354 (recorte por referência com código; não segunda deduplicação); 354 → 332 (cardinalidade do conjunto de códigos, não proporção de acerto).

Preparação: 16 descrição derivada da planilha. Limite: Não classificar individualmente todos os329vazios por inferência; não medir rejeição neles.

### S028

Nós: sugestões automáticas; conferência do autorengenheirocivil; grafo+documentosSINAPI; conjuntoaceitáveldoexemplo.

Arestas/papéis: sugestões → conferência (auxílio de consulta); grafo+documentos → conferência (evidência técnica relatada); conferência → referência (decisão do autor, não segundo revisor).

Preparação: 5 alternativas; 27 benchmark. Limite: Não há segunda anotação independente documentada; nenhum código foi reanotado nesta revisão.

### S029

Nós: 2estratégias; 2modelos; k5/10/15; K3; prefixocompartilhado; recuperação+seleçãopor k; rótulosnormalizados.

Arestas/papéis: prefixo → variantes k (reúso real, fora do laço de recuperação); k → listacandidata (limite global); K → saídafinal (limite de quantidade); rótulos → métricas (uppercase/removeacentos/espaços; atributos removem todos espaços).

Preparação: 21 k/K e fronteiras; 26 fusão; 28 referência. Limite: Não igualar pós-controles nem tratar temperatura0 como reprodução determinística garantida.

### S030

Nós: gold{A}; candidatos{A,B,C}; final{B}; CandidateRecall1; Hit0.

Arestas/papéis: candidatos → final (decisão do modelo); gold∩candidatos → CandidateRecall (teste existencial); gold∩final → Hit (teste existencial).

Preparação: 28 conjunto aceitável; 29 k/K. Limite: Para354casos locais umgold_item por descrição; sem generalizar a toda estrutura futura multigold.

### S031

Nós: esperadomaterialPVC/dimensão100mm; previstomaterialPVC/dimensão75mm; TP1FP1FN1; P/R/F1.5; médiapor descrição.

Arestas/papéis: esperado+previsto → contagens (comparação de pares chave/valor normalizados); contagens → P/R/F1 (fórmulas e convençãozero); F1dasdescrições elegíveis → macroF1 (média, não soma global de pares).

Preparação: 19 pares; fala31 definições antes da conta. Limite: A implementação é por multiconjuntos de valores por chave; exemplo simples não pretende eliminar multiplicidades.


## Recálculos executados

- Corpus:273UBS+301creche+239CEU=813linhas;7paresprojeto/arquivo;683únicas literais e683porcasefold/compactação;354referências com código;332códigos distintos;348com atributos. Todas as354referências codificadas têm umgold_item. A implementação geral do avaliador não foi generalizada para formatos futuros com váriosgold_items.
- Concatenação real: seção/subseção/descrição/item disponíveis são compactados, partes repetidas são descartadas porcasefold, resultado unido com “ - ” emmaiúsculas. Quantidade/unidade/proveniência não são concatenadas por essa rotina. Exemplo puro: `PVC ESGOTO - TUBO PVC - 100 MM`.
- Pontuação: `OPTIONAL`+contagem de predicados coincidentes+`COALESCE0`; exemplo declarado sintético A=1,B=C=0. Deduplicação real retém maior score; empate do mesmo código conserva a primeira ocorrência. Ordenação testada: score↓, pares coincidentes↓, primeiro ramo↑, código↑, descrição↑. Teste adversarial retornouZ,C,A,B,D como esperado.
- Recepção: função da proposta cortou4escolhas para3e manteve código externo; função do comparador eliminou externo/duplicado e recuperou descrições oficiais. São testes puros de controle, não inferências sobre a capacidade do LLM.
- Normalização real: `SiFão SANITÁRIO`→`SIFAO SANITARIO`; `100 MM` e`100MM`→`100MM` nos valores de atributos.
- Cosseno: normas1e1, produto0,8, saída0,8.
- Forma esparsa: frequências(1,1,1,0), índices[0,1,2], valores[1,1,1]. Peso documental com a=1,2eL=L0: f1→1;f2→1,375. IDF do exemplo didático: log10(100/10)=1;log10(100/100)=0.
- RRF:c60,posições desde1. B=0,03252247488101534;A=0,032266458495966696;C=0,03200204813108039. OrdemB>A>C; arredondamentos de cinco casas corretos.
- Métricas de presença: goldA,candidatosABC,saídaB→1/0;saídaAB→Hit1sem tornarBaceitável. TP1/FP1/FN1→P=R=F1=0,5=50%. Média do F1por descrição é distinta do F1micro.

Os cálculos e testes foram executados em leitura, com funções puras extraídas porAST do código atual. Não foram executadosLLMs, GraphDB, Qdrant ou novas condições de benchmark; nenhuma entrada/gold foi alterada.

## Conferência adicional restrita

Nas falas29/31 não há pressuposição de classe top-1. Na fala34, a frase “O F1 da classe avalia a lista produzida e não deve ser chamado de acerto da primeira opção prevista” faz a distinção explicitamente. Esse exame adicional não aprova os critérios da tela34.

## Limites históricos e de aprovação

ContinuamUNKNOWN a reprodução do ambiente histórico completo, dimensão/pesos/quantização do serviçoQwen histórico, ativação histórica deIDF e constante históricaRRF. As telas24–26 deixam explícita a fronteira entre arquitetura/dependência inspecionadas e exemplos didáticos; não se exigiu reconstruir treinamento/Transformer completo. O relato de anotação não é segunda auditoria independente dos códigos, e os329casos sem código não receberam motivos individuais inventados.

C02/C03/C04 foram examinados nesta rodada; não foram convertidos em aprovaçãoC01, bibliográficaF21, do texto científico completo ou do deck. Mudanças posteriores invalidam as partes afetadas e exigem rechecagem. Nenhum arquivo de produção/canônico/Git foi alterado.

## Evidências por tela

| Tela | Screenshot SHA256 | Raster PDF SHA256 | Fala/composto |
| --- | --- | --- | --- |
| 17 | `76287b1734e98d816802fa63fe50451f4a41b1fb7a2ba445b50569b43af21f83` | `628f4245f529f31f3c466f3ff002cfbe824e1a4daaa23c75e3ede67db8401cc2` | linhas 221–221; composto linhas689–738 |
| 18 | `af0511777e106ebb82edcacf208f2ada2ed487e9fb89c3d95e6bd9fd58009180` | `ee7615a71b70b90f2e256cbbda3d0413b908b3ef54f38df6bc40c2e2bb9b51a6` | linhas 234–234; composto linhas739–776 |
| 19 | `93275a641d4d296ad5e600179acc4fe805c1a39c23dd74fb71f06ca4d8665bc4` | `1f817ed718f602d43b3779a31287733af29a1352cb7de85763212104cdc93325` | linhas 247–247; composto linhas777–822 |
| 20 | `e7e7241d920d092d8150ce6e76a579038573d30dfa5382fdc254125f1f06e267` | `02417a9da2568a78e160c716ee9b53cef946831f60c6b3f3b29fc1ae861740d2` | linhas 260–260; composto linhas823–874 |
| 21 | `bd02960206080da28299a87ef7273d9d8857781fc9f79c3f1b44b9adc534f932` | `66394da8de87ccf9495d4756777fe2928e65eef7e36c7b460d238213dba6076e` | linhas 273–273; composto linhas875–915 |
| 22 | `4dace66dcef688b0dcdf49c93c911c117577ef4878f5cee25ffefc043818813a` | `5535f0859d927fa0ee7aaebc52c29d37ce2e00ffcc16a6f89ab3a768cb218309` | linhas 287–287; composto linhas916–983 |
| 23 | `209178b8ecf648968e243697511eb490c8a4111765783317a604725866820505` | `584ae67adb69b559e40b6430a1c28b55b91c620493d16f8a94daf2b3ef7be720` | linhas 300–300; composto linhas984–1019 |
| 24 | `10f5d50fd54704a6550ae1ab923d63835312ee967c0b433a9ee1322f9d19df36` | `37996fa72eb83ac16ac9014a89a4c651c1e5e826ceb5d7fc50a299d762038eb0` | linhas 315–317; composto linhas1020–1071 |
| 25 | `4199ff3831e1666136a9e7220c0f65fd4538f17d18fd59e6333877f5848262e0` | `56de98782c1310bed692c55b4e0a137cd83dc5c73915d061025f2ed95e9969ae` | linhas 332–338; composto linhas1072–1141 |
| 26 | `03db58df62720ef616056875bfa01f8485b46641b6c3171c889db24e619d2f94` | `7eefa0aa7462103e7e60f546ce28b6d74b0de6c44150840f7693c2fad04e4f62` | linhas 351–351; composto linhas1142–1215 |
| 27 | `355e829e2fa03219124d053ef3dce94f39bef1b12f8d83c4e2349501a4eaa09c` | `eb887dd27a3d2568258c1b45e0a27a1aaabe4c8884e42b680447d281afcba4ba` | linhas 365–365; composto linhas1216–1265 |
| 28 | `62be99af8cf6bbe83065fdafe403ec317ee9aa9e9529f949714ef28fc5d16590` | `2f1604ee45195dba1f87c8815d8b71c56859819798b02660c90405974cc07b79` | linhas 379–379; composto linhas1266–1304 |
| 29 | `b825cb7aec38369f2bd9f6469aba2eebe03c772ef51330118ad52178d8fb2aa0` | `cb1971cb0390013032f7f40102ea463ad8c8e1ee519d8ad9a2b91a2f57090842` | linhas 394–394; composto linhas1305–1354 |
| 30 | `b6f186aa484b652c5d844e8d48106fc74a9cceb665431b077c0496e2196ac66f` | `869925560158e91baee052c85b90298ea12acff1891f0414c6501b279817f3d8` | linhas 408–408; composto linhas1355–1400 |
| 31 | `09d69f10a259147a463b3b08980518573871b331582c2116a9c0404e072a1abd` | `79e5c74f9a4a7447857715d4c644c1985a5b5998d4d1d6d08f97d65d6c898cc6` | linhas 422–422; composto linhas1401–1452 |

## Fontes diretamente examinadas

- `ARTICLE`: [sbc-template.tex](/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.tex) — SHA `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d`; passagens 98–106;116–122;131–146;151–157. Protocolo publicado; não prova byte a byte o ambiente histórico.
- `PIPE`: [pipeline.py](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py) — SHA `0bae46d982ba579bdf60a548de5b9fd21dd7e6b890965095929f14f3fb0d16f8`; passagens 404–425;474–477;580–596;1072–1092;1284–1312;1616–1667;1886–1954;2137–2212;2505–2580;2596–2694;3100–3180;3233–3272;3290–3355. Código real atual: opções, limites, ramificações, pontuação, seleção e contadores.
- `STORE`: [graphdb_store.py](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/graphdb_store.py) — SHA `439d645f6c7559005b26b7586d66953205227a97406669c180f09cff247ba0f1`; passagens 240–285;334–375;401–430;443–517;518–689. Consultas reais, leitura estática sem GraphDB.
- `ONTO`: [base.ttl](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/ontology/base.ttl) — SHA `83422971f40753ab21b1ec5ede8f3c2c096043db7313e30277881fe0599deba7`; passagens 13–25. Propriedade normalizadoComo sem inversa RDF declarada.
- `KG`: [sinapi_kg.ttl](/home/rrdls/eqm-code-renato-ramos/src/sinapi_graphdb/kg/sinapi_kg.ttl) — SHA `1b0da61a2bdf553784142da8dfc5cf77dc5fa52e5a2dd809c890f00ea2688db1`; passagens 181009–181031;182618–182639;294868–294879;295942–295950;302347–302358;306739–306750; extração mecânica dos nove serviços ligados aos três originais TUBO do caderno de esgoto. Instâncias locais, não auditoria integral do grafo.
- `GROUP`: [functional_groups.json](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/config/functional_groups.json) — SHA `08743f2321b823dcff4dd19d96e87374e7568b47e61945ccceb44f9b925e5f90`; passagens 42–75. Configuração própria; contexto de esgoto é abreviação didática, não predicado.
- `DOCS`: [qdrant_documents.py](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/qdrant_documents.py) — SHA `90ab4d0fadf6b1f908dd2ddf7899812d905b74c06ed38bd49542679472998891`; passagens 43–126;148–158;180–206. Um serviço→Document; descrição textual e metadados distintos.
- `BASE`: [pipeline.py](/home/rrdls/eqm-code-renato-ramos/src/semantic_baseline/pipeline.py) — SHA `515ccccd36c7e57d5134da788c3ab36e4b91377c145d76f29c3201948c91c2cb`; passagens 92–124;137–208;455–493. Recuperação direta e pós-controles de pertencimento/cópia.
- `QS`: [qdrant_simple.py](/home/rrdls/eqm-code-renato-ramos/src/sinapi/qdrant_simple.py) — SHA `afa356c478b29f55a2f7219288f5dee0ca97623c999cb55145185b98af5859cc`; passagens 29–36;44–91;94–128;139–163;170–193;349–397. ASCII folding, FastEmbed, coleção sem declaração de modifier IDF, recuperação e deduplicação.
- `CONCAT`: [spreadsheet_materials.py](/home/rrdls/eqm-code-renato-ramos/src/chunks/spreadsheet_materials.py) — SHA `47f39465aa7cb66698b61d79838584de3ba52c1c4c1d621ab30e9f3517ea24b0`; passagens 121–143;174–210. Concatenação real e compactação de seção/subseção/descrição/item.
- `CONSOL`: [consolidate_chunks.py](/home/rrdls/eqm-code-renato-ramos/src/chunks/consolidate_chunks.py) — SHA `c252ca024eb6f50b6f2b9e4e82f593405b0054ccb751214952d36a246d31bc4c`; passagens 20–70;110–180. Deduplicação por casefold e compactação de espaços; proveniência.
- `LOADER`: [chunk_loader.py](/home/rrdls/eqm-code-renato-ramos/src/dataset/chunk_loader.py) — SHA `4eff28af9890e32ac82d42e59517cd49f4478eb0e37ddb3602b926b3bfad7114`; passagens 12–89. Predicado real de gold com código.
- `METRICS`: [metrics.py](/home/rrdls/eqm-code-renato-ramos/src/evaluation_kg/metrics.py) — SHA `3ad1e210598de0b12a97db003890326468e55e803e70ec36b3d75a21127db8ef`; passagens 18–32;110–173. Normalização, extração e convenções.
- `EVAL`: [evaluator.py](/home/rrdls/eqm-code-renato-ramos/src/evaluation_kg/evaluator.py) — SHA `f3f70757b1292190bc03bb7ad42a3dedfd9f3102ba113cf10092f01c09135a59`; passagens 45–85;587–675;677–805;995–1027;1140–1146. Listas da classe; multiconjuntos por chave nos atributos; Hit/Recall e macro por descrição.
- `AUTHOR1`: [relato-autor-referencia-v1.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v1.txt) — SHA `b7dd3f19be10e37c0d40ac25e4e5c9ab85b316cae7eb384811881d23124ad9b4`; passagens 1–11. Relato primário transcrito: sugestões e conferência pelo autor, engenheiro civil; não valida todos os códigos.
- `AUTHOR2`: [relato-autor-referencia-v2.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v2.txt) — SHA `2bf8aa7ec87f45b65cc2e4965736192b1d2321a47fa406bfbe84d4ad86ade922`; passagens 1–17. Relato complementar de consulta ao grafo e documentos; sem segunda anotação independente.
- `CAIXA89714`: [esgoto-89714.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-89714.txt) — SHA `c57c1f3fbd373d0eb630b5a918e6f4b153db833fafdf599c8f4f35e3c83c8b4a`; passagens 1–10;37–51; pp.20–21 do PDF primário. Descrição 89714, ramal e definições de posição.
- `CAIXA89800`: [esgoto-89800.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-89800.txt) — SHA `9d241848dfb0636f7fa188f7ce12a5e4c4096ae23e16318b6c505be59f8871ca`; passagens 1–10;36–43; p.88 do PDF primário. Descrição 89800, prumada.
- `CAIXA89848`: [esgoto-89848.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-89848.txt) — SHA `1e317a39d4dce99bd6d94ac64be5d22d1ab7154899fe31fc1d2b187776dba42c`; passagens 1–10;36–43; p.138 do PDF primário. Descrição 89848, subcoletor aéreo.
- `QWEN`: [qwen.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/qwen.txt) — SHA `1b87f8b52b1eb33349530db35db476977f8a4474a85d4b9515fc574a148d91be`; passagens 1–17. Artigo primário arXiv2506.05176v1: EOS/última camada publicados, não runtime histórico inferido.
- `FAST`: [fastembed.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed.txt) — SHA `2e1b06b64056b5af2156cae8f6d0f2dd5063642e7415d6f8ad9b4a2d2be350c0`; passagens 1–30;35–81;103–134;145–195. Código primário FastEmbed v0.8.0, preparo, hash, pesos e consulta.
- `TOKEN`: [token.txt](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/integracao-cientifica-24-25-v1/fontes/token.txt) — SHA `13e349f329aa69afdf8bb927bb0c173876d328d49baaaef23d97f74a95b125f0`; passagens 1–11. Código primário SimpleTokenizer v0.8.0, cópia durável.
- `CLEAN`: [clean.txt](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/integracao-cientifica-24-25-v1/fontes/clean.txt) — SHA `1e5b733b6c33dc1ac5cd1f3ffe76b477549392f0c45f8a46f6945b9a71b16f6d`; passagens 1–6. Código primário remove_non_alphanumeric v0.8.0, cópia durável.
- `COSINE`: [manning.txt](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/integracao-cientifica-24-25-v1/fontes/manning.txt) — SHA `c2ed032f1f686e0a954f8637b78e58cb6d4b34814bb83b2e92042e00139790aa`; passagens 95–119. Manning et al., IIR, eq.24, produto interno e norma.
- `IDF`: [ir-idf.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/ir-idf.txt) — SHA `ffd2b5fe03a7ce9d46cd22f3c760476457ef65d35a7c2397fb01957d0ecba286`; passagens 25–27;41–58. Manning et al., IIR, df e eq.21; log10 didático, não fórmula histórica Qdrant.
- `RRF`: [rrf.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/referencial/fontes/rrf.txt) — SHA `51f700e419a8787e7326847bbc674ddd37cfc4848862fe45f6bb94ec0ccc913e`; passagens 29–67; p.758, seção1. Cormack/Clarke/Büttcher2009: soma recíproca e constante60 da fonte/exemplo.
- `LQ`: [langchain-qdrant.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/langchain-qdrant.txt) — SHA `bc4aaff5e17ee9168854f9c2d0e70e9538052bfe6b6d07a83e03530e4b4c7cdc`; passagens 1–31. Código primário langchain-qdrant1.1.0: dois prefetches e Fusion.RRF; versão inspecionada.
- `PRF`: [metricas.txt](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/manning-v6/metricas.txt) — SHA `15e21137ace82c77350c93b9300b0b3588c93b7d3d8ef0c1ed0e0af16a3070d5`; passagens 12–50;98–131. Manning et al., IIR, eq.38/39/41, precisão/recall/F1.
- `UBS`: [ubs-porte-1-all.jsonl](/home/rrdls/eqm-code-renato-ramos/data/ubs-porte-1/chunks/ubs-porte-1-all.jsonl) — SHA `767848ee0c57afc0616731a8a0a343ba04c2660ead635bb8f7ce1e931a944912`; passagens Leitura mecânica completa. Contagem e metadados de origem; não auditoria individual das entradas.
- `CRECHE`: [creche-tipo-1-all.jsonl](/home/rrdls/eqm-code-renato-ramos/data/creche-tipo-1/chunks/creche-tipo-1-all.jsonl) — SHA `3d7835811ecb630d059203ce7524ef1113ec0bd65dba196be1b64cbc86a75f85`; passagens Leitura mecânica completa. Contagem e metadados de origem.
- `CEU`: [ceu-da-cultura-all.jsonl](/home/rrdls/eqm-code-renato-ramos/data/ceu-da-cultura/chunks/ceu-da-cultura-all.jsonl) — SHA `c1d325e3b6ffe9e84544279e3820c7bbbd873e322fc59e150791b754cb8dc6cf`; passagens Leitura mecânica completa. Contagem e metadados de origem.
- `CONSOLIDATED`: [consolidated-all.jsonl](/home/rrdls/eqm-code-renato-ramos/data/consolidated/chunks/consolidated-all.jsonl) — SHA `dab96b7170bc4f2c1ad30808e7359c7612f32db64a4d1b533806ed200cc1bfec`; passagens Leitura mecânica completa. Contagem de 683 entradas consolidadas.
- `GOLD`: [dataset_gold.json](/home/rrdls/eqm-code-renato-ramos/data/consolidated/gold/dataset_gold.json) — SHA `acb6a34214d3e1fa6ef04b84f839fd30991219c3c0b68787e8be743465cb5c37`; passagens Leitura mecânica completa. 354 entradas codificadas,332 códigos,348 com atributos; não nova curadoria.
- `HTML_BODY`: [SlideBody.tsx](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/src/SlideBody.tsx) — SHA `4101e2eac184589c402067c15f192386b83063519b97cb96d9746733896e9991`; passagens 26–36. Casos17–21 e preparação12/16.
- `HTML_MORE`: [SlideBodyMore.tsx](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/src/SlideBodyMore.tsx) — SHA `6f3d95a3139b3db6eacd7882f8e51f2fa8b06ffb5824c6c5ea7321a8f9063185`; passagens 48–59; caso stage-table34. Casos22–31 e conferência restrita de top-1 em34.
- `HTML_RETRIEVAL`: [RetrievalRepresentations.tsx](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/src/RetrievalRepresentations.tsx) — SHA `fcadf2f25fd175bab67c32ab6e3dbfa8bc52be5c3dee10854bcb89b11909214d`; passagens 1–67. Composição24–25 confrontada com pixels.

