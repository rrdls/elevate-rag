# **Módulo 2 — Introdução ao RAG e arquitetura**

**Duração:** 15 minutos\
**Objetivo:** Compreender o RAG como um padrão arquitetural, identificar seus componentes, entender o fluxo de informações e avaliar em quais cenários sua utilização é adequada.

No módulo anterior, identificamos as limitações dos LLMs e os desafios de fornecer conhecimento externo diretamente no contexto. Neste módulo, vamos formalizar uma solução para esses problemas e compreender sua arquitetura.

## **Distribuição do tempo**

| Seção                                          | Duração    |
| ---------------------------------------------- | ---------- |
| 2.1. O que é RAG?                              | 2 min      |
| 2.2. Retrieval, Augmentation e Generation      | 3 min      |
| 2.3. Arquitetura de uma aplicação RAG          | 4 min      |
| 2.4. RAG vs. Fine-tuning vs. Long Context      | 3 min      |
| 2.5. Quando utilizar e quando não utilizar RAG | 2 min      |
| 2.6. Casos de uso                              | 1 min      |
| **Total**                                      | **15 min** |

# **2.1. O que é RAG?**

**Retrieval-Augmented Generation (RAG)**, ou Geração Aumentada por Recuperação, é uma abordagem que combina mecanismos de recuperação de informações com modelos generativos, permitindo que suas respostas sejam fundamentadas em conhecimento externo recuperado durante a inferência.

O termo foi formalizado no artigo *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*, publicado por Patrick Lewis e colaboradores em 2020, na conferência NeurIPS.

O trabalho original propôs a combinação de duas formas de memória:

- **Memória paramétrica:** conhecimento representado nos parâmetros de um modelo pré-treinado.
- **Memória não paramétrica:** conhecimento externo acessível por meio de um mecanismo de recuperação.

O artigo original utilizava um índice vetorial da Wikipedia como fonte externa de conhecimento. Atualmente, o conceito de RAG é utilizado de maneira mais abrangente como um padrão arquitetural para aplicações generativas.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://arxiv.org\&sz=32)

arXiv+1



### **Combinação de conhecimento paramétrico e não paramétrico**

## **2.1.1. O que muda em relação a um LLM convencional?**

Em uma aplicação convencional, a pergunta é enviada ao modelo, que produz uma resposta utilizando seus parâmetros e o contexto já fornecido.

\#chatgpt-mermaid-\_r_7q9\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_7q9\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7q9\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7q9\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_7q9\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7q9\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_7q9\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_7q9\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_7q9\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_7q9\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_7q9\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_7q9\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7q9\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7q9\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_7q9\_ p{margin:0;}#chatgpt-mermaid-\_r_7q9\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7q9\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7q9\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7q9\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_7q9\_ .label text,#chatgpt-mermaid-\_r_7q9\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7q9\_ .node rect,#chatgpt-mermaid-\_r_7q9\_ .node circle,#chatgpt-mermaid-\_r_7q9\_ .node ellipse,#chatgpt-mermaid-\_r_7q9\_ .node polygon,#chatgpt-mermaid-\_r_7q9\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_7q9\_ .rough-node .label text,#chatgpt-mermaid-\_r_7q9\_ .node .label text,#chatgpt-mermaid-\_r_7q9\_ .image-shape .label,#chatgpt-mermaid-\_r_7q9\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_7q9\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_7q9\_ .rough-node .label,#chatgpt-mermaid-\_r_7q9\_ .node .label,#chatgpt-mermaid-\_r_7q9\_ .image-shape .label,#chatgpt-mermaid-\_r_7q9\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_7q9\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_7q9\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7q9\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7q9\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_7q9\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_7q9\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7q9\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7q9\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7q9\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_7q9\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_7q9\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7q9\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7q9\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_7q9\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7q9\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_7q9\_ .icon-shape,#chatgpt-mermaid-\_r_7q9\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7q9\_ .icon-shape p,#chatgpt-mermaid-\_r_7q9\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_7q9\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_7q9\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7q9\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_7q9\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_7q9\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_7q9\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_7q9\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_7q9\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_7q9\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7q9\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_7q9\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_7q9\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_7q9\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7q9\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_7q9\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_7q9\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7q9\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_7q9\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_7q9\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7q9\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_7q9\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7q9\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7q9\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7q9\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_7q9\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_7q9\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_7q9\_ .node rect,#chatgpt-mermaid-\_r_7q9\_ .node circle,#chatgpt-mermaid-\_r_7q9\_ .node ellipse,#chatgpt-mermaid-\_r_7q9\_ .node polygon,#chatgpt-mermaid-\_r_7q9\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_7q9\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_7q9\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_7q9\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_7q9\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7q9\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}PerguntaLLMResposta

Em uma aplicação RAG, introduzimos uma etapa de recuperação de informações antes da geração.

