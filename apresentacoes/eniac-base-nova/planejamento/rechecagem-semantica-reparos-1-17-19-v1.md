# Rechecagem semântica dos reparos 1, 17 e 19 — v1

Revisor: `/root/html_article_coverage`. Snapshot: 2026-10-18T04:07:53.043349+00:00. **Quatro juízos locais PASS; não é aprovação científica/global.**

| Unidade | Critério | Resultado | Evidência central |
| --- | --- | --- | --- |
| 1 | C03 | PASS | Descrição → LLM + grafo → Serviços SINAPI, com três papéis visivelmente nomeados. |
| 17 | C03 | PASS | Fala separa relato single-label do artigo e lista de classes do código atual, sem certificar configuração histórica. |
| 19 | C03 | PASS | “Amostra de opções”; instrução do prompt distinta da limpeza implementada. |
| 19 | C04 | PASS | 40/50/75/100 MM existem no ramo; seleção 100 MM e unidade corretas, sem alegar universo exaustivo. |

## Versão efetivamente examinada

- PDF: `bd95efaa3ba019b286b6354d3090a5448309a8f4e01607906e38b1ccea34ae88`.
- Material composto v6: `e36182004d9705554465b77a5a561045c610952c2a01d1c1c7bf1e8663c35c31`.
- Inventário visual v4: `12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc`.
- Roteiro mestre: `9cf1ca2965d9ef680d451ffe10e2f8ad6d8b47aca75fcb604df40b89217ff972`.

Os quatro hashes fornecidos pelo coordenador coincidiram. Abri individualmente as screenshots **1, 17, 19, 29, 31 e 34** e os rasters das páginas PDF **1, 17 e 19**. Os rasters PDF dos três dependentes só tiveram hashes conferidos; não foram reabertos visualmente nesta frente. O exame das imagens foi semântico, não uma nova aprovação dos critérios técnicos/visuais.

Aplicadas as skills `create-html-slides` e `write-scientific-text`: escopo/perfil, leitura das instruções, decomposição das afirmações reparadas, confronto de papéis/setas e fonte real, versão e limites. Foram reabertos os SKILL.md e o catálogo/protocolo HTML; os recursos científicos obrigatórios já lidos nesta cadeia mantêm os hashes registrados. O JSON contém quatro registros explícitos com âncoras; não há NA por conveniência.

## 1 — C03: síntese da capa

**PASS.** O motivo antes ambíguo agora tem três nós nomeados nos pixels: documento **Descrição**, grafo **LLM + grafo** e livro **Serviços SINAPI**. As duas setas indicam entrada → método combinado → saída da tarefa. Não se atribui ao livro uma etapa não identificada.

O `aria-label` “Síntese da tarefa, não o fluxo detalhado do método” delimita a função, mas o julgamento **não depende de um rótulo invisível**: os nomes visíveis já resolvem a ambiguidade. O roteiro (linha 11) também classifica o motivo como síntese. O objetivo e o método do artigo, linhas 70–71 e 94–106, sustentam esse nível de abstração. Não é um diagrama RDF ou uma promessa de que três ícones explicam o procedimento inteiro.

Âncoras: `src/SlideView.tsx:18`, composto **Slide 001**, PNG/browser e PDF1. A reprovação histórica S001/C03 do parecer 1–16 continua preservada para sua versão anterior; este é um juízo novo.

## 17 — C03: classe do artigo versus classes do código

**PASS.** A fala atual (roteiro, linha 222) contém os dois estatutos e a fronteira:

- o artigo descreve a seleção de classe como rótulo único;
- a implementação inspecionada admite múltiplas classes conhecidas, sem corte à primeira;
- a inspeção do código **não certifica a configuração histórica da avaliação**.

O artigo, linha 98, de fato diz single-label, e a linha 157 atribui até três rótulos às etapas seguintes. O código atual define `classes: list[SinapiClassCandidate]` (`pipeline.py:474–477`), percorre a lista, elimina códigos desconhecidos/duplicados e retorna todos os aceitos (`1072–1092`). A execução conjunta transmite a lista para a etapa de grupos, sem `[:1]` (`3098–3117`). Portanto, não se transformou a narrativa do artigo em garantia do programa nem o programa atual em prova histórica.

