# Parecer diagnóstico — slides 11–14

Revisor: `/root/pente_fino_avaliacao`. Versão examinada: `0557356a-881d-406f-aeb0-a0e1babee00b`, projeto `20261015231124-eniac-sinapi-vers-o-replanejada-h53x`, 14 telas. Exame em 17/10/2026, com estado nativo reconferido às 21:19 UTC: versão atual, `ready`, 14 páginas; imagens e notas 10–14 coincidentes com o congelamento. **Somente análise; nenhuma alteração no material.** Este parecer não aprova cientificamente a apresentação inteira.

Público considerado: participantes do ENIAC de Ciência da Computação, sem leitura prévia do artigo nem formação pressuposta em Engenharia Civil. A skill científica e seus cinco recursos obrigatórios foram lidos; o perfil do projeto foi consultado, com a sobrescrita de público definida no contrato desta auditoria. Foram abertos individualmente os PNGs 10, 11, 12, 13 e 14 e lidos os corpos completos das falas correspondentes. O slide 10 foi examinado como fronteira, não como objeto de um segundo parecer concorrente.

Prioridades: **P1** = discutir antes do ensaio; **P2** = melhoria relevante; **P3** = polimento. Uma prioridade não significa erro factual. As sugestões abaixo são decisões para discussão, não redações substitutas nem autorização de execução.

## Síntese do bloco

A sequência é logicamente defensável: método → desenho comparativo e medida → resultado → contrapartida/limites → síntese. Não encontrei divergência entre os números visíveis do gráfico 12 e a tabela do artigo. O principal risco de compreensão está no slide 11: ele introduz simultaneamente o comparador, as condições experimentais e a métrica, enquanto o procedimento que torna um código «aceitável» fica para o slide 13. O fechamento é honesto quanto ao recorte e ao consumo, mas visualmente mais abstrato que o exemplo de tubo usado no percurso anterior.

Há também uma inconsistência de orientação independente da ciência: os quatro PNGs conservam contadores antigos `08/11`, `09/11`, `10/11`, `11/11`; suas posições reais são 11–14 de 14. Isso não invalida dados nem muda a ordem, mas pode atrapalhar referências durante ensaio e discussão.

## Slide 11 — Duas rotas, uma regra de acerto

### Mensagem central e o que funciona

A proposta e o comparador recebem descrições, produzem candidatos por rotas distintas e terminam numa seleção de até três códigos; o acerto exige a presença de ao menos um código aceitável. As duas faixas horizontais, a entrada compartilhada à esquerda e a saída compartilhada à direita tornam a comparação de sistemas inteligível. A proposta é apresentada primeiro e retoma «interpretar → consultar → selecionar», já desenvolvido no slide 10.

O rodapé faz um bom trabalho contra uma interpretação errada da métrica: «Métrica de presença de um alvo, não de correção de todas as saídas». O exemplo didático `Alvo: A`, saídas `A B C`, com apenas A realçado, materializa justamente essa distinção. Não é apresentado como resultado real. O texto «catálogo do recorte» evita chamar os 3.174 serviços de todo o SINAPI. A descrição de densa/lexical/fusão na fala é mais informativa do que apenas nomear Qdrant; as fontes locais consultadas e o código dão suporte ao contraste entre vetores, termos e posições.

### Achados localizados

- **PF11-01 — explicação, P1.** Na faixa inferior, «354 descrições com referência não vazia» depende de saber o que é a referência. A fala termina definindo Hit@3 por pertencimento à referência, mas não explica, neste ponto, quem construiu o conjunto aceitável nem como se conferiu sua validade. O exemplo de alternativas no slide 4 prepara a multiplicidade; não explica o procedimento de anotação. Essa informação só aparece no slide 13, depois do número de 96,61%. Consequência: a primeira interpretação de «acerto» depende de uma autoridade ainda não apresentada e o público pode confundir o alvo com uma resposta do próprio modelo. **Sugestão:** discutir a antecipação da definição operacional/procedência da referência no momento do contrato de avaliação, mantendo a limitação de independência no local mais adequado. Critérios materiais: F12/F19, P03, T03, D09. Trata-se de uma lacuna de ordenação explicativa, não de prova de que a referência esteja errada.

