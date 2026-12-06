# Pacote concluído — organização científica e ajustes finos

Fechamento18/10: demandas deste pacote executadas e revisadas por tela em[compacta/REVISAO.md](../compacta/REVISAO.md). Compacta34/completa54; PDFs atualizados; novo roteiro oral sem limite concluído e revisado, separado da falaN. Agradecimento refeito comObrigado! central, após o feedback. As propostas e numerações abaixo preservam o histórico do planejamento. Ao fechar este pacote, o aumento discreto da marca PUC Chile ficou adiado. Os pedidos posteriores e a fila reconciliada vigente estão em[ANDAMENTO.md](../ANDAMENTO.md); não confundir com os estados intermediários abaixo.

18/10/2026. Execução autorizada pelo autor, após o fechamento da ponte (`07eb01b45`). Referência inicial: compacta35/completa54. Identificar telas por título, `kind` e `sourceId`, não somente pelo número citado. A completa deve continuar preservada; o agradecimento simplificado e a reorganização são para a compacta.

Adições posteriores, preservadas literalmente:

> obs.: no slide 26 as setas entre os blocos tbm sobrepoee um pouco os blocos (Aquela msm questao do toc kkk)

> 'O prompt pede suporte na descrição; a limpeza de nulos/vazios/n/a não valida todo o vocabulário.' coloca ai pra remvoer isso p

Incluir setas do diagnóstico (`trace`) e retirada do aviso visível da extração de atributos nas duas versões. A folga será verificada geometricamente no teste de navegador existente, além da inspeção visual.

Revisar por último os dois layouts, conforme o pedido:

> 'O protocolo distingue k de K' o layout do slide que tem esse titulo acho feiao kkk tem como mostrar esse slide de outra forma nao? melor orgnizadas,nao sei

> ou eu posso tar viajando, mas ve isso so no final pf

> 'Recuperar um alvo não é o mesmo que selecioná-lo' esse slide tbm ta feio

> acho que pode ser pensado mlehor e otimizado pra mostrar o que quer ser mostrado

Protocolo: separar fatores comparados dos limites k/K. Métricas: mostrar referência→candidatos→seleção e, nesse exemplo, alvo disponível mas não selecionado. Sem mudar definições, valores ou configuração; redesenho só após os demais ajustes.

## Diagnóstico e sequência proposta

A reorganização faz sentido: o diagrama atual12 já possui os dois fluxos rotulados “01 · Construção do grafo” e “02 · Vinculação de serviços”. Antecipá-lo depois dos relacionados dá ao público um mapa antes dos detalhamentos. Não é necessário criar slides separadores nem redesenhar seus elementos.

Ordem proposta da compacta: **01–07 mantidos → atual12 (visão geral) → atuais08–11 (construção/representação) → atuais13–15 (uso/vinculação) → atual16 (baseline) → atuais17–20 (avaliação) → atuais21–27 (resultados/diagnóstico) →28–29 (limitações/continuidade) →30 (agradecimento) →31–35 (capa/referências)**. Move-se uma tela; preservam-se as demais e as duas figuras protegidas. A visão geral passaria a08; ontologia/documento/construção/recorte a09–12.13 em diante conservariam seus números.

Destacar os fluxos pelo cabeçalho comum: “Proposta · 01 Construção do grafo” e “Proposta · 02 Vinculação de serviços”. Usar também “Abordagem de comparação”, “Avaliação experimental”, “Resultados”, “Limitações” e “Trabalhos futuros”. A moldura já traz seções, mas suas fronteiras/subetapas podem ficar mais explícitas. Não competir com o título nem adicionar uma faixa pesada.

## Plano por demanda

