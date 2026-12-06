# Atribuição e suporte material — telas 23–45, snapshot v6

Parecer parcial, **não aprovação integral**. Nenhuma edição de slides, roteiro, dados, código de pesquisa ou registros canônicos foi feita. O JSON associado contém as unidades, offsets, textos literais, proposições, fontes e razões localizadas.

## Resultado

Foram examinadas **813 unidades**: 138 títulos, 652 frases/fragmentos e 23 objetos. Nas790 unidades F/H, o ledger tem **781 PASS, 3 FAIL e 6 UNKNOWN**, exclusivamente para origem/atribuição/suporte no escopo declarado. Nenhum NA foi usado para substituir pendência. Os estados dos objetos (18 PASS, 2 FAIL, 3 UNKNOWN) resumem a proveniência de seu material; não aprovam critérios visuais nem outros critérios O*.

Dois reparos editoriais mínimos:

1. **Tela 28 — F0567:** `{ 89714, 89800, 89848 }` usa identificadores reais do caderno CAIXA. O agrupamento é didático, mas os códigos não são inventados. Acrescentar **[CAIXA, 2023]** à caption local, conservando “Alternativas do exemplo; não regra para toda entrada”. A bibliografia 42 e a citação22 não substituem esse crédito local. Os cabeçalhos dos três serviços foram reabertos (89714,p.20;89800,p.88;89848,p.138). A disponibilidade remota/avisos CAIXA continuaUNKNOWN.
2. **Tela 31 — H0182 e F0643:** o título “Precisão, revocação e F1 medem conjuntos de decisões” enuncia uma propriedade científica sem crédito na própria frase. As definições no corpo e na fala já citamManning: **não** precisam de citação extra. Reparo simples: título e repetição acessível **“Como avaliamos os conjuntos de decisões”**, anunciando a aplicação do estudo sem assumir autoria da definição externa.

### Fórmulas: crédito existente, fronteira formal pendente

As fórmulas 24/25/26 **não estão visualmente sem crédito**. A enumeração preliminar que tratava sua separação comoFAIL foi recalibrada após confronto com HTML e imagens atuais:

| Tela/unidade | Crédito visível e alcance | Diagnóstico final |
| --- | --- | --- |
|24/F0437|F0438, “[Manning et al., 2008]”, imediatamente abaixo no mesmo painel cosseno.|UNKNOWN da fronteira formalF21; suporte primário e atribuição visual conferidos.|
|25/F0470|F0471, “[FastEmbed 0.8.0]”, imediatamente abaixo da parcela documental; parâmetros no mesmo bloco.|UNKNOWN da fronteira formalF21; não ausência de crédito.|
|26/F0519|F0529, frase “RRF soma contribuições…” com Cormack, dentro do mesmo diagrama.|UNKNOWN da fronteira formal; soma-se a pendência bibliográficaACM já existente.|

**Não recomendo duplicar a referência dentro da expressão só para satisfazer o extrator.** É preciso decidir explicitamente a unidade semântica fórmula+caption e representá-la fielmente na integração. Este parecer não finge marcador literal dentro de uma unidade que não o contém, nem cria uma exceção genérica à exigência de citar frases externas.

Os outros trêsUNKNOWN são F0529/F0534/F0535: a regraRRF, a identidade e as citações foram conferidas; **avisos ACM atuais continuam inconclusivos**. Não é falta de acesso ao texto do artigo, que está preservado.

## Versão examinada

| Artefato | SHA256 |
| --- | --- |
|Roteiro-mestre|`9cf1ca2965d9ef680d451ffe10e2f8ad6d8b47aca75fcb604df40b89217ff972`|
|DeckJSON|`aa7a00998e8d35db8262704db0706257c047ecd3d071a947d8c06575f4ac092e`|
|Material composto-v6|`e36182004d9705554465b77a5a561045c610952c2a01d1c1c7bf1e8663c35c31`|
|Manifesto-v6|`23b1ab175224c7e85afc39114acc24837201b82596325bd842fa002281f52356`|
|Inventário visual-v4|`12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc`|
|PDF 45 p|`bd95efaa3ba019b286b6354d3090a5448309a8f4e01607906e38b1ccea34ae88`|
|Perfil científico|`115e7ff7e58d6cd0eed4578bdc927176d3d340bfca70e80b40c7f1ead89e700d`|