\#chatgpt-mermaid-\_r_7qa\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_7qa\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7qa\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7qa\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_7qa\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7qa\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_7qa\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_7qa\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_7qa\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_7qa\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_7qa\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_7qa\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7qa\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7qa\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_7qa\_ p{margin:0;}#chatgpt-mermaid-\_r_7qa\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7qa\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7qa\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7qa\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_7qa\_ .label text,#chatgpt-mermaid-\_r_7qa\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7qa\_ .node rect,#chatgpt-mermaid-\_r_7qa\_ .node circle,#chatgpt-mermaid-\_r_7qa\_ .node ellipse,#chatgpt-mermaid-\_r_7qa\_ .node polygon,#chatgpt-mermaid-\_r_7qa\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_7qa\_ .rough-node .label text,#chatgpt-mermaid-\_r_7qa\_ .node .label text,#chatgpt-mermaid-\_r_7qa\_ .image-shape .label,#chatgpt-mermaid-\_r_7qa\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_7qa\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_7qa\_ .rough-node .label,#chatgpt-mermaid-\_r_7qa\_ .node .label,#chatgpt-mermaid-\_r_7qa\_ .image-shape .label,#chatgpt-mermaid-\_r_7qa\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_7qa\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_7qa\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7qa\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7qa\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_7qa\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_7qa\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7qa\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7qa\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7qa\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_7qa\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_7qa\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7qa\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7qa\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_7qa\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7qa\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_7qa\_ .icon-shape,#chatgpt-mermaid-\_r_7qa\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7qa\_ .icon-shape p,#chatgpt-mermaid-\_r_7qa\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_7qa\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_7qa\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7qa\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_7qa\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_7qa\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_7qa\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_7qa\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_7qa\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_7qa\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7qa\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_7qa\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_7qa\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_7qa\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7qa\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_7qa\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_7qa\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7qa\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_7qa\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_7qa\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7qa\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_7qa\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7qa\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7qa\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7qa\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_7qa\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_7qa\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_7qa\_ .node rect,#chatgpt-mermaid-\_r_7qa\_ .node circle,#chatgpt-mermaid-\_r_7qa\_ .node ellipse,#chatgpt-mermaid-\_r_7qa\_ .node polygon,#chatgpt-mermaid-\_r_7qa\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_7qa\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_7qa\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_7qa\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_7qa\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7qa\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Pergunta do usuárioMecanismo de recuperaçãoBase de conhecimentoInformações recuperadasLLMResposta contextualizada

A principal diferença é que a aplicação passa a disponibilizar informações específicas para cada consulta.

| Característica                | LLM isolado                          | Aplicação RAG                                       |
| ----------------------------- | ------------------------------------ | --------------------------------------------------- |
| Conhecimento externo dinâmico | Não possui acesso automático         | Recuperado sob demanda                              |
| Informações privadas          | Limitadas ao que já possui ou recebe | Podem ser recuperadas de fontes autorizadas         |
| Atualização do conhecimento   | Pode exigir intervenções no modelo   | Atualização da fonte e do índice, quando necessário |
| Rastreabilidade               | Limitada                             | Pode apresentar referências                         |
| Risco de alucinação           | Presente                             | Pode ser reduzido                                   |
| Complexidade arquitetural     | Menor                                | Maior                                               |

## **2.1.2. O que RAG não é?**

É importante estabelecer algumas distinções desde o início.

- RAG não é um modelo de linguagem.
- RAG não é um banco de dados vetorial.
- RAG não é um framework como LangChain.
- RAG não é necessariamente fine-tuning.
- RAG não depende obrigatoriamente de embeddings.
- RAG não é uma solução que elimina todas as alucinações.

**RAG é um padrão arquitetural que integra recuperação de conhecimento e geração de conteúdo.**

Podemos implementá-lo utilizando diferentes linguagens de programação, modelos, mecanismos de busca, bancos de dados e frameworks.

# **2.2. Retrieval, Augmentation e Generation**

O próprio nome RAG descreve as três etapas fundamentais de seu funcionamento.

# **R**

**Retrieval — Recuperação**

Encontrar informações relevantes para a consulta do usuário.

# **A**

**Augmentation — Aumento de contexto**

Incorporar as informações recuperadas à entrada do modelo.

# **G**

**Generation — Geração**

Produzir uma resposta utilizando a pergunta e o contexto disponibilizado.

Vamos compreender cada uma dessas etapas utilizando o exemplo do assistente de documentação técnica apresentado no módulo anterior.

## **2.2.1. Retrieval — Recuperação**

A etapa de recuperação é responsável por encontrar informações potencialmente relevantes para uma determinada consulta.

Ela pode utilizar diferentes mecanismos:

- Busca textual.
- Busca semântica.
- Consultas a bancos de dados.
- APIs e serviços de pesquisa.
- Combinações dessas abordagens.

O componente responsável por essa operação é frequentemente chamado de **Retriever**.

### **Exemplo**

O usuário realiza a seguinte pergunta:

> Qual é a política de retry do Payment Service?

O mecanismo de recuperação consulta uma base de conhecimento contendo diferentes documentos.

**Política de retry do Payment Service**

Base de conhecimento

**payment-service.md**

Timeout de 5 segundos e máximo de 3 tentativas.

**inventory-service.md**

Gerenciamento e reserva de estoque.

**payment-retry-policy.md**

Intervalo de 2 segundos entre tentativas.

**customer-api.md**

Cadastro e autenticação de clientes.

**payment-deployment.md**

Procedimento de implantação do serviço.

2 documentos selecionados para compor o contexto.

Observe que o mecanismo de recuperação ainda não respondeu à pergunta.

Ele apenas identificou informações que podem ser utilizadas para construir uma resposta.

## **2.2.2. Augmentation — Aumento de contexto**

A segunda etapa consiste em utilizar as informações recuperadas para enriquecer a entrada enviada ao modelo de linguagem.

A aplicação combina elementos como instruções, pergunta do usuário, documentos recuperados e identificação das fontes.

### **Construção da entrada do LLM**

INSTRUÇÕES

Responda utilizando a documentação disponibilizada. Caso não haja informações suficientes, informe essa limitação.

CONTEXTO RECUPERADO

**Documento 1 — payment-service.md**

O Payment Service possui timeout de 5 segundos e permite no máximo 3 tentativas.

**Documento 2 — payment-retry-policy.md**

O intervalo entre tentativas é de 2 segundos.

PERGUNTA DO USUÁRIO

Qual é a política de retry do Payment Service?

**Entrada contextualizada do LLM**

Essa etapa não modifica os parâmetros do modelo.

O que estamos modificando é a informação disponibilizada ao modelo durante a execução da consulta.

## **2.2.3. Generation — Geração**

Na última etapa, o LLM recebe a entrada contextualizada e produz uma resposta em linguagem natural.

**Usuário**

Qual é a política de retry do Payment Service?

**Assistente**

O Payment Service possui a seguinte configuração de retry:

- Número máximo de tentativas: **3**.
- Intervalo entre tentativas: **2 segundos**.
- Timeout: **5 segundos**.

Fontes consultadas:

payment-service.md

payment-retry-policy.md

Exemplo fictício de resposta fundamentada nos documentos recuperados.

