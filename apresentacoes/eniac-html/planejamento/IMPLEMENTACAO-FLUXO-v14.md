# Melhorias de comunicação — v14

Autorizadas em 18/10/2026, a partir de [ANALISE-FLUXO-ROTEIRO-SLIDES-v13.md](ANALISE-FLUXO-ROTEIRO-SLIDES-v13.md). Preservar o que funciona; modificar o necessário. Versão completa, sem duração imposta. A compacta não altera este pacote: após seu fechamento, executar o [planejamento e a versão separada de12 minutos](PLANO-VERSAO-ENIAC-12MIN.md), conforme o novo pedido do autor.

## Plano e critérios

1. Dividir as antigas telas 14, 21, 26 e 31 em duas, e 27 em três: 54 telas ao todo. Manter os diagramas gerais, tubo/luminária, resultados, capas e referências.
2. Mover o consumo (antiga 38) para depois do diagnóstico (antiga 40). Atualizar numeração, remissões, metadados e testes de sequência.
3. Aproximar fala e desenho: condução da ontologia; mudanças de perspectiva e exemplo; explicação da RRF já desenhada; indicação do QR antes da capa final.
4. Esclarecer termos e rótulos: composição, classe SINAPI, família, metadados, referência, unidades dos tokens, diferença de contagens e subconjuntos. Usar a luminária no exemplo sintético de F1.
5. Preservar fontes e ressalvas com hierarquia proporcional. Separar notas de apoio da fala principal quando o detalhe não for necessário ao percurso; não esconder limitações materiais.
6. Executar testes/build, inspeção de todas as telas, exportação por script e conferência do PDF atual. Aplicar a revisão científica às mudanças reais, preservando o estatuto das partes herdadas. Não alterar resultados nem executar novos experimentos.
7. Salvar pacotes recuperáveis com commit/push; não incluir alterações da dissertação. Revisão local devido à indisponibilidade por quota dos revisores anteriores.

## Estado

Implementação e conferência visual/técnica concluídas em 18/10/2026, 10h57 (America/Cuiaba): 54 telas/falas; build, 62 testes e navegador sem falhas; PDF 54 páginas/16:9 exportado por script e todas as páginas inspecionadas. Corrigidos os cortes de legenda, os glifos que acionavam fontes substitutas e o afastamento da faixa de limitações do rodapé. Comparação tela/impressão sem divergências materiais; diagnósticos subpixel preservados.

Fechamento operacional concluído em18/10/2026, após orientação expressa do autor para simplificar a validação. Os trechos restantes e suas conexões reais foram conferidos diretamente no código/fontes; não surgiu reparo material adicional. O relatório contém54 linhas e as ressalvas aplicáveis. Os registros exaustivos históricos permanecem incompletos, sem aprovação fictícia. A próxima entrega é a versão separada de12 minutos. Ver `FECHAMENTO-APRESENTACAO.md`.

## Preservação

Restrição explícita posterior: os diagramas das antigas telas 16 (fluxo geral) e 24 (baseline) não serão alterados, incluindo seus rótulos e composição. Apenas a numeração pode mudar. Preservar `PipelineOverview`, `BaselineOverview` e seus dados de entrada.

Base recuperável: `954b3bd27`, contendo o parecer; apresentação v13 em `7fc9a3390`. Resultados publicados, marcas e arquivos de pesquisa ficam preservados. A nova quantidade de slides exige atualizar as verificações de ordem; não afrouxar testes de geometria, fidelidade ou sincronização.