- **PF11-02 — visual e carga de explicação, P1.** O título ocupa quase toda a largura no topo, enquanto informações centrais estão em escalas muito menores: as cinco decisões dentro de «interpretação em etapas»; os rótulos/fontes dos dois recuperadores; a linha com os modelos e `k`; e o exemplo de Hit@3 no canto inferior direito. Há três movimentos de atenção: comparação central, faixa do contrato e métrica no rodapé. A fala correspondente tem 130 palavras pela separação simples por espaços, sem a linha histórica de tempo; não é longa por si, mas exige explicar três assuntos novos e apontar regiões diferentes. **Sugestão:** discutir uma hierarquia de leitura explicitamente conduzida e se todos os detalhes precisam estar simultaneamente no mesmo campo visual. Uma eventual divisão ou revelação progressiva seria decisão posterior. Não afirmo ilegibilidade física num projetor não testado. Critérios: O05, S02/S06, F14, D09.

- **PF11-03 — visual/precisão de leitura, P2.** Os três pequenos gráficos de linhas/barras do comparador e as listas com pontos coloridos não têm identificadores de serviços. São esquemas abstratos, não uma execução, e não há valores numéricos inventados. Contudo, a operação «fusão POR posições» ainda depende sobretudo da fala: não se acompanha um mesmo item em duas posições até a lista fundida. **Sugestão:** avaliar se, para o congresso, a explicação oral curta já é suficiente ou se um exemplo mínimo de reordenação ajudaria; não impor uma aula completa de recuperação nem fórmula sem função. O título em maiúsculas «POR» não acrescenta significado técnico e pode parecer ênfase editorial acidental. Critérios: F16, S02, O02/O06. Grau de suficiência da exemplificação: questão editorial, não erro algorítmico constatado.

### Fala, transição e prontidão para apresentar

A pergunta final do slide 10, «Como avaliar essa combinação?», prepara diretamente o slide 11. A fala começa pelo comparador; isso é coerente porque a proposta já foi explicada. O apresentador precisa, porém, saber indicar a faixa da proposta sem reexplicar todas as cinco escolhas. Para estudar, os três blocos a dominar são: diferença de geração de candidatos; desenho comum modelo/k/conjunto; evento contado por Hit@3. O maior ponto de insegurança provável em perguntas é explicar «aceitável» sem parecer que a IA avaliou a si mesma. Isso deve ser resolvido conceitualmente antes da memorização literal.

## Slide 12 — Hit@3 maior nos seis pares observados

### Mensagem central e o que funciona

A proposta tem maior Hit@3 em cada uma das seis condições pareadas; a melhor condição destacada é Gemini com `k=15`. Esta é a tela quantitativa mais clara deste bloco. As barras começam em zero e compartilham escala de 0–100; a legenda diferencia consistentemente teal/proposta e azul/híbrido; modelos e k estão separados; todos os valores estão escritos. O retângulo suave marca a última linha e a conecta ao painel de destaque. Não há gráfico 3D, eixo truncado ou interpolação que invente uma tendência entre k.

Os 12 percentuais visíveis coincidem com `tab:final-performance` do artigo e com recontagem dos JSONs de execução, sem recorrer aos resultados da dissertação. No destaque, 342/354 = 96,61%, 292/354 = 82,49%, diferença exata `(342−292)/354×100 = 14,1242937853` pontos percentuais, corretamente arredondada para 14,12. A frase no rodapé, «Comparação descritiva de sistemas completos; não isola o efeito causal da ontologia», é uma limitação material e está também na fala.

### Achados localizados

- **PF12-01 — hierarquia narrativa, P2.** O grande painel da direita privilegia a condição de maior Hit@3, não a de maior diferença entre métodos. Isso é legítimo e a fala diz «Na melhor condição da proposta»; não há seleção numérica incorreta. Porém, o ganho mais largo das barras está em Gemini/k5, enquanto o olho é conduzido para +14,12 em k15. Consequência: se o apresentador disser apenas «melhor resultado» sem a dimensão, o público pode entender «maior ganho comparativo». **Sugestão:** decidir no ensaio qual mensagem tem prioridade — máximo Hit@3 da proposta ou vantagem com lista menor — e manter a qualificação já existente. Não sugiro trocar automaticamente o destaque. Critérios: F03/F10, O04, S01.

