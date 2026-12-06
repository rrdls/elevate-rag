# Diagnóstico independente — telas 7–10

Responsável: `/root/conferir_numeros_eniac`. Versão analisada: `0557356a-881d-406f-aeb0-a0e1babee00b`, projeto `20261015231124-eniac-sinapi-vers-o-replanejada-h53x`.

Este é um diagnóstico, não recertificação ou aprovação científica da apresentação. Foram abertos individualmente os quatro PNGs, lidas as falas integrais e examinadas as fronteiras 6→7 e 10→11. A skill científica local foi aplicada ao confronto de proposições, mecanismos, objetos e conexões. Seus recursos obrigatórios permanecem com os hashes da sessão anterior, reconferidos nesta tarefa. O JSON acompanhante preserva inventário, critérios, evidências, hashes e sugestões.

## Síntese para decisão

Não identifiquei erro factual nas relações do grafo, na árvore de fatores ou no exemplo 89714 deste bloco. Não há P1 identificado. Há cinco pontos P2 para discussão e dois P3, sem autorização implícita para corrigir:

- **Defeito visual objetivo compartilhado:** as quatro imagens ainda imprimem contadores históricos `04/11`, `05/11`, `06/11` e `07/11`, embora sejam as posições 7–10 de uma sequência atual de 14 telas.
- **Construção do grafo:** “organização e normalização” ainda resume uma transformação semântica importante.
- **Utilidade da família:** a navegação inversa está correta, mas só um original aparece no desenho.
- **Grafo na interpretação:** a fala informa que o modelo recebe opções do grafo, mas essa entrada não aparece no desenho.
- **Carga da tela 10:** requer ensaio de apontamento e leitura seletiva; não foi demonstrado excesso de duração.

O contexto é cientistas da Computação sem Engenharia Civil nem leitura prévia do artigo. Não se pressupõe desconhecimento de Computação básica, nem se exige ensinar todo o algoritmo em cada tela.

## Tela 7 — A ontologia organiza o que será consultado

**Mensagem:** um esquema explícito organiza serviços, componentes, documentos e valores; componentes originais são ligados a famílias usadas pela consulta.

O que funciona:

- As arestas saem de Serviço SINAPI para Componente original, Caderno técnico e Valor de atributo. A ligação original→`normalizadoComo`→família é distinta dessas três relações.
- Direções e nomes materiais têm correspondentes na [ontologia base](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/ontology/base.ttl:9) e nas triplas do [serviço 89714](/home/rrdls/eqm-code-renato-ramos/src/sinapi_graphdb/kg/sinapi_kg.ttl:181009). Não aparece uma equivalência falsa entre os componentes originais.
- A fala e o rodapé explicam TBox/ABox em português, com crédito local. A ressalva sobre domínio, alcance e cardinalidade é importante: a figura é uma projeção de relações, não um diagrama completo de axiomas OWL. A distinção terminologia/asserções está no [tutorial primário de Herman, p. 49](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/herman-excerto.txt).
- O PNG tem bom contraste e relações legíveis, sem cruzamento material que confunda os destinos. O título grande não esconde as quatro ligações.

**Achado PF-G01 — visual, P2:** contador `04/11` no canto superior direito. É uma marca de sequência histórica, não a posição atual. Discutir uniformizar ou retirar contadores raster em eventual edição autorizada; não são quatro defeitos científicos independentes.

**Dependência da fala:** moderada e apropriada para um esquema. Ela precisa explicar por que preservar originais e criar uma família organiza a navegação sem declarar variantes iguais. Isso já está dito. A pergunta “Como preencher essa representação a partir dos documentos?” prepara bem a tela 8.

**Caixa-preta:** não identificada no contrato local do esquema. Não exigir demonstração de raciocinador ou axiomatização que a apresentação não alega.

Critérios pertinentes: F07/F12/F22, O01/O02/O03/O05/O06/O07 e D02/D09.

## Tela 8 — Da documentação ao grafo

**Mensagem:** um caminho ativo da documentação é extraído, associado a código e proveniência e organizado como entidades e relações.

O que funciona:

- A árvore adaptada conserva raiz, alternativas 40/50/75/100 MM e caminho preto até 100 MM. Abri também a [imagem primária da CAIXA](/home/rrdls/eqm-code-renato-ramos/src/sinapi_extract_taxonomy_deprecated/cadernos_tecnicos/selected/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES/image-0005.jpg); não foi inventado um nível MATERIAL=PVC.
- Código 89714, página 20, componente instalado em ramal e dimensão nominal de 100 MM correspondem à [composição primária](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-89714.txt) e ao registro RDF.
- Os quatro painéis mostram estados diferentes e o resumo final se declara conceitual, com rótulos abreviados. O desenho não promete uma serialização RDF literal.
- Os schemas e instruções do [extrator histórico](/home/rrdls/eqm-code-renato-ramos/src/sinapi_extract_taxonomy_deprecated/generate_composicao_v2_pipeline.py:35), `insert_path` e o [enriquecedor de códigos](/home/rrdls/eqm-code-renato-ramos/src/sinapi_extract_taxonomy_deprecated/enrich_composicao_v2_codes.py:181) confirmam leitura do caminho, reunião de prefixos e associação de código/página. Foram lidos, não executados.
- A fala informa curadoria e erros possíveis; o rodapé não confunde proveniência com garantia de extração perfeita.

