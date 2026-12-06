# Replanejamento da apresentação ENIAC

Estado: planejamento de produção, com texto integral salvo em `ROTEIRO-FALA.md`. Não é aprovação de slides ainda inexistentes. Nesta etapa não criar imagens, não renderizar nem alterar o projeto no Codex Slides. A redação da fala e sua conferência precedem a criação visual.

## 1. Contrato atualizado

- Público: cientistas da computação, sem pressupor conhecimento de Engenharia Civil, SINAPI, código, artigo ou dissertação.
- Ocasião: apresentação do artigo em congresso; dez minutos para fala e cinco adicionais para perguntas.
- Orçamento: nove minutos planejados, com um minuto de margem para pausas e transições. Não equivale a ensaio humano cronometrado.
- Base explicativa: dissertação atual revisada, sobretudo introdução, construção do grafo, método, avaliação e resultados; conferir o que descreve a implementação no código, não apenas nos documentos de apresentação do projeto.
- Identidade do estudo: título original do artigo e seus autores. A dissertação ajuda a explicar, mas não transforma a apresentação em uma defesa de todos os capítulos.
- Destaque: ontologia, construção do grafo e uma instância concreta devem constituir uma contribuição reconhecível, não infraestrutura escondida atrás do modelo de linguagem.
- Estilo: recuperar a composição ilustrada do piloto aprovado; paleta e tipografia sozinhas não comprovam fidelidade.
- Roteiro de estudo: texto integral da fala, em português, com tempos e transições; não apenas tópicos.
- Terminologia pública: método proposto, proposta com grafo, grafo de conhecimento desenvolvido na pesquisa. Não apresentar o identificador interno do código como nome do trabalho ou produto. Não sugerir que o grafo seja um artefato oficial da CAIXA.
- Capa: o maior destaque é *Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items*. Renato Ramos e Renato Fileto: UFSC; Diego Calvetti: Pontificia Universidad Católica de Chile.

## 2. Diagnóstico da versão anterior

A versão anterior passou nos exames de texto/números daquele escopo, mas não atendeu à direção de arte e à narrativa agora explicitadas. O planejamento não transfere aquela aprovação para a versão nova.

O problema não foi apenas uma cor: o tubo tornou-se um ícone pequeno, a ontologia virou uma fila de cartões genéricos e a capa subordinou o título original a um título novo. A fala começou pelo exemplo sem preparar suficientemente a função do catálogo no domínio. Repetir “no exemplo do artigo” também estabelecia uma referência desnecessária para quem estava conhecendo o trabalho naquele momento.

Correções de rota:

1. Contextualizar o trabalho de identificação antes de apresentar a solução.
2. Mostrar por imagem por que a condição de instalação distingue serviços.
3. Dar espaço próprio ao esquema, à construção documental e ao grafo concreto.
4. Fazer o mesmo exemplo atravessar problema, representação e aplicação.
5. Explicar o comparador e as medidas sem transformar dependências de recuperação em assunto principal.
6. Reduzir o inventário de números falados; preservar condições e resultados completos no material de apoio.
7. Verificar fidelidade visual e conteúdo científico separadamente.

## 3. Fio condutor

Percurso proposto:

**descrição de projeto → necessidade de identificar um serviço de referência → distinções técnicas que o texto pode omitir → conhecimento representado explicitamente → construção do grafo → uso na vinculação → comparação experimental → resultado, contrapartida e limites.**

O espectador deverá conseguir responder, a cada passagem:

- Contexto: o que entra e que entidade se quer identificar?
- Problema: por que não basta reconhecer a palavra “tubo”?
- Ontologia: quais distinções decidimos representar?
- Construção: de quais documentos e transformações vieram os registros?
- Instância: como uma composição concreta fica representada?
- Método: como a descrição é interpretada e como a estrutura é consultada?
- Avaliação: contra o que se comparou e o que conta como acerto?
- Conclusão: o que foi observado, com qual custo operacional e sob quais limites?

Não organizar a fala como leitura do sumário da dissertação. Usar sua decomposição conceitual para construir uma história oral curta.

## 4. Roteiro estrutural e orçamento

Onze slides principais. A quantidade não é o critério de duração: cada tela tem função e orçamento próprios. O bloco de representação ocupa 2min40; com a aplicação, são 3min50 dedicados ao núcleo técnico.

