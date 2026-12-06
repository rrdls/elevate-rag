# Aula de RAG · Elevate · Tech Leads Club

Apresentação em português para desenvolvedores plenos e seniores. A estrutura, a tipografia e os controles partem de uma cópia do [visualizador ENIAC](../eniac-html/). A sequência segue os [quatro módulos de RAG](../../rag-course/), com 20, 15, 25 e 20 minutos previstos no material, respectivamente.

- Capas de módulo e numeração no cabeçalho situam quem apresenta. Use G para saltar diretamente ao início de um módulo, N para abrir as notas e as setas para navegar.
- Exemplos da documentação fictícia do Payment Service atravessam a aula. Demonstrações locais têm seu estatuto indicado em tela.
- As imagens de Renato Ramos e da Tech Leads Club foram fornecidas pelo instrutor. Os demais visuais são diagramas, tabelas e gráficos construídos no código.
- Edite o conteúdo e as notas em `src/content/` e os layouts em `src/SlideView.tsx`. O módulo e a referência de origem acompanham cada slide.

## Rodar e exportar

Com Node 22.12 ou superior, execute `npm ci` e `npm run dev` nesta pasta. Abra [localhost na porta 4313](http://127.0.0.1:4313/). Use `npm run build` e `npm run preview` para servir a versão de produção. `npm run check` verifica navegação e geometria no Chromium. `npm run export` verifica e grava `entrega/rag-elevate.pdf` em 16:9, com os exemplos no estado inicial.

Para as verificações, instale o Chromium com `npx playwright install chromium` ou informe um Chromium existente por `RAG_ELEVATE_CHROMIUM_EXECUTABLE`.
