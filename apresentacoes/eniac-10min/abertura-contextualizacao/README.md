# ENIAC — abertura contextual

Uma nova tela, **Do projeto ao orçamento**, foi inserida na posição 2, antes do exemplo do tubo. As 13 telas anteriores, incluindo imagens, notas e demais conteúdos, foram preservadas. A sequência vigente tem 14 telas.

- [PDF atual](entrega/eniac-sinapi-com-contextualizacao.pdf)
- [PowerPoint com as 14 notas integrais](entrega/eniac-sinapi-com-contextualizacao.pptx)
- [Roteiro integral para estudo](ROTEIRO-FALA-COM-CONTEXTO.md)
- [Planejamento salvo antes da execução](PLANEJAMENTO.md)
- [Texto e fala da abertura](NOVA-ABERTURA.md)
- [Fonte da contextualização](BIBLIOGRAFIA.md)
- [Andamento canônico](ANDAMENTO.md)

[Abrir a nova tela no aplicativo local](http://127.0.0.1:4311/project/20261015231124-eniac-sinapi-vers-o-replanejada-h53x?slide=2). [Apresentar desde a capa](http://127.0.0.1:4311/project/20261015231124-eniac-sinapi-vers-o-replanejada-h53x?slide=1&mode=play).

Versão nativa/exportada: `0557356a-881d-406f-aeb0-a0e1babee00b`. O [ponteiro vigente](../VERSAO-ATUAL.json) identifica os arquivos atuais; o [ponteiro anterior](VERSAO-ANTERIOR-13-TELAS.json) preserva a entrega de 13 telas.

## Verificações e limites

O [texto/fala e suas fronteiras](gate-texto.json) passaram pelo gate da skill científica: 38 unidades e 461 critérios. O [objeto renderizado](gate-objeto.json) tem revisão independente própria: 5 unidades e 53 critérios. O escopo não é uma recertificação do restante da apresentação.

A [preservação nativa](preservacao-verificada.json), as [exportações](exportacoes-verificadas.json), a [comparação das páginas do PDF](pdf-preservacao-verificada.json), o [roteiro integral](roteiro-verificado.json) e a [navegação](navegador-verificado.json) têm recibos próprios. O PowerPoint preserva as imagens e inclui notas nativas em texto; o conteúdo visual não é editável como formas vetoriais.

O Browser interno do Codex não estava disponível. A imagem e as superfícies reais do aplicativo foram inspecionadas em Chromium independente, incluindo a sequência capa → abertura → exemplo. Isso não equivale a ensaio humano ou teste no projetor.

**Não houve cortes nem reequilíbrio de duração.** Os tempos nas notas e os contadores impressos das telas antigas são históricos e continuam preservados. Não se afirma adequação da nova sequência a 10 ou 12 minutos.

A próxima atividade, registrada no [roadmap](../ROADMAP.md), é uma análise separada e minuciosa de cada slide e de sua fala, sem alterar o material automaticamente.

Para repetir as verificações locais, com o aplicativo ativo: `node executar-testes.mjs`. Consulte `testes-verificados.json`, `pacote-verificado.json` e, após o envio, `ENVIO-GIT.json`.
