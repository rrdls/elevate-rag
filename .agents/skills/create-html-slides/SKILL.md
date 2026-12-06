---
name: create-html-slides
description: Criar ou revisar apresentações HTML com React, Tailwind e SVG, identidade visual científica navy/teal, roteiro separado e exportação PDF widescreen. Use para slides web deste projeto, não para sites comuns ou operações no plugin Codex Slides.
---

# Slides HTML científicos

Para avais técnicos reservados ao usuário neste projeto, aplicar a [política de aval delegado ao Sol high](../AVAL-DELEGADO.md), preservando critérios, evidências e o registro de revisão por IA.

Produzir slides web com composição controlada e PDF da mesma versão. O ponto de partida reutilizável deste projeto é `apresentacoes/eniac-html/`, relativo à raiz Git. Não depender do plugin Codex Slides ou de seus processos para executar o resultado.

## Antes de implementar

- Registrar escopo, público, duração, fontes autorizadas, sequência, idioma e design de referência. Preservar roteiro e dados; distinguir migração visual de reescrita. Não prometer duração sem ensaio.
- Ler [design-system.md](references/design-system.md) ao criar/revisar composição e [runtime-and-export.md](references/runtime-and-export.md) ao configurar, operar ou exportar. Essas regras definem o template; não inventar um novo tema por slide.
- Em escrita/revisão científica, usar também a skill local `write-scientific-text`, inclusive para legendas e semântica de diagramas. Não transformar conformidade visual em aprovação científica. Uma migração literal conserva o estatuto e as pendências da fonte.
- Trabalhar em pasta separada e salvar planejamento antes da execução. Manter andamento por pacotes com evidências. Não sobrescrever a entrega anterior nem incluir mudanças alheias em Git.

## Produção

Separar dados/textos/notas da composição. Compartilhar moldura, tokens, ícones e primitivas de diagrama; permitir layouts próprios quando o argumento pede. Não reduzir toda explicação a três cartões idênticos.

Reconstruir desenhos de domínio com SVG/HTML/CSS quando forem mais precisos que bitmaps. O usuário valoriza tubos, cortes de edificação e documentação reconhecíveis, não apenas pictogramas genéricos. Não usar uma imagem do slide inteiro como suposta implementação HTML. Bitmaps só para material que realmente os exige, como retratos/documentos; preservar origem e direitos.

Para cada geração ou edição de imagem raster por IA, delegar a direção visual e a chamada à ferramenta de imagem a um agente **gpt-6.1-sol** com **reasoning_effort=high**. Sol high conduz o trabalho e a ferramenta de imagem renderiza. Se a delegação estiver indisponível, registrar a limitação e preservar os ativos autorizados e os diagramas editáveis.

Desenhar relações antes dos adornos: direção de arestas, rótulos, entrada/estados/saída e a distinção entre relação armazenada e navegação. Não inventar etapas, predicados, dados ou execução real. Marcar exemplo didático como tal. Elementos externos exigem atribuição conforme o fluxo científico.

Marcas institucionais vêm dos arquivos oficiais; usar proporção/cores originais e área livre. Retrato vem da imagem autorizada do usuário, sem homônimos ou rosto gerado. Se houver bloqueio de acesso, avançar nas demais partes e pedir o arquivo necessário, sem esconder a pendência.

## Entrega e gate de formato

**Usar por padrão a revisão operacional por slide e por risco**, descrita em [review-protocol.md](references/review-protocol.md). Ler o [catálogo](references/review-criteria.json) como perguntas de qualidade, sem obrigar sua expansão em milhares de registros. Uma apresentação não é uma auditoria de dissertação. O registro exaustivo e seu gate continuam disponíveis somente quando solicitados ou justificados por risco concreto; não são pré-requisito automático de entrega.

Manter um único relatório conciso, com uma linha por slide: clareza/fluxo, fidelidade/fontes, números/mecanismos, visual e fala. Registrar achados localizados, reparos e ressalvas, não repetir o roteiro no relatório. O fechamento exige examinar todas as telas, sanar os problemas críticos e verificar o conjunto; não basta um parecer geral.

Executar build e testes do projeto. Conferir todas as telas e todas as páginas do PDF, não somente a capa. A referência visual orienta a avaliação; ausência de overflow sozinha não prova bom design.