- **PF12-02 — leitura e memorização, P2.** Há 12 percentuais nas barras, dois percentuais repetidos no painel, dois numeradores, denominador e diferença. Não há ruído gráfico gratuito, mas tentar narrar todos os valores transformaria a exposição numa leitura de tabela. A fala atual evita isso e é uma escolha adequada. **Sugestão:** no estudo, distinguir os números que precisam ser lembrados dos que servem apenas à inspeção: seis comparações positivas; condição destacada; 342 versus 292; 14,12 pontos percentuais. A contagem pode sustentar os percentuais sem obrigação de recitar ambos em todas as frases. Critérios: P01/P04, O01/O05. É recomendação de apresentação, não defeito factual.

### Fala, transição e limites

O início «Os resultados comparam os mesmos 354 casos» retoma corretamente a amostra do slide 11. «Dois modelos, cada um com três limites» explica os seis pares sem chamar as condições de repetições independentes. O slide 12 não afirma significância estatística nem superioridade em toda descrição, e isso é correto. A comparação de sistemas completos não demonstra que a ontologia, isoladamente, causou o ganho. A passagem para «Contrapartida e alcance» é necessária e natural; a fala seguinte «Na mesma condição» tem antecedente inequívoco em Gemini/k15.

## Slide 13 — Contrapartida e alcance

### Mensagem central e o que funciona

O maior Hit@3 vem acompanhado de maior consumo de tokens na condição destacada, e a evidência tem limites de amostra, domínio e anotação. O número `2,64×` é realmente a razão proposta/híbrido; o denominador está escrito, a condição aparece na faixa inferior, e a ressalva «Não é medida de preço nem de latência» impede inferência financeira ou temporal indevida. A fala identifica o anotador como o próprio autor, engenheiro civil, com sugestões automáticas e consulta ao grafo e aos documentos. O texto não inventa segunda validação independente.

O último enunciado visível, «Não avaliamos aqui a rejeição dos casos sem referência», protege contra uma generalização especialmente importante. A tela não apresenta os casos excluídos como negativos corretamente rejeitados. Os dois ícones à direita são pertinentes às duas ideias próximas: referência/delimitação e anotação/conferência; não há um cenário de obra desconectado da mensagem.

### Achados localizados

- **PF13-01 — explicação operacional, P2.** O bloco esquerdo identifica o que foi dividido, mas não explica por que a proposta demanda mais tokens. O artigo relata etapas/chamadas múltiplas na proposta e uma chamada no híbrido; a imagem não mostra essa causa operacional, e a fala passa diretamente da razão aos limites. Consequência: um apresentador pode decorar «2,64» sem conseguir explicar a contrapartida em linguagem simples quando perguntado. **Sugestão:** preparar para discussão/ensaio o vínculo entre as várias decisões linguísticas já mostradas e o consumo agregado; avaliar se precisa ser visível ou ficar em apoio de perguntas. Não alegar atribuição causal isolada, custo monetário ou tempo. Critérios: F16, S02, D06. A razão em si está correta.

- **PF13-02 — terminologia/alcance, P2.** «Tokens médios atribuídos» é cuidadoso, mas deixa implícito o escopo da contagem. Os registros somam os contadores de uso das chamadas da rota, e a média usa 354 descrições; não é uma medição de custo integral de construção do grafo ou índice. A distinção já está parcialmente protegida por «não é medida de preço nem de latência». **Sugestão:** decidir qual explicação de contagem o autor deve dominar para perguntas, sem sobrecarregar o slide: entrada/saída registradas nas chamadas e limite dessa contabilização. Não dividir 19,4k por 7,4k arredondados para tentar reproduzir exatamente 2,64: a razão usa totais inteiros. Critérios: F09, F12, D06, O02/O03.

