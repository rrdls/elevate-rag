# Próximo pacote de reparos — apresentação ENIAC

Estado: plano executado como checkpoint de rascunho v5, com verificações e reparos adicionais ainda pendentes. Base anterior preservada: inventário v2 e PDF `7d10a5c50563233875bf36f6fa4fa2876a59da4e90d04c0ada6c2c06eff657b1`; material composto v4. Resultado do pacote em `VERIFICACAO-REPAROS-v5.md`, captura científica v5 e inventário visual v3. Os pareceres locais não aprovam a apresentação completa.

## Escopo e aceitação

| Alvo | Achado / decisão de reparo | Verificação necessária |
| --- | --- | --- |
| Capa | O motivo documento→grafo→livro deixa o último papel sem nome (`src/SlideView.tsx`). Nomear os papéis da síntese ou retirar sua direção decorativa, sem inventar uma etapa e sem competir com o título original. Reconciliar a leitura visual de “catálogo” com a ambiguidade apontada na análise semântica. | Reabrir tela/PDF1, examinar C03 e V05, tamanho/hierarquia e legenda/alternativos. Não reduzir o título nem inserir um slogan concorrente. |
| Fala 17 | Separar a descrição single-label publicada no artigo (`sbc-template.tex:98`) do prompt atual que admite classes múltiplas (`pipeline.py:591`). Não afirmar que o código atual comprova o ambiente histórico. | Revisar a frase, suas transições e dependentes 29/31/34. Confrontar schema, filtro e prompt reais. Preservar a distinção entre F1 da lista e acerto da primeira opção. Não alterar pesquisa, código ou resultados para ajustar o relato. |
| Tela 19 | A figura mostra 40/50/75/100 MM como “Opções do ramo”, mas o mesmo caderno/família inclui 150 MM (serviço 89849 no TTL). Marcar explicitamente o quadro como amostra de opções ou representar o conjunto efetivamente comprovado; não inventar uma execução histórica. | Confrontar a expansão família→originais e a coleta de atributos com o código/TTL. Verificar figura, fala e exemplo, preservando a distinção entre amostra didática e contexto completo do modelo. |
| Telas 32/33 | Os valores HTML 82,49%/83,05% em azul sobre teal opaco têm contraste 4,491740:1. Corrigir somente o papel necessário; um azul de ênfase mais escuro da mesma família é uma opção. Não estender o FAIL aos rótulos SVG sem compor a opacidade do fundo. | Medir cores computadas e composição real, exigir ≥4,5:1 sem arredondar para aprovar; abrir os dois rasters e screenshots, preservar escala, números e legendas. Usar a medição corrigida v2 do parecer, sem sobrescrever a primeira. |
| Referência 45 | A release FastEmbed v0.8.0 tem data oficial de 23/03/2026, mas a entrada usa `s.d.`. Usar a data da versão identificada, sem inventar autoria isolada do arquivo ou dependência histórica instalada. | API de release/tag já preservada em `fontes/verificacao-bibliografica-atual-v1/`. Conferir entrada renderizada, nota de versão, vínculo ao código consultado e limite histórico. Manter os registros bibliográficos históricos intactos. |

## Ordem

1. Receber os pareceres locais estáveis e guardar seus hashes antes de modificar as fontes congeladas; incorporar também outros achados confirmados dessa rodada.
2. Aplicar reparos mínimos no piloto HTML/roteiro, com a skill científica nos trechos alterados. Não editar o artigo publicado, os dados, o código da pesquisa ou a dissertação nesta tarefa.
3. Compilar conteúdo, executar testes/build/navegador e exportar o PDF correspondente, sem esperar um suposto término global para conferir a renderização.
4. Gerar captura científica v5 em caminhos novos e retomar do review v4, preservando fila/histórico. Reconciliar somente os julgamentos cujos textos, fontes, imagens e condições continuarem demonstravelmente correspondentes; reexaminar os afetados.
5. Gerar inventário visual novo sem sobrescrever os anteriores. Confirmar igualdade dos pixels não alterados e reabrir todos os alvos alterados; hashes novos não são aprovação automática.
6. Atualizar andamento, executar gates diagnósticos e enviar pacote seletivo com push verificado. Manter os critérios não examinados abertos.

## Fora deste pacote

Achados da rechecagem atual: recuar o motivo da capa para respeitar a margem nominal sem reduzir 24 px; definir token na fala 36 e rever a dependência na 41. Os pareceres v1 de reparos visuais e semântico 32–45 foram congelados antes de qualquer correção adicional.

Novo lote: aumentar somente a última coluna do motivo da capa para 200 px, deslocando a composição à esquerda sem reduzir título ou rótulos; abrir a fala 36 com definição atribuída à documentação primária Google, delimitar os contadores recebidos e o prefixo comum, e acrescentar a referência completa na 45. Aceitação: conferir geometricamente a margem em screen/print, abrir capa e bibliografia nas duas mídias, confirmar ausência de cortes/colisões e reexaminar 35→36→37 e 36→41. O novo teste de preservação da definição/citação falhou antes do reparo; isso não aprova seu suporte científico.

Sem novo experimento, promessa de duração, inferência causal sobre a ontologia, aprovação integral ou alteração das outras frentes do repositório. Os avisos remotos IBGE/CAIXA/ACM e o confronto semântico das erratas continuam acompanhados; os originais já disponíveis não precisam ser pedidos novamente.