Foram abertas individualmente as imagens atuais do navegador23–45. Nesta rodada de atribuição, as páginasPDF reabertas foram24/25/26/28/31/42–45; não declaro nova inspeção de todas as páginasPDF 23–45. Hashes dos pixels examinados estão noJSON.

## Cobertura por tela

A classificação foi feita por proposição, e não por “slide inteiro autoral”. Definição conhecida não se tornou autoria própria porque foi aplicada. Números de eixos/ordinais são rótulos de desenho; números de resultados são resultados próprios. Entradas bibliográficas são campos de identidade, não uma segunda alegação científica sobre o conteúdo da obra.

|Tela|Origem e fronteira examinadas|Testemunhos diretos noJSON|Pendência local|
| --- | --- | --- | --- |
| 23 | Indexação própria: um serviço por documento, descrição como texto; demais campos como metadados; recuperação sem o roteamento da proposta. | INDEX, INDEX_FIELDS, BASE | Sem novo bloqueio de atribuição localizado |
| 24 | Uso do codificador no comparador e limitação da ilustração, não autoria da teoria dos embeddings. | DENSE_LOCAL, BASE | B24 |
| 25 | Separa preparo observado, exemplo autoral, dependência inspecionada e configuração histórica não estabelecida. | FOLD, NO_IDF_MODIFIER, FAST_HASH, FAST_DOC | B25 |
| 26 | Invólucro próprio pede recuperação híbrida, deduplica/corta; integração1.1.0 examinada, sem congelamento retrospectivo do servidor. | BASE, DEDUP, RRF_INTERFACE | B26, B-ACM |
| 27 | Corpus dos autores:813descrições brutas,683consolidadas,354elegíveis e332 códigos; proveniência pública dos projetos preservada. | CORPUS | Sem novo bloqueio de atribuição localizado |
| 28 | Política de anotação própria e relato humano do autor, distinguindo sugestão e verdade de avaliação. | ANNOTATION, ANNOTATION_BOTH | A28 |
| 29 | Protocolo e avaliação próprios; k/K, normalização, prefixo compartilhado e fronteiras diferentes de pós-controle. | METRIC_LOCAL, NORMALIZE, PREFIX, BASE_VALIDATE | Sem novo bloqueio de atribuição localizado |
| 30 | Medidas operacionais do estudo: presença existencial de alvo antes/depois da seleção, não revocação convencional de todos os alvos. | METRIC_LOCAL | Sem novo bloqueio de atribuição localizado |
| 31 | Aplicação no avaliador de atributos: convenção de zeros e média entre descrições elegíveis; teoria PR/F1 é externa e recebe tratamento separado. | ZERO, MACRO | A31 |
| 32 | Resultados publicados dos autores e registros atuais recontados: Hit@3 por modelo/k, N354 e diferenças em pp. | RESULTS | Sem novo bloqueio de atribuição localizado |
| 33 | Disponibilidade de alvo nos candidatos e comparação com seleção final, no mesmo benchmark e com fronteira de pertencimento explicitada. | METRIC_LOCAL, RESULTS | Sem novo bloqueio de atribuição localizado |
| 34 | Diagnósticos próprios: F1 da lista de classes e Hit de roteamento; não primeira opção nem funil cumulativo. | STAGES, METRIC_LOCAL | Sem novo bloqueio de atribuição localizado |
| 35 | F1 de atributos em348 casos e F1condicional em325; denominadores e elegibilidade próprios, sem inferência causal. | MACRO, STAGES | Sem novo bloqueio de atribuição localizado |
| 36 | Consumo atribuído por caminho nos registros: médias/razões preservadas, não preço/latência nem número de execuções físicas independentes. | TOKENS, PREFIX | Sem novo bloqueio de atribuição localizado |
| 37 | Ausências de código final nos registros de354 casos por condição; valores intermediários detalham dados preservados e não medem rejeição negativa. | METRIC_LOCAL, ERRORS | Sem novo bloqueio de atribuição localizado |
| 38 | Trace de saídas e score/corte do código inspecionado; figura hipotética, não causa observada nem acesso a pensamento interno. | TRACE_LAST, TRACE_SAVE, TRACE_SCORE, ERRORS | Sem novo bloqueio de atribuição localizado |
| 39 | Limitações da avaliação própria e hipótese explicativa publicada; sem generalização, ablação causal ou benchmark negativo. | CORPUS, ERRORS, ANNOTATION | Sem novo bloqueio de atribuição localizado |
| 40 | Agenda autoral explicitamente proposta: ampliar classes, normalização, narrativas e pós-validação; não capacidades executadas. | FUTURE | Sem novo bloqueio de atribuição localizado |
| 41 | Síntese do artefato e resultados próprios, preservando recorte/limites e identificando os autores; não originalidade inédita de teorias externas. | RESULTS, TOKENS, PREFIX, AUTHOR_ID | Sem novo bloqueio de atribuição localizado |
| 42 | Referências de contexto/domínio/medidas e remissões editoriais, não novas definições científicas. |  | Sem novo bloqueio de atribuição localizado |
| 43 | Quatro entradas bibliográficas efetivamente usadas no bloco anterior; identidade examinada, sem recertificar interpretação científica fora23–45. |  | Sem novo bloqueio de atribuição localizado |
| 44 | Identificação das referências de representação; versão/avisos e extensão consultada preservados. |  | Sem novo bloqueio de atribuição localizado |
| 45 | Identificação de recuperação/dependências e materiais próprios; não prova de ambiente histórico instalado. |  | Sem novo bloqueio de atribuição localizado |

