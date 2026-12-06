# **Módulo 1 — Limitações e desafios dos LLMs**

**Duração:** 20 minutos\
**Objetivo:** Compreender as limitações dos Large Language Models (LLMs), os benefícios e desafios da utilização de contexto e a necessidade de mecanismos de recuperação de conhecimento externo.

A proposta deste módulo é construir progressivamente a motivação para o RAG, sem apresentar formalmente sua definição até o próximo módulo.

## **Distribuição do tempo**

| Seção                                            | Duração    |
| ------------------------------------------------ | ---------- |
| 1.1. Problematização inicial                     | 2 min      |
| 1.2. Como um LLM adquire conhecimento            | 4 min      |
| 1.3. Limitações dos LLMs                         | 3 min      |
| 1.4. Contexto como alternativa                   | 4 min      |
| 1.5. Desafios da utilização de contexto          | 6 min      |
| 1.6. A necessidade de recuperação de informações | 1 min      |
| **Total**                                        | **20 min** |

# **1.1. Problematização inicial**

Imagine que recebemos a seguinte demanda na empresa:

> Desenvolver um assistente de inteligência artificial capaz de responder perguntas sobre toda a documentação técnica da organização, incluindo regras de negócio, manuais, APIs, decisões arquiteturais e procedimentos internos.

A empresa já possui uma grande base de conhecimento, distribuída entre diferentes sistemas.

O desafio: conectar o conhecimento da organização à capacidade de geração de respostas de um LLM.

Um desenvolvedor poderia fazer perguntas como:

- Qual é o procedimento de rollback do microsserviço de pagamentos?
- Como funciona a autenticação da nossa API interna?
- Qual é a política de retenção de logs da empresa?
- Quais são as regras de negócio para cancelamento de pedidos?
- Por que adotamos uma arquitetura orientada a eventos?

Uma primeira abordagem seria simplesmente integrar a aplicação com a API de um LLM.

\#chatgpt-mermaid-\_r_7dj\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_7dj\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7dj\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7dj\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_7dj\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7dj\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_7dj\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_7dj\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_7dj\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_7dj\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_7dj\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_7dj\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7dj\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7dj\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_7dj\_ p{margin:0;}#chatgpt-mermaid-\_r_7dj\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7dj\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7dj\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7dj\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_7dj\_ .label text,#chatgpt-mermaid-\_r_7dj\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7dj\_ .node rect,#chatgpt-mermaid-\_r_7dj\_ .node circle,#chatgpt-mermaid-\_r_7dj\_ .node ellipse,#chatgpt-mermaid-\_r_7dj\_ .node polygon,#chatgpt-mermaid-\_r_7dj\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_7dj\_ .rough-node .label text,#chatgpt-mermaid-\_r_7dj\_ .node .label text,#chatgpt-mermaid-\_r_7dj\_ .image-shape .label,#chatgpt-mermaid-\_r_7dj\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_7dj\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_7dj\_ .rough-node .label,#chatgpt-mermaid-\_r_7dj\_ .node .label,#chatgpt-mermaid-\_r_7dj\_ .image-shape .label,#chatgpt-mermaid-\_r_7dj\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_7dj\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_7dj\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7dj\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7dj\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_7dj\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_7dj\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7dj\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7dj\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7dj\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_7dj\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_7dj\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7dj\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7dj\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_7dj\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7dj\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_7dj\_ .icon-shape,#chatgpt-mermaid-\_r_7dj\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7dj\_ .icon-shape p,#chatgpt-mermaid-\_r_7dj\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_7dj\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_7dj\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7dj\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_7dj\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_7dj\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_7dj\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_7dj\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_7dj\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_7dj\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7dj\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_7dj\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_7dj\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_7dj\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7dj\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_7dj\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_7dj\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7dj\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_7dj\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_7dj\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7dj\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_7dj\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7dj\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7dj\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7dj\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_7dj\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_7dj\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_7dj\_ .node rect,#chatgpt-mermaid-\_r_7dj\_ .node circle,#chatgpt-mermaid-\_r_7dj\_ .node ellipse,#chatgpt-mermaid-\_r_7dj\_ .node polygon,#chatgpt-mermaid-\_r_7dj\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_7dj\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_7dj\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_7dj\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_7dj\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7dj\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}UsuárioBackendAPI do LLMResposta

