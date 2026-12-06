# Histórico — auditoria exaustiva do piloto HTML ENIAC

Snapshot preservado após o pedido do autor para simplificar as verificações em 18/10/2026. Este arquivo não é o painel ativo. Consultar [ANDAMENTO.md](ANDAMENTO.md) e o [fechamento operacional](planejamento/FECHAMENTO-APRESENTACAO.md). Estados e gates antigos não foram convertidos em aprovação.

Checkpoint: **18/10/2026 UTC**. Estado: **rascunho em revisão**, não entrega aprovada.

Prévia local: http://127.0.0.1:4312/. Roteiro: [ROTEIRO-MESTRE.md](planejamento/ROTEIRO-MESTRE.md). PDF: [exportacao-draft.pdf](validacao/exportacao-draft.pdf). A revisão científica detalhada está em [seu painel gerado](validacao/cientifica/ANDAMENTO.md).

## Agora

**Versão atual: v10, 46 slides.** Pedido pontual da tela 14 concluído: cinco ícones Lucide de 24 px na linha dos números 01–05, sem mudar texto, fala, ordem ou tamanho das fontes. Coordenador abriu web/PDF 14; **56 testes de runtime e cinco discriminadores locais passaram**. Somente as duas imagens da tela 14 mudaram; as outras **90 são idênticas por bytes**. PDF diagnóstico atual: `f07b6c0db05497ee6a4b88d1380f47572173ce0ea228be4101ce217c4bd2190e`, 46 páginas widescreen. [Exame e decisão](planejamento/ICONE-CONSTRUCAO-SLIDE14.md), [regressão](validacao/regressao-icones-construcao-v10.json).

**Foco atual:** retomar a revisão integral da completa. A inspeção das 22 imagens de contexto/ontologia foi [preservada sem aplicação dos 66 pares](planejamento/reconciliacao-visual-estaveis-v9/REEXAME.md). Os pareceres anteriores continuam disponíveis; precisam de correspondência explícita com os novos recibos, sem recomeçar a análise do conteúdo nem perder pendências. O ajuste ornamental não alterou sequer os bytes do material textual científico composto. **A compacta continua fora da sequência.**

**Pacote concluído:** [reconciliação de 231 registros v9→v10](planejamento/reconciliacao-pareceres-v10/aplicacao.json), com 230 resolvidos e C04/15 UNKNOWN informado preservado. Foram refeitos T01/T03 nas 46 páginas e 2.538 nós de texto; fontes e correspondências revalidadas. Os 326 objetos fora do pacote ficaram literalmente intactos, inclusive V05/14. Dez testes/discriminadores locais e 20 oficiais passaram. [Reexame e limites](planejamento/reconciliacao-pareceres-v10/REEXAME.md). Próximo pacote: integrar o pente-fino visual dos corpos estáveis já inspecionados.

**Lote visual integrado:** [66 verificações das telas 3–6, 8–13 e 16](planejamento/reconciliacao-visual-estaveis-v10/aplicacao.json), com 22 comparações de corpo por pixels, tamanhos efetivos/contraste/exceções localizadas, 11 testes e preservação literal dos outros 491 objetos. Registro legado: 274 PASS/23 NA/260 UNKNOWN. Sem alteração da produção. A pedido do autor, a próxima ação é simplificar a skill e adotar fechamento proporcional ao risco, sem continuar a multiplicação dos registros exaustivos.

Os parágrafos seguintes preservam o histórico da produção v9 e anteriores; seus hashes/contagens não aprovam automaticamente a v10.

**Versão anterior v9, com 46 slides.** A tela 15 passou a usar ilustrações vetoriais específicas: lavatório/torneira/tubulação para INHI e quadro/eletrodutos/tomada/luminária para INEL. O coordenador abriu as duas imagens. Passaram build, **54 testes**, navegador com 46 telas/falas e comparação tela/impressão sem diferenças materiais acima do orçamento definido. Somente os dois PNGs da tela 15 mudaram: os outros 90 permaneceram idênticos por bytes. Roteiro, deck e resultados não mudaram. [Reexame e limites](planejamento/revisao-ilustracoes-inhi-inel-v1.md), [regressão](validacao/regressao-ilustracoes-v9.json). PDF diagnóstico daquela versão: 46 páginas, SHA-256 `7b65c43f5c63797b355c031a538c65adf0be1376e398fc5800a0c90bfca024d7`.

