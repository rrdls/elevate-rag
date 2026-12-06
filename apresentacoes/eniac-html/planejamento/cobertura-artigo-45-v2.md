# Artigo ENIAC → 45 telas → falas/fontes — cobertura v2

**Diagnóstico de cobertura, não aprovação científica integral. G01 permanece parcial.**

Revisor: `/root/html_article_coverage`. Artigo relido integralmente, incluindo as três tabelas, discussão, limitações, conclusão e futuros. Foram lidos todos os 45 títulos, textos e falas, além dos dados/componentes que realmente desenham tabelas e gráficos. A matriz anterior serviu de pista; não houve aprovação por renumeração.

Snapshot: `2026-10-18T02:15:08.763Z`. Artigo SHA-256 `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d`; roteiro SHA-256 `1ffaa3fa32430424c729d35cacc0fe1ff613a09a2a8ef89a974d8a3a71dd1985`; deck JSON SHA-256 `f8b5984e45b74136a62b3011136725deb6844d12bae1079495651fabe9ec7455`.

O [JSON](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/cobertura-artigo-45-v2.json) fornece 49 tópicos, 45 telas, âncoras de tela/fala, fontes com hashes, três tabelas e nove grupos de extensões. **44 tópicos têm cobertura localizada; 5 precisam de reconciliação.** Nos tópicos parciais ou não explícitos, as telas indicadas são pontos de reconciliação, não prova de que o detalhe ausente já esteja exposto. COVERED significa destino/exposição localizados, não aprovação de cada proposição, fonte, layout ou resultado.

Na checagem de integridade posterior à redação, o roteiro e o `deck.json` já apresentavam alterações do autor principal. Este parecer conserva o snapshot e os hashes acima; suas conclusões não foram transferidas automaticamente para esses arquivos novos.

## Lacunas e decisões reais

| ID | Situação | Onde reconciliar | Necessidade |
| --- | --- | --- | --- |
| A32 | Procedimento não explícito |29–31/35 | Dizer como rótulos e valores são normalizados antes da comparação: maiúsculas, diacríticos, espaços e remoção de espaços internos dos valores. Está no artigo e em metrics.py18–32. |
| A45 | Discussão parcial |39–40 | Explicitar que descrições curtas, com termos explícitos e listas maiores, podem favorecer o híbrido nesse desenho. Longas narrativas são proposta de investigação, não vantagem demonstrada. |
| A30 | Relato de falhas parcial |21/29 | Vazios/não resolvidos como erro está coberto; faltam os tipos de falha e suporte a saída estruturada quando disponível. Não repetir a garantia de pertencimento que o código não executa na proposta. |
| A07 | Síntese opcional |8–9 | Product matching/Stellmacher aparece no artigo, mas não nos quatro exemplos da apresentação. Pode ser seleção legítima de literatura; não afirmar que cada linha/trabalho do artigo foi exposta. Antes de nova comparação, consultar a fonte primária pertinente. |
| A36 | Detalhe operacional opcional |29/36–38 | Chamadas/tokens/vazios/trace cobertos. Outros campos coletados são mencionados no artigo, sem tabela de resultados: tamanho de candidatos, taxas e tempo. Não inventar números para preencher a lista. |

Os três primeiros impedem chamar a cobertura de integral neste snapshot. Os dois últimos exigem uma escolha proporcional de síntese, não uma quota de citações/slides. Não há pedido de download ao usuário nesta rodada: o diagnóstico é apoiado no artigo/código/roteiro disponíveis; eventual expansão bibliográfica ainda precisa de consulta própria.

## Matriz completa de tópicos

Os localizadores se referem a `artefatos-artigo/template-latex/sbc-template.tex`,277 linhas. A classificação de origem no JSON separa publicado, extensão explicativa, procedimento observado e exemplo sintético.