Mas será que isso é suficiente?

**Pergunta para a turma:**

Como o LLM saberia responder perguntas sobre informações que existem exclusivamente dentro da nossa empresa?

Para responder essa pergunta, precisamos entender como um LLM adquire e utiliza conhecimento.

# **1.2. Como um LLM adquire conhecimento**

## **1.2.1. Treinamento de um LLM**

Um Large Language Model é um modelo de linguagem treinado sobre grandes volumes de dados para aprender padrões, estruturas, relações e representações presentes na linguagem.

Esses dados podem incluir livros, artigos, códigos-fonte, páginas web, documentações técnicas e outros conteúdos, dependendo do modelo.

Durante o pré-treinamento de um LLM autorregressivo, um dos principais objetivos é aprender a prever o próximo token de uma sequência.

### **Predição do próximo token**

O

&#x20;protocolo

&#x20;HTTP

&#x20;utiliza

?

**Large Language Model**

Distribuição de probabilidades para o próximo token

métodos

45%

códigos

25%

conexões

15%

cabeçalhos

10%

Outros

5%

Distribuição hipotética de probabilidades para fins didáticos. Não representa a saída de um modelo real.

Ao realizar esse processo repetidamente sobre grandes volumes de dados, o modelo aprende representações que permitem gerar textos, responder perguntas, produzir código e realizar outras tarefas.

De maneira simplificada:

\#chatgpt-mermaid-\_r_7en\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_7en\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7en\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7en\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_7en\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7en\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_7en\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_7en\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_7en\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_7en\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_7en\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_7en\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7en\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7en\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_7en\_ p{margin:0;}#chatgpt-mermaid-\_r_7en\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7en\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7en\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7en\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_7en\_ .label text,#chatgpt-mermaid-\_r_7en\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7en\_ .node rect,#chatgpt-mermaid-\_r_7en\_ .node circle,#chatgpt-mermaid-\_r_7en\_ .node ellipse,#chatgpt-mermaid-\_r_7en\_ .node polygon,#chatgpt-mermaid-\_r_7en\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_7en\_ .rough-node .label text,#chatgpt-mermaid-\_r_7en\_ .node .label text,#chatgpt-mermaid-\_r_7en\_ .image-shape .label,#chatgpt-mermaid-\_r_7en\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_7en\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_7en\_ .rough-node .label,#chatgpt-mermaid-\_r_7en\_ .node .label,#chatgpt-mermaid-\_r_7en\_ .image-shape .label,#chatgpt-mermaid-\_r_7en\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_7en\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_7en\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7en\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7en\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_7en\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_7en\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7en\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7en\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7en\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_7en\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_7en\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7en\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7en\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_7en\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7en\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_7en\_ .icon-shape,#chatgpt-mermaid-\_r_7en\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7en\_ .icon-shape p,#chatgpt-mermaid-\_r_7en\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_7en\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_7en\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7en\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_7en\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_7en\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_7en\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_7en\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_7en\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_7en\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7en\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_7en\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_7en\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_7en\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7en\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_7en\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_7en\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7en\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_7en\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_7en\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7en\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_7en\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7en\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7en\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7en\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_7en\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_7en\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_7en\_ .node rect,#chatgpt-mermaid-\_r_7en\_ .node circle,#chatgpt-mermaid-\_r_7en\_ .node ellipse,#chatgpt-mermaid-\_r_7en\_ .node polygon,#chatgpt-mermaid-\_r_7en\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_7en\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_7en\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_7en\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_7en\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7en\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Corpus de treinamentoTokenizaçãoTreinamento do modeloAjuste dos parâmetrosModelo pré-treinadoPós-treinamentoLLM disponível para inferência

Um ponto importante é que o modelo não funciona como um banco de dados tradicional que simplesmente armazena documentos e recupera registros.

