## Slide 1 — Da descrição ao código SINAPI

Vinculação de itens de construção com modelos de linguagem e grafo de conhecimento

```json
{
  "section": "ARTIGO · ENIAC",
  "labels": [
    "Descrição do projeto",
    "Grafo + modelo de linguagem",
    "Códigos do catálogo",
    "SINAPI: Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]"
  ],
  "paper_title": "Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items",
  "authors": [
    {
      "name": "Renato Ramos",
      "affiliation": 1
    },
    {
      "name": "Renato Fileto",
      "affiliation": 1
    },
    {
      "name": "Diego Calvetti",
      "affiliation": 2
    }
  ],
  "affiliations": [
    "Universidade Federal de Santa Catarina · UFSC",
    "Pontificia Universidad Católica de Chile"
  ],
  "source": "Artigo: título e autoria; afiliações confirmadas pelos autores."
}
```

Olá, eu sou Renato Ramos, da UFSC. Este é um trabalho com Renato Fileto, também da UFSC, e Diego Calvetti, da Pontificia Universidad Católica de Chile. SINAPI significa Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Investigamos como associar descrições de serviços de construção aos códigos desse sistema. A proposta combina a interpretação de um modelo de linguagem com a estrutura técnica de um grafo de conhecimento. Vou mostrar o problema, como o método funciona e o que encontramos na comparação experimental.

## Slide 2 — Uma descrição, mais de uma alternativa

No exemplo do artigo, o texto informa o tubo, mas não a posição de instalação.

```json
{
  "section": "01 · PROBLEMA",
  "labels": [
    "EXEMPLO DIDÁTICO DO ARTIGO",
    "Tubo PVC para esgoto · 100 mm",
    "Posição de instalação não informada",
    "89714 · ramal: trecho horizontal dos pontos de coleta [CAIXA, 2023]",
    "89800 · prumada: encaminhamento vertical [CAIXA, 2023]",
    "89848 · subcoletor aéreo: trecho inferior que conduz às tubulações enterradas [CAIXA, 2023]",
    "Objetivo: vincular a descrição a códigos tecnicamente aceitáveis do catálogo."
  ],
  "source": "Artigo, §3.3; CAIXA (2023), Caderno de esgoto, item 5: rótulos abreviados, não descrições oficiais completas."
}
```

Comecemos pelo exemplo do artigo, aqui abreviado: um tubo de PVC para esgoto com dimensão nominal de cem milímetros. A descrição não informa onde o tubo será instalado. Na referência do estudo, há alternativas para ramal, prumada e subcoletor aéreo. O ramal é um trecho horizontal dos pontos de coleta; a prumada é o encaminhamento vertical; o subcoletor é o trecho inferior que conduz às tubulações enterradas [CAIXA, 2023]. Portanto, não estamos simplesmente escolhendo a descrição com palavras mais parecidas. Queremos ligar o texto a códigos tecnicamente aceitáveis, respeitando o que foi informado e sem inventar a informação que falta. Essa ausência também explica por que admitimos mais de um código como resposta. O exemplo é didático: não representa uma nova execução feita para esta apresentação.

## Slide 3 — O catálogo vira uma estrutura de decisão

No nosso grafo, entidades e relações tornam os caminhos do catálogo consultáveis.

```json
{
  "section": "02 · REPRESENTAÇÃO",
  "labels": [
    "Classe",
    "Grupo funcional",
    "Caderno técnico",
    "Componente",
    "Serviço SINAPI",
    "Atributo → valor",
    "3.174 serviços no recorte avaliado",
    "Instalações hidrossanitárias · instalações elétricas",
    "Cadernos → entidades e relações → consultas estruturadas"
  ],
  "source": "Artigo, §3.2; grafo RDF local e consultas em src/chain_kg/graphdb_store.py."
}
```

