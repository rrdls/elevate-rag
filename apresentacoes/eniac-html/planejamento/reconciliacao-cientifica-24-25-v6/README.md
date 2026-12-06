# Reconciliação mecânica restrita — telas 24/25, v4 → v6

Proposta não aplicada. Este pacote não cria juízos, não aprova a apresentação nem substitui a revisão global de atribuição.

O delta contém exatamente os 74 juízos examinados no parecer `cientifica-mecanismos-24-25-v2.json` e integrados historicamente ao `review-v4.json`: 70 PASS e 4 NA de F12/F16/S02/O02/O04/O06. Há 33 frases, duas seções e dois objetos. As quatro condições NA e suas razões foram conservadas literalmente. Dez razões receberam exclusivamente transposição documentada de IDs citados; o texto antes/depois e cada substituição constam no delta.

## Correspondência, sem transferência por ID

O helper exige identidade exata do bloco completo de cada slide, depois mapeia cada unidade por posição Unicode relativa dentro desse contexto único, `kind` e texto exato. Confere também parágrafo pai/cabeçalho, hashes, offsets e injetividade. Por exemplo, a frase antiga F0440 corresponde a F0447; a F0440 atual tem outro texto e não recebe o julgamento antigo.

O mapa contém 45 unidades: as 37 julgadas/ancoradas e oito parágrafos/cabeçalhos usados apenas como contexto. DOM, falas e PNGs navegador/PDF das telas 24/25 são idênticos aos registros históricos. A razão antiga F0444/F16 também cita o contexto 23: `contexto-adicional-23.json` registra a invariância integral dessa tela vizinha e de suas imagens, sem importar critérios dela.

As oito fontes consultadas já estão declaradas no review-v6. Nenhuma fonte é adicionada ou reclassificada. Os 18 testemunhos externos mantêm a fonte, a quote e a condição bibliográfica original; os 33 locais recebem IDs remapeados. Todos os 51 usam nomes novos `M2425V6_FROM_V4_*`, com mapa explícito e recusa de colisão; testemunhos herdados nunca são sobrescritos.

## Artefatos e estado

- `candidato/delta-74.json`: antes histórico, alvo UNKNOWN, proposta e transposições das razões.
- `candidato/mapa-unidades.json` e `mapa-witnesses.json`: correspondências e hashes.
- `candidato/premissas-fontes-pixels.json`: oito fontes/18 quotes externas, DOM/falas/imagens e 232 arquivos correntes conferidos antes e depois.
- `candidato/review-v6-proposto.json`: única cópia integral necessária para a conferência do coordenador; não duplica os históricos.
- `recibo.json`: hashes e limites; `testes-recibo.json`: comandos e resultados completos.
- `candidato/gate-diagnostico.json`: gate real antes/depois, ambos REJECTED; nenhum erro adicionado, 148 pendências mecânicas locais removidas. Permanecem 42.724 UNKNOWN, além dos 70 PASS/4 NA históricos propostos.

Todos os outros campos e julgamentos são preservados exatamente como objetos JSON, incluindo F21, referências, atribuição, fontes, filas, workflow e progresso. O catálogo, protocolo, perfil e contrato científico são invariantes; a lista autorizada de materiais pode diferir entre versões, mas permanece a lista atual do v6. Fontes externas não viram método próprio, nem recebem aprovação bibliográfica.

## Conferência antes de qualquer decisão do coordenador

```bash
python apresentacoes/eniac-html/planejamento/reconciliacao-cientifica-24-25-v6/helper.py verify \
  --expected-candidate-sha256 e59904ff6a83b0d700fc7a6327cad72e3187a578f1165774ea4b730115ebc178
```

O alvo de entrada deve continuar com SHA-256 `1e7a6d840707f0e799be010f2c454c34b537ea5c1b5ff3c5ee609b8987138687`. O helper não tem comando de aplicação e recusa sobrescrita dos produtos. O coordenador deve ler o delta, os quatro NA, a premissa de contexto 23 e os limites antes de uma aplicação separadamente autorizada. Se o canônico, uma fonte, o texto ou os pixels mudarem, a verificação bloqueia; não rebasear ou copiar PASS por ID.

Os testes locais discriminam perda/duplicação de par, frase em outro contexto, contexto alterado apesar de frase idêntica, offsets/kind/texto, pai divergente, mudança de perfil/protocolo, fonte/quote alterada, NA adulterado, juízo já preenchido, testemunho herdado e colisão. A suíte oficial científica e o gate são testes de registro/integridade: não demonstram beleza, veracidade, suficiência de atribuição ou ausência de plágio.

Nenhum canônico, conteúdo, runtime, imagem, PDF ou registro Git foi alterado por este pacote.