Inventário do esquema: três decisões — classe, grupo funcional, documentação — ligadas por duas setas horizontais; cada decisão recebe uma seta vertical de “opções do grafo”. São relações de sequência e condicionamento, não predicados RDF. Um único caminho exemplificado não afirma que todas as saídas sejam únicas.

## 19 — C03: contexto de atributos e fronteira de validação

**PASS.** A figura combina descrição + **Amostra de opções** → par estruturado. A fala (linha 248) diz explicitamente que não mostra o conjunto completo. Isso elimina a leitura de que os quatro chips representam todo o vocabulário entregue ao modelo.

O código `graphdb_store.py:441–516` obtém combinações nos serviços dos componentes originais ligados à família normalizada. `pipeline.py:1886–1952` prepara esse contexto no prompt. As regras em `788–820` pedem escolhas sustentadas pelo texto/referência; a compreensão e a obediência do modelo não viram garantia. A recepção em `3306–3309` remove apenas valores `None`, vazios e `n/a` nesse ponto — não confere integralmente o pertencimento ao vocabulário.

A tela e a fala conservam justamente essa distinção. Não inventam material, posição ou uma rotina de validação adicional.

## 19 — C04: valores, unidade e universo da amostra

**PASS.** São rótulos de dimensão nominal com unidade **MM**, não frequências nem magnitudes codificadas pela área dos chips. Não há eixo, percentuais, arredondamento ou denominador de desempenho escondido.

Foi consultado o JSON-LD primário atual, SHA-256 `98fb99ac47c3b3935163a4d72f9996bd85f9e2763acbb5c1a9fa3258d594e964`, no ramo `INHI / SINAPI_CT_INSTALACOES_PREDIAIS_DE_ESGOTO_TUBOS_E_CONEXOES / COMP_NORM_TUBO`:

| Valor mostrado | Testemunho de serviço | Recurso de valor |
| --- | --- | --- |
| 40 MM | 89711 | `valor/DIMENSAO_NOMINAL/40_MM` |
| 50 MM | 89712 | `valor/DIMENSAO_NOMINAL/50_MM` |
| 75 MM | 89713 | `valor/DIMENSAO_NOMINAL/75_MM` |
| 100 MM | 89714 | `valor/DIMENSAO_NOMINAL/100_MM` |

O ramo inclui também **150 MM**. Sua ausência visual agora é compatível com a classificação explícita de amostra, não um dado ocultado sob alegação de completude. O par selecionado continua sendo 100 MM; isso coincide com o exemplo do artigo, linha 102, sem conversão ou arredondamento. O JSON preserva a consulta executada e as URIs completas.

Este exame **não reconta nem aprova os quantitativos da tela 15**.

## Conexões reexaminadas

- **17→29:** “opções do grafo” não significa controles uniformes. A fala 29 mantém a diferença entre protocolo relatado e validação efetivamente implementada.
- **19→29:** a normalização de 100 MM/100MM para comparação não é promovida a prova de validação do vocabulário na extração.
- **19→31:** o par correto de dimensão prepara a avaliação de pares. A tela 31 usa 75 mm como erro em **exemplo sintético**, não o apresenta como outra saída real da execução 0523.
- **17→34:** a tela 34 e sua fala dizem que F1 da classe avalia a lista produzida, não acerto da primeira opção. Isso coincide com `_pred_sinapi_class_codes` versus `_pred_sinapi_class_top1` (`evaluator.py:111–120`) e com a chamada que fornece a lista completa à métrica (`605–610`). A distinção entre F1 de classe e Hits das demais etapas permanece; não há funil cumulativo homogêneo. Não fiz nova recontagem dos percentuais da tela 34 nesta frente.

## Limites e preservação

O JSON registra hashes das fontes, pixels e falas; os quatro juízos valem somente para a versão indicada. **C01/F21, gate científico integral, critérios visuais e aprovação do conjunto não foram aprovados por consequência.** A configuração histórica de classe permanece fora da certificação; o texto atual apenas declara honestamente a diferença de evidências.

O parecer 1–16 v1 e a reconciliação dos quantitativos v1 mantiveram seus hashes. A pendência da tela 15 segue separada, inclusive a origem de 133/1.227. Não houve nova busca dessa contagem, alteração de produção/canônico/artigo/dados, commit ou push.

