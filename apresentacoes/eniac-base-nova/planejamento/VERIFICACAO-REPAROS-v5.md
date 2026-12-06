# Verificação do pacote de reparos — v5

Estado: **checkpoint de rascunho, não aprovação integral**. Coordenador: `/root`. Base anterior: `ff728ee21cce3bb322dfa09a235768d71a60169c`. O artigo, os dados, o código da pesquisa e a dissertação não foram alterados por este pacote.

Inspeção Git: o diff de produção não apresentou problema de whitespace. A inspeção do pacote completo apontou quebras Markdown de dois espaços e linhas vazias finais nos pareceres/composição congelados. Foram preservadas para não mudar os hashes das evidências; não se declara `diff --check` integral limpo.

## Reparos implementados

- Capa: documento → LLM/grafo → serviços SINAPI ganhou rótulos visíveis de 24 px. O título original e as afiliações foram preservados. É síntese da tarefa, não detalhamento do pipeline.
- Fala 17: distingue o rótulo único descrito no artigo das múltiplas classes conhecidas aceitas pelo código inspecionado; não equipara código atual ao ambiente histórico. O coordenador confrontou artigo98, prompt591, filtro1072–1092 e seus dependentes29/31/34.
- Tela/fala 19: quatro dimensões passam a ser explicitamente uma amostra, não o universo do ramo. O serviço89849/DN150 no TTL e a coleta por família no GraphDB foram confrontados com o código, não com README.
- 32/33: o azul dos valores HTML de destaque usa `#1D4ED8`, preservando os valores e o azul dos gráficos. A rechecagem independente informou contraste real5,8240505:1 nas duas mídias; o parecer próprio conserva a medição por elemento.
- Referência45: data oficial da versão FastEmbedv0.8.0, release23/03/2026; mantida a ressalva de que não prova o ambiente histórico completo.

## Testes e regressão efetivamente executados

R07 tem dois novos testes de preservação em `tests/review-repairs.test.mjs`: distinção artigo/código na fala17 e data/limite da entrada45. Ambos falharam antes do reparo. Depois da compilação do conteúdo, a suíte completa passou:44testes,0falhas,0ignorados. Esses testes não verificam suporte científico nem substituem fonte primária. Testes anteriores não foram removidos ou enfraquecidos.

`npm run content`, `npm run build`, `npm run check`, `npm run export` e `npm run check:print -- --pdf validacao/exportacao-draft.pdf` terminaram. O navegador conferiu45telas e45falas. A exportação tem45páginas960×540pt, proporcionais a16:9; PDF SHA-256 `982ae018cd7d7e93fa883018af59e4fc889ab49ab9b4971bf868287acf3c7c3a`. O comparador não encontrou diferenças acima do orçamento declarado e conserva1.201diagnósticos menores. Não se declarou equivalência pixel a pixel.

O coordenador abriu individualmente as cinco screenshots atuais1/19/32/33/45 e seus cinco rasters PDF. Não observou cortes ou sobreposição no canvas. A revisão independente encontrou, porém, avanço de cerca de4px do último rótulo da capa além da margem nominal; isso permanece um reparo pendente, não foi encoberto pelo teste automático sem overflow.

O recibo `regressao-reparos-v5.json` resulta de comparação efetivamente executada dos90PNGs atuais com os blobs do commit base:80idênticos; diferenças somente nas cinco telas citadas, nas duas mídias. O roteiro17 também mudou, sem mudar os pixels. Igualdade de imagens não aprova automaticamente falas novas ou transfere juízos por ID.

## Registros e pendências

Pareceres atuais lidos pelo coordenador: reparos visuais v1 (34 PASS/1 FAIL em 35 pares) e semântica 32–45 v1 (31 PASS/2 FAIL/9 NA em 42 pares). Conferência recursiva dos objetos com `path`/`sha256`: 215 vínculos no primeiro e 496 no segundo, sem divergências. Hashes dos JSONs estáveis: `14b9164d0be44521e5c9a9cc348a41838cf3ba188829e745c77b683e256c5f31` e `061526eb78413c55046768f07bbb5a536a76c733e1837aa7b61c2f6eb2a81729`, respectivamente. Essa conferência de integridade não transforma seus limites em aprovação global.

Composto científico v5: `10a0c3cc1aa8acb6f7ba7e46ac14d171b61b93c37cf0218b37b1ca822869d302`. Inventário visual v3: `3e63496ae698473efcd0cd3d9d7223e8037e8060edd883484455e7779f23fb26`. Os antigos v4/v2 foram preservados. A retomada mantém fila e histórico; os74julgamentos científicos locais anteriores ainda exigem correspondência explícita com a nova segmentação. Contrato/rascunho mecânico atuais reconferidos; gates integrais ainda rejeitados por revisão incompleta.

Próximo reparo: margem da capa e definição de token na fala36, dependência da41; documentação primária e contadores reais estão sob conferência independente. Dois quantitativos históricos do grafo e três exames de avisos bibliográficos continuam com limites explícitos. Nenhum resultado da pesquisa foi ajustado para fazer uma conta fechar; nenhum download foi indevidamente atribuído ao usuário.

O parecer técnico independente de instalação limpa permanece restrito ao checkpoint6ddaa2c4; esta suíte atual foi executada localmente pelo coordenador. Aprovação científica, revisão visual integral, reconciliação técnica final e duração ensaiada não decorrem desses testes. O PDF continua diagnóstico.
