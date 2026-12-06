Agora comparamos as quatro etapas nos dois modelos. Esses resultados são iguais em k cinco, dez e quinze, com 354 descrições por modelo. A classe usa F1; os Hits de grupo, documentação e componente verificam ao menos uma alternativa compatível. São medidas das saídas de cada etapa, não percentuais cumulativos de um único funil.

| Etapa | Métrica | GPT-5.4 nano | Gemini 3.1 Flash Lite |
|---|---|---:|---:|
| Classe SINAPI | F1 | 98,87% | 99,72% |
| Grupo funcional | Hit | 93,79% | 98,87% |
| Documentação | Hit | 90,68% | 97,74% |
| Componente normalizado | Hit | 92,09% | 98,31% |

A tabela reúne os dois modelos nos três valores de k. O F1 geral considera 348 descrições com atributos na referência. A condição de primeira opção de componente correta seleciona 277 casos para GPT e 325 para Gemini. Os F1 são médias por descrição; os subconjuntos diferem entre modelos. Isso não demonstra o efeito causal de corrigir o componente.

| Modelo | k | F1 geral | n | F1 condicional | n |
|---|---:|---:|---:|---:|---:|
| GPT-5.4 nano | 5 | 78,50% | 348 | 84,90% | 277 |
| GPT-5.4 nano | 10 | 79,07% | 348 | 84,90% | 277 |
| GPT-5.4 nano | 15 | 78,78% | 348 | 84,90% | 277 |
| Gemini 3.1 Flash Lite | 5 | 91,61% | 348 | 93,53% | 325 |
| Gemini 3.1 Flash Lite | 10 | 91,32% | 348 | 93,22% | 325 |
| Gemini 3.1 Flash Lite | 15 | 91,32% | 348 | 93,22% | 325 |

As decisões anteriores à recuperação são reutilizadas ao variar k, sem repetir essas etapas para cada limite de candidatos.

Aqui, componente significa a família normalizada usada no método.

O F1 da lista de classes também considera previsões indevidas e classes esperadas ausentes, portanto não é uma medida apenas da primeira opção.

A coluna geral considera as 348 descrições com algum atributo na referência; as seis descrições sem atributos anotados não entram nessa média.

A variação de alguns F1 com k não significa que o modelo repetiu a extração de atributos.

O resultado avaliado usa um campo resumido de atributos, cujo ramo representativo pode mudar com os candidatos recuperados, mesmo com as extrações anteriores reutilizadas.
