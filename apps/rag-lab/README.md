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

### Prática do módulo 3 com um único manual

1. Abra **Ingestão** e use o [PDF do manual Aurora](examples/manual-corporativo-aurora.pdf). Gere a prévia com **Texto corrido** e depois com **Layout e tabelas**. Compare a tabela de reembolso em **Extraído**, **Preparado** e **Blocos**. Ative a limpeza para ver as margens repetidas removidas. O PDF de demonstração tem camada de texto.
2. Abra o [mesmo manual em Markdown](examples/manual-corporativo-aurora.md). Preencha o ID na fonte se quiser reutilizar uma identidade mesmo ao trocar o nome do arquivo. Gere a prévia e abra **Metadados**. País, revisão e datas declarados nas seções sobrepõem os campos herdados do documento. A anotação `<!-- rag: {"country":"BR","revision":"v3","valid_from":"2026-07-01"} -->` fica logo depois do título e não entra no texto indexado.
3. Publique o Markdown e, no chat, pergunte **Qual era o limite de equipamentos no Brasil em 2024?**. Compare a evidência antes e depois de definir **País → Brasil** e **Vigente em → 15/06/2024**. **Ver rankings** mostra os filtros usados. A filtragem por data inclui registros com vigência declarada e aplica-se aos três rankings.
4. Em **Documentos**, use **Reindexar** e gere uma prévia com a mesma configuração. A publicação informa quando o arquivo já está ativo e mantém a versão. Em seguida, altere apenas a estratégia ou envie o mesmo arquivo com uma alteração intencional, preservando o ID na fonte ou o nome. Compare **Antes** e **Depois** em **Versões da base**. **Retirar da base** publica uma nova versão sem o documento e preserva o histórico.
5. Gere uma prévia do Markdown com a estratégia **Semântico**. Em **Chunks → Fronteiras semânticas**, procure **Notas de operação da equipe** e compare o cosseno entre os parágrafos e a decisão de corte. A prévia semântica usa embeddings reais do OpenRouter. As tabelas detectadas no modo de layout preservam a associação de cada linha com seus cabeçalhos.

O upload processa PDF, Markdown e TXT. PDFs digitalizados precisam da opção OCR no Docling. A estratégia Estrutural corta pelos títulos das seções e subseções. Fixo e Recursivo usam tamanho e overlap em caracteres. Uma publicação diferente ativa uma nova versão da base. Publicar outra prévia com o mesmo ID na fonte ou, quando ele estiver ausente, o mesmo nome substitui o documento. As prévias e conversas ficam no SQLite em `.runtime/`, e os pontos ficam no volume do Qdrant.

**Limpar base** remove as coleções do laboratório do Qdrant, inclusive as de versões anteriores. A ação preserva o histórico de publicação, os originais e as conversas no SQLite.

### Comparar extrações do Docling

Na pasta `apps/rag-lab`, inicie o serviço local com `docker compose --profile docling up -d --build`. A primeira execução baixa a imagem CPU. A variável `RAG_DOCLING_URL` permite apontar a API para outra instalação local do Docling Serve.

1. Use o [PDF textual da Aurora](examples/manual-corporativo-aurora.pdf), selecione **Docling** em **Parsing do PDF** e gere a prévia com **Reconhecer tabelas** ligado. Com esse parser, a estratégia **Estrutural** também fica disponível para PDF. A prévia e as fontes do chat mostram as páginas dos trechos.
2. Em **Comparar extrações**, escolha a página 3 e alterne **Reconhecimento de tabelas**. Compare o Markdown e as tabelas da referência e da alternativa. Você também pode comparar os modos Rápido e Preciso. O tempo exibido corresponde à conversão do PDF inteiro.
3. Para demonstrar OCR, use a [página 3 digitalizada](examples/manual-corporativo-aurora-p3-digitalizado.pdf). Gere uma prévia com **OCR** desligado e compare com **Alternar OCR**. Para publicar a extração alternativa, aplique a configuração desejada no formulário e gere uma nova prévia.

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
