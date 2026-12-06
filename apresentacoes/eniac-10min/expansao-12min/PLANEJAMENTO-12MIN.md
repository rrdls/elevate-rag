# ENIAC — expansão da apresentação para 12 minutos

## Contrato

Acrescentar trabalhos relacionados à apresentação do artigo ENIAC, sem alterar nenhuma das onze imagens, falas, títulos ou conteúdos existentes. Não é revisão do capítulo de trabalhos relacionados da dissertação. Público: cientistas da computação, sem leitura prévia do artigo nem conhecimento presumido de Engenharia Civil. Português, mantendo a identidade Scientific Web Navy & Teal já aprovada.

Projeto existente: `20261015231124-eniac-sinapi-vers-o-replanejada-h53x`. Nenhuma recriação do deck, regeneração global ou atualização de modelo. A configuração local continua Codex, `gpt-6.1-sol`, esforço `high`.

## Decisão narrativa

Inserir duas telas após a atual tela 3, antes da ontologia. O público primeiro conhece o problema concreto; depois situa quatro trabalhos já citados no artigo; em seguida vê a representação e o método. Não abrir a apresentação com uma lista de referências.

1. **Textos de custos: classificar e estruturar.** Gatto e Sousa: duas contribuições com entradas e saídas inteligíveis. Fechar com o alvo específico do nosso estudo, códigos de serviços SINAPI.
2. **Grafos com modelos de linguagem: qual tarefa?** Boscariol e Iranmanesh: gestão de informações de ativos e consulta a modelos de edificações. Mostrar o recorte do nosso método e preparar a ontologia.

São exemplos selecionados entre as referências do artigo, não busca exaustiva, taxonomia da área ou afirmação de prioridade. Comparar tarefas e papel da representação; não comparar percentuais de experimentos diferentes. Não transformar ausência de relato em inexistência de capacidade. Distinguir a proposta metodológica de Boscariol de avaliação integral de toda a arquitetura.

## Orçamento e ordem

| Posição nova | Origem | Conteúdo | Tempo | Acumulado |
| --- | --- | --- | ---: | ---: |
| 1 | Original 1 | Título e autoria | 20 s | 0:20 |
| 2 | Original 2 | Da descrição ao serviço de referência | 45 s | 1:05 |
| 3 | Original 3 | O mesmo tubo, condições diferentes | 55 s | 2:00 |
| 4 | Nova A | Textos de custos: classificar e estruturar | 60 s | 3:00 |
| 5 | Nova B | Grafos com modelos de linguagem: qual tarefa? | 60 s | 4:00 |
| 6 | Original 4 | A ontologia organiza o que será consultado | 55 s | 4:55 |
| 7 | Original 5 | Da documentação ao grafo | 60 s | 5:55 |
| 8 | Original 6 | Um serviço concreto no grafo | 45 s | 6:40 |
| 9 | Original 7 | Como a descrição percorre o grafo | 70 s | 7:50 |
| 10 | Original 8 | Duas rotas, uma regra de acerto | 60 s | 8:50 |
| 11 | Original 9 | O resultado da comparação | 60 s | 9:50 |
| 12 | Original 10 | Contrapartida e alcance | 40 s | 10:30 |
| 13 | Original 11 | Contribuições e encerramento | 30 s | 11:00 |

Meta editorial: 660 segundos de fala + 60 segundos de margem = 720 segundos. Não equivale a ensaio humano cronometrado. Perguntas ficam fora desse orçamento.

As notas antigas conservam seus acumulados históricos para respeitar a proibição de alterações. O roteiro integrado de 12 minutos e esta tabela fornecerão os acumulados novos. Os contadores impressos nas imagens antigas também permanecerão como estavam; as telas novas terão a identificação do bloco, sem um contador conflitante.

## Direção de arte antes da produção

**Linguagem comum:** fundo branco/quase branco, título Inter muito grande navy com destaque teal, azul para sinais de processamento, linhas finas, respiro generoso. Afiliações e nome público do trabalho permanecem os existentes. Não introduzir o nome interno do código, logotipos, medalhas ou selos de superioridade.

**Nova A:** duas faixas horizontais com transformações concretas. À esquerda, pequenos documentos desenhados com linhas e campos; ao centro, operação com nome legível; à direita, estrutura de saída. Gatto: descrições → classificação/extração → árvore de três níveis e campos. Sousa: itens de contratação → rotulagem/ampliação sintética → conjunto para classificação multirrótulo. Não desenhar dados, nomes de categorias ou números como se fossem amostras publicadas. A ilustração é uma síntese autoral, explicitamente indicada. Faixa inferior teal: nosso alvo, descrição → códigos SINAPI, sem prometer um único código correto. Citação junto a cada afirmação e DOI curto recuperável no apoio bibliográfico.

**Nova B:** composição assimétrica, não outra lista de cartões. Dois antecedentes menores na parte superior, com documento/edificação, entidades conectadas e consulta. Um percurso próprio, maior, na parte inferior: descrição → opções/consultas no grafo → candidatos → códigos SINAPI. As setas indicam transformações de informação, não evolução histórica ou superioridade. Identificar Boscariol como proposta. Evitar a sigla IFC sem preparo: no slide, dizer modelos de edificações. Não antecipar TBox/ABox, RDF ou métricas que serão introduzidos nas telas antigas seguintes.

Nos dois slides, máximo de duas contribuições externas, com autores e ano legíveis. As falas explicam a relação com a tarefa, sem ler títulos bibliográficos inteiros. Usar os próprios slides existentes e as referências do piloto para conferir composição; preservar literalmente as onze imagens atuais.

## Fontes e validações

- Base de seleção: seção Related Work do artigo em `artefatos-artigo/template-latex/sbc-template.tex`.
- Confrontar as obras selecionadas em páginas e originais públicos do EC³; registrar os trechos consultados e o limite de cada alegação. O artigo não substitui a leitura das obras citadas.
- Conferir as afirmações próprias no artigo e no código de `src/chain_kg`, sem novas execuções experimentais ou mudanças de dados.
- Aplicar a skill científica ao texto novo, aos objetos novos e às conexões com as telas 3 e 4 antigas. Não transferir o gate antigo para a ampliação.
- Só gerar as duas telas novas após salvar este plano e o roteiro. Acrescentar e renderizar de modo localizado, sem fila de edição global.
- Verificar os hashes de imagens, notas e demais campos das onze páginas antes e depois de cada mutação; apenas índice e nome de arquivo podem mudar por inserção.
- Conferir renderização, referências, limites, posição e notas novas; inspecionar o aplicativo e exportar novos PDF/PPTX de 12 minutos. Preservar os arquivos de 10 minutos.
- Atualizar o andamento com o estado real; não confundir imagem bonita, checkpoint ou integridade estrutural com aprovação científica.

## Entregas previstas

Plano, texto das novas falas, roteiro integrado para estudo, fontes e revisão registradas, duas telas novas no projeto existente, PDF/PPTX com treze telas e comprovação de preservação das onze originais. Limites a declarar: inspeção em navegador Chromium independente se o Browser interno não estiver disponível; ensaio humano e teste no projetor continuam necessários.