A geração é responsável por interpretar, sintetizar e apresentar as informações recuperadas.

Esse é um dos principais diferenciais em relação aos mecanismos tradicionais de busca: o usuário não precisa necessariamente abrir e interpretar cada documento para obter uma resposta.

## **2.2.4. Busca tradicional vs. RAG**

**Busca tradicional**

Payment Service retry

payment-service.md

Configuração do serviço...

retry-policy.md

Política de tentativas...

deployment.md

Configuração de deploy...

Retorna documentos ou resultados para interpretação pelo usuário.

**Aplicação RAG**

Qual é a política de retry?

O Payment Service permite até 3 tentativas, com intervalo de 2 segundos e timeout de 5 segundos.

Fontes:

[1] payment-service.md

[2] retry-policy.md

Recupera e sintetiza informações para produzir uma resposta contextualizada.

RAG não substitui necessariamente um mecanismo de busca. Na realidade, utiliza mecanismos de busca como parte de sua arquitetura.

# **2.3. Arquitetura de uma aplicação RAG**

Do ponto de vista da engenharia de software, uma implementação convencional de RAG pode ser organizada em dois grandes pipelines:

1. **Pipeline de ingestão e indexação (Indexing Pipeline).**
2. **Pipeline de recuperação e geração (Query Pipeline).**

O primeiro prepara o conhecimento para ser consultado. O segundo utiliza esse conhecimento para responder às solicitações dos usuários.

## **2.3.1. Visão geral da arquitetura**

### **Arquitetura completa de um RAG convencional**

Arquitetura de referência para um RAG baseado em documentos. Outras implementações podem consultar fontes diretamente, sem um pipeline prévio de indexação.

A separação entre esses dois pipelines é importante porque eles possuem diferentes responsabilidades, requisitos computacionais e frequências de execução.

## **2.3.2. Pipeline de ingestão e indexação**

Também chamado de **Indexing Pipeline**, é responsável por transformar informações provenientes de diferentes fontes em uma estrutura adequada para recuperação posterior.

\#chatgpt-mermaid-\_r_7rt\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_7rt\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7rt\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7rt\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_7rt\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7rt\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_7rt\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_7rt\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_7rt\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_7rt\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_7rt\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_7rt\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7rt\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7rt\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_7rt\_ p{margin:0;}#chatgpt-mermaid-\_r_7rt\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7rt\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7rt\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7rt\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_7rt\_ .label text,#chatgpt-mermaid-\_r_7rt\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7rt\_ .node rect,#chatgpt-mermaid-\_r_7rt\_ .node circle,#chatgpt-mermaid-\_r_7rt\_ .node ellipse,#chatgpt-mermaid-\_r_7rt\_ .node polygon,#chatgpt-mermaid-\_r_7rt\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_7rt\_ .rough-node .label text,#chatgpt-mermaid-\_r_7rt\_ .node .label text,#chatgpt-mermaid-\_r_7rt\_ .image-shape .label,#chatgpt-mermaid-\_r_7rt\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_7rt\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_7rt\_ .rough-node .label,#chatgpt-mermaid-\_r_7rt\_ .node .label,#chatgpt-mermaid-\_r_7rt\_ .image-shape .label,#chatgpt-mermaid-\_r_7rt\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_7rt\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_7rt\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7rt\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7rt\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_7rt\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_7rt\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7rt\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7rt\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7rt\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_7rt\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_7rt\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7rt\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7rt\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_7rt\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7rt\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_7rt\_ .icon-shape,#chatgpt-mermaid-\_r_7rt\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7rt\_ .icon-shape p,#chatgpt-mermaid-\_r_7rt\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_7rt\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_7rt\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7rt\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_7rt\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_7rt\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_7rt\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_7rt\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_7rt\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_7rt\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7rt\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_7rt\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_7rt\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_7rt\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7rt\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_7rt\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_7rt\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7rt\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_7rt\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_7rt\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7rt\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_7rt\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7rt\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7rt\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7rt\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_7rt\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_7rt\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_7rt\_ .node rect,#chatgpt-mermaid-\_r_7rt\_ .node circle,#chatgpt-mermaid-\_r_7rt\_ .node ellipse,#chatgpt-mermaid-\_r_7rt\_ .node polygon,#chatgpt-mermaid-\_r_7rt\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_7rt\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_7rt\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_7rt\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_7rt\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7rt\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Fontes de conhecimentoCarregamentoExtração e normalizaçãoChunkingEnriquecimento commetadadosPreparação para buscaÍndice

| Componente                 | Responsabilidade                                     |
| -------------------------- | ---------------------------------------------------- |
| Data Sources               | Disponibilizar o conhecimento original.              |
| Document Loader            | Carregar documentos de diferentes fontes.            |
| Parser                     | Extrair e estruturar o conteúdo.                     |
| Text Splitter              | Dividir documentos em unidades menores.              |
| Metadata Enrichment        | Associar informações complementares aos trechos.     |
| Embedding Model (opcional) | Gerar representações vetoriais para busca semântica. |
| Search Index               | Organizar o conteúdo para recuperação eficiente.     |

Esse pipeline normalmente é executado previamente às consultas dos usuários, podendo funcionar por meio de processamento em lote, tarefas agendadas ou eventos de atualização.

### **Exemplo: processamento de um documento**

Considere o seguinte arquivo Markdown:

```
# Payment Service v2.1

## Timeout
O timeout padrão do serviço é de 5 segundos.

## Retry
São permitidas até 3 tentativas, com intervalo
de 2 segundos entre elas.

## Circuit Breaker
O circuit breaker é ativado após 5 falhas
consecutivas.
```

Após o processamento, esse documento poderia ser representado no índice como três registros distintos.

**payment-service.md**

Documento original

**Timeout**

payment-001

O timeout padrão do serviço é de 5 segundos.

service: payment-service | version: 2.1source: payment-service.md

**Retry**

payment-002

São permitidas até 3 tentativas, com intervalo de 2 segundos.

service: payment-service | version: 2.1source: payment-service.md

**Circuit Breaker**

payment-003