| ID | Tópico material | Âncora no artigo | Telas | Cobertura | Condição/limite |
| --- | --- | --- | --- | --- | --- |
| A01 | Título, autoria e objeto do estudo | Título/Abstract;14–33 | 1 | COVERED | Título e autoria preservados; não promete orçamento completo. |
| A02 | Contexto projeto–planilha–referência de custos | Introdução;39–41 | 3, 4 | COVERED | Descrição→serviço é recorte dentro do orçamento; não se acrescenta validação de orçamento integral. |
| A03 | SINAPI como catálogo técnico, variantes e compatibilidade | Introdução;41–45 | 4, 5, 6 | COVERED | Material/serviço e condições ramal/prumada/subcoletor concretizam variações; responsabilidade institucional e legislação não são usadas para alegar conformidade jurídica. |
| A04 | Vinculação de entidades com conjuntos aceitáveis | Introdução/Formalização;43,72,106 | 6, 21, 28, 30 | COVERED | Formulação verbal equivale a descrição→conjunto de serviços do recorte; a saída não implica código único ou todos os códigos corretos. |
| A05 | Pergunta e três contribuições | Introdução;47–51 | 7, 10, 15, 32, 41 | COVERED | Representação,método e avaliação têm destinos distintos; comparação de sistemas completos, não efeito isolado da ontologia. |
| A06 | NLP/classificação/extração e dados de custos | RelatedWork;57–59 | 8 | COVERED_BY_SYNTHESIS | Gatto/Sousa representam tarefas anteriores; não reproduz toda lista de citações nem alega levantamento exaustivo. |
| A07 | KG+LLM em ativos/IFC e product matching | RelatedWork;61–65 | 9 | PARTIAL_OPTIONAL_SYNTHESIS | Ativos/IFC estão explícitos. Product matching/Stellmacher não aparece; pode ser seleção legítima de exemplos, mas não declarar reprodução de toda linha da revisão. |
| A08 | Camadas de construção e vinculação | Figura1/ProposedApproach;72–80 | 10, 14, 22 | COVERED | Duas interfaces doKG nas escolhas/recuperação; não desenha alimentação direta não sustentada da seleção. |
| A09 | Ontologia, RDF, tipos, propriedades e instâncias | KGConstruction;85–89 | 11, 12 | COVERED_WITH_ADDITIONAL_EXPLANATION | TBox/ABox e recurso/literal detalham a representação; não são resultado adicional nem axiomatizaçãoOWLcompleta. |
| A10 | Reengenharia/NeOn e construção documental | KGConstruction;87 | 13, 14 | COVERED_WITH_IMPLEMENTATION_DETAIL | Árvore ativa→associação de código→curadoria→RDF; não afirma executar integralmenteNeOn nem extração perfeita. |
| A11 | Escopo e cinco contagens do grafo | KGConstruction;85 | 15 | COVERED | 3.174serviços/35unidades/307grupos/133tipos/1.227valores; recorte publicado, não todoSINAPI ou censo atual. |
| A12 | LLM em JSON/opções e operações determinísticas | StagedPipeline;94 | 17, 19, 20, 21, 29 | COVERED_WITH_IMPLEMENTATION_QUALIFICATION | Solicitação e recepção/validação são distinguidas; narrativa não repete garantia irrestrita do artigo. |
| A13 | Linha de planilha, concatenação e proveniência | StagedPipeline;96 | 16 | COVERED | Todos os campos do exemplo preservados;quantidade/unidade/origem não viram evidência de vinculação. |
| A14 | Classe, grupo e documentação, preservando rotas | StagedPipeline;98;Configuration140 | 17, 29, 34 | COVERED_WITH_IMPLEMENTATION_QUALIFICATION | Uma classe é solicitação; múltiplas rotas até3nasetapas seguintes. F1 da lista de classe não é acerto top1imposto. |
| A15 | Família normalizada→originais e ramificações | StagedPipeline;100–104 | 12, 18, 19 | COVERED | NormalizadoComo armazenado original→família; navegação inversa expande sem declarar identidade. |
| A16 | Extração de atributos e limites da limpeza | StagedPipeline;102 | 19 | COVERED_WITH_IMPLEMENTATION_QUALIFICATION | DIMENSAO_NOMINAL100MM;None/vazio/n/a são limpos, sem fingir verificação integral de vocabulário. |
| A17 | ConsultaSPARQL/filtros/score/união/dedup/corte | StagedPipeline;104 | 20 | COVERED_WITH_IMPLEMENTATION_QUALIFICATION | Filtro estrutural obrigatório versus coincidência opcional; desempates local/global explicitados;1/0/0sintético, não trace observado. |
| A18 | Desambiguação atéK, cópia/vazio e pós-controles | StagedPipeline;106;ComparedMethods135 | 21, 29 | COVERED_WITH_IMPLEMENTATION_QUALIFICATION | Proposta instrui e limita; baseline também filtra pertencimento/dedup/restaura descrição. Não prometer inexistência de código arbitrário. |
| A19 | ExemploPVC completo e códigos89714/89800/89848 | StagedPipeline;96–106 | 4, 5, 12, 13, 14, 16, 18, 19, 22 | COVERED | Exemplo didático e documental; não é nova execução e não força posição omitida. |
| A20 | Trace e primeiro descarte de alvos | StagedPipeline106;Conclusion269 | 38 | COVERED_WITH_IMPLEMENTATION_LIMIT | Saídas auditáveis não são raciocínio interno; diagrama hipotético; registro deconsulta por ramo conserva última expansão. |
| A21 | Comparador: indexação descrição/metadados | ComparedMethods;129–133 | 23 | COVERED | Grafo é origem offline; comparar não significa baseline sem dados técnicos. |
| A22 | Comparador: dense/sparse e modelos declarados | ComparedMethods;133–135 | 24, 25, 26, 45 | COVERED_WITH_ADDITIONAL_THEORY | Qwen0.6b/cosseno eBM25/FastEmbed; fórmulas e exemplos são explicação adicional, não resultados publicados. |
| A23 | Mesmas entradas/universo/k/K, mas estratégias completas | Experiments114;ComparedMethods129–142 | 23, 29, 39 | COVERED_WITH_IMPLEMENTATION_QUALIFICATION | Núcleo de instruções comum, pós-controles diferentes; não ablação causal da ontologia. |
| A24 | Origem dos três projetos e7→813→683→354/332 | Dataset;116–118 | 27 | COVERED | Três projetos, sete fontes, duplicatas exatas consolidadas com proveniência;354entradas/332códigos. |
| A25 | Exclusões e universo de referência não vazia | Dataset;118 | 27, 37, 39 | COVERED | Fora do recorte,genéricas,administrativas,insuficientes/incompatíveis excluídas; não mede rejeição fora do benchmark. |
| A26 | Curadoria e sugestões como auxílio, não gold automático | Dataset;120 | 28, 39 | COVERED_WITH_AUTHOR_DETAIL | Conferência pelo autor/engenheiro civil e documentos+grafo vêm de esclarecimento autoral; sem segundo anotador documentado. |
| A27 | Múltiplos caminhos/códigos aceitáveis | Dataset;120–122 | 6, 28, 30, 35 | COVERED | Referência preserva alternativas; Hit mede presença de ao menos um código aceitável. |
| A28 | 2estratégias×2modelos×3k;K3;temperatura0 | Configuration;140–146 | 29 | COVERED | Modelos e limites explícitos;temperatura0não é garantia de correção. IDs técnicos completos localizados no artigo/código, sem acrescentar preço. |
| A29 | Reúso pré-recuperação entrek e caminho completo | Configuration;142 | 29, 36 | COVERED | Etapas independentes dek são reaproveitadas; contadores por condição não autorizam somar trabalho compartilhado repetidamente. |
| A30 | JSON quando suportado e classes de falha não resolvida | Configuration;144 | 21, 29 | PARTIAL | Saídas vazias/nãoresolvidas contam comoerro está explícito, mas notas não enumeram JSONinválido,resposta indisponível/rótulo intermediário inválido ou distinção de suporte porprovedor. A parte de código fora da lista deve permanecer qualificada pela implementação, não repetida como controle garantido. |
| A31 | Disponibilidade do código/artefatos/dados curados | Configuration146 | 45 | COVERED | Link do repositório do artigo e autoria do código presentes; disponibilidade não vira execução reproduzida. |
| A32 | Normalização textual antes de comparar métricas | EvaluationMetrics151 | 29, 31, 34, 35 | NOT_EXPLICIT | Falas atuais não dizem maiúsculas,remoção de diacríticos,colapso de espaços e remoção de espaços internos dos valores de atributo. Código metrics.py18–32 confirma a operação; falta destino oral explícito. |
| A33 | Hit@3:interseção/vazios/erros eK3 | EvaluationMetrics153 | 30, 31, 32 | COVERED | Exemplo distingue um acerto entre saídas de todas aceitáveis; vazios sãoerros no universo comgold não vazio. |
| A34 | CandidateRecall@k: ao menos um alvo | EvaluationMetrics155 | 30, 33 | COVERED | Presença nos candidatos, não recuperação de todos os códigos; separa recuperação/seleção com fronteira de pertencimento. |
| A35 | Métricas por etapa eF1 de atributos | EvaluationMetrics157 | 31, 34, 35 | COVERED_WITH_EVALUATOR_DETAIL | F1/Hit antes dos resultados; média deF1por descrição e zero-denominador detalham o avaliador, não nova métrica publicada. |
| A36 | Diagnósticos operacionais adicionais coletados | EvaluationMetrics159;Configuration140 | 29, 36, 37, 38 | PARTIAL_OPTIONAL_DETAIL | Chamadas/tokens/vazios/trace cobertos. Lista completa de campos(tamanho de candidatos,taxas de resolução/recuperação,tempo) não é enumerada; não inventar resultados para campos apenas mencionados como diagnósticos. |
| A37 | Tabela1: todos6paresHit/Recall/deltas | Table1;171–190 | 32, 33, 36 | COVERED | Hit/Recall6linhas emresults.json/gráficos; seis deltas também aparecem na tabela36. Mesmos354por condição, escala0–100. |
| A38 | Discussão daTabela1: maiorganho, k e poucos erros finais | Results192 | 32, 33, 38 | COVERED_WITH_CAUSAL_LIMIT | MaiorHit≠maiorganho; baseline melhora comk; diferença345recuperados/342acertos é diagnóstico, não prova de causa interna. |
| A39 | Tabela2:8linhas/denominadores/configuração | Table2;197–219 | 32, 33, 34, 35 | COVERED | 4roteamentos em 34;2atributos em 35;Recall/Hit finais em 33/32. Gemini k15 e denominadores explícitos. |
| A40 | n = 348/n = 325 e interpretação dos atributos | Results197,221 | 35 | COVERED_WITH_EVALUATOR_QUALIFICATION | 348=goldcomatributos;325=isso+componente top1estritamente correto; não apenas ramos aplicáveis ou qualquerHit. Subconjuntos nãoefeito causal. |
| A41 | Tabela3:6linhas tokens/razões/deltas e chamadas | OperationalCost226–250 | 36 | COVERED | Seis linhas completas emresults.json/tabela36;chamadas1/6.31/6.35;razões de totais não arredondados, não preços/latência. |
| A42 | Trade-off:qualidade versus tokens; k5/15 | OperationalCost250 | 32, 36, 41 | COVERED | Mais tokens por ganhos observados; não transforma tokens em preço ou eficiência universal. |
| A43 | No-answer publicado e intermediários dos registros | ErrorPatterns255 | 37 | COVERED_WITH_EXTRA_RECORD_DETAIL | Proposta27/23/24e7/5/6 eextremosbase53→40,67→25;valoresbasek10=40/40 identificados como detalhe dos registros, não números novos do artigo. |
| A44 | Erros:subespecificação/atributos/documento/componente/ambiguidade | ErrorPatterns257 | 38, 39 | COVERED | Diagrama hipotético não é erro realinventado; não atribui causa interna comprovada aos casos. |
| A45 | Descrições curtas podem favorecer recuperação híbrida | ErrorPatterns259 | 39, 40 | PARTIAL | Longos documentos distribuírem evidências aparece em40;falta explicitar que descrições curtas com termos explícitos e kmaior podem favorecer baseline neste desenho. |
| A46 | Ameaças:escopo/goldmúltiplo/grafo/metadados/modelos | Limitations261 | 21, 28, 29, 30, 39 | COVERED | Não orçamento completo; Hit compatível comconjunto;recortehidro/elétrico/trêsprojetos; dependência da representação/metadados/saídas; sistemas completos. |
| A47 | Conclusão do artigo e resposta àpergunta | Conclusion267–269 | 41 | COVERED | Representação+uso+evidência, Hitmaior6pares/custo, semnovaevidência nem promessa de orçamento integral. |
| A48 | Futuros:classes/normalização/narrativas/pós-validação | Conclusion269 | 40 | COVERED | Quatro agendas explícitas, narradas comopropostas, não capacidades jáexecutadas. |
| A49 | Referências e fontes adicionais da apresentação | Bibliography273–274 | 42, 43, 44, 45 | COVERED_BY_USED_REFERENCE_LIST | 15obras externas usadas e2materiais autorais completos; não é reprodução de todas as referências do artigo. Estado de consulta/limites não viraaprovação científica. |