**Histórico v9:** integrados início/ontologia/fechamento: **54 pares examinados, 42 PASS/11 NA/1 UNKNOWN**. Foram abertas 36 imagens e lidas as 18 falas; 33 pares tiveram correspondência literal demonstrada e 21 receberam novos motivos localizados. Os outros 503 objetos foram preservados literalmente. Oito testes locais e a regressão conjunta de 23 testes passaram. [Exame por tela](planejamento/reconciliacao-semantica-inicio-fecho-v9/REEXAME.md), [aplicação e limites](planejamento/reconciliacao-semantica-inicio-fecho-v9/aplicacao.json). C02/C03/C04 foram examinados nas 46 telas da v9; a única pendência nesse subconjunto é C04/15. Reconciliação para v10 ainda necessária, sem apagar esses exames.

Estado anterior preservado:

**Versão v8 (anterior), com 46 slides.** Pedido de evento/contatos implementado: logo BRACIS 2026 original no canto inferior direito da capa; nome completo do ENIAC no cabeçalho; LinkedIn clicável na tela 2; QR vetorial e link do repositório declarado no artigo na tela 41; repetição idêntica da capa na tela 42, antes das referências 43–46. As duas capas são iguais por bytes tanto no navegador como nos rasters PDF. O QR foi decodificado independentemente nas duas mídias. Conteúdo/build, **52 testes** e percurso das 46 telas/falas passaram, sem cortes ou colisões detectados. PDF diagnóstico de 46 páginas atualizado. [Plano e escopo](planejamento/AJUSTES-EVENTO-CONTATOS.md), [proveniência dos recursos](validacao/assets-evento-2026.json) e [verificações localizadas](validacao/evento-contatos-v2.json).

**Retomada da revisão integral:** a proposta delimitada da v7 foi preservada em [reconciliacao-visual-v7](planejamento/reconciliacao-visual-v7/correspondencia.json), sem aplicação ao canônico: 335 pares correspondentes e 25 que exigem reexame, com nove testes de reconciliação/preservação passando. Ela é histórica da v7 e precisa de reconciliação com a v8. O novo material científico foi capturado e o registro retomado com histórico/fila preservados; as decisões não foram transferidas automaticamente.

Os reparos científicos anteriores permanecem: crédito da glosa híbrida 7, ajustes declarados na fala 14, origem/aceitabilidade na legenda 28 e título organizacional 31. A v7 e seu [reexame delimitado](planejamento/revisao-reparos-atribuicao-v7.md) estão preservados no histórico. Os gates integrais continuam abertos.

O pacote planejado de reparos foi implementado e renderizado: capa com papéis nomeados; fala 17 separando a decisão publicada do código atual; opções 19 identificadas como amostra; azul de destaque 32/33 mais escuro; referência 45 com data da versão consultada. Os números e resultados da pesquisa não foram alterados.

Os pareceres v5 foram fechados e preservados: 34 PASS/1 FAIL em 35 pares visuais dos cinco reparos e 31 PASS/2 FAIL/9 NA em 42 pares semânticos das telas 32–45. O coordenador leu ambos e conferiu 711 vínculos de hash, sem divergências. Seus achados de margem e token foram implementados na v6, sem reescrever os pareceres anteriores. A margem medida agora termina em x=1537,9844 na tela e x=1537,9297 na impressão normalizada, antes do limite 1544; fonte mantida em 24 px. A definição/contagem é reexaminada junto às conexões 35→36→37 e 36→41.

## Verificações executadas neste pacote