O conhecimento adquirido durante o treinamento é representado implicitamente nos parâmetros da rede neural.

## **1.2.2. Conhecimento paramétrico**

Chamamos de **conhecimento paramétrico (Parametric Knowledge)** o conhecimento representado implicitamente nos parâmetros do modelo como resultado do treinamento.

Durante a inferência convencional, esses parâmetros permanecem fixos.

Representação conceitual simplificada dos parâmetros de uma rede neural, não da arquitetura interna de um Transformer.

Por exemplo, um LLM pode responder:

| Pergunta                              | Resposta                                              |
| ------------------------------------- | ----------------------------------------------------- |
| O que é uma API REST?                 | Explicação sobre interfaces e princípios REST.        |
| O que é uma transação ACID?           | Atomicidade, consistência, isolamento e durabilidade. |
| Como implementar uma classe em Java?  | Exemplo de código Java.                               |
| Qual é a finalidade do protocolo TCP? | Comunicação confiável entre aplicações em rede.       |

O modelo consegue gerar essas respostas sem necessariamente consultar uma fonte externa durante a inferência.

Entretanto, esse conhecimento não é equivalente a uma base de dados estruturada, verificável e diretamente atualizável. A distinção entre memória paramétrica e memória externa é um dos fundamentos da arquitetura RAG.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://ai.meta.com\&sz=32)

ai.meta.com



## **1.2.3. LLM vs. banco de dados**

Essa comparação é particularmente útil para desenvolvedores de software.

| Característica   | Banco de dados                     | LLM isolado                                          |
| ---------------- | ---------------------------------- | ---------------------------------------------------- |
| Armazenamento    | Registros explícitos               | Representações distribuídas nos parâmetros           |
| Recuperação      | Consultas sobre dados              | Geração probabilística                               |
| Atualização      | Inserção e alteração de registros  | Treinamento ou outras intervenções no modelo         |
| Rastreabilidade  | Origem dos registros identificável | Origem de uma afirmação geralmente não identificável |
| Garantia factual | Depende da integridade dos dados   | Não possui garantia factual intrínseca               |
| Finalidade       | Armazenar e recuperar dados        | Processar e gerar linguagem                          |

**Conceito-chave:** Um LLM é capaz de gerar respostas utilizando o conhecimento adquirido durante o treinamento, mas não deve ser tratado como uma fonte de verdade.

# **1.3. Limitações dos LLMs**

Existem três limitações particularmente importantes quando desenvolvemos aplicações que dependem de conhecimento factual.

**Conhecimento desatualizado**

Temporal Knowledge

**Conhecimento privado**

Private Knowledge

**Alucinações**

Hallucinations

## **1.3.1. Limitações temporais do conhecimento**

O conhecimento adquirido durante o treinamento está condicionado aos dados utilizados nesse processo.

Informações publicadas ou alteradas posteriormente podem não estar representadas nos parâmetros do modelo.

### **Exemplo**

Imagine que uma API corporativa sofreu alterações:

| Informação   | Versão antiga    | Versão atual     |
| ------------ | ---------------- | ---------------- |
| Endpoint     | `/api/v1/orders` | `/api/v2/orders` |
| Autenticação | API Key          | OAuth 2.0        |
| Rate limit   | 100 req/min      | 500 req/min      |

Se o modelo tiver aprendido apenas a documentação antiga, poderá fornecer instruções incompatíveis com a versão atual.

Isso é especialmente problemático em ambientes nos quais o conhecimento muda frequentemente.

## **1.3.2. Ausência de conhecimento privado**

Um LLM genérico não possui acesso automático às informações internas de uma organização.

Considere a seguinte pergunta:

**Desenvolvedor**

Qual é o timeout padrão configurado no microsserviço de pagamentos da nossa empresa?

**LLM — resposta hipotética**

O timeout padrão geralmente é configurado em 30 segundos.

**Configuração real do serviço**

```
payment-service:
  timeout: 5000ms
```

O timeout correto é de **5 segundos**, mas o modelo não possui acesso a essa informação.

O problema não é necessariamente a capacidade do modelo. É a indisponibilidade da informação necessária para responder corretamente.

