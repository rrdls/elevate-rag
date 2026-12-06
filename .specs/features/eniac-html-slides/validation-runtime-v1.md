# ENIAC HTML — verificação técnica independente v1

Data da execução: 2026-10-18 UTC (2026-10-17 em America/Cuiaba). Verificador: agente independente `/root/html_runtime_verifier`, não autor da implementação/testes.

**Resultado: PASS no grupo técnico delimitado, com R09 aprovado apenas em sua parte mecânica. A feature completa NÃO está aprovada.** Não foram avaliados o mérito científico, o gate científico, o catálogo visual completo nem a adequação temporal. R01/R03/R04/R05/R06/R07/R11 permanecem para as outras frentes; a inspeção visual humana integral exigida por R09 permanece pendente nesta frente.

## Entradas congeladas e isolamento

- Contrato: `.specs/features/eniac-html-slides/spec.md:14`–`:25`; checkpoint `6ddaa2c4bcde9b6a28400db83a30dd9ebe19ef30`.
- Superfície examinada: criação do piloto e da skill desde `15a77bf3d^` até o checkpoint, filtrada aos caminhos do piloto, da skill HTML e desta spec. O intervalo também contém commits de outras frentes, que não foram atribuídos ao pacote.
- Cópia principal: `git archive` do checkpoint em `/tmp/eniac-runtime-v1.SyGfit`; apenas `apresentacoes/eniac-html/node_modules` aponta para as dependências existentes. Build, navegador, exportação e mutações ocorreram nessa cópia.
- Instalação limpa: segundo `git archive` dos diretórios `apresentacoes/eniac-html`, `apresentacoes/eniac-10min` e `artefatos-artigo` em `/tmp/eniac-clean-v1.EBeE9f`; `node_modules` inicialmente ausente, sem symlink. `npm ci` instalou as dependências do lockfile.
- Nenhum build/check/export foi executado na árvore real por este verificador. Código, testes e registros canônicos reais não foram editados. Não houve stash, reset, commit ou push.
- Instruções usadas: `AGENTS.md`, skills `tlc-spec-driven` (validate, sub-agents, coding-principles, lessons) e `create-html-slides` (runtime/export, design, catálogo e protocolo). Seus limites de evidência impediram transformar sucesso mecânico em aprovação visual/científica.

## Gates executados

| Comando / local | Esperado | Obtido |
| --- | --- | --- |
| `npm test`, cópia principal | Exit 0, nenhum teste ignorado | 42 PASS, 0 FAIL, 0 skipped; exit 0 |
| `npm run build`, cópia principal | TypeScript/Vite/Tailwind locais compilam | Exit 0; 1.931 módulos; CSS/JS locais |
| `npm run check`, cópia principal, sem `--draft` | 45 telas e falas; sem pendência/corte/colisão bloqueante/rede externa | Exit 0; 45/45 telas, 45/45 falas, arrays bloqueantes vazios |
| `npm run export`, cópia principal | PDF 45 páginas, geometria/texto/vetores/recursos corretos | Exit 0; `TECHNICAL_EXPORT_VERIFIED_DRAFT`; 45 páginas e 45 rasters |
| `npm run check:print -- --pdf validacao/exportacao-draft.pdf`, cópia principal | Mesmo DOM, topologia, posição e fontes dentro do orçamento declarado | Exit 0; 45 telas, 0 issues, 1.195 diagnósticos geométricos preservados; fontes PDF conferidas |
| `npm ci`, instalação limpa | Dependências instaláveis pelo lockfile | Exit 0; 53 pacotes adicionados, 54 auditados; npm informou 0 vulnerabilidades |
| `npm test && npm run build`, instalação limpa | Repetir gate com dependências reinstaladas | Exit 0; 42 PASS, 0 FAIL, 0 skipped; build concluído |
| Testes afetados após restaurar mutações | Eliminar efeito residual do sensor | 23 PASS, 0 FAIL, 0 skipped; exit 0 |

Ambiente: Node `v22.17.0`, npm `10.9.2`, Chromium `153.0.8010.12`, Poppler disponível. Os builds emitiram dois avisos `MODULE_LEVEL_DIRECTIVE` de `lucide-react` sobre `use client`; não houve erro de compilação nem efeito funcional observado. A instalação limpa foi de dependências npm, no mesmo host: navegador, Poppler e cache npm do host não foram apagados. Não se afirma reprodução em sistema operacional vazio nem compatibilidade com outros navegadores.

