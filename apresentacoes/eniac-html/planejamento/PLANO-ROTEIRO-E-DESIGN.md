# Roteiro mestre e planejamento visual — ENIAC em HTML

## Decisão vigente

Planejar e implementar uma apresentação completa do artigo, **sem limite de tempo ou quantidade de slides nesta rodada**. A hipótese inicial de simplesmente migrar 14 telas mais apresentação pessoal foi substituída por pedido expresso do usuário. O roteiro anterior e o design aprovado continuam como referências, não como teto de conteúdo.

Público: cientistas da computação sem pressupor formação em Engenharia Civil. Idioma português, preservando o título original em inglês. Foto do perfil rrdls fornecida pelo próprio usuário; tela pessoal só informa vínculo de mestrando no PPGCC/UFSC e bolsa FAPESC.

## Princípio de cobertura

Artigo é a fonte de escopo/resultados. Dissertação e código detalham representações, mecanismos e fronteiras. Conceitos externos devem remeter às fontes primárias efetivamente consultadas, não apenas à dissertação. Não atribuir novos experimentos ao artigo e não apresentar regra de prompt como garantia programática.

O inventário independente está em `parecer-cobertura-artigo.md`; as fronteiras verificadas no código, em `parecer-mecanismos-codigo.md`. São diagnósticos, não aprovação do novo roteiro. As tabelas publicadas serão conferidas separadamente contra os registros preservados quando disponíveis.

## Sequência proposta antes da redação

45 telas na revisão do planejamento, ajustáveis por necessidade demonstrada, não por uma cota. A revisão acrescentou uma explicação própria de precisão, revocação e F1 antes dos diagnósticos por etapa. A primeira renderização bibliográfica reprovou a tela de sete referências por corte; ela foi dividida em trabalhos relacionados e representação, preservando o tamanho do texto e todas as entradas. A revisão dos mecanismos motivou separar cosseno/embeddings e ponderação lexical em duas telas com contas trabalhadas. Cada tela tem uma operação visual e uma função; referências ao final não substituem citações junto às afirmações.