Ao concluir todos os slides de uma série produzida por módulos, como o Elevate, fazer uma [revisão visual final da série](references/review-protocol.md#revisão-visual-final-da-série). Examinar todo o conjunto slide por slide e fazer uma segunda conferência localizada onde houver correções ou dúvida visual.

Verificar texto/fala, sequência, números, conectores e legendas; cortes/sobreposições; fonte carregada; imagens locais; teclado, início/fim e URL direta; uso sem rede externa; proporção e contagem do PDF; ausência de interface e notas na impressão. Verificar texto extraível e vetores, sem declarar todo PDF rasterizado como conteúdo nativo.

Após mudança da apresentação, reexportar o PDF e rever os elementos afetados e suas dependências. Reutilizar os exames comprovadamente preservados; uma mudança de ícone não reinicia a revisão científica da apresentação inteira. Mudança apenas no processo de revisão não exige nova renderização. Entregar URL funcionando, PDF, roteiro, instruções mínimas e limitações reais. Distinguir apresentação operacionalmente conferida, ressalvas e auditoria científica exaustiva; não chamar um gate antigo rejeitado de aprovado.

Usar `write-scientific-text` para prosa científica nova/alterada e para os exames científicos necessários, com escopo real e proporcional. Preservar citação por frase externa, suporte consultado, mecanismos claros e limites. Não transformar títulos de interface, cópias de legendas, notas e texto repetido do DOM em manuscritos independentes para reauditar a mesma afirmação. Fórmula e legenda contígua podem ser um único objeto semântico, conferido na renderização, sem fingir que uma citação está dentro da expressão. Não alterar o processo da dissertação ao simplificar o dos slides.

**Controle de custo:** não criar um novo integrador, script de testes, manifesto ou cadeia de hashes por lote de revisão. Preferir os testes existentes e um relatório com referências aos artefatos atuais. Só acrescentar automação quando ela resolve um risco material ainda não coberto ou será realmente reutilizada. Não recontar experimentos já conferidos sem mudança em dados, métricas ou alegações; transcrição publicada não é alegação de reprodução independente.

Para trabalho extenso, usar revisor independente quando disponível/autorizado, com escopo e arquivos específicos; o coordenador resolve os achados e faz a conferência do conjunto.

Com autorização e disponibilidade reais, dividir tarefas completas entre até três revisores: visual; fidelidade científica/números/método; roteiro/cobertura/transições. O coordenador cuida da edição e integração, sem duplicar o trabalho dos revisores. Cada agente recebe público, arquivos atuais, fronteiras, imagens e proibições; devolve achados por slide, gravidade, evidência e reparo, não outra infraestrutura de auditoria. Revisores não sobrescrevem produção ou registro central. Registrar limites de independência. Erro de quota não é espera ativa: não recriar agentes para contorná-lo; aproveitar os pareceres recebidos e continuar localmente, informando a limitação.

## Salvamento periódico obrigatório

Com autorização vigente e branch/remoto definidos, **fazer commit e push ao concluir cada pacote coerente; durante trabalho ativo com alterações pendentes, não deixar passar mais de 15 minutos sem salvar um checkpoint recuperável**. Não esperar terminar a apresentação, um capítulo de revisão ou todos os gates para proteger o trabalho. Não criar commits vazios quando não houver alteração.

Se o pacote ainda estiver em revisão ou com testes em execução/falhando, identificar o checkpoint como **rascunho**, registrar o estado real e as pendências, sem simular aprovação. Separar produção, evidências e atualizações de skill em pacotes compreensíveis; incluir os arquivos necessários à recuperação, sem staging indiscriminado de alterações alheias, credenciais ou temporários irrelevantes.

Conferir o diff e as verificações pertinentes, enviar à branch acordada e confirmar que o commit está no remoto (hash exato ou ancestralidade demonstrada após avanço concorrente). Registrar hash, envio e pendências no andamento. Se o push falhar, preservar o commit local, comunicar a falha e tentar novamente de forma segura, sem force-push ou reescrever trabalho alheio. Essa regra orienta a execução ativa; não promete salvamento automático em segundo plano.

Registrar o envio no próximo checkpoint normal. Não criar um ciclo de commits adicionais só para registrar o commit anterior; preservar o salvamento periódico sem multiplicar pacotes administrativos.