- **Pedido atual v8:** 52 testes passaram, conteúdo/build e navegador com 46 telas/falas. PDF diagnóstico SHA-256 `4c9a8cb042bb13486fdcf551b74545078752c314e0c3e848fce6839c6bbb3f06`, 46 páginas. Comparação tela/impressão sem divergência material acima do orçamento, com 1.323 diagnósticos menores preservados. Capas 1/42 iguais por bytes nas duas mídias; QR de 41 decodificado como o endereço declarado no artigo.
- **Preservação v7→v8:** 42 slides mantêm todos os campos de conteúdo/fala; 84 comparações do corpo y=76..831 são pixel a pixel iguais. A comparação ampla também conservou 42 pequenos diagnósticos no separador do cabeçalho web (x=179..191, y=31..43), decorrentes da segmentação do texto; eles não foram escondidos como igualdade da imagem inteira. Os rodapés mudaram legitimamente de total/índice. As oito imagens das telas 1/2/41/42 foram abertas pelo coordenador em ambas as mídias.

Os itens seguintes documentam o pacote anterior v7, não os recibos atuais:

- **49 testes passaram**, sem falhas ou testes ignorados. Os quatro novos discriminadores falharam antes dos reparos nos quatro pontos esperados; os testes anteriores foram preservados. Não são prova semântica por regex. [Log](validacao/testes-unitarios.txt).
- Conteúdo compilado, build executado e navegador percorrido nas 45 telas com 45 falas: nenhum layout pendente, corte detectado ou colisão entre objetos textuais independentes. Os diagnósticos de linhas de título permanecem discriminados, não ocultados. [Recibo](validacao/navegador.json).
- **PDF diagnóstico de 45 páginas widescreen**, texto extraível e vetores: SHA-256 `9b83bb3454277571321a7b61777aaddc10ea856370499f4b2e5828d46f0d53b1`. [Exportação](validacao/exportacao-pdf.json). A entrega definitiva por script é o objetivo posterior solicitado, não encerrado por este rascunho.
- Comparação tela/impressão: 45 telas, nenhuma divergência acima do orçamento geométrico definido; 1.213 diagnósticos menores localizados. Não é equivalência pixel a pixel. [Recibo](validacao/comparacao-screen-print.json).
- Comparação byte a byte com `731f929aa4b5a2fd6de620ed48415c33842d5254`: 84 dos 90 PNGs idênticos; mudaram somente as telas7/28/31 nas duas mídias. O coordenador reabriu as seis imagens atuais. A fala14 mudou independentemente. [Recibo](planejamento/regressao-atribuicao-v7.json).
- Rechecagem independente de contraste 32/33: azul HTML `#1D4ED8` sobre `#E7F1F1` = 5,8240505:1 nas duas mídias; os rótulos SVG mantidos passam com 4,6551102:1. As imagens dessas telas não mudaram nesta rodada. Capa/bibliografia atuais tiveram 16 PASS locais em oito critérios por tela, sem aprovação dos critérios científicos ou do conjunto.

## Revisão e pendências reais

**Registro atual v10:** [inventário v7](validacao/slides-inventory-v7.json), 46 telas/557 pares/217 fontes: **208 PASS, 23 NA e 326 UNKNOWN**. Os 231 registros v9→v10 foram reconciliados com origem/dados/fontes conferidos, T01/T03 novamente calculados e novo exame semântico da tela 14. V05/14 permaneceu intacto. O gate tem 1.395 vínculos de evidência e rejeita somente a revisão ainda incompleta, sem erro de hash/cobertura. Restam 274 pares visuais, 46 C01, cinco critérios de conjunto e C04/15 informado. Os pareceres históricos estão preservados; não houve substituição da pendência quantitativa por NA, nem aprovação de F21/ciência integral por consequência.