O projeto não existia em `15a77bf3d^` (`git ls-tree` sem entradas no caminho): contagem anterior do piloto = 0; atual = 42. Nenhuma exclusão ou enfraquecimento de teste foi necessário para os gates.

## Aceitação derivada da spec

Os caminhos abaixo são relativos a `apresentacoes/eniac-html/`, salvo indicação contrária. As expressões são asserções efetivamente lidas e executadas no checkpoint; a contagem corrente de 45 deriva do deck canônico, não de uma nova restrição da spec.

| Critério | Resultado da spec | Evidência `arquivo:linha` e expressão | Execução / conclusão |
| --- | --- | --- | --- |
| R02 — compilação | React + Vite + Tailwind compilados localmente | `package.json:10`: `tsc --noEmit && vite build`; `vite.config.ts:6`: `plugins: [tailwindcss()]`; `src/styles.css:1`: importação Tailwind | Builds nas duas cópias: PASS |
| R02 — conteúdo nativo | HTML/CSS/SVG reais, sem slide inteiro rasterizado | `src/SlideView.tsx:8`: `<article className="slide">`; `src/SlideView.tsx:25`: título HTML + `SlideBody`; `scripts/check-browser.mjs:60`: `assert.equal(geometry.width,1600)` e altura `900`; inspeção suplementar do DOM descrita abaixo | 45 artigos HTML, imagens limitadas às 5 instâncias de marcas/foto nas telas 1/2; nenhuma imagem nas outras telas e nenhum background de artigo; SVG com caminhos reais: PASS técnico |
| R08 — teclado e limites | Setas/espaço, Home/End e extremidades sem tela vazia | `tests/navigation.test.mjs:14`–`:20`: `nextSlide(4,key,15) === 5/3`, `Home === 1`, `End === 15`, `nextSlide(15,'ArrowRight',15) === 15`; `scripts/check-browser.mjs:85`–`:90`: `assert.equal(actual,String(expected))` | Testes de domínio e navegador com 45 slides: PASS; 15 registros de navegação no recibo |
| R08 — URL, recarga, visão geral | Link direto, hash inválido, índice e recarga funcionais | `tests/navigation.test.mjs:6`–`:10`: hashes 0/16/inseguro limitados; `scripts/check-browser.mjs:108`–`:111`: quantidade do índice = deck, clique vai a 5, reload mantém 5, inválido vai a 1 | PASS; sonda independente também conferiu 0→1, 46→45, inteiro inseguro→1, 23→23 e reload |
| R08 — controles/notas | Notas fora do slide; abertura não muda posição; espaço em botão não avança indevidamente | `scripts/check-browser.mjs:70`–`:72`: título/notas integrais e `data-slide` preservado; `:95`–`:105`: `aria-pressed`, slide 2/3 esperado; `src/App.tsx:56`: notas em `aside`, irmão dos slots | 45 falas idênticas ao canônico; interações PASS |
| R08 — apresentação e viewport | Tela cheia e controles; canvas cabe em janela menor | `scripts/check-browser.mjs:112`–`:120`: `.app.clean`, header invisível, Escape, limites de 960×720; `src/App.tsx:49`: `requestFullscreen` | PASS; sonda adicional constatou `document.fullscreenElement === true` e navegação funcional quando a API foi deliberadamente rejeitada |
| R09 — páginas e geometria | Uma página por slide, 960×540 pt, margem zero, sem interface/notas | `scripts/export-pdf.mjs:133`–`:138`: contagem, MediaBox e rotação; `:292`–`:303`: `hidden_interface === true`, `notes_present === 0`, canvas 1600×900 e impressão 1280×720; `src/styles.css:438`, `:466`–`:471`: page/margem/escala/quebras | PDF congelado e regenerado: 45 páginas, todas `{x:0,y:0,width:960,height:540}`, rotação 0; notas 0, interface oculta: PASS mecânico |
| R09 — texto e vetores | Texto pesquisável e conteúdo vetorial em todas as páginas | `tests/export-pdf.test.mjs:26`: todos com geometria, `text_objects > 0 && vector_path_operators > 0`; `scripts/export-pdf.mjs:95`–`:100`: todas as páginas/títulos; `:142`–`:143`: texto e caminhos | 45 títulos extraídos; mínimo de 13 objetos de texto e 41 operadores de caminho por página no PDF congelado: PASS |
| R09 — raster/tela/fontes | Todas as páginas rasterizadas e confrontadas com a tela | `scripts/export-pdf.mjs:150`–`:157`: 45 PNGs sequenciais 1600×900; `:205`: âncoras de pixels; `scripts/check-print-layout.mjs:253`–`:279`: mesmo DOM, posições, linhas, fontes CDP/PDF e 45 telas; `:295`: issues causam exit 1 | 45 rasters gerados; 45 PNGs e 45 screenshots idênticos aos do checkpoint; 0 issues na comparação tela/impressão. **PASS mecânico; inspeção visual humana integral não executada nesta frente, logo R09 integral segue pendente.** |
| R10 — apresentação offline | Nenhuma CDN/fonte/API/conta externa após build | `scripts/check-browser.mjs:21`–`:24`: abortar outra origem; `:62`–`:63`: fontes/imagens carregadas; `:121`: `external/failed/errors === []`; `scripts/check-print-layout.mjs:264`, `:278`: fontes efetivas e ausência de falhas | 45 telas, 5 imagens e fontes locais; zero requisições externas, falhas ou erros nos três gates de navegador/export/print: PASS |
| R12 — setup/exportação | Comandos documentados reproduzem setup e saída | `README.md:11`–`:21`: comandos; `README.md:30`: Chromium/Poppler; `package.json:10`–`:17`: gates reais; `scripts/export-pdf.mjs:243`, `:305`, `:307` | Instalação limpa npm, 42 testes/build, check/export/check:print executados: PASS no host documentado; nenhuma dependência instalada na árvore real |
| R12 — serviço | Servidor local realmente acessível | `scripts/server.mjs:15`–`:19`: HTTP 200/loopback; `README.md:24`: porta 4312 | Sonda do build serviu HTTP 200 em porta efêmera; servidor principal `http://127.0.0.1:4312/` respondeu 200 às 02:53:09 UTC, processo Vite PID 2882650 ativo: PASS pontual, sem promessa de disponibilidade permanente |
| R13 — originais | Preservar fontes e apresentação anterior | `tests/content.test.mjs:28`–`:30`: hash de ambos os originais = snapshot; `tests/deck.test.mjs:20`–`:21`: hashes de roteiro/compilador/artigo/saídas; `scripts/export-pdf.mjs:64`: snapshots iguais | PASS; diff de `apresentacoes/eniac-10min` no intervalo completo é vazio; os dois hashes originais estão registrados abaixo |
| R13 — pacote/remoto | Commits do pacote sem arquivos alheios; remoto conferido | Inspeção `git show --name-only` dos nove commits do pacote; `git ls-remote origin refs/heads/mestrado` | Arquivos limitados ao piloto/skill/.specs; HEAD remoto exatamente `6ddaa2c4bcde9b6a28400db83a30dd9ebe19ef30`: PASS no checkpoint; este parecer novo não foi commitado/pushado pelo verificador |

