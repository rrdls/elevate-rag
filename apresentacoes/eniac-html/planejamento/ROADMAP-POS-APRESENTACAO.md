# Roadmap após a versão completa

**Reconciliação em 18/10/2026:** este é o planejamento histórico. Após nova autorização do autor, a versão ENIAC separada e os PDFs por script foram concluídos e conferidos; os antigos “aguardar” abaixo não são o estado atual. A fila vigente e os pedidos adiados estão em [ANDAMENTO.md](../ANDAMENTO.md), com distinção entre concluído, pendente e limites de validação. A duração efetiva da fala continua sujeita a ensaio.

Pedido do usuário registrado em 18/10/2026. **Executar depois de concluir o objetivo atual da apresentação**, como etapa separada. Não interromper a revisão em andamento nem declarar este pedido concluído porque já existe um PDF diagnóstico.

A versão atual é a **completa, sem restrição de duração**, para estudo e aproveitamento posterior na dissertação. Preservá-la integralmente. Após sua conclusão, permanece a entrega separada de PDF definitivo já solicitada. **Atualização expressa do autor em 18/10/2026: a compacta foi retirada da sequência automática; não planejar nem implementá-la nesta execução. Aguardar nova conversa depois de concluir o objetivo atual.** O registro abaixo conserva a ideia anterior, não uma tarefa autorizada a iniciar.

## Entrega posterior 1 — PDF definitivo do modo Apresentar

## Resultado solicitado

Gerar por script local um PDF da versão final da apresentação HTML, preservando a composição e a qualidade do modo **Apresentar**. O usuário não deve precisar usar manualmente a impressão do navegador ou configurar dependências/modelo para essa operação.

## Plano de execução posterior

1. Congelar a versão final HTML, roteiro, fontes, imagens e dados. Registrar os hashes que identificam exatamente a versão exportada.
2. Inspecionar e aproveitar o exportador existente (`scripts/export-pdf.mjs`, comando `npm run export`), corrigindo ou ampliando somente o necessário. Não criar outro exportador concorrente nem considerar o script atual aprovado para esta entrega sem teste.
3. Gerar o PDF widescreen com uma página por slide, sem controles/notas/interface. Preservar texto e diagramas vetoriais nativos, fontes efetivamente embutidas, imagens originais e cores; não substituir cada página por screenshot de baixa qualidade.
4. Conferir **todas** as páginas contra a mesma versão do modo Apresentar: composição, quebras, margens, legendas, arestas, símbolos matemáticos, logos, retrato, cores e legibilidade. Rasterizar o PDF em resolução adequada para inspeção e comparar as identidades/medidas pertinentes. Não confundir texto extraível com pintura correta nem tolerância geométrica com equivalência pixel a pixel.
5. Corrigir cortes, colisões, fallback, glifos ausentes, páginas extras/brancas ou diferenças materiais de layout e repetir exportação/conferência. Não diminuir fontes ou apagar conteúdo necessário para fazer um teste passar.
6. Entregar PDF definitivo, script/comando reproduzível, instruções mínimas e recibo da versão/qualidade verificada. Expor qualquer limitação real antes de chamar a entrega de final. Commit e push seletivos com remoto verificado, conforme autorização vigente.

## Critérios de encerramento

- Exportação executada de ponta a ponta por script, sem etapas manuais ocultas.
- Contagem, ordem e proporção coincidem com a apresentação final.
- Nenhuma página com bug material de renderização, interface indevida ou conteúdo ausente.
- Fonte/imagem/diagrama preservados na função e qualidade previstas, com evidência de todas as páginas.
- Comparação com o modo Apresentar concluída e diferenças materiais resolvidas; não alegar identidade visual absoluta sem medição que a demonstre.
- Artefatos finais e evidências vinculados à mesma versão e salvos no remoto.

Os PDFs gerados durante a revisão atual continuam diagnósticos e não encerram automaticamente este objetivo posterior.

## Ideia para conversa futura — versão ENIAC: 12 minutos de fala + 3 de perguntas

**FORA DA SEQUÊNCIA — AGUARDAR NOVA CONVERSA.** O pedido anterior de planejar e executar automaticamente depois da completa foi retirado pelo autor em 18/10/2026. Os detalhes seguintes são apenas memória do que foi discutido, para retomada se ele solicitar. Não criar página, roteiro, slides ou PDF compactos agora nem iniciar automaticamente ao terminar a completa.

### Preservação e acesso