- **PF13-03 — hierarquia visual, P2.** `2,64×` é muito maior que a informação sobre referência assistida e ausência de anotador independente, embora o título prometa «contrapartida e alcance». O risco é o público reter só a razão e não o limite de confiabilidade da referência. A fala atual reserva um parágrafo inteiro ao alcance, o que ajuda. **Sugestão:** discutir se a ênfase visual corresponde à mensagem que o autor quer deixar antes da conclusão; durante o ensaio, verificar se há atenção real ao bloco direito e ao último enunciado. Não há sobreposição ou corte de texto constatado. Critérios: O05, P06, S04.

### Fala, transição e dificuldades

A fala deste slide acumula quatro ressalvas distintas: domínio limitado; referência não vazia; anotação assistida sem segundo anotador documentado; rejeição não avaliada. O desafio é mantê-las como delimitação da evidência, sem transmitir que o resultado deixou de ter valor. É preciso diferenciar uma medida de concordância não documentada de afirmar que toda anotação é inválida. A explicação do procedimento é apoiada no relato do próprio autor preservado nas fontes, não numa auditoria técnica independente de cada código. A transição ao fechamento funciona por síntese: o último slide deve recuperar a contribuição dentro desses limites.

## Slide 14 — Representação explícita, uso operacional, evidência

### Mensagem central e o que funciona

A conclusão reúne representação, método e evidência comparativa delimitada, sem introduzir números ou capacidade novos. Os três cartões retomam exatamente esses três pilares. O texto do resultado conserva «No recorte avaliado» e «com mais tokens na condição destacada»; não esconde a contrapartida. A fala é curta e conclui com agradecimento. As afiliações visíveis estão coerentes com a informação direta do autor e com o cabeçalho do artigo: Ramos/Fileto na UFSC; Calvetti na Pontificia Universidad Católica de Chile. A tipografia, as cores e o contraste principal permanecem compatíveis com o restante do conjunto.

### Achados localizados

- **PF14-01 — concretude do encerramento, P2.** O título e os três cartões sintetizam termos abstratos; o caminho «descrição de projeto → código de serviço SINAPI» não reaparece explicitamente nesta tela. Depois de muitos passos técnicos, um ouvinte pode reter «grafo + modelo melhora métrica» sem recuperar de imediato a tarefa concreta que abriu a apresentação. Isso não torna a conclusão falsa: a aplicação já foi desenvolvida anteriormente. **Sugestão:** discutir se a síntese final deve voltar visualmente ao problema/saída do exemplo inicial, mantendo os três pilares e o recorte; não exigir novo mecanismo nem refazer o slide agora. Critérios: S07, D03/D09, T05.

- **PF14-02 — semântica das ilustrações, P3.** No primeiro cartão, o nó central de banco é cercado por engrenagem, documento, nuvem e barras; no terceiro, seis pares de nós e uma pilha de fichas aparecem sem legenda. São esquemas de síntese, não resultados observados nem prova de serviços de nuvem ou dashboard. Contudo, os ícones não permitem decodificar sozinhos «serviços, documentos, componentes e características», nem «seis pares» do experimento. **Sugestão:** avaliar o benefício de usar elementos reconhecíveis dos diagramas já apresentados, ou aceitar conscientemente o papel ilustrativo abstrato. É uma preferência editorial com possível ganho de memória, não erro factual de arquitetura. Critérios: O01/O02/O05/O06.

- **PF14-03 — apoio ao contato, P3, preferência.** Há nomes e afiliações, mas não um endereço curto, contato ou QR. Isso não é exigência do artigo nem defeito científico. Se houver intenção de facilitar acesso ao trabalho após a fala, vale discutir um mecanismo simples; se não, a conclusão pode permanecer como está. Não adicionar endereço lembrado ou não verificado. Critérios: sem rejeição científica; escolha editorial de finalidade.

### Fala e encerramento

«Construímos uma representação… e um método…» corresponde aos dois cartões iniciais; «No recorte avaliado…» corresponde ao terceiro. Não há descolamento entre fala e tela. Para apresentar com segurança, o autor precisa conseguir explicar «uso operacional» como uso das relações para orientar opções/consulta, não como adoção em produção ou validação de um orçamento. A tela não alega essa adoção. O último agradecimento encerra claramente; não é necessário inventar trabalhos futuros apenas para preencher um molde de conclusão.

## Conferência quantitativa executada, sem usar resultados da dissertação