| Demanda | Tela atual / origem completa | Ação prevista e critério de fechamento |
| --- | --- | --- |
| Modelos da baseline |16 · baseline-overview /26 | Acrescentar identificação legível fora do diagrama protegido: denso `qwen3-embedding:0.6b`; lexical/esparso `Qdrant/bm25` via FastEmbed. Conferir artigo canônico e implementação; não confundir BM25 com modelo gerativo nem documentação atual com execução histórica. |
| Visão geral antes dos detalhes |12 · pipeline-overview /17 | Mover na seleção compacta para depois de relacionados07; não editar desenho/textos/fala protegidos. Reorganizar a transição oral nas telas vizinhas. |
| Distinguir dois fluxos |08–15 da compacta | Usar rótulos discretos e consistentes na moldura dos blocos; manter a numeração01/02 do próprio diagrama. Não gerar slides separadores por padrão; reconsiderar só se a leitura exigir. |
| O que é avaliado? |19 · protocol /36;20 · metrics /38 |14 é exemplo de recuperação/pontuação, não protocolo de avaliação.19 já apresenta2 estratégias×2 modelos×3 limites;20 distingue recuperação e seleção. Verificar se o objeto avaliado está explícito na tela: descrições→códigos, candidatos, escolha final e diagnóstico das etapas. |
| Seções formais | Moldura e blocos | Nomear proposta/construção/uso, comparador, avaliação, resultados, limites e continuidade, preservando os títulos didáticos quando claros. Conferir as fronteiras depois de reordenar. |
| Projetos públicos e diagramação |17 · dataset /34 | Deixar “projetos públicos de referência” na tela, não apenas na fala. Preservar as três imagens; reorganizar identificação das origens, fluxo813→683→354 e332 códigos, com hierarquia visual e denominadores. |
| Quantidade/anotação |17 · dataset /34;18 · gold /35 |17 mostra354 descrições avaliadas e332 códigos;18 já informa conferência do autor, engenheiro civil. Aproximar visualmente quantidade e autoria. Distinguir683 descrições consolidadas de354 com referência não vazia; não chamar automaticamente todas as683 de exemplos com alvos. Não inventar titulação de especialista, segundo anotador ou anotação independente. |
| Títulos dos resultados |21–27 /40–46 | Avaliar precisão por tela.21 já nomeia Hit@3. Considerar22 “Recuperação de candidatos: Candidate Recall@k”;23 “Resultados por etapa”;24 “Extração de atributos: F1”;25 “Saídas vazias por etapa”;26 “Diagnóstico: ponto de descarte do alvo”;27 “Consumo: chamadas e tokens”. São candidatos editoriais, não substituições automáticas. Preservar métricas, condições e denominadores. |
| Agradecimento |30 · closing /49 | Compacta: retirar exatamente os elementos solicitados e deixar agradecimento, contato/link/QR pertinentes. Não apagar a conclusão científica da completa usada futuramente na dissertação. Atualizar a fala e recalcular tempo da compacta. |
| Retirar ressalvas genéricas |23/24/27/28/29 | Remover as frases indicadas da tela; manter condições concretas necessárias em títulos/colunas/legendas ou fala, sem repor os mesmos blocos vagos. Não alterar números nem converter comparação descritiva em causalidade. |
| Setas da construção |10 · construction /14 | Inspecionar margens dos conectores nas duas versões e impedir sobreposição às caixas, mantendo dimensões iguais. Pedido literal preservado abaixo. |

Fontes já conferidas para este planejamento: slides/roteiros atuais; artigo `artefatos-artigo/template-latex/sbc-template.tex`, seções Dataset/Compared Methods/Evaluation Metrics; capítulo de avaliação da nova dissertação; `src/sinapi/qdrant_simple.py` (FastEmbedSparse `Qdrant/bm25`, modelo denso publicado `qwen3-embedding:0.6b`). O relato do autor sobre sua formação e conferência está registrado no histórico e no capítulo de avaliação.

## Execução prevista

**Roadmap posterior, não executar durante a revisão atual:** aumentar um pouco a logo da Pontificia Universidad Católica de Chile nas duas capas (inicial e repetida), nas duas versões. Ajuste fino: proporção original, alinhamento e equilíbrio entre marcas preservados; conferir web/PDF depois. Pedido literal: “coloca na lista de tarefas, aumentar um pouqinho a logo da puc do chile. so ajuste bem fino. mas isso é pra dps”.

Correção solicitada na primeira versão do agradecimento: rejeitada a hierarquia de “Perguntas?” gigante e “Obrigado!” como título comum. Refazer com **Obrigado!** central144px e contato/autores/QR secundários na base. Manter a conclusão da completa intacta. Regenerar o PDF da compacta depois do ajuste.

Demanda adicional: dar destaque formal a **vinculação de entidades (Entity Linking)** onde cumpre função conceitual — ponte problema→método, cabeçalho do fluxo02 e objeto da avaliação. Usar o termo português e o inglês na apresentação inicial, retomar a forma curta sem repetir uma definição em toda tela; alinhar roteiro e notas. Trata-se do conceito central, não apenas de um efeito visual. Preservar os dois diagramas protegidos.

Atualização autorizada durante a execução: retirar **“O que esta avaliação não demonstra”** da seleção ENIAC compacta (origem47), preservando a tela na completa e as condições concretas nas notas/resultados. A compacta passará a34 telas. Redistribuir os28s planejados entre protocolo e métricas, sem aumentar o orçamento total.

1. Resolver a composição e a sequência a partir deste plano; preservar a completa e o interior dos dois diagramas gerais. Nova ordem é proposta, não mudança já aplicada.
2. Editar um pacote coerente: moldura/seleção, identificação da baseline, dataset/anotação, títulos e limpezas; atualizar roteiros nas mesmas alterações. Variantes compactas para cortes que não devem atingir a completa.
3. Aplicar `create-html-slides` e `write-scientific-text` ao conteúdo efetivamente alterado; conferir fontes/código, mecanismos, unidades e conexões. Não reabrir auditoria exaustiva nem recontar experimentos preservados.
4. Build/testes, navegador, notas e ordem; exportar os PDFs e inspecionar páginas alteradas. Conservar os exames demonstravelmente preservados. Recalcular o orçamento de fala, sem certificar12min antes de ensaio real.
   Entrega explicitamente reafirmada pelo usuário: **PDF final da versão ENIAC**, correspondente à última versão HTML, sem cortes nem sobreposições.