## Três tabelas: destino de todos os números

- **Tabela1:** Hit@3 dos seis pares em 32;CandidateRecall dos seis pares em 33. Os seis Δ pp também aparecem na tabela de36, além do destaque 14,12 e do intervalo 10,73–32,77. `results.json.performance` contém as seis linhas conferidas contra o artigo.
- **Tabela2:** quatro etapas de roteamento em 34 (n = 354;99,72/98,87/97,74/98,31); atributos em 35 (n = 348;91,32 e n = 325;93,22); Recall 97,46(n = 354) em 33 e Hit 96,61(n = 354) em 32. A configuração destacada é Gemini, k = 15.
- **Tabela3:** todas as seis linhas de tokens,razões eΔ Hit@3 em 36, via `results.json.tokens`; chamadas 1/6,31/6,35. Médias abreviadas não devem ser divididas para refazer razões derivadas dos totais não arredondados.

Não refiz os 4248 registros nesta matriz. A conferência presente é de cobertura e correspondência dos valores publicados com os dados que alimentam os slides; o parecer numérico anterior tem inventário/recálculo dos registros, não é substituto de nova aprovação científica.

## Fronteira artigo versus detalhes adicionais

1. **Domínio e autoria (2–5):** foto/bolsa e explicações de orçamento/material/serviço apoiam a audiência; não constituem resultados experimentais.
2. **Representação (11–14):** TBox/ABox,RDF,recurso/literal e extração/curadoria são detalhamento explicativo autorizado, com fontes/código. A ponte 89714 não é nova execução.
3. **Mecanismos (19–21/29/38):** detalhes do código qualificam formulações fortes do artigo: prompt não é validação; atributos ordenam coincidências e não são conjunção obrigatória; pós-controles diferem; log por ramo não preserva todas as queries expandidas.
4. **Recuperação (24–26):** cosseno,norma,BM25/FastEmbed e RRF explicam o mecanismo. Vetores/índices/constante c = 60 e contas são sintéticos; não são embeddings medidos ou configuração histórica demonstrada.
5. **Anotação (28/39):** formação do autor,conferência de sugestões e documentos consultados foram esclarecimentos autorais. Ausência de segundo anotador documentado não autoriza inventar uma validação independente.
6. **Avaliador (31/34/35):** macro F1 por descrição, classe sobre lista e definição exata dos subconjuntos são detalhes do avaliador que reconciliam o relato; não novos resultados da dissertação. n = 348depende de atributos na gold;n = 325também exige componente top-1 estritamente correto.
7. **No-answer (37):** valores centrais 40/40 do híbrido vêm dos mesmos registros preservados; o artigo explicita extremos. A fala identifica essa extensão, sem nova amostra.
8. **Referências(42–45):**15externas usadas+2materiais autorais, não reprodução de toda a bibliografia do artigo. Entrada completa não significa leitura integral nem aprovação de toda interpretação.

