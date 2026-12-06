# Elevate · abertura e Módulo 1

Escopo definido com Renato: transpor a versão de gravação de [RAG Lab](http://localhost:5173/gravacao/capitulo-1), em português, para apresentação 16:9. Público: pessoas desenvolvedoras estudando fundamentos de LLMs e a arquitetura RAG. A duração será definida em ensaio. A fonte de conteúdo é o que o site apresenta nas três aulas e nos respectivos botões **Apresentar seção**. O Laboratório Conceitual de tokens, disponível na primeira aula, e o simulador de orçamento da segunda também entram.

A abertura tem capa do Elevate, apresentação de Renato e sumário dos sete módulos na ordem do percurso de gravação. A seguir, uma abertura do Módulo 1 espelha seu sumário de três aulas. A direção visual é a da cópia do ENIAC: Inter, JetBrains Mono, moldura, grade, navy/teal, azul comparativo, arestas com margem e ícones Lucide que identificam as funções. Retrato e marca vêm dos arquivos usados na apresentação anterior. O navegador mostrou diagramas e estruturas gráficas nos resumos, sem fotografias de conteúdo. Os visuais didáticos serão desenhados em SVG e HTML para este deck.

| Fonte apresentada no site | Composição planejada |
| --- | --- |
| 1.1 O que é um Large Language Model | Definição, escala e PLN com marco de 2017, seguida de aplicações em três grupos com ícones. |
| 1.1.1 Treinamento e inferência | Duas faixas de fluxo com o modelo treinado ligando as etapas. |
| 1.1.2 Tokens e tokenização | Texto → quatro recortes do exemplo, mais os seis tipos de tokens e o papel dos IDs. |
| 1.1.3 Predição do próximo token | Distribuição hipotética, ciclo vetorial e simulação de geração com os sete passos originais. |
| 1.2.1 e 1.2.2 | Uma janela por chamada e oito possíveis entradas, apresentados juntos como no modal. |
| 1.2.3 Limite de tokens e reserva | Equação, barra de 20.000 tokens, controle de documentos e estratégias de redução. |
| 1.2.3.1 Custo | Consumo de 14.100 tokens e comparação entre 200 páginas e três trechos. |
| 1.2.3.2 Latência | Fluxo da pergunta à saída, com as cinco etapas e sem tempos inventados. |
| 1.2.3.3 Qualidade | Pergunta sobre reembolso e seleção da política de viagens, com a mesma lista de exemplos. |
| 1.2.4 Equilíbrio | Diagrama de compromisso de qualidade, custo e latência. |
| 1.3.1 Uma resposta plausível pode não ter suporte | Política fictícia ACME-RH-482 e resposta de 15 dias; pressupostos da pergunta e fluxo conceitual de continuação; fluência e factualidade. |
| 1.3.2 Ausência de informação | Contrato XPTO de março, identificador inventado e resposta de insuficiência. |
| 1.3.3 Contexto insuficiente | SLA Enterprise e Anexo B ausente. |
| 1.3.4 Ambiguidade | Plano Pro e as cinco dimensões que a pergunta omite. |
| 1.3.5 Conflito | R$ 500 × R$ 800 e as verificações de versão, vigência, aplicação e revogação. |
| 1.3.6 Instruções | Prompt de três regras, comportamento e evidência, com relações rotuladas. |
| 1.3.7 Rastreabilidade | Exemplo dos 90 dias, possíveis origens, fonte e passagem, e domínios onde a atribuição importa. |

Entregáveis: entrada web separada nesta cópia, notas por slide ligadas ao site, PDF com visuais vetoriais e verificação por seção. A adaptação preserva as três aulas e pode repartir um modal denso em telas consecutivas.

## Revisão do slide 19

Recompor a figura em uma única faixa com três colunas alinhadas, uma por critério. Dar a cada coluna um ícone Lucide, um nome e uma pergunta de avaliação. Usar teal para destacar qualidade, pois a resposta precisa atender à tarefa. Reunir as colunas sob uma única ligação sem pontas de seta para representar uma decisão conjunta em produção. Conferir a composição em tela e na página 19 do PDF.
