# Piloto ENIAC em HTML — contrato e plano de execução

## Escopo acordado

Substituir a proposta de PPTX por uma apresentação web independente do plugin Codex Slides. Implementar e testar o piloto completo, não somente planejar. Preservar os arquivos antigos e as alterações alheias da dissertação.

**Ampliação expressa do usuário após o scaffold:** refazer o roteiro sem limite de tempo ou quantidade de slides para cobrir integralmente o artigo; aprofundar conceitos/mecanismos com a dissertação e o código. A sequência/fala anterior é referência, não restrição de preservação literal na nova versão. Incluir apresentação pessoal após a capa, foto indicada pelo usuário, vínculo PPGCC/UFSC e bolsa FAPESC. O usuário exige critérios objetivos na skill e revisão final com subagentes.

## Requisitos e evidências de aceitação

| ID | Resultado esperado | Verificação |
| --- | --- | --- |
| R01 | Novo roteiro mestre com telas suficientes para todos os tópicos materiais do artigo, capa e apresentação pessoal; sem limite de duração | Matriz artigo→slides→fala e inventário final contra planejamento atual |
| R02 | React + Vite + Tailwind compilado localmente; HTML/CSS/SVG reais, sem slides inteiros rasterizados | Build, inspeção DOM, ausência de fundos/imagens de páginas antigas |
| R03 | Identidade navy/teal aprovada: Inter, JetBrains Mono, fundo claro, régua fina, grade e escala únicas | Tokens centrais, inspeção de todas as telas renderizadas |
| R04 | Tubo, edificação/corte, documentos, árvores, grafos e gráfico recriados vetorialmente | Inspeção visual individual, direção/legendas conferidas com a origem; não substituir diagramas por ícones genéricos |
| R05 | Logos oficiais UFSC, INE/UFSC e UC Chile; FAPESC junto à informação de bolsa | Arquivos locais, origem institucional registrada, proporção original |
| R06 | Tela pessoal com foto pública de linkedin.com/in/rrdls, nome, somente vínculo acadêmico PPGCC/UFSC e bolsa FAPESC | Foto com proveniência; não substituir por homônimo, avatar ou rosto gerado; se inacessível, pendência explícita para envio pelo usuário |
| R07 | Novo roteiro de fala salvo, sincronizado com as telas; origem das explicações e resultados rastreada; fala pessoal limitada aos fatos do usuário | Fala canônica por slide, roteiro exportado correspondente e gate científico no conteúdo criado/alterado |
| R08 | Navegar por setas/espaço, Home/End; URL direta por slide; tela cheia, visão geral e notas fora do slide | Testes reais de teclado/cliques, início/fim, URL inválida, recarga e viewport menor |
| R09 | PDF com exatamente uma página por slide final, cada uma de 13⅓ × 7½ polegadas (16:9), sem margens/controles/notas; texto pesquisável e vetores | Inspeção de todas as MediaBox, texto extraído, rasterização de todas as páginas comparada ao navegador |
| R10 | Depois do build, apresentar sem depender de CDN, fontes, imagens, APIs ou contas externas | Teste com requisições não locais bloqueadas; assets locais e verificação de fontes |
| R11 | Skill reutilizável com regras de design, conteúdo, ilustrações, exportação, critérios objetivos por slide/conjunto e gate; aplicação final por subagentes e coordenador | Validador oficial, testes negativos do gate, registro integral com evidências atuais e pareceres independentes |
| R12 | Setup e exportação reproduzíveis por comandos documentados; servidor local entregue funcionando | npm ci/build/check/export, HTTP real e README; dependências confinadas à nova pasta |
| R13 | Nenhuma regressão nos originais; commits/push apenas deste pacote | Hashes das fontes antes/depois; diff selecionado, remoto conferido |

## Limites

- Não gerar PPTX, usar a geração do plugin, alterar sua configuração/modelo ou trocar a entrega anterior silenciosamente.
- Não mudar resultados ou método para facilitar o layout. A nova redação e os aprofundamentos foram autorizados; manter a distinção entre artigo, explicação adicional da dissertação, mecanismo observado no código e avaliação não publicada. O pente-fino anterior orienta a revisão, sem servir como aprovação nova.
- Contadores serão gerados para a quantidade final desta versão, sem reproduzir o antigo denominador 11. Não limitar a apresentação a dez/doze minutos nesta rodada; não prometer adequação temporal sem ensaio.
- Toda mudança material na semântica científica, inclusive relações visuais, exige a skill local write-scientific-text e seu gate no delta e conexões. Uma comparação de preservação não substitui aprovação científica.
- Não contornar login para obter foto nem inventar logos. Falta de imagem fica registrada enquanto as partes independentes avançam.