Mesmo um modelo com excelente capacidade de raciocínio não consegue deduzir arbitrariamente uma configuração interna desconhecida.

## **1.3.3. Alucinações (Hallucinations)**

Alucinações são respostas que apresentam informações falsas, inventadas ou incompatíveis com as evidências disponíveis.

Elas podem aparecer na forma de métodos inexistentes, referências inventadas, fatos incorretos ou regras de negócio fictícias.

### **Exemplo: geração de código**

Um desenvolvedor solicita ao LLM um exemplo de integração com uma biblioteca interna fictícia chamada `company-payment-sdk`.

O modelo poderia gerar:

```
from company_payment_sdk import PaymentClientclient = PaymentClient(api_key="secret")transaction = client.create_transaction(    amount=150.00,    currency="BRL")transaction.enable_automatic_retry()
```

O código parece válido. Entretanto, o método `enable_automatic_retry()` não existe na documentação hipotética da biblioteca.

**Plausibilidade não é sinônimo de veracidade.**

A fluência de uma resposta, sua estrutura e o nível de confiança transmitido pelo texto não garantem sua precisão factual.

# **1.4. Contexto como alternativa**

Se o problema é a ausência de informações necessárias para responder a uma pergunta, uma abordagem possível seria fornecer essas informações diretamente ao modelo durante a inferência.

## **1.4.1. O que é contexto?**

Contexto é o conjunto de informações disponibilizadas ao LLM para processar uma determinada solicitação.

Esse conjunto pode incluir:

- Instruções de sistema.
- Histórico de conversação.
- Pergunta do usuário.
- Documentos externos.
- Resultados de consultas a bancos de dados.
- Resultados de chamadas de APIs.

Ao fornecer informações no contexto, podemos modificar o comportamento e as respostas do modelo sem precisar realizar um novo treinamento.

## **1.4.2. Conhecimento paramétrico vs. não paramétrico**

Uma fonte externa de conhecimento pode ser utilizada para complementar aquilo que o modelo aprendeu durante o treinamento.

**Conhecimento paramétrico**

Parametric Knowledge

Conhecimento representado nos parâmetros do modelo durante o treinamento.

**Conhecimento não paramétrico**

Non-parametric Knowledge

Conhecimento mantido externamente em documentos, bancos de dados e outras fontes.

| Característica     | Paramétrico           | Não paramétrico                  |
| ------------------ | --------------------- | -------------------------------- |
| Localização        | Parâmetros do modelo  | Fontes externas                  |
| Atualização        | Intervenção no modelo | Alteração da fonte               |
| Rastreabilidade    | Limitada              | Potencialmente elevada           |
| Disponibilidade    | Intrínseca ao modelo  | Depende do acesso e recuperação  |
| Dados corporativos | Somente se aprendidos | Podem ser fornecidos sob demanda |

Quando fornecemos conhecimento externo no prompt, estamos disponibilizando informações não paramétricas ao modelo durante a inferência.

## **1.4.3. Demonstração prática: com e sem contexto**

Vamos utilizar um exemplo de documentação técnica de um microsserviço fictício.

## **Experimento: utilizando conhecimento externo**

Sem contextoCom contexto

**Prompt enviado ao LLM**

Qual é a configuração de timeout e retry do Payment Service?

**Resposta ilustrativa**

O Payment Service geralmente utiliza um timeout de 30 segundos, com até 3 tentativas e uma estratégia de exponential backoff.

Resposta não fundamentada na documentação

&#x20;Copiar prompt para demonstraçãoSimulação didática. As respostas não foram obtidas de uma execução real e podem variar conforme o modelo utilizado.

Observe que não foi necessário modificar o modelo, realizar fine-tuning ou treinar uma nova rede neural.

Apenas disponibilizamos as informações necessárias para responder à pergunta.

Esse processo também introduz o conceito de **Grounding**.

## **1.4.4. Grounding**

Grounding é a fundamentação das respostas de um modelo em informações ou evidências externas disponíveis.