**Visual/semântica dos slides:** o [inventário v6](validacao/slides-inventory-v6.json) corresponde à produção/captura v9: **46 telas, 557 critérios, 217 arquivos conferidos**. O registro tem **207 PASS, 23 NA e 327 UNKNOWN**. Os 138 pares C02/C03/C04 foram examinados: 114 PASS, 23 NA e C04/15 UNKNOWN com evidência/motivo atualizados. Restam também 275 pares visuais, 46 C01 e cinco critérios de conjunto ainda sem exame registrado no canônico. Os FAIL históricos de capa/classe/opções/token só foram superados por rechecagens efetivas e novos exames atuais; C03/15 foi reexaminado para as conexões físicas dos desenhos novos, sem copiar o NA antigo. Regressão conjunta de 23 testes e 20 oficiais passou; gate integral rejeitado por essas pendências, sem divergência de hash ou cobertura. [Início/ontologia/fechamento](planejamento/reconciliacao-semantica-inicio-fecho-v9/aplicacao.json), [resultados/referências](planejamento/reconciliacao-semantica-resultados-v9/aplicacao.json), [metodologia/avaliação](planejamento/reconciliacao-semantica-metodo-v9/aplicacao.json). Não é aprovação de C01/F21 ou da ciência integral.

Os demais PASS são T01/T03 nas 46 telas e novo V05/15. T01 relê as 46 páginas do PDF real e os 92 PNGs, conferindo dimensões, rotação, ordem/títulos e correspondência de layout no orçamento declarado; cinco testes/discriminadores passaram. [Prova geométrica](planejamento/verificacao-geometria-v1.json) e [integração T01](planejamento/integracao-t01-v9.json). T03 confronta os papéis das fontes em **2.538 nós de texto**, imagens locais e fontes PDF embutidas; quatro testes passaram. [Fontes/recursos](planejamento/verificacao-fontes-locais-v2.json), [integração T03](planejamento/integracao-t03-v9.json). Cada uma dessas duas aplicações preservou literalmente os outros 511 objetos; C04/15 continua UNKNOWN. [Exame V05/15](planejamento/integracao-v05-15-v9.json). A inicialização está preservada em `158b57411`. Falta integrar os demais pareceres, reexaminando as partes alteradas; os registros históricos não aprovam a versão atual por troca de hashes.

**Científica:** captura composta v10 atual, com 3.602 unidades e retomada preservando fontes, fila e oito snapshots históricos; nenhum erro automático de extração/segmentação. O material textual é byte a byte igual ao v9. Contrato e rascunho mecânico foram reconferidos por checkpoint; a fila atual e as oito filas históricas estão vazias e foram reconciliadas administrativamente, sem promoção científica: **43.902 UNKNOWN**. A pendência QT-GRAFO-01 continua no parecer próprio. Os 74 juízos locais de 24/25 permanecem preservados no [recibo histórico v7](planejamento/reconciliacao-cientifica-24-25-v7.json), não perdidos nem automaticamente aprovados. Falta reconciliá-los e integrar os demais pareceres; revisão inicial integral, fontes e revisão final continuam abertas. Gate atual executado, rejeitado por revisão incompleta.

**Quantitativos do grafo:** recontagem histórica reproduziu 3.174 serviços/35 documentos/307 grupos. Os 133 tipos/1.227 valores publicados têm uma hipótese aritmética compatível ao incluir a relação de grupo funcional e seus 12 recursos, mas a convenção original não foi comprovada. Não alterei os números publicados. [Reconciliação delimitada](planejamento/reconciliacao-quantitativos-grafo-v1.md).

Pendência metodológica **QT-GRAFO-01**: perguntei ao autor se preservou a consulta/script dos dois últimos totais. A eventual resposta será registrada antes de encerrar essa pendência. As outras revisões continuam; isso não é um pedido de baixar artigos.

**Bibliografia:** 15 identidades localizadas, 12 exames delimitados de estado/versão e três UNKNOWN de avisos remotos (IBGE/CAIXA/ACM). Os originais já estão disponíveis: nenhum download foi solicitado ao usuário. Os avisos de errata Manning/RDF foram confrontados com os trechos efetivamente usados: não identifiquei reparo exigido por esses avisos nesse escopo, sem alegar ausência universal de correções nem aprovar F21 por consequência. [Exame delimitado](planejamento/impacto-erratas-usadas-v1.md). A data FastEmbed foi corrigida sem alegar qual dependência estava instalada historicamente.

