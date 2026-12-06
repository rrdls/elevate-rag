# Um segundo exemplo: quatro atributos

```text
Entrada didática
Luminária plafon quadrada, de embutir, LED, 18 W.
Desenho vetorial próprio: luminária quadrada de embutir, esquemática e sem escala.
Ramo do grafo: INEL · iluminação predial · LUMINÁRIA TIPO PLAFON.
Trecho da entrada → Chave do ramo → Opções (amostra) → Valor extraído
“de embutir” → FIXACAO → EMBUTIR / SOBREPOR → EMBUTIR
“quadrada” → FORMATO → QUADRADA / CIRCULAR → QUADRADA
“LED” → TIPO → LED → LED
“18 W” → POTENCIA → 12 W / 18 W / 24 W → 18 W
As combinações vêm dos serviços do ramo, não do produto livre das opções.
Dimensão física não informada: não preencher.
O prompt pede suporte na descrição; a limpeza de nulos/vazios/n/a não valida todo o vocabulário.
Dados do grafo do estudo, derivados de [CAIXA, 2024]; esquema didático, não saída observada do modelo.
```

Mantemos o tubo como fio condutor e acrescentamos uma luminária para mostrar uma extração com mais atributos. A entrada didática é “Luminária plafon quadrada, de embutir, LED, 18 W”. No ramo de iluminação predial do grafo do estudo, a família LUMINÁRIA TIPO PLAFON oferece os atributos e as combinações cadastradas nos seus serviços, derivados do caderno SINAPI de iluminação [CAIXA, 2024]. O quadro liga cada trecho da entrada a um par: “de embutir” a FIXACAO igual a EMBUTIR, “quadrada” a FORMATO igual a QUADRADA, “LED” a TIPO igual a LED e “18 W” a POTENCIA igual a 18 W. As opções mostradas são uma amostra; suas combinações vêm dos serviços, não de combinar livremente todos os valores de todas as colunas. Não preenchemos uma dimensão física que a entrada não informa, mesmo havendo valores de dimensão no ramo. O prompt solicita suporte na descrição e valores das opções, mas a limpeza consultada remove nulos, vazios e n/a sem validar integralmente o vocabulário. Esta é uma ilustração com dados do grafo, não uma resposta observada do modelo; a seguir, usamos os quatro pares para explicar a pontuação.

# Filtrar o ramo; pontuar coincidências

```text
Mesmo ramo: caderno de iluminação · componente original · grupo funcional informado.
Pedido ilustrativo: EMBUTIR · QUADRADA · LED · 18 W.
Serviço | Fixação | Formato | Tipo | Potência | Pontos
103787 | EMBUTIR | QUADRADA | LED | 18 W | 4
103784 | SOBREPOR | QUADRADA | LED | 18 W | 3
103786 | EMBUTIR | QUADRADA | LED | 12 W | 3
Marca de coincidência: check; divergência: traço e sublinhado tracejado.
Um predicado com valor coincidente soma um ponto; zero também é permitido.
Pontuar não é exigir todos os pares nem certificar compatibilidade técnica.
Unir ramos → deduplicar códigos → ordenar → até k candidatos.
Serviços do grafo derivados de [CAIXA, 2024]; cálculo didático, não ranking integral ou execução do modelo.
```

A consulta SPARQL delimita os serviços pelo caderno, pelos componentes originais e pelo grupo funcional quando informado. Os atributos pontuam coincidências: cada predicado com valor coincidente soma um ponto, e um serviço pode permanecer com pontuação zero. Aplicando didaticamente os quatro pares à amostra de serviços documentados no caderno SINAPI, o serviço 103787 coincide em fixação, formato, tipo e potência, somando quatro pontos; o 103784 difere na fixação, e o 103786 difere na potência, somando três pontos cada [CAIXA, 2024]. Esses códigos e valores existem no mesmo ramo do grafo do estudo; a tabela não é o ranking integral de uma consulta nem uma nova execução do modelo. Os dois serviços com divergências continuam ilustrando candidatos pontuados, pois a regra não exige coincidência de todos os pares. A consulta local ordena por pontuação decrescente, código e descrição. Após unir ramificações, a deduplicação conserva por código uma ocorrência de maior pontuação; os desempates globais consideram a quantidade decrescente de pares coincidentes, a ordem da primeira ramificação associada ao código e, depois, código e descrição. O corte global mantém até k candidatos, e pontuar não certifica sozinho a compatibilidade técnica. Depois desta ilustração, retomamos o tubo para explicar a seleção final.

```text
Entrada acrescentada na tela45:
CAIXA ECONÔMICA FEDERAL. SINAPI: caderno técnico de composições — iluminação predial e monitoramento. https://www.caixa.gov.br/sinapi. Aferido: set. 2024; atualização: out. 2024. Versão local consultada: capa, histórico e p.61–67.
```