Foram lidos diretamente os registros `consolidated-spreadsheet-chunk-*.json` nas 12 pastas dos dois métodos, dois modelos e `k=5,10,15` com `distop3-reasoning-low`. O cálculo deste parecer usa interseção entre os códigos finais em `pipeline_result[].disambiguation.candidates[].code` e os códigos aceitáveis em `gold_items[].gold_disambiguation[].code`. Em cada condição, há 354 registros, e as listas ordenadas de IDs são iguais entre as condições. Isso é recontagem de registros preservados, não novo experimento nem validação independente da correção técnica das anotações.

| Modelo | k | Acertos proposta/híbrido | Hit@3 proposta/híbrido |
| --- | ---: | ---: | --- |
| GPT-5.4 nano | 5 | 307 / 219 | 86,72% / 61,86% |
| GPT-5.4 nano | 10 | 311 / 253 | 87,85% / 71,47% |
| GPT-5.4 nano | 15 | 311 / 273 | 87,85% / 77,12% |
| Gemini 3.1 Flash Lite | 5 | 337 / 221 | 95,20% / 62,43% |
| Gemini 3.1 Flash Lite | 10 | 341 / 257 | 96,33% / 72,60% |
| Gemini 3.1 Flash Lite | 15 | 342 / 292 | 96,61% / 82,49% |

Na condição Gemini/k15, os totais registrados de tokens são 6.875.714 e 2.608.078; razão `2,6363145580768674`, arredondada para `2,64×`. Os totais foram somados diretamente dos arquivos e coincidem com os resumos de execução. A tabela do artigo contém os mesmos percentuais/razão. Não se trata de duas evidências experimentais independentes, mas de duas representações dos mesmos registros.

## Evidências e limites de cobertura

- Pixels: arquivos nativos `10.png`–`14.png`, caminhos e hashes no congelamento `ESTADO-ANALISADO.json`. As posições citadas correspondem aos PNGs abertos, não somente às descrições textuais.
- Roteiro: `abertura-contextualizacao/ROTEIRO-FALA-COM-CONTEXTO.md`, linhas 75–109, confrontadas com as notas nativas. A linha 3 já adverte que os tempos antigos são históricos; não os tratei como duração atual nem cronometrei fala humana.
- Artigo: `artefatos-artigo/template-latex/sbc-template.tex`, especialmente linhas 85, 114–159, 168–192, 223–250 e conclusão. SHA-256 `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d`.
- Dados: 4.248 registros brutos do artigo e seus `report.json`; nomes completos e hashes dos 12 resumos no parecer JSON. Não usei `producao/dados-grafico-exato.json` como validação, nem capítulos/resultados da dissertação. A presença de documentos de fontes/relatos dentro de uma pasta de validação da dissertação não os transforma em resultados da dissertação: consultei ali apenas os documentos primários nominais autorizados.
- Código: `src/evaluation_kg/evaluator.py`, linhas 728–769, confrontado com a definição de Hit; `src/sinapi/qdrant_simple.py`, linhas 125–163 e 350–397, para representação/modo híbrido. Fontes consultadas do mecanismo: snapshots de FastEmbed 0.8.0 e Qdrant RRF nas validações, em suas passagens de frequência/comprimento e fusão por posição.
- Anotação: relatos diretos do autor `relato-autor-referencia-v1.txt` e `v2.txt`, especialmente «ia sugeria e eu conferia. eu sou engenheiro civil» e resposta «tudo» à consulta de grafo/documentos. O relato não certifica independentemente cada rótulo.

Não foi auditada a configuração histórica de todos os servidores, refeita a curadoria dos 332 códigos, executada inferência nova, medida concordância, revalidada toda a bibliografia externa nem testado o projetor do congresso. A inspeção visual em arquivo confirma presença, disposição e contraste relativo; não garante visibilidade na última fila. Não há conclusão de ausência de plágio. Os critérios listados são os materiais aos achados deste bloco, não um gate completo nem aprovação herdada.

Conclusão para discussão: preservar a honestidade do resultado e do alcance; antes da memorização, resolver a apresentação da referência e a carga simultânea da tela 11. No bloco 12–14, as decisões são majoritariamente de foco, explicação oral e concretude do fecho, não correções de percentuais.