A dissertação é autorizada como apoio, mas a matriz não usou resultados dela para completar tabelas do artigo. Os mecanismos foram confrontados com código/TTL; a apresentação não deve atribuir experimentos posteriores ao ENIAC.

## Índice de todas as 45 telas

| Tela | Título atual | Tópicos/destino |
| --- | --- | --- |
| 01 | Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items | A01 |
| 02 | Renato Ramos | Contexto pessoal autorizado; não resultado do artigo. |
| 03 | Do projeto ao orçamento | A02 |
| 04 | O alvo é um serviço, não apenas um material | A02, A03, A19 |
| 05 | O mesmo tubo, condições diferentes | A03, A19 |
| 06 | Da descrição a entidades de um catálogo | A03, A04, A27 |
| 07 | Pergunta e contribuições | A05 |
| 08 | Trabalhos com textos de custos | A06 |
| 09 | Grafos e modelos de linguagem: para qual tarefa? | A07 |
| 10 | Duas camadas conectadas | A05, A08 |
| 11 | A ontologia organiza o que será consultado | A09 |
| 12 | Um serviço concreto no grafo | A09, A15, A19 |
| 13 | Ler o caminho ativo na documentação | A10, A19 |
| 14 | Do caminho extraído às entidades e relações | A08, A10, A19 |
| 15 | O recorte do grafo avaliado | A05, A11 |
| 16 | Da linha da planilha à descrição de entrada | A13, A19 |
| 17 | O grafo oferece opções em cada decisão | A12, A14 |
| 18 | Uma família preserva componentes originais distintos | A15, A19 |
| 19 | Atributos: contexto do ramo e saída do modelo | A12, A15, A16, A19 |
| 20 | Filtros estruturais e coincidências não são a mesma coisa | A12, A17 |
| 21 | Selecionar da lista: instrução e verificação | A04, A12, A18, A30, A46 |
| 22 | O percurso completo do exemplo | A08, A19 |
| 23 | O comparador indexa descrições e metadados | A21, A23 |
| 24 | Texto, embeddings e similaridade | A22 |
| 25 | Busca lexical: dos termos aos pesos | A22 |
| 26 | Combinar posições, depois desambiguar | A22 |
| 27 | Das planilhas ao benchmark | A24, A25 |
| 28 | A referência é um conjunto de códigos aceitáveis | A04, A26, A27, A46 |
| 29 | O protocolo distingue k de K | A12, A14, A18, A23, A28, A29, A30, A32, A36, A46 |
| 30 | Recuperar um alvo não é o mesmo que selecioná-lo | A04, A27, A33, A34, A46 |
| 31 | Precisão, revocação e F1 medem conjuntos de decisões | A32, A33, A35 |
| 32 | Hit@3 maior nos seis pares observados | A05, A33, A37, A38, A39, A42 |
| 33 | Alvos disponíveis na lista candidata | A34, A37, A38, A39 |
| 34 | Diagnóstico das decisões de roteamento | A14, A32, A35, A39 |
| 35 | Atributos: medida e subconjuntos diferentes | A27, A32, A35, A39, A40 |
| 36 | Mais chamadas e tokens no caminho completo | A29, A36, A37, A41, A42 |
| 37 | Menos saídas vazias não significa rejeição correta | A25, A36, A43 |
| 38 | O trace ajuda a localizar onde o alvo se perde | A20, A36, A38, A44 |
| 39 | O que esta avaliação não demonstra | A23, A25, A26, A44, A45, A46 |
| 40 | Próximas investigações | A45, A48 |
| 41 | Representação explícita, uso operacional, evidência | A05, A42, A47 |
| 42 | Referências: domínio e vinculação | A49 |
| 43 | Referências: trabalhos relacionados | A49 |
| 44 | Referências: representação | A49 |
| 45 | Referências: recuperação e código | A22, A31, A49 |

