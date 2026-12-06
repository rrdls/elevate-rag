# Reexame do coordenador — resultados e referências v9

Escopo examinado: **39 pares C02/C03/C04**, telas 32–40 e 43–46. Resultado localizado: **30 PASS e 9 NA**, sem aprovação de C01/F21 ou da apresentação integral. Responsável `/root`, em 18/10/2026 UTC. Público do congresso: Computação, sem conhecimento de Engenharia Civil pressuposto. Não houve redação de conteúdo científico novo nos slides ou na fala.

## Correspondência e observações

O coordenador abriu individualmente as 13 screenshots e os 13 rasters PDF atuais. O [recibo de correspondência](correspondencia.json) identifica hashes e quantidades por tela, fala, objetos HTML/SVG e cada julgamento de origem. Comparação literal inclui o corpo completo dos objetos, não apenas seu texto; exclui somente o artigo envolvente, o rodapé e os metadados de screenshot, que mudaram com a contagem/posição. O rótulo acessível do artigo só normaliza o índice da tela. Não se normalizam palavras, valores, geometria ou setas do corpo.

| Tela atual | Confronto do coordenador e limite |
| --- | --- |
| 32 | Seis pares modelo/k, séries identificadas, escala 0–100 e destaque 342/354 versus 292/354. A fala separa maior Hit absoluto de maior diferença; não atribui o efeito isoladamente à ontologia. Corpo, 26 textos SVG e fala correspondem ao parecer original. |
| 33 | Candidatos com ao menos um alvo: 345/354 e 294/354. Os três casos de diferença para 342 são limitados à condição apresentada, não uma garantia de que toda seleção futura pertencerá à lista. Legenda não promete recuperar todos os alvos. |
| 34 | As quatro linhas são diagnósticos marginais com n=354; classe usa F1, as outras usam Hit. O aviso de não funil é visível: 98,31% após 97,74% não é mostrado como crescimento de sobreviventes de um único funil. |
| 35 | Top-1 definido na tela; 348 e 325 são subconjuntos distintos. A média é por descrição e o aviso rejeita efeito causal demonstrado. Não há uma intervenção de correção a inferir dos dois painéis. |
| 36 | Corpo/tabela preservados. A fala atual coincide literalmente com a rechecagem v6, que define token antes dos números, explica o contador de metadados e a atribuição do prefixo compartilhado. C02 deriva dessa rechecagem efetiva, não do FAIL histórico. Os motivos C03/C04 foram atualizados para não repetir a antiga falta de definição como se ainda existisse. |
| 37 | Todas as 12 contagens e N=354 preservados; 23→24 e 5→6 não foram ocultados. Ausência de código não é toda forma de erro nem rejeição correta de negativos. A transição após 36 muda explicitamente de consumo para estado da saída. |
| 38 | Cinco estados e quatro setas de progressão; círculos representam apenas alvos hipotéticos. A ausência após recuperação/corte não afirma lista inteiramente vazia. A legenda diferencia conceito de caso observado; não inventa predicados RDF ou acesso ao raciocínio interno. |
| 39 | Duas classes/três projetos são o recorte, não cobertura nacional. O escudo está rotulado como alcance da evidência, não certificação. Referência assistida e falta de segunda anotação documentada continuam declaradas. |
| 40 | Quatro direções de investigação, com verbos e aviso de futuro. Ordinais 01–04 não são dados quantitativos: C04 NA. Pós-validação não foi retroativamente transformada em etapa executada. |
| 43 | Antiga 42, agora após a capa repetida. Cinco entradas de domínio/vinculação/medidas, sem relação diagramada nem tabela quantitativa. C02 examina seu papel já preparado, não aprova identidade/suporte integral. |
| 44 | Antiga 43. Quatro títulos identificam os trabalhos discutidos; não acrescentam uma arquitetura executada nem comparação quantitativa. C03/C04 NA, sem converter abstract consultado em leitura integral. |
| 45 | Antiga 44. TBox/ABox, RDF e NeOn remetem a 11/12/14. A fala de 14 agora diz ajustes declarados, sem mudar a ressalva de que NeOn não foi integralmente executada. Página, volume e datas são identificadores bibliográficos, não resultados empíricos. |
| 46 | Antiga 45, comparada à v6 com seis entradas. Google identifica a definição preparada em 36; não introduz um mecanismo novo nesta página. A fala continua distinguindo fonte consultada de ambiente histórico. C03/C04 NA não resolve identidade, direitos ou estado remoto das publicações. |

## Dependências efetivamente reexaminadas

As falas e os textos das 18 preparações 11/12/14–22/25–31 foram comparados. Três diferenças foram delimitadas e examinadas, em vez de apagadas pelo normalizador:

- **14:** a troca de “corrigem classificações” por “aplicam ajustes de classificação declarados” restringe a alegação de curadoria; a frase sobre reúso NeOn e a negação de execução integral permanecem literais. O papel da referência em 45 não mudou.
- **28:** a nova legenda separa a origem dos códigos SINAPI da aceitabilidade anotada no estudo. A definição do conjunto aceitável e toda a fala permanecem idênticas; a métrica de presença em 30/32–37 não recebeu outro denominador nem novo padrão de referência.
- **31:** somente o título foi tornado organizacional. As definições, o exemplo sintético PVC/100 versus 75 mm, a regra de denominador zero e a média por descrição permanecem literais. A preparação de F1 usada em 34/35 continua acessível antes dos resultados.

Na **15**, texto, números e fala são preservados; as ilustrações foram substituídas conforme pedido e examinadas em seu pacote próprio. Elas não mudam o significado das duas classes usado em 39. **Não se aprova C04/15:** a convenção dos totais 133/1.227 continua pendente e não é necessária para interpretar os denominadores experimentais deste lote.

## Fontes e cálculo

Os 43 arquivos primários declarados pelo parecer, exceto o componente HTML modificado, conservaram seus hashes. O componente foi recuperado do commit `2845e49dfa1f10bac469dde3c2e6d9efff2ce1d8`; seus casos de resultados, limitações/agenda e referências, bem como funções auxiliares de gráfico/link, coincidem literalmente com os atuais. Mudanças em gold/fechamento não foram dispensadas por um novo hash global.

O coordenador releu o [artigo, resultados e limites](/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.tex:160), o [extrator de uso](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:91) e a [agregação efetiva](/home/rrdls/eqm-code-renato-ramos/src/evaluation_kg/evaluator.py:858). Total informado prevalece sobre entrada+saída; reasoning não é somado novamente; médias só usam registros com dados de tokens. O reexame anterior de prefixos/contadores permanece documentado, sem inferir toda tentativa física falhada.

O recálculo dos 4.248 arquivos individuais é **histórico**, preservado no parecer original. Este pacote relê/vincula os 12 relatórios, resultados e código por bytes inalterados; **não alega nova recontagem integral nem nova rodada experimental**. As 24 barras atuais conservam todos os atributos geométricos verificados pelo parecer. Não houve alteração de dado para fazer a narrativa passar.

## Decisão e regressão

Aplicar somente o delta após os discriminadores e a conferência dos vínculos atuais. Preservar literalmente os outros 518 objetos, inclusive C01, deck e C04/15. Fechamento 41 e capa 42 continuam fora deste pacote. O gate visual integral deve continuar rejeitado enquanto restarem UNKNOWN; o registro científico não recebe aprovação por estes 39 testes de formato/semântica.
