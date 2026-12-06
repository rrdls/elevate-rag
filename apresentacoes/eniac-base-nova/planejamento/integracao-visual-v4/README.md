# Reconciliação visual para o inventário v4 — proposta, não aplicada

O candidato reconcilia exatamente os 360 pares T01/T02/T03/V01/V02/V03/V04/V05. Os outros 185 objetos C01–C04/G01–G05 conservam literalmente seus bytes e estados na revisão v4. Não existe operação `apply` neste helper; a conferência e eventual aplicação pertencem ao coordenador, após revisão independente do integrador.

Resultado real: **360 PASS locais transportados/reexaminados e 185 UNKNOWN preservados**. O gate oficial continua `REJECTED_RECORD`, com 555 pendências esperadas dos 185 pares não examinados neste pacote. Não é aprovação científica ou da apresentação integral.

## Arquivos principais

- `candidato/proposta-review.json`: SHA256 `e2d81d54b2f1578217f325c8eef374d54b8709536600ffccfb6bd5b24893bb43`.
- `candidato/reconciliacao.json`: SHA256 `5e731ca3a2bfbd11c5bf05e9ba35c095aeb2c7a61ef1e1fca411ce28967441f0`.
- `candidato/execucao.json`: SHA256 `9fcff443fa7ea6b71402b0e5cb26ddd8df7447148840beccd0a9b7a382650020`.
- `candidato/gate-diagnostico.json`: SHA256 `5fc6a33ed68987263814cc22c3dd8ccd2ea502878f5e9854350a4a8d8c3ffc47`.
- `candidato/pares-reconciliados.json`: os 360 juízos com origem exata, razões, premissas por critério e evidências novas.
- `medicoes-atuais.json`: nova medição das 45 telas nas duas mídias, 2.412 pares de contraste, fontes efetivas CDP e 45 MediaBoxes relidas. Não gera julgamentos estéticos.
- `parecer-complementar.json`: cinco juízos novos e explicitamente examinados; não foram inferidos da igualdade das imagens.

O canônico real `validacao/slides-review-v4.json` permaneceu com SHA256 `7bdfe45d489f3154cdbd9e92c2a8464fab9ab430625820cc91d2e59a5350a7ee` antes/depois. PDF atual: `bd95efaa3ba019b286b6354d3090a5448309a8f4e01607906e38b1ccea34ae88`; inventário v4: `12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc`.

## De onde vêm os julgamentos

| Origem | Pares | Condição de uso |
| --- | ---: | --- |
| Canônico histórico v2 | 318 | 40 telas sem mudança de pixels; fonte/papéis/CSS/MediaBox atuais conferidos. V05 de 17/36 é excluído desta transferência porque suas falas mudaram. |
| Reparos visuais v1 | 21 | Sete critérios de 19/32/33, com imagens atuais iguais às examinadas e tipografia/fala/papéis conferidos. V02 não foi presumido. |
| Reparos visuais v2 | 16 | Oito critérios de 1/45, imagens e dados atuais correspondentes ao parecer v2. |
| Complemento atual | 5 | V02 completo de 19/32/33 e V05 de 17/36 reexaminados explicitamente; dez imagens atuais abertas individualmente. |

As seis verificações unitárias incluem troca de bytes de arquivo temporário no mesmo caminho, omissão/duplicação de par, tentativa de transportar aprovação para C01, mudança de fonte/papel/geometria/fala apesar de pixels iguais e manutenção de um FAIL científico fora do escopo. Estados FAIL/UNKNOWN de uma origem não são promovidos pelo helper. Premissa necessária não demonstrada rebaixa um PASS herdado para UNKNOWN; não houve tal pendência residual nesta execução.

## Correspondência não é aprovação automática

`regressao-reparos-v5.json` e `v6.json` foram confrontados com os bytes reais de `git show` dos dois checkpoints e os PNGs atuais. As 80 imagens das 40 telas não alteradas são idênticas à base; as dez imagens dos cinco slides reparados usam suas rechecagens próprias. Fontes efetivas foram novamente confrontadas por nó/papel, não só por `document.fonts.check`. Os tamanhos SVG do complemento V02 usam a transformação efetiva, não apenas o atributo `font-size`.

Para V03 da tela 5, o coletor conserva dois registros de fundo variável (screen/print). A reconciliação não os transforma em branco: o texto continua #475569, o código do padrão hachurado é idêntico à base e os extremos previamente examinados conservam 7,5777:1 no branco e 5,1038:1 na hachura #CBD5E1. Os 2.410 pares sólidos atuais não têm contraste abaixo de 4,5.

As notas de 18 px dos gráficos 32/33 são exceções localizadas e justificadas no complemento: escala e unidade também estão no gráfico; a definição e a ressalva já têm preparação no corpo/fala das telas pertinentes. Isso não permite ocultar uma nova condição central em fonte pequena. A concordância com essa classificação é um ponto explícito de conferência do coordenador/revisor.

## Evidência durável e limites dos registros históricos

`candidato/evidencias/` preserva cópias byte a byte dos registros de entrada e a comparação histórica recuperada do checkpoint. Os 45 arquivos `pagina-NN.json` contêm os dados atuais localizados de cada página, incluindo fonte/cores/caixas/fala, com vínculo à captura integral. Os juízos candidatos apontam a PNGs atuais, a essas provas locais e às cópias duráveis das origens — não aos hashes antigos de `navegador.json`, `exportacao-pdf.json` ou PDF sobrescritos.

Os JSON históricos preservados naturalmente contêm os caminhos e hashes que tinham quando foram escritos. **Esses campos internos históricos não são declarados provas correntes.** Sua função neste pacote é localizar o juízo e comparar tipografia/papéis; a prova de renderização atual vem das novas medições, imagens e inventário. Não se substituiu um hash antigo de PDF por outro sem reler a geometria e confrontar as imagens.

O recibo de execução lista 283 arquivos vinculados; uma conferência adicional releu todos eles e todas as evidências ativas da proposta. Alteração posterior invalida o vínculo afetado. Não houve edição de produção, roteiros, fontes científicas, canônicos ou Git.

## Comandos executados

```bash
node apresentacoes/eniac-html/planejamento/integracao-visual-v4/medir-premissas.mjs
node --test apresentacoes/eniac-html/planejamento/integracao-visual-v4/test-helper.mjs
node apresentacoes/eniac-html/planejamento/integracao-visual-v4/helper.mjs --expected-target-sha256 7bdfe45d489f3154cdbd9e92c2a8464fab9ab430625820cc91d2e59a5350a7ee
python3 -m unittest discover -s .agents/skills/create-html-slides/tests -v
```

Seis testes locais e vinte oficiais passaram. A preparação recusa uma pasta `candidato/` já existente para não apagar histórico. O comando exato do gate e seu código 1 esperado estão registrados em `candidato/execucao.json`; não são erro de execução ocultado, mas rejeição pelas 185 pendências fora do escopo.
