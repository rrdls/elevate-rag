# Exame visual localizado — corpos estáveis v10

Coordenador `/root`, 18/10/2026. Público de Computação sem domínio presumido de Engenharia Civil. Escopo: 66 pares T02/V01–V05 de 3–6, 8–13 e 16. Os motivos anteriores foram relidos por critério, não substituídos por um parecer genérico. As [22 imagens inspecionadas](../reconciliacao-visual-estaveis-v9/REEXAME.md) são as mesmas na v10; a regressão de ícones e a comparação atual de pixels comprovam isso no corpo. Não é aprovação científica integral ou revisão por pares.

## Preservação demonstrada e diferenças não ocultadas

Os corpos y=76..831 são idênticos por pixels nas duas mídias à versão que recebeu o exame anterior. HTML/SVG, falas, estilos tipográficos e tamanhos efetivos também são confrontados, não apenas as imagens. O CSS inteiro mudou em outros layouts: as regras alteradas de capa/perfil/construção/recorte/fecho não se aplicam a essas telas; as demais regras, incluindo tokens, moldura e impressão, são comparadas literalmente. Não declarar que o arquivo CSS inteiro é igual.

Cabeçalho web: pequena diferença no separador, x=179..191/y=31..43, devido à divisão do texto em nós; no PDF, o cabeçalho não mudou. Contador: último dígito do total mudou de 45 para 46, na área x=1534..1542, dentro da margem direita 1544. As caixas/estilos de moldura são conferidos; nenhuma dessas diferenças acrescenta informação científica ou colide com o corpo. Não se afirma igualdade das imagens inteiras.

As caixas SVG na impressão têm alguns deltas subpixel de normalização das coordenadas. A extensão é registrada por nó/campo; não é ocultada por arredondamento. O corpo rasterizado efetivo permanece idêntico. Interseção de caixas de partes do mesmo título na tela 4 continua diagnóstico distinto de colisão entre objetos independentes.

## Legibilidade e exceções por função

O conteúdo necessário mantém tamanho de conteúdo e os rótulos dos diagramas têm pelo menos 22 px efetivos. Estas funções são determinadas pela leitura, não pela tag HTML ou pelo nome da classe:

| Tela | Exame dos elementos menores e do percurso |
| --- | --- |
| 3 | 01–04 em 20 px apenas repetem a sequência já expressa pelas setas e nomes grandes. Crédito TCU em 18 px repete o fluxo desenhado. Maquete→documentos→aviso inferior está livre de colisões. |
| 4 | MATERIAL (19 px) e SERVIÇO DE REFERÊNCIA (13 px) são rubricas redundantes do título/aviso. Catálogo SINAPI é rótulo de ligação do diagrama, 22 px, não prosa reduzida para caber. A definição SINAPI e fornecimento+instalação permanecem grandes. |
| 5 | Ordinais 01–03 (20 px) repetem a ordem das chamadas. Nota de esquema sem escala/crédito em 18 px não carrega medição exclusiva: é corte esquemático sem escala gráfica; a condição material e os nomes dos trechos estão grandes. Continuação enterrada tem rótulo próprio e o corte termina no limite do desenho, não sobre o texto. |
| 6 | UNIVERSO DE REFERÊNCIA (13 px) é rubrica redundante da lista e da legenda. Atribuição CAIXA (18 px) é crédito. Entrada e Universo (22 px) são legendas que identificam os dois lados do diagrama; códigos, nomes, definição e regra de saída são conteúdo maior. |
| 8 | CLASSIFICAR E ESTRUTURAR / DADOS EM PORTUGUÊS (13 px) só orientam as duas faixas: os mesmos papéis estão escritos nos parágrafos grandes. As imagens esquemáticas ficam à direita, sem invadir autores/textos. |
| 9 | A nota de comparação de tarefas em 18 px retoma a pergunta do título e a ausência de medidas/ranking nos painéis; não apresenta resultado exclusivo. A lupa tem traço mais pesado, mas não encobre a maquete ou a prosa. |
| 10 | CONSTRUÇÃO (13 px) é rubrica repetida pela faixa documental. As duas entradas verticais nomeadas têm 23 px, função de rótulos de diagrama, acima de 22 px. As setas não passam por títulos. |
| 11 | Predicados têm 22,581831 px efetivos e nós 26,055959 px; inventário e ressalva têm 24 px. Fundos brancos dos predicados protegem a leitura, sem glifo encoberto. |
| 12 | Serviço, componente, família, caderno e dimensão permanecem legíveis. Tracejado/nome/ponta distinguem navegação inversa de relações sólidas; código literal fica subordinado ao serviço. Definição RDF/subgrafo em 24 px. |
| 13 | CAMINHO ATIVO (13 px) repete o título e a seleção visível por linha sólida/preenchimento/repetição 100 MM. Os dois créditos de 18 px repetem dados da árvore. A advertência sobre extração está em tamanho de conteúdo. |
| 16 | Cabeçalhos/células 24 px, concatenação 29 px e regra sobre metadados 24 px. Não existe exceção de texto material reduzido. Tabela→texto→regra ocupa faixas separadas. |

Cabeçalho de seção (15 px) e contador (17 px) são orientação/navegação da moldura, não conteúdo científico exclusivo. Foram vistos nas imagens completas, sem cortes ou colisões. Não há uma autorização geral para diminuir conteúdo necessário.

## Contraste e função das imagens

São recalculadas as razões sRGB dos pares de cores/fundos do exame anterior; só são reaproveitadas após comprovar corpo, tipografia e regras aplicáveis preservados. Não se alega uma nova medição de cor computada no navegador por esse reaproveitamento. O menor par sólido registrado nessas telas é superior a 4,5:1. Na tela 5, o fundo hachurado de “continuação enterrada” não é tratado como sólido: slate/branco = 7,57766395:1 e slate/hachura = 5,10382748:1, com o mesmo padrão preservado nos pixels/código SVG.

As observações anteriores de V01/V03/V05 são mantidas no seu alcance: projeto/documentos representam contexto; tubo representa material/serviço; corte diferencia posições; catálogo exemplifica vinculação; taxonomia/multirrótulo e maquete/grafo distinguem tarefas; duas camadas mostram usos do grafo; esquema/instância/árvore tornam papéis explícitos; tabela e concatenação mostram a entrada. Nenhum ícone passa a explicar sozinho um mecanismo. Cor não é o único código: nomes, posições, setas, tracejado e repetição textual sustentam a leitura.

## Limites de integração

Conservar literalmente os outros 491 objetos. V05/14, os 138 exames C02/C03/C04 e a pendência informada C04/15 não são alterados. C01/F21 e o conjunto permanecem abertos. Não modificar produção, roteiro, pesquisa ou PDF para forçar correspondência; qualquer divergência material exige novo exame.
