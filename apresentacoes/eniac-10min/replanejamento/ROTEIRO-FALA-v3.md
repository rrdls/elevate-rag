# Roteiro integral de fala — ENIAC

Texto para estudo e ensaio. Consulte o estado da verificação no painel ANDAMENTO.md. Os tempos são metas editoriais, não um ensaio cronometrado. Leia em voz alta apenas os parágrafos de fala; títulos, tempos e chamadas bibliográficas são apoio de estudo. As referências ficam documentadas separadamente e não precisam ser pronunciadas.

## Slide 01 — Título e autoria

Tempo-alvo: 20 segundos. Acumulado: 0:20.

Olá, sou Renato Ramos, da UFSC. Este trabalho tem coautoria de Renato Fileto, também da UFSC, e Diego Calvetti, da Pontificia Universidad Católica de Chile. Investigamos a associação de descrições de projetos a serviços de referência, combinando modelos de linguagem e grafo de conhecimento.

## Slide 02 — Da descrição ao serviço de referência

Tempo-alvo: 45 segundos. Acumulado: 1:05.

O SINAPI é o Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Neste trabalho, queremos associar uma descrição de projeto a um serviço identificado por código nesse catálogo.

Vamos acompanhar um tubo para esgoto, com dimensão nominal de 100 milímetros. O alvo da associação não é simplesmente o material tubo: por exemplo, o serviço 89714 inclui seu fornecimento e sua instalação em uma condição específica [CAIXA, 2023].

Identificamos serviços, não calculamos um orçamento completo. A dificuldade é que a descrição pode omitir diferenças usadas pelo catálogo para distingui-los.

## Slide 03 — O mesmo tubo, condições diferentes

Tempo-alvo: 55 segundos. Acumulado: 2:00.

No caderno de esgoto, os ramais são trechos horizontais que recebem o esgoto dos pontos de coleta [CAIXA, 2023]. As prumadas são encaminhamentos verticais de queda ou de ventilação [CAIXA, 2023]. Os subcoletores aéreos recebem o esgoto dos tubos de queda e o conduzem às tubulações enterradas [CAIXA, 2023].

Para tubos de dimensão nominal de 100 milímetros, o caderno distingue os serviços 89714, em ramal; 89800, em prumada; e 89848, em subcoletor aéreo [CAIXA, 2023].

A descrição que usamos como exemplo não informa essa posição. Por isso, sua referência aceita alternativas, em vez de presumir um único código. Nossa proposta é representar explicitamente essas distinções e investigar seu uso na vinculação das descrições aos serviços.

## Slide 04 — A ontologia organiza o que será consultado

Tempo-alvo: 55 segundos. Acumulado: 2:55.

Começamos pelo modelo de representação. Nossa ontologia declara tipos de entidade e propriedades: distingue serviços, componentes, cadernos técnicos, atributos e valores. A partir desse esquema, registramos serviços concretos e suas relações.

A terminologia corresponde à TBox; as asserções sobre instâncias, à ABox [Herman, 2005]. Aqui, essa distinção separa esquema e registros, sem alegar uma axiomatização completa do domínio.

Conservamos o componente original e o associamos a uma família normalizada. Selecionar a família TUBO preserva as variantes de instalação: organiza a navegação, sem declarar componentes iguais. Como preencher essa representação a partir dos documentos?

## Slide 05 — Da documentação ao grafo

Tempo-alvo: 60 segundos. Acumulado: 3:55.

Os cadernos técnicos apresentam composições com código, descrição e árvores de fatores [CAIXA, 2023]. Extraímos imagens e usamos leitura multimodal para solicitar o caminho ativo: a sequência destacada de nós da raiz à folha, separada das alternativas visíveis.

Na composição 89714, o caminho passa pelo componente instalado em ramal e pela dimensão nominal de 100 milímetros [CAIXA, 2023]. Reunimos caminhos com prefixos comuns e associamos as folhas aos códigos e às descrições extraídos do texto das páginas.

Representamos essas informações como entidades e relações, incorporando organização e normalização. Os registros mantêm documento, página e imagem de origem quando disponíveis.

Isso permite localizar a origem, mas não garante leitura documental perfeita. A construção inclui decisões de curadoria e permanece sujeita a erros.

## Slide 06 — Um serviço concreto no grafo

Tempo-alvo: 45 segundos. Acumulado: 4:40.

O serviço 89714 está ligado ao caderno de esgoto, ao componente original instalado em ramal e ao valor de dimensão nominal de 100 milímetros.

