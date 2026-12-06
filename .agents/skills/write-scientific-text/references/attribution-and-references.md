# Atribuição, citações e referências verificadas

## Política e plano de controle

Esta é uma política operacional exigente desta skill, não uma promessa de detecção universal de plágio nem uma imposição de estilo bibliográfico não consultado. Aplica-se também a introdução, fundamentação, trabalhos relacionados, métodos emprestados, legendas, fórmulas, dados, código e material adaptado.

| Controle | Evidência de aceitação | Rejeição ou pendência |
| --- | --- | --- |
| Público | Perfil, pressupostos e eventuais sobrescritas preservados; F13/D09 confrontados com o leitor real | Perfil alheio, jargão da construção pressuposto, sobrescrita silenciosa |
| Origem integral | F01/F21/O07 e inventário de todas as proposições, inclusive subordinadas, pressupostos e rótulos | Oração omitida, definição de terceiros chamada própria, conteúdo externo escondido como transição |
| Citação por frase externa | Marca visível nesta frase e vínculo de cada proposição às obras realmente usadas | Só citação no fim do parágrafo, crédito herdado da frase anterior, conhecimento comum como dispensa |
| Existência e identidade | Registro primário consultado com título, autoria, ano, identificador e entrada correspondente | DOI plausível ou de outra obra, resposta de busca, referência lembrada pelo modelo |
| Consulta e proveniência | Conteúdo da obra efetivamente aberto, versão, extensão, origem, data e snapshot íntegro | Só metadados, abstract narrado como leitura integral, obra indisponível marcada lida |
| Suporte exato | Trecho literal de evidência, página/seção/tabela e F07/F22 para cada proposição | Fonte real mas sem apoio, apenas metade da frase apoiada, dado de outro estudo ou contexto |
| Forma de empréstimo | Paráfrase fiel e genuína; citação literal delimitada com localizador; tradução identificada quando necessária | Troca de sinônimos, estrutura copiada sem tratamento, tradução que modifica ressalvas |
| Estado da publicação | Versão e avisos examinados em fonte primária, com registro da data e alcance da checagem | Versão corrigida ignorada, retratação usada como fundamento válido, ausência de aviso garantida sem checagem |
| Bibliografia e renderização | D07/D11, chaves e entradas reconciliadas; comandos resolvidos e atribuição legível quando renderização for material | Chave errada, `?`, entrada ausente, detalhes inventados, crédito apagado no PDF |
| Autoria e direitos | D04/F15/O07, reuso e adaptações transparentes; permissões pertinentes examinadas | Trabalho publicado próprio tratado como novo, licença confundida com dispensa de crédito |
| Regressão | Hashes atuais, gate completo, reexame de autoria após toda mudança | Aceitação da versão anterior usada após alteração de fonte, perfil, citação ou redação |

## 1. Origem de cada proposição

Separar fatos e conceitos externos, resultados próprios, método executado próprio, proposta, definição operacional nova, inferência, hipótese, texto organizacional e exemplo sintético. Uma definição conhecida não se torna própria porque foi reescrita. Um método aplicado por nós continua exigindo crédito se foi criado por outros. Inferência própria exige premissas localizadas; premissas externas também precisam de citação, não podem ser escondidas sob o rótulo de inferência.

Cada frase com conteúdo externo terá uma ou mais citações explícitas nessa própria frase. Em frases mistas, atribuir separadamente as parcelas externas e identificar a contribuição própria. Mesma obra pode ser citada em frases consecutivas. Não exigir uma obra fictícia para anunciar a organização da dissertação ou relatar resultados originais: esses enunciados precisam de classificação justificada e, quando factuais, registros próprios. Não usar `NA` em F21 nem marcar external como authorial para escapar do controle.

Quando os autores forem sujeitos da oração, integrar autoria e data em uma citação narrativa compatível com a norma adotada, evitando repetir a mesma autoria em uma chamada parentética ao final. Em LaTeX com o estilo autor-data deste projeto, conferir a renderização de `\citeonline{chave}`; não concatenar nomes escritos manualmente a uma chamada que volta a imprimi-los. Essa integração não dispensa o suporte de cada proposição nem autoriza ampliar um exemplo para uma caracterização geral da literatura.