| Slide | Função | Tempo | Acumulado | Pergunta que precisa ficar resolvida |
| --- | --- | ---: | ---: | --- |
| 1 | Título e autoria | 20 s | 0:20 | Qual trabalho está sendo apresentado e por quem? |
| 2 | Contextualização civil e tarefa | 45 s | 1:05 | O que uma descrição de projeto precisa encontrar no catálogo? |
| 3 | Ambiguidade técnica e objetivo | 55 s | 2:00 | Como condições de instalação distinguem serviços e por que admitir alternativas? |
| 4 | Modelagem ontológica | 55 s | 2:55 | Quais entidades/relações compõem o esquema proposto? |
| 5 | Construção do grafo | 60 s | 3:55 | Como a documentação se transforma em registros estruturados? |
| 6 | Um serviço no grafo | 45 s | 4:40 | Como as escolhas de modelagem aparecem em uma instância concreta? |
| 7 | Vinculação orientada pelo grafo | 70 s | 5:50 | Onde o modelo interpreta e onde há consultas e ordenação? |
| 8 | Comparação experimental | 60 s | 6:50 | Quais métodos, entradas, limites e regra de acerto foram comparados? |
| 9 | Resultado principal | 60 s | 7:50 | Que diferença foi observada e em quais condições? |
| 10 | Contrapartida e limites | 40 s | 8:30 | O que o resultado exige e o que não demonstra? |
| 11 | Contribuições e fecho | 30 s | 9:00 | Qual contribuição o público deve levar consigo? |

Os cinco minutos de perguntas são externos aos nove minutos planejados. Apoios não entram na sequência de fala nem justificam ultrapassar o limite. Não inserir um slide principal novo sem retirar ou redistribuir tempo.

## 5. Storyboard por slide

### 1 — Capa

Função: situar o estudo, não apresentar uma segunda manchete concorrente.

Conteúdo: título original completo; nomes; afiliações corretas; ENIAC como assinatura discreta. Não exigir que o apresentador leia o título inteiro em inglês antes de explicar o assunto.

Composição: título em três ou quatro linhas, com peso dominante; branco, navy e destaque teal em parte do título. Autoria abaixo. Um pequeno motivo visual de texto, relações e código pode acompanhar, mas não competir com o título. Não colocar o antigo título em português acima do original.

Saída narrativa: anunciar o problema de associar descrições a serviços de um catálogo técnico.

### 2 — Contextualização: da descrição ao serviço de referência

Função: ensinar o contrato de domínio a cientistas da computação, antes da arquitetura.

Conteúdo a preparar: linha descritiva de projeto, catálogo SINAPI e serviço de referência; deixar clara a diferença entre um objeto/material mostrado e o serviço de fornecimento/instalação identificado. Delimitar identificação de serviço versus cálculo de um orçamento completo. Definir SINAPI na fala ou legenda antes de depender da sigla.

Composição inspirada diretamente no primeiro piloto: desenho grande do tubo; trecho de descrição associado; representação limpa de consulta ao catálogo. O desenho deve ocupar área que permita reconhecer corpo e encaixe, não um pequeno ícone dentro de um cartão vazio. Não apresentar um código como resposta definitiva antes de discutir a condição ausente.

Exemplo recorrente: tubo PVC para esgoto, dimensão nominal de 100 mm. Apresentar diretamente, sem “no exemplo do artigo” ou pressuposto de leitura anterior.

Saída narrativa: o público entende a entrada e a entidade de saída; falta discutir o que permite distinguir serviços.

### 3 — Problema: o mesmo tubo em posições diferentes

Função: tornar a ambiguidade tecnicamente visível e formular a necessidade da pesquisa.

Conteúdo a preparar: ramal, prumada e subcoletor aéreo como condições distintas; posição ausente na descrição; códigos alternativos da referência. Encerrar com o objetivo de investigar vinculação orientada por conhecimento explícito do catálogo.

Composição: corte esquemático de edificação, com três trechos identificados por chamada e pequena legenda. Repetir o tubo da tela anterior como detalhe ampliado; associar cada condição a sua alternativa de serviço sem selos de “resposta garantida”. Um marcador curto destaca a informação ausente.

Precisão: identificar o subcoletor antes da tubulação enterrada; não conduzir esgoto por uma representação de ventilação; não desenhar um projeto executivo. O esquema precisa ser tecnicamente conferido e identificado como didático, sem escala, com sentido de escoamento e chamadas. Cada código identifica o serviço de fornecimento/instalação naquela condição, não o tubo isolado; trechos horizontais não são automaticamente o mesmo serviço. As posições e os códigos precisam de crédito documental.

