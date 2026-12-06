# Roteiro integral de fala — ENIAC com contextualização

Sequência atual de 14 telas. A abertura contextual ocupa a posição 2; os corpos integrais das 13 falas anteriores são preservados. Não houve ajuste de duração nesta rodada, por pedido do usuário. Os tempos e acumulados nas notas antigas são históricos; não representam o novo percurso. As chamadas bibliográficas servem ao estudo e não precisam ser pronunciadas.

## Slide 01 — Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items

Olá, sou Renato Ramos, da UFSC. Este trabalho tem coautoria de Renato Fileto, também da UFSC, e Diego Calvetti, da Pontificia Universidad Católica de Chile. Investigamos a associação de descrições de projetos a serviços de referência, combinando modelos de linguagem e grafo de conhecimento.

## Slide 02 — Do projeto ao orçamento

Antes de falar em modelos e grafos, vamos situar a tarefa na orçamentação de uma obra.

O orçamento parte dos serviços previstos no projeto: é preciso identificar o que será executado, medir as quantidades e estimar os custos unitários [TCU, 2014]. O custo unitário é o custo de uma unidade de serviço, e a planilha reúne descrições, unidades, quantidades e valores dos itens [TCU, 2014].

Nosso recorte é associar a descrição de um serviço à sua referência no catálogo. Não estimamos as quantidades nem calculamos o orçamento completo.

É essa associação que vamos acompanhar agora em um exemplo de instalação.

## Slide 03 — Da descrição ao serviço de referência

O SINAPI é o Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Neste trabalho, queremos associar uma descrição de projeto a um serviço identificado por código nesse catálogo.

Vamos acompanhar um tubo para esgoto, com dimensão nominal de 100 milímetros. O alvo da associação não é simplesmente o material tubo: por exemplo, o serviço 89714 inclui seu fornecimento e sua instalação em uma condição específica [CAIXA, 2023].

Identificamos serviços, não calculamos um orçamento completo. A dificuldade é que a descrição pode omitir diferenças usadas pelo catálogo para distingui-los.

## Slide 04 — O mesmo tubo, condições diferentes

No caderno de esgoto, os ramais são trechos horizontais que recebem o esgoto dos pontos de coleta [CAIXA, 2023]. As prumadas são encaminhamentos verticais de queda ou de ventilação [CAIXA, 2023]. Os subcoletores aéreos recebem o esgoto dos tubos de queda e o conduzem às tubulações enterradas [CAIXA, 2023].

Para tubos de dimensão nominal de 100 milímetros, o caderno distingue os serviços 89714, em ramal; 89800, em prumada; e 89848, em subcoletor aéreo [CAIXA, 2023].

A descrição que usamos como exemplo não informa essa posição. Por isso, sua referência aceita alternativas, em vez de presumir um único código. Nossa proposta é representar explicitamente essas distinções e investigar seu uso na vinculação das descrições aos serviços.

## Slide 05 — Textos de custos: classificar e estruturar

Antes de detalhar nossa representação, vou situar duas linhas de trabalhos relacionados. Na primeira, o foco está nos textos usados em processos de custos.

Gatto e colaboradores propõem classificar descrições de custos em uma taxonomia de três níveis e extrair informações para uma base de dados [Gatto et al., 2025]. Sousa e colaboradores apresentam um conjunto rotulado de tarefas de contratos públicos portugueses para classificação multirrótulo, com ampliação do treinamento por dados sintéticos [Sousa et al., 2025].

No nosso estudo, categorias são decisões intermediárias: a saída pretendida são códigos de serviços SINAPI. O exemplo do tubo termina em serviços de fornecimento e instalação, não em uma categoria genérica. Esse é o alvo que orienta a representação e a consulta que vou mostrar.

## Slide 06 — Grafos com modelos de linguagem: qual tarefa?

A segunda linha combina modelos de linguagem e grafos, redes de entidades e relações [Boscariol et al., 2024]. Boscariol e colaboradoras propõem usar modelos para extrair informações de documentos, organizá-las em um grafo e apoiar consultas na gestão de ativos construídos [Boscariol et al., 2024]. Iranmanesh e colaboradoras usam uma representação em grafo de modelos digitais de edificações para recuperar propriedades e relações por perguntas em linguagem natural [Iranmanesh et al., 2025].

Não estou comparando os resultados numéricos desses estudos aos nossos. No nosso estudo, o alvo são os serviços SINAPI. O grafo oferece opções nas decisões intermediárias e permite consultar e ordenar candidatos antes da seleção final. O próximo passo é explicitar quais entidades e relações decidimos representar.

## Slide 07 — A ontologia organiza o que será consultado

Começamos pelo modelo de representação. Nossa ontologia declara tipos de entidade e propriedades: distingue serviços, componentes, cadernos técnicos, atributos e valores. A partir desse esquema, registramos serviços concretos e suas relações.

A terminologia corresponde à TBox; as asserções sobre instâncias, à ABox [Herman, 2005]. Aqui, essa distinção separa esquema e registros, sem alegar uma axiomatização completa do domínio.

Conservamos o componente original e o associamos a uma família normalizada. Selecionar a família TUBO preserva as variantes de instalação: organiza a navegação, sem declarar componentes iguais. Como preencher essa representação a partir dos documentos?