Se uma norma realmente aplicável proibir citações em um resumo ou título, explicitar o conflito com esta política e pedir resolução antes de declarar o escopo aprovado; não criar uma exceção silenciosa. A habilidade de reconhecer o conceito não dispensa crédito, mesmo quando o público o conhece.

## 2. Verificação bibliográfica independente da leitura

1. Localizar a obra pela identidade, não apenas por semelhança do título. Consultar publicação/editora, registro de DOI, instituição responsável, catálogo bibliográfico ou documentação oficial. Resultados de busca e bibliografias de terceiros são pistas, não confirmação final.
2. Conferir título completo, autoria, ano/versão, venue ou instituição, volume, páginas/número do artigo e identificadores quando pertinentes. Distinguir data online, edição final e preprint. DOI não é obrigatório para obra que não o possui; nunca inventá-lo. Ausência no Crossref não significa inexistência: consultar o registro apropriado ou a instituição/editora.
3. Comparar esses dados com a entrada utilizada no manuscrito. Conflitos exigem reconciliação com a publicação original. Não preencher campos por dedução. Uma obra real com autoria ou título trocados não é referência verificada.
4. Examinar a página da publicação e avisos de correção/retratação ou atualização. Registrar o que foi checado, onde e quando; ausência de aviso naquela consulta não é garantia eterna. Usar a versão corrigida para conteúdo válido. Obra retratada só é admitida no registro com `use: retraction_analysis` para discutir explicitamente a retratação, nunca para conferir validade ao resultado retratado.
5. Registrar metadados primários como fonte `metadata`, com hash, URL HTTPS, `retrieved_at` ISO 8601 com fuso e `authority` (`publisher`, `registry`, `institution`, `library` ou `official_documentation`). Para original primário fornecido localmente, usar caminho/hash do original e `consulted_at`, como nas fontes de conteúdo abaixo. O arquivo precisa reproduzir uma consulta real, não ser redigido pelo modelo para imitar um registro.

`probe_reference.py` consulta apenas um DOI exato no Crossref, com timeout e sem sobrescrever arquivos. Sua saída é `METADATA_RETRIEVED_NOT_APPROVED`, nunca `PASS`. O recibo registra URL/data/hash; registrar a resposta bruta como metadata. Conferir a publicação para campos incompletos, conflitos e avisos. Erros de rede, 404, bloqueio, paywall ou identidade incerta permanecem `UNKNOWN`; não substituir a obra por outra só para liberar o gate. Não enviar texto inédito ou dados privados em consultas: usar somente identificadores/metadados públicos necessários.

## 3. Consulta e confronto com a afirmação

Abrir o texto original autorizado e registrar a versão efetivamente lida. Preservar snapshot fiel dos trechos necessários, com contexto suficiente, localização e proveniência; respeitar direitos e confidencialidade, não copiar integralmente obras protegidas sem autorização. Extração de PDF/OCR é representação de trabalho: conferir tabelas, símbolos, negações, layout e números no original quando materiais. Não inventar paginação se só houver HTML: usar seção, parágrafo ou outro localizador recuperável.

Conferir entidade, relação, população, condições, modalidade, causalidade, medida, unidade, comparador, número e ressalvas de cada proposição. Registrar o trecho exato da fonte de que veio o apoio, distinguindo citação literal no manuscrito de âncora interna de revisão. Uma âncora pode apoiar uma paráfrase, mas o revisor precisa demonstrar a correspondência. `F07/F22` exigem essa análise; existência literal do trecho não prova implicação científica.

Se só o abstract foi lido, registrar `extent: abstract` e limitar o que se pode afirmar ao que ele efetivamente contém; não inventar detalhes do método ou tabelas. Fontes secundárias podem apoiar sínteses próprias delas, mas não fingir leitura dos trabalhos primários que elas citam. Para atribuição indireta necessária, identificar a fonte realmente consultada e a convenção adotada; não preencher o primário como consultado. Conclusões de uma revisão não passam automaticamente por resultados de um estudo específico.