- Manter a apresentação completa acessível por seu próprio endereço, com roteiro, referências, ilustrações e PDF preservados. Ela continuará útil para a dissertação.
- Criar uma versão compacta com **outro endereço web**, identificada claramente como ENIAC — 12 minutos. Decidir a rota/página e a separação dos dados ao iniciar a implementação, reaproveitando componentes e o design aprovado sem acoplar as duas sequências.
- Gerar roteiro de fala e PDF próprios, com nomes diferentes dos completos. Alterações de duração na compacta não podem modificar os dados, roteiro, ordem ou arquivos exportados da completa.
- Manter **as quatro telas de referências, a capa inicial e a capa repetida antes das referências**, no padrão final da versão completa. São material de identificação/consulta: não consumir o roteiro com leitura da bibliografia ou repetição da apresentação ao retornar à capa. Não excluir esses slides só para atingir uma contagem menor.

### Primeiro passo obrigatório — matriz de decisão por slide

Antes de editar, percorrer a versão completa final e salvar um Markdown com **todos os slides**, registrando para cada um:

| Campo | Decisão necessária |
| --- | --- |
| Origem | ID, título e versão/hash da tela completa |
| Ação | Manter inalterado, condensar, mesclar ou retirar da sequência oral |
| Destino | Slide(s) da compacta e remissão à versão completa quando for apoio |
| Conteúdo essencial | Mensagem, conceito, número, ressalva e ilustração que não podem se perder |
| Mesclagem/retirada | Justificativa e onde fica a informação útil, sem ocultar lacunas |
| Fala | Tempo previsto, transição e preparação dos conceitos do próximo slide |
| Fontes | Créditos/citações que precisam permanecer legíveis e referências correspondentes |

Não cortar primeiro e justificar depois. Uma tela retirada da fala permanece preservada na versão completa. Mesclar não significa amontoar textos ou encolher diagramas/fontes.

### Planejamento e execução

1. Construir o arco oral a partir da matriz: contexto de orçamento/projeto, problema da identificação dos serviços, exemplo civil acessível, representação/ontologia e grafo SINAPI com destaque, funcionamento da proposta e do comparador, avaliação, evidências centrais, limitações e contribuição final. Definir quanto detalhe é indispensável para entender o artigo; o restante fica disponível na versão completa.
2. Orçar **12 minutos para toda a exposição**, incluindo a abertura, apresentação pessoal se mantida, transições e encerramento. Os **3 minutos de perguntas são separados**, não tempo extra de fala. Capa repetida e referências ficam disponíveis sem narrativa obrigatória. Não sacrificar definições e ressalvas materiais para caber no tempo.
3. Definir sequência e fala antes da composição; identificar quais telas/ilustrações podem ser reaproveitadas literalmente e quais exigem fusão/redesenho. Preservar o vocabulário visual aprovado e os exemplos que tornam o domínio compreensível ao público de Computação.
4. Implementar a versão separada; manter a versão completa intacta. Conferir texto, fala, números, fontes, termos e conexões com as skills `create-html-slides` e `write-scientific-text`. Revalidar o contexto das telas reaproveitadas: uma definição retirada pode tornar opaco um slide antes claro.
5. Ensaiar o roteiro em voz alta com o autor quando disponível; até lá, registrar a estimativa como estimativa, não como duração comprovada. Ajustar a matriz, as transições e a fala para comportar pausas e explicações, sem contabilizar a leitura das referências.
6. Verificar as duas URLs, navegação, isolamento entre versões, recursos locais, legibilidade e PDF da compacta. Demonstrar por hashes/diff que a completa não foi alterada pela compactação. Conferir todas as telas/páginas e o QR/link do repositório quando reaproveitados.
7. Entregar endereço e PDF compactos, roteiro estudável com tempos por bloco, matriz completa→compacta e limites reais da validação temporal. Salvar por pacotes com commit/push e remoto verificado.

### Critérios de encerramento da compacta

- Versão completa preservada e acessível; compacta em endereço distinto, com roteiro/PDF próprios.
- Todas as decisões de manter, mesclar ou retirar rastreadas; nenhuma informação útil simplesmente perdida da base completa.
- Contexto, problema, representação SINAPI, método, comparação, evidências e limites compreensíveis sem depender de conhecimento privado ou de leitura prévia do artigo.
- Ilustrações essenciais preservadas ou reconstruídas com a mesma clareza; nenhuma mesclagem resolve espaço por fonte ilegível.
- Referências e duas capas conservadas, conforme pedido, sem obrigação de gastar tempo narrando-as.
- Exposição planejada para 12 minutos, perguntas reservadas em 3 minutos; duração efetivamente ensaiada distinguida de estimativa.
- Revisões e verificações da versão compacta executadas, pendências expostas e artefatos salvos no remoto.