Ativado após 5 falhas consecutivas.

service: payment-service | version: 2.1source: payment-service.md

**Índice de busca**

3 registros disponíveis para recuperação

Um desses registros poderia possuir a seguinte estrutura:

```
{
  "id": "payment-002",
  "content": "São permitidas até 3 tentativas, com intervalo de 2 segundos.",
  "metadata": {
    "service": "payment-service",
    "version": "2.1",
    "section": "Retry",
    "source": "payment-service.md"
  }
}
```

Caso utilizemos busca vetorial, o registro também poderá estar associado a um embedding.

Os detalhes de chunking, embeddings, metadados e preparação de documentos serão aprofundados no módulo 3.

## **2.3.3. Pipeline de recuperação e geração**

Também chamado de **Query Pipeline**, é responsável por processar as solicitações dos usuários em tempo de execução.

LLMÍndiceRetrieverAplicaçãoUsuárioLLMÍndiceRetrieverAplicaçãoUsuário#chatgpt-mermaid-\_r_7si\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_7si\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7si\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7si\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_7si\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7si\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_7si\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_7si\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_7si\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_7si\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_7si\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_7si\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7si\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7si\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_7si\_ p{margin:0;}#chatgpt-mermaid-\_r_7si\_ .actor{stroke:rgb(31, 78, 148);fill:rgb(19, 33, 54);stroke-width:1;}#chatgpt-mermaid-\_r_7si\_ rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7si\_ rect.note[data-look="neo"]{stroke:rgb(58, 132, 63);fill:rgb(48, 48, 48);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7si\_ text.actor>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_7si\_ .actor-line{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7si\_ .innerArc{stroke-width:1.5;stroke-dasharray:none;}#chatgpt-mermaid-\_r_7si\_ .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:rgb(159, 159, 159);}#chatgpt-mermaid-\_r_7si\_ .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:rgb(159, 159, 159);}#chatgpt-mermaid-\_r_7si\_ [id$="-arrowhead"] path{fill:rgb(159, 159, 159);stroke:rgb(159, 159, 159);}#chatgpt-mermaid-\_r_7si\_ .sequenceNumber{fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7si\_ [id$="-sequencenumber"]{fill:rgb(159, 159, 159);}#chatgpt-mermaid-\_r_7si\_ [id$="-crosshead"] path{fill:rgb(159, 159, 159);stroke:rgb(159, 159, 159);}#chatgpt-mermaid-\_r_7si\_ .messageText{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_7si\_ .labelBox{stroke:rgba(255, 255, 255, 0.15);fill:rgb(14, 14, 14);filter:none;}#chatgpt-mermaid-\_r_7si\_ .labelText,#chatgpt-mermaid-\_r_7si\_ .labelText>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_7si\_ .loopText,#chatgpt-mermaid-\_r_7si\_ .loopText>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_7si\_ .sectionTitle,#chatgpt-mermaid-\_r_7si\_ .sectionTitle>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_7si\_ .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:rgba(255, 255, 255, 0.15);fill:rgba(255, 255, 255, 0.15);}#chatgpt-mermaid-\_r_7si\_ .note{stroke:rgb(58, 132, 63);fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_7si\_ .noteText,#chatgpt-mermaid-\_r_7si\_ .noteText>tspan{fill:rgb(237, 237, 237);stroke:none;font-weight:normal;}#chatgpt-mermaid-\_r_7si\_ .activation0{fill:rgb(48, 48, 48);stroke:hsl(0, 0%, 8.8235294118%);}#chatgpt-mermaid-\_r_7si\_ .activation1{fill:rgb(48, 48, 48);stroke:hsl(0, 0%, 8.8235294118%);}#chatgpt-mermaid-\_r_7si\_ .activation2{fill:rgb(48, 48, 48);stroke:hsl(0, 0%, 8.8235294118%);}#chatgpt-mermaid-\_r_7si\_ .actorPopupMenu{position:absolute;}#chatgpt-mermaid-\_r_7si\_ .actorPopupMenuPanel{position:absolute;fill:rgb(19, 33, 54);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#chatgpt-mermaid-\_r_7si\_ .actor-man circle,#chatgpt-mermaid-\_r_7si\_ line{fill:rgb(19, 33, 54);stroke-width:2px;}#chatgpt-mermaid-\_r_7si\_ g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_7si\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_7si\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_7si\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_7si\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_7si\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7si\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_7si\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_7si\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_7si\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7si\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_7si\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_7si\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7si\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_7si\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_7si\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7si\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_7si\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7si\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Qual é a política de retry?Buscar informações relevantesExecutar consultaTrechos encontradosConteúdo e metadadosConstruir contexto e promptPergunta + contextoResposta geradaResposta + referências

Os principais componentes desse pipeline são:

| Componente       | Responsabilidade                                 |
| ---------------- | ------------------------------------------------ |
| Query Handler    | Receber e processar a solicitação.               |
| Retriever        | Encontrar informações relevantes.                |
| Context Builder  | Selecionar, organizar e formatar as informações. |
| Prompt Builder   | Combinar instruções, pergunta e contexto.        |
| LLM              | Produzir a resposta.                             |
| Response Handler | Entregar a resposta e suas referências.          |

Essa divisão representa responsabilidades lógicas. Não significa que seja necessário implementar seis microsserviços diferentes.

Uma aplicação monolítica pode implementar todas essas responsabilidades em módulos internos.

## **2.3.4. Simulação interativa do Query Pipeline**

A demonstração abaixo permite visualizar como uma única pergunta percorre os diferentes componentes de uma aplicação RAG.

## **RAG Pipeline Explorer**

Selecione uma etapa para inspecionar os dados que trafegam pela arquitetura.

1Consulta

2Recuperação

3Augmentation

4Geração

5Resposta

### **1. Consulta**

O backend recebe a pergunta do usuário.

{\
&#x20; "question": "Qual é a política de retry do Payment Service?"\
}

&#x20;Anterior

Próxima etapa&#x20;

Simulação didática do fluxo de dados. Não executa um LLM ou mecanismo de busca real.

