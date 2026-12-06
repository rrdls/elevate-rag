---
name: illustrate-dissertation
description: "Planejar, reutilizar, criar ou integrar figuras e diagramas na dissertação LaTeX deste projeto, mantendo o padrão visual dos slides ENIAC. Use para figuras científicas e ilustrações de domínio, não para criar apresentações."
---

# Figuras da dissertação no padrão ENIAC

Para avais técnicos reservados ao usuário neste projeto, aplicar a [política de aval delegado ao Sol high](../AVAL-DELEGADO.md), preservando critérios, evidências e o registro de revisão por IA.

Preservar a linguagem visual da apresentação em `apresentacoes/eniac-html/` ao produzir figuras para a dissertação. **Reutilizar a mesma arte quando conteúdo e legibilidade permitirem; adaptar sua composição quando necessário; criar outra arte somente quando o conteúdo exigir.** Consistência significa conservar a gramática visual, não copiar uma página de slides inteira nem perpetuar um mecanismo desatualizado.

Esta skill complementa [write-scientific-text](../write-scientific-text/SKILL.md). Ela não substitui a revisão científica de figura, legenda, exemplos, fontes e conexões com o texto. Consultar também [create-html-slides](../create-html-slides/SKILL.md) e sua referência de design quando precisar entender uma composição dos slides; não abrir ou alterar o aplicativo de slides por padrão.

## Escopo e fonte visual

Primeiro distinguir **planejamento/manutenção da skill** de **produção de figuras autorizada**. No primeiro caso, entregar inventário, decisões e especificações, sem gerar imagens, exportar artes ou modificar o LaTeX. Uma autorização vigente para produzir figuras permite executar os passos correspondentes, sem pedir confirmação para escolhas rotineiras.

Ler [a biblioteca visual real](references/visual-library.md) e inspecionar o componente/ativo pertinente e sua imagem de referência. O código atual dos slides e os ativos efetivamente usados têm precedência sobre descrições antigas do piloto. Não deduzir a aparência só de um README, nome de arquivo ou paleta.

**Em caso de dúvida sobre o design, sempre consultar novamente os slides já feitos e as ilustrações geradas anteriormente antes de criar ou adaptar uma figura.** Abrir os exemplos pertinentes em `apresentacoes/eniac-html/`, incluindo os ativos de `public/assets/` e `public/previas-exemplos-kg/`, e comparar visualmente composição, formas, ícones, tipografia, cores, setas e acabamento. Usar essas referências concretas para orientar a solução e manter a identidade visual já estabelecida.

Há duas famílias complementares, e essa distinção é obrigatória:

- **Diagramas, grafos, consultas, vetores e gráficos:** composição precisa e editável, com SVG/HTML/CSS ou ferramenta de gráficos; fundo claro, navy/teal, ícones Lucide e rótulos nativos. Não gerar com IA um fluxograma cheio de texto ou números que podem ser desenhados de forma determinística.
- **Objetos da construção civil:** acabamento editorial semirrealista já aprovado nas torneiras e instalações, com materiais cromados/cerâmicos, luz suave e formas reconhecíveis. Não substituir esse padrão por pictogramas planos. Reutilizar os PNGs originais quando adequados; quando uma nova ilustração raster for necessária, aplicar a skill `imagegen` com os arquivos reais como referência de estilo, inspecionados antes. Manter rótulos, códigos, setas e números em camada editável separada.

## Planejar antes de desenhar

Para cada figura, registrar no planejamento existente: objetivo didático, seção de destino, mecanismo/conceito explicado, público, exemplo e estatuto (execução observada, adaptação de fonte ou exemplo sintético), fonte científica/código, referência visual e escolha entre reuso idêntico, adaptação e criação.

Em uma revisão de capítulo, inventariar as figuras existentes e as lacunas de explicação antes de acrescentar desenhos. Priorizar transformações que o leitor não consegue reconstruir apenas pela prosa; não impor uma figura por seção nem acrescentar ilustração decorativa.