Paráfrase mantém sentido e condições, com construção genuinamente própria e crédito. Não usar um limiar de palavras comuns como certificação de originalidade. Citação literal exige aspas/bloco, fonte e localizador conforme regra aplicável; tradução, cortes e intervenções não podem alterar o conteúdo e devem ser identificados quando necessários. Reuso de textos ou resultados já publicados pelos próprios autores requer transparência; não chamar publicação anterior de evidência original inédita.

### Adequação e concentração das fontes (D13)

Examinar quais proposições, tópicos e partes centrais do argumento dependem de cada obra ou família de evidências. Várias citações da mesma obra continuam sendo uma fonte; vários textos que apenas reproduzem a mesma fonte não são corroboração independente. A regra de citação por frase permanece: variar autores ou reduzir citações não corrige concentração inadequada.

Julgar a adequação pelo tipo e alcance da afirmação. Uma fonte primária competente pode bastar para uma definição institucional, norma identificada, descrição de um catálogo ou resultado de um estudo específico. Justificar esse uso localizado. Já uma alegação ampla de consenso, estado da arte, generalização ou inexistência de alternativas precisa de cobertura compatível com sua amplitude, perspectivas pertinentes e confronto com divergências quando materiais. Se a evidência disponível não permite esse alcance, buscar as fontes necessárias ou restringir a alegação; não declarar aprovação por simples contagem de referências.

Não impor mínimo universal de obras, autores, datas ou citações por parágrafo. Não inserir fontes decorativas para diversificar nomes nem pedir arquivos de que o argumento não necessita. Registrar em D13 os tópicos concentrados, a competência/pertinência das fontes, o alcance autorizado e as necessidades reais de complementação. Qualquer lacuna necessária continua UNKNOWN e entra na fila única de fontes. Metadados, resumos duplicados e revisões dependentes não substituem o confronto com a evidência original.

## 4. Contrato do registro e gate

`sources` continua usando `id`, `path`, `sha256`, `role`. Acrescentar às fontes externas de conteúdo (`evidence`) `reference` (ID da obra), `url`, `retrieved_at`, `version` e `extent` (`full_text`, `abstract`, `excerpt`). URL identifica a origem realmente consultada, não um endereço adivinhado. Evidência fornecida localmente pode usar `original_path` absoluto e `original_sha256` do artefato primário em vez de proveniência remota; conferir identidade e fidelidade do snapshot ao original. `metadata` não pode substituir `evidence`. `bibliography` contém a entrada efetivamente usada no manuscrito; um fragmento pode fornecer essa entrada como arquivo auxiliar autorizado, sem certificar a biblioteca inteira.

Cada fonte externa de conteúdo também exige `identity_check` com `status`, `reason` e `quote`: confrontar cabeçalho/título, autores e versão do material realmente lido com a referência. Preservar no snapshot o trecho identificador original, além da passagem de suporte; não acrescentar uma ficha inventada como se fizesse parte do documento. O gate exige que o título da obra esteja no trecho de identidade; F22 confere a correspondência completa e o tipo do material. Um comunicado que remete a um artigo não é o artigo; um DOI correto não autoriza relabelar o documento lido. Para `abstract`, conferir a identificação do registro que contém o resumo e declarar a extensão limitada.

Cada elemento de `references` tem este formato (valores abaixo são marcadores explicativos, não uma obra real):

```json
{
  "id": "R1",
  "citation_key": "chave-da-obra",
  "identity": {"title": "Título conferido", "author": "Autor conferido", "year": "Ano", "identifier": "DOI ou identificador/endereço real"},
  "entry": {"source": "B1", "quote": "entrada bibliográfica literal"},
  "verification": {"status": "UNKNOWN", "reason": "", "anchor": {"source": "M1", "quote": "metadados primários literais"}},
  "publication_status": {"status": "UNKNOWN", "state": "unknown", "reason": "", "anchor": {"source": "M1", "quote": "registro examinado para versão e avisos"}},
  "consulted_sources": ["E1"]
}
```

`author` identifica a autoria usada na citação; a identidade registra ao menos um autor verificável, mas D11 exige conferir a lista completa da obra e sua formatação. `citation_key` é a chave BibTeX, o número da referência ou o texto autor–ano efetivamente usado, não necessariamente o ID interno R1. `publication_status.state` aceito é `checked_no_notice`, `corrected` ou `retracted` sob a restrição acima. Todos exigem exame documentado da fonte, não só selecionar um estado.