## **2.3.5. Representação em código**

Para um desenvolvedor de software, podemos representar a essência de uma aplicação RAG utilizando poucas linhas de pseudocódigo Python.

```
def answer_question(question):    # Retrieval    documents = retriever.search(question)    # Augmentation    context = build_context(documents)    prompt = build_prompt(        question=question,        context=context    )    # Generation    answer = llm.generate(prompt)    return answer
```

E o pipeline de indexação poderia ser representado da seguinte forma:

```
def index_documents(source):    documents = load_documents(source)    chunks = split_documents(documents)    records = enrich_metadata(chunks)    search_index.add(records)
```

Naturalmente, uma implementação real envolve outras preocupações, como tratamento de erros, autenticação, observabilidade, segurança e configuração dos mecanismos de busca.

Entretanto, essas duas funções representam a essência da arquitetura.

## **2.3.6. Diferenças entre os dois pipelines**

| Característica        | Indexing Pipeline               | Query Pipeline                 |
| --------------------- | ------------------------------- | ------------------------------ |
| Finalidade            | Preparar conhecimento           | Responder consultas            |
| Execução              | Agendada, manual ou por eventos | Sob demanda                    |
| Entrada               | Documentos e fontes de dados    | Pergunta do usuário            |
| Saída                 | Conteúdo indexado               | Resposta gerada                |
| Processamento         | Pode ser assíncrono             | Geralmente sensível à latência |
| Frequência            | Depende das atualizações        | A cada consulta                |
| Principal preocupação | Qualidade dos dados             | Relevância e tempo de resposta |

### **Exemplo: atualização da base de conhecimento**

Imagine que o Payment Service sofreu uma alteração na sua política de retry.

Versão 2.1

# **3 tentativas**

Intervalo de 2 segundos.

Versão 2.2

# **5 tentativas**

Intervalo de 3 segundos.

**Atualização do documento original**

**Indexing Pipeline**

Reprocessamento do conteúdo alterado

**Índice atualizado**

Versão 2.2 disponível para recuperação

**Próxima consulta**

O Payment Service permite até 5 tentativas, com intervalo de 3 segundos.

Não foi necessário retreinar o LLM. Foi necessário atualizar o conhecimento externo disponibilizado à aplicação.

Entretanto, também precisamos garantir que registros antigos não sejam indevidamente recuperados como se ainda fossem válidos.

## **2.3.7. Pontos de falha da arquitetura**

Uma aplicação RAG não depende exclusivamente da qualidade do modelo generativo.

Existem possíveis falhas em diferentes componentes.

**Fonte de conhecimento**

Documentação incorreta ou desatualizada.

**Ingestão**

Informações importantes não foram extraídas.

**Indexação**

Conteúdo mal organizado ou fragmentado.

**Recuperação**

Os documentos relevantes não foram encontrados.

**Augmentation**

Informações relevantes foram descartadas ou mal organizadas.

**Geração**

O modelo interpretou incorretamente o contexto.

Por exemplo, se o Retriever não encontrar a política de retry correta, utilizar um LLM mais poderoso não garante que a resposta será melhor.

Se a evidência necessária não estiver disponível, o modelo não possui uma base confiável para responder.

**A qualidade de um RAG é uma propriedade do sistema completo, não apenas do LLM.**

# **2.4. RAG vs. Fine-tuning vs. Long Context**

RAG não é a única abordagem para desenvolver aplicações com LLMs que exigem conhecimento ou comportamento especializado.

Existem três estratégias importantes que um desenvolvedor precisa saber distinguir.

### **Três abordagens arquiteturais**

## **2.4.1. Fine-tuning**

Fine-tuning consiste em adaptar um modelo previamente treinado utilizando um conjunto adicional de dados de treinamento.

Durante esse processo, são ajustados parâmetros do modelo ou parâmetros adicionais associados a ele, dependendo da técnica empregada.

É particularmente útil quando desejamos modificar o comportamento do modelo em uma tarefa específica.

### **Exemplo**

Uma empresa deseja que o modelo classifique chamados técnicos seguindo uma taxonomia interna.

Entrada:

```
Cliente informa que o pagamento foi aprovado,
mas o pedido permanece com status pendente.
```

Saída esperada:

```
{
  "category": "PAYMENT_INCONSISTENCY",
  "severity": "HIGH",
  "department": "PAYMENTS"
}
```

Com exemplos suficientes, o fine-tuning pode ajudar o modelo a aprender esse padrão de classificação.

Entretanto, se amanhã a empresa modificar a política de retry do Payment Service, realizar um novo treinamento para incorporar cada alteração documental pode não ser uma estratégia eficiente.

**Fine-tuning é especialmente útil para adaptar comportamentos, formatos e desempenho em tarefas específicas.**

Embora também possa incorporar conhecimento, não é uma forma confiável de manter uma base factual dinâmica e rastreável.

## **2.4.2. Long Context**

Modelos com janelas de contexto extensas permitem disponibilizar grandes volumes de informações diretamente na entrada.

Essa abordagem pode dispensar um mecanismo de recuperação separado quando o conteúdo já é conhecido, possui tamanho administrável e é relevante para a tarefa.

### **Exemplo**

Um desenvolvedor deseja analisar um documento de arquitetura contendo 30 páginas.

Nesse cenário, podemos enviar o documento completo para o modelo.