O JSON registra846 proposições F/H com offsets relativos Unicode, mais os23 vínculos de objetos, e as 23 conexões examinadas, incluindo22→23 e36→41. Os títulos estruturais “Texto HTML”, “Fala canônica” etc. foram classificados como separadores de auditoria, **não como conceitos explicados/aprovados**. O texto alternativo de cada tela foi incluído, não tratado como decorativo por padrão.

## Fontes realmente confrontadas

- **24:** arquitetura/EmbeddingModels de Qwen 3v1, incluindoEOS e estado da última camada; Manning, *Dot products*, eq24 e definição da norma. O código local usa distância cosseno. Não se deduziu configuração histórica do artigo público.
- **25:** código primárioFastEmbedv0.8.0, docstring, preparo, frequência/peso, índiceporhash, consulta; limpeza e tokenizador versionados. Manning, *Inverse document frequency*, define `df`, `log(N/df)` e base10 no exemplo. Parcela documental, fator de coleção e exemplo didático permanecem separados.
- **26:** Cormack/Clarke/Büttcher, duas páginas, regra de soma de inversos das posições; integraçãoLangChain-Qdrant inspecionada e invólucro local. O `c=10` mostrado é didático; o artigoRRF usou `k=60` em seus experimentos. Não se afirmou a constante histórica do servidor deste estudo.
- **28/31:** relato literal do autor e gold local; caderno CAIXA dos três códigos; Manning paraP/R/F1. As convenções de zero, normalização e média entre descrições vêm do avaliador real, não foram atribuídas à definição clássica.
- **32–37/41:** artigoLaTeX original, relatórios/arquivos porconsulta, código real do avaliador e coletor/prefixo, mais recálculos abaixo.
- **36:** página oficialGoogle *Understand and count tokens*, aberta diretamente nesta rodada, abertura/Abouttokens. Apoia conceito e possibilidade de subpalavras; não identifica o tokenizador histórico.
- **38–40:** implementação de score/última consulta/saídas e limites; artigo para padrões de erro, hipóteses e agenda futura. A ilustração de perda é didática, não causalidade medida.
- **42–45:** identidade das18 entradas confrontada com cabeçalhos originais e metadados primários preservados. Para obras científicas cuja discussão pertence1–22, isso **não recertifica a interpretação desses slides nem constitui nova leitura integral**. As referências realmente usadas nas afirmações externas23–45 são localizadas nos registros.

