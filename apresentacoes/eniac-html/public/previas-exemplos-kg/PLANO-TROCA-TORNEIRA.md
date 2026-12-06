# Troca do exemplo para torneira — implementação autorizada

Prévia aprovada pelo autor; implementação autorizada em 18/10/2026, incluindo o slide 08 da compacta e o roteiro. Troca implementada, conservando tabelas, mecanismos, resultados e diagramas gerais. Verificações e exportações são registradas nos relatórios operacionais das apresentações.

## Prévia

- Manter as três imagens, códigos e quatro atributos já consultados.
- Usar chamadas de fundo teal claro com setas curvas para sensor de presença, botão de pressão e alavanca. Evitar setas decorativas nos demais atributos.
- Preservar a imagem original `01-torneira.png`; a nova versão é `01-torneira-v2-setas.png`.
- `100854` está explicitamente classificado como INHI no KG, caderno Louças e metais, grupo ASLM. Âncora: `src/sinapi_graphdb/kg/sinapi_kg.ttl`, recurso `servico/SINAPI_CT_LOUCAS_E_METAIS/100854`, propriedades `classeSinapiCodigo`, `fonteSinapi` e `pertenceAClasseSinapi`.

## Telas afetadas na próxima etapa

| Versão / tela | Ajuste planejado, conservando a estrutura |
| --- | --- |
| Compacta 04 | Contextualizar torneiras cromadas de mesa para lavatório; deixar o acionamento inicialmente não informado para mostrar alternativas. Usar as imagens, códigos e chamadas, sem reformular o layout. |
| Compacta 08 / completa 13 | Mostrar a árvore documental da composição 100854, com o caminho TORNEIRA → LAVATÓRIO → CROMADA → MESA → SENSOR DE PRESENÇA. Trocar o bloco verde repetido pela imagem aprovada da torneira com chamada para o sensor. Distinguir construção do grafo de interpretação da entrada. |
| Completa 12, 15 e transições 23/25 | Ajustar as transições de exemplo e a ponte caminho → triplas para acompanhar a torneira; anunciar explicitamente a retomada do tubo onde ele permanece. |
| Compacta 12 / completa 21 | Trocar a entrada, imagem e quatro linhas por ACABAMENTO, INSTALACAO, TIPO e ACIONAMENTO. Atualizar o ramo para INHI / Louças e metais / TORNEIRA. Explicitar agora o sensor de presença na descrição. Manter tabela e distinção entre exemplo e execução observada. |
| Compacta 13 / completa 22 | Trocar as quatro colunas e os serviços por 100854, 106779 e 106778. O confronto consultado preserva a conta didática 4/3/3; não é um novo ranking experimental. |
| Compacta 14 / completa 24 | Retomar os três códigos das torneiras e seu contexto na seleção. Manter o layout e a distinção entre instrução, pertencimento à lista e compatibilidade técnica. A tela 24 atual da completa é a seleção, não o diagrama geral protegido que antes tinha esse número. |
| Completa 39 | Substituir a retomada sintética da luminária no exemplo de F1. Conservar a conta 50% por meio de um par coincidente e um par de acionamento divergente; não usar respostas inventadas como observações. |
| Compacta 31 / completa 51 | Incorporar a referência do caderno Louças e metais, versão AF_02/2026, e conferir as citações das novas descrições. Preservar as demais referências pertinentes. |
| Falas, dados e verificações | Sincronizar roteiro mestre, roteiro compacto, dados do exemplo, saídas compiladas e testes pertinentes à troca. Rever as transições vizinhas, exportar e examinar os PDFs afetados somente quando a implementação for autorizada após a prévia. |

## Restrições para a implementação

As imagens geradas serão usadas como ilustrações, não como uma captura de slide inteiro. Títulos, códigos, tabelas e fórmulas continuam em HTML/texto nativo. Preservar resultados, conclusões, limites, exemplos documentais/observados do tubo e os diagramas gerais protegidos: completa 17/26 e compacta 11/15.

Os três serviços pertencem à mesma família; no registro 106778 existe também APLICACAO = PCD. Esse atributo extra não deve ser atribuído à entrada genérica nem apagado dos metadados oficiais. As quatro chaves pontuadas do exemplo estão em `evidencias-kg.json`; nomes legíveis dos acionamentos não podem trocar silenciosamente os valores registrados SENSOR DE PRESENÇA, FECHAMENTO AUTOMÁTICO e COM ALAVANCA.

O lavatório e a bancada das imagens são contexto visual, não novos itens incluídos no serviço da torneira. As setas indicam peças físicas de acionamento, não fluxo de água ou relações do grafo. Nenhuma mudança no KG, padrão de referência, resultados experimentais ou dissertação faz parte da troca didática.
