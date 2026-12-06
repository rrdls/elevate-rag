# Rascunho, fontes pendentes e retomada

## Registro único e princípio de entrega

Manter `review.json` como estado canônico de cada escopo, integrado aos critérios semânticos, fontes e manifesto. Texto e registro são produtos diferentes: o rascunho pode ser completo, fluido e assertivo, sem inserir lembretes editoriais em cada frase. Seu handoff continua explicitamente **RASCUNHO — NÃO APROVADO** enquanto houver verificações pendentes. Preservar na própria prosa a incerteza que pertence ao estudo; não inventar resultados ou transformar hipótese em fato para produzir tom seguro.

Conhecimento prévio do modelo serve para construir argumentos candidatos e localizar fontes. Não comprova que um artigo foi lido ou que existe uma passagem específica nele. Uma referência candidata precisa ter identidade verificada antes de ser delegada ao usuário. Fonte ainda não identificada fica como necessidade a localizar, com responsável `agent`, nunca com título/DOI inventados. As fontes podem exigir correção, restrição ou rejeição do rascunho; não buscar apenas confirmação.

Usar este ciclo em escrita, revisão, tradução e auditoria, dimensionado ao escopo: uma frase também requer controle, mas não necessita de um projeto de dissertação inteiro. Na operação de revisão/auditoria, a etapa `draft` registra o texto recebido sob análise; não obriga redigir um substituto nem autoriza alterar a pesquisa. Respeitar todas as fontes proibidas.

## Checklist de execução obrigatório

`workflow.steps` contém exatamente estas etapas, nesta ordem. Estado de execução é `UNKNOWN` ou `DONE`, diferente de `PASS/FAIL/UNKNOWN/NA` dos testes científicos.

| ID | O que precisa ser demonstrado antes de DONE |
| --- | --- |
| `contract` | Operação, público/perfil, finalidade, posição e listas explícitas `contract.permitted_sources`/`excluded_sources`. Lista vazia pode representar ausência real de exclusão; nunca significa acesso a todo o projeto. |
| `draft` | Texto sob análise e inventário atual mecanicamente íntegros, sem mudar o estatuto do estudo. |
| `initial_review` | Todos os critérios, alertas, proposições/rótulos e cobertura efetivamente examinados. `UNKNOWN` explicado é exame de uma lacuna; `UNKNOWN` vazio não é etapa executada. |
| `source_search` | Fila completa das afirmações externas ainda sem suporte, obras candidatas verificadas e responsabilidade correta pelo acesso. Só delegar a consulta necessária que não foi possível. |
| `source_validation` | Nenhum pedido aberto; conteúdo original consultado e confrontado, suporte localizado, atribuição/paráfrase/citação literal e bibliografia conferidos. Receber o arquivo não basta. |
| `final_review` | Todos os critérios científicos e mecânicos aprovados, etapas anteriores válidas e histórico reconciliado. A aprovação ainda requer executar `gate` na versão atual. |

Cada checkpoint tem `reason`, `anchors`, `reviewer`, `recorded_at` e `basis_sha256`. A assinatura vincula texto, protocolo, perfil, contrato e dados relevantes da etapa; datas precisam respeitar a sequência. O comando impede salto de etapa e invalida etapas posteriores quando uma anterior é refeita. Mudança no material relevante exige reexaminar e registrar novamente a etapa e suas dependentes, não atualizar apenas o hash para obter aprovação. D12 confere semanticamente que as ações declaradas realmente ocorreram; o código não autentica sozinho uma declaração deliberadamente falsa.

## Fila de fontes

Todas as proposições têm `id` único e estável em `attribution_reviews.claims`, além dos offsets e IDs de unidade. Em `source_requests`, usar um pedido por necessidade/obra, que pode apoiar várias proposições:

```json
{
  "id": "SRC-001",
  "claims": ["C0001", "C0002"],
  "need": "Conferir a definição e as condições do resultado no artigo original",
  "reference": "R1",
  "owner": "user",
  "access": "UNAVAILABLE",
  "attempts": [{
    "outcome": "UNAVAILABLE",
    "reason": "A consulta ao conteúdo retornou bloqueio de acesso; o diagnóstico foi preservado",
    "anchors": [{"unit": "F0001", "quote": "trecho da afirmação"}, {"source": "LOG1", "quote": "diagnóstico real da consulta"}]
  }],
  "status": "OPEN",
  "resolution": "",
  "anchors": []
}
```

