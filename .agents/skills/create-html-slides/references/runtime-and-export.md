# Runtime, edição e PDF

O projeto de referência fica em `apresentacoes/eniac-html/`. Usar o README e os scripts reais dessa pasta; não pressupor que comandos de um plugin se aplicam aqui.

## Arquitetura

React + Vite + Tailwind compilado. Dados e notas separados dos componentes. CSS de impressão explícito e SVG vetorial para diagramas. Sem backend, contas, analytics, serviços de geração em runtime ou CDN. Instalar dependências somente na pasta da apresentação e manter lockfile.

O canvas mantém 1600 × 900 px. Em tela, escalar o conjunto para caber; não usar breakpoints que rearranjem o conteúdo científico. A interface externa pode ser responsiva e esconder controles no modo apresentação. Notas e visão geral não devem alterar a geometria do slide.

URL usa hash com índice validado, recarga mantém posição. Setas/espaço avançam, PageUp/Left retornam, Home/End vão às extremidades; não capturar teclas de campos editáveis. Tratar hash inválido e limites sem tela vazia. Abertura de tela cheia requer gesto do usuário e pode não estar disponível; navegação continua funcional.

## Exportação

Definir `@page` com 13.333333in × 7.5in, margem zero. Esse tamanho corresponde a 1280 × 720 CSS px, não a 1600 × 900 CSS px. Manter o canvas lógico e aplicar escala de impressão uniforme que também participe do layout; no runtime atual, `zoom: .8` evita a fragmentação observada com `transform`. Em `print`, exibir todos os slides em ordem, remover interface/notas, transformações de tela e sombras externas, manter cores e uma quebra por slide. O exportador deve esperar `document.fonts.ready` e as imagens; não imprimir um screenshot de cada tela como atalho.

O PDF precisa ter uma página por slide, proporção 16:9, títulos/textos extraíveis e SVG nítido. Inspecionar MediaBox e conteúdo de todas as páginas. Não aceitar folha A4 paisagem, página branca adicional ou fonte substituta sem registrar/corrigir o problema.

Não considerar texto extraível como prova suficiente de pintura correta: rasterizar todas as páginas e conferir limites de cabeçalho/rodapé, além da inspeção do corpo. Avisos do rasterizador e fallback inesperado de fontes são defeitos a investigar. Se fontes variáveis causarem glifos deslocados ou cortados, gerar instâncias estáticas das mesmas famílias, preservar licenças e hashes, e inspecionar novamente. Não trocar silenciosamente o tema ou presumir equivalência visual das instâncias.

Ao combinar fonte variável na tela e instâncias estáticas no PDF, alinhar também os eixos ópticos: neste piloto, `opsz: 14` no corpo e `opsz: 32` em h1/h2, com ajuste óptico automático desativado. Confrontar as mesmas identidades DOM nas duas mídias, normalizando a escala, para detectar novas linhas e deslocamentos materiais. `document.fonts.check` e ausência de Type3 não identificam todos os fallbacks: conferir as fontes efetivamente usadas e embutidas, inclusive nos símbolos matemáticos. Usar subscritos HTML quando o subconjunto monoespaçado não contiver o glifo necessário, preservando a operação e a legibilidade; não aceitar fonte de sistema silenciosa.

## Verificação reproduzível

Testes devem vir do contrato, com valores esperados independentes da implementação: contagem/ordem, notas integrais, métricas, navegação por URL/teclado, início/fim, viewports menores, recursos locais carregados sem rede externa e ausência de overflow. Gerar screenshots de todas as telas e inspecioná-las individualmente; conferir todas as páginas rasterizadas do PDF para a mesma geometria.

Guardar recibo com hashes da fonte e do PDF, quantidade/dimensões das páginas, versão do navegador e resultado dos testes. Uma alteração na fonte invalida o recibo anterior. Aprovação técnica e preservação textual não equivalem à aprovação científica do conteúdo herdado.

Vincular também o roteiro canônico, o compilador, os dados primários e as saídas compiladas; rejeitar exportação de um JSON antigo em relação ao Markdown. Medir texto SVG pela transformação efetiva, não somente pelo `font-size` declarado. Uma interseção de caixas tipográficas de linhas do mesmo título não prova colisão de glifos; conservar esse diagnóstico para inspeção e distinguir colisões entre objetos independentes.

Separar original/rascunho/piloto e entrega aceita. Servidor local deve usar porta livre e não interromper processos de outras tarefas. Não afirmar atualização contínua ou serviço ativo sem verificar seu processo/HTTP.