Usamos RDF, um modelo de relações em triplas: sujeito, predicado e objeto [W3C, 2014]. Neste registro, uma dessas relações liga o serviço ao recurso de valor pela propriedade de dimensão nominal.

O componente original aponta para a família TUBO. Selecionada a família, percorremos a relação no sentido inverso para recuperar os originais, preservando as variantes para a vinculação.

## Slide 07 — Como a descrição percorre o grafo

Tempo-alvo: 70 segundos. Acumulado: 5:50.

A vinculação tem três movimentos: interpretar, consultar e selecionar. Na interpretação, o modelo recebe a descrição e opções obtidas do grafo. O modelo seleciona a categoria e o grupo funcional, que reúne serviços por função, como esgoto; depois, caderno, componente e atributos.

No exemplo, o percurso pode selecionar o contexto de esgoto, a família TUBO e a dimensão de 100 milímetros. Essa é uma explicação didática do mecanismo, não uma nova execução.

Na consulta, expandimos a família para os originais. Caderno, componente e grupo funcional informado delimitam os serviços. Coincidências de atributos somam pontos: não exigimos que todos coincidam. Reunimos resultados, removemos códigos duplicados, ordenamos por pontuação decrescente e limitamos a lista a k candidatos.

Pedimos ao modelo até três códigos dessa lista. A instrução para copiar não garante, sozinha, sua validade. Separamos interpretação linguística de consulta e ordenação explícitas. Como avaliar essa combinação?

## Slide 08 — Duas rotas, uma regra de acerto

Tempo-alvo: 60 segundos. Acumulado: 6:50.

Comparamos a proposta com busca híbrida seguida de modelo de linguagem. Na busca densa, comparamos por similaridade os vetores numéricos da descrição e dos serviços [Qwen3-Embedding]. Na lexical, pontuamos correspondências de termos, com pesos de frequência e comprimento das descrições dos serviços [FastEmbed 0.8.0]. A fusão soma contribuições que diminuem com a posição de cada candidato nas listas recuperadas [Qdrant, s.d.]. Depois, o modelo recebe os candidatos para escolher até três serviços.

Foram avaliadas 354 descrições com referência não vazia, de três projetos, e 3.174 serviços no recorte de instalações de água e esgoto e de instalações elétricas. Nas decisões, avaliamos GPT-5.4 nano e Gemini 3.1 Flash Lite, com limites de cinco, dez e quinze candidatos.

A medida principal é Hit@3: uma descrição conta como acerto se pelo menos um dos códigos devolvidos pertence à referência. Isso não significa que todas as saídas estejam corretas.

## Slide 09 — O resultado da comparação

Tempo-alvo: 60 segundos. Acumulado: 7:50.

Os resultados comparam os mesmos 354 casos em seis pares de condições: dois modelos, cada um com três limites de candidatos. A proposta apresentou Hit@3 maior nos seis pares observados.

Na melhor condição da proposta, Gemini 3.1 Flash Lite com até quinze candidatos, o Hit@3 foi de 96,61%, contra 82,49% do comparador híbrido na mesma condição. São 342 descrições com acerto, contra 292, uma diferença de 14,12 pontos percentuais.

A comparação é entre implementações completas; não isola o efeito causal da ontologia. Observamos maior presença de pelo menos um código aceitável entre as saídas, nesse conjunto de casos.

## Slide 10 — Contrapartida e alcance

Tempo-alvo: 40 segundos. Acumulado: 8:30.

Na mesma condição, Gemini com quinze candidatos, a média de tokens atribuídos por descrição foi 2,64 vezes a do comparador híbrido. Isso não é uma medida de preço ou latência.

O resultado está restrito a descrições com referência não vazia e a duas classes de instalações. A referência foi conferida por mim, engenheiro civil, com sugestões automáticas e consulta ao grafo e aos documentos SINAPI. Não há uma segunda anotação independente documentada. Portanto, não demonstramos aqui desempenho para rejeitar serviços incompatíveis nem para qualquer domínio da construção.

## Slide 11 — Contribuições e encerramento

Tempo-alvo: 30 segundos. Acumulado: 9:00.

Construímos uma representação que conecta serviços, documentos, componentes e características, e um método que utiliza essas relações na vinculação. No recorte avaliado, obtivemos Hit@3 maior que o comparador, com mais tokens na condição destacada. A contribuição reúne representação explícita, uso operacional e evidência comparativa delimitada. Obrigado.
