# Produzir e integrar a figura quando autorizado

## Destino real e preservação do template

O documento ativo deste projeto é `dissertacao-nova-versao-template-ufsc/ArquivoPrincipal.tex`; ele inclui os capítulos em `textos/` e carrega `Arquivos/pacotes.tex`, com `graphicx` e TikZ. A inspeção de 26/10/2026 não encontrou uma pasta de figuras nem `graphicspath` no documento ativo: a pasta `figuras/` é o destino proposto **para a produção futura**, não um acervo já existente. Consultar `planejamento/defesa-experimentos/validacao/inventario-integracao-latex.json` e reconferir o estado atual.

Na execução autorizada, guardar a figura final em `figuras/<nome-descritivo>.pdf` ou `.png` e sua fonte editável em `figuras/fontes/`. Usar nomes como `fluxo-vinculacao-servicos` e `ontologia-sinapi-tbox-abox`, sem nome interno do código no desenho. Manter os originais dos slides e sua proveniência; não sobrescrevê-los para preparar a versão impressa.

Não alterar capa, contracapa, classe, fontes do corpo ou margens UFSC para acomodar a figura. Preferir exportação PDF que `graphicx` já suporta a introduzir dependência de conversão SVG durante a compilação ou habilitar shell-escape. Se houver justificativa real para mudar o preâmbulo, tratar a mudança como pacote específico e respeitar a autorização vigente.

## Preparar a arte

- Reuso do ativo: copiar o original sem alterar seus bytes quando adequado; isso não implica copiar a composição inteira do slide. Confirmar que o conteúdo continua correto para a dissertação.
- Adaptação: preservar rótulos, papéis, hierarquia, dados e convenções; reorganizar faixas/quebras para largura impressa ou dividir o fluxo com continuidade explícita. Registrar o que mudou e por quê.
- Criação: partir dos tokens e primitivas da biblioteca visual; gerar somente a ilustração raster necessária com `imagegen`, ou desenhar SVG/gráfico determinístico quando relações, texto e quantidades exigirem controle.

Distinguir a identidade do arquivo e a identidade da composição: o mesmo PNG pode permanecer byte a byte igual dentro de uma figura com novos recortes/chamadas; um componente SVG pode manter geometria e conteúdo ao ser exportado para outro PDF, sem que os bytes dos arquivos sejam iguais. Retirar a moldura de apresentação ou reorganizar painéis é adaptação da composição, não prova de reuso binário idêntico.

Preservar rótulos como texto editável e, no PDF quando possível, fontes embutidas; as fontes estáticas já preparadas nos slides evitam depender de uma fonte web variável. Conferir com `pdffonts` e inspeção visual, sem alegar equivalência apenas porque o nome da família coincide.

Ao extrair SVG, resolver `useId`, marcadores, gradientes, recortes e CSS herdado; resolver imagens embutidas ou copiar suas dependências. Composições HTML+SVG precisam ser exportadas como conjunto. Um PDF que contém PNG não passa a ser ilustração vetorial por ter extensão `.pdf`.

## Dimensão e legibilidade

Usar `\linewidth` do contexto de inserção, não a largura lógica do slide. Medir rótulos no tamanho final; como referência operacional do projeto, buscar cerca de 9–11 pt e reexaminar rótulos menores que 8 pt, sem inventar que isso seja uma norma UFSC. Não aprovar um rótulo crítico ilegível mesmo que ultrapasse esse valor.

Se sete etapas horizontais exigirem texto minúsculo, dividir em faixas ou em visão geral e detalhe com vínculos explícitos. Não comprimir a figura inteira nem transformar etapas importantes em ícones sem rótulo. Testar também impressão em tons de cinza; forma, posição, traço e texto devem preservar a interpretação.

Para raster, calcular resolução efetiva `pixels / (largura_mm / 25,4)` usando os pixels do recorte efetivamente exibido e a largura ocupada por esse recorte, não os pixels da folha original nem a largura total de uma figura com vários painéis. Explicitar se a largura solicitada se refere a cada ativo ou ao conjunto e planejar as alternativas quando ainda não estiver definido. Buscar 300 ppi para ilustração de produto como alvo operacional, não como declaração normativa; conferir também nitidez à escala final. Não reamostrar para mais pixels e chamar isso de detalhe recuperado. Se o original não comportar a largura, reduzir sua ocupação, reutilizar um original melhor ou produzir uma versão de resolução suficiente quando isso estiver autorizado.

