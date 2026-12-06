# Planejamento verificável e encerramento

Aplicar a trabalhos persistentes com várias partes. Não impor esta gestão a uma frase isolada. O objetivo é prever o trabalho e suas portas de saída, não prometer duração ou antecipar resultados científicos.

## Antes de executar ou retomar

1. Derivar o escopo integral do pedido, dos planos aprovados e dos registros vigentes. Identificar quais arquivos e versões são autoridades; um relatório histórico não descreve automaticamente o estado atual.
2. Separar produtos já escritos, diagnósticos executados, reparos aplicados, evidência consultada, aprovações válidas e entregas remotas. Não chamar diagnóstico de revisão aprovada nem número de critérios de número de tarefas.
3. Agrupar o restante por entregável e causa compartilhada: busca/triagem, confronto de uma necessidade, reparo de um mecanismo, integração de uma seção, revisão distinta, alinhamento e entrega. Associar cada fila obrigatória a um pacote, inclusive trabalho fora do trecho aberto agora. Não criar tarefa por frase ou por diagnóstico mecânico.
4. Registrar pacotes com ID estável, escopo, responsável, entradas/IDs de origem, produto, dependências, próxima ação e condição verificável de encerramento. Distinguir requisitos obrigatórios de melhorias opcionais. Dependências formam um grafo sem ciclos; não iniciar pacote dependente como se seu predecessor estivesse encerrado.
5. Executar primeiro trabalho disponível que reduza o caminho até a entrega. Quando diagnósticos já demonstram reparos materiais ou integração de fontes pendentes, priorizar estabilizá-los antes de repetir uma aprovação global que será invalidada. Revisão inicial localizada continua obrigatória; isso não autoriza escrever tudo sem exame.

## Autoridade e estados

O plano é `review.progress.execution_plan`, não outra fila de fontes ou checklist de critérios. Arquivos de importação são entradas temporárias, não uma segunda autoridade editável. O painel é gerado a partir do plano e do registro científicos. Não duplicar manualmente cada proposição ou o estado de cada pedido no plano: apontar para os IDs/filas existentes.

Estados: `PENDING`, `IN_PROGRESS`, `BLOCKED`, `DONE`. Prontidão é derivada de dependências concluídas. Bloqueio exige motivo e ação necessária; manter visível o trabalho independente disponível. `DONE` exige dependências concluídas, condição de saída conferida e evidência íntegra. Uma declaração de estado não comprova por si que a condição semântica foi satisfeita.

O helper `scripts/execution_plan.py` valida estrutura, dependências e hashes; não lê cientificamente os entregáveis. `scripts/progress.py --plan /temporario/plano.json` importa o plano inicial. Para atualizar sem recriar o plano:

```sh
python scripts/progress.py --input /trabalho/texto.tex --manifest /trabalho/manifest.json --review /trabalho/review.json --set-package P03 --package-status IN_PROGRESS --package-reason "A condição de entrada foi conferida; iniciada a integração do conjunto delimitado"
```

Ao concluir, usar `--package-status DONE` e `--package-evidence /caminho/artefato`, além da razão e da condição de saída realmente examinada. Evidência técnica não vale como aprovação científica. Mudança ou corrupção da evidência exige reabrir/reconciliar o pacote, nunca trocar silenciosamente seu hash.

## Mudança de escopo e de versão

O restante pode crescer por descoberta material. Registrar no histórico operacional o motivo, a origem do requisito, os pacotes adicionados/alterados e o impacto nas dependências. Em busca estruturada, respeitar rodadas, controles e parada previstos; não prometer quantidade imutável de artigos antes da triagem, nem ampliar indefinidamente a busca sem gatilho do protocolo. Melhorias opcionais não se tornam bloqueios sem justificativa ou escolha do usuário.

Reabrir trabalho encerrado somente diante de mudança relevante ou defeito identificado, com motivo e dependentes explicitados. Atualizar apenas o andamento não exige novo `scan`: os dados de `progress` são operacionais. Alterar texto, perfil, fontes ou implementação/instruções do protocolo mantém a exigência de retomada e regressão. Não diminuir o conjunto de arquivos do digest nem alterar hashes para fazer uma versão antiga parecer vigente.

Quando uma mudança operacional da skill invalidar a assinatura, preservar o registro integral anterior, exibir desatualização e planejar a migração explicitamente. Agrupá-la à próxima integração científica pertinente quando seguro, sem aprovar o registro antigo nem repetir uma retomada apenas para editar o plano. Julgamentos históricos são evidência para reexame, não aprovação transportada.

## Eficiência com o mesmo rigor

- Ler a versão canônica e a evidência necessária, não históricos completos a cada comando. Consultar chaves/recortes pequenos; não imprimir megabytes de JSON, patches ou HTML para localizar um campo. Preservar o histórico integral e usar seus índices ou snapshots identificados.
- Reutilizar uma consulta primária identificada nos alvos pertinentes, registrando durante a leitura proposições, condições, números, limites e suporte. Não refazer download, identificação ou tentativa bloqueada sem mudança ou informação nova. Respeitar o limite de tentativas do protocolo.
- Reunir reparos interdependentes e suas fontes em pacote argumentativo; compilar durante as alterações LaTeX. Evitar alternar polimento menor, retomada global e revisão integral. Uma lacuna necessária continua bloqueante; não usar agrupamento para suprimi-la.
- Usar agentes realmente disponíveis para frentes independentes ou revisão distinta. Um único responsável escreve cada artefato canônico; integrar conflitos e fronteiras. Não declarar paralelismo sem agentes ativos nem independência sem parecer distinto.
- Reutilizar adaptadores e testes existentes; desenvolver ferramenta só para lógica repetida ou risco demonstrado. Rodar testes afetados durante a implementação e regressão pertinente no fechamento, sem nova bateria ou novo helper por artigo. Automatizar integridade e contagens, nunca o julgamento científico.
- Separar conservação de dados da aprovação: compactação sem perda e hash não conferem validade semântica. Verificar round-trip local quando reempacotar; no envio usual, conferir push e presença do commit no remoto. Download remoto adicional é pertinente ao testar transporte/recuperação, após incidente ou por requisito explícito, não uma segunda revisão científica de cada lote.
- Fazer commit/push por pacote autorizado com uma evidência de entrega. Não criar cadeias de recibos de recibos, checklists paralelos ou relatórios que apenas reenumerem o relatório anterior. Registrar o envio junto ao próximo checkpoint ou em um único recibo; não prometer que o próprio commit conterá seu hash.

## Painel e fechamento

Mostrar no topo o objetivo, o pacote ativo e a próxima ação; tabela de todos os pacotes com estado, dependências abertas e condição de saída; totais de pacotes fechados/restantes/prontos/bloqueados. Esses totais não são percentual de aprovação científica. Abaixo, conservar cobertura, fontes, testes, versões e avisos de desatualização existentes.

Atualizar o painel nos eventos exigidos pela skill. Em status, responder com o produto atual, o que mudou, o pacote ativo e o restante até o encerramento — não apenas "continuo revisando". Se houver duas filas com responsabilidades distintas, conciliá-las antes de afirmar que o usuário não tem pendências: não transformar ausência de pedido na fila local em ausência no objetivo global.

Antes de declarar concluído, confrontar todos os entregáveis e condições do objetivo com evidência atual. Exigir separadamente gate científico aceito no escopo, fechamento de rastreamento quando aplicável, revisão distinta exigida, PDF correspondente e entrega autorizada. Plano com todos os pacotes marcados `DONE` e gate rejeitado não é objetivo concluído.
