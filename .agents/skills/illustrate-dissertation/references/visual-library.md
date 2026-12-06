# Biblioteca visual a reutilizar

Os caminhos abaixo são relativos à raiz Git. Este mapa foi conferido no código e nas imagens existentes em 26/10/2026; localizar o componente e o item por identidade antes de usar, pois números de slide podem mudar. O inventário técnico inicial está em `planejamento/defesa-experimentos/validacao/inventario-visual-slides.json`.

## Autoridades e inspeção

- `apresentacoes/eniac-html/src/styles.css`: tokens de produção, fontes e classes compartilhadas.
- `apresentacoes/eniac-html/src/diagrams.tsx` e componentes específicos: geometria, papéis, setas e rótulos.
- `apresentacoes/eniac-html/compacta/deck.json`: versão ENIAC atual; localizar pelo `kind`, título e dados, não só pelo índice.
- `apresentacoes/eniac-html/validacao/compacta/pdf-render/slide-NN.png`: conferência visual da exportação existente; confirmar o recibo antes de chamar essa captura de atual.
- `.agents/skills/create-html-slides/references/design-system.md`: convenções compartilhadas.
- `apresentacoes/padroes/renato-scientific-web/design-system.json`: origem do padrão, não substituto da produção atual.

O piloto descreve uma direção sem fotografias/decoração; isso não exclui os PNGs didáticos posteriores efetivamente aprovados. A decisão de usar acabamento semirrealista nas instalações está preservada em `public/assets/INSTALLATION-ILLUSTRATIONS.md`, dentro de `apresentacoes/eniac-html/`; a tentativa vetorial dessas instalações foi rejeitada.

## Tokens e gramática

| Papel | Referência de produção |
| --- | --- |
| Fundo e espaço livre | Branco `#FFFFFF`; superfícies neutras `#F8FAFC`. |
| Texto e contraste principal | Navy `#0F172A`; texto secundário `#475569`. |
| Destaque e relações | Teal `#0F766E`; preenchimento suave `#E7F1F1`. |
| Comparação/ênfase secundária | Azul `#2563EB`; não trocar papéis de cor silenciosamente. |
| Bordas | `#CBD5E1`, traços finos e cantos arredondados; evitar sombras pesadas. |
| Tipografia de figuras | Inter; JetBrains Mono para códigos, predicados e consultas. Não substituir Latin Modern do corpo da dissertação. |
| Ícones | Lucide de traço, proporção uniforme; fonte existente `lucide-react` nos componentes. |
| Geometria | Alinhamentos e respiro derivados da grade de 8 px dos slides; converter proporcionalmente para a figura impressa, sem impor o canvas 1600×900 à página. |

Preservar funções, não valores de pixel de forma cega: nos SVGs atuais aparecem traços de 1,5–3 px e painéis com raios próximos de 14–16 px, mas esses números pertencem ao `viewBox` original. Avaliar sua espessura e legibilidade depois da escala impressa.

Sequência de etapas costuma usar linha contínua neutra com ponta; contexto fornecido pelo grafo usa teal tracejado; relações RDF têm setas próprias com predicado e direção. Conferir a legenda do componente: um tracejado de navegação não deve se transformar em propriedade RDF, nem uma aresta RDF em ordem de execução.

## Diagramas e composições existentes

