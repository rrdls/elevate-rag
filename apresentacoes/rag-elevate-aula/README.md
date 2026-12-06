# RAG Elevate · slides para conduzir a aula

Apresentação em quatro módulos, com exemplos e diagramas compostos para projeção e com o material integral do instrutor junto ao roteiro. A moldura e as referências de composição vêm do ENIAC. Os laboratórios funcionam localmente no navegador.

- **Visualizador local** · http://127.0.0.1:4315/
- **Roteiro do professor** · http://127.0.0.1:4315/?roteiro=1
- **PDF 16:9** · [entrega/rag-elevate-aula.pdf](entrega/rag-elevate-aula.pdf)
- **Leitura original** · [Módulo 1](public/roteiro/modulo-1.md), [Módulo 2](public/roteiro/modulo-2.md), [Módulo 3](public/roteiro/modulo-3.md) e [Módulo 4](public/roteiro/modulo-4.md)

Use **Apresentar** para projeção. As setas e o espaço navegam, **G** abre a visão geral, **N** mostra as notas da tela e **Esc** sai do modo de apresentação. Cada slide tem um endereço direto com `#slide=N`.

## Rodar localmente

Com Node.js 22.12 ou mais recente:

```bash
npm ci
npm run build
npm run preview
```

Para repetir as verificações e gerar o PDF:

```bash
npx playwright install chromium
npm run export
```

Se o navegador já estiver instalado em outro local, informe seu caminho em `RAG_ELEVATE_CHROMIUM_EXECUTABLE`. A opção de imprimir no visualizador usa a mesma composição do PDF. As atividades dependem do visualizador para alterar parâmetros, navegar entre estados e receber feedback.

As referências para cada tela são os índices dos blocos estruturados dos módulos de origem. O [planejamento](PLANEJAMENTO.txt) explica a adaptação e a numeração.
