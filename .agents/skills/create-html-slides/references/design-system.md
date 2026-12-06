# Design system — Scientific Web Navy & Teal

## Identidade e tokens

Derivado do padrão aprovado em `apresentacoes/padroes/renato-scientific-web/`, sem importar o nome interno do projeto para os slides.

| Papel | Valor |
| --- | --- |
| Canvas lógico | 1600 × 900 px, 16:9 |
| Fundo principal | #FFFFFF |
| Títulos / texto principal | #0F172A |
| Destaque / proposta / relações | #0F766E |
| Ênfase secundária / comparador / navegação | #2563EB |
| Superfície teal | #E7F1F1 |
| Superfície neutra | #F8FAFC |
| Texto secundário | #475569 |
| Régua / borda | #CBD5E1 |
| Fontes | Inter 400–700; JetBrains Mono para códigos/predicados |
| Grade | múltiplos de 8 px; margem lateral 56 px |
| Raios | painéis 16 px; controles 10 px |

Usar tokens centrais. Não dispersar paletas e escalas em cada componente. Branco e contraste tipográfico dominam; cores explicam papéis, não servem como decoração aleatória. Não recolorir marcas oficiais para adequá-las à paleta.

## Composição

Cabeçalho discreto, régua fina, título grande navy com trecho teal, corpo visual e rodapé de crédito/contador. A capa dá protagonismo ao título original completo do artigo; não competir com slogan. A apresentação pessoal é breve, com retrato e vínculo informado, não currículo ampliado.

Títulos de conteúdo normalmente 56–72 px; capa até 76 px conforme quebra; corpo 26–32 px; rótulos/arestas 22–26 px; créditos 17–19 px. Esses valores são orientações deste canvas, não certificação de legibilidade em todo projetor. Reservar altura para rodapé e nunca solucionar excesso escondendo texto ou comprimindo fontes de modo indiscriminado.

Avaliar o tamanho pela função, não pelo nome da classe CSS. Estatuto de exemplo sintético, condição de fórmula, definição e regra operacional são conteúdo material; não tratá-los como um pequeno eyebrow ou crédito. Quando essa informação for necessária para não confundir ilustração com observação, torná-la explícita em tamanho de conteúdo. Rótulos estruturais redundantes podem continuar discretos com justificativa localizada.

Uma mensagem dominante por tela, espaço livre real e alinhamentos claros. Usar layouts variados com o mesmo vocabulário: fluxo horizontal, ilustração com chamadas, grafo, comparação em faixas, gráfico com destaque. Não transformar todos os slides em cartões. Preferir bordas leves a sombras pesadas.

## Ilustrações e ícones

- Ícones: conjunto único de traço (Lucide), mesma espessura e escala por função. Ícone decorativo não substitui explicação.
- Tubulação: boca/bolsa, corpo, espessura e sombra suave reconhecíveis; dimensão nominal não desenhada como comprimento.
- Corte da edificação: horizontal/vertical/subcoletor acima do solo espacialmente claros; setas de fluxo diferentes de linhas de chamada.
- Documentos: páginas, dobras, linhas e tabelas sem números/preços inventados. Maquete da edificação e pranchas podem usar perspectiva vetorial.
- Grafos: nós com papéis consistentes, texto legível, arestas sem colisão com nós/rótulos. Curva tracejada para navegação não pode parecer uma propriedade RDF inventada.
- Gráficos: geometria derivada dos valores, mesma escala comparativa de 0 a 100, legenda e denominadores; não desenhar percentuais a olho.
- Usar IDs SVG únicos (gradientes, marcadores, máscaras), inclusive na visão geral e impressão simultânea.

Revisar a implicação do desenho: mobiliário/contexto fora do trecho-alvo não pode parecer insumo da composição. Distinguir síntese visual adaptada, subgrafo selecionado, exemplo sintético e execução observada.

## Conteúdo e afiliações do piloto

Título original em inglês; restante em português. Renato Ramos e Renato Fileto: UFSC. Diego Calvetti: Pontificia Universidad Católica de Chile. Não usar “Chain KG” em público. Logo INE não substitui o da UFSC. Identificação da bolsa FAPESC é pessoal, sem inventar edital ou financiamento adicional.