O exemplo descreve campos; não é um pedido real nem prova de acesso.

- `reference`: ID de uma obra do registro bibliográfico; `null` quando é preciso localizar uma fonte. Não confundir pedido SRC, proposição C, unidade F e obra R.
- `owner`: `agent` para fontes que consegue consultar, fontes a localizar e verificações próprias. `user` somente se a identidade da obra recebeu verificação real e há tentativa localizada com acesso `UNAVAILABLE` ou `ABSTRACT_ONLY`. A distinção é acesso efetivo, não o rótulo “público/pago”.
- `access`: `UNKNOWN`, `AVAILABLE`, `UNAVAILABLE` ou `ABSTRACT_ONLY`. Preservar a evidência da tentativa como fonte registrada e fornecer uma âncora textual local mais uma âncora direta desse diagnóstico; não inventar um 403 ou paywall. Se o resumo já sustenta integralmente uma afirmação, a revisão pode concluir que o texto completo não é necessário para ela; registrar a extensão realmente consultada.
- `status`: `OPEN`, `RESOLVED` ou `REMOVED`. `OPEN` bloqueia aprovação, mesmo se todos os testes científicos foram marcados PASS. `RESOLVED` exige motivo, âncoras e suporte aprovado para cada alvo, proveniente da obra solicitada quando identificada. Não fechar o pedido só porque o arquivo chegou.
- `REMOVED`: somente quando a afirmação antiga realmente saiu do escopo textual, com histórico preservado, motivo e evidência da versão atual. Mudar sinônimos não significa remover a proposição; manter o ID e a pendência. Para substituir uma obra inadequada, registrar a decisão e a nova necessidade, não fechar como “suportado” por uma obra diferente.

Depois de escrever/revisar a seção e examinar todas as unidades, apresentar a lista necessária ao usuário: obra, autoria/ano, DOI/URL verificados, IDs/trechos das afirmações, necessidade e motivo de acesso insuficiente. Agrupar alvos que dependem do mesmo artigo e evitar pedir novamente um arquivo já disponível. A fila do agente e os demais defeitos de escrita ficam em categorias separadas.

Gerar essa lista com `pending`: ela deriva do registro, mostra checklist e bloqueios atuais, não certifica que um arquivo foi lido. Pedidos ao usuário só são liberados na vista quando a revisão inicial e a busca têm checkpoints atuais válidos e a fila está estruturalmente conferida. Ausência de pedidos não significa ausência de verificações pendentes. Não editar a vista Markdown independentemente do JSON.

## Comandos e retomada

Exemplos executados no diretório da skill; caminhos são destinos explicitamente autorizados. Para conversas ou testes, usar área temporária; para trabalho persistente acordado, usar a pasta da seção no projeto. Não escrever artefatos na pasta da dissertação original por conveniência.

```sh
python scripts/audit_text.py scan --input /trabalho/secao.tex --format latex --scope fragment --profile /projeto/perfil-escrita.json --manifest /trabalho/manifest-v1.json --review-template /trabalho/review-v1.json
```

Preencher o contrato, as proposições e os julgamentos ao executar cada etapa. Para registrar seu término, fornecer arquivo JSON com âncoras realmente examinadas, inclusive fontes quando materiais:

```sh
python scripts/audit_text.py checkpoint --input /trabalho/secao.tex --manifest /trabalho/manifest-v1.json --review /trabalho/review-v1.json --step contract --reason "Perfil, objetivo e limites de consulta conferidos nesta tarefa" --anchors /trabalho/anchors-contract.json
```

Repetir para a etapa efetivamente concluída, em ordem, com motivo/evidência próprios. O comando atualiza atomicamente só o registro canônico. `STEP_RECORDED_NOT_APPROVED`, saída zero de `scan`, lista gerada ou arquivo recebido não equivalem a aprovação científica. Um checkpoint bloqueado não altera o registro. Não preencher etapas ou julgamentos em massa sem exame.

```sh
python scripts/audit_text.py pending --input /trabalho/secao.tex --manifest /trabalho/manifest-v1.json --review /trabalho/review-v1.json --output /trabalho/fontes-pendentes.md
```

