# Design do laboratório RAG

## Interface

O menu lateral reúne **Nova conversa**, conversas recentes e **Base de conhecimento**. O chat ocupa o centro, com área de leitura, campo de pergunta fixo no rodapé e seletor **Lexical | Semântica | Híbrida** junto ao envio. Cada resposta mostra a modalidade executada, as fontes e **Ver rankings**.

O comparativo abre em um painel largo. Colunas **Lexical · BM25**, **Semântica · Cosseno** e **Híbrida · RRF** usam a mesma hierarquia visual. Cada linha mostra posição, ID, origem, trecho e score da própria métrica. A coluna ativa recebe destaque em verde-petróleo. Se um trecho se repetir entre colunas, o ID e os selos **Enviado ao modelo** e **Citado** permitem acompanhá-lo. Em telas estreitas, usar abas com os mesmos detalhes e indicação da modalidade ativa.

Em **Base de conhecimento**, organizar a página em **Documentos**, **Ingestão** e **Registros**. A ingestão mostra **Arquivo → Configurar chunks → Prévia → Publicar**. O inspetor apresenta primeiro o texto e a origem e expande os dados de indexação sob demanda.

Adaptar a [identidade dos slides](../../../apresentacoes/rag-elevate-completo/src/styles.css) para a web. Usar Inter, navy `#0F172A`, verde-petróleo `#0F766E`, superfícies claras e cartões com borda sutil. Usar monoespaçada para scores, vetores e IDs. Interações e layout de conversa seguem convenções familiares, com identidade própria do Elevate. React, TypeScript e Vite são a base da interface. Radix Primitives pode fornecer componentes de interação com estilos próprios. [Radix Primitives](https://www.radix-ui.com/primitives)

## Arquitetura

| Parte | Proposta |
| --- | --- |
| Projeto | `apps/rag-lab/` com frontend React, backend FastAPI em Python, serviço MCP em Python e um Qdrant próprio. Subir o MCP e o Qdrant pelo Docker Compose e usar portas que possam coexistir com o outro laboratório. |
| Ingestão | Parser de texto por formato, chunking fixo, recursivo com LangChain e estrutural por seções/blocos quando disponíveis. Preservar página ou seção, posição e offsets quando o parser os fornecer. Usar a prévia salva como entrada da publicação. |
| Qdrant | Um ponto por trecho, com vetor denso e representação esparsa nomeados, associados ao texto e aos metadados. Busca semântica por cosseno e lexical por BM25. Validar a análise em português, incluindo acentos e identificadores como `VPN-403`, com a versão real do Qdrant no Compose. [Busca esparsa no Qdrant](https://qdrant.tech/documentation/search/text-search/sparse-vector-search/) |
| OpenRouter | `ChatOpenRouter` de LangChain para geração e endpoint de embeddings para o índice denso. Modelos configuráveis. Registrar o modelo e a dimensão usados pela base e reindexar ao mudar de espaço vetorial. Manter segredos no backend. [LangChain](https://reference.langchain.com/python/langchain-openrouter/chat_models/ChatOpenRouter) · [OpenRouter](https://openrouter.ai/docs/api/api-reference/embeddings/create-embeddings) |
| Persistência | Qdrant para pontos pesquisáveis. SQLite para catálogo, versões de ingestão, conversas e os resultados de cada execução. Guardar junto da resposta uma cópia dos identificadores, trechos exibidos, scores, modo e citações, para que o histórico continue legível após reindexação. |
| MCP | O backend FastAPI é o cliente de um servidor MCP em Python, por Streamable HTTP local. O servidor expõe uma única ferramenta de leitura, `retrieve_evidence`, que executa a recuperação no Qdrant e devolve o resultado estruturado. A API do chat chama a ferramenta explicitamente a cada pergunta. [SDK MCP para Python](https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/client/transports.md) |

## Contrato da ferramenta MCP

- **Entrada:** consulta efetiva e modo ativo (`lexical`, `semantic` ou `hybrid`). A ferramenta fixa a versão ativa da base uma vez por chamada e aplica os limites de recuperação e de contexto definidos no servidor.
- **Saída:** consulta efetiva, versão da base, modo ativo, os três rankings com ID, posição, score, texto e origem, estado de cada modalidade e contexto selecionado com IDs dos trechos. Um ranking vazio bem-sucedido tem estado diferente de um ranking indisponível.
- **Responsabilidades:** o MCP consulta o Qdrant e seleciona o contexto. O backend usa esse contexto para gerar a resposta via OpenRouter, valida as citações e grava o histórico. Ingestão e inspeção da base continuam na API de administração.

## Execução de uma pergunta

1. O backend fixa o modo e a consulta efetiva, então chama `retrieve_evidence` pelo MCP.
2. A ferramenta fixa a versão da base, calcula o embedding da consulta uma vez e executa BM25 e cosseno no Qdrant. Forma o híbrido com RRF em Python a partir das duas listas retornadas, com desempate por ID. Assim, o comparativo mostra exatamente os dados de entrada da fusão. [Fusão por rankings](https://qdrant.tech/documentation/search/hybrid-queries/)
3. A ferramenta seleciona os trechos do ranking ativo até o orçamento e devolve as listas e o contexto. O backend monta a chamada ao OpenRouter com os IDs dos trechos, valida as citações e registra quais trechos foram enviados e citados.
4. O backend grava a execução e mostra a resposta. MCP indisponível, resultado inválido ou falha no modo ativo interrompem a geração e permitem tentar novamente. Uma falha num ramo auxiliar deixa esse ranking e a fusão dependente indisponíveis. Se o modo ativo estiver disponível, a resposta segue com a comparação parcial sinalizada.

Durante uma nova publicação, preparar a versão candidata antes de ativá-la e manter a versão anterior pesquisável em caso de falha. A troca ocorre entre consultas. Repetir a publicação da mesma prévia deve reaproveitar a tentativa pendente ou a versão concluída, evitando duplicatas.

## Reuso

O código da aplicação começa neste repositório. Usar como referência os parsers, estratégias de chunking e adaptadores de `rag-mcp-elevate/docs/rag2/practice/rag2_lab`. Qualquer trecho reaproveitado fica dentro do novo projeto e passa pelos mesmos testes. Usar um corpus VPN fictício para desenvolvimento e demonstração.