Em vez de tratar o SINAPI apenas como uma lista de textos, representamos seus serviços por entidades e relações. O recorte experimental reúne três mil cento e setenta e quatro serviços de instalações hidrossanitárias e elétricas. A estrutura conecta classe, grupo funcional, caderno técnico, componente, serviço e seus atributos e valores. Na nossa representação, o caderno identifica a documentação técnica daquela família de serviços. Essa organização permite consultar quais opções existem em cada contexto. Não estamos afirmando que o grafo comprova a compatibilidade sozinho: ele fornece opções e relações para as decisões seguintes.

## Slide 4 — Interpretar o texto, consultar o grafo

Cinco etapas de interpretação antecedem a recuperação; o modelo decide novamente ao final.

```json
{
  "section": "03 · MÉTODO",
  "labels": [
    "Entrada: descrição do projeto",
    "1 · Classe",
    "2 · Grupo funcional",
    "3 · Caderno",
    "4 · Componente",
    "5 · Atributos",
    "6 · Recuperação no grafo",
    "7 · Desambiguação final",
    "Modelo de linguagem: interpreta o texto entre opções fornecidas",
    "Grafo: fornece opções, expande componentes e recupera candidatos",
    "Até k candidatos → até K = 3 códigos finais"
  ],
  "source": "Artigo, §3.3; pipeline.py e graphdb_store.py: implementação, não garantia de correção semântica."
}
```

O método tem sete etapas. Nas cinco primeiras, o modelo de linguagem interpreta a descrição para selecionar classe, grupo funcional, caderno, componente e atributos. As opções oferecidas são obtidas do grafo. Um componente normalizado agrupa nomes originais do catálogo: TUBO reúne variantes de instalação. O código verifica rótulos e prepara as consultas; uma instrução ao modelo, sozinha, não seria uma garantia de validade. Na sexta etapa, o grafo expande esse agrupamento para componentes originais e recupera uma lista de serviços. Na sétima, o modelo faz a desambiguação, isto é, escolhe os códigos finais a partir dos candidatos apresentados. Aqui é importante distinguir dois limites: k minúsculo limita os candidatos; K maiúsculo vale três e limita a saída final. Sete etapas não significam sete chamadas obrigatórias ao modelo.

## Slide 5 — Do tubo descrito às alternativas do catálogo

Exemplo didático do artigo · a informação ausente continua ausente.

```json
{
  "section": "03 · MÉTODO EM AÇÃO",
  "labels": [
    "Texto: tubo PVC para esgoto · 100 mm",
    "Classe: instalações hidrossanitárias",
    "Grupo: esgoto sanitário",
    "Caderno: tubos e conexões de esgoto",
    "Componente normalizado: TUBO",
    "Atributo: DIMENSAO_NOMINAL = 100 MM",
    "Expansão: componentes originais de ramal, prumada e subcoletor",
    "Consulta: filtrar ramo → pontuar coincidências de atributos → deduplicar → cortar em k",
    "Alternativas na referência: 89714 · 89800 · 89848 [CAIXA, 2023]",
    "Atributos pontuam candidatos; não são uma garantia de que todos os atributos coincidem."
  ],
  "source": "Artigo, §3.3; CAIXA (2023), Caderno de esgoto; código: pipeline.py e graphdb_store.py."
}
```

Retomando o tubo, a interpretação identifica instalações hidrossanitárias, o grupo de esgoto, o caderno de tubos e conexões e o componente normalizado TUBO. A dimensão informada vira o par atributo–valor dimensão nominal igual a cem milímetros. O grafo expande esse componente para as variantes originais. A consulta restringe o ramo e pontua os serviços pelas coincidências exatas com os atributos extraídos. Depois, os candidatos são reunidos, deduplicados e limitados a k. Essa pontuação não exige que todo atributo coincida: não devemos confundir preferência de ordenação com uma restrição absoluta. Como a posição de instalação não foi informada, os três códigos mostrados são alternativas da referência, não uma promessa de que toda execução retornará os três.

