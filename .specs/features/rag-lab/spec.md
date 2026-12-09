# Laboratório RAG

Aplicação local para preparar uma base de conhecimento, conversar com os documentos e comparar a recuperação lexical, semântica e híbrida para cada pergunta.

## Requisitos e critérios de aceite

| ID | Requisito | Critério de aceite |
| --- | --- | --- |
| LAB-01 | Preparar documentos | Enviar PDF com texto extraível, Markdown ou TXT. Selecionar chunking fixo, recursivo ou estrutural, configurar tamanho e overlap e ver o texto e os limites dos trechos na prévia. Publicar os trechos da prévia nos índices lexical e semântico. |
| LAB-02 | Inspecionar a base | Listar documentos e trechos, informar o estado dos índices e abrir um registro real do Qdrant com ID, texto, origem e metadados, configuração de chunking, dimensão do vetor denso e representação esparsa. Exibir os vetores completos sob demanda. |
| LAB-03 | Conversar com a base | Criar e retomar conversas. Enviar a pergunta e o modo ativo ao backend, consultar a base e gerar uma resposta com OpenRouter. Alterar o modo vale para a próxima pergunta. |
| LAB-04 | Comparar a recuperação | Para cada pergunta, usar a mesma consulta efetiva, a mesma versão da base e os mesmos filtros para os três rankings. Selecionar o contexto pelo ranking escolhido e registrar os três resultados. O híbrido deve fundir as mesmas listas lexical e semântica mostradas no painel. |
| LAB-05 | Conferir contexto e fontes | Mostrar as citações da resposta com acesso ao trecho e sua origem. O botão **Ver rankings** abre as três listas lado a lado com posição, score e destaque do modo escolhido. Identificar separadamente os trechos enviados ao modelo e os citados. Preservar a comparação ao reabrir a conversa ou mudar o modo. |
| LAB-06 | Seguir a identidade do curso | Usar os slides como referência para paleta, tipografia, cartões, destaques e hierarquia. Priorizar leitura no chat e acomodar o comparativo em telas menores. |
| LAB-07 | Explicar vazios e falhas | Diferenciar uma busca concluída sem resultados de um índice indisponível. Exibir a etapa que falhou sem trocar de modalidade silenciosamente. Se o modo ativo não fornecer contexto, mostrar que faltam evidências. Se a geração falhar após a recuperação, preservar os rankings obtidos. |
| LAB-08 | Recuperar pelo MCP | A cada pergunta, a API do chat chama uma única ferramenta MCP de leitura, com a consulta efetiva e o modo escolhido, antes da geração. A ferramenta devolve os três rankings, o contexto selecionado e o estado de cada modalidade. Se a ferramenta estiver indisponível ou retornar dados inválidos, o chat informa a falha de recuperação e oferece nova tentativa. |

## Decisões de partida

- Primeira versão local, para um usuário, com uma base ativa e histórico persistente no disco. O laboratório e seus dados terão diretório e serviços próprios no repositório `rag-tlc-elevate`.
- O híbrido é uma modalidade de consulta sobre os dois índices. Toda publicação do MVP prepara ambos para que as três modalidades sejam comparáveis sobre o mesmo conjunto.
- A chave OpenRouter será injetada localmente no backend na implementação. Ela pode vir do projeto `eqm-code-renato-ramos`. A configuração compartilhável conterá apenas nomes de variáveis e valores de exemplo.
- PDFs digitalizados sem camada de texto exigiriam OCR. O primeiro fluxo prevê extração de PDFs com texto e mensagem específica quando o arquivo requer OCR.
- O contexto será limitado por quantidade de trechos e orçamento de tokens. A profundidade usada para comparar rankings será configurada separadamente da quantidade enviada ao modelo.
- Para perguntas complementares, manter o histórico da conversa e prever uma consulta autônoma a partir da pergunta e do histórico recente. Se houver reescrita, a consulta efetiva fica visível no comparativo e alimenta os três rankings.

## Demonstração que valida o objetivo

Indexar um corpus de exemplo de VPN. Fazer a mesma pergunta com os três modos em execuções sucessivas. Em cada resposta, abrir os rankings, verificar de qual lista veio o contexto e abrir uma fonte citada. Recarregar o app e confirmar que o modo, as evidências e as três listas de cada resposta continuam iguais.