## Decisão técnica e desenho

React permite compartilhar moldura, ícones, legendas, nós/arestas, documentos e ilustrações. Vite faz build estático e Tailwind compila CSS sem CDN. Não haverá backend, autenticação, roteador externo ou banco. Navegação usa hash; conteúdo e roteiro ficam separados da composição. SVG com viewBox e IDs únicos mantém conexões, contornos e dados nítidos na projeção e impressão.

Canvas lógico: 1600 × 900 px. A janela escala o canvas inteiro, sem redistribuir os elementos de cada slide. A impressão desativa transformações e emite cada canvas em uma página de 16:9. O exportador aguarda fontes/imagens e usa Chromium/Playwright. A versão de estudo mostra fala fora do canvas e não a inclui no PDF.

Documentação consultada: [Tailwind/Vite](https://tailwindcss.com/docs/installation/using-vite), [Vite](https://vite.dev/guide/), [Playwright PDF](https://playwright.dev/docs/api/class-page#page-pdf). Recursos de marcas serão registrados na pasta do piloto com URL e hash.

## Plano atômico

1. **Contrato e skill** → esta especificação; `.agents/skills/create-html-slides/` → validar skill e recursos → `docs(slides): define html pilot and reusable design skill`.
2. **Ambiente e moldura** → `apresentacoes/eniac-html/` (configuração, fontes, marcas, runtime, componentes comuns) → build e testes da moldura/navegação → `feat(slides): scaffold offline html presentation runtime`.
3. **Piloto completo** → novo roteiro e todas as composições/ilustrações do planejamento ampliado, sem cota de telas → ordem/fala/cobertura e render de todas as telas → `feat(slides): recreate complete eniac deck in html and svg`.
4. **PDF e qualidade** → exportador, PDF, verificações, screenshots, roteiro e README → suíte completa + inspeção visual navegador/PDF → `feat(slides): export and verify widescreen presentation pdf`.
5. **Verificação independente e entrega** → relatório de cobertura, teste de falhas em cópia temporária, pendências e recibos → conferência requisito a requisito e servidor ativo → commit de validação, push e handoff.

Cada pacote só é concluído após as verificações pertinentes. A execução principal será local; a verificação final terá revisor independente conforme a skill de implementação. Fonte de verdade do andamento: `apresentacoes/eniac-html/ANDAMENTO.md` e os recibos vinculados, sem percentuais inventados.

## Estado

Contrato inicial salvo antes da implementação. Ambiente/moldura implementados e verificados; importação histórica de 15 telas preservada apenas como referência. Foto e marcas adquiridas. Novo planejamento ampliado em `apresentacoes/eniac-html/planejamento/PLANO-ROTEIRO-E-DESIGN.md`. Nenhuma alegação de aprovação científica ou adequação temporal nesta especificação.

## Decisão posterior do autor — fechamento em 18/10/2026

Após o crescimento desproporcional do inventário de revisão, o autor solicitou e autorizou simplificar a skill e concluir por revisão operacional robusta, sem overengineering. O escopo de conteúdo e artefatos R01–R13 foi mantido: apresentação completa, todas as telas/falas, fontes, código como apoio, design, ilustrações, navegação, PDF e preservação dos originais. A versão compacta foi explicitamente retirada da sequência automática.

A forma de comprovação de R07/R11 passou a ser o relatório integral por slide e por risco, com inspeções atuais ou preservadas demonstravelmente, integração dos pareceres independentes disponíveis e gates científicos localizados para os deltas. Isso não aprova o registro exaustivo antigo nem entrega certificação científica integral. As exigências de evitar afirmações sem suporte, números incorretos, mecanismos opacos, crédito ausente e defeitos de apresentação permanecem. A dissertação não teve seu processo alterado.

Produção final:48 slides, fala canônica sincronizada e PDF16:9 por script. Evidências e ressalvas, incluindo a indisponibilidade dos últimos revisores por quota, estão em `apresentacoes/eniac-html/planejamento/FECHAMENTO-APRESENTACAO.md`; comandos em `apresentacoes/eniac-html/README.md`. Os requisitos de resultado originais acima permanecem para conferência; esta decisão documenta a mudança de processo solicitada, não uma aprovação retrospectiva dos gates rejeitados.
