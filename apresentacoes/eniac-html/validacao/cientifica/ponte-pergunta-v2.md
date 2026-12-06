# Da descrição ao catálogo SINAPI

```text
Vinculação de entidades: descrição → serviço do catálogo [Sevgili et al., 2022].

Grande modelo de linguagem (LLM)

Interpreta a descrição entre opções.

Torneira cromada
de mesa para lavatório.

Acionamento não informado.

Limite nesta tarefa

Interpretar o texto não comprova compatibilidade técnica.

opções do grafo
escolhas para consultar
Grafo de conhecimento

Oferece opções e recupera serviços.

TORNEIRA
Opções de acionamento
Sensor de presença
Fechamento automático
Alavanca

Serviços e atributos: [CAIXA, 2026].

O acionamento omitido continua indefinido.

COMPARAÇÃO
Semântica + termos
recuperação híbrida
Serviços candidatos
lista para a decisão
Escolha pelo LLM
desambiguação

Esquema didático do método; não é execução. Recuperação: [Qwen3-Embedding; FastEmbed 0.8.0].
```

Vincular entidades é associar uma expressão textual a uma entidade de uma base de referência [Sevgili et al., 2022]. Aqui, ligamos a descrição a serviços SINAPI. Um grande modelo de linguagem, ou LLM, interpreta o texto, mas essa interpretação não comprova a compatibilidade técnica com o catálogo. Neste método, fornecemos ao LLM opções do grafo; suas escolhas orientam as consultas que recuperam candidatos. A torneira ilustra acabamento, instalação e tipo já informados, enquanto o acionamento continua ausente [CAIXA, 2026]. O grafo oferece alternativas, mas não revela esse acionamento omitido nem garante uma seleção correta. No comparador, recuperamos candidatos combinando semântica e termos [Qwen3-Embedding; FastEmbed 0.8.0] e o LLM escolhe entre eles: essa escolha é a desambiguação. A próxima tela formula a pergunta que avalia esses dois caminhos.

## Fala de 30 segundos na compacta

Ligamos a descrição a serviços do catálogo: vinculação de entidades [Sevgili et al., 2022]. Um grande modelo de linguagem interpreta o texto, mas isso não comprova compatibilidade técnica. Fornecemos opções do grafo para orientar suas decisões e recuperar candidatos. O acionamento omitido continua indefinido. Comparamos esse método com recuperação por semântica e termos [Qwen3-Embedding; FastEmbed 0.8.0], seguida da escolha pelo LLM: a desambiguação.

# Pergunta e contribuições

em que medida um método em etapas, combinando modelos de linguagem e um grafo de conhecimento, melhora a vinculação de descrições de serviços a itens SINAPI, em comparação com recuperação híbrida seguida de desambiguação por modelo de linguagem?