A sonda independente rodou em Playwright/Chromium no scratch, com asserções explícitas `response.status() === 200`, `dom.length === 45`, `every(html_nodes > 10 && background === 'none')`, presença de SVG com mais de 10 caminhos e `data-slide` esperado para cada transição. Inseriu um input temporário no DOM e confirmou que ArrowRight não era capturado durante edição. Essas sondas complementam, sem alterar, os testes existentes. Asserções do build e da manutenção dos originais verificam formato/integridade, sem validar as afirmações científicas do conteúdo.

## Sensor independente

Todas as mutações ocorreram somente no scratch e foram restauradas imediatamente. Nenhum teste foi alterado.

| Mutante | Mudança de comportamento | Teste e efeito observado | Resultado |
| --- | --- | --- | --- |
| M1 | `src/navigation.mjs:8`: retirar `Math.min(count,...)`, permitindo avançar além do último slide | `node --test tests/navigation.test.mjs`: exit 1; `tests/navigation.test.mjs:18` recebeu 16, esperava 15 | Morto |
| M2 | `scripts/prepare-audit-input.mjs:57`: trocar criação exclusiva `wx` por `w`, permitindo truncar captura existente | `node --test --test-name-pattern='criação versionada' tests/prepare-audit-input.test.mjs`: exit 1; `:68` detectou ausência da exceção `EEXIST` | Morto |
| M3 | `scripts/export-pdf.mjs:136`: desativar rejeição de MediaBox incorreta | `node --test tests/export-pdf.test.mjs`: exit 1; `tests/export-pdf.test.mjs:42` detectou que página A4 deixou de ser rejeitada | Morto |