Saída narrativa: indicar quais diferenças técnicas a representação precisa conservar.

### 4 — Ontologia: o que decidimos representar

Função: valorizar as decisões de representação como parte da pesquisa.

Conteúdo a preparar: tipos de entidade e propriedades do projeto. Mostrar uma projeção pequena do esquema, não oito tipos e todas as arestas. Distinguir esquema de registros concretos; TBox/ABox podem aparecer como nomenclatura secundária, com definição curta, e não como jargão pressuposto.

Composição: rede com predicados nomeados, não uma fila de ícones. Serviço, componente, caderno e característica/valor são as relações centrais do recorte ilustrado. Uma pequena contraposição esquema/registro prepara a instanciação da tela6, sem duplicar seu grafo completo.

Precisão: separar classe do vocabulário de categoria SINAPI; não desenhar INHI como subclasse de serviço. Não acrescentar domínios, alcances, cardinalidades ou inferência automática não demonstrados. Não desenhar Serviço → Atributo → Valor como se essa fosse a ligação usada na consulta: o serviço usa o predicado DIMENSAO_NOMINAL para apontar ao recurso de valor; o recurso Atributo organiza possibilidades em outra camada. A projeção de tipos não deve parecer uma tripla concreta ou um axioma de domínio/alcance. Explicar a função de organização/consulta sem prometer certificação técnica.

Saída narrativa: perguntar como preencher esse modelo com conhecimento documental real.

### 5 — Construção: da documentação ao grafo

Função: mostrar o trabalho de construção, evitando uma seta mágica PDF → grafo correto.

Conteúdo a preparar: documento e árvore de fatores; leitura do caminho ativo com apoio multimodal; associação de composição/código e origem; organização dos componentes; emissão de entidades/relações. A orientação de reengenharia pode ser citada sem alegar cumprimento integral de uma metodologia não documentada.

Composição: uma sequência de estados: recorte documental real → caminho estruturado/enriquecido → escolhas de representação/normalização → rede resultante. Cada estado deve conter algo reconhecível do mesmo exemplo, não quatro ícones genéricos. Dar espaço ao caminho real componente em ramal → 100 MM.

Precisão: não inventar um nó separado MATERIAL=PVC no caminho real de89714; nessa árvore, o material integra o nome do componente. Não misturar uma figura de documento real com campos fictícios como se tivessem sido extraídos. Distinguir construção desde documentos da materialização/manutenção atual; detalhes de JSON-LD/Turtle ficam em nota ou apoio se não forem necessários ao argumento central.

Saída narrativa: mostrar o que ficou efetivamente representado.

### 6 — Grafo concreto: um serviço e seus vínculos

Função: concretizar o esquema e demonstrar a utilidade das relações.

Conteúdo a preparar: serviço89714, componente original instalado em ramal, caderno de esgoto, dimensão nominal100MM e relação com a família normalizada TUBO. Identificar que é um subgrafo selecionado e abreviado para apresentação, não a totalidade do artefato.

Composição: serviço central ligado aos objetos correspondentes; rótulos curtos e direção real das relações. Mostrar a normalização original → família e, com linguagem visual diferente, a navegação inversa usada para expandir a família. Código como informação do registro, não classe ontológica.

Precisão: recursos e valores literais não são intercambiáveis; a dimensão é representada no grafo por recurso de valor com rótulo. A ligação concreta é serviço — DIMENSAO_NOMINAL → recurso 100_MM, não um caminho que passe pelo recurso Atributo. Agrupamento não é igualdade entre serviços. A aresta original → normalizado tem nome normalizadoComo; a navegação inversa deve usar legenda/traço próprios, não uma segunda propriedade inventada. Mostrar apenas contagens que tenham universo e versão claros; 3.174 designa o recorte avaliado, não todo o SINAPI.

Saída narrativa: a representação está pronta para fornecer opções e candidatos ao método.

### 7 — Como a descrição percorre essa representação

Função: aplicar o grafo à vinculação sem subordinar retroativamente toda a contribuição ao modelo.

Conteúdo a preparar: três macrooperações — interpretar, consultar, selecionar — com as sete etapas preservadas em rótulos secundários. Mostrar os estados do tubo: contexto de esgoto, família TUBO, dimensão, expansão, candidatos, decisão solicitada. Explicar k candidatos e até3 saídas.