Em aplicações corporativas, essas evidências podem ser documentações, registros, resultados de APIs ou outras fontes autorizadas.

\#chatgpt-mermaid-\_r_7g5\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_7g5\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7g5\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7g5\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_7g5\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7g5\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_7g5\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_7g5\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_7g5\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_7g5\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_7g5\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_7g5\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7g5\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7g5\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_7g5\_ p{margin:0;}#chatgpt-mermaid-\_r_7g5\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7g5\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7g5\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7g5\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_7g5\_ .label text,#chatgpt-mermaid-\_r_7g5\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7g5\_ .node rect,#chatgpt-mermaid-\_r_7g5\_ .node circle,#chatgpt-mermaid-\_r_7g5\_ .node ellipse,#chatgpt-mermaid-\_r_7g5\_ .node polygon,#chatgpt-mermaid-\_r_7g5\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_7g5\_ .rough-node .label text,#chatgpt-mermaid-\_r_7g5\_ .node .label text,#chatgpt-mermaid-\_r_7g5\_ .image-shape .label,#chatgpt-mermaid-\_r_7g5\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_7g5\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_7g5\_ .rough-node .label,#chatgpt-mermaid-\_r_7g5\_ .node .label,#chatgpt-mermaid-\_r_7g5\_ .image-shape .label,#chatgpt-mermaid-\_r_7g5\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_7g5\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_7g5\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7g5\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7g5\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_7g5\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_7g5\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7g5\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7g5\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7g5\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_7g5\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_7g5\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7g5\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7g5\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_7g5\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7g5\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_7g5\_ .icon-shape,#chatgpt-mermaid-\_r_7g5\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7g5\_ .icon-shape p,#chatgpt-mermaid-\_r_7g5\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_7g5\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_7g5\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7g5\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_7g5\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_7g5\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_7g5\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_7g5\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_7g5\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_7g5\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7g5\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_7g5\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_7g5\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_7g5\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7g5\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_7g5\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_7g5\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7g5\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_7g5\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_7g5\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7g5\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_7g5\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7g5\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7g5\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7g5\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_7g5\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_7g5\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_7g5\_ .node rect,#chatgpt-mermaid-\_r_7g5\_ .node circle,#chatgpt-mermaid-\_r_7g5\_ .node ellipse,#chatgpt-mermaid-\_r_7g5\_ .node polygon,#chatgpt-mermaid-\_r_7g5\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_7g5\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_7g5\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_7g5\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_7g5\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7g5\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}PerguntaLLMInformações de referênciaResposta fundamentadaEvidências

Uma resposta fundamentada deve ser consistente com as informações fornecidas.

Entretanto, fornecer contexto não garante automaticamente que o modelo utilizará corretamente todas as informações, nem que as informações fornecidas sejam verdadeiras.

**Grounding reduz o risco de alucinações, mas não o elimina.**

# **1.5. Desafios da utilização de contexto**

Até aqui, encontramos uma possível solução para as limitações dos LLMs: fornecer conhecimento externo diretamente no prompt.

Surge então uma nova questão:

> Por que não colocar toda a documentação da empresa no contexto do LLM?

Essa abordagem apresenta diversos desafios técnicos.

## **1.5.1. Tokens e janela de contexto**

LLMs não processam diretamente palavras ou caracteres como suas unidades fundamentais. Eles processam unidades chamadas **tokens**.

Tokens podem representar palavras completas, partes de palavras, caracteres, pontuações e outras sequências, dependendo do tokenizador.

Por exemplo, uma tokenização ilustrativa poderia ser:

Texto original

## **O microsserviço de pagamentos está indisponível.**

Representação ilustrativa em tokens

O

&#x20;micro

serv

iço

&#x20;de

&#x20;pagamentos

&#x20;está

&#x20;indis

ponível

.

A divisão exata depende do tokenizador utilizado pelo modelo.

A **janela de contexto (Context Window)** representa o limite de tokens que um modelo pode considerar em uma determinada execução, incluindo entrada e geração, conforme os limites específicos do modelo.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn



Esse espaço precisa ser compartilhado entre diferentes componentes da aplicação.

