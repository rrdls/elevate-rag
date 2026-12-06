# Revisão independente dos reparos visuais — v1

Revisor: /root/html_skill_review_gate. Foram abertas individualmente as cinco screenshots e os cinco rasters PDF atuais das telas 1, 19, 32, 33 e 45. PDF SHA256 982ae018cd7d7e93fa883018af59e4fc889ab49ab9b4971bf868287acf3c7c3a. Inventário v3 SHA256 3e63496ae698473efcd0cd3d9d7223e8037e8060edd883484455e7779f23fb26.

## Resultado

34 PASS locais e 1 FAIL em 35 pares. Não é aprovação integral.

O motivo da capa agora nomeia Descrição → LLM + grafo → Serviços SINAPI; não infiro o papel terminal pelo desenho de livro. Entretanto, o último rótulo termina em x=1547,984375 no navegador e x=1547,9296875 no print normalizado, ultrapassando o limite nominal x=1544 em aproximadamente 4 px. Não está cortado no canvas; o FAIL T02 é a invasão de margem. Nenhuma correção futura foi examinada ou aprovada.

Os números HTML 82,49% e 83,05% usam #1D4ED8 sobre #E7F1F1, razão 5,824050518354616:1 em ambas as mídias. Nos rótulos SVG, #2563EB sobre o realce com opacidade 0,75 resulta em 4,655110243441632:1. Não houve arredondamento de estado ou confusão entre esses fundos.

A medição direta registrou 396 pares, sem razão abaixo de 4,5 ou fundo não resolvido; CDP confirmou as famílias locais efetivamente usadas e pdf-lib releu as cinco MediaBoxes. Os diagnósticos tipográficos da comparação screen/print permanecem preservados. Cálculos e carregamento não substituem a inspeção visual.

| Tela | Critérios locais | Observação do reparo |
| --- | --- | --- |
| 1 | T01: PASS; T02: FAIL; T03: PASS; V01: PASS; V03: PASS; V04: PASS; V05: PASS | Rótulos resolvem o terminal não nomeado, mas o último invade a margem em aproximadamente 4 px. |
| 19 | T01: PASS; T02: PASS; T03: PASS; V01: PASS; V03: PASS; V04: PASS; V05: PASS | Amostra de opções e ressalva oral estão presentes; nenhum corte novo. |
| 32 | T01: PASS; T02: PASS; T03: PASS; V01: PASS; V03: PASS; V04: PASS; V05: PASS | Azul HTML sobre tint corrigido para 5,8240505:1; SVG permanece acima de 4,5. |
| 33 | T01: PASS; T02: PASS; T03: PASS; V01: PASS; V03: PASS; V04: PASS; V05: PASS | Azul HTML sobre tint corrigido para 5,8240505:1; SVG permanece acima de 4,5. |
| 45 | T01: PASS; T02: PASS; T03: PASS; V01: PASS; V03: PASS; V04: PASS; V05: PASS | Referência ampliada cabe em três linhas e conserva a ressalva histórica. |

## Razões completas por tela

### Tela 1

T01 — PASS: Canvas atual 1600×900; MediaBox da página 1 relida com pdf-lib: 960×540 pt. Título, autoria, motivo e marcas ocupam a mesma composição no PNG do navegador e no raster PDF, sem redistribuição de linhas.

T02 — FAIL: Não há corte no canvas, mas Serviços SINAPI ultrapassa a margem direita nominal de 56 px: o Range termina em x=1547,984375 no screen e x=1547,9296875 no print normalizado, contra limite x=1544. A invasão é aproximadamente 4 px nas duas mídias. O achado foi comunicado ao coordenador; não foi corrigido nem dispensado por ausência de overflow automático.

T03 — PASS: CDP registrou Inter Variable nos glifos da tela e Scientific Sans Print Text/Display no print, todas fontes locais autorizadas. Os três arquivos institucionais estão carregados no recibo atual e aparecem completos nas duas imagens; pdffonts não encontrou fonte não declarada, não embutida ou Type3 no PDF atual.

V01 — PASS: O título original em quatro linhas continua dominante; autores e afiliações ficam à esquerda e o motivo menor à direita. Os rótulos novos em 24 px não viram um slogan concorrente; marcas e créditos permanecem subordinados. A pendência de margem está isolada em T02, não ocultada por esta aprovação de hierarquia.

V03 — PASS: Os novos rótulos navy #0F172A sobre branco têm 17,85253496:1 nas duas mídias; não dependem de cor para indicar papéis. Todos os pares textuais medidos na capa ficam acima de 4,5. Marcas oficiais foram inspecionadas como imagens próprias, sem recoloração para atingir a paleta.