Obra realmente sem data usa `year: s.d.` (ou `n.d.` no contexto correspondente) e `verification.date_state: undated`, com justificativa específica e inspeção do original. Não usar ano de acesso como publicação nem obter um ano do rodapé do site. Nos registros Crossref, o gate confronta os campos estruturados de título, autores, datas e DOI; ocorrência acidental de metadados de outra obra na mesma resposta não aprova a identidade. Normalização de markup e espaços não permite substituir obra, autoria ou ano.

`attribution_reviews` tem um registro por frase, título e objeto:

```json
{
  "unit": "F0001", "unit_sha256": "hash gerado pelo scan", "status": "UNKNOWN", "reason": "",
  "claims": [{
    "id": "C0001",
    "start": 0, "end": 34, "quote": "trecho exato conforme os offsets",
    "origin": "external", "mode": "paraphrase", "status": "UNKNOWN", "reason": "",
    "support": [{"source": "E1", "quote": "passagem literal consultada", "locator": "seção/página/tabela conferida"}],
    "citations": [{"reference": "R1", "quote": "\\cite{chave-da-obra}"}]
  }]
}
```

Offsets são índices de caracteres Unicode relativos à unidade, fim exclusivo; texto e offsets precisam corresponder. Cobrir toda a informação, não só uma oração. O gate exige cobertura dos caracteres alfanuméricos, vínculos e todas as unidades. Isso não determina automaticamente se a decomposição é realmente atômica: F01 e o revisor conferem proposições e pressupostos. Para transições/rótulos sem alegação factual, usar origem `organizational` e modo `label`, justificando a ausência de empréstimo, nunca dispensando uma definição externa.

O `id` da proposição é estável e distinto do identificador de unidade. Cada afirmação externa sem suporte aprovado terá um pedido rastreável em `source_requests`, inclusive quando sua origem é conhecimento prévio do modelo ou só um resumo consultado. Aplicar [o ciclo de rascunho e fontes](draft-source-workflow.md) para obter os arquivos faltantes e retomá-los sem perder pendências. A redação assertiva do rascunho não altera o estado `UNKNOWN` da evidência.

Origens admitidas: `external`, `own_result`, `own_method`, `own_proposal`, `own_definition`, `own_inference`, `hypothesis`, `organizational`, `synthetic_example`. Resultados, execução e inferência próprios exigem suporte localizado; propostas, hipóteses e definições operacionais novas exigem estatuto e motivo claros e não podem esconder fatos externos. Citação literal usa `mode: quotation`, `quotation_delimited: true` e `quotation_locator` após inspeção real da delimitação. Modos restantes são `paraphrase`, `authorial` e `label`.

Cada fonte usada para apoiar uma proposição externa precisa aparecer na citação correspondente; cada citação dessa proposição deve ter suporte relevante próprio. Uma revisão e um estudo com conclusões divergentes não podem ser agrupados como apoio concordante. Citação em outra frase não passa. Uma citação real que não sustenta o trecho continua rejeitada pela análise semântica, mesmo com JSON íntegro. No fragmento, registrar apenas obras usadas nele; no documento, reconciliar toda a bibliografia usada, duplicatas e chaves. Conteúdo científico de objetos e legendas recebe os mesmos controles.

## 5. Evidência, limites e saída

Executar os testes de regressão de perfil, citação ausente, cobertura incompleta, DOI inexistente/incompatível, metadados sem conteúdo, obra real sem suporte, fonte alterada, entrada errada, versão/retratação e empréstimo sem crédito. Testes sintéticos de integridade não são revisões científicas nem consultas reais; a consulta real tem recibo e o exame semântico tem justificativas e âncoras.

O gate verifica estrutura, cobertura registrada, citações locais, correspondência dos campos bibliográficos, integridade das fontes e hashes. Ele não autentica sozinho um snapshot maliciosamente forjado, avalia qualidade por contagem de citações nem prova implicação lógica ou ausência universal de plágio. A consulta primária real, o confronto de significado e a revisão responsável continuam obrigatórios. Se faltar qualquer um, declarar pendência e não aprovar. Relatar o alcance da verificação, não prometer certeza absoluta só porque o programa retornou zero.