Composição: três zonas amplas como no segundo piloto; o grafo concreto permanece reconhecível no centro. As cinco primeiras decisões não viram cinco robôs. Usar detalhes do mesmo exemplo para mostrar transformação de informação.

Precisão: separar filtros estruturais de pontuação por coincidências; não afirmar que todo atributo é filtro obrigatório. Instruir copiar códigos não é prova de validação final de pertencimento. Sete etapas não são sete chamadas obrigatórias. Não apresentar uma execução didática adaptada como trace real.

Saída narrativa: explicar como esse método foi comparado com outra maneira de gerar candidatos.

### 8 — Avaliação: duas rotas e uma regra de acerto

Função: permitir interpretar o experimento, não ensinar todas as dependências de recuperação.

Conteúdo a preparar: entradas comuns; referência não vazia; dois modelos e três limites de candidatos; proposta e comparador híbrido seguido de modelo. Explicar busca por vetores e por termos, fusão por posições e lista final, sem usar marca de banco de dados como mecanismo. Definir Hit@3 como presença de ao menos um código aceitável entre até3 saídas.

Composição: duas pistas com mesma entrada/limite de saída; na pista híbrida, distinguir os dois sinais e a fusão. A amostra e os parâmetros são apoio visual, não uma coleção de números soltos. Usar o exemplo anterior para ilustrar por que a referência admite alternativas.

Precisão: comparação de implementações completas, não ablação causal da ontologia. Não dizer que os contextos e controles finais são idênticos. Detalhes de cosseno, BM25, RRF e ambiente histórico podem ficar em apoio, mas a transformação principal deve ser explicada na tela/fala.

Saída narrativa: o público sabe o que a taxa seguinte mede e o que ela não mede.

### 9 — Resultado principal

Função: apresentar uma observação comparativa legível, sem ler doze percentuais.

Conteúdo a preparar: todos os seis pares de Hit@3 visíveis; destaque de uma condição identificada; denominador e limites. A fala orienta a leitura e destaca a comparação da melhor condição sem misturar modelos ou limites de candidatos.

Composição: dois painéis com eixos e séries idênticos, ou um gráfico de pontos pareados com seis linhas, conforme teste de legibilidade. Escolher apenas um desses formatos. Número-chave e contraste visual devem recuperar a hierarquia do piloto; eixos e comprimentos continuam exatos.

Precisão: nenhum gráfico quantitativo será desenhado por modelo de imagem a partir de números em prompt. A geração nativa do slide poderá usar o gráfico exato como asset. Preservar N354, condições, percentuais versus pontos percentuais e caráter descritivo.

Saída narrativa: passar do resultado ao consumo e ao alcance, sem sugerir superioridade universal.

### 10 — Contrapartida e limites

Função: apresentar o compromisso e calibrar a conclusão.

Conteúdo a preparar: consumo registrado de tokens na mesma condição destacada; recorte técnico/positivo; anotação assistida e ausência de segundo anotador documentado; comparação descritiva de sistemas completos. Nem todos os detalhes precisam virar bullets, mas os limites essenciais devem sobreviver na fala.

Composição: um contraste operacional curto e duas ou três restrições agrupadas. Não transformar a tela em lista defensiva de seis ameaças nem esconder todos os limites em letras mínimas.

Precisão: parear literalmente o consumo com o resultado da mesma condição: Gemini 3.1 Flash Lite, k=15, razão de tokens médios atribuídos de 2,64×. Não combinar o Hit@3 dessa condição com a razão de 5,66× de k=5 sem anunciar a mudança. Tokens não são custo monetário, latência ou total físico de requisições compartilhadas. As entradas sem referência não foram avaliadas como rejeições corretas. O resultado da vinculação não valida isoladamente toda a ontologia ou um orçamento completo.

Saída narrativa: delimitar exatamente a contribuição a sintetizar.

### 11 — Fecho

Função: retomar os três produtos conectados, sem novidade.

Conteúdo: representação construída, método de uso e evidência comparativa delimitada. Um próximo passo pode aparecer como proposta, sem promessa de capacidade já avaliada. Encerrar antes de consumir o minuto de margem e abrir os cinco minutos de perguntas.

Composição: retomar documento → representação → vinculação em uma síntese visual simples. Agradecimento e nomes em posição secundária. Sem nome interno, novo slogan ou novo resultado.

