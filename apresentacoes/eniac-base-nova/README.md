# ENIAC — apresentação HTML

Piloto independente em React, Vite, Tailwind e SVG. A versão anterior do Codex Slides permanece em `../eniac-10min/`.

## Curso Elevate RAG

A apresentação do curso ocupa a rota [`elevate.html`](http://127.0.0.1:4312/elevate.html) no servidor iniciado por `npm run dev`. São sete módulos e 140 slides. O percurso destaca os módulos complementares 6 e 7 em âmbar. O rodapé dos slides de conteúdo mostra o número e o título da seção, com a posição dentro do módulo à direita. Use `G` para abrir o índice e `N` para consultar as notas e a seção correspondente na plataforma. As atividades que abrem o RAG Lab usam o servidor do projeto de referência em `localhost:5173`.

| Módulo | PDF |
| --- | --- |
| 1 · Fundamentos de LLMs | [17 páginas](entrega/elevate-modulo-01.pdf) |
| 2 · Arquitetura RAG | [16 páginas](entrega/elevate-modulo-02.pdf) |
| 3 · Ingestão, Parsing e Chunking | [28 páginas](entrega/elevate-modulo-03.pdf) |
| 4 · Embeddings, representação e mecanismos de busca | [21 páginas](entrega/elevate-modulo-04.pdf) |
| 5 · Retrieval e estratégias de recuperação | [27 páginas](entrega/elevate-modulo-05.pdf) |
| 6 · Arquiteturas Avançadas | [16 páginas](entrega/elevate-modulo-06.pdf) |
| 7 · Avaliação de Sistemas RAG | [15 páginas](entrega/elevate-modulo-07.pdf) |
| Série completa | [140 páginas](entrega/elevate-serie.pdf) |

Para reexportar, execute `npm run build` e `node scripts/export-elevate.mjs serie`. Substitua `serie` pelo número de um módulo para exportar seu PDF individual. [Planejamento](PLANEJAMENTO-ELEVATE-SERIE.md) · [Revisão da série](REVISAO-ELEVATE-SERIE.md)

A tag `backup/elevate-rag-modulos-6-e-7` guarda o código, as notas e os PDFs da edição anterior com sete módulos. [Abrir backup](https://github.com/rrdls/elevate-rag/tree/5107c7f8f90fedeb9b3ab0187d8cfc096d214efa/apresentacoes/eniac-base-nova)

## Estado atual

**Versão ENIAC atual:39 telas na web e36 páginas no PDF selecionado.** A completa54 permanece preservada. Na ENIAC: visão geral08; ontologia09; TBox/ABox10; estatísticas11; exemplo da pipeline12; recuperação16; baseline17; dados18/19; referência20/21; modelos22; protocolo23; métricas24; resultados25–31; conclusão32; futuro33; agradecimento34; capa35; referências36–39. As telas13,14 e15 permanecem na web, mas estão ocultas noPDF. Estado/evidências: [andamento](ANDAMENTO.md) e [revisão](compacta/REVISAO.md).

| Versão | Abrir | PDF | Fala para estudo |
| --- | --- | --- | --- |
| Completa · 54 telas | [HTML](http://127.0.0.1:4312/) | [PDF](validacao/exportacao-draft.pdf) | [Roteiro mestre](planejamento/ROTEIRO-MESTRE.md) |
| ENIAC · 39 telas web / 36 páginas PDF | [HTML](http://127.0.0.1:4312/eniac-12min.html) | [31314.pdf](validacao/compacta/31314.pdf) | [Roteiro compacto](compacta/ROTEIRO-12MIN.md) |

[Novo roteiro oral na web](http://127.0.0.1:4312/roteiro-oral.html) · [Markdown](compacta/ROTEIRO-ORAL-SEM-LIMITE.md): fala contínua, explicações e transições na ordem atual, sem limite de tempo. A página lê diretamente o Markdown, com índice por tela, links para os slides e download do texto. É uma versão separada para estudo; **N continua exibindo o roteiro curto**, não este texto mais longo. A duração de 12 minutos precisa de ensaio real.

O exemplo aprovado agora é a torneira cromada de mesa para lavatório com sensor: INHI, Louças e metais, serviço 100854. O [slide 21](http://127.0.0.1:4312/#slide=21) da completa demonstra acabamento, instalação, tipo e acionamento; o [22](http://127.0.0.1:4312/#slide=22) mostra a pontuação 4/3/3 nos serviços 100854/106779/106778. A árvore documental e a imagem do objeto aparecem em 13; triplas em 15; seleção em 24. O tubo permanece em exemplos próprios, com transições explícitas. [Plano da troca](public/previas-exemplos-kg/PLANO-TROCA-TORNEIRA.md). O plano anterior da luminária é histórico. Os exemplos não são novas execuções experimentais.

Histórico de um pacote anterior (numeração da época): quatro ajustes visuais concluídos nas duas versões: dados ENIAC17/completa34 com origens separadas das etapas agregadas e apenas setas verticais; PUC ampliada nas quatro capas; instalações ENIAC12/completa16 com [artes geradas no padrão das torneiras](public/assets/INSTALLATION-ILLUSTRATIONS.md); balão de texto em vez de estrelas paraLLM na ponte e seleção. PDFs atualizados,71 testes e inspeção das páginas alteradas concluídos. Nenhum roteiro precisou mudar; os dois diagramas gerais continuam protegidos e intactos.

Histórico da ponte conceitual (numeração/título da época): compacta05/completa06: “Da descrição ao catálogo SINAPI”, com **vinculação de entidades (Entity Linking)** destacada, LLM por extenso, papel do grafo e limite da interpretação. A pergunta literal vem na compacta 06/completa 07. PDFs e notasN atualizados. Gate do novo roteiro oral aceito em `validacao/cientifica/roteiro-oral-v3.gate.json`:483 unidades/6393 critérios,27 alertas resolvidos e 15 obras consultadas. Abrange a fala e as proposições equivalentes dos ajustes, não certifica integralmente os slides/dissertação nem os gates exaustivos históricos. O gate anterior da ponte permanece como checkpoint histórico da versão então examinada.

## Seleção de slides no PDF

Marcar `"hiddenInPdf": true` no item correspondente de `compacta/roteiro.json`, recompilar com `npm run content:compact` e exportar com `npm run export:compact`. A marca pertence ao item, não ao seu índice: reordenar não transfere a ocultação. Não editar oJSONgerado para configurar essa escolha.

Na web, os slides ocultos noPDF continuam navegáveis e mostram um ícone com “Oculto no PDF”; a visão geral também os identifica. Tanto a impressão do navegador quanto `?print` e o script excluem esses itens. O rodapé conserva o número da tela web; a páginaPDF pode, portanto, ter outro número sequencial. O recibo `validacao/compacta/exportacao-pdf.json` fornece `slide_page_map` e os IDs ocultos.

A exportação canônica ENIAC é sempre `validacao/compacta/31314.pdf`. O arquivo `eniac-12min.pdf` é apenas um alias de bytes idênticos, preservado para links antigos. As imagens em `validacao/compacta/pdf-render/slide-NN.png` usam o **IDweb**, não o número sequencial da página. A reexportação substitui apenas os rasters derivados desse diretório; estados anteriores continuam recuperáveis peloGit.

## Comandos

Nesta pasta, com Node 22.12 ou superior:

```sh
npm ci
npm run dev
npm run content
npm test
npm run build
npm run check
npm run export
npm run check:print -- --pdf validacao/exportacao-draft.pdf
npm run content:compact
npm run check:compact
npm run export:compact
npm run check:print -- --compact --pdf validacao/compacta/31314.pdf
```

Endereço de desenvolvimento: `http://127.0.0.1:4312/`. Setas/espaço navegam, Home/End vão ao início/fim, N abre a fala, G mostra o índice. O modo “Apresentar” esconde a interface.

Na ENIAC17, os identificadores dos modelos ficam dentro das buscas densa/lexical, em vez da faixa verde superior; créditos junto da legenda. A completa26 conserva a composição anterior. Nós e conectores da baseline não foram alterados, e os roteiros permanecem iguais.

A ENIAC usa `eniac-12min.html`; há link para alternar as versões. Editar seleção/fala curta em `compacta/roteiro.json`; `content:compact` gera deck e roteiro legível. A fala oral longa fica separada em `compacta/ROTEIRO-ORAL-SEM-LIMITE.md`. A torneira é o exemplo de contexto04/pipeline12/atributos15/pontuação16; o tubo0523 é o registro real do gold21. A conclusão ENIAC está em32; a completa conserva sua conclusão49. Fala curta planejada11:40 mais0:20 de reserva; tempo real exige ensaio, e os exemplos opcionais10/12 não têm tempo reservado.

`src/content/slides.json` guarda a importação histórica das 14 falas, mais a apresentação pessoal. `validacao/origem.json` registra a versão/hash de origem. Não executar novamente a importação para substituir o novo roteiro.

O texto atual fica em [planejamento/ROTEIRO-MESTRE.md](planejamento/ROTEIRO-MESTRE.md). `npm run content` compila suas telas/falas para `src/content/deck.json` e lê as tabelas comparativas diretamente do LaTeX do artigo. Alterações de roteiro exigem recompilação e nova revisão. `npm run check` verifica todas as telas, falas e navegação no navegador, bloqueando composição pendente, cortes e colisões de texto entre objetos independentes. `check -- --draft` permite essas pendências para diagnóstico e não constitui teste de aceitação final. Nenhum dos modos substitui a inspeção visual e científica.

`npm run export` reconstrói o projeto, verifica a compilação atual e gera [validacao/exportacao-draft.pdf](validacao/exportacao-draft.pdf), com recibo em [validacao/exportacao-pdf.json](validacao/exportacao-pdf.json). Usa Chromium/Playwright e os utilitários Poppler `pdftotext`, `pdffonts` e `pdftoppm`, disponíveis neste ambiente. A exportação testa todas as dimensões, texto nativo, operadores vetoriais e âncoras de moldura das páginas rasterizadas; isso não constitui aprovação científica ou estética.

As fontes estáticas de impressão já estão salvas, com licenças e proveniência em `public/assets/fonts/manifest.json`. Não é necessário configurar Python para usar o deck ou exportar. Somente para regenerá-las: `uv run --no-project --with 'fonttools[woff]==4.61.1' python scripts/prepare-print-fonts.py`. Elas derivam das mesmas fontes Inter/JetBrains do tema; evitam o defeito de fontes variáveis observado no PDF do Chromium.

`check:print` confronta as mesmas identidades DOM em tela/impressão, quebras de linha e fontes efetivamente usadas; com `--pdf`, também confere as fontes embutidas no arquivo indicado. Sem opção, examina a completa e grava `validacao/comparacao-screen-print.json`. Com `--compact`, examina apenas as36 telas ENIAC incluídas noPDF e grava `validacao/compacta/comparacao-screen-print.json`, incluindo suas entradas HTML/JSON na verificação de integridade. O resultado mecânico não substitui a comparação visual das páginas. O CSS fixa os mesmos eixos ópticos nas duas mídias; a descoberta do Tailwind é restrita a `src/` e `index.html`, sem incluir os relatórios gerados em `validacao/`.

Somente se for solicitada uma auditoria exaustiva: `node scripts/prepare-audit-input.mjs --version vN`, substituindo `vN` por uma versão ainda não existente. Essa expansão não é o procedimento operacional padrão. O script preserva falas, texto/objetos do DOM e hashes das imagens; não aprova a ciência. Material e recibo anteriores nunca são sobrescritos. Mudanças exigem inspeção das partes afetadas e suas dependências, sem reiniciar automaticamente o inventário inteiro.

O planejamento de implementação está em `../../.specs/features/eniac-html-slides/spec.md`; sequência e design em [planejamento/PLANO-ROTEIRO-E-DESIGN.md](planejamento/PLANO-ROTEIRO-E-DESIGN.md). Acompanhar os pacotes em [ANDAMENTO.md](ANDAMENTO.md).

Os PDFs têm54páginas na completa e36páginas selecionadas na ENIAC; esta conserva39telas na web. O nome histórico `exportacao-draft.pdf` não significa qualidade inferior de renderização. Exportação por script e inspeção web/PDF concluídas; não há nova execução experimental, reprodução independente ou aprovação institucional. Os registros científicos exaustivos históricos continuam com seu próprio estatuto. A duração da compacta exige ensaio.
