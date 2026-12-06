# Próxima revisão — propósito da comparação e unidade por serviço

Instrução específica deste projeto, solicitada pelo usuário em 19/11/2026.
É uma pauta editorial para a próxima revisão autorizada; não é prosa aprovada
para colar na dissertação nem comprovação de execução do desenho proposto.

## Consultar antes de redigir

- [Plano por serviço](../../../../planejamento/avaliacao-experimental/plano-associacao-por-servico-20261119.md): contrato proposto, etapas, critérios e fronteira de autorização.
- [Skill de curadoria](../../curate-chain-kg-gold/SKILL.md): entrada compartilhada, alvo/contexto, referência por serviço e tratamento de casos inseparáveis.
- Manuscrito ativo: conferir os `include` de `dissertacao-nova-versao-template-ufsc/ArquivoPrincipal.tex`; não editar versões antigas por semelhança de nome.
- Runners, prompts, seleção, reports e revisão independente vigentes na data da redação. O plano não substitui evidência de implementação ou execução.

## Levantamento de presença em 19/11/2026

Âncoras para retomada, não auditoria científica integral nem gate de aprovação:

| Arquivo em textos/ do manuscrito ativo | Âncora consultada | Uso na próxima revisão |
|---|---|---|
| introducao.tex | linhas69,76–80 e85 em diante | Localizar propósito, questão comparativa, métodos completos e perguntas auxiliares; não começar supondo que tudo esteja ausente. |
| avaliacao-experimental.tex | linhas7–11 e99–101 | Conferir unidade antiga de planilha, K=3, diagnósticos, contexto dos métodos e ressalva de que não se isola cada etapa. |
| avaliacao-experimental.tex | linha97 | Preservar a separação entre entrada de inferência e referência usada depois na avaliação. |
| metodo-vinculacao.tex | linhas9–15 | Conferir preparação antiga de linhas e processamento como unidade única, antes de narrar o novo recorte por serviço. |

Reabrir os arquivos: números de linha são localizadores históricos, não uma
garantia de conteúdo atual. Nenhum arquivo LaTeX foi alterado neste levantamento.

## Exigências para a próxima revisão

1. Explicitar o problema avaliado: associação SINAPI a partir de serviço e
   contexto previamente delimitados. Distinguir curadoria de alvo/entrada,
   construção do gold e decisão produzida pelos modelos. Declarar o que fica
   fora da avaliação; não afirmar processamento automático do PDF ao código.
2. Explicar para que serve a comparação: seleção direta da baseline versus
   método em etapas. Conferir como cada abordagem usa o KG, índice e metadados;
   não descrever a baseline como sem conhecimento do KG se isso não corresponder
   à implementação. Entradas iguais não provam contextos internos, listas de
   candidatos ou orçamentos iguais. A comparação é dos métodos completos.
3. Formular perguntas/expectativas verificáveis, sem presumir vitória: efeito
   observado em entradas dependentes de contexto versus explícitas, custo das
   etapas e pontos de perda de alternativas. Definir indicadores e análise antes
   da nova execução; diagnósticos não demonstram efeito causal de uma etapa.
   Não chamar expectativas exploratórias de hipóteses estatísticas confirmatórias
   sem delineamento e teste correspondentes.
4. Explicar por que manter memorial/ET e quantitativo separados na apresentação.
   Usar exemplos documentais conferidos ou exemplos sintéticos explicitamente
   rotulados. Não atribuir propriedades universais às origens; conferir posição
   dos atributos, dependência de títulos/contexto e informações ausentes nas
   entradas reais. A curadoria deve preservar essas características, não converter
   todos os textos em descrições padronizadas de catálogo.
5. Distinguir multiplicidade de serviços de alternativas aceitáveis do mesmo
   serviço. Quando o novo contrato estiver executado, explicar uma decisão por
   serviço e sua avaliação contra qualquer código aceitável do respectivo gold.
   Não reduzir a lista de alternativas gold para forçar resposta única.
6. Conferir a equidade: mesmo alvo/contexto literal, recorte e versão do catálogo,
   configuração rastreável, referência oculta na inferência, denominadores e
   falhas explícitos; manter dependência entre unidades da mesma fonte/projeto.
   Não apresentar resultados antigos K=3 como execução nova K=1 nem sua mera
   truncagem como nova inferência com instrução de escolha única.
7. Distribuir a explicação conforme sua função: propósito/perguntas no
   delineamento experimental; entrada e decisão no método; preparação/gold e
   controles na metodologia; erros/custo/limites nos resultados e discussão.
   Ajustar introdução/conclusão somente se a consistência do escopo exigir.

Antes de declarar o texto revisado, executar o fluxo científico integral da
skill nas unidades efetivamente alteradas e dependentes, com fontes e execução
conferidas. Esta pauta não concede aprovação, revisão humana ou autorização para
reescrever capítulos, alterar dados ou iniciar experimentos.
