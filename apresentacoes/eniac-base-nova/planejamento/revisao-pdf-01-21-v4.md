# PDF × navegador — encerramento localizado v4

A regressão de 11 foi resolvida. **O escopo visual T01/T02/V02/V04 das páginas 1–21 está encerrado nesta versão: 84 PASS, nenhum FAIL/UNKNOWN/NA.** Isso não aprova a ciência, os demais critérios do catálogo ou a apresentação inteira.

Revisor: `/root/html_article_coverage`, distinto do autor do reparo. O [JSON](/home/rrdls/eqm-code-renato-ramos/apresentacoes/eniac-html/planejamento/revisao-pdf-01-21-v4.json) guarda os 84 julgamentos, medições, hashes por página e cadeia de reconciliação. V2/v3 não foram alteradas.

## Versão examinada

- PDF: `526a27ff2023727d27142d16bcdd08d3497b3e0a00ac698bcc8678829b8e50cf`, 45 páginas.
- Recibo PDF: `b485ce9c21a4f6cd793c5967ff195bdaeb411e2fc67b03539ce91710a156783a`, terminado em `2026-10-18T02:43:59.745Z`.
- Recibo navegador: `bd03e86c485f5fefac871c8bef69ff834f99cefb1fbc725b3a3f5c85223a60ab`, terminado em `2026-10-18T02:43:46.537Z`.
- Congelamento: `2026-10-18T02:46:36.744Z`.

Conferidas 68 fontes declaradas, PDF e os 42 PNGs de páginas 1–21 contra os recibos, sem divergência. MediaBox/rotação foram relidos nas 21 páginas reais com pdf-lib: 960×540 pt, origem (0,0), rotação zero. Canvas e rasters permanecem 1600×900.

## Página 11 reaberta — navegador e PDF

As duas imagens atuais foram abertas individualmente a 100%. O aumento seletivo dos predicados não alterou quebras ou posições dos demais blocos e não criou corte ou colisão. T01/T02/V02/V04 receberam PASS específico.

| Elemento | Tamanho interno | Tamanho efetivo no canvas | Mínimo |
| --- | --- | --- | --- |
| COMPONENTE | 26 px | 22,5818 px | 22 px |
| pertenceAoCaderno | 26 px | 22,5818 px | 22 px |
| predicado do atributo | 26 px | 22,5818 px | 22 px |
| normalizadoComo | 26 px | 22,5818 px | 22 px |

Não confundi os 26 px declarados com tamanho efetivo: a escala do SVG foi medida novamente no DOM. Os nós mantêm aproximadamente 26,056 px efetivos; inventário e ressalva de projeção continuam em 24 px. A falha anterior era 21,7133 px nos predicados.

### Fundos brancos e colisões

Executei uma medição adicional somente de leitura no navegador do `dist` atual, sem escrever arquivos ou alterar o app. Servidor efêmero e navegador foram encerrados depois.

As quatro caixas de texto são integralmente contidas pelos respectivos retângulos brancos. A menor folga horizontal medida foi aproximadamente 6,918 unidades SVG por lado; a menor folga superior foi 1,519 e a inferior 3,940. Valores individuais e caixas completas estão no JSON.

Nos pixels de navegador/PDF, as letras permanecem separadas dos nós e das arestas. Interrupções da aresta por fundo branco são intencionais para proteger o rótulo, não colisões. Título, inventário, faixa TBox/ABox e ressalva final também não se sobrepõem nem invadem o rodapé.

## Reconciliação das outras 20 páginas

Somente os dois PNGs de 11 mudaram no recorte 1–21. Os PNGs de navegador e PDF das outras 20 páginas têm os mesmos SHA-256 da v3; suas medições de fontes também são idênticas. Assim, a evidência visual já examinada foi reconciliada por identidade dos bytes, **não pelo número do slide**.

As páginas 14/16 preservam as correções em 24 px. A instância 12 não mudou: seus dois PNGs e as medições correspondem aos hashes anteriores. Os MediaBoxes foram relidos inclusive nas páginas reconciliadas.

Não afirmo ter reaberto os 40 PNGs idênticos nesta rodada. A cadeia v2/v3 documenta a inspeção individual e a reconciliação anterior; o JSON atual registra os hashes antigos/novos de cada página.

## Encerramento e limites

Foram quatro pares de critérios reexaminados em 11 e 80 reconciliados nas demais páginas: total 84 PASS. O único defeito aberto da v3 está resolvido nesta versão. Não resta ação deste revisor no escopo visual localizado.

Este parecer não é o gate científico nem o `ACCEPTED_RECORD` do catálogo integral. Não cobre C01–C04, os outros critérios visuais/técnicos/globais ou páginas 22–45. O coordenador continua responsável pela integração e pelos gates completos atuais. Não há garantia de legibilidade em qualquer sala/projetor.

Nenhum runtime, CSS, SVG, conteúdo, dado, registro canônico ou Git foi alterado. Apenas este parecer e seu JSON foram criados. Qualquer mudança posterior exige reconciliar seus efeitos antes de reutilizar os julgamentos.
