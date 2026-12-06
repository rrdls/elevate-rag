# Parecer diagnóstico — telas 1–6

Versão examinada: `0557356a-881d-406f-aeb0-a0e1babee00b`, projeto `20261015231124-eniac-sinapi-vers-o-replanejada-h53x`. Revisor: `/root/final_scientific_validation`, distinto do editor; isso não equivale a revisão por pares. Público: cientistas da Computação no ENIAC, sem Civil nem leitura prévia do artigo.

Exame direto dos seis PNGs, das seis falas nativas completas, do roteiro atual e da fronteira oral 6→7. As descrições do baseline ajudaram a localizar elementos, mas não substituíram os pixels. Nenhuma alteração foi feita no deck. Este parecer conclui o diagnóstico do bloco, **não aprova a apresentação** e não reaproveita gates anteriores como inspeção visual.

## Síntese para discussão

Não localizei afirmação explicitamente falsa nas proposições centrais destas seis telas. Há dois riscos P2 de interpretação a discutir: lavatório/sifão dentro da caixa que representa o serviço na tela 3 (R03-A) e simplificação das condições materiais do exemplo nas telas 3–4 (R03-B). Não são demonstrações de que a audiência efetivamente fará a leitura equivocada.

A duração permanece uma pendência deliberada, não um defeito novo da inserção: o roteiro atual explica que os tempos nativos são históricos. Antes do ensaio, discutir como estudar/apresentar sem usar esses acumulados como relógio vigente (L-TEMPO, P1 de preparação). Os contadores de 11 páginas nas telas 3–4 também são resíduos históricos (R-CONTADOR, P3), preservados junto às imagens antigas.

## 1 — Capa

**Mensagem entendida.** O trabalho vincula descrições a itens de custos da construção, combinando modelos de linguagem e grafo; não anuncia automação do orçamento inteiro.

**O que funciona e foi checado.** O título original completo domina quatro linhas, sem corte; autores e afiliações estão abaixo e correspondem ao artigo. O verde destaca o objeto aplicado, enquanto o pequeno motivo documento→grafo→lista, no canto inferior direito, não concorre com o título. Não há logotipo institucional inventado, selo de validade ou resultado numérico. Contraste e separação entre título/autoria são suficientes no PNG inspecionado. Critérios: F01/F17, D01 local, O01/O05.

**Problemas localizados.** Nenhum defeito material localizado. O título ser longo e em inglês não é falha: é o título efetivo do artigo; a fala traduz imediatamente a tarefa em termos operacionais. Não há necessidade de narrar os ícones.

**Fala e transição.** A fala identifica autoria e objetivo em 44 palavras, sem contar o cabeçalho temporal histórico. O fecho “associação de descrições de projetos a serviços de referência” fornece o objeto que a abertura seguinte situa. A passagem 1→2 é uma especificação de contexto, não mudança de pesquisa (T01/T03/T05). Fonte: [artigo, título/autoria e seção Proposed Approach](/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.tex:15).

## 2 — Do projeto ao orçamento

**Mensagem entendida.** Orçamentação organiza serviços, quantidades e custos; o estudo trata apenas do vínculo descrição→referência.

**O que funciona e foi checado.** Os quatro objetos são reconhecíveis e ordenados por setas; o edifício está sobre uma folha de projeto, não é entrada tridimensional alegadamente processada pelo método. As folhas seguintes não contêm preços ou resultados inventados. O fluxo tem crédito TCU e legenda de síntese simplificada; a faixa inferior distingue o recorte próprio da contextualização externa. A fonte consultada trata levantamento/quantificação, custos unitários e planilha; também contém etapas adicionais, não negadas pelo qualificador “simplificado”. [TCU, edição de 2014, páginas impressas 18, 20–21 e 37–38](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/introducao/fontes/originais/tcu-2014.pdf).

**Problemas localizados.** Nenhum defeito material localizado no texto ou na representação conceitual. O terceiro documento não permite ler campos de uma base real, mas essa não é sua função: o rótulo “Custos de referência” identifica a etapa. Título, frase superior, quatro rótulos e faixa inferior preenchem a tela; ainda assim não há sobreposição nem texto central ilegível no PNG. Rodapé bibliográfico é secundário e menor, sem constituir a mensagem que precisa ser lida ao vivo (O01–O05/O07, F05/F13/F21).

**Fala e transição.** A fala de 100 palavras define custo unitário e a função da planilha; o diagrama sozinho não ensina isso. Deve-se acompanhar o percurso e terminar na faixa do recorte, sem apresentar as setas como execução do sistema. “Exemplo de instalação” prepara a tela 3. O limite “Não calculamos o orçamento completo” é fiel ao contrato de entrada textual de `run_pipeline`, não uma afirmação de que o sistema produz orçamento parcial em moeda. [Código, entrada e chamada efetiva](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:3409).