## Slide 08 — Da documentação ao grafo

Os cadernos técnicos apresentam composições com código, descrição e árvores de fatores [CAIXA, 2023]. Extraímos imagens e usamos leitura multimodal para solicitar o caminho ativo: a sequência destacada de nós da raiz à folha, separada das alternativas visíveis.

Na composição 89714, o caminho passa pelo componente instalado em ramal e pela dimensão nominal de 100 milímetros [CAIXA, 2023]. Reunimos caminhos com prefixos comuns e associamos as folhas aos códigos e às descrições extraídos do texto das páginas.

Representamos essas informações como entidades e relações, incorporando organização e normalização. Os registros mantêm documento, página e imagem de origem quando disponíveis.

Isso permite localizar a origem, mas não garante leitura documental perfeita. A construção inclui decisões de curadoria e permanece sujeita a erros.

## Slide 09 — Um serviço concreto no grafo

O serviço 89714 está ligado ao caderno de esgoto, ao componente original instalado em ramal e ao valor de dimensão nominal de 100 milímetros.

Usamos RDF, um modelo de relações em triplas: sujeito, predicado e objeto [W3C, 2014]. Neste registro, uma dessas relações liga o serviço ao recurso de valor pela propriedade de dimensão nominal.

O componente original aponta para a família TUBO. Selecionada a família, percorremos a relação no sentido inverso para recuperar os originais, preservando as variantes para a vinculação.

## Slide 10 — Interpretar, consultar, selecionar

A vinculação tem três movimentos: interpretar, consultar e selecionar. Na interpretação, o modelo recebe a descrição e opções obtidas do grafo. O modelo seleciona a categoria e o grupo funcional, que reúne serviços por função, como esgoto; depois, caderno, componente e atributos.

No exemplo, o percurso pode selecionar o contexto de esgoto, a família TUBO e a dimensão de 100 milímetros. Essa é uma explicação didática do mecanismo, não uma nova execução.

Na consulta, expandimos a família para os originais. Caderno, componente e grupo funcional informado delimitam os serviços. Coincidências de atributos somam pontos: não exigimos que todos coincidam. Reunimos resultados, removemos códigos duplicados, ordenamos por pontuação decrescente e limitamos a lista a k candidatos.

Pedimos ao modelo até três códigos dessa lista. A instrução para copiar não garante, sozinha, sua validade. Separamos interpretação linguística de consulta e ordenação explícitas. Como avaliar essa combinação?

## Slide 11 — Duas rotas, uma regra de acerto

O comparador combina busca híbrida e seleção pelo modelo. Na busca densa, um codificador transforma os textos em vetores, comparados por similaridade [Qwen3-Embedding]. Na lexical, pontuamos termos compartilhados por sua frequência e pelo comprimento das descrições dos serviços [FastEmbed 0.8.0]. Na fusão, posições mais altas em cada lista contribuem mais para a soma final [Qdrant, s.d.]. O modelo escolhe até três códigos entre os candidatos.

Avaliamos 354 descrições com referência não vazia, de três projetos, usando um catálogo de 3.174 serviços de duas classes de instalações, que incluem água, esgoto e eletricidade. Nas decisões, usamos GPT-5.4 nano e Gemini 3.1 Flash Lite, com limites de cinco, dez e quinze candidatos.

Hit@3 conta acerto quando pelo menos um código devolvido pertence à referência. Não exige que todas as saídas estejam corretas.

## Slide 12 — Hit@3 maior nos seis pares observados

Os resultados comparam os mesmos 354 casos em seis pares de condições: dois modelos, cada um com três limites de candidatos. A proposta apresentou Hit@3 maior nos seis pares observados.

Na melhor condição da proposta, Gemini 3.1 Flash Lite com até quinze candidatos, o Hit@3 foi de 96,61%, contra 82,49% do comparador híbrido na mesma condição. São 342 descrições com acerto, contra 292, uma diferença de 14,12 pontos percentuais.

A comparação é entre implementações completas; não isola o efeito causal da ontologia. Observamos maior presença de pelo menos um código aceitável entre as saídas, nesse conjunto de casos.

## Slide 13 — Contrapartida e alcance

Na mesma condição, Gemini com quinze candidatos, a média de tokens atribuídos por descrição foi 2,64 vezes a do comparador híbrido. Isso não é uma medida de preço ou latência.

O resultado está restrito a descrições com referência não vazia e a duas classes de instalações. A referência foi conferida por mim, engenheiro civil, com sugestões automáticas e consulta ao grafo e aos documentos SINAPI. Não há uma segunda anotação independente documentada. Portanto, não demonstramos aqui desempenho para rejeitar serviços incompatíveis nem para qualquer domínio da construção.

## Slide 14 — Representação explícita, uso operacional, evidência

Construímos uma representação que conecta serviços, documentos, componentes e características, e um método que utiliza essas relações na vinculação. No recorte avaliado, obtivemos Hit@3 maior que o comparador, com mais tokens na condição destacada. A contribuição reúne representação explícita, uso operacional e evidência comparativa delimitada. Obrigado.
