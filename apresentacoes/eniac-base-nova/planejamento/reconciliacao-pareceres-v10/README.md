# Execução e limites

O preparo e os dez testes de `test-helper.mjs` usam a revisão de entrada imutável indicada por `target_before_sha256`. Foram executados **antes** de `apply.mjs`, como previsto no plano; não devem ser repetidos contra o alvo já alterado como se ainda fosse a entrada.

Para conferir o estado depois da aplicação, sem restaurar ou sobrescrever nada:

```sh
node apresentacoes/eniac-html/planejamento/reconciliacao-pareceres-v10/verify-post.mjs --check-only
```

O comando revalida fontes e recibos, confronta o alvo com o hash pós-aplicação e reconstrói seus bytes integralmente a partir do snapshot Git anterior e do delta. O hash anterior continua histórico; não é simplesmente dispensado. O modo sem `--check-only` criou `pos-aplicacao.json` uma única vez e recusa sobrescrevê-lo.

O gate integral atual foi executado: 208 PASS/23 NA/326 UNKNOWN; somente os bloqueios conhecidos de revisão incompleta. Não é aprovação científica, estética integral ou revisão por pares. Próximo pacote: demais verificações visuais e atribuições científicas preservadas.