\#chatgpt-mermaid-\_r_7um\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_7um\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7um\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7um\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_7um\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7um\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_7um\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_7um\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_7um\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_7um\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_7um\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_7um\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7um\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7um\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_7um\_ p{margin:0;}#chatgpt-mermaid-\_r_7um\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7um\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7um\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7um\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_7um\_ .label text,#chatgpt-mermaid-\_r_7um\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7um\_ .node rect,#chatgpt-mermaid-\_r_7um\_ .node circle,#chatgpt-mermaid-\_r_7um\_ .node ellipse,#chatgpt-mermaid-\_r_7um\_ .node polygon,#chatgpt-mermaid-\_r_7um\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_7um\_ .rough-node .label text,#chatgpt-mermaid-\_r_7um\_ .node .label text,#chatgpt-mermaid-\_r_7um\_ .image-shape .label,#chatgpt-mermaid-\_r_7um\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_7um\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_7um\_ .rough-node .label,#chatgpt-mermaid-\_r_7um\_ .node .label,#chatgpt-mermaid-\_r_7um\_ .image-shape .label,#chatgpt-mermaid-\_r_7um\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_7um\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_7um\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7um\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7um\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_7um\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_7um\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7um\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7um\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7um\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_7um\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_7um\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7um\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7um\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_7um\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7um\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_7um\_ .icon-shape,#chatgpt-mermaid-\_r_7um\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7um\_ .icon-shape p,#chatgpt-mermaid-\_r_7um\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_7um\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_7um\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7um\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_7um\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_7um\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_7um\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_7um\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_7um\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_7um\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7um\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_7um\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_7um\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_7um\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7um\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_7um\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_7um\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7um\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_7um\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_7um\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7um\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_7um\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7um\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7um\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7um\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_7um\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_7um\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_7um\_ .node rect,#chatgpt-mermaid-\_r_7um\_ .node circle,#chatgpt-mermaid-\_r_7um\_ .node ellipse,#chatgpt-mermaid-\_r_7um\_ .node polygon,#chatgpt-mermaid-\_r_7um\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_7um\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_7um\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_7um\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_7um\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7um\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Documento completoLLMPerguntaAnálise

Não precisamos necessariamente construir um pipeline de indexação para analisar um único documento.

Entretanto, quando existe uma base contendo milhares de documentos, nem todos relacionados à mesma consulta, surge novamente a necessidade de selecionar informações.

## **2.4.3. RAG**

RAG é especialmente adequado quando precisamos acessar informações externas que variam de acordo com a consulta.

### **Exemplo**

Uma empresa possui 20.000 documentos técnicos, atualizados diariamente.

Cada desenvolvedor realiza perguntas sobre diferentes serviços, regras de negócio e versões de sistemas.

Nesse cenário, uma aplicação pode recuperar apenas os documentos relevantes para cada consulta, em vez de enviar toda a documentação ou adaptar o modelo continuamente.

## **2.4.4. Comparação entre as abordagens**

| Critério                 | Fine-tuning                            | Long Context                  | RAG                                    |
| ------------------------ | -------------------------------------- | ----------------------------- | -------------------------------------- |
| Mecanismo                | Adaptação do modelo                    | Contexto extenso              | Recuperação dinâmica                   |
| Altera parâmetros?       | Sim, ou adiciona parâmetros treináveis | Não                           | Não necessariamente                    |
| Objetivo principal       | Especialização de comportamento        | Processar conteúdo disponível | Acessar conhecimento relevante         |
| Atualização de fatos     | Pode exigir nova adaptação             | Atualizar a entrada           | Atualizar a fonte e o índice           |
| Rastreabilidade          | Limitada                               | Possível                      | Possível, preservando as fontes        |
| Infraestrutura adicional | Treinamento                            | Relativamente pequena         | Ingestão e recuperação                 |
| Custo predominante       | Treinamento e inferência               | Processamento do contexto     | Recuperação e inferência               |
| Exemplo de aplicação     | Classificação especializada            | Análise de um documento       | Assistente de conhecimento corporativo |

Essas abordagens não são mutuamente excludentes. Uma mesma aplicação pode utilizar RAG, um modelo fine-tuned e uma janela de contexto extensa.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://learn.microsoft.com\&sz=32)

Microsoft Learn+1



### **Arquitetura combinada**

\#chatgpt-mermaid-\_r_7ur\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_7ur\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7ur\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7ur\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_7ur\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7ur\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_7ur\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_7ur\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_7ur\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_7ur\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_7ur\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_7ur\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7ur\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7ur\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_7ur\_ p{margin:0;}#chatgpt-mermaid-\_r_7ur\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7ur\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7ur\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7ur\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_7ur\_ .label text,#chatgpt-mermaid-\_r_7ur\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7ur\_ .node rect,#chatgpt-mermaid-\_r_7ur\_ .node circle,#chatgpt-mermaid-\_r_7ur\_ .node ellipse,#chatgpt-mermaid-\_r_7ur\_ .node polygon,#chatgpt-mermaid-\_r_7ur\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_7ur\_ .rough-node .label text,#chatgpt-mermaid-\_r_7ur\_ .node .label text,#chatgpt-mermaid-\_r_7ur\_ .image-shape .label,#chatgpt-mermaid-\_r_7ur\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_7ur\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_7ur\_ .rough-node .label,#chatgpt-mermaid-\_r_7ur\_ .node .label,#chatgpt-mermaid-\_r_7ur\_ .image-shape .label,#chatgpt-mermaid-\_r_7ur\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_7ur\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_7ur\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7ur\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7ur\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_7ur\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_7ur\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7ur\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7ur\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7ur\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_7ur\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_7ur\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7ur\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7ur\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_7ur\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7ur\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_7ur\_ .icon-shape,#chatgpt-mermaid-\_r_7ur\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7ur\_ .icon-shape p,#chatgpt-mermaid-\_r_7ur\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_7ur\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_7ur\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7ur\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_7ur\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_7ur\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_7ur\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_7ur\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_7ur\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_7ur\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7ur\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_7ur\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_7ur\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_7ur\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7ur\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_7ur\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_7ur\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7ur\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_7ur\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_7ur\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7ur\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_7ur\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7ur\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7ur\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7ur\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_7ur\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_7ur\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_7ur\_ .node rect,#chatgpt-mermaid-\_r_7ur\_ .node circle,#chatgpt-mermaid-\_r_7ur\_ .node ellipse,#chatgpt-mermaid-\_r_7ur\_ .node polygon,#chatgpt-mermaid-\_r_7ur\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_7ur\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_7ur\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_7ur\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_7ur\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7ur\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Documentação corporativaRetrieverPerguntaContexto recuperadoPrompt contextualizadoLLM especializado porFine-tuningResposta no formatocorporativo