**PF-08-01 — explicação, P2:** na faixa “Organização e normalização → entidades e relações”, a transformação permanece resumida. A fala diz “incorporando organização e normalização”, mas não explica a passagem dos rótulos/classes semânticas do caminho para entidades/predicados nem localiza os mapeamentos de componentes para famílias.

Consequência: é possível acompanhar documento→registro, mas fica difícil separar leitura visual, interpretação pelo modelo e organização/curadoria. É uma **caixa-preta localizada**, não ausência do mecanismo no projeto.

Sugestão para discussão, sem executar: explicitar uma correspondência concreta documento→papel semântico→relação e situar a normalização como camada de mapeamentos, preservando os originais. Há apoio nos campos `rotulo/classe_semantica`, no [mapeamento TUBO](/home/rrdls/eqm-code-renato-ramos/src/component_normalization/INHI/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES.json:130) e na [aplicação da normalização](/home/rrdls/eqm-code-renato-ramos/src/sinapi_graphdb/scripts/apply_component_normalization.py:356). Isso não exige ensinar todos os scripts ou alegar configuração histórica não comprovada.

**PF-08-02 — incerteza, P3:** nomes de relações no painel 4 e aviso inferior são menores que os demais elementos. São legíveis no PNG examinado; a legibilidade no fundo de uma sala não foi testada. Recomendo ensaiar o percurso 01→04 e conferir projeção antes de discutir ampliação.

Também se aplica PF-G01: contador `05/11`.

**Dependência da fala:** moderada a alta na passagem semântica final. A reunião de prefixos é verbalmente explicada, embora a figura mostre apenas um caminho. A limitação de curadoria é corretamente fornecida pela fala e pelo rodapé.

Critérios pertinentes: F07/F12/F15/F16/F17, S02, O02/O03/O05/O06/O07 e D09.

## Tela 9 — Um serviço concreto no grafo

**Mensagem:** o esquema é instanciado por 89714 e a família permite voltar aos componentes originais.

O que funciona:

- As três relações do serviço e `normalizadoComo` conferem com o TTL. O código literal está separado da instância e 100 MM é desenhado como recurso de valor, conforme o [registro efetivo](/home/rrdls/eqm-code-renato-ramos/src/sinapi_graphdb/kg/sinapi_kg.ttl:325634).
- A seta azul tracejada significa navegação, não uma nova relação RDF ou axioma inverso inventado. A legenda distingue os dois códigos visuais. A [consulta real](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/graphdb_store.py:401) procura componentes sujeitos de `normalizadoComo` cujo objeto é a família.
- RDF é explicado por sujeito/predicado/objeto, com fonte local; a [recomendação W3C 2014](/home/rrdls/eqm-code-renato-ramos/dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/rdf-texto.txt) sustenta a definição. Há espaço entre nós e os predicados estão legíveis.
- Retomar o painel final da tela 8 não é repetição vazia: agora entram predicados concretos, distinção de recurso/literal, família e navegação.

**PF-09-01 — explicação, P2:** o arco retorna ao único original desenhado, o ramal. Isso é correto num subgrafo selecionado, mas não mostra por que a expansão preserva alternativas. A fala usa “originais” e “variantes”; a multiplicidade fica a cargo da memória da tela 4.

Consequência: o público pode perceber uma ida e volta redundante, em vez da expansão operacional dos candidatos.

Sugestão: ao ensaiar, apontar que a família TUBO reúne ramal, prumada e subcoletor já apresentados. O mapeamento consultado contém esses três originais. Se houver edição autorizada, um apoio discreto pode tornar o plural visível; não é necessário transformar a tela num grafo muito maior.

Também se aplica PF-G01: contador `06/11`.

**Dependência da fala:** baixa para ler as triplas e moderada para entender a utilidade da expansão. Representação e navegação não são caixas-pretas; o ganho de multiplicidade é que merece reforço didático.

Critérios pertinentes: F07/F12/F16/F22, S02, O01/O02/O03/O05/O06/O07 e D09.

## Tela 10 — Interpretar, consultar, selecionar

**Mensagem:** decisões linguísticas do modelo são separadas de consulta/ordenação explícitas; candidatos são enviados para um pedido de até três códigos.