Ao receber os arquivos, registrar o original, seu hash, identidade/versão, representação de leitura, passagens e localização. Quando a fonte necessária estiver acessível, atualizar `access: AVAILABLE` e `owner: agent`, mantendo `status: OPEN` até concluir a leitura e o suporte. Consultar, comparar, corrigir e conferir novamente os critérios; se qualquer material relevante mudou, refazer seus checkpoints e os posteriores. Uma fonte contraditória exige revisão do conteúdo e de suas conexões, não uma citação adicional decorativa.

Para uma nova versão, não sobrescrever o registro anterior:

```sh
python scripts/audit_text.py scan --input /trabalho/secao.tex --format latex --scope fragment --profile /projeto/perfil-escrita.json --resume-review /trabalho/review-v1.json --manifest /trabalho/manifest-v2.json --review-template /trabalho/review-v2.json
```

O auditor preserva pedidos, fontes, escolhas da tarefa e snapshots históricos, mas reinicia os julgamentos e a execução. Proposições cujo texto inteiro permanece idêntico podem conservar IDs; unidades alteradas exigem decomposição e remapeamento explícitos. Preservar os IDs das mesmas ideias e preencher `workflow.reconciliation` com `status: PASS`, motivo e âncoras após conferir cada pedido anterior. Pedidos resolvidos são reabertos para revalidação pelo agente, não automaticamente enviados para outro download. A fila não pode perder IDs antigos, nem em retomadas sucessivas. Os hashes históricos detectam alteração do snapshot registrado.

Fontes relativas são resolvidas contra o registro anterior e transportadas como caminhos absolutos. Os metadados preservados continuam sujeitos às verificações de identidade, integridade, versão e pertinência; isso não reaproveita a aprovação científica. Não pedir credenciais institucionais: o usuário baixa os arquivos necessários pelos meios de que dispõe.

```sh
python scripts/audit_text.py gate --input /trabalho/secao.tex --manifest /trabalho/manifest-v2.json --review /trabalho/review-v2.json --report /trabalho/report-v2.json
```

Somente `ACCEPTED` com saída zero do gate atual permite relatar aprovação do escopo. A responsabilidade de leitura, comparação e julgamento continua humana/agente; hashes não comprovam verdade ou ausência universal de plágio. Quando faltar arquivo, entregar o rascunho com sua lista e aguardar: não consumir tentativas repetidas sem informação nova, não fabricar suporte e não apagar a lacuna.

Versionar o texto, o registro e as vistas quando esse fluxo persistente estiver acordado. Antes de publicar PDFs ou conteúdo protegido/confidencial no repositório, conferir licença, autorização e visibilidade; permissão para commit não implica permissão geral de redistribuição. Não realizar push sem autorização aplicável. O [Mermaid geral](workflow.mmd) representa esse ciclo.

## Andamento visível

O acompanhamento não aprova prosa nem modifica os critérios. Configurar o destino explicitamente e informar atividade/próxima ação; caminhos são registrados em `review.progress` e as demais informações vêm do registro. O script reexecuta o gate atual apenas para diagnóstico e preserva todos os julgamentos, pedidos, históricos e checkpoints.

```sh
python scripts/progress.py --input /trabalho/escopo.md --manifest /trabalho/manifest.json --review /trabalho/review.json --output /trabalho/ANDAMENTO.md --activity "Confrontando as definições do bloco atual" --next "Revisar suas conexões e parágrafos"
```

Opcionalmente, repetir `--roadmap "ação solicitada"`, `--test-log /trabalho/testes.txt` e fornecer `--pdf /trabalho/capitulo.pdf --pdf-receipt /trabalho/recibo.json --pdf-source /trabalho/capitulo.tex`. O PDF só aparece como atualizado se seus bytes e os da fonte corresponderem aos hashes do recibo. Testes são resultados registrados, não aprovação científica; não tratar um log antigo como execução atual. Ao renovar logs/artefatos, executar novamente o comando. Não incluir o painel como fonte de suporte científico.

Após configurado, `scan --resume-review`, `checkpoint`, `pending` e `gate` regeneram a vista com os dados atuais. Uma retomada conserva o destino, mas invalida a atividade anterior. Lotes e compiladores externos devem chamar `progress.py` explicitamente. A data informa até quando o snapshot foi conferido; se não houver atualização por dez minutos durante trabalho anunciado, considerar o acompanhamento desatualizado e verificar o processo, sem inferir que o trabalho terminou.