| Conteúdo desejado | Fonte a consultar/reutilizar | Cuidados de adaptação |
| --- | --- | --- |
| Construção do grafo e fluxo de vinculação | `src/diagrams.tsx`, `PipelineOverview`; ENIAC `kind=pipeline-overview` (08 na inspeção). | Exportar o SVG com estilos/fontes e rótulos atuais; conservar separação entre construção e execução, entradas/saídas e papéis de modelo/grafo. A faixa com sete etapas pode precisar de reorganização para A4. |
| Recuperação híbrida e seleção | `src/diagrams.tsx`, `BaselineOverview`; ENIAC `kind=baseline-overview` (17). | Preservar indexação offline, duas recuperações, combinação, lista e decisão; conferir o algoritmo e a configuração antes de rotular a fusão. |
| Esquema e subgrafo | `src/diagrams.tsx`, `KnowledgeGraph`. | Preservar direção dos predicados; navegação inversa é convenção de percurso, não nova tripla. Recorte simplificado exige ressalva do que foi omitido. |
| TBox/ABox no exemplo da torneira | `src/FaucetKnowledgeExamples.tsx`, `FaucetOntologyExample`, `FaucetInstanceGraph`; `src/faucet-knowledge-examples.css`; `src/content/faucet-walkthrough.json` (ENIAC 10). | Composição HTML+SVG: a exportação precisa dos dois painéis, tipos, legenda e créditos, não só do SVG da ABox. INHI e TORNEIRA não viram classes OWL por conveniência visual. |
| Exemplo completo da torneira | Mesmo arquivo, `FaucetFlowExample`, e os dados `faucet-walkthrough.json` (ENIAC 12). | Conservar entrada, estados, atributos, lista e escolha, e seu estatuto didático; não chamar de trace observado. Ajustar faixas mantendo o encadeamento. |
| Árvore de opções e corte de edificação | `src/diagrams.tsx`, `FactorTree`, `BuildingSection`; `src/FaucetExample.tsx`, `FaucetFactorTree`. | Manter distinção entre alternativas e caminho ativo, dimensão nominal e comprimento, linha de chamada e fluxo físico. Indicar quando o desenho não tem escala. |
| Texto, embeddings e recuperação lexical | `src/RetrievalRepresentations.tsx`, `src/MethodDetails.tsx` e estilos correspondentes. | Reutilizar vocabulário visual para novas explicações; números/vetores de exemplo devem ter origem ou rótulo sintético e significado explícito. |
| Dados, atributos e avaliação | `src/AttributeExample.tsx`, `src/EvaluationExamples.tsx`, `src/EvaluationMetrics.tsx`, `src/IntermediateResults.tsx`, seus arquivos `src/content/` e CSS. | Geometria e números vêm dos dados revisados; reavaliar denominadores e estado dos exemplos antes de reaproveitar. Não gerar gráfico de resultado com IA. |

## Ilustrações de domínio

Os caminhos desta tabela partem de `apresentacoes/eniac-html/`.

| Família | Original e composição |
| --- | --- |
| Torneiras aprovadas, arte limpa | `public/previas-exemplos-kg/01-torneira-v3-sem-anotacoes.png`; acabamento de referência para novas ilustrações de produto. |
| Torneira com chamadas editáveis | `src/FaucetExample.tsx`, `ContextFaucetArtwork`: arte limpa em janela SVG e chamadas vetoriais sobrepostas. A variante `FaucetIllustration` também usa a arte `01-torneira-v2-setas.png`; conferir qual composição atende ao alvo. |
| Instalação hidrossanitária | `public/assets/installation-hydrosanitary-v2.png`. |
| Instalação elétrica | `public/assets/installation-electrical-v2.png`. |
| Prompt/proveniência das instalações | `public/assets/INSTALLATION-ILLUSTRATIONS.md`: estilo, geração, referência e correção da tomada. |
| Tubo, maquete e documentos vetoriais | `src/illustrations.tsx`: `PipeIllustration`, `BuildingIllustration`, `DocumentIllustration`; preservar a forma original quando atender à finalidade. |

Para uma nova ilustração semirrealista, usar os originais pertinentes como referência visual, não a captura inteira do slide: metal/cromo e cerâmica convincentes, perspectiva em três quartos quando apropriada, luz de estúdio suave, sombra de contato discreta, branco/cinza e teal contido; composição limpa e objeto reconhecível para leitor de Computação. Transparência apenas quando o destino exigir recorte, preservando a do original em edições.

Não pedir palavras, códigos ou tabelas dentro do bitmap; acrescentá-los em SVG/LaTeX. Não inventar dimensão, ligação construtiva ou serviço específico a partir da aparência. Quando objeto físico ou instalação forem materiais à explicação, conferir também plausibilidade técnica, não só semelhança estética.

## Fontes e transporte

As fontes estáticas de impressão e sua proveniência estão em `public/assets/fonts/manifest.json`; Inter tem licença preservada em `public/assets/Inter-LICENSE.txt`, e JetBrains Mono tem origem registrada no pacote indicado no manifesto. Usar a licença efetivamente consultada, sem presumir direitos de qualquer arquivo encontrado.

Preservar o SVG/fonte e copiar os ativos realmente necessários para o destino LaTeX somente na execução autorizada. Incorporar estilos, fontes e referências de imagem ao exportar: um SVG isolado que depende do CSS da página ou de uma URL relativa quebrada não é uma figura portátil. O formato de arquivo não comprova vetorialidade, resolução ou atribuição.
