# Ajuste pontual — ícones na sequência da tela 14

Pedido do autor: apoio visual discreto, sem mudar a sequência ou prejudicar o layout. Implementação e reexame localizado por `/root`, 18/10/2026. Produção/captura v10; revisão integral continua aberta.

## Decisão visual

Um ícone Lucide de 24 × 24 px, traço 1,6, teal, no canto direito da linha já ocupada pelo número. Não foi criada uma linha extra nem reduzida a fonte: títulos continuam em 28 px, parágrafos em 24 px. Sem fundos novos, animação ou cores adicionais.

| Etapa | Ícone | Função e limite |
| --- | --- | --- |
| 01 Imagem | Imagem | Reforça a entrada visual já nomeada. |
| 02 Caminho | Ramificação | Apoia o caminho e sua estrutura, sem acrescentar operação. |
| 03 Código e origem | Arquivo com código | Reforça o vínculo documental; não representa execução de código. |
| 04 Curadoria | Controles de ajuste | Representa ajustes; não usar selo de verificação que sugira extração perfeita. |
| 05 RDF | Rede | Reforça relações; não substitui as triplas explicadas abaixo. |

Todos têm `aria-hidden="true"` e `focusable="false"`: os títulos e parágrafos continuam sendo a informação acessível, sem anúncio redundante.

## Exame e preservação

O coordenador abriu a tela 14 e seu raster PDF atuais. Os cinco ícones ficam pequenos no alto dos cartões, afastados dos títulos; não competem com as quatro setas de sequência ou com o exemplo e as triplas inferiores. Não há redução de texto, corte ou sobreposição. O arquivo/código não muda a operação documental para execução de software; os controles de curadoria não prometem correção. Parecer localizado favorável para essa ornamentação, não aprovação científica do slide ou do conjunto.

Build e 56 testes de runtime passaram; navegador percorreu 46 telas/falas sem cortes ou colisões entre textos independentes. PDF diagnóstico de 46 páginas, 960 × 540 pt, com texto e vetores: `f07b6c0db05497ee6a4b88d1380f47572173ce0ea228be4101ce217c4bd2190e`. A comparação tela/impressão não encontrou divergência acima do orçamento geométrico; mantém 1.323 diagnósticos menores, não afirma igualdade pixel a pixel entre mídias.

O verificador localizado mede os cinco ícones nas duas mídias, suas folgas, fontes, cor e setas. Confrontou as 92 imagens com a base `aad84d8374d751a1f0a5d86f44e7a2a329bd4ee1`: **90 permanecem idênticas por bytes; mudaram apenas as duas da tela 14**. Os 45 outros corpos renderizados, todas as falas e textos visíveis foram preservados. Roteiro, dados/resultados, ilustrações de domínio e diagramas não mudaram. O material científico composto v10 é byte a byte igual ao v9; a captura DOM e os recibos técnicos foram atualizados porque a produção mudou. [Recibo](../validacao/regressao-icones-construcao-v10.json).

## Retomada

A inspeção anterior de 22 imagens de contexto/ontologia foi preservada em [seu registro parcial](reconciliacao-visual-estaveis-v9/REEXAME.md); nenhum dos 66 pares foi promovido durante a interrupção. Retomar a integração visual e científica na produção atual, com correspondência explícita; preservar os pareceres v9 e as pendências, inclusive C04/15. Não iniciar a versão compacta nem chamar este PDF diagnóstico de entrega definitiva.