## 6. Direção de arte e assets

O piloto é a referência de composição. Reutilizar a linguagem de ilustração técnica, contraste navy/teal, espaços e hierarquia. Não reutilizar automaticamente seu conteúdo, marca interna, numeração ou defeitos.

| Asset futuro | Onde | Função | Estratégia proposta | Condição bloqueante |
| --- | --- | --- | --- | --- |
| Tubo PVC ilustrado grande | 2,3,7 | Reconhecer o objeto e manter continuidade | Ilustração nova, com referência direta ao piloto; sem texto gerado na imagem | Não reduzir a ícone; não marcar100mm como comprimento ou diâmetro físico medido |
| Corte civil simplificado | 3 | Explicar espacialmente as condições de instalação | Desenho controlado e revisado tecnicamente; sem escala | Subcoletor aéreo distinto do enterrado; chamadas claras; não inventar projeto executivo |
| Recorte de composição/árvore | 5 | Mostrar a origem documental efetiva | Original local identificado ou redesenho fiel explicitamente atribuído | Código, árvore e página do mesmo registro; nenhum PDF fictício gerado por IA |
| Esquema ontológico | 4 | Expor tipos/propriedades relevantes | Vetor exato, apoiado no vocabulário do código | Predicados e camadas corretos; não desenho de processo com nomes trocados |
| Subgrafo concreto | 6,7 | Materializar as relações e a navegação | Vetor exato a partir do RDF selecionado | Relações, sentidos e atributos existentes; nenhuma aresta inventada |
| Fluxo de construção | 5 | Tornar estados e transformações reconstruíveis | Recorte + dados + rede; não sequência de logotipos | Construção histórica separada da materialização atual |
| Fluxo de vinculação | 7 | Separar interpretação/consulta/decisão | Três macrozonas com estados e responsáveis | Sem garantia de validação integral ou sete chamadas fixas |
| Comparador e indicador | 8 | Explicar comparação e regra de sucesso | Duas pistas e miniexemplo exato | Fusão explícita; algum alvo versus todos os alvos |
| Gráfico dos seis pares | 9 | Comunicar evidência completa | Gráfico gerado deterministicamente, como asset do slide | Valores, eixos, amostra, condições e legenda conferidos |
| Ícones auxiliares | Conjunto | Sinalizar função já explicada | Uma família visual, traço e espessura consistentes | Não substituir figura civil, grafo ou mecanismo por símbolo genérico |

Parâmetros de produção a testar em16:9: títulos grandes; rótulos técnicos legíveis; créditos discretos, mas recuperáveis; objeto/diagrama ocupando a maior parte da área nas telas correspondentes. Não usar uma moldura de cartões para tudo. A capa, o corte civil, o esquema, o fluxo documental, a rede e o gráfico precisam ter ritmos próprios.

Referências visuais: as três imagens nativas de `apresentacoes/padroes/renato-scientific-web/nativo/references`. O tubo deve ser uma ilustração substantiva; os diagramas devem representar relações e não apenas evocar “tecnologia”. A cota longitudinal incorreta do piloto não será reproduzida.

## 7. Conteúdo principal versus apoio

Principal: problema de domínio, ontologia, construção, exemplo de instanciação e uso, comparação definida, resultado e limites essenciais.

Apoios propostos para perguntas: esquema completo e exemplo de consulta; anotação/seleção das entradas; tabela integral das seis condições; recuperação versus escolha/consumo detalhado. São opcionais e externos à fala; nenhuma explicação central será retirada do principal e escondida no apoio. Não acrescentar apoios sem função ou passar por eles automaticamente depois do agradecimento.

Não transportar para a fala todos os capítulos, axiomas hipotéticos, regras do parser, contagens de todas as entidades, histórico inteiro de manutenção, fórmulas de cada dependência ou diagnósticos posteriores que precisariam de uma nova contextualização. Esses itens permanecem verificáveis nas fontes e no material técnico.

## 8. Roteiro completo para estudo

Arquivo de estudo salvo: [ROTEIRO-FALA.md](ROTEIRO-FALA.md), com a fala integral de cada slide, transição e tempo-alvo. Alvo editorial: aproximadamente1.000–1.100 palavras, sujeito à clareza do conteúdo e a um ensaio posterior. O apresentador não deverá ter de improvisar a ligação entre bullets. O estado de aceitação da redação atual está no painel canônico; este planejamento não substitui o gate.

