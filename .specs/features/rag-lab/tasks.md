# Implementação do laboratório RAG

Plano de execução em três etapas. Os critérios da [especificação](spec.md) e o [design](design.md) servem de referência para os testes.
 A validação desta entrega é manual, conforme solicitado. As verificações da tabela são roteiros de inspeção e demonstração.

| Trabalho | Depende de | Verificação |
| --- | --- | --- |
| **1. Base e ingestão** | | |
| T1. Estruturar o app, Compose do Qdrant, configuração local e endpoint de saúde. | — | O laboratório sobe de forma independente. A API diferencia configuração ausente e indisponibilidade do Qdrant. |
| T2. Implementar parsing e prévia de chunking para PDF textual, Markdown e TXT. | T1 | Teste de formatos, limites, overlap e PDF sem texto. O trecho na prévia corresponde ao texto e à origem extraídos. |
| T3. Implementar publicação e versionamento dos pontos no Qdrant. | T2 | Teste com Qdrant real e embeddings de teste. Publicação incompleta preserva a base anterior. Retry não duplica. |
| T4. Implementar página de base e inspeção do registro real. | T3 | Teste de navegador cobre upload, prévia, publicação e abertura de texto, origem, metadados e vetores. LAB-01, LAB-02 e LAB-06. |
| **2. Recuperação e chat** | | |
| T5. Implementar as duas buscas e a fusão RRF sobre as listas retornadas. | T3 | Testes de integração e unitários cobrem cosseno, termos e códigos, fórmulas e empates do RRF e ausência de resultados. |
| T6. Implementar persistência de conversa e execução por pergunta. | T1 | Teste API/SQLite verifica gravação e leitura do histórico com o modo usado em cada execução. |
| T6b. Publicar a ferramenta `retrieve_evidence` no servidor MCP local. | T5 | Teste pelo cliente MCP lista uma ferramenta e chama os três modos. Valida os rankings e o contexto devolvidos, a indisponibilidade parcial e o erro de argumentos inválidos. LAB-04, LAB-07 e LAB-08. |
| T7. Ligar a API do chat ao MCP e ao OpenRouter, com validação de fontes. | T6, T6b | A matriz dos três modos verifica uma chamada MCP por pergunta antes da geração, os três rankings, o contexto exato enviado e as citações válidas. Testar falhas separadamente no MCP e no provedor. LAB-03, LAB-04, LAB-07 e LAB-08. |
| **3. Comparação e validação de ponta a ponta** | | |
| T8. Implementar chat, seletor de modo e fontes clicáveis. | T7 | Teste de navegador troca modalidade entre perguntas e abre o trecho citado. LAB-03, LAB-05 e LAB-06. |
| T9. Implementar o painel de rankings de uma resposta. | T8 | Teste de navegador verifica as três listas, scores, marcações, estado parcial, persistência após recarga e visualização estreita. LAB-04 a LAB-07. |
| T10. Validar o fluxo completo e documentar como rodar. | T4, T9 | Executar manualmente o roteiro VPN com Qdrant, MCP e OpenRouter reais. Revisar no navegador base, chat, painel e fontes, e documentar como chamar a ferramenta pelo cliente MCP. |