Nesse exemplo, o RAG disponibiliza o conhecimento e o fine-tuning adapta o comportamento do modelo.

# **2.5. Quando utilizar e quando não utilizar RAG?**

Embora seja um padrão arquitetural bastante útil, RAG introduz uma série de responsabilidades adicionais.

Antes de adotá-lo, precisamos verificar se o problema realmente exige recuperação de conhecimento.

## **2.5.1. Quando utilizar RAG?**

RAG tende a ser adequado quando:

- O conhecimento necessário não está disponível nos parâmetros do modelo.
- Existem grandes volumes de documentos.
- A base de conhecimento muda frequentemente.
- Cada consulta necessita de informações diferentes.
- É importante apresentar evidências e referências.
- Existe necessidade de consultar conhecimento corporativo ou especializado.

## **2.5.2. Quando não utilizar RAG?**

RAG pode ser desnecessário quando o conteúdo já está disponível e cabe adequadamente no contexto, quando a tarefa depende principalmente do comportamento do modelo ou quando uma operação determinística consegue resolver o problema de forma mais simples e confiável.

### **Exemplo 1 — Cálculo determinístico**

Pergunta:

> Qual é o valor de um pedido de R$ 250,00 com 15% de desconto?

Nesse caso, não precisamos de recuperação semântica ou de geração de linguagem para realizar o cálculo.

```
def calculate_discount(amount, discount):    return amount * (1 - discount)calculate_discount(250, 0.15)# 212.50
```

Uma função convencional resolve o problema de maneira determinística.

### **Exemplo 2 — Consulta a dados estruturados**

Pergunta:

> Qual é o saldo atual da conta do cliente 123?

Se o objetivo é obter um valor exato, uma consulta autorizada ao sistema transacional pode ser suficiente.

```
SELECT balance
FROM accounts
WHERE customer_id = :customer_id;
```

Não faz sentido criar embeddings dos saldos bancários para tentar localizar semanticamente o valor correto.

Caso seja necessário que um LLM explique o resultado em linguagem natural, a consulta estruturada poderá compor uma arquitetura mais ampla de recuperação e geração.

### **Exemplo 3 — Consulta de documentação**

Pergunta:

> Em quais situações um pagamento aprovado pode ser cancelado, considerando as regras de negócio e as políticas de estorno da empresa?

Nesse caso, as informações podem estar distribuídas em diferentes documentos.

\#chatgpt-mermaid-\_r_7v7\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_7v7\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7v7\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_7v7\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_7v7\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7v7\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_7v7\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_7v7\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_7v7\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_7v7\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_7v7\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_7v7\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7v7\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7v7\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_7v7\_ p{margin:0;}#chatgpt-mermaid-\_r_7v7\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7v7\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7v7\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7v7\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_7v7\_ .label text,#chatgpt-mermaid-\_r_7v7\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7v7\_ .node rect,#chatgpt-mermaid-\_r_7v7\_ .node circle,#chatgpt-mermaid-\_r_7v7\_ .node ellipse,#chatgpt-mermaid-\_r_7v7\_ .node polygon,#chatgpt-mermaid-\_r_7v7\_ .node path{fill:rgb(19, 33, 54);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_7v7\_ .rough-node .label text,#chatgpt-mermaid-\_r_7v7\_ .node .label text,#chatgpt-mermaid-\_r_7v7\_ .image-shape .label,#chatgpt-mermaid-\_r_7v7\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_7v7\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_7v7\_ .rough-node .label,#chatgpt-mermaid-\_r_7v7\_ .node .label,#chatgpt-mermaid-\_r_7v7\_ .image-shape .label,#chatgpt-mermaid-\_r_7v7\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_7v7\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_7v7\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7v7\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7v7\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_7v7\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_7v7\_ .edgeLabel{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7v7\_ .edgeLabel p{background-color:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7v7\_ .edgeLabel rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7v7\_ .labelBkg{background-color:rgba(14, 14, 14, 0.5);}#chatgpt-mermaid-\_r_7v7\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_7v7\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7v7\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7v7\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_7v7\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_7v7\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_7v7\_ .icon-shape,#chatgpt-mermaid-\_r_7v7\_ .image-shape{background-color:rgb(14, 14, 14);text-align:center;}#chatgpt-mermaid-\_r_7v7\_ .icon-shape p,#chatgpt-mermaid-\_r_7v7\_ .image-shape p{background-color:rgb(14, 14, 14);padding:2px;}#chatgpt-mermaid-\_r_7v7\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_7v7\_ .image-shape .label rect{opacity:0.5;background-color:rgb(14, 14, 14);fill:rgb(14, 14, 14);}#chatgpt-mermaid-\_r_7v7\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_7v7\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_7v7\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_7v7\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_7v7\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_7v7\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_7v7\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7v7\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_7v7\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_7v7\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_7v7\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7v7\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_7v7\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_7v7\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7v7\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_7v7\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_7v7\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7v7\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_7v7\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_7v7\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7v7\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(232, 232, 232);}#chatgpt-mermaid-\_r_7v7\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_7v7\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_7v7\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-width:1px;}#chatgpt-mermaid-\_r_7v7\_ .node rect,#chatgpt-mermaid-\_r_7v7\_ .node circle,#chatgpt-mermaid-\_r_7v7\_ .node ellipse,#chatgpt-mermaid-\_r_7v7\_ .node polygon,#chatgpt-mermaid-\_r_7v7\_ .node path{fill:rgb(24, 24, 24);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_7v7\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_7v7\_ .mermaid-decision .label-container{fill:rgb(19, 19, 19);stroke:rgb(47, 47, 47);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_7v7\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_7v7\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_7v7\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}PerguntaRetrieverRegras de negócioPolítica de cancelamentoDocumentação de estornoContexto combinadoLLMResposta fundamentada

Aqui, RAG pode agregar valor ao recuperar e sintetizar informações provenientes de múltiplas fontes.

## **2.5.3. Fluxograma de decisão arquitetural**