| Tela | Mensagem / conteúdo a preparar | Composição e ilustração planejadas | Base de escopo |
| --- | --- | --- | --- |
| 01 | Título original e autoria | Capa editorial navy/teal, logos UFSC/INE/UC e assinatura documento→grafo→lista | Título/autoria |
| 02 | Apresentação de Renato | Retrato grande, nome, vínculo PPGCC/UFSC; logo FAPESC junto à bolsa | Pedido do autor |
| 03 | Do projeto ao orçamento | Prancha/edificação, serviços/quantidades, catálogo e planilha; destaque do recorte | Introdução; contexto TCU |
| 04 | Material não é serviço de catálogo | Tubo com bolsa vetorial; contraste objeto físico versus fornecimento/instalação | Introdução e exemplo |
| 05 | Condições diferentes, serviços diferentes | Corte com ramal/prumada/subcoletor e chamadas até os trechos-alvo | Exemplo condutor |
| 06 | Formular a associação como vinculação de entidades | Descrição concreta→entidades/códigos do catálogo; alternativas aceitáveis | Formulação |
| 07 | Pergunta e três contribuições | Pergunta em destaque; representação, método e avaliação em três eixos | Introdução |
| 08 | Trabalhos com textos de custos | Faixas tarefa→tipo de saída; extração/classificação/dados | Trabalhos relacionados |
| 09 | Grafos e LLMs: tarefa e papel do conhecimento | Consulta/gestão de ativos e recorte de vinculação; sem ranking entre estudos | Trabalhos relacionados |
| 10 | Duas camadas conectadas | Construção do KG acima, vinculação abaixo; KG alimenta opções desde o início | Figura e abordagem |
| 11 | Ontologia: esquema e relações | Grafo de tipos com nomes/direções reais; TBox versus asserções | Construção/modelo |
| 12 | Um serviço concreto: instância, recurso e literal | Serviço 89714, caderno, componente, dimensão, código literal | Construção/modelo |
| 13 | Ler o caminho ativo na documentação | Árvore adaptada com alternativas e ramo ativo destacado | Construção; detalhamento documental |
| 14 | Do caminho extraído ao RDF | Estados imagem→JSON→código/origem→curadoria/mapeamento→RDF; papéis humanos/automáticos delimitados | Construção; dissertação/código |
| 15 | Escopo do grafo publicado | Duas classes e cinco contagens; distinguir cadernos/componentes/atributos/valores | Abordagem, escopo |
| 16 | A unidade de entrada | Linha de planilha e concatenação; quantidade/unidade/proveniência fora da evidência de vinculação | Pipeline, preparação |
| 17 | Decidir com opções fornecidas pelo grafo | Contextos de classe/grupo/caderno, descrição presente em cada decisão | Etapas 1–3 |
| 18 | Família, originais e ramificações | TUBO→três originais; pares caderno/família, múltiplas rotas | Resolução de componentes |
| 19 | Extrair atributos por ramificação | Descrição→opções do ramo→pares; diferenciar instrução e limpeza efetiva | Extração; código |
| 20 | Consultar, pontuar, unir e cortar | Filtro estrutural versus score de coincidências; pequena tabela ilustrativa rotulada | Recuperação SPARQL |
| 21 | Selecionar entre candidatos não é garantir validade | Lista até k→modelo→até K; separar prompt, estrutura e pertencimento | Desambiguação; fronteiras |
| 22 | Acompanhar o exemplo completo | PVC de 100 mm atravessa as etapas, sem inventar execução observada | Exemplo publicado |
| 23 | O comparador indexa descrições e metadados | Serviço→texto vetorizado + metadados→índice; grafo como origem offline | Métodos comparados |
| 24 | Texto, embeddings e similaridade | Codificação dos textos, fórmula do cosseno, norma e cálculo sintético | Baseline; fundamentação |
| 25 | Busca lexical: dos termos aos pesos | Forma esparsa, parcela documental da dependência e exemplo de saturação; não presumir configuração histórica | Baseline; código primário FastEmbed |
| 26 | Combinar posições e selecionar | Duas listas→RRF→deduplicação/corte→seleção pelo modelo; núcleo de instruções comum, pós-controles distintos | Baseline; código/dependências |
| 27 | Da origem dos dados ao benchmark | Três projetos; 7 planilhas, 813→683→354 e códigos distintos | Dataset |
| 28 | O que é a referência anotada | Descrição→consulta/documentação→conferência do engenheiro→conjunto aceitável; nunca resposta automática como verdade | Gold standard e informação do autor |
| 29 | Protocolo de comparação | 2 estratégias×2 modelos×3 limites; k distinto de K; temperatura/reuso/saídas não resolvidas | Configuração |
| 30 | Disponibilidade do alvo versus acerto final | Exemplo de conjuntos mostra Candidate Recall e Hit@3; métricas de estágio diferenciadas | Métricas |
| 31 | Precisão, revocação e F1 | Dois conjuntos de pares e exemplo sintético com acerto, indevido e ausente | Definição e avaliador |
| 32 | Hit@3 nos seis pares | Barras exatas 0–100 em dois grupos; destaque da condição comparável | Tabela 1, parte final |
| 33 | Candidate Recall nos seis pares | Mesma escala/ordem para recuperação; diferença recuperar/selecionar explícita | Tabela 1, recuperação |
| 34 | Diagnóstico das primeiras decisões | Quatro etapas com métrica/universo, sem misturar F1 e Hit | Tabela 2, roteamento |
| 35 | Atributos e o subconjunto condicional | Dois F1 com denominadores distintos; significado do recorte, sem atribuição causal | Tabela 2, atributos |
| 36 | Chamadas e tokens: a contrapartida | Duas séries/modelos, tabela de todas as condições; não tratar tokens como preço/latência | Tabela 3 |
| 37 | Saídas vazias e alcance da observação | Contagens publicadas e detalhes adicionais identificados dos registros; distinguir vazio e erro | Discussão, no-answer |
| 38 | Localizar o primeiro descarte | Trace de etapas e alternativas; erros antes/na recuperação versus escolha final | Diagnóstico de erros |
| 39 | Limites do estudo | Recorte, referência assistida, exclusões, completude do grafo, sistemas completos | Limitações |
| 40 | Próximas investigações | Ampliar classes, normalização, documentos narrativos e pós-validação simbólica; propostas, não resultados | Trabalhos futuros |
| 41 | Responder à pergunta e fechar a contribuição | Retorno descrição→serviço; representação/método/evidência e contrapartida | Conclusão |
| 42 | Referências: contexto e vinculação | Entradas legíveis, links úteis; sem reproduzir toda a biblioteca da dissertação | Obras efetivamente usadas |
| 43 | Referências: trabalhos relacionados | Quatro estudos com identidade reconciliada e texto legível | Obras efetivamente usadas |
| 44 | Referências: representação | Três fontes de representação e desenvolvimento de ontologias | Obras efetivamente usadas |
| 45 | Referências: recuperação e suporte técnico | Fontes primárias, versões e material acessado | Obras efetivamente usadas |

## Diretrizes visuais e editoriais

Fundo branco, Inter, títulos navy e ênfases teal; azul reservado ao comparador/navegação. Canvas fixo 1600×900 com componentes e SVG compartilhados. Ícones Lucide com traço uniforme, sem substituir os desenhos civis. Recriar tubo e edificação em vetor com detalhes suficientes e contexto discreto. Não colocar mobiliário dentro do serviço-alvo como se integrasse a composição.

Não juntar de novo comparador, amostra, anotação, protocolo e métrica em uma tela. Fazer a referência anotada aparecer antes de avaliar acerto. Para cada mecanismo, fornecer exemplo/estado intermediário quando necessário; não transformar a apresentação em documentação de cada linha de código nem importar teorias sem papel no argumento.

O plano não prevê aula detalhada de Transformer ou HNSW, pois esses internos não são o argumento do artigo. Prevê explicar representação, opções, recuperação, fusão e validação na profundidade necessária para reconstruir o método e a comparação. Detalhes adicionais podem ficar na fala/referências sem poluir o canvas.

## Critérios e execução restante

1. Redigir o novo roteiro e texto de tela com fontes explícitas; criar matriz completa de cobertura.
2. Aplicar a skill científica ao material criado e suas conexões; conferir números e fronteiras com os revisores.
3. Implementar as composições planejadas; revisar a necessidade real de dividir/fundir telas, com justificativa registrada.
4. Executar testes e exportar PDF com uma página 16:9 por tela; inspecionar cada renderização.
5. Aplicar catálogo/gate de slides da skill, subagentes e integração do coordenador. Pendência bloqueia aprovação, não o andamento das partes independentes.

Nenhum roteiro novo ou slide completo é declarado aprovado por este planejamento. A quantidade final será congelada na matriz antes do gate integral.
