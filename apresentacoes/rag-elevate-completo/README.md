# Aula de RAG · edição integral

Aula do Elevate da Tech Leads Club, para desenvolvedores plenos e seniores. Esta edição parte da [aula anterior](../rag-elevate/) e mantém a moldura, as cores, a tipografia e o visualizador herdados do ENIAC.

A fonte principal é a [conversa compartilhada](https://chatgpt.com/share/6b14a04d-a694-83e9-96da-3a050da94226), confrontada com os [quatro Markdown](../../rag-course/). A preparação segue a ordem original, incluindo os exemplos, exercícios, diagramas e interações. Trechos longos são distribuídos em telas consecutivas. Os 80 minutos são a duração prevista nos quatro módulos de origem. A edição integral preserva o conteúdo de apoio ao docente e exige seleção de ritmo para caber nesse tempo.


## Abrir e apresentar

- [Visualizador integral](http://127.0.0.1:4314/) e [PDF 16:9](entrega/rag-elevate-integral.pdf).
- Use **G** para navegar por módulos, seções e telas. Use **N** para abrir as notas. As setas avançam e retornam.
- O PDF inclui os estados de referência dos playgrounds, casos alternativos selecionados e gabaritos. As interações continuam disponíveis no visualizador.
- [Revisão e mapa de cobertura](REVISAO.md) relacionam as páginas com a estrutura da fonte. Os Markdown originais e os dados dos componentes recuperados estão em [origem](origem/).

## Reproduzir

Com Node 22.12 ou superior, execute `npm ci` e `npm run dev`. A aplicação usa a porta 4314. Para verificar ou exportar, instale o Chromium com `npx playwright install chromium` ou indique outro executável pela variável `RAG_ELEVATE_CHROMIUM_EXECUTABLE`. Execute `npm run check` para a verificação e `npm run export` para gerar novamente o PDF. `npm run compor` também recompõe os diagramas e a distribuição das telas usando as cópias locais da fonte.
