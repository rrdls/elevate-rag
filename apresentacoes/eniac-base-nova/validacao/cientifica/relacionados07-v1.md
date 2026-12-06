## Trabalhos relacionados — ENIAC07

Para situar a proposta, vou organizar os antecedentes por seus objetivos, e não como uma lista de limitações individuais. Na primeira linha, há trabalhos voltados ao processamento de textos de custos e contratação: classificação hierárquica e extração de informações de descrições de custos [Gatto et al., 2025], além de dados em português para classificação multirrótulo, com ampliação sintética do treinamento [Sousa et al., 2025]. Nosso objetivo específico é associar uma descrição a serviços identificados por códigos SINAPI.

Esse objetivo se enquadra na vinculação de entidades, ou Entity Linking, cuja organização pode distinguir geração de candidatos e ordenação ou desambiguação [Sevgili et al., 2022]. No nosso caso, os candidatos são serviços de um catálogo técnico. Portanto, a questão não é somente reconhecer a categoria do objeto ou extrair uma característica, mas usar essas informações para chegar aos registros de referência. A comparação experimental será feita entre estratégias para essa mesma tarefa; os estudos relacionados não são comparadores numéricos diretos.

Na segunda linha, a combinação de grafos e grandes modelos de linguagem já está presente: há propostas para gestão de informações de ativos, incluindo criação do grafo e consultas [Boscariol et al., 2024]. Também há recuperação de propriedades e relações de modelos de edificações em IFC, um padrão de representação dessas informações [Iranmanesh et al., 2025]. E há seleção de produtos sustentáveis que estrutura informações e as relaciona a requisitos em um grafo [Stellmacher et al., 2025]. Por isso, não apresentamos a simples combinação de LLM e grafo como a novidade, nem afirmamos que os antecedentes não utilizam requisitos técnicos.

A lacuna que delimitamos no artigo está no tratamento conjunto da vinculação a serviços padronizados e do uso operacional do conhecimento do catálogo nas etapas que antecedem a seleção final. Em nossa proposta, esse conhecimento é representado no grafo SINAPI: classes, cadernos técnicos, componentes e pares de atributo e valor oferecem opções para as decisões e permitem recuperar os serviços candidatos. Assim, a contribuição não é apenas consultar um grafo ao final ou trocar o nome de uma base por SINAPI, mas organizar essa interação ao longo da vinculação. A delimitação se refere ao recorte e às tarefas dos estudos examinados, não a uma afirmação de inexistência de toda solução semelhante na literatura.

O procedimento também preserva saídas intermediárias para examinar em que etapa se perde a referência; isso é uma característica da nossa proposta, não uma alegação de que todos os outros trabalhos sejam desprovidos de rastreabilidade. No próximo slide, vou mostrar como essa organização aparece no fluxo completo, separando a preparação do grafo e seu uso na vinculação.

## Terminologia do recorte — ENIAC12

Nesse recorte, são 3.174 serviços, 35 cadernos técnicos, 307 grupos normalizados, 133 tipos de atributos e 1.227 valores.

## Lembrete de sigla — ENIAC16

RRF (Reciprocal Rank Fusion) [Cormack et al., 2009].

