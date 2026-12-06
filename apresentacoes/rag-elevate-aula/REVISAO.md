# Revisão dos slides RAG Elevate

**Conferida para uso.** São 139 slides, quatro módulos e 14 atividades Web, contando os três testes e a demonstração lexical adicional. A ordem segue o material do instrutor e o roteiro está ligado às telas. Os tempos somam 80 minutos na fonte, ainda sem ensaio de aula.

- Visual em tela e PDF examinado em primeira passada independente e na impressão das 139 páginas. As 16 páginas com variação após a primeira exportação foram conferidas na regressão. Reparos localizados de recorte nas páginas 52 e 91 confirmados na nova impressão.
- Revisão visual e de fidelidade por Sol high, delegada pelo usuário. `review_type=delegated_ai`, `delegated_by_user=true`, `human_review_performed=false`. Pareceres: `visual_m1` e `fidelidade`. A coordenação integrou as correções de geometria, separação de fórmulas e estados do Query Explorer, grounding e recuperação.
- Fontes em `public/roteiro/` conferidas byte a byte com os Markdown originais. O mapa abaixo lista os blocos de `../rag-elevate-completo/src/content/source.json` associados a cada tela. Cada seção que tem subseções está representada por seus desdobramentos temáticos.
- Chromium 153.0.8010.12, instalação pelo lockfile, build e verificações Web/print aprovados. Navegação, links, interações e casos de borda verificados. PDF 139 páginas de 960 × 540 pt, títulos e texto extraíveis, fontes incorporadas sem Type 3 e diagramas vetoriais. As únicas imagens raster do PDF são a marca e o retrato autorizados.
- Alguns trechos de código em tela são recortes para condução. Os completos acompanham a leitura original. Dados de simulação são rotulados, e os valores do gráfico publicado de posição foram transcritos aproximadamente da figura. A revisão não executou os modelos externos dos exemplos.
- SHA-256 do PDF: `86827bff4f204396bc3305cb80aa4337beb5b6e7ddb5bd5f267f0617adf66f3e`. Servidor verificado em `http://127.0.0.1:4315/`.

## Mapa por slide

