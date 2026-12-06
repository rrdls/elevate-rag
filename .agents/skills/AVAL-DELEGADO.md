# Aval técnico delegado pelo usuário

Política deste projeto, autorizada expressamente pelo usuário em 06/11/2026 e atualizada em 11/11/2026: quando uma skill pedir o aval técnico dele, encaminhar a decisão a um agente **gpt-6.1-sol**, com **reasoning_effort=high**, em vez de interromper o trabalho para solicitar esse aval. Esta delegação abrange revisão, aceitação técnica, conflitos, interpretações, validação de resultados e confirmação de famílias de publicações. Aplica-se às execuções futuras e às pendências técnicas atuais; não inventa aprovação retroativa. A troca de modelo não rebatiza os pareceres históricos: manter neles o modelo e o esforço efetivamente utilizados.

## Executar o aval

- Usar agente distinto do autor/extrator, com `fork_turns=none`, `model=gpt-6.1-sol` e `reasoning_effort=high`. Fornecer tarefa delimitada, regras vigentes, artefatos concretos, caminhos/hashes das fontes e evidências necessárias. Não mandar o histórico inteiro nem pedir apenas um “aprovado”.
- O revisor Sol high consulta as fontes pertinentes e emite decisão localizada: aprovar, corrigir/rejeitar ou manter pendência por insuficiência de evidência. Não é obrigado a concordar com o coordenador. Informação não relatada continua não relatada; delegação não autoriza completar fatos por suposição.
- Preservar julgamentos originais e conflitos. Registrar quem delegou, escopo, agente/modelo/esforço efetivamente usados, fontes/versões, decisão, justificativa, evidências e impactos. O coordenador integra e executa as verificações/gates exigidos; aval do modelo não dispensa critérios, amostragem, inspeção visual ou testes.
- Registrar `review_type=delegated_ai`, `delegated_by_user=true`, `human_review_performed=false`. Não preencher campos de participação humana como se Renato tivesse lido ou decidido individualmente; manter a autorização do usuário separada da decisão técnica da IA. Usar os registros existentes, com extensão explícita quando necessária, sem criar um segundo livro de decisões.
- Nas instruções anteriores que reservam o aval técnico a Renato ou a um revisor humano, esta autorização passa a valer como delegação de adjudicação por IA. Relatar a mudança de papel metodológico e sua limitação quando pertinente. A aprovação humana histórica realmente ocorrida permanece histórica; não rebatizá-la.

## Limites da delegação

A política trata de julgamento técnico, não substitui a vontade do usuário em ações ainda não autorizadas (como publicar, enviar mensagens ou executar operação destrutiva), requisitos de aprovação da plataforma, informação factual pessoal não documentada, autenticação/MFA/captcha, consentimento, atos formais de banca ou exigência institucional de assinatura humana. Continuar executando autonomamente o que já estiver autorizado; pedir ao usuário somente a informação/ação que a IA não pode fornecer.

Se o Sol high estiver indisponível, não usar outro modelo silenciosamente nem afirmar que houve aval. Preservar o pacote, prosseguir no trabalho independente e informar o impedimento. Esperar uma vaga existente não autoriza reduzir a conferência. Esta política não transforma manutenção de skill em autorização para executar pesquisa, alterar corpus ou escrever capítulo.
