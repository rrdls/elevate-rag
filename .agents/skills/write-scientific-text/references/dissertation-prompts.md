# Prompts da aplicação na dissertação

## Exigência do autor e escopo

O autor exige mostrar os prompts efetivamente usados pela aplicação, incluindo a pipeline guiada pelo grafo e as baselines. Uma menção a LLMs, um diagrama de etapas ou a promessa de disponibilizar código não satisfaz essa exigência. Aplicar esta orientação à dissertação sobre vinculação de descrições de documentos da construção a serviços SINAPI; não impor sua organização a outros trabalhos.

## Localização planejada

Usar os destinos abaixo como referência da estrutura inspecionada em `dissertacao-final/ArquivoPrincipal.tex`; se a organização mudar, acompanhar a função da seção, não fixar os números dos capítulos.

- **Abordagem — `capitulos/abordagem.tex` (capítulo 6):** apresentar os prompts junto à explicação dos estágios da pipeline e à demonstração de entrada, decisões intermediárias e saída. Incluir exemplos legíveis e comentados, explicando instruções fixas, evidência fornecida pelo grafo, variáveis preenchidas e contrato de saída. Cobrir as chamadas ativas de classificação, resolução de componentes/atributos e desambiguação, conforme a implementação efetivamente utilizada. Distinguir instruções ao modelo das validações executadas pelo código.
- **Baselines — descrição dos comparadores na abordagem e `capitulos/configuracaoExperimental.tex` (capítulo 7):** mostrar o prompt de desambiguação ou outras chamadas LLM que cada comparador realmente executa. Explicitar a entrada e os candidatos disponíveis, as diferenças em relação à proposta e eventuais instruções compartilhadas. Distinguir a configuração histórica `B_ARTICLE` da configuração `B_STRONG` selecionada e congelada; não atribuir à baseline os estágios de classificação do grafo. Se uma configuração não usar LLM, registrar a ausência de prompt nessa configuração.
- **Apêndice — `textos/apendices.tex`:** reunir os templates completos usados nas configurações relatadas, com identificadores e remissões a partir do corpo. Preservar o texto e o idioma originais, papéis das mensagens, placeholders, exemplos e schemas que integrem a entrada do modelo. Separar template de instância preenchida. Listas dinâmicas extensas podem ficar no snapshot rastreável da execução, com a regra de montagem e um exemplo compreensível no texto; não apresentar uma abreviação como prompt integral. Com autorização do autor, esquemas extensos de resposta podem ser representados no apêndice por um quadro de campos e restrições e por exemplos JSON rotulados. Vincular a versão integral e imutável, validar os exemplos contra os esquemas e distinguir as restrições estruturais das validações adicionais do programa.
- **Configuração experimental:** associar cada prompt à versão/commit ou snapshot e hash, modelo, parâmetros e schema empregados. Registrar alterações realizadas no desenvolvimento e a versão congelada antes do teste. Conferir esses vínculos com os manifestos reais, sem presumir que o código atual reproduz o experimento histórico.

## Fontes e condições de encerramento

Consultar o código que monta e envia as mensagens e os traces das execuções relatadas. `src/semantic_baseline/prompts.py`, `src/chain_kg/pipeline.py` e os módulos chamados por eles são pontos de partida; um documento de prompts revisados, isoladamente, não comprova uso em execução.

Manter um inventário por configuração e etapa com: fonte/versionamento, template, campos dinâmicos, saída esperada e localização no corpo/apêndice. Conferir que todas as chamadas LLM efetivamente usadas estejam contempladas. Os exemplos preenchidos devem corresponder a traces identificados; exemplos sintéticos precisam ser rotulados e não substituem evidência de execução. Não inserir gold nas entradas para ilustrar um resultado.

Antes de encerrar a documentação da abordagem e dos comparadores, verificar exemplos comentados no corpo, templates completos referenciados, correspondência com as versões experimentais e cobertura do inventário. Aplicar a revisão científica da skill à prosa, às legendas e às conexões quando forem redigidas. Ausência de trace ou de versão histórica deve permanecer como pendência explícita, sem fabricar conteúdo nem declarar reprodução completa.

Este registro estabelece trabalho futuro. Não significa que os prompts já foram incorporados à dissertação e não autoriza, por si só, editar capítulos, executar experimentos ou modificar os prompts da aplicação.