**Técnica:** a verificação independente do checkpoint 6ddaa2c4 passou em instalação limpa; a suíte atual de 54 testes, build, navegador e PDF passou localmente. Ainda é necessário reconciliar o parecer independente com a versão final entregue. Os agentes interrompidos não foram reiniciados para contornar o limite de uso; a conferência restante está com o coordenador.

O painel científico genérico não reconhece o formato Node do log nem o esquema nativo do recibo de exportação HTML. Isso é limite da sua apresentação de evidências, não falha constatada desses testes/PDF; os recibos específicos acima são a fonte técnica. Não transformar essa limitação em aprovação científica.

## Próximos pacotes

1. Reconciliar o parecer histórico23–45 com o material atual. Sua integridade foi conferida:813 unidades,869 proposições/links,71 fontes,48 passagens e45 vínculos adicionais de imagens/metadados;11 testes passaram. A [corrigenda explícita](planejamento/corrigenda-atribuicao-23-45-v1.json) corrige a leitura c=10/60 sem alterar o histórico ou promover estados. [Recibo principal](planejamento/verificacao-parecer-23-45-v1.json) e [vínculos adicionais](planejamento/verificacao-parecer-23-45-arquivos-adicionais-v1.json). Falta a integração científica/semântica; integridade não aprova o conteúdo.
2. Reconciliar os juízos demonstravelmente correspondentes com os inventários atuais; registrar os critérios que ainda exigem exame, sem aprovar por igualdade de ID.
3. Concluir atribuições, fontes, conceitos e conexões do conjunto, incluindo as pendências históricas; reconciliar somente os juízos cuja correspondência for demonstrada.
4. Aplicar os gates visual e científico da versão atual, com todos os critérios e evidências exigidos. Não declarar aprovação enquanto houver FAIL/UNKNOWN.
5. Commit/push seletivo por pacote, com remoto verificado, preservando as outras frentes.

**Depois de concluir este objetivo:** executar o [objetivo separado de PDF definitivo por script](planejamento/ROADMAP-POS-APRESENTACAO.md), já solicitado. O PDF diagnóstico atual não encerra essa entrega posterior. **A versão compacta foi retirada da sequência automática pelo autor; aguardar nova conversa depois de concluir a completa.** Não iniciar sua análise, página, roteiro ou execução agora nem ao finalizar automaticamente o objetivo atual.

Frentes atuais: coordenador retoma a reconciliação após o ajuste pontual dos ícones 14. Atribuição 1–22 e rechecagem C02/17 recebidas; parecer 23–45 parcial preservado com pós-validação e corrigenda do coordenador. [Estado recebido e limites históricos](planejamento/retomada-pareceres-interrompidos-v1.md). A produção/captura atual é v10; versões e exames anteriores preservados. Os agentes encerrados por limite de uso não estão ativos. A compacta aguarda nova conversa. Os gates integrais continuam abertos.

## Limites e preservação

Sem duração validada, novo experimento, promessa de perfeição, aprovação integral ou alteração do artigo/dissertação/dados da pesquisa. O roteiro permanece próprio para estudo, separado do material composto de auditoria. Este Markdown é um snapshot; não promete atualização autônoma.

**Salvamento incremental:** a skill `create-html-slides` agora exige commit/push por pacote e checkpoint recuperável em até15 minutos de trabalho ativo com alterações pendentes. Rascunhos devem indicar testes/revisões ainda abertos; envio seletivo e remoto verificado continuam obrigatórios. A alteração foi validada pelo verificador oficial de skill em ambiente isolado e pelos20 testes do gate HTML. Não houve alteração de slides, catálogo de critérios ou runtime neste pacote.

## Envios verificados

