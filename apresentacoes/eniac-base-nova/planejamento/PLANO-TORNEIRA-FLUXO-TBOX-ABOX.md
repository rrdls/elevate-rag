# Exemplos da torneira e ajustes finos — ENIAC

19/10/2026. Público: pesquisadores de Computação, sem pressupor Engenharia Civil. Versão ENIAC apenas; preservar a completa. Usar as skills de slides e escrita científica, com revisão operacional localizada e conferência científica das proposições novas.

**Executado e conferido.** Dois exemplos opcionais em09/11; ontologia anterior em10; título15 e baseline18. Roteiros/notas/PDF atualizados. Gate localizado,75 testes,36 telas/notas e comparação tela/impressão passaram. Evidências e limites no relatório único `compacta/REVISAO.md`; os dois exemplos não cabem automaticamente no orçamento anterior sem pular ou reensaiar.

## Escopo e ordem

| Pedido (numeração anterior) | Implementação prevista |
| --- | --- |
| 08: preservar diagrama e mencionar SPARQL | Apenas texto da legenda interna: “Grafo: expansão e recuperação via SPARQL.” Sem mover nós, setas ou coordenadas. |
| Após08: exemplo do fluxo com a torneira | Nova tela09, com a mesma descrição, valores de classe/grupo/caderno/família/atributos e recuperação conferidos no grafo. Não inventar execução histórica do LLM. |
| 09: preservar ontologia e acrescentar TBox/ABox | Ontologia existente passa a10; nova11 relaciona declarações reais do esquema e instâncias do serviço100854. Não desenhar domínio/alcance ou axiomas que o RDF não declara. |
| 13: precisar o título | Passa a15 com “Extração de atributos da descrição”. Conteúdo e composição preservados. |
| 16: respiro no primeiro bloco offline | Passa a18: acrescentar20px à direita do primeiro bloco, encurtando apenas sua seta de saída; restante do diagrama e completa intactos. |

As duas telas novas são aprofundamentos opcionais; não prometer que cabem no orçamento anterior de12min. Mantê-las com tempo reservado zero no plano curto, explicitando que o apresentador deve pular ou reensaiar. Atualizar índice, roteiro oral e notasN com36 telas e manter referências/capas. Referências numéricas do roteiro precisam acompanhar os deslocamentos.

## Evidência e limite do exemplo

A dissertação nova apresenta um percurso observado para o tubo PVC, registro0523, em `textos/metodo-vinculacao.tex`, seção “Exemplo completo de funcionamento”; a discussão TBox/ABox está em `textos/grafo-sinapi.tex`, subseção “Esquema conceitual”. Essas estruturas orientam a explicação, mas seus valores não serão transplantados para a torneira.

O revisor encontrou somente torneira de jardim e torneira-bóia nos traces com prompt inicial preservado. Não há registro histórico identificado da entrada didática com sensor. Para o mesmo caso dos slides04/13, as escolhas e a seleção do LLM serão explicitamente didáticas, com valores reais do catálogo. **O autor confirmou essa opção após o esclarecimento**, pedindo o encadeamento explícito entre classe, consulta ao grafo, caderno e demais etapas. Não chamar consulta determinística de nova execução do pipeline.

Confirmado no RDF local: serviço100854, INHI, grupo `APARELHOS_SANITARIOS_METAIS_VALVULAS_E_REGISTROS`, caderno `SINAPI-CT-LOUCAS-E-METAIS`, componente originalTORNEIRA ligado à família normalizadaTORNEIRA; acabamentoCROMADA, instalaçãoMESA, tipoLAVATORIO e acionamentoSENSOR DE PRESENÇA. Consulta local ao método `search_services` com esses pares e grupo retornou12 candidatos;100854 recebeu4 coincidências. A consulta não exige igualdade de todos os atributos, portanto não representa doze serviços integralmente compatíveis. GraphDB não está acessível nesta sessão; não alegar consulta remota executada. Fonte de verdade: RDF, esquema e código, não README.

## Composição e aceitação

- Reusar a ilustração aprovada da torneira, paleta navy/teal, traçoLucide e moldura1600×900; não gerar nova imagem desnecessária.
- Fluxo: descrição; quatro escolhas contextuais; quatro pares de atributos; recuperação com dados reais; seleção explicitamente ilustrada. Separar interpretação/decisão doLLM e consulta/programa. Mostrar que coincidência pontua, não prova compatibilidade.
- TBox/ABox: declarações reais de tipos e propriedades à esquerda; serviço, componente e valor concretos ligados à direita. Identificadores longos abreviados só para apresentação; não usar categoriaINHI como classe ontológica do serviço. `COMPONENTE` é `owl:ObjectProperty`; `ACIONAMENTO` é apenas `rdf:Property` no RDF consultado, sem promover esta última a uma declaração mais específica.
- Atualizar testes existentes para36telas e novos IDs sem relaxar conservação de dados/diagrama. Verificar36notas, roteiro oral e todas as páginas do PDF; comparar conteúdo/composição das telas herdadas, descontando a renumeração.
- Build, testes, navegador e exportaçãoPDF com inspeção das telas novas/afetadas; registrar achados e limites em `compacta/REVISAO.md`; commit/push por pacote, preservando mudanças alheias.