O que funciona:

- As três colunas correspondem ao [pipeline real](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:2505). A [consulta](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/graphdb_store.py:518) filtra estrutura e pontua atributos; não exige que todos coincidam.
- Reunir, deduplicar por código, ordenar e cortar têm implementação em [`_dedupe_service_candidates`](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:1284) e na recuperação por ramos.
- O excerto de 89714/89800/89848 é expressamente didático, não retorno observado. As alternativas correspondem ao [artigo](/home/rrdls/eqm-code-renato-ramos/artefatos-artigo/template-latex/sbc-template.tex:106) e aos cabeçalhos primários CAIXA de ramal, prumada e subcoletor. Não há pontuações ou ranking experimental inventados.
- “PEDIDO: ATÉ 3 CÓDIGOS DA LISTA” e a ressalva sobre validade evitam transformar instrução no prompt em garantia semântica. Isso corresponde à [desambiguação real](/home/rrdls/eqm-code-renato-ramos/src/chain_kg/pipeline.py:2128).

**PF-10-01 — explicação, P2:** a fala diz “o modelo recebe a descrição e opções obtidas do grafo”; o desenho não mostra essa entrada na coluna INTERPRETAR. Visualmente, pode parecer classificação livre seguida de uma busca posterior.

Consequência: uma relação central — o grafo orientar também as decisões linguísticas — depende integralmente da fala. Não é erro factual dela.

Sugestão: no ensaio, explicar a origem das opções antes de enumerar os valores. Se houver edição autorizada, sinalizar essa entrada sem inventar uma fase adicional ou validação que não existe.

**PF-10-02 — visual, P2:** esta é a tela mais densa do bloco. Ela contém três colunas, sequência de decisões, regra de pontuação/corte, descrição, minioperações, três códigos e ressalva. O conteúdo cabe no PNG; não identifiquei recorte ou ilegibilidade absoluta.

Consequência: ler e explicar tudo simultaneamente pode competir pela atenção. Recomendo ensaiar uma rota fixa pelas três colunas e tratar o excerto como ilustração, não como outro fluxo a ler inteiro. Só discutir redução/revelação progressiva após o ensaio, sem corte automático.

**PF-10-03 — preferência, P3:** “coincidências somam pontos” é correto e suficiente para distinguir pontuação de filtro rígido. Para perguntas técnicas, preparar que o código conta atributos distintos coincidentes e possui desempates explícitos. Não impor fórmula ou novo resultado ao slide; não chamar o excerto de ranking observado.

Também se aplica PF-G01: contador `07/11`.

**Dependência da fala:** alta, mas o roteiro é coerente. Ele identifica o modelo como agente, explica grupo funcional, opções do grafo, filtros/pontos e exemplo não observado. A consulta não está reduzida a uma marca de ferramenta. Os 70 segundos nas notas são uma meta editorial histórica, não cronometragem desta auditoria.

Critérios pertinentes: F05/F09/F14/F16/F17, S02, O03/O04/O05/O06 e D09.

## Conexões e integridade

- **6→7:** a fala anterior promete explicitar entidades e relações; a tela 7 entrega esse esquema. Não há salto temático.
- **7→8:** esquema→preenchimento a partir da documentação. Relação correta, com a lacuna localizada PF-08-01.
- **8→9:** construção→registro RDF concreto. Referentes 89714/ramal/100 MM/caderno são preservados.
- **9→10:** navegação inversa→consulta operacional. Coerente, com oportunidade de tornar a multiplicidade visível.
- **10→11:** “Como avaliar essa combinação?” prepara rotas experimentais e regra de acerto. Não reauditei resultados fora do bloco.

As quatro imagens, falas e descrições coincidiram com o snapshot no início e no encerramento. O `project.json` permaneceu com SHA256 `83f9f690e5d5d649a82ddfee0801a2c60ce406ecec4d9a9d7d0fd0c26fde3565`, estado `ready` e 14 páginas. PNGs:

- 7: `2ef5fcfc318049de5118a9c7e6dcaa96511246ae0c24d870164de662a2c09162`
- 8: `a54c7d93bbea24d30d3c621ed1dd7dea327c3032ceed02eaf20754bbae0172f3`
- 9: `bd10594dc62209417630f382cfaf0fe4e1b57aac1f822047984a0e567f7309d8`
- 10: `d363827ddbf61ca18c929596dabf063dca9e2a319a4de40ab6b3a80cc5fdeec7`

Nenhuma alteração foi feita em slides, imagens, notas, roteiro, artigo, dissertação, código, dados, aplicativo ou Git. Não usei a dissertação como validação do artigo nem herdei gates anteriores como aprovação. Não houve novo experimento, teste de projetor ou medição da apresentação oral.
