# Proposta mecânica dos critérios V01, V03 e V05

Escopo exato: copiar 135 objetos do parecer visual já examinado. Não há novos julgamentos, votação entre revisores ou conversão de razão preenchida em aprovação. A retificação da capa permanece UNKNOWN; os contrastes das telas 32/33 permanecem FAIL.

Base exigida: `slides-review-v2.json`, SHA256 `580e25f66c4a4b0b148505a047986f7ef413361e57e08c2eb2fe4f997f633f9f`, com 225 PASS e 320 UNKNOWN. Parecer exigido: SHA256 `1637c5aca26d56dc88386b361ec630d96824bd62570bd6ba03c995ae54015b51`.

O candidato tem 357 PASS, 2 FAIL e 186 UNKNOWN; o gate continua `REJECTED_RECORD`. Os 410 objetos fora do escopo conservam literalmente os mesmos bytes. Os 135 importados conservam os valores integrais do parecer, incluindo estados, razões, evidências, localizadores e resumos quantitativos auxiliares. Apenas seus trechos no array JSON são substituídos, sem reserializar o restante do canônico.

## Preparação executada

```bash
python3 apresentacoes/eniac-html/planejamento/integracao-visual-v3/helper.py prepare --expected-review-sha256 580e25f66c4a4b0b148505a047986f7ef413361e57e08c2eb2fe4f997f633f9f --expected-peer-sha256 1637c5aca26d56dc88386b361ec630d96824bd62570bd6ba03c995ae54015b51
```

A pasta `candidato/` contém o original intacto, a proposta, os 135 juízos copiados, o relatório do gate e os recibos. A preparação não abre o canônico para escrita. Pasta de saída existente provoca bloqueio, sem sobrescrita.

O helper verifica inventário, PDF examinado, 210 fontes do inventário, 211 insumos da medição, 90 imagens, 675 referências dos juízos e retificação da capa. Fontes e evidências são relidas antes/depois; mudança provoca bloqueio. A validade desta proposta termina quando os insumos congelados mudarem, até nova reconciliação explícita.

## Testes executados

```bash
python3 -m unittest discover -s apresentacoes/eniac-html/planejamento/integracao-visual-v3 -p 'test_helper.py' -v
python3 -m unittest discover -s .agents/skills/create-html-slides/tests -v
```

Sete testes locais e vinte testes oficiais passaram. O teste integral prepara uma proposta em pasta temporária com cópia do canônico, executa o gate oficial e tenta adulterar o estado FAIL: a aplicação é recusada e ambas as revisões originais permanecem intactas. Outros discriminadores cobrem pares ausentes/duplicados, escopo indevido, evidência/razão ausente, alvo UNKNOWN já preenchido, promoção indevida, hash alterado e argumentos incompletos.

## Aplicação futura, não executada

O comando `apply` exige os hashes explícitos de candidato, recibo e canônico original; relê todos os insumos e reconstrói o candidato a partir do parecer antes de qualquer escrita. Exemplo com marcadores deliberadamente inválidos:

```bash
python3 apresentacoes/eniac-html/planejamento/integracao-visual-v3/helper.py apply --candidate-sha256 HASH_LIDO_APOS_CONFERENCIA --receipt-sha256 HASH_DO_RECIBO_CONFERIDO --expected-review-sha256 580e25f66c4a4b0b148505a047986f7ef413361e57e08c2eb2fe4f997f633f9f
```

Não executar depois de reparos/renderização com outros hashes. Este pacote não aprova beleza, semântica, ciência ou apresentação integral; apenas transporta juízos identificados e mantém explícitas suas pendências.