- `d4cc3fb874d0ebeed915c40310b9f05556b545a0` — reconciliação de 231 registros v9→v10, 230 resolvidos e C04/15 UNKNOWN informado; T01/T03 refeitos nas 46 páginas/2.538 nós, dez discriminadores locais e 20 oficiais. Outros 326 objetos preservados literalmente. Push concluído e hash remoto exato confirmado em 18/10/2026 UTC. Sem alteração da produção ou aprovação integral; revisão visual/científica continua.

- `7572afd0cf6c1f1d8ba540f8dcf061b279567c84` — ícones discretos da tela 14, 56 testes de runtime/cinco locais/20 oficiais, PDF e captura v10. Outras 90 imagens e 45 corpos intactos; texto/falas/roteiro preservados. Push para `origin/mestrado` concluído e hash remoto exato confirmado em 18/10/2026 UTC. Exame V05/14 aplicado; pareceres anteriores preservados para reconciliação, sem aprovação integral.

- `6278a4389e2d92c87d9fc919eb324307d4732f56` — início/ontologia/fechamento: 54 pares examinados, 53 resolvidos e C04/15 UNKNOWN com diagnóstico atualizado; 36 imagens atuais, 18 falas, oito testes locais, regressão de 23 testes e 20 oficiais. Outros 503 objetos preservados literalmente. Push concluído e hash remoto exato confirmado em 18/10/2026 UTC. Sem alteração da produção ou números publicados; revisão integral aberta.

- `7c08f5d3c7c76981114be677648e8303debd526e` — 45 pares C02/C03/C04 de metodologia/avaliação, 42 PASS/3 NA, 30 imagens atuais e 15 falas examinadas, oito testes locais e regressão conjunta de 15 testes, além dos 20 oficiais. Preservação literal dos outros 512 objetos. Push concluído e hash remoto exato confirmado em 18/10/2026 UTC. Sem alteração de produção, roteiro ou PDF; revisão integral aberta.

- `9ba9f0f62dcc48bbe87a15055911df99b85686df` — integração de 39 pares semânticos de resultados/referências, 30 PASS/9 NA, 26 imagens atuais abertas, sete testes locais e 20 oficiais, com preservação literal dos outros 518 julgamentos. Push concluído e hash remoto exato confirmado em 18/10/2026 UTC. Gate integral ainda aberto; sem alteração da produção, roteiro ou PDF neste pacote.

- `f203255733058905e808e42f0c60ce10db2d1f7f` — T01 nas 46 páginas reais e 92 PNGs, ordem/títulos e composição dentro do orçamento declarado; cinco testes e preservação literal dos outros 511 julgamentos. Push concluído e hash remoto exato confirmado em 18/10/2026 UTC. Sem aprovação de desenho ou ciência por consequência.

- `742127f5535e0538e3bbc197e1f6eae97e832c9b` — T03 nas 46 telas, 2.538 nós de texto, recursos e fontes PDF, quatro testes/discriminadores e preservação literal dos outros 511 julgamentos. Push concluído e hash remoto exato confirmado em 18/10/2026 UTC. Sem aprovação científica por consequência.

- `9f5cf3c9fe2cd6532f3d3dfb8cb704e4317589d5` — aplicação do novo V05/15 com quatro evidências e preservação literal dos outros 556 julgamentos, mantendo C04/15 UNKNOWN. Push concluído e hash remoto exato confirmado em 18/10/2026 UTC.

- `158b574114002bc29ce0b087d625127c41f06ed4` — inventário visual atual de 46 telas/557 critérios, contagem explícita, seis testes do gerador e 20 oficiais; inicialização sem aprovação herdada. Push concluído e hash remoto exato confirmado em 18/10/2026 UTC.

- `0fc584b9d69d66c817d81b5eafa8ecc5448a3f71` — ilustrações específicas INHI/INEL, 54 testes, PDF diagnóstico e captura v9, preservação de 90 de 92 imagens e retirada da compacta da sequência automática. Push concluído e hash remoto exato confirmado em 18/10/2026 UTC. Revisão integral retomada, sem aprovação global.