## Slide 6 — Comparar métodos completos, nas mesmas entradas

354 descrições com referência não vazia · 3 projetos públicos · 3.174 serviços

```json
{
  "section": "04 · AVALIAÇÃO",
  "labels": [
    "Proposta: interpretação em etapas + recuperação no grafo → modelo → até 3 códigos",
    "Comparador híbrido: busca densa + busca lexical → fusão das listas → modelo → até 3 códigos",
    "Densa: texto → vetor numérico → similaridade entre vetores [Qwen3-Embedding]",
    "Lexical: termos → pesos BM25 → ordenação por correspondência [FastEmbed 0.8.0]",
    "RRF (Reciprocal Rank Fusion): combina posições nas duas listas [Qdrant, s.d.]",
    "GPT-5.4 nano · Gemini 3.1 Flash Lite",
    "k = 5, 10 ou 15 candidatos",
    "Hit@3: percentual de descrições com ao menos um código aceitável na saída",
    "Mesmo núcleo de regras; contexto e pós-validação não são idênticos."
  ],
  "source": "Artigo, §4; semantic_baseline/pipeline.py; sinapi/qdrant_simple.py; Qdrant: Hybrid and Multi-Stage Queries (s.d.)."
}
```

A avaliação usa as mesmas trezentas e cinquenta e quatro descrições elegíveis de três projetos públicos. O comparador troca as decisões intermediárias por uma busca híbrida. A parte densa transforma o texto em um vetor numérico e compara vetores [Qwen3-Embedding]. A parte lexical pondera correspondências de termos com a implementação BM25 do FastEmbed [FastEmbed 0.8.0]. A fusão RRF, Reciprocal Rank Fusion, combina as posições nas duas listas antes da decisão do modelo [Qdrant, s.d.]. Avaliamos dois modelos e três limites de candidatos: cinco, dez e quinze. O indicador principal, Hit em três, conta uma descrição como acerto quando pelo menos um dos até três códigos finais é aceitável. É uma comparação de métodos completos: há diferenças no contexto final e na pós-validação, então não isolamos causalmente o efeito do grafo.

## Slide 7 — Hit@3 maior nas seis configurações avaliadas

Ganho observado: 10,73 a 32,77 pontos percentuais · N = 354 por configuração

```json
{
  "section": "05 · RESULTADO PRINCIPAL",
  "labels": [
    "Proposta com grafo",
    "Comparador híbrido",
    "GPT-5.4 nano",
    "Gemini 3.1 Flash Lite",
    "Hit@3 (%) · escala de 0 a 100",
    "k = 5",
    "k = 10",
    "k = 15",
    "Melhor condição: 96,61% com grafo versus 82,49% com busca híbrida.",
    "Comparação descritiva; sem teste de significância reportado."
  ],
  "data": {
    "k": [
      5,
      10,
      15
    ],
    "gpt_kg": [
      86.72,
      87.85,
      87.85
    ],
    "gpt_hybrid": [
      61.86,
      71.47,
      77.12
    ],
    "gemini_kg": [
      95.2,
      96.33,
      96.61
    ],
    "gemini_hybrid": [
      62.43,
      72.6,
      82.49
    ]
  },
  "source": "Artigo, Tabela 1; valores confrontados com os 4.248 registros preservados das 12 condições."
}
```

Os gráficos mostram o resultado final para todas as seis configurações, sempre com a mesma base de avaliação. Em azul está o comparador híbrido; em turquesa, a proposta com grafo. A proposta apresentou Hit em três maior em todas as configurações, com diferenças entre dez vírgula setenta e três e trinta e dois vírgula setenta e sete pontos percentuais. O comparador melhora quando ampliamos a lista de candidatos. A melhor condição foi Gemini com quinze candidatos: noventa e seis vírgula sessenta e um por cento, contra oitenta e dois vírgula quarenta e nove do comparador. São diferenças observadas neste conjunto, não uma afirmação de significância estatística ou de superioridade em toda descrição individual.

