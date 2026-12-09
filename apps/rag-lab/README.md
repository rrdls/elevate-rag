# Laboratório RAG do Elevate

Chat sobre documentos com comparação entre busca lexical (BM25), semântica (cosseno) e híbrida (RRF). A identidade visual segue os slides do curso.

## Rodar localmente

Na pasta `apps/rag-lab`, copie `.env.example` para `.env` se ainda não tiver configurado uma chave. Defina `OPENROUTER_API_KEY` nesse arquivo. Os modelos de geração e de embeddings têm padrões e podem ser configurados separadamente.

```sh
docker compose up -d --build
cd web
npm ci
npm run dev
```

Abra [o laboratório](http://127.0.0.1:4325/). A API usa a porta 8025 e a interface usa a 4325. O Qdrant tem volume próprio e porta local 6335 para inspeção. O MCP usa `http://mcp:8026/mcp` dentro da rede do Compose.

## Demonstração em aula

1. Abra **Base de conhecimento → Ingestão** e escolha [vpn.md](examples/vpn.md). Gere a prévia com estratégia estrutural e publique.
2. Em **Registros**, abra um trecho para visualizar o texto, a origem e os vetores armazenados. O índice híbrido é a combinação dos resultados dos dois índices na consulta.
3. Crie uma conversa e pergunte **Como corrigir o erro VPN-403 ao conectar de casa?**.
4. Abra **Ver rankings**. Troque o modo no chat e repita a pergunta para ver qual ranking passa a alimentar a resposta. Os modos e os rankings anteriores ficam no histórico.
5. Clique em uma fonte para ler o trecho citado. No painel, o selo de contexto identifica os trechos enviados ao modelo.

Para uma demonstração mais longa, use o [Manual interno da Aurora](examples/manual-corporativo-aurora.md). Ele inclui códigos de acesso, regras por país e versões históricas.

O upload processa PDF com texto, Markdown e TXT. A estratégia Estrutural corta Markdown pelos títulos das seções e subseções. Fixo e Recursivo usam tamanho e overlap em caracteres. Cada publicação ativa uma nova versão completa da base. Publicar outra prévia com o mesmo nome substitui o documento na versão nova. As prévias e conversas ficam no SQLite em `.runtime/`, e os pontos ficam no volume do Qdrant.

O SQLite preserva a conversa inteira. Para cada chamada ao modelo, o chat envia as perguntas e respostas que cabem no orçamento de 16 mil tokens de histórico, priorizando os turnos mais recentes. A consulta ao MCP pode ser reescrita a partir desse histórico.

## MCP

A API chama `retrieve_evidence` uma vez por pergunta. A ferramenta recebe `query`, `mode` (`lexical`, `semantic` ou `hybrid`) e `top_k` (1 a 50, padrão 12). Ela aplica o limite aos três rankings e devolve seus estados e o contexto selecionado. O contexto continua limitado a cinco trechos e ao orçamento de tokens. A API chama o modelo em seguida e valida os IDs das fontes citadas.

Para inspecionar o serviço local, use `docker compose logs -f mcp`. O SDK Python acessa o endpoint com transporte Streamable HTTP. Em outro contêiner na rede do Compose, use a URL `http://mcp:8026/mcp`.

```sh
docker compose exec -T api python - <<'PY'
import asyncio
from rag_lab.api import call_mcp

result = asyncio.run(call_mcp("Como corrigir o erro VPN-403?", "hybrid"))
print(result.model_dump_json(indent=2))
PY
```

A publicação envia os textos dos trechos ao OpenRouter para criar embeddings. Cada pergunta é enviada para embedding de consulta, e o modelo de chat recebe os trechos selecionados. Use documentos que possam ser processados pelo provedor.
