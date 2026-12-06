# Da descrição ao catálogo SINAPI

```text
Vinculação de entidades: descrição → serviço do catálogo [Sevgili et al., 2022].

Grande modelo de linguagem (LLM)

Interpreta a descrição entre opções.

Exemplo didático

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
```

Vincular entidades é associar uma expressão textual a uma entidade de uma base de referência [Sevgili et al., 2022]. Aqui, ligamos a descrição a serviços SINAPI. Um grande modelo de linguagem, ou LLM, interpreta o texto, mas essa interpretação não comprova a compatibilidade técnica com o catálogo. Neste método, fornecemos ao LLM opções do grafo; suas escolhas orientam as consultas que recuperam candidatos. A torneira ilustra acabamento, instalação e tipo já informados, enquanto o acionamento continua ausente [CAIXA, 2026]. O grafo oferece alternativas, mas não revela esse acionamento omitido nem garante uma seleção correta. Essa distinção motiva a pergunta da próxima tela.

# Pergunta e contribuições

em que medida um método em etapas, combinando modelos de linguagem e um grafo de conhecimento, melhora a vinculação de descrições de serviços a itens SINAPI, em comparação com recuperação híbrida seguida de desambiguação por modelo de linguagem?