Heurística para orientar uma decisão inicial. Soluções híbridas também são possíveis, e a escolha deve ser validada com testes.

## **2.5.4. Exercício rápido para a turma**

Qual abordagem você utilizaria para cada um dos seguintes problemas?

### **Desafio de arquitetura**

0/5 respondidas

**1. Responder perguntas sobre 15.000 páginas de documentação interna, atualizadas diariamente.**

RAG

Contexto direto / Long Context

Fine-tuning

Código ou consulta convencional

**2. Resumir um contrato de 12 páginas enviado pelo usuário.**

RAG

Contexto direto / Long Context

Fine-tuning

Código ou consulta convencional

**3. Adaptar um modelo para classificar chamados seguindo uma taxonomia corporativa específica, após prompting insuficiente.**

RAG

Contexto direto / Long Context

Fine-tuning

Código ou consulta convencional

**4. Calcular o total de impostos de um pedido utilizando regras matemáticas conhecidas.**

RAG

Contexto direto / Long Context

Fine-tuning

Código ou consulta convencional

**5. Responder perguntas sobre decisões arquiteturais registradas em centenas de ADRs.**

RAG

Contexto direto / Long Context

Fine-tuning

Código ou consulta convencional

Ver respostas

# **2.6. Casos de uso**

RAG pode ser aplicado em diferentes domínios nos quais existe conhecimento externo que precisa ser recuperado e interpretado.

**Engenharia de software**

Consulta a documentação de APIs, ADRs, runbooks, manuais e código-fonte.

*"Por que utilizamos Kafka no processamento de pagamentos?"*

**Atendimento ao cliente**

Consulta a manuais de produtos, políticas comerciais e bases de perguntas frequentes.

*"Em quais condições posso solicitar um reembolso?"*

**Gestão do conhecimento corporativo**

Recuperação de procedimentos internos, políticas organizacionais e informações operacionais.

*"Qual é o procedimento para solicitar acesso ao ambiente de produção?"*

**Jurídico e compliance**

Recuperação de cláusulas contratuais, normas e regulamentos.

*"Quais cláusulas estabelecem as responsabilidades das partes?"*

**Pesquisa científica**

Consulta, comparação e síntese de informações provenientes de artigos científicos.

*"Quais estudos avaliaram essa metodologia e quais foram suas conclusões?"*

**DevOps e SRE**

Consulta a procedimentos operacionais, histórico de incidentes e runbooks.

*"Como proceder quando o circuito de pagamentos permanece aberto?"*

Em todos esses casos, o padrão arquitetural permanece semelhante. O que muda são as fontes de conhecimento, as estratégias de recuperação e os requisitos da aplicação.

# **Recapitulação do módulo**

Os principais conceitos que os participantes devem levar deste módulo são:

- RAG combina recuperação de informações e geração de conteúdo.
- Retrieval, Augmentation e Generation são suas etapas fundamentais.
- Uma arquitetura convencional possui pipelines de indexação e consulta.
- O mecanismo de recuperação não precisa ser necessariamente vetorial.
- RAG permite disponibilizar conhecimento externo sem exigir novo treinamento do LLM.
- RAG, Fine-tuning e Long Context resolvem problemas diferentes e podem ser combinados.
- A qualidade da solução depende de todos os componentes envolvidos.

## **Transição para o módulo 3**

Sugestão de fala para o encerramento:

> Agora sabemos o que é RAG, por que ele existe e como sua arquitetura funciona.
>
> Entretanto, existe uma questão que ainda não respondemos: como transformar milhares de documentos, arquivos PDF, páginas Markdown e manuais técnicos em informações que possam ser recuperadas eficientemente?
>
> Será que devemos indexar documentos inteiros? Devemos dividir os textos? Como representar computacionalmente o significado de uma informação? Como preservar a origem de cada trecho?
>
> Para responder a essas perguntas, precisamos compreender três conceitos fundamentais: ingestão de dados, chunking e embeddings.

Essa será a proposta do próximo módulo.

## **Referências bibliográficas**

**Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks**

Lewis et al. — NeurIPS, 2020.

Artigo que formalizou a combinação de memória paramétrica e não paramétrica para geração de linguagem.

[Artigo científico](https://arxiv.org/abs/2005.11401?utm_source=chatgpt.com)

**Retrieval Augmented Generation and Indexes**

Microsoft Learn.

Referência sobre os componentes e as etapas de uma arquitetura RAG.

[Documentação](https://learn.microsoft.com/azure/ai-studio/concepts/retrieval-augmented-generation?utm_source=chatgpt.com)

**Design and Develop a RAG Solution**

Microsoft — Azure Architecture Center.

Referência sobre o projeto, implementação e avaliação de aplicações RAG.

[Guia de arquitetura](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-solution-design-and-evaluation-guide?utm_source=chatgpt.com)

## **Observações para o professor**

Assim como no módulo 1, este conteúdo foi desenvolvido como material de referência completo. Não é necessário apresentar todos os exemplos em sala.

Para respeitar os 15 minutos, sugiro priorizar:

| Conteúdo                             | Prioridade   |
| ------------------------------------ | ------------ |
| Definição de RAG                     | Essencial    |
| Retrieval, Augmentation e Generation | Essencial    |
| Diagrama completo da arquitetura     | Essencial    |
| Indexing Pipeline vs. Query Pipeline | Essencial    |
| Simulação interativa do pipeline     | Essencial    |
| RAG vs. Fine-tuning vs. Long Context | Essencial    |
| Pontos de falha da arquitetura       | Complementar |
| Exercício de decisão arquitetural    | Complementar |
| Casos de uso detalhados              | Complementar |

Mantive a abordagem independente de frameworks e fornecedores, sem aprofundar bancos vetoriais, algoritmos de indexação ou técnicas avançadas de recuperação. Todos os documentos, serviços, configurações e resultados apresentados nos exemplos são fictícios.

O principal objetivo didático deste módulo é fazer com que o desenvolvedor compreenda o RAG como uma arquitetura de software composta por responsabilidades bem definidas, antes de aprender a implementar cada uma delas.