V04 — PASS: Os três rótulos ficam abaixo dos respectivos desenhos, e as setas entre eles não passam por texto. Não observei colisão com autoria, marcas, título ou rodapé nas duas imagens atuais. A pequena invasão de margem do último rótulo é o FAIL T02, não uma colisão omitida.

V05 — PASS: Descrição, LLM + grafo e Serviços SINAPI agora estão nomeados sob os três elementos, retirando a inferência de catálogo feita no parecer anterior. O motivo funciona como síntese da tarefa na capa; o componente também o identifica como síntese, não fluxo detalhado. Não concluo daqui que as setas sejam etapas completas, predicados RDF ou garantias do programa.

### Tela 19

T01 — PASS: Canvas 1600×900 e página 19 em 960×540 pt, relida do PDF atual. Os três painéis, sinal +, seta e duas ressalvas mantêm disposição e quebras entre navegador e raster, sem reflow detectado.

T02 — PASS: Amostra de opções cabe no painel central em uma linha; os chips 40/50/75/100 MM e a saída em duas linhas estão inteiros. As duas faixas inferiores terminam antes do rodapé e não há corte de texto, símbolo ou borda nas imagens atuais; o recibo DOM não registra overflow.

T03 — PASS: CDP confirmou Inter Variable no texto e JetBrains Mono no código da tela; print usa as instâncias Scientific Sans Print Text/Display e Scientific Mono Print. Todos os glifos medidos usam fontes personalizadas autorizadas, sem fallback silencioso; não há bitmap científico necessário neste slide.

V01 — PASS: Entrada à esquerda, amostra central e par estruturado à direita continuam o caminho de leitura. O novo título central tem 30 px e não desloca os chips ou compete com o título da tela; pedido do prompt e limite da limpeza permanecem em faixas separadas abaixo.

V03 — PASS: Amostra de opções é navy em #E7F1F1, razão 15,51476961:1. A saída azul em #EFF6FF conserva 4,74927528:1 e 100 MM branco em teal conserva 5,47325008:1. Valor escrito, chip preenchido e par estruturado tornam a escolha redundante, sem depender só da cor.

V04 — PASS: O texto central ampliado semanticamente não encosta no ícone ou nos chips; + e seta permanecem nas lacunas entre painéis. O código não atravessa a borda e as ressalvas não encobrem o fluxo, tanto na tela como no PDF atual.

V05 — PASS: O conjunto de quatro chips está agora explicitamente marcado Amostra de opções; a fala canônica também diz apenas uma amostra, não o conjunto completo. Descrição, opções e par tornam visível a função da figura, enquanto o aviso sobre limpeza evita transformá-la em selo de verificação integral do vocabulário. Isso é exame da representação e de sua ressalva, não aprovação científica da implementação.

### Tela 32

T01 — PASS: Página 32 relida em 960×540 pt e canvas em 1600×900. Barras, legenda, escala e cartão Gemini/k=15 mantêm as mesmas posições e linhas nas imagens atuais das duas mídias; a comparação por identidade DOM não encontrou reflow.

T02 — PASS: O novo azul do número HTML não introduziu corte ou redistribuição. Percentuais nas barras, grupos de modelo, k, escala, legenda e valores do cartão permanecem completos; cartão e legenda não invadem o rodapé nas duas imagens atuais.

T03 — PASS: Inter Variable foi a família efetiva CDP de todos os textos da tela; print usa Scientific Sans Print Text/Display, incluindo o b de 48 px e os textos SVG. Não houve fallback de sistema, recurso externo ou ausência de glifo nas medições atuais; inventário PDF tem apenas fontes locais autorizadas.

V01 — PASS: O gráfico de seis pares domina a esquerda e o cartão dá foco a Gemini/k=15 à direita. O azul mais escuro preserva o papel do comparador sem competir com o 96,61% teal ou com o título; denominador e legenda continuam no topo do corpo.

V03 — PASS: O HTML 82,49% agora é rgb(29,78,216), token #1D4ED8, sobre #E7F1F1 opaco: 5,824050518354616:1 em screen e print. O rótulo SVG não foi escurecido indevidamente: #2563EB sobre o realce com opacidade 0,75 resulta em 4,655110243441632:1. Nomes de séries, ordem vertical repetida e valores diretos complementam a codificação por cor.

V04 — PASS: O ajuste foi cromático no número HTML e não alterou suas caixas ou a posição dos conectores/legenda. Não observei sobreposição entre percentuais, barras, modelos, eixo ou cartão nas duas imagens; as interseções tipográficas do mesmo bloco permanecem apenas diagnósticos, não colisões entre objetos.

V05 — PASS: As barras pareadas e o cartão têm função comparativa clara; escurecer somente o texto sobre tint não muda o significado das séries ou cria categoria nova. O cartão continua ampliando um dos pares já desenhados. Não foi aprovada aqui a correção dos valores, escala ou inferência causal, pertencentes ao escopo científico/C04.