## Slide 8 — Recuperar um código não basta: é preciso escolhê-lo

Melhor condição · Gemini 3.1 Flash Lite · k = 15 · N = 354

```json
{
  "section": "06 · ONDE O ACERTO SE PERDE",
  "labels": [
    "345 / 354",
    "Com ao menos um código aceitável entre os candidatos",
    "Candidate Recall@15 = 97,46%",
    "342 / 354",
    "Com ao menos um código aceitável na saída final",
    "Hit@3 = 96,61%",
    "3 descrições perdem o acerto na decisão final",
    "As duas medidas verificam a presença de algum alvo; não a correção de todos os códigos."
  ],
  "source": "Artigo, Tabelas 1 e 2; contagens conferidas nos registros da mesma condição."
}
```

Podemos separar a recuperação da escolha final. Na melhor condição, trezentas e quarenta e cinco descrições tinham pelo menos um código aceitável entre os quinze candidatos. Esse é o Candidate Recall usado no artigo: presença de algum alvo, não recuperação de todos os alvos possíveis. Após a decisão final, trezentas e quarenta e duas descrições continuaram com algum código aceitável. Portanto, três casos perderam esse acerto na última etapa. Essa distinção ajuda a localizar o problema sem concluir que uma boa recuperação garante uma boa resposta. E nenhum dos dois indicadores garante que todos os códigos devolvidos estejam corretos.

## Slide 9 — O ganho veio com mais consumo registrado

Indicadores operacionais por descrição · não são custo monetário nem medida de latência

```json
{
  "section": "07 · CONTRAPARTIDA E LIMITES",
  "labels": [
    "2,49–5,66×",
    "Tokens médios da proposta / comparador, nas seis configurações",
    "6,31–6,35",
    "Chamadas médias atribuídas à proposta, por modelo",
    "1",
    "Chamada atribuída ao comparador",
    "Recorte: apenas instalações hidrossanitárias e elétricas",
    "Só 354 referências não vazias: não mede rejeição dos 329 casos excluídos",
    "Sem repetições independentes nem concordância entre anotadores documentada"
  ],
  "source": "Artigo, Tabela 3; avaliação e registros de uso; prefixo compartilhado entre valores de k."
}
```

O ganho não veio de graça em termos operacionais. Os tokens médios registrados foram de duas vírgula quarenta e nove a cinco vírgula sessenta e seis vezes os do comparador. A proposta teve cerca de seis vírgula três chamadas atribuídas por descrição, contra uma no comparador. Esses contadores não medem diretamente dinheiro ou latência, e o prefixo compartilhado entre valores de k impede somar as variantes como execuções totalmente independentes. Há também limites de validade: o recorte cobre duas classes de instalações, a avaliação usa apenas referências não vazias e não mede rejeição dos casos excluídos. Não temos repetições independentes nem concordância entre anotadores documentada.

## Slide 10 — Interpretar com o modelo. Estruturar com o grafo.

No recorte estudado, a proposta alcançou Hit@3 maior nas seis configurações.

```json
{
  "section": "08 · CONCLUSÃO",
  "labels": [
    "Representação: catálogo técnico organizado em entidades e relações",
    "Método: decisões intermediárias + candidatos do grafo + escolha final",
    "Evidência: até 96,61% de Hit@3, com maior consumo de tokens",
    "Próximos passos: ampliar o recorte e avaliar a rejeição de entradas sem correspondência",
    "Obrigado. Perguntas?",
    "Renato Ramos · Renato Fileto — UFSC",
    "Diego Calvetti — Pontificia Universidad Católica de Chile"
  ],
  "source": "Síntese dos resultados e limites do artigo; próximos passos são propostas, não resultados."
}
```