### **Composição de uma janela de contexto**

Exemplo hipotético: modelo com capacidade de 32.000 tokens

75%

Instruções de sistema

1.000 tokens

Histórico da conversa

3.000 tokens

Documentos externos

24.000 tokens

Pergunta do usuário

1.000 tokens

Espaço reservado para resposta

3.000 tokens

**Capacidade total**

**32.000 tokens**

Portanto, nem toda a capacidade anunciada de uma janela de contexto está necessariamente disponível para armazenar documentos.

### **Exemplo corporativo**

Imagine uma empresa com a seguinte base de conhecimento:

| Fonte                     | Quantidade de tokens |
| ------------------------- | -------------------- |
| Documentação de APIs      | 180.000              |
| Regras de negócio         | 250.000              |
| Documentação arquitetural | 120.000              |
| Manuais operacionais      | 300.000              |
| Procedimentos internos    | 150.000              |
| **Total**                 | **1.000.000**        |

### **Base de conhecimento vs. janela de contexto**

Base de conhecimento

**1.000.000**

Janela de contexto de 128K

**128.000**

Janela de contexto de 32K

**32.000**

Capacidades hipotéticas utilizadas para ilustrar a diferença de escala.

Mesmo utilizando modelos com janelas de contexto muito grandes, uma base de conhecimento corporativa pode ultrapassar a capacidade disponível.

Além disso, capacidade não é o único problema.

## **1.5.2. Impacto no custo**

Em serviços de LLM que cobram por tokens, a quantidade de informações enviadas ao modelo influencia diretamente o custo da aplicação.

De maneira simplificada:

\\[ Custo = T\_{in}\times P\_{in}+T\_{out}\times P\_{out} \\]

Onde:

- \\(T\_{in}\\): quantidade de tokens de entrada.
- \\(P\_{in}\\): preço por token de entrada.
- \\(T\_{out}\\): quantidade de tokens de saída.
- \\(P\_{out}\\): preço por token de saída.

O problema se torna mais significativo quando a aplicação recebe centenas ou milhares de consultas diariamente.

### **Simulador de custo de contexto**

Tokens da documentação completa

**110.000**

Tokens de informações relevantes

**2.000**

Consultas por dia

**1.000**

Preço hipotético por milhão de tokens de entrada (US$)

Documentação completa

# **$6,600.00**

por mês

Apenas informações relevantes

# **$120.00**

por mês

Redução no volume de tokens dos documentos

# **98.2%**

Economia mensal estimada: $6,480.00

Simulação de 30 dias. Considera somente tokens de entrada provenientes dos documentos. Não inclui cache, geração, recuperação, embeddings ou infraestrutura. O preço não corresponde necessariamente a um modelo comercial específico e o cálculo pressupõe que o contexto caiba no modelo.

O objetivo é evidenciar que selecionar informações relevantes antes de enviá-las ao modelo pode ter um impacto econômico significativo.

## **1.5.3. Impacto na latência**

Durante a inferência de um LLM autorregressivo, podemos considerar duas etapas principais.

### **Etapas da inferência**

**1. Prefill**

Processamento dos tokens de entrada e preparação das representações internas utilizadas durante a geração.

**2. Decode**

1

2

3

4

5

Geração autorregressiva dos tokens de saída.

Quanto maior o volume de informações de entrada, maior pode ser o trabalho computacional necessário na etapa de prefill.

Isso pode afetar principalmente o **Time to First Token (TTFT)**, que representa o tempo entre o envio da solicitação e o recebimento do primeiro token gerado.

### **Impacto ilustrativo no tempo de resposta**

Comparação conceitual, sem medições reais. Hardware, arquitetura do modelo, cache, infraestrutura e tamanho da resposta também influenciam a latência.

Para aplicações interativas, esse impacto pode comprometer a experiência do usuário e a capacidade de atender requisições simultâneas.

## **1.5.4. Excesso de informações e ruído**

Nem todas as informações disponíveis em uma base de conhecimento são relevantes para uma determinada pergunta.

Considere a seguinte consulta:

