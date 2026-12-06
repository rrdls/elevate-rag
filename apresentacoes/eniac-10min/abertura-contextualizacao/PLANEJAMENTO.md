# Abertura contextual — planejamento anterior à execução

Pedido: acrescentar o contexto anterior ao atual segundo slide, sem cortar ou alterar o material existente e sem ajustar a duração nesta rodada.

## Diagnóstico e decisão

A capa apresenta a pesquisa. A tela seguinte já apresenta a associação entre uma descrição e um serviço SINAPI, com o tubo como exemplo. Falta uma ponte para o público de Computação que não conhece a orçamentação de obras.

Inserir **uma tela na posição 2**, intitulada **Do projeto ao orçamento**. Uma tela é suficiente para situar a tarefa; a tela atual 2 já define SINAPI e apresenta o exemplo. Não antecipar a ontologia, a implementação, os resultados nem uma nova explicação do tubo.

## Encadeamento e roteiro

1. Capa preservada: apresentar autores e tema.
2. Nova contextualização: situar projeto, serviços, quantidades, custos e planilha; delimitar a associação investigada.
3. Antiga tela 2, preservada: apresentar SINAPI e acompanhar a associação no exemplo do tubo.
4. Antiga tela 3 e restante da apresentação, preservados: distinguir condições técnicas e desenvolver os trabalhos relacionados, a representação, o método e a avaliação.

O texto integral da nova fala e a cópia visível ficam em `NOVA-ABERTURA.md`, antes da geração da imagem. Depois da inserção, gerar um roteiro integral de 14 telas a partir das notas nativas, preservando literalmente as falas anteriores. As chamadas bibliográficas são apoio para estudo; não precisam ser pronunciadas.

## Design planejado

Manter o sistema aprovado Renato Scientific Web: fundo branco, título Inter grande em navy e teal, linha fina de cabeçalho, espaço em branco e ilustrações técnicas reconhecíveis. Não substituir o domínio por pequenos ícones genéricos.

Composição: um percurso horizontal com quatro zonas. À esquerda, um desenho arquitetônico didático de edificação em uma prancha. Em seguida, uma relação ilustrada de serviços e quantidades. Depois, um documento de custos de referência. À direita, uma planilha esquemática, sem números, preços ou dados inventados. As setas representam uma visão simplificada de organização do orçamento, não uma execução automática, uma sequência completa de precificação ou uma cópia do fluxograma do TCU.

Uma faixa teal inferior destaca o recorte: descrição → serviço de referência. A associação não deve ser desenhada como extração de quantidades, cálculo de preços ou automação do orçamento inteiro. Incluir a ressalva explícita. O próximo slide continua responsável pelo exemplo concreto e pela definição de SINAPI.

O diagrama será uma síntese visual autoral baseada no manual do TCU, com crédito visível; não reproduzir a figura original. O título é um rótulo editorial, não uma alegação de execução. Manter legíveis as citações e a condição de esquema simplificado. Não adicionar contador de páginas nem afirmação de duração.

## Fontes e limites

Conferir no original TCU de 2014 as definições de custo unitário, estrutura da planilha e processo de orçamentação. Seu uso é conceitual, não uma afirmação sobre legislação vigente. Uma fonte institucional é proporcional a esse contexto localizado; não alegar consenso, estatística do setor ou benefício econômico.

Conferir o escopo próprio no artigo, no código `src/chain_kg/pipeline.py` e nas notas atuais. A introdução da dissertação orienta a ordem de contextualização, mas não acrescenta resultados à apresentação do artigo. Não alterar dissertação, artigo, dados ou código do método.

## Execução e critérios de entrega

- Capturar os hashes de imagem, nota e conteúdo das 13 páginas antes da inserção, além das entregas históricas.
- Inserir apenas a página 2. Remapear as instruções visuais por posição e gerar somente a imagem nova; nenhuma regeneração global.
- Aplicar a skill científica ao texto e ao diagrama efetivamente renderizado, incluindo as duas fronteiras da inserção. Manter `ANDAMENTO.md` derivado do registro canônico.
- Conferir a imagem em tamanho legível e a sequência capa → abertura → exemplo no aplicativo. Declarar a indisponibilidade do Browser interno se ela persistir; verificar também em Chromium independente.
- Confirmar, após cada mutação e na entrega, que as 13 imagens, notas e demais campos preservados continuam idênticos, exceto índices e nomes dos PNGs.
- Exportar a versão exata revisada em PDF e PPTX; conferir 14 páginas, imagens e notas integrais. Preservar as entregas anteriores.
- Atualizar o ponteiro da versão vigente e o roteiro para estudo. A duração fica **não reequilibrada, por pedido do usuário**; os tempos históricos das notas preservadas não passam a representar os acumulados atuais.
- Conferir o pacote, fazer commit e push na branch acordada e verificar a presença do commit no remoto.
