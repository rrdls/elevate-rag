# Resultados das etapas — ENIAC 25 e 26

Escopo autorizado: ampliar somente os dois slides da versão ENIAC, suas notas e a fala oral, mantendo o tema navy/teal, a tipografia, a sequência e os resultados das demais telas. Público e duração permanecem os da apresentação existente; a duração planejada exige ensaio.

1. Ler os seis relatórios preservados da proposta, dos dois modelos em k = 5, 10 e 15. Importar valores e denominadores, sem nova execução experimental. O artigo fornece o recorte Gemini/15; a dissertação já compara ambos os modelos em k = 15.
2. No slide 25, apresentar quatro linhas com métrica e os dois modelos. Explicitar que os valores são iguais nos três k, conferindo essa igualdade antes de consolidar. No slide 26, apresentar as seis combinações com F1 geral e condicionado e seus denominadores.
3. Reutilizar o padrão das tabelas existentes, com fontes de corpo preservadas. Atualizar notas curtas e roteiro oral, incluindo a diferença entre subconjuntos condicionais e o limite causal.
4. Conferir dados contra os relatórios, executar testes/build, navegar nas telas e nas notas, exportar PDF e confrontar tela/impressão. Inspecionar as duas páginas alteradas e verificar a conservação das demais. Aplicar revisão científica localizada às proposições novas e às fronteiras 24→25→26→27.

Critérios de conclusão: os seis pares modelo/k estão cobertos, sem números inventados ou denominadores omitidos; título, moldura e tema permanecem consistentes; texto não corta nem sobrepõe; notas e roteiro oral correspondem ao conteúdo; PDF atual e URL local funcionam. A versão completa e os documentos científicos de origem permanecem preservados.

Fontes: `artefatos-artigo/template-latex/sbc-template.tex`; `dissertacao-nova-versao-template-ufsc/textos/resultados-discussao.tex`, seção de etapas; `src/chain_kg/results/*consolidated-spreadsheet*/report.json`; `src/evaluation_kg/evaluator.py`.

Revisão operacional e resultados dos testes serão registrados em `compacta/REVISAO.md`. Alterações preexistentes em outras frentes serão preservadas.

## Execução concluída

A sequência foi ampliada simultaneamente por outra frente: os conteúdos antes chamados25/26 estão nas telas atuais26/27, identificados pelos títulos e sourceId42/43. A nova ordem foi preservada. Dados são lidos diretamente dos seis relatórios pelo compilador compacto; a consolidação da primeira tabela exige igualdade dos quatro indicadores entre k. As fontes e a apresentação completa permanecem intactas.

Conferência final: tabelas e notas no DOM, 76 testes, build, navegador38/38 e PDF38 páginas passaram. Tela/impressão: zero divergência material e fontes conferidas. Páginas26/27 inspecionadas visualmente; revisão científica integrada em `validacao/cientifica/resultados-completos-v2.gate.json` (41 unidades,486 critérios,sem pendência). v1 permanece histórico; v2 reexamina a mudança do roteiro global por uma definição de token23, com26/27 preservados. Relatório operacional em `compacta/REVISAO.md`.