> Qual é o timeout do microsserviço de pagamentos?

A aplicação envia ao modelo os seguintes documentos.

**Manual de recursos humanos**

Política de férias e benefícios.

**Documentação do serviço de estoque**

Timeout de 15 segundos.

**Documentação do Payment Service**

Timeout de 5 segundos.

**Documentação do serviço de logística**

Timeout de 30 segundos.

**Manual de identidade visual**

Padrões de cores e tipografia.

**Documentação da API de clientes**

Timeout de 10 segundos.

Apenas um dos seis documentos contém a informação diretamente relevante para responder à pergunta.

Ao incluir documentos irrelevantes, introduzimos ruído no contexto.

Informações irrelevantes, semelhantes ou conflitantes podem dificultar a identificação das evidências necessárias para produzir uma resposta correta.

Um contexto maior não é necessariamente um contexto melhor.

## **1.5.5. Lost in the Middle**

Além das limitações de capacidade, custo e latência, existe um fenômeno conhecido como **Lost in the Middle**.

Esse fenômeno foi estudado por Nelson F. Liu e colaboradores no artigo [Lost in the Middle: How Language Models Use Long Contexts](https://aclanthology.org/2024.tacl-1.9/?utm_source=chatgpt.com), publicado em 2024.

Os pesquisadores analisaram a capacidade de diferentes LLMs de utilizar informações relevantes em contextos extensos.

Em diversos experimentos, observaram que o desempenho tendia a ser melhor quando a informação relevante estava localizada no início ou no final do contexto, e pior quando estava localizada no meio.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://aclanthology.org\&sz=32)

ACL Anthology



### **Lost in the Middle**

Representação qualitativa do comportamento observado no estudo. Não reproduz valores experimentais do artigo.

### **Exemplo visual**

Considere três versões de um mesmo contexto, contendo os mesmos documentos, mas com a informação relevante em posições diferentes.

### **Posicionamento da informação relevante**

InícioMeioFinal

Janela de contexto

InícioMeioFinal

Informação relevante

Outros documentos

**Informação relevante no meio**

O modelo pode apresentar maior dificuldade em identificar e utilizar essa informação, conforme o comportamento observado nos experimentos.

Visualização conceitual. O comportamento depende do modelo, da tarefa e da composição do contexto.

A principal conclusão é que a capacidade nominal de uma janela de contexto não equivale à capacidade efetiva de utilizar todas as informações presentes nela.

Modelos mais recentes podem apresentar comportamentos diferentes, portanto o fenômeno não deve ser interpretado como uma regra universal.

## **1.5.6. Por que uma janela de contexto maior não resolve tudo?**

Uma janela maior permite disponibilizar mais informações, mas não resolve necessariamente todos os problemas associados à utilização dessas informações.

| Problema                         | Uma janela maior resolve? |
| -------------------------------- | ------------------------- |
| Limite de capacidade             | Parcialmente              |
| Conhecimento desatualizado       | Não                       |
| Ausência de conhecimento privado | Não, sem acesso à fonte   |
| Custo de processamento           | Não necessariamente       |
| Latência                         | Não necessariamente       |
| Informações irrelevantes         | Não                       |
| Informações conflitantes         | Não                       |
| Lost in the Middle               | Não necessariamente       |
| Alucinações                      | Não                       |

Janelas de contexto extensas são recursos úteis e podem ser suficientes para diversas aplicações. Entretanto, quando lidamos com grandes bases de conhecimento e consultas recorrentes, precisamos considerar outras estratégias.

**O problema deixa de ser simplesmente disponibilizar informação e passa a ser disponibilizar a informação certa, no momento certo.**

# **1.6. A necessidade de recuperação de informações**

Até este momento, identificamos duas abordagens possíveis.

**Abordagem 1 — Utilizar somente o LLM**

**Abordagem 2 — Enviar todo o conhecimento**

Mas e se utilizássemos uma terceira abordagem?

Em vez de enviar toda a base de conhecimento ao LLM, poderíamos primeiro identificar quais informações são relevantes para a pergunta do usuário e enviar somente essas informações.

### **Abordagem 3 — Recuperação seletiva de conhecimento**

Dessa forma, podemos separar duas responsabilidades:

- **Recuperação:** identificar as informações necessárias para responder à pergunta.
- **Geração:** utilizar essas informações para construir uma resposta em linguagem natural.

Essa separação permite trabalhar com bases de conhecimento maiores do que a janela de contexto, disponibilizar informações atualizadas e reduzir o volume de dados desnecessários enviados ao modelo.

## **Recapitulação do módulo**

**1**

**LLMs possuem conhecimento paramétrico.**

Mas não possuem acesso automático a todo conhecimento externo.

**2**

**LLMs possuem limitações.**

Conhecimento desatualizado, dados privados e alucinações.

**3**

**Podemos fornecer conhecimento em contexto.**

Sem necessariamente alterar os parâmetros do modelo.

**4**

**Contexto é um recurso limitado.**

Capacidade, custo, latência e qualidade de utilização.

**5**

**Precisamos selecionar informações relevantes.**

Em vez de disponibilizar indiscriminadamente toda a base de conhecimento.

## **Transição para o módulo 2**

Sugestão de fala para o encerramento:

> Até agora, vimos que os LLMs possuem uma excelente capacidade de processamento e geração de linguagem, mas apresentam limitações relacionadas ao conhecimento que possuem.
>
> Também vimos que podemos fornecer conhecimento externo durante a inferência, mas que simplesmente enviar toda a informação disponível não é necessariamente uma boa estratégia.
>
> E se construíssemos uma arquitetura capaz de recuperar dinamicamente as informações relevantes para uma pergunta e utilizá-las para aumentar a capacidade de geração do modelo?
>
> É exatamente essa a proposta do Retrieval-Augmented Generation, ou simplesmente RAG.

## **Referências bibliográficas**

[\[논문이해\] Lost in the Middle: How Language Models Use Long Contexts](https://images.openai.com/static-rsc-4/zvsbrG11-Yu3w_HdtPl3ktXjyWFxlJLP9Dwld7x8muxs9XlBbpwr3MJw2-spQVs9LDTXQ68W9fwJF9P675Z3iYnZbiPh5jq9kdyQMIFSmXa1Q6adipFI_bzDhneZOHmuEkkPx6PCHOOsafRW_uArfedYlNZKvT2Q-FNgIn5epvA?purpose=inline)

**Lost in the Middle: How Language Models Use Long Contexts**

Liu et al. — Transactions of the Association for Computational Linguistics, 2024.

Estudo sobre a utilização de informações em contextos extensos por modelos de linguagem.

[Artigo científico](https://arxiv.org/abs/2307.03172?utm_source=chatgpt.com)

[summary](https://images.openai.com/static-rsc-4/1jER2pyQtNT79NT56Ibc2rNhokHifisfQd5CRSuN6I32mDNMgCdpaCEoXkp1ZuVUUO5y4O6hD2_JSl_nH1LCkKOQYV_rEv0HwhLep1CSVYpbk8tlMPlqZTkLZOgnTLEcRFrtTRuAKfajW2W_cRpv0_ybPgWcAjS3TOXH31OLxMw?purpose=inline)

**Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks**

Lewis et al. — NeurIPS, 2020.

Trabalho que formalizou uma abordagem de RAG combinando memória paramétrica e não paramétrica.

[Artigo científico](https://arxiv.org/abs/2005.11401?utm_source=chatgpt.com)

## **Observação sobre a duração**

O conteúdo acima foi desenvolvido como material de referência para o professor, e não como um roteiro que deve ser integralmente lido em 20 minutos.

Para respeitar a carga horária, priorizaria a demonstração com e sem contexto, o simulador de custos e o diagrama de Lost in the Middle. Os conceitos de treinamento, tokenização, prefill e decode devem ser apresentados brevemente, sem aprofundamento matemático.

Adotei o mesmo caso de uso corporativo ao longo do capítulo para facilitar a continuidade nos próximos módulos. Todos os serviços, configurações e respostas hipotéticas utilizados nos exemplos são fictícios.