Separar nitidamente texto falado, instruções de apresentação e referências. Marcas bibliográficas permanecem como apoio verificável, sem serem lidas em voz alta. Não pressupor que a plateia conhece uma seção do artigo. Definir conceitos civis na ocasião de uso; não apresentar nomes de arquitetura ou ferramenta sem o contexto necessário.

Aplicar a skill local à redação científica nova, registrar fontes e critérios e executar o gate do texto atual. Essa aprovação textual não aprova futuros diagramas. Depois da composição, conferir correspondência entre roteiro, imagens, notas do aplicativo e exportações.

## 9. Sequência de execução — sem criação antecipada

1. Estudo de artigo/dissertação/código e do piloto — executado nesta rodada, com pareceres separados.
2. Consolidar este planejamento, resolver diferenças de ênfase/tempo e preparar o texto integral da fala.
3. Revisar o roteiro autossuficiente, suas conexões e fontes; manter explícitas quaisquer pendências.
4. Fechar a especificação dos assets e relações; nenhuma imagem científica é aprovada só pelo prompt.
5. Somente então voltar ao Codex Slides. Reutilizar o template nativo e as três referências visuais reais, com papéis de fonte versus inspiração separados. Preservar o piloto histórico.
6. Atualizar a identidade pública e remover resíduos do piloto; criar primeiro as páginas representativas de capa, domínio civil e representação para conferir fidelidade.
7. Executar o restante no fluxo nativo do aplicativo. Não repetir a conversão de uma apresentação inteira em HTML como substituto silencioso do processo escolhido; composição determinística é adequada a peças técnicas exatas.
8. Revisar cada tela e o conjunto, salvar o roteiro nas notas e conferir o tempo. Gerar PDF/PPTX apenas da versão conferida.

Não iniciar nova geração enquanto esta etapa de planejamento/texto estiver em curso. Não marcar o objetivo global concluído pela existência de exportações da versão anterior.

## 10. Verificações para a nova versão

- Narrativa: contexto antes da solução; esquema, construção, instância e aplicação distinguíveis; comparação preparada antes da taxa; fecho sem resultado novo.
- Público: cientista da computação consegue explicar o papel do catálogo e as diferenças de instalação sem conhecer previamente Engenharia Civil.
- Ilustração: tubo tem presença; corte ensina posições; documento é real; rede tem predicados e direção; exemplo é contínuo e corretamente identificado.
- Ciência: fontes/versões e execução conferidas no código; prompt não vira garantia; filtros não se confundem com escore; medida existencial não vira precisão integral; comparação não vira causalidade da ontologia.
- Design: comparação lado a lado com o piloto por hierarquia, escala da ilustração, ocupação e ritmo; não aprovar só por cores iguais.
- Tempo: soma540s, margens explícitas, cada trecho compatível com sua quantidade de fala. Ensaio real continua necessário; se exceder, cortar detalhe secundário, não acelerar nem retirar a explicação civil essencial.
- Entrega: título original dominante; afiliações corretas; identidade pública sem nome interno; roteiro integral guardado; notas/exportações da mesma versão.

## 11. Evidências desta rodada e fronteiras

Foram lidos o artigo atual, os capítulos atuais pertinentes e o código que sustenta a representação, a normalização, a consulta e a avaliação. As três imagens do piloto e as telas anteriores foram inspecionadas; a imagem real da árvore da composição89714 também foi aberta. Não foram executadas novas inferências, extrações documentais ou alterações do grafo.

Pareceres de apoio, sem substituir a integração ou a revisão futura:

- [Ontologia e construção](parecer-ontologia-grafo.md): alternativas de narrativa, esquema/instâncias, origem documental e limites de versão, com código e fonte primária.
- [Evidências e experimento](parecer-evidencias.md): seleção de números, explicação do comparador, regra de acerto e limites, confrontados com artigo/dissertação/registros.
- [Direção de arte](parecer-design.md): comparação visual efetiva com o piloto, peças a produzir e critérios de precisão/fidelidade.

A coordenação manteve dois momentos para contexto/problema e três para representação, separando ainda consumo/limites. Isso amplia para11telas sem ampliar os nove minutos planejados. A proposta de concentrar contexto e problema em uma única tela foi recusada porque ela poderia voltar a exigir conhecimento privado do domínio; a proposta de grafo apenas como uma etapa da cadeia também não atende ao destaque solicitado.