## 3 — Da descrição ao serviço de referência

**Mensagem entendida.** O alvo é um item codificado de serviço, não identificar apenas um objeto físico chamado tubo.

**O que funciona e foi checado.** O tubo grande à esquerda e a caixa de serviço à direita tornam o contraste material/serviço recuperável. A seta possui rótulo de catálogo, não percentual de confiança. A definição de SINAPI aparece no rodapé e é a primeira informação da fala; corresponde ao título da publicação institucional do IBGE de 2017. [Identificação primária preservada](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/ibge2017sinapi.txt:13). “100 mm” é dimensão nominal, sem cota longitudinal falsa. O código 89714 é apresentado na fala como exemplo, não como resposta única observada (F05/F12/F13/F17, O02/O03/O05).

**R03-A — risco visual/explicativo, P2.** No retângulo direito, sob “SERVIÇO DE REFERÊNCIA / Fornecimento + instalação”, o lavatório e o sifão recebem o mesmo tratamento gráfico do tubo. Isso pode fazer o público entender que o serviço 89714 fornece/instala também esses elementos. A composição consultada enumera tubo, mão de obra e lixa; o desenho é contexto de instalação, não inventário de insumos. [CAIXA, PDF original, página 20, itens 2 e 7](/home/rrdls/eqm-code-renato-ramos/src/sinapi_extract_taxonomy_deprecated/cadernos_tecnicos/pdfs/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES.pdf). Não há frase explícita dizendo que o lavatório está incluído; portanto, é risco de implicação visual, não erro textual confirmado. Discutir se a distinção entre trecho-alvo e contexto deve ficar mais evidente na ilustração ou na condução oral; não substituir o desenho automaticamente. Critérios: F05/F13, O02/O03/O05.

**R03-B — risco de explicação, P2, compartilhado com 4.** A entrada pública foi reduzida a “tubo para esgoto · dimensão nominal 100 mm”; material e série não aparecem no trecho visível nem na fala. Os três códigos da tela seguinte são especificamente tubo PVC de série normal; o exemplo completo do artigo explicita PVC e outras características. [CAIXA, páginas 20/88/138 do PDF original](/home/rrdls/eqm-code-renato-ramos/src/sinapi_extract_taxonomy_deprecated/cadernos_tecnicos/pdfs/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES.pdf); [artigo, exemplo da subseção Staged LLM+KG Linking Pipeline](/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.tex:96). O caso continua sendo exemplo, não regra universal falsa; o risco é parecer que qualquer tubo de 100 mm só precisa da posição para chegar àqueles códigos. Discutir como tornar recuperáveis as condições mantidas fixas, sem transformar a abertura em aula de especificações e sem redigir aqui frase substituta. Critérios: F05/F12/F13, P07, T04.

**Fala e transição.** São 93 palavras. A fala é necessária para dar significado ao identificador e anunciar a omissão da posição; a imagem, isolada, não demonstra por que há alternativas. O fecho “diferenças usadas pelo catálogo” é explicado pela tela 4 (T01/T05). Contador histórico “02 / 11” no canto inferior direito: ver R-CONTADOR.

## 4 — O mesmo tubo, condições diferentes

**Mensagem entendida.** Uma descrição sem posição de instalação pode aceitar diferentes serviços tecnicamente compatíveis.

**O que funciona e foi checado.** O corte do edifício permite seguir coleta→ramal horizontal→queda vertical→subcoletor acima do solo→trecho enterrado distinto. As três chamadas terminam em pontos do trecho correspondente, sem linhas cruzadas; as setas de fluxo acompanham somente o esgoto. O subcoletor não está enterrado; o trecho enterrado tem desenho tracejado e rótulo próprio. O desenho não mistura ventilação com escoamento. Rótulos e fala correspondem às definições do caderno: a menção oral à ventilação qualifica a prumada, sem obrigar desenhar um segundo sistema. [CAIXA, página 21 do PDF original](/home/rrdls/eqm-code-renato-ramos/src/sinapi_extract_taxonomy_deprecated/cadernos_tecnicos/pdfs/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES.pdf).

O código 89714 está ligado ao ramal, 89800 à prumada e 89848 ao subcoletor; as identidades foram confrontadas nas páginas 20/88/138 do mesmo original. A legenda “didático, sem escala” impede ler a largura desenhada como medição real. Não interpretei os suportes contextuais inferiores como alegação de insumos incluídos: nenhuma chamada aponta para eles. Não há corte, colisão ou poluição que impeça o percurso principal; os detalhes do edifício apoiam a distinção espacial (F06/F07/F09/F13/F22, O01–O05/O07).