Os registros antigos foram usados como localizadores. As passagens primárias pertinentes foram abertas; DOI resolvido, metadados e parecer anterior não substituíram leitura de conteúdo. O JSON distingue fontes de conteúdo, identidade, código/dados próprios, imagem e recibo de consulta.

## Checagens executadas e seu alcance

- Reexecutado o avaliador real por funções importadas por AST em **12 condições / 4.248 registros**: todos os sumários atuais coincidiram com a recontagem. Não houve nova execução LLM, GraphDB ouQdrant, nem alteração de registro.
- Recontados813 registros brutos,683consolidados,354 entradas com referência não vazia e332 códigos distintos. **Sete fontes XLSX estão representadas em seis CSV intermediários**; contarCSV e negar a origem em sete planilhas seria incorreto.
- Exercitado o exemploPVC/100mm contraPVC/75mm:TP=FP=FN=1;P=R=F1=0,5. Exercitados `SIFÃO→SIFAO` e `100 MM→100MM` nas funções reais.
- A verificação detalhada de tokens/prefixo de `rechecagem-tokens-36-41-v1.json` permanece apoio localizado do trabalho imediatamente anterior; não foi vendida como um novo experimento independente nesta rodada.
- Antes da gravação,116 vínculos de arquivos/fontes/metadados/imagens tiveram os hashes reconferidos, sem divergência. A validação pós-gravação e os contraexemplos estruturais estão registrados noJSON. Não são testes automáticos de implicação científica.

A consistência dessas contas não prova validade de toda anotação, causalidade, significância, independência das variantes ou reprodutibilidade integral do ambiente histórico.

## Referências e pendências preservadas

Continuam **UNKNOWN**: avisos institucionais correntesIBGE2017, portal/versão remotaCAIXA e avisos ACM da publicaçãoRRF. Os originais necessários ao conteúdo já estão disponíveis; não é um pedido para o usuário baixá-los novamente.

A data da releaseFastEmbed foi reconciliada na entrada atual:23 mar2026, tag v0.8.0; não foi transferida ao ambiente do experimento. O exame de impacto das erratasManning/RDF do coordenador foi lido como apoio delimitado: correções concretas confrontadas com proposições usadas, **não ausência universal de avisos**. A identidadeNeOn foi reconciliada, mantendo o limite deabstract/registro da versão definitiva.

## Limites e integração

Este é um **ledger suplementar histórico de v6**, não um arquivo canônico pronto para aprovação. O coordenador deve conferir âncoras, decidir fronteiras fórmula+caption, reparar as duas ocorrências editoriais e reavaliar a versão alterada antes de integrar julgamentos. Nenhum PASS daqui deve ser transportado apenas por ID. Não alterei produção, registros canônicos ouGit.

Não foram aprovados por consequência C01, outrosF*/O*/T*/D*, gate científico integral, licenças de todo asset ou ausência de plágio. Pendências externas ao escopo, inclusiveQT-GRAFO-01, permanecem abertas.

O gate científico canônico atual foi executado em memória, sem escrita ou atualização de painel: **REJECTED**, com88.308erros do conjunto ainda incompleto (incluindo julgamentosUNKNOWN globais). O ledger deste parecer não foi integrado nem apresentado ao gate como revisão completa.