5. Commit/push por pacote, com checkpoints de rascunho quando necessários e andamento atualizado. Sem mudanças no artigo/dissertação para atender pedidos de slides.
6. **Última etapa solicitada:** escrever um novo roteiro oral de evento científico, sem limite de tempo, após estabilizar os slides. Seguir a sequência compacta final, conectar explicitamente cada passagem, explicar o necessário que não está na tela e conferir fluidez, coesão e fidelidade ao artigo/código. Salvar em `compacta/ROTEIRO-ORAL-SEM-LIMITE.md`, separado do roteiro de 12 minutos; não substituir silenciosamente a fala cronometrada nem as notas da tecla N. Aplicar as skills de slides e escrita científica ao novo texto e revisar o encadeamento inteiro.

Pedido literal: “Outra coisa: ao final de tudo escreve um novo roteiro como se fosse falado numa apresentacao oral de um evento como o ENIAC, mas nesse momento sem se preocupar com o tempo. Quero ver atraves do roteiro uma fluidez da fala com tudo conectado e coeso entre slides. Só vou sossegar quando tiver tudo coeso, coisas explicadas que nao esteja tao claras no slides, o fluxo de racicionicio bem feito. Poe isso ai pra nao esquecer”.

## Pedido original — preservado literalmente

```text
Segue novas demandas, após acabar essa ae:

No slide 15 da baseline é necessario dizer quais modelos usados de embedding e de outro la indexar. botar em algum lugar no diagrama ou no slide da baseline

Uma coisa que tava pnensando aqui foi no reposicionamento dos slides em outra ordem:: o slide atual 11 que é do diagrama do nosso fluxo geral, poderia vir dps de trbabalhos relacionados... ai dps dele vir a sequencia de slides relacionados a ontologia, graof, criacao do grafo, etc, ler do cadenro do sinapi, arvore de faores ate cegar a rdf, o do recorte avaliado,e dps vem os a partir de 'Da torneira aos quatro atributos' pq isso indica os dois fluxo do diagrama geral. O da parte de cima é a construcao do grafo, e o de baixo é o uso, tlgd? nao sei se daria ate pra destacar de alguma forma isso ou com slide intermediario ou ter em algum lugar esse destaque de que aquele slide faz parte de tal fluxo, consegue me entneder? fazz sentido? consegue planejar se fizer sentido?

 outra coisa, aquilo que é avaliado tem slide? é oatual 14?

sabe uma coisa que vc poderia ajustar de auste fino? tanto na dissertacao quanto no artigo a gente nos titulus os cap a gente deifne muito bem o que é cada coisa, ne? isso aqui é o cap da proosta, iss aqui é capitulo da avaliacao, do experimental, sei la so to falando por alto, vc me entende, nos slides até pra ficar algo mais palaavel tem frases de efeito, nao ta errado ,amas deveria ter tambem ede alguma orma esse coisa formal tbm, até pq é um evento cientifico e tbm pra eu nao me perder. Na ora que tiver apresentando eu saber entrar na parte que ala de avaliacao, agora vou alar dos resulados,etc..


no slide 16 precisamos destacar nos slides que sao projetos publicos etc... eu sei que ta no roteiro, mas quando o cara que ta olando o slide bater a cara ja teve tar claro. veja tbm uma melhora da organizacao desse slide,  diagramacao ... as imagens estão ok, é só layout msm, diagramacao.

nos slides ta claro a quantidade de dados anotados? isso ta claro mms?  que foi um especialista, autor com conecimento de dominio. so revisa e confirma.

nos slides de resultados revisa o titulo dos slides pra nao ficar algo muito abstrato. aqui é apenas pra vc analisar e SE VC acar que faz sentio ajuste( e ajuste fino), se vc ve ta ok, blz. deixa como ta


No atual slide 30, remove 'Representação explícita, uso operacional, evidência
Descrição de projeto
Serviços de referência
Representação: documentos, componentes, características e serviços conectados.

Método: opções do grafo + interpretação + consulta + seleção.

Evidência: Hit@3 maior e mais tokens nos seis pares avaliados.' vai ser so de agradecimento msm e o restante.

no slide 29 remove o bloco 'Propostas de continuidade, não capacidades já demonstradas.'

no slide 28, remove 'Comparação de sistemas completos, não ablação causal da ontologia.'

no 27 remove 'Tokens não são preço nem latência.'

'Subconjunto condicional, não efeito causal demonstrado.'

essas frases sao vagas dms


'Métricas de etapas, não um funil cumulativo homogêneo.' do 23

no atual slide 10 as setinhas entre blocos ta sobrendo blocos (eu tenho toc kkk) registra pra nao esquecer essas msm palavras pf,
```
