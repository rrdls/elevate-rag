# Por que combinar modelos e grafo?

```text
Vinculação de entidades: descrição → serviço do catálogo [Sevgili et al., 2022].

Modelo de linguagem (LLM)

Interpreta a descrição entre opções.

Torneira cromada
de mesa para lavatório.

cromada
mesa
lavatório

Acionamento não informado.

opções do grafo
escolhas para consultar
Grafo de conhecimento

Organiza atributos, opções e serviços.

TORNEIRA
cromada · mesa · lavatório
100854
Sensor de presença
106779
Fechamento automático
106778
Com alavanca

Serviços e atributos: [CAIXA, 2026].

COMPARAÇÃO
Semântica + termos
recuperação híbrida
Serviços candidatos
lista para a decisão
Escolha pelo modelo
desambiguação

Esquema didático do método; não é execução. Recuperação: [Qwen3-Embedding; FastEmbed 0.8.0].
```

Vincular entidades é associar uma expressão textual a uma entidade de uma base de referência [Sevgili et al., 2022]. Aqui, ligamos a descrição a serviços SINAPI. Neste método, o modelo de linguagem interpreta o texto entre opções fornecidas pelo grafo; suas escolhas orientam as consultas que recuperam candidatos. A torneira ilustra acabamento, instalação e tipo já informados, enquanto o acionamento continua ausente [CAIXA, 2026]. O grafo não fornece essa informação omitida nem garante uma seleção correta. No comparador, recuperamos candidatos combinando semântica e termos [Qwen3-Embedding; FastEmbed 0.8.0] e o modelo escolhe entre eles: essa escolha é a desambiguação. A próxima tela formula a pergunta que avalia esses dois caminhos.

## Fala de 30 segundos na compacta

A tarefa é ligar a descrição a serviços do catálogo: vinculação de entidades [Sevgili et al., 2022]. Nosso modelo interpreta o texto entre opções do grafo; suas escolhas orientam consultas que recuperam serviços candidatos. Informação ausente continua ausente. Comparamos esse caminho com recuperar por semântica e termos [Qwen3-Embedding; FastEmbed 0.8.0] e pedir ao modelo que escolha entre os candidatos: a desambiguação.

# Pergunta e contribuições

em que medida um método em etapas, combinando modelos de linguagem e um grafo de conhecimento, melhora a vinculação de descrições de serviços a itens SINAPI, em comparação com recuperação híbrida seguida de desambiguação por modelo de linguagem?