- `828c5419b22ce56b85561720658ac548adaf317e` — BRACIS/ENIAC por extenso, capas iguais, LinkedIn e QR/link do artigo; 52 testes, 46 telas/falas, PDF diagnóstico e decodificação independente nas duas mídias. Push concluído e hash remoto exato confirmado em 18/10/2026 UTC. A revisão científica integral continua aberta.

- `ccc941d8c4ee4b0b731989d1aa28b574844c1489` — inventário visual v5 correspondente à produção v7, inicialização com todos os 545 critérios UNKNOWN e recibos vinculados; quatro testes do gerador e 20 testes oficiais passaram. Push concluído e hash remoto exato confirmado em 18/10/2026 UTC. Não aprova nem transfere os pareceres anteriores.

- `90d52555167da6336290798b28e1f71204f41579` — pós-validação histórica do ledger23–45,116 vínculos de arquivos,813 unidades/869 proposições,11 testes e corrigenda c=10/60 sem alteração dos slides. Push concluído e hash remoto exato confirmado em18/10/2026 UTC. Não integra nem aprova os julgamentos científicos por consequência.

- `e0136f1d29ca29a0c95f53073fad1de5b128622d` — regra explícita na skill para checkpoints periódicos e commit/push por pacote, com validação oficial e20 testes HTML. Push concluído e hash remoto exato confirmado em18/10/2026 UTC. Sem alteração de conteúdo ou aprovação dos slides por consequência.

- `f8cba5ae2218e08ce0bb0b08da79a47e71e33f43` — reparos7/14/28/31,49 testes, PDF/captura v7, reexame localizado e roadmap posterior de PDF definitivo. Push para `origin/mestrado` concluído; presença confirmada por ancestralidade do remoto `c399b7248246f82f74f932f47ac607955c801474`, após avanço concorrente de outra frente. Não aprova os gates integrais nem encerra o pedido posterior do PDF final.

- `731f929aa4b5a2fd6de620ed48415c33842d5254` — preservação dos pareceres recebidos, estados interrompidos, corrigenda literal de âncora e roteiro histórico v6. Push para `origin/mestrado` concluído e hash remoto exato confirmado em18/10/2026 UTC. Não declara fechada a pós-validação pendente do parecer23–45.

- `05b5176765cc2ef4d1b845b66ac032b4205d332c` — correspondência delimitada e aplicação dos 74 julgamentos científicos locais de 24/25 na segmentação v6, com conferência do coordenador, 18 testes locais e 161 oficiais. Push para `origin/mestrado` concluído e hash remoto exato confirmado em 18/10/2026 UTC. F21 e revisão integral permanecem abertos.

- `e5b0e97bd7b7613ec8e16e15bbd514138b47f476` — integração dos 360 pares técnicos/visuais atuais, preservando os 185 C*/G*; verificação independente, discriminadores e exame delimitado das erratas usadas. Push para `origin/mestrado` concluído e hash remoto exato confirmado em18/10/2026 UTC. Não aprova a ciência ou a apresentação integral.

- `e4090be79a98ca9e885d3e3ea73ecb0914870776` — margem da capa, definição/contabilização de tokens, fonte primária, 45 testes e PDF v6 com rechecagens locais. Push para `origin/mestrado` concluído e hash remoto exato confirmado em 18/10/2026 UTC. A versão continua rascunho, com revisão integral em execução.

- `2845e49dfa1f10bac469dde3c2e6d9efff2ce1d8` — pacote de reparos v5, 44 testes, PDF e pareceres independentes com as pendências reais preservadas. Push para `origin/mestrado` concluído e hash remoto exato confirmado em 18/10/2026 UTC. Checkpoint de rascunho, não aprovação integral.