## Encadeamento narrativo e G02

O percurso atual é:

1. 1–6:autoria e domínio→recorte→serviço/condição→vinculação.
2. 7–9:pergunta/contribuições→posicionamento por tarefas.
3. 10–15:arquitetura→esquema/instância→documentação/materialização→universo.
4. 16–22:entrada→roteamento→família/originais→atributos→recuperação→seleção→exemplo completo.
5. 23–26:comparador,indexação,representações e fusão.
6. 27–31:dados→referência→protocolo→métricas.
7. 32–38:resultados finais/candidatos/etapas/custos/vazios→diagnóstico.
8. 39–41:limites→futuros→resposta/síntese.
9. 42–45:referências de apoio, sem resultado novo depois do fechamento.

Há preparação explícita para híbrida em 7 com remissão 23–26; ouro anotado precede métricas; F1 é explicado antes de34/35;conjuntos/números não são reinterpretados como orçamento completo. Ainda é necessário inserir/explicitar a normalização e o limite das descrições curtas, e preservar suas conexões. A matriz apoia G02, **não é seu gate integral** e não substitui o exame das 45 telas/PDF.

## Limites

Operação somente diagnóstica: nenhum conteúdo, código, dado, registro canônico ou Git foi alterado. Não houve commit. O uso das skills científica/slides não muda o estatuto pendente da ciência original.

Qualquer mudança posterior exige reconciliar linhas por conteúdo e novas âncoras, não apenas atualizar hashes ou números de telas. A decisão final sobre síntese de literatura e campos opcionais deve ficar documentada, sem transformar ausência de leitura em NA/verdade.