Resultado: 3 injetados, 3 mortos, 0 sobreviventes. Após restauração, SHA-256 dos três arquivos voltou a ser igual ao do commit; os 23 testes afetados passaram. Não há sinal de falha técnica para destilar em lessons. `.specs/lessons.json` e `.specs/LESSONS.md` não foram editados; continuam sob integração do coordenador.

## Integridade e hashes

O recibo de exportação congelado vincula 68 fontes: todas conferem com o commit. O recibo screen/print vincula 68 arquivos commitados mais 42 saídas de build não versionadas: todos conferem, estes últimos contra o build reproduzido no scratch. O vínculo PDF dos recibos aponta para o hash congelado abaixo.

| Artefato | SHA-256 |
| --- | --- |
| PDF congelado, alvo deste parecer | `526a27ff2023727d27142d16bcdd08d3497b3e0a00ac698bcc8678829b8e50cf` |
| PDF regenerado no scratch | `73abb77649434ac82b16099a459074cf1e8e0b7f8f9b4156258c6b9d43dd957c` |
| Recibo navegador no scratch | `fac69b62b9d00175dc1fd0a2e370800f6fcc68ff06ca06ce18c77855ce0432b8` |
| Recibo exportação no scratch | `c813726136272ef79ec11e9da4170625019a1420ccdf402e57dea134db0cbde8` |
| Recibo screen/print no scratch | `fd2ae23813c9fa5799464a12769265386d0afc811ebbc7491460164d3fd6b592` |
| Original `../eniac-10min/analise-pente-fino/ESTADO-ANALISADO.json` | `0ce6d081d5f2e77641880a429e762604b8ee2c74d88179cedbf877fdd8f32075` |
| Original `../eniac-10min/abertura-contextualizacao/ROTEIRO-FALA-COM-CONTEXTO.md` | `35e432ca6c7e36dc05613b6db3c0d0628d1271de30f3bb58578445e15a1467dc` |

O PDF reexportado tem bytes diferentes; não foi afirmada determinismo binário do PDF. Sua extração textual foi exatamente igual e as 45 rasterizações foram byte a byte iguais às congeladas. Também foram iguais as 45 screenshots de navegador. Os recibos de execução temporários ficam no scratch; este parecer e o recibo resumido novo em `planejamento/verificacao-runtime-v1.json` são os artefatos duráveis desta verificação.

## Qualidade, riscos e encaminhamento

- Nenhum defeito técnico reproduzido no escopo. A geometria mantém diagnósticos pequenos em vez de removê-los, e os sensores distinguem limites/não sobrescrita/MediaBox incorreta.
- Os módulos de navegação, runtime, compilação e exportação correspondem ao desenho da spec; não foi identificado recurso adicional alheio ao pedido. Estilo modular consistente com o piloto; não houve refatoração ou correção pelo verificador.
- Os 42 testes têm vínculo ao contrato: conteúdo/importação/compilação (R01/R07/R13), PDF (R09/R13), navegação (R08), preservação da extração (R07/R11/R13), geometria/fontes/colisões (R02/R03/R04/R09/R10/R11). Executar os testes relacionados à ciência não equivale a aprovar ciência.
- A conferência de 1.195 diagnósticos e das caixas de linhas das telas 1/2/4/18/20/31 não substitui inspeção da tinta dos glifos. Não há nova aprovação visual por inferência de ausência de overflow.
- Extrações científicas v2/v3 e gate visual v1 permanecem históricos, conforme o escopo recebido; não foram promovidos a evidências atuais nem usados para aprovar R07/R11.
- Encaminhamento: integrar este resultado técnico com a revisão científica e a inspeção visual integral, reconciliar os recibos atuais e somente então decidir os requisitos pendentes. Nenhuma atualização de status canônico da spec foi feita por este agente.