**Problemas localizados.** R03-B permanece: a combinação entre dimensão, posição e códigos pressupõe as condições materiais simplificadas na tela anterior. O aviso de descrição incompleta na faixa inferior é claro, mas não restitui sozinho essas condições. R-CONTADOR: o canto superior direito ainda mostra “03 / 11”, não a posição 4 de um percurso de 14 páginas; é resíduo histórico, P3 de apresentação, não erro de identidade do serviço.

**Fala e transição.** São 115 palavras e três termos novos de Civil, cada um associado a posição/função. Para estudar: seguir os pontos na ordem superior→vertical→inferior e só depois concluir sobre alternativas; não exigir memorização dos três números. A frase final formula a proposta sem prometer acerto único. A tela 5 anuncia a mudança para antecedentes antes da representação; é desvio planejado e explicitamente sinalizado, não ruptura lógica (T01/T03–T05).

## 5 — Textos de custos: classificar e estruturar

**Mensagem entendida.** Há antecedentes que classificam/estruturam textos de custos; o alvo deste estudo são códigos de serviços, com categorias usadas no percurso.

**O que funciona e foi checado.** Duas faixas separam as obras e suas tarefas. A árvore superior tem três profundidades, coerente com a descrição da taxonomia; campos/cartões não inventam nomes de classes, amostras ou resultados. A faixa inferior distingue documentos reais de símbolos tracejados para a ampliação sintética, e a legenda textual identifica que a ampliação se refere ao treinamento. Resumo oficial de Gatto sustenta classificação em três níveis e extração; páginas 2–3 de Sousa distinguem anotação e geração sintética restrita ao treinamento. [Gatto, registro oficial consultado](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-10min/expansao-12min/fonte-ec32025_370.txt:71); [Sousa, original, páginas 2–3](https://ec-3.org/wp-content/uploads/2025/10/EC32025_454.pdf).

O leitor vê primeiro a tarefa de cada antecedente e depois a faixa do alvo próprio. Citações estão adjacentes às afirmações; a legenda impede confundir os motivos com dados observados dos estudos. Não há gráfico de desempenho, alegação de exaustividade ou seta de progresso histórico/superioridade. Os textos dominantes são legíveis no PNG; a legenda de síntese é pequena, mas não substitui uma explicação central (F07/F15/F21/F22, S05, D13, O01/O03/O05/O07).

**Problemas localizados.** Nenhum defeito material localizado. A ausência de categorias concretas nos desenhos é adequada à função: comparação de tarefas, não reconstrução do método alheio. Não acrescentei crítica para exigir exemplos decorativos.

**Fala e transição.** São 122 palavras. A fala faz o trabalho de síntese que o desenho sozinho não faz: categorias são intermediárias no nosso estudo, mas o alvo são códigos. Ao estudar, não ampliar esse contraste para “eles só classificam” ou “somente nós usamos etapas”; isso não está no texto examinado nem decorre dele. A abertura “duas linhas” anuncia a tela 6, e o alvo SINAPI permanece estável (T01/T03/T04). A comparação não afirma exclusividade ou desempenho comparável.

## 6 — Grafos com modelos de linguagem: qual tarefa?

**Mensagem entendida.** Combinar grafo e modelo não identifica, sozinho, a tarefa: os antecedentes tratam gestão/consulta, enquanto aqui a saída são serviços SINAPI.

**O que funciona e foi checado.** As duas zonas superiores são distinguíveis e a palavra “proposta” aparece destacada junto a Boscariol. Edifício/documentos/rede à esquerda e pergunta/modelo de edifício à direita materializam entradas e objetivos sem inventar consultas, números ou respostas observadas. O original de Boscariol relata exploração texto→grafo e mantém agente de perguntas entre desenvolvimentos futuros; a tela e a fala preservam esse estatuto. [Boscariol, original, páginas 4–6](https://ec-3.org/wp-content/uploads/2025/10/EC32024_286.pdf). A descrição ampla de recuperação de propriedades/relações é apoiada pelo resumo oficial de Iranmanesh, sem fingir que o seu mecanismo inteiro foi explicado. [Resumo oficial consultado](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-10min/expansao-12min/fonte-ec32025_366.txt:71).

A faixa inferior oferece quatro estados do nosso recorte, com setas processuais: descrição, decisões/consultas, candidatos, códigos. A rede entre as decisões é símbolo de grafo, não um subgrafo RDF alegadamente literal; não possui predicados falsos. O código consultado fornece opções por classes/grupos/cadernos e reúne/ordena candidatos antes da desambiguação. [Pipeline](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:2776); [consulta e ordenação](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/graphdb_store.py:627). A ressalva “Comparação de tarefas, não de desempenho” fica em linha própria e a legenda identifica síntese autoral (F01/F06/F07/F16/F17/F21/F22, S05, D13, O01–O03/O05–O07).

**Problemas localizados.** Nenhum defeito material localizado. Há mais elementos que na tela 5, mas as zonas superiores e a faixa própria não competem no mesmo nível. Não exigir que o público interprete cada aresta decorativa como mecanismo; a função é reconhecer redes de entidades/relações, que a primeira frase oral define. Não há base para alegar prioridade ou ausência de restrições nos antecedentes.

**Fala e transição.** São 119 palavras. Dependência oral moderada/alta: é preciso distinguir “modelos de linguagem” de “modelos digitais de edificações” e explicar que os cartões inferiores são candidatos, não respostas já corretas. A fala faz essa distinção e evita comparar números. O fecho “quais entidades e relações decidimos representar” desemboca diretamente em “Nossa ontologia declara tipos de entidade e propriedades” na tela 7: especialização de esquema, sem salto para resultados nem promessa de reprodução integral (T01/T03–T05, F12/F13, D09).

## Limites comuns e preparação do ensaio

- **L-TEMPO — limite conhecido, P1 de preparação, não defeito novo.** As notas nativas preservam cabeçalhos antigos: a tela 6 diz 4:00 e a 7 diz 2:55; a nova 2 não tem alvo. O roteiro atual remove os acumulados dos corpos e avisa expressamente no cabeçalho que não representam o novo percurso. Não encontrei tempos regressivos no roteiro atual. Se o estudo ocorrer pelo modo apresentador, os metadados históricos ainda podem induzir controle de tempo equivocado. Discutir a referência de ensaio a utilizar, sem reequilibrar ou cortar por conta desta análise. Não houve cronometragem humana nem certificação de 10/12 minutos.
- **R-CONTADOR — resíduo histórico visual, P3.** “02 / 11” na tela 3 e “03 / 11” na 4 são incompatíveis com a sequência atual como numeração vigente. A preservação das imagens antigas explica a origem; não prejudica a identidade técnica dos serviços. Discutir se é aceitável mantê-los ou se precisará de revisão futura autorizada.
- Contagens de palavras: 44/100/93/115/122/119 nas telas 1–6, por tokens separados por espaços, excluídos os cabeçalhos temporais. São carga textual aproximada, não medida de duração. As telas 4–6 concentram termos/obras e merecem ensaio com indicação visual; não inferi velocidade real do apresentador.
- Legibilidade foi examinada nos PNGs locais (1672×941). Não testei distância de plateia, projetor, daltonismo, áudio, desempenho humano, transições animadas ou modo apresentador. Não estimei pontos tipográficos a partir dos pixels. Essas condições permanecem desconhecidas, não aprovadas.
- Não inspecionei os pixels da tela 7 neste bloco nem diagnostiquei 7–14. Sua fala foi lida como fronteira. Não executei experimentos nem usei resultados, prosa ou planejamento da dissertação. As fontes primárias arquivadas sob `validacao/` foram usadas como documentos originais autorizados, não como resultados da dissertação.
- Consulta externa: registros oficiais EC3 preservados e trechos primários. Houve consulta direta de Sousa páginas 2–3 e Boscariol páginas 4–6; não se certifica leitura integral. Extrações de Gatto/Iranmanesh retornaram fontes com caracteres codificados inadequadamente; suas afirmações amplas foram confrontadas com os resumos oficiais legíveis, sem inventar pormenores a partir daquela extração.

## Integridade e instruções aplicadas

AGENTS.md; skill científica **local**, catálogo integral, protocolo, ciclo de fontes, evidências/relato, atribuição/referências e exemplos de calibração; skill de slides para distinguir inspeção, representação didática e material renderizado. A política de prosa levou ao exame de escopo/definições/atribuição; os critérios O01–O07 levaram à abertura efetiva dos PNGs. Não houve gate de aprovação, conforme o contrato diagnóstico.

Baseline SHA-256: `0ce6d081d5f2e77641880a429e762604b8ee2c74d88179cedbf877fdd8f32075`. Consultas de estado em `2026-10-17T21:19:58.533Z` e `2026-10-17T21:24:04.417Z` confirmaram versão, 14 páginas, `ready`, configuração/agente e hashes de página/PNG/notas 1–7 idênticos ao baseline. Na conferência final, PDF/PPTX/roteiro também permaneceram idênticos. Os hashes por tela, fontes e observações estão no JSON deste parecer. Nenhum FAIL/UNKNOWN foi convertido em aprovação do deck.
