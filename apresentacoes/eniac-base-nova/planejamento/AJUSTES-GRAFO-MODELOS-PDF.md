# ENIAC — grafo, modelos, ordem e seleção de páginas PDF

19/10/2026. Escopo: versão ENIAC, sem alterar a completa, dados ou experimentos. Público de Computação, sem pressupor Engenharia Civil. Skills: slides HTML e escrita científica. Pedido integral preservado no arquivo de entrada informado pelo autor; itens abaixo usam títulos/tipos estáveis, não números que mudarão ao reordenar.

## Pacotes e critérios

1. **Recorte do grafo (atual14/scope):** acrescentar quantidade de classes, grupos funcionais, componentes e demais estatísticas pertinentes. Confrontar artigo e RDF, distinguindo recorte publicado de grafo global/snapshot atual; não renomear grupos normalizados como grupos funcionais. Manter ilustrações.
2. **Diagnóstico (caixinhas, atual29/trace):** usuário mencionou28, mas28 atual é tabela de saídas vazias; a descrição identifica29. Explicar função diagnóstica sem repetir pipeline. Priorizar o que cada evidência permite localizar, separando local de perda, hipótese de motivo e causa não demonstrada; não inventar contagem/erro observado.
3. **Desempate:** conferir backends e união/corte global no código; responder sobre empate no top10 e registrar regra no slide/fala de recuperação, sem prometer manter todos os empatados.
4. **Importância da entrega:** explicitar contribuição de representação SINAPI reutilizável para a construção civil e seu uso neste trabalho; não alegar adoção ou impacto medido sem evidência.
5. **Modelos/condições:** mostrar LLMs, embedding e lexical com especificações, condições e justificativa efetivamente documentadas. Artigo é autoridade experimental; código é evidência adicional explicitamente delimitada. Janela de contexto não informada não será inventada nem substituída por ficha atual como configuração histórica. Reservar tela própria se necessária à legibilidade.
6. **Relacionados:** ajustar lacuna existente: classificação/extração versus vinculação a códigos de catálogo, delimitada aos trabalhos comparados e sem negar Entity Linking em toda literatura ou ocultar trabalhos próximos.
7. **Espaçamento exemplo da torneira (atual09):** mais respiro abaixo da faixaLLM e no painel da descrição, mantendo quatro atributos, caixas e setas sem colisão.
8. **Fluxo geral08:** acrescentar RDF no nó do grafo, sem alterar diagrama, etapas ou arestas além desse rótulo autorizado.
9. **Ordem:** atuais10(ontologia) e11(TBox/ABox) antes do atual09(exemplo da pipeline); renumerar deck, falas e links correspondentes.
10. **Ocultação PDF:** campo `hiddenInPdf` no plano compilado, independente do índice. Marcar os atuais12/document-tree,13/construction e15/attributes; conservar na web e indicar discretamente “Oculto no PDF”. Impressão do navegador e script usam a mesma seleção. Recibos e cotejo distinguem número da tela e páginaPDF.
11. **Nome:** exportação ENIAC canônica em `validacao/compacta/31314.pdf`; preservar alias compatível quando útil, com bytes iguais, sem PDF antigo disfarçado de atual.
12. **Planilhas19:** concatenar Descrição+Item na mesma coluna, sem colunaItem separada. Informar que é vista preparada das linhas reais, não transcrição literal do layout original; manter quantidade/unidade/origem e sincronizar fala.
13. **Acréscimo durante a execução:** destacar também “Serviços e quantidades”03 com o tratamento de “Catálogo de serviços”, apenas na ENIAC. Conferir margens/ícones/setas e regenerar oPDFfinal, sem modificar a fala se o texto permanecer igual.
14. **Reposicionamento posterior:** “O recorte do grafo avaliado” imediatamente antes de “Fluxo de vinculação no exemplo da torneira”. Nova ordem09ontologia/10TBox/11recorte/12fluxo; documentação13e construção14continuam ocultas por suas flags, assim como atributos15. Revalidar sequência, transições ePDF, sem mudar as proposições científicas.

## Organização do trabalho

Coordenador: plano/ordem/conteúdo/layout/roteiros e integração. Revisor`graph_counts_tiebreak`: RDF e ranking. Revisor`model_specs_related_gap`: artigo/código/justificativa/lacuna. Agente`pdf_visibility`: implementação e testes da seleçãoPDF, sem editar compilador/roteiros. Arquivos de produção têm um responsável por vez. Conferência final pelo coordenador e revisor disponível, sem duplicar auditoria da apresentação inteira.

Verificação: build/testes existentes e testes do novo contrato de visibilidade; navegador todas as telas/notas e sinalização; PDF somente telas permitidas, ordem,16:9, fontes/texto e comparação com a web. Inspeção direta das telas alteradas e dependências, preservação comprovada das demais. Gate científico localizado para proposições novas/alteradas, não cópias repetidas de DOM/notas. Registrar ressalvas/fontes realmente pendentes. Commit/push por pacote coerente, com checkpoints de rascunho em trabalho prolongado.

**Estado final: 14 itens implementados e conferidos.** 39 telas web / 36 páginas no PDF `31314.pdf`; atuais13/14/15 ocultos só no PDF. Recorte11 imediatamente antes do fluxo12. Modelos22 novo; diagnóstico30 reformulado;03 recebeu destaque adicional. Roteiros sincronizados, retomada contextual v2 aceita (16 unidades/181 critérios), build/80 testes/navegador/print passados. [Relatório único e conservação](../compacta/REVISAO.md). Tempo curto planejado11:40+0:20, exemplos opcionais10/12 fora desse orçamento; confirmação exige ensaio. Não foram fabricadas janelas de contexto ou motivações ausentes nas fontes. Commits recuperáveis feitos durante a execução; envio e hash efetivo serão informados na entrega.