### Tela 33

T01 — PASS: Página 33 relida em 960×540 pt e canvas em 1600×900. A grade de barras, legenda, rótulos e cartão mantém composição e topologia das linhas entre screen/print e os dois rasters atuais.

T02 — PASS: O número HTML 83,05% e os demais dados do cartão estão inteiros, inclusive a frase entre presença e seleção final na proposta em duas linhas. Não há corte de barras, eixo ou legenda, nem invasão do rodapé nas duas imagens atuais.

T03 — PASS: CDP confirmou Inter Variable para o texto da tela e Scientific Sans Print Text/Display no print; os textos SVG também usam essas fontes autorizadas. Não há fallback efetivo não declarado; o PDF atual tem fontes embutidas autorizadas e mapa Unicode, sem Type3.

V01 — PASS: A mesma gramática visual da tela 32 permite localizar os dois modelos e seus k; o cartão mantém 97,46%/83,05% e três casos em hierarquia distinta. O azul mais escuro melhora a leitura sem deslocar foco para uma série nova ou alterar o caminho esquerda→direita.

V03 — PASS: O HTML 83,05% usa #1D4ED8 sobre #E7F1F1 opaco: 5,824050518354616:1 nas duas mídias, resolvendo o FAIL anterior de 4,491740:1. No realce SVG semitransparente, o azul original conserva 4,655110243441632:1. Legenda nominal, posições repetidas e rótulos diretos evitam informação exclusivamente cromática.

V04 — PASS: A mudança de cor não gerou colisão com o denominador acima/abaixo do número ou com a chamada três casos. Os percentuais finais das barras, modelos e eixo estão separados nas duas imagens; não há texto coberto por outro objeto.

V05 — PASS: O desenho continua expondo presença de alvo na lista por estratégia/modelo/k, com um par destacado no cartão. O reparo cromático serve à leitura desse destaque, sem adicionar uma ilustração ou metáfora nova. A veracidade dos dados e da definição da métrica não é aprovada neste parecer visual.

### Tela 45

T01 — PASS: A página 45 atual mede 960×540 pt e mantém o canvas 1600×900. A referência FastEmbed cabe em três linhas e os demais registros conservam a grade de duas colunas e suas quebras nas duas imagens, sem reflow detectado.

T02 — PASS: Tag, ano, data de release e ressalva histórica do registro FastEmbed estão completos na coluna direita. O acréscimo não encosta na entrada seguinte nem ultrapassa a margem; a última referência à esquerda termina antes da régua de rodapé. Não há clipping no navegador ou no PDF atual.

T03 — PASS: CDP registrou Inter Variable no texto bibliográfico e as instâncias Scientific Sans Print Text/Display no print. Não há fonte de sistema efetiva não declarada ou glifo ausente nas medições; o inventário de fontes PDF atual permanece embutido e autorizado.

V01 — PASS: Título e cinco entradas numeradas preservam a grade bibliográfica. O acréscimo de 2026/release em corpo de 24 px não cria chamada gráfica ou escala nova; a referência FastEmbed continua subordinada ao título, como as outras quatro.

V03 — PASS: O acréscimo é navy #0F172A em branco, 17,85253496:1; o link teal em branco conserva 5,47325008:1. Sublinhado e numeração reforçam a localização das ligações, sem depender somente da cor.

V04 — PASS: As três linhas do registro FastEmbed não se sobrepõem à régua seguinte, ao registro do artigo ou à coluna esquerda. Links e linhas separadoras continuam legíveis e separados nas duas imagens atuais; não observei colisões entre objetos.

V05 — PASS: Não há novo desenho nem ícone para representar a release: a informação permanece textual, junto da ressalva não é prova do ambiente histórico completo. Grade, números e réguas servem à consulta bibliográfica, sem sugerir uma execução experimental. A data de publicação/release e a fonte externa em si não são validadas por este juízo visual.

## Limites

Escopo restrito às cinco telas e sete critérios declarados; os outros slides não foram reaprovados.

V02 não foi julgado como critério completo: fontes/tamanhos foram medidos, mas o parecer não transfere a aprovação anterior das exceções tipográficas.

C01–C04 e critérios de conjunto não são aprovados. A revisão científica do composto v5 é independente; não validei a data de release por inspeção visual.

Os diagnósticos de caixas tipográficas permanecem na medição; ausência de reflow/fallback não prova beleza ou pintura de cada glifo.

O gate integral não foi executado nem um canônico alterado; este é parecer parcial com FAIL, não registro de entrega aceita.

Uma correção futura da capa exigirá nova inspeção e reconciliação de hashes.