Confrontar o fluxo com a implementação autorizada, incluindo `src/chain_kg`, dados e traces quando materiais; READMEs não comprovam funcionamento. Preparar entrada, estados intermediários, operação e saída, com limites e falhas pertinentes. Em exemplo encadeado, conservar o mesmo identificador e os mesmos valores entre texto, desenho e resultado. Não misturar o exemplo didático da torneira com uma execução observada do tubo 0523.

Em grafos, distinguir relação armazenada, navegação, sequência de execução e inferência; em TBox/ABox, conferir tipos, instâncias e propriedades efetivamente declarados. Não desenhar validações, axiomas, etapas, resultados ou atributos inexistentes para preencher espaço.

## Produção e integração futura

Ler [o procedimento para LaTeX e conferência](references/latex-delivery.md) quando a produção estiver autorizada. Gerar o ativo, preservá-lo na pasta da dissertação e **incluí-lo efetivamente no capítulo correspondente**; produzir apenas um PNG avulso não encerra um pedido de integração.

1. Reusar o componente/ativo original e seus dados; remover a moldura de apresentação, contador e interface. Se o desenho for HTML+SVG, preservar a composição completa ao exportar, não apenas seu primeiro elemento SVG.
2. Ajustar o layout à largura real da página. Se a redução tornar rótulos ilegíveis, reorganizar faixas ou dividir em figuras conectadas, preservando etapas, papéis e convenções; não simplesmente reduzir a fonte ou esconder uma parte do fluxo.
3. Guardar fonte editável e exportação final, com proveniência e parâmetros de reprodução. Priorizar PDF vetorial para diagramas; PNG de resolução suficiente para ilustrações. Um SVG/PDF com imagem embutida continua contendo raster e não pode ser descrito como totalmente vetorial.
4. Incluir o arquivo local por `graphicx`, acrescentar legenda/crédito/remissão científica e compilar durante as alterações, preservando o template UFSC. Não mudar fontes do corpo, capa, pacotes globais ou engine apenas para imitar slides.
5. Rever a figura no PDF final à escala de leitura, sua conexão com os parágrafos e sua correspondência com a fonte. Registrar também hashes dos ativos, não só dos arquivos `.tex`.

## Aceitação e rejeição

Fechar a entrega somente com evidência dos itens aplicáveis:

- **Fidelidade e fonte:** cada nó, aresta, valor, exemplo e crédito foi conferido; origem e estatuto permanecem visíveis; o gate científico atual cobre objeto, legenda e conexões. Rejeitar empréstimo sem atribuição ou simulação apresentada como execução.
- **Consistência visual:** comparação direta com os ativos ENIAC apropriados; mesmas famílias de cor, tipografia, ícone e acabamento do objeto. Rejeitar um tema novo ou a substituição de uma instalação semirrealista por ícone plano.
- **Leitura impressa:** rótulos, unidades, setas e legenda legíveis no tamanho final; sem colisões, recortes ou interpretação dependente apenas de cor. Rejeitar figura que só funciona ampliada na tela.
- **Integração:** fonte editável, ativo final local, inclusão, remissão, compilação e inspeção da página correspondente comprovados. Rejeitar PDF desatualizado, caminho quebrado ou alegação de vetorialidade baseada só na extensão.

Usar os critérios científicos existentes, sobretudo F12/F16, S02 e O01–O07; não criar outra lista editável de aprovação científica. Guardar no registro existente um recibo conciso com origem/reuso, fontes editáveis, exportação, largura, testes e evidência visual. Reutilizar verificações preservadas e reexaminar as partes afetadas e suas dependências, sem reauditar capítulos intactos.

Em pacotes extensos, usar revisão distinta de ciência e composição quando disponível e autorizada; o coordenador integra as fronteiras. Manter o andamento canônico e, com autorização vigente, fazer commit e push por pacote concluído ou checkpoint de rascunho identificado, sem esperar a migração de todas as figuras nem publicar material restrito.