## Incluir, creditar e compilar

Este é um modelo de inclusão, não uma legenda científica pronta para publicação:

```latex
\begin{figure}[htbp]
  \centering
  \includegraphics[width=\linewidth]{figuras/fluxo-vinculacao-servicos.pdf}
  \caption{Título e legenda científica revisados.}
  \label{fig:fluxo-vinculacao-servicos}
  \fonte{Crédito correspondente à origem efetivamente verificada.}
\end{figure}
```

Conferir a convenção do capítulo: não duplicar “Fonte” dentro da legenda e em `\fonte`. “Elaboração própria” não apaga dados, conceitos, ícones ou figuras adaptados de terceiros; distinguir autoria do desenho de origem do conteúdo. Preservar o exemplo como observado ou didático, com condições, códigos e referências corretos. Explicar a figura no texto antes de depender dela e conferir `\ref`/rótulos únicos.

Executar o fluxo de `write-scientific-text` sobre objeto, legenda e conexões efetivamente criados/alterados; em LaTeX com inclusões gráficas, registrar também o ativo e sua fonte como evidência e conferir a renderização, sem certificar sua semântica apenas pelo comando `includegraphics`.

Usar o comando de compilação já adotado para o documento completo e guardar log/recibo; compilar durante as alterações de LaTeX, não só no fim. Há helpers em `validacao/grafo-sinapi-mecanismos/compilar.py` (capítulo 4) e `validacao/metodo-vinculacao-mecanismos/compilar.py` (capítulo 5). O de `validacao/resultados-discussao-mecanismos/compilar.py` compila o documento inteiro, mas seu vínculo `chapter_sha256` é específico do capítulo 7: selecionar ou adaptar o vínculo do capítulo efetivamente alterado, sem atribuir-lhe uma validação que não cobre. Não anunciar uma compilação que não ocorreu. Revisar as páginas afetadas e as dependentes, incluindo deslocamento de floats, legendas, sumário/lista de figuras e referências.

Conferir também o alvo real dos validadores existentes: `scripts/validate_ontology_diagrams.py` ainda aponta um capítulo legado e um exemplo diferente dos diagramas ativos. Sua execução isolada não aprova as novas figuras; adaptar o teste ao alvo pertinente antes de usá-lo como evidência.

## Correspondência dos ativos e do PDF

O helper existente `validacao/resultados-discussao-mecanismos/compilar.py` coleta fontes textuais (`.tex/.bib/.sty/.cls`), mas isso não inclui automaticamente as novas imagens. Ao produzir figuras, ampliar o recibo de compilação ou juntar ao registro canônico um inventário dos ativos usados com caminho e SHA-256, incluindo fonte editável, PNGs embutidos, exportação incluída e PDF compilado. Conferir que esses arquivos permaneceram iguais entre a compilação e a inspeção.

Não capturar novos hashes sobre um PDF antigo e apresentá-lo como recompilado; hash identifica bytes, não prova causalmente que um arquivo foi usado pelo compilador. Guardar a execução real e conferir a página renderizada. O recibo suplementa os registros científicos existentes; não vira outra fila de aprovação.

Antes de encerrar, conferir o arquivo aberto pelo capítulo, ausência de caminhos externos quebrados, fontes/símbolos, cortes de legenda, setas e rótulos, formato e resolução reais, crédito e remissão. Inspecionar a figura tanto ampliada para detectar defeitos quanto à escala de leitura no PDF; não declarar toda a dissertação revisada por conferir uma página.

Registrar uma entrega concisa: figura/seção, reuso/adaptação/criação, originais e fontes, largura e resolução, exportação incluída, comando/log de compilação, páginas examinadas, gate científico correspondente e limitações. Atualizar o andamento e fazer commit/push do pacote autorizado, incluindo os ativos necessários à recuperação e sem publicar material restrito.
