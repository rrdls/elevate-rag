# Rechecagem visual dos reparos — v2

Revisor: /root/html_skill_review_gate. Quatro imagens atuais (navegador/PDF das telas 1 e 45) abertas individualmente a 100%. PDF SHA256 bd95efaa3ba019b286b6354d3090a5448309a8f4e01607906e38b1ccea34ae88; inventário visual v4 SHA256 12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc. O parecer v1 foi preservado.

## Resultado

16 PASS locais, nenhum FAIL ou UNKNOWN nos oito critérios declarados para estes dois slides. Não é aprovação científica ou do conjunto.

Serviços SINAPI permanece em 24 px e termina em x=1537.984375 na tela e x=1537.9296875 no print normalizado. Contra o limite x=1544, as folgas são 6.015625 e 6.0703125 px. A recuperação da margem foi medida; não se inferiu sucesso só de ausência de canvas overflow.

A sexta referência ocupa a célula inferior direita com conteúdo/links/ressalva em 24 px, sem corte ou redução de fonte. Exceções V02 completas estão discriminadas abaixo. Medição atual: 98 pares de contraste sem valor abaixo de 4,5 ou fundo não resolvido; fontes efetivas locais confirmadas por CDP nas duas mídias e MediaBoxes relidas do PDF.

## Tela 1

T01 — PASS: Canvas atual 1600×900 e página 1 relida do PDF bd95efaa… com MediaBox 960×540 pt. O motivo recuado mantém a mesma composição e quebras no navegador e no raster PDF atuais, sem redistribuição de linhas detectada.

T02 — PASS: Serviços SINAPI termina em x=1537,984375 no screen e x=1537,9296875 no print normalizado: ambos ficam antes do limite x=1544, com folgas respectivas de 6,015625 e 6,0703125 px. Assim, a margem antes invadida foi recuperada sem reduzir 24 px. Título, demais rótulos, marcas e créditos também estão inteiros e fora do rodapé; não aprovei apenas pela ausência de canvas overflow.

T03 — PASS: CDP confirmou Inter Variable nos glifos da tela e Scientific Sans Print Text/Display no print; não há fonte de sistema não declarada. As três marcas locais estão carregadas e foram vistas nas duas imagens; o inventário pdffonts do PDF atual só contém fontes autorizadas, embutidas e com mapa Unicode, sem Type3.

V01 — PASS: O título original continua dominante em quatro linhas; autoria/afiliações à esquerda e motivo recuado à direita ficam subordinados. A coluna final maior mantém alinhamento dos três rótulos sem competir com o título ou deslocar as marcas; a folga à direita agora respeita a mesma moldura.

V02 — PASS: Inspeção completa dos papéis: título 88 px, nomes autorais 25 px, afiliações institucionais 21 px, três rótulos do motivo 24 px, crédito/contador inferior 17 px e cabeçalho ENIAC 18 px nas duas mídias. A única exceção textual abaixo de 17 é ARTIGO · ENIAC em 15 px: marcador estrutural redundante com ENIAC já escrito em 18 px, não definição, condição ou informação necessária ao mecanismo. As afiliações de 21 px são créditos, não corpo científico. As letras integrantes das marcas oficiais são elementos da marca original; a identificação institucional também está escrita em 21 px e não depende desse pequeno lettering. Tudo foi visto a 100%, sem redução para encaixar o novo motivo.

V03 — PASS: Os três rótulos navy #0F172A em branco conservam 17,85253496299567:1 nas duas mídias; texto teal em branco conserva 5,473250081210842:1. Todos os pares textuais medidos passam de 4,5 sem arredondar. Os papéis têm nomes, não são indicados só pela cor dos desenhos; as marcas oficiais não foram recoloridas.

V04 — PASS: O recuo do motivo não criou colisão com nomes/afiliações à esquerda ou com o título acima. As setas estão nas lacunas, e cada rótulo fica abaixo do desenho correspondente. As quatro áreas — título, autoria/motivo, marcas e rodapé — permanecem separadas nas duas imagens atuais; diagnósticos de caixas do mesmo bloco não foram confundidos com colisão de objetos.

