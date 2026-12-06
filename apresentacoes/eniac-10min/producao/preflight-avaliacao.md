# Preflight científico — slides 8–11

Escopo: leitura preliminar de `slides-v1.json`, SHA-256 `fb547f3acd64d6adc2e818fdbf6acfe26b8315835f8835290b5f853dfcff0e13`, com o roteiro-fonte de hash `2a138b9fb0db2edc02e3414e6fbbc2f87f4e6fba79f56609451566edaca383ca`. Aplicada a skill local de escrita científica. Não é gate do texto nativo futuro nem aprovação de figuras ainda não produzidas. Sem edição de fonte, aplicativo, dados, gráficos ou Git.

## Resultado da leitura

Não encontrei divergência factual nos números ou nas condições dos slides 8–11. O slide 8 distingue 354 descrições avaliadas de 3.174 serviços no catálogo; os seis pares do slide 9 mantêm modelo e limite de candidatos comuns; o slide 10 associa a razão de tokens 2,64 à mesma condição Gemini com k = 15. A conclusão não acrescenta resultado novo. Afiliações do fecho correspondem às confirmadas pelo autor.

Há um ajuste semântico pequeno recomendado no slide 8: substituir **“fusão das posições” por “fusão por posições”**. A documentação consultada calcula contribuições a partir dos postos e soma essas contribuições; não soma diretamente os números dos postos. O roteiro já explica corretamente essa operação. O futuro diagrama não deve transformá-la em uma média ou soma direta das posições. Não é necessário inserir uma fórmula na tela.

As três marcas bibliográficas do comparador estão na mesma frase e correspondem às três operações. Se a geração nativa separar a frase em caixas, manter o crédito da operação em sua própria caixa: Qwen3-Embedding na comparação vetorial, FastEmbed 0.8.0 na ponderação lexical e Qdrant na fusão por postos. Não tratar a documentação da versão consultada como prova do ambiente histórico integral.

## Conferência sem nova recontagem experimental

Foram reconferidos os hashes do artigo, C6, C7, referência anotada e parecer numérico anterior. Correspondem às versões já examinadas:

| Material | SHA-256 |
| --- | --- |
| Artigo atual | `fa2074767cfc51e895caa0bf47835b6d1960fdc26269b464f4f4a9e71629e77d` |
| C6: avaliação | `3947b887444d753c7beefae2430dfd317c09d83f850fdcff2e3a2b812a7b5672` |
| C7: resultados | `540a1baf6e345ee4fdf36edae38b9de95a9c734d1cc3c9a2b2e6081ee05dcaa9` |
| Referência anotada | `acb6a34214d3e1fa6ef04b84f839fd30991219c3c0b68787e8be743465cb5c37` |
| Parecer numérico ENIAC | `21d9e3adc8898de95570aab5825d6c057ba84a6050a908772e24d42fc7fcbd75` |

A leitura de C7 reconfirmou a tabela de consumo: Gemini com k = 15 tem médias de 19.422,92 e 7.367,45 tokens por descrição, com razão publicada de 2,64 calculada antes do arredondamento das médias. A tabela 1 do artigo foi confrontada diretamente com os doze percentuais propostos para o gráfico.

Para verificar a pertinência da recontagem existente, foi executada **somente a verificação de identidade dos arquivos**, sem recalcular acertos, executar avaliador ou ler campos para produzir novas métricas. O inventário dos 4.248 arquivos continua com hash `ffc69eb72708b832b55e40993ea470fc8ee01799d8d08fb326757fd36cc7802e`; os doze resumos preservados correspondem aos hashes de `recontagem-quantitativa-v5.json`. As onze entradas/códigos do recibo de invariantes também permanecem idênticas. Assim, reutiliza-se a análise anterior dos mesmos materiais, não se simula uma nova avaliação.

## Alvo exato do gráfico SVG

Valores de Hit@3, em porcentagem, com N = 354 em cada condição e até três códigos finais. São seis pares entre métodos, não seis repetições independentes.

| Modelo | k | Proposta com grafo | Comparador híbrido |
| --- | ---: | ---: | ---: |
| GPT-5.4 nano | 5 | 86,72 | 61,86 |
| GPT-5.4 nano | 10 | 87,85 | 71,47 |
| GPT-5.4 nano | 15 | 87,85 | 77,12 |
| Gemini 3.1 Flash Lite | 5 | 95,20 | 62,43 |
| Gemini 3.1 Flash Lite | 10 | 96,33 | 72,60 |
| Gemini 3.1 Flash Lite | 15 | 96,61 | 82,49 |

Condição destacada: **Gemini 3.1 Flash Lite, k = 15**. Contagens: 342/354 contra 292/354; diferença de 14,12 pontos percentuais. O valor 96,61% não deve parecer válido para todas as configurações. A razão 2,64× do slide seguinte usa essa mesma condição, não Gemini com k = 5.

## Conferências necessárias depois da composição

- Gráfico: dois painéis ou outra disposição única com os seis pares completos; ambos os eixos começam em zero e terminam em cem. Para barras, usar comprimento proporcional ao percentual sobre a mesma largura útil. Conferir os doze rótulos e as séries, não apenas a manchete.
- Legenda: proposta/grafo em teal e comparador/híbrido em azul, se essa for a decisão aplicada; os rótulos devem permitir reconhecer as séries sem depender só da cor. Modelo e k permanecem associados ao par correto.
- Não colocar um sinal de significância, intervalo ou seta causal não calculados. “Maior” descreve Hit@3 agregado, não cada entrada individual, todas as saídas corretas ou eficácia comprovada de um componente isolado.
- Asset: fornecer o gráfico determinístico para uso efetivo na página; não aceitar que a geração nativa redesenhe números e geometria apenas por aproximação. Confrontar o SVG original com o slide rasterizado final: um asset correto não aprova uma reprodução alterada.
- Slide 8: a entrada é a mesma descrição nas duas pistas; k limita candidatos, até três limita saídas. O catálogo de 3.174 serviços não deve aparecer como denominador ou número de casos. O miniexemplo de Hit@3 deve admitir acerto com um código aceitável e outros inadequados, sem selos de correção integral.
- Slide 10: o 2,64× precisa conservar “tokens médios atribuídos por descrição: proposta / híbrido”, Gemini k = 15 e N = 354. Não desenhar dinheiro, relógio ou 2,64 chamadas. O consumo atribuído por configuração não é soma física das variantes com prefixo compartilhado.
- Limites e fecho: manter avaliação positiva e duas classes, anotação assistida sem segundo anotador independente documentado e ausência de avaliação de rejeição. “Duas classes” não significa que o catálogo contenha só água e esgoto; a enumeração do domínio permanece exemplificativa. Nenhum nome interno do código deve reaparecer no cabeçalho ou no fecho.

Próxima revisão: congelar o texto e os objetos efetivamente produzidos no projeto nativo; comparar com estas condições e o roteiro e então integrar o exame científico e visual. Este preflight não substitui essa etapa.
