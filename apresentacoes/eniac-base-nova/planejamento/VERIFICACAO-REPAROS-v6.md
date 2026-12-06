# Verificação do reparo de margem e preparação de tokens — v6

Estado: **rascunho em revisão**. Base enviada: `2845e49dfa1f10bac469dde3c2e6d9efff2ce1d8`. Não há aprovação integral nem mudança do artigo, dados, código da pesquisa ou dissertação.

Envio do pacote: `e4090be79a98ca9e885d3e3ea73ecb0914870776`, branch `mestrado`; push concluído e hash remoto exato conferido. Inspeção de whitespace do pacote apontou somente linhas vazias finais em quatro artefatos congelados, preservadas para manter seus hashes. Não se declarou `diff --check` integral limpo; produção/testes/roteiro foram conferidos separadamente sem diagnóstico.

## Alterações e evidências

- Capa: última coluna do motivo aumentada de 180 para 200 px; fonte continua em 24 px. Medição independente comunicada: último rótulo em x=1537,984375 na tela e x=1537,9296875 na impressão normalizada, antes do limite 1544. O parecer definitivo ainda será preservado como v2 separado.
- Fala 36: definição de token antes da leitura do consumo, com citação explícita Google/Gemini API. A documentação primária foi aberta pelo coordenador e pelo revisor; código real de metadados/coletor e clonagem do prefixo foram lidos. A redação distingue média por descrição, caminho atribuído e gasto físico independente; não infere tokenizador histórico, preço ou latência.
- Referência 45: sexta entrada, documentação oficial Google, sem inventar ano original da página; acesso 2026 separado de publicação desconhecida. A página não é prova de dependência instalada no experimento.

O novo teste de preservação de token/citação falhou antes da alteração. A primeira suíte posterior teve44 PASS/1 FAIL porque a última bibliografia ainda era esperada com cinco entradas; a expectativa foi explicitamente atualizada para seis, preservando a contagem exata e as demais verificações. A execução seguinte teve **45 PASS/0 FAIL/0 ignorados**. Não foi convertida a falha conceitual em NA nem removido o teste que a detectou.

Conteúdo compilado, build, navegador 45/falas 45, exportação e comparação entre mídias concluídos. PDF: 45 páginas 16:9, SHA-256 `bd95efaa3ba019b286b6354d3090a5448309a8f4e01607906e38b1ccea34ae88`. Comparador: zero diferenças acima do orçamento definido, 1.210 diagnósticos menores preservados. O coordenador abriu individualmente as screenshots 1/45 e seus rasters PDF, sem observar cortes ou sobreposições novos.

Comparação efetivamente executada em `regressao-reparos-v6.json`: 86 dos 90 PNGs idênticos ao commit base; mudanças somente 1/45 nas duas mídias. A fala 36 mudou, apesar dos pixels36 idênticos; igualdade de imagens não aprova sua nova redação.

## Inventário e limites

Captura composta v6, inventário visual v4 e retomada científica com fila/histórico preservados. Os roteiros históricos v4/v5 estão congelados com hashes originais em caminhos próprios; nenhum juízo foi transferido por ID. Contrato e rascunho mecânico atuais registrados. Os gates diagnósticos continuam rejeitados por revisão incompleta; ausência de falha automática não é aprovação científica.

Rechecagens independentes recebidas e lidas integralmente: 16 PASS locais de geometria/tipografia/contraste nas telas 1/45; C02 PASS em 36/41 e três conexões examinadas; quatro PASS semânticos reparados em 1/17/19. Não são aprovação do conjunto. A fonte/token e os contadores têm proposta/confronto em `preparacao-reparo-tokens-v1.{md,json}`; a rechecagem específica examinou a redação efetivamente integrada, não somente essa proposta.

Conferência de integridade do coordenador: 101 vínculos `path`/`sha256` no parecer visual v2; 74 no semântico1/17/19; 52 no de tokens. Todos conferem. No parecer semântico, `/freeze/selected` incorpora registros do inventário com caminhos relativos a `validacao`; os demais relativos apontam para a raiz Git. O primeiro verificador uniforme, relativo ao diretório do parecer, encontrou caminhos inexistentes; a conferência foi repetida com essa política explícita por contexto, sem fallback baseado na existência de arquivo. Não se classificaram aqueles erros de resolução como divergências de bytes nem se alegou sucesso na primeira tentativa.

Hashes dos JSONs examinados, respectivamente: `1790c2d76355cd5deb7ac59cb848b0dd843d03f0264cb4e653d3493d265c00e3`, `3873df8a1a61d11959ba9809f4923a5de8c30570c5a113d69b2f9ad29a779290` e `88fb2a47aaa80a08ef8abd76ebe2bf5adeac2c366ae6e2a64de552e5bf3cb494`. A integração da revisão visual completa foi delegada como proposta separada, sem aplicação automática nem autorização para preencher C*/G*.
