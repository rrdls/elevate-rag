# Baseline: da busca híbrida à seleção

```text
Indexação offline
Serviços do grafo (Descrição e metadados) → Representações (Densa + esparsa) → Índice Qdrant (Vetores e metadados)
Consulta da descrição
Descrição → {Busca densa (Vetores do texto) || Busca lexical (Termos e pesos)} → Fusão RRF (Posições nas listas) → Candidatos (Deduplicar · até k) → Seleção LLM (Até K = 3) → Conferir códigos → Serviços SINAPI
Índice Qdrant ⇢ Dados do índice ⇢ {Busca densa || Busca lexical}
Pertencimento à lista não certifica compatibilidade técnica.
Esquema da implementação do comparador · RRF: [Cormack et al., 2009].
```

O baseline usa os serviços do mesmo recorte, mas produz os candidatos por busca textual. Na preparação offline, as descrições dos serviços recebem representações densa e esparsa, e o índice conserva também os metadados para a seleção. Na consulta, a descrição percorre duas buscas em paralelo: uma usa os vetores do texto e a outra usa termos e pesos. A fusão por posições recíprocas, ou RRF, combina as posições dos itens nas listas [Cormack et al., 2009]. A implementação deduplica por código e limita os candidatos a k; o modelo recebe a descrição, os candidatos e seus metadados, com pedido de até K igual a três serviços. Depois da resposta, o baseline elimina códigos ausentes da lista e duplicados, preservando as descrições dos candidatos. Essa conferência verifica pertencimento à lista, não demonstra que a seleção é tecnicamente adequada. A seguir, detalhamos a indexação, as duas representações e a fusão.