- `0f95b443e` — roteiro ampliado, planejamento e evidências; checkpoint de rascunho, não aprovação. Push para `origin/mestrado` confirmado por consulta ao remoto em 18/10/2026 UTC.
- `e7a7aa00d` — composições HTML/SVG, fontes estáticas de impressão, exportador, PDF técnico de 44 páginas, screenshots e testes; checkpoint DRAFT. Push para `origin/mestrado` confirmado pelo hash remoto completo em 18/10/2026 UTC. Faltam as correções e os gates finais descritos acima.
- `e1a91f543d8c82907aba719affd0a1c987e2f7f1` — orientações da skill para eixos ópticos, fallback e tamanho funcional dos avisos materiais. Validador oficial e 20 testes passaram; push para `origin/mestrado` confirmado por `git ls-remote` em 18/10/2026 UTC. Esse envio não contém nem aprova os slides em revisão.
- `918b1a27a566e0650c0431204f2c2953b66410fa` — checkpoint DRAFT das 45 telas, roteiro, 40 testes, PDF diagnóstico, comparação entre mídias e registros iniciais dos gates. Push para `origin/mestrado` concluído e presença confirmada por consulta ao remoto e teste de ancestralidade, após atualização concorrente de outra frente. Não inclui aprovação científica ou encerramento dos gates.
- `6ddaa2c4bcde9b6a28400db83a30dd9ebe19ef30` — reparos tipográficos de 11/14/16, captura científica versionada sem sobrescrita, 42 testes e PDF diagnóstico correspondente. Push para `origin/mestrado` concluído e hash remoto exato confirmado em 18/10/2026 UTC. Há uma verificação técnica independente desse checkpoint em cópia temporária; os gates integrais continuam pendentes.
- `d8c6ec4ecc9409be1c79d2fce098f067046fefad` — falas aprofundadas sobre representação densa e lexical, captura e registros científicos v4, inventário visual v2 e parecer técnico independente. Push para `origin/mestrado` concluído e hash remoto exato confirmado em 18/10/2026 UTC. Checkpoint de rascunho; não aprova os gates integrais.
- `29aa35ccac9eba6cf0d79368bfa8c9ef7815326d` — incorporação dos 180 julgamentos visuais previamente examinados, com razões, fontes atuais e recibo de reconciliação. Push para `origin/mestrado` concluído e hash remoto exato confirmado em 18/10/2026 UTC. Outros critérios continuaram abertos.
- `e26129f1228818b72eeff6f6d36cb321601a5421` — 45 exames T03 de fontes/imagens locais e papéis tipográficos, recibo por nó e três testes discriminadores. Push para `origin/mestrado` concluído e hash remoto exato confirmado em 18/10/2026 UTC. Não inclui aprovação de contraste, mérito científico ou revisão integral.
- `dba5fe4675ed0e3ff10231b5e2f9fa3ee82de836` — diagnóstico bibliográfico de 15 referências, 54 artefatos de consulta, três pendências remotas explícitas e recibo de recebimento técnico. Push para `origin/mestrado` concluído e hash remoto exato confirmado em 18/10/2026 UTC. Suporte científico e correção da entrada de versão ainda não foram aprovados por esse pacote.
- `80489cacdcaa0fc1ce10ba24ca38140fc54b8261` — integração delimitada dos 74 pares científicos de 24/25, fontes/testemunhos, testes e recibo do coordenador. Push para `origin/mestrado` concluído e hash remoto exato confirmado em 18/10/2026 UTC. Não é aprovação científica integral.
- `faaa777c65ffae2cf7e7a0be78013e6a6673b917` — plano dos reparos de capa, fala 17, amostra19, contraste 32/33 e referência 45, sem alterar fontes ainda congeladas. Push para `origin/mestrado` concluído e hash remoto exato confirmado em 18/10/2026 UTC.

- `c69a2528a4646ced51da366737c7978d31fd7006` — parecer visual completo localizado, com falhas e pendência da capa preservadas; envio verificado antes dos reparos.
- `ff728ee21cce3bb322dfa09a235768d71a60169c` — checkpoint dos pareceres independentes e estados anteriores aos reparos, com push e hash remoto exato verificados. Não aprova a versão corrigida.