| Slide | Composição e roteiro | Seção e blocos conferidos |
| --- | --- | --- |
| 001 | Retrieval-AugmentedGeneration | Identidade/apresentação |
| 002 | Renato Ramos | Identidade/apresentação |
| 003 | O percurso da aula | Identidade/apresentação |
| 004 | Limitações e desafios dos LLMs | M1 · Abertura |
| 005 | Um assistente para a documentação interna | M1 · 1.1 · 8, 10 |
| 006 | De onde viria a resposta? | M1 · 1.1 · 12, 14, 15 |
| 007 | Como o modelo aprende a prever | M1 · 1.2.1 · 19, 20 |
| 008 | Do corpus à inferência | M1 · 1.2.1 · 22, 23 |
| 009 | Onde o conhecimento fica? | M1 · 1.2.2 · 1.4.2 · 25, 26, 73 |
| 010 | Respostas a partir do treinamento | M1 · 1.2.2 · 27, 28, 29 |
| 011 | LLM e banco de dados | M1 · 1.2.3 · 33, 34 |
| 012 | Três limites do LLM isolado | M1 · 1.3 · 37, 38 |
| 013 | Quando a API muda | M1 · 1.3.1 · 42, 45 |
| 014 | A informação está em uma fonte privada | M1 · 1.3.2 · 49, 50, 51, 52 |
| 015 | O método inventado parece plausível | M1 · 1.3.3 · 54, 57, 58, 59, 60, 61 |
| 016 | O que chega ao modelo na inferência | M1 · 1.4.1 · 67, 68, 69, 70 |
| 017 | Memória paramétrica e fonte externa | M1 · 1.4.2 · 73, 74, 75 |
| 018 | A mesma pergunta, com e sem evidência | M1 · 1.4.3 · 78 |
| 019 | Como conferir a fundamentação | M1 · 1.4.4 · 81, 82, 83 |
| 020 | O modelo lê unidades chamadas tokens | M1 · 1.5.1 · 90, 91, 92 |
| 021 | Como a janela de contexto é ocupada | M1 · 1.5.1 · 93, 94, 95 |
| 022 | Quanto da base cabe na janela? | M1 · 1.5.1 · 96, 98, 99, 100 |
| 023 | De onde vem o custo da consulta | M1 · 1.5.2 · 103, 105, 107, 108 |
| 024 | O custo de enviar contexto a cada consulta | M1 · 1.5.2 · 110, 111 |
| 025 | O tempo até o primeiro token | M1 · 1.5.3 · 114, 115, 116, 117, 118 |
| 026 | Seis documentos. Uma evidência de timeout. | M1 · 1.5.4 · 122, 124, 125, 126 |
| 027 | Lost in the Middle | M1 · 1.5.5 · 130, 133, 136, 162 |
| 028 | A posição alterou a acurácia no estudo | M1 · 1.5.5 · 130, 132, 162 |
| 029 | O que uma janela maior resolve? | M1 · 1.5.6 · 141, 142, 143 |
| 030 | Qual informação deve chegar ao LLM? | M1 · 1.6 · 147, 150, 152, 156, 159, 164 |
| 031 | Introdução ao RAG e arquitetura | M2 · Abertura |
| 032 | O que é RAG? | M2 · 2.1 · 12, 182 |
| 033 | O que muda em relação ao LLM isolado | M2 · 2.1.1 · 15, 17, 19 |
| 034 | O papel de cada componente | M2 · 2.1.2 · 20, 21, 22, 23 |
| 035 | As três etapas do RAG | M2 · 2.2 · 25, 27, 28 |
| 036 | Retrieval · quais trechos ajudam? | M2 · 2.2.1 · 36, 38, 39 |
| 037 | Augmentation · o que entra no prompt? | M2 · 2.2.2 · 44, 45, 46 |
| 038 | Generation · qual é a resposta? | M2 · 2.2.3 · 49, 50 |
| 039 | Uma busca entrega o quê? | M2 · 2.2.4 · 53, 54 |
| 040 | Os dois pipelines da aplicação | M2 · 2.3.1 · 61, 62 |
| 041 | Como o documento vira um registro | M2 · 2.3.2 · 65, 66 |
| 042 | Três registros de payment-service.md | M2 · 2.3.2 · 70, 72, 75 |
| 043 | O registro de retry | M2 · 2.3.2 · 74 |
| 044 | O percurso de uma consulta | M2 · 2.3.3 · 78, 80, 81 |
| 045 | Explore os dados em cada etapa | M2 · 2.3.4 · 84 |
| 046 | As chamadas em tempo de consulta | M2 · 2.3.5 · 87, 88 |
| 047 | As chamadas de preparação da base | M2 · 2.3.5 · 89 |
| 048 | Quando uma política muda | M2 · 2.3.6 · 92, 95, 96 |
| 049 | Em que etapa a evidência se perde? | M2 · 2.3.7 · 101, 103, 104 |
| 050 | Onde cada abordagem atua | M2 · 2.4 · 2.4.4 · 109, 129, 132, 133 |
| 051 | Adapte o comportamento do modelo | M2 · 2.4.1 · 114, 116, 117 |
| 052 | Documento em mãos ou base para consultar? | M2 · 2.4.2 · 2.4.3 · 121, 122, 127 |
| 053 | Quando a recuperação agrega valor | M2 · 2.5.1 · 136, 139 |
| 054 | Cálculo, consulta ou evidência documental? | M2 · 2.5.2 · 144, 146, 150, 152, 156, 158 |
| 055 | Escolha a abordagem pela tarefa | M2 · 2.5.3 · 161 |
| 056 | Desafio de arquitetura | M2 · 2.5.4 · 163, 164, 165 |
| 057 | Onde a seleção de evidências entra | M2 · 2.6 · 168 |
| 058 | Da base indexada à resposta | M2 · 2.3 · 2.6 · 172, 173, 178, 182, 186 |
| 059 | Preparação e indexação dos dados | M3 · Abertura |
| 060 | Da fonte ao índice de busca | M3 · 3.1 · 12, 14, 16 |
| 061 | De onde vêm os documentos? | M3 · 3.2.1 · 22, 24, 25 |
| 062 | O parser precisa manter as relações | M3 · 3.2.2 · 29, 31, 32, 33 |
| 063 | O que cada formato pode perder | M3 · 3.2.2 · 28, 34 |
| 064 | Limpar ruído sem perder informação | M3 · 3.2.3 · 37, 38, 40, 42, 43 |
| 065 | O registro carrega origem e contexto | M3 · 3.2.4 · 47, 49 |
| 066 | Filtre a versão antes de recuperar | M3 · 3.2.4 · 50, 51, 52 |
| 067 | Um documento, três unidades de busca | M3 · 3.3.1 · 56, 58, 59 |
| 068 | Recupere o trecho que responde | M3 · 3.3.2 · 63, 65, 67 |
| 069 | A fronteira pode apagar uma exceção | M3 · 3.3.3 · 71, 73, 74 |
| 070 | Fixed-size · fronteiras pelo tamanho | M3 · 3.3.4 · 80, 82, 87, 89, 91 |
| 071 | Divisão fixa em Python | M3 · 3.3.4 · 85, 86 |
| 072 | Overlap · o que passa de um trecho a outro | M3 · 3.3.5 · 95, 97 |
| 073 | Como a exceção atravessa o recorte | M3 · 3.3.5 · 98, 99, 100 |
| 074 | Passo = tamanho − overlap | M3 · 3.3.5 · 102, 103 |
| 075 | Altere o tamanho e a sobreposição | M3 · 3.3.5 · 105, 106, 107 |
| 076 | Recursive · comece pela estrutura | M3 · 3.3.6 · 113, 121, 125 |
| 077 | O cabeçalho ajuda a recuperar | M3 · 3.3.6 · 117, 119 |
| 078 | Separadores em ordem no LangChain | M3 · 3.3.6 · 122, 123, 124, 125 |
| 079 | Semantic · corte quando o assunto muda | M3 · 3.3.7 · 132, 135, 136, 137 |
| 080 | Quanto contexto o trecho precisa levar? | M3 · 3.3.8 · 142, 143, 145 |
| 081 | Como escolher a estratégia de divisão | M3 · 3.3.9 · 148, 151, 152, 153 |
| 082 | E quando as palavras são diferentes? | M3 · 3.4.1 · 159, 161, 163, 165 |
| 083 | Veja um embedding ser formado | M3 · 3.4.2 · 168, 171, 173, 175, 177 |
| 084 | IDs de tokens e coordenadas de vetor | M3 · 3.4.3 · 181, 182 |
| 085 | Aprender quais textos aproximar | M3 · 3.4.4 · 187, 188, 189, 190 |
| 086 | Espaço vetorial e proximidade semântica | M3 · 3.4.5 · 194, 196, 197 |
| 087 | Cinco pares para comparar | M3 · 3.4.5 · 198, 199, 200 |
| 088 | Quantas coordenadas há no vetor? | M3 · 3.4.6 · 203, 204, 205, 206, 207, 213 |
| 089 | Quanto espaço os vetores ocupam? | M3 · 3.4.6 · 209, 210, 212 |
| 090 | O modelo de embeddings devolve números | M3 · 3.4.7 · 217, 218 |
| 091 | Como os embeddings entram no RAG | M3 · 3.4.8 · 221, 224, 225 |
| 092 | O que avaliar no modelo de embeddings | M3 · 3.4.9 · 228, 230, 231 |
| 093 | Cosseno mede a direção | M3 · 3.5.1 · 239, 240, 242, 243, 248, 249, 251, 253 |
| 094 | Distância euclidiana mede a separação | M3 · 3.5.2 · 257, 259, 260 |
| 095 | Produto escalar soma pares de componentes | M3 · 3.5.3 · 264, 266, 267, 268, 269, 270 |
| 096 | Laboratório de similaridade | M3 · 3.5.4 · 274, 275 |
| 097 | Qual resultado indica proximidade? | M3 · 3.5.5 · 277, 278 |
| 098 | Gere vetores para os documentos e a consulta | M3 · 3.5.6 · 283, 285, 286 |
| 099 | Do vetor ao ranking de trechos | M3 · 3.5.6 · 285, 288, 289 |
| 100 | O que fica no índice vetorial? | M3 · 3.6 · 293, 295, 297, 298 |
| 101 | Recapitulando a preparação da base | M3 · 3.1 · 3.6 · 301, 302, 309, 312, 315 |
| 102 | Teste de preparação e indexação | M3 · 3.6 · 305, 306 |
| 103 | Estratégias de recuperação de informações | M4 · Abertura |
| 104 | O recuperador decide quais trechos passam | M4 · 4.1.1 · 14, 15, 16, 18 |
| 105 | O corpus de teste do Payment Service | M4 · 4.1.2 · 22, 23 |
| 106 | Busca lexical segue os termos da consulta | M4 · 4.2.1 · 29, 30, 31 |
| 107 | Índice invertido aponta para documentos | M4 · 4.2.2 · 38, 40, 41, 42 |
| 108 | O ganho do termo satura no BM25 | M4 · 4.2.3 · 45, 49, 53, 54 |
| 109 | Raridade e tamanho afetam o score | M4 · 4.2.3 · 56, 57, 64, 66 |
| 110 | Leia a fórmula do BM25 por fatores | M4 · 4.2.4 · 70, 71, 72, 73, 74, 75, 76, 77 |
| 111 | Laboratório de BM25 · um termo | M4 · 4.2.4 · 79, 80, 81 |
| 112 | Laboratório de BM25 · consulta no corpus | M4 · 4.2.4 · 79, 85, 87, 95 |
| 113 | Recupere um código de erro em Python | M4 · 4.2.5 · 84, 85, 87 |
| 114 | Uma paráfrase pode ficar de fora | M4 · 4.2.6 · 91, 93, 95, 96 |
| 115 | Busca semântica segue o significado | M4 · 4.3.1 · 103, 104, 105 |
| 116 | Do embedding da consulta ao ranking | M4 · 4.3.2 · 110, 114, 115 |
| 117 | Um ranking semântico de exemplo | M4 · 4.3.3 · 119, 121, 123 |
| 118 | Implemente uma busca semântica simples | M4 · 4.3.4 · 127, 128 |
| 119 | Dois códigos parecidos, dois erros distintos | M4 · 4.3.5 · 131, 132, 135 |
| 120 | Qual sinal combina com a consulta? | M4 · 4.3.6 · 137, 138, 139 |
| 121 | Busca híbrida combina dois sinais | M4 · 4.4.1 · 147, 148 |
| 122 | Três perguntas, três necessidades | M4 · 4.4.2 · 152, 153, 154 |
| 123 | BM25 e cosseno usam escalas diferentes | M4 · 4.4.3 · 159, 161, 164, 166, 168 |
| 124 | RRF soma contribuições pela posição | M4 · 4.4.4 · 176, 178, 183, 184 |
| 125 | Implemente RRF em Python | M4 · 4.4.5 · 188, 190, 192 |
| 126 | Quando cada busca tende a ajudar | M4 · 4.4.6 · 195, 197, 198 |
| 127 | Top-K limita a quantidade de trechos | M4 · 4.5.1 · 206, 208 |
| 128 | Mais trechos podem trazer mais cobertura | M4 · 4.5.2 · 212, 214, 215, 216 |
| 129 | O mesmo K pode quadruplicar o contexto | M4 · 4.5.3 · 219, 220 |
| 130 | Laboratório de Top-K e janela de contexto | M4 · 4.5.3 · 222, 223 |
| 131 | Os primeiros candidatos podem errar o assunto | M4 · 4.5.4 · 226, 228, 230, 232, 233 |
| 132 | Filtre por serviço, versão e status | M4 · 4.5.5 · 237, 239, 240, 241 |
| 133 | Em que momento o filtro é aplicado? | M4 · 4.5.6 · 247, 250, 251 |
| 134 | Com o mesmo K, passam três ou um | M4 · 4.5.6 · 254, 255, 256, 257 |
| 135 | A autorização acontece antes do contexto | M4 · 4.5.7 · 259, 261, 262, 263 |
| 136 | Laboratório integrado de recuperação | M4 · 4.6 · 266 |
| 137 | Seis experimentos para conduzir ao vivo | M4 · 4.6 · 267, 268, 269 |
| 138 | Recupere evidências para a próxima etapa | M4 · 4.6 · 272, 273, 282, 285, 288 |
| 139 | Teste de recuperação de informações | M4 · 4.6 · 278, 279 |