Para concluir: a contribuição é combinar a interpretação do texto com uma representação consultável do catálogo técnico. O modelo faz as escolhas linguísticas; o grafo organiza opções e candidatos, sem substituir a necessidade de avaliar os erros. No recorte estudado, a proposta teve Hit em três maior nas seis configurações e chegou a noventa e seis vírgula sessenta e um por cento, com mais consumo de tokens. Ampliar o recorte e avaliar entradas sem correspondência são próximos passos, não capacidades demonstradas aqui. Muito obrigado. Fico à disposição para as perguntas.

## Slide 11 — Os seis pares de comparação

N = 354 · k: candidatos · K = 3: saídas finais · ganho em pontos percentuais

```json
{
  "section": "APOIO · RESULTADOS COMPLETOS",
  "labels": [
    "Modelo",
    "k",
    "Hit@3 grafo",
    "Hit@3 híbrido",
    "Ganho pp",
    "Candidatos grafo",
    "Candidatos híbrido",
    "Candidatos: percentual com ao menos um alvo aceitável entre os k candidatos."
  ],
  "data": {
    "rows": [
      [
        "GPT-5.4 nano",
        5,
        86.72,
        61.86,
        24.86,
        87.01,
        62.71
      ],
      [
        "GPT-5.4 nano",
        10,
        87.85,
        71.47,
        16.38,
        88.42,
        74.01
      ],
      [
        "GPT-5.4 nano",
        15,
        87.85,
        77.12,
        10.73,
        88.42,
        82.77
      ],
      [
        "Gemini 3.1 Flash Lite",
        5,
        95.2,
        62.43,
        32.77,
        96.05,
        62.99
      ],
      [
        "Gemini 3.1 Flash Lite",
        10,
        96.33,
        72.6,
        23.73,
        96.89,
        73.73
      ],
      [
        "Gemini 3.1 Flash Lite",
        15,
        96.61,
        82.49,
        14.12,
        97.46,
        83.05
      ]
    ]
  },
  "source": "Artigo, Tabela 1; todas as taxas percentuais, exceto k e ganho pp."
}
```

Slide de apoio, fora dos nove minutos estimados. Usar se houver pergunta sobre uma configuração específica. Comparar sempre mesmo modelo e mesmo k. O ganho é a subtração das taxas de Hit em três, em pontos percentuais; não é variação percentual relativa. As colunas de candidatos usam a presença de ao menos um código aceitável. Não chamar essa medida de recuperação integral de todos os códigos da referência.

## Slide 12 — Como a referência foi construída

Anotação pelo autor, engenheiro civil · sugestões automáticas conferidas manualmente

```json
{
  "section": "APOIO · REFERÊNCIA E ESCOPO",
  "labels": [
    "813 descrições extraídas",
    "683 descrições únicas",
    "354 com referência não vazia",
    "329 com referência vazia, fora da avaliação reportada",
    "332 códigos aceitáveis distintos",
    "Conferência das sugestões: grafo e documentação SINAPI",
    "Alternativas de códigos são aceitas quando o texto não distingue variantes compatíveis",
    "Sem segundo anotador independente documentado",
    "Os motivos individuais das 329 exclusões não estão documentados."
  ],
  "source": "Artigo, §4.1; avaliação da dissertação; dataset_gold.json; esclarecimentos do autor."
}
```

Slide de apoio. As oitocentas e treze descrições extraídas foram consolidadas em seiscentas e oitenta e três únicas. O benchmark usa as trezentas e cinquenta e quatro com códigos de referência; as outras trezentas e vinte e nove não entram nas métricas reportadas. A referência foi anotada por Renato Ramos, engenheiro civil, com sugestões automáticas e conferência no grafo e na documentação SINAPI. Um código sugerido não era aceito automaticamente. Quando a descrição permite variantes compatíveis, a referência pode aceitar mais de um código. Não há segundo anotador independente documentado, nem motivos individuais completos para todas as exclusões.