V05 — PASS: Descrição → LLM + grafo → Serviços SINAPI continua nomeando explicitamente os três elementos, sem inferir o terminal a partir do símbolo de livro. O motivo secundário tem função de síntese da tarefa na capa, não de explicação suficiente do fluxo detalhado. A alteração de largura apenas recupera espaço; não acrescenta etapa, predicado ou garantia visual.

## Tela 45

T01 — PASS: Canvas 1600×900 e página 45 relida em 960×540 pt no PDF atual. As seis referências ocupam grade de duas colunas e três linhas; a nova entrada Google mantém as mesmas quatro linhas e a mesma composição no navegador e no raster PDF, sem reflow detectado.

T02 — PASS: A sexta entrada e sua ressalva histórica estão integralmente visíveis em quatro linhas. O último fragmento termina em y=737,578125 no screen e y=738,28125 no print normalizado, bem antes da régua de rodapé em torno de y=844. O maior extremo direito da nova entrada fica em x=1520,71875/1520,25390625, antes de 1544; não há corte, truncamento ou invasão de coluna/margem.

T03 — PASS: CDP confirmou Inter Variable para todo o texto bibliográfico da tela e Scientific Sans Print Text/Display no print. Os glifos da nova referência também usam as fontes locais autorizadas, sem fallback efetivo não declarado; o PDF atual mantém fontes embutidas e mapas Unicode, sem Type3.

V01 — PASS: O título recuperação e código permanece no topo; a sexta entrada ocupa a célula inferior direita antes vazia e acompanha a mesma escala das demais. Números, réguas e duas colunas continuam o caminho de consulta, sem uma chamada ou ícone que dê destaque arbitrário à nova fonte.

V02 — PASS: Inspeção completa: título 66 px; todo o conteúdo das seis referências, links, datas e ressalvas em 24 px; contador 17 px e cabeçalho ENIAC 18 px nas duas mídias. Exceções localizadas: índices auxiliares 01–06 em 18 px e marcador REFERÊNCIAS em 15 px. Os índices só localizam entradas já identificadas por autores/títulos, não dados científicos; o marcador repete o título Referências em 66 px. São apoios estruturais não centrais, inspecionados a 100%; a definição/ressalva da fonte nova não foi relegada a fonte pequena. Nenhum conteúdo bibliográfico foi reduzido para caber.

V03 — PASS: GOOGLE e a ressalva estão em navy #0F172A sobre branco, 17,85253496299567:1; o título do link teal em branco tem 5,473250081210842:1. Nenhum par textual medido fica abaixo de 4,5. Sublinhado dos links e números das entradas dão redundância além da cor.

V04 — PASS: A sexta entrada fica separada da referência do artigo acima e da referência de código à esquerda pelas mesmas réguas/espaços da grade. As quatro linhas não encostam na moldura inferior; link e ressalva não se cobrem, nas duas imagens atuais. Não há sobreposição entre objetos textuais independentes.

V05 — PASS: A nova fonte usa o mesmo registro textual da bibliografia, sem diagrama ou logotipo de ferramenta funcionando como explicação. Numeração, réguas e colunas servem à consulta; a ressalva fonte conceitual, não comprova o tokenizador histórico permanece visível. Sua validade científica e a correspondência da definição de token são examinadas em outro escopo, não aprovadas aqui.

## Limites

Revisão local de dois slides e oito critérios: as outras 43 telas não foram reaprovadas.

V02 inclui todas as categorias textuais dos dois slides e suas exceções estruturais explicitamente justificadas, não apenas os elementos alterados.

Não aprova C01–C04, relações científicas completas, fontes/definição de token ou critérios de conjunto.

Não altera conteúdo, runtime, inventário ou revisão canônica. O gate integral depende da reconciliação coordenada da versão atual.

Diagnósticos tipográficos permanecem em medicoes.json; conformidade de métricas/fontes não é prova automática de beleza ou pintura de cada glifo.
