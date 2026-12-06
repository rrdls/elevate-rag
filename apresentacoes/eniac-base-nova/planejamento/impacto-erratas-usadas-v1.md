# Impacto delimitado das erratas nas proposições usadas

Revisor: `/root`. Registro:18/10/2026 UTC. **Não identifiquei reparo exigido por essas erratas nos trechos abaixo; não é aprovação integral.** A versão examinada permanece v6, sem alteração de produção.

## Manning — telas24/25/31

Confrontei as duas listas de impressões: as correções do capítulo6 tratam de edição, remissões e passos de algoritmo; não alteram cosseno/norma ou df/IDF usados aqui. O capítulo8 não aparece nessas listas consultadas. Isso não afirma ausência universal de correções. [Errata dos autores](https://nlp.stanford.edu/IR-book/html/errata.html).

O roteiro usa produto interno dividido pelas normas, logaritmo de N/df e precisão/revocação/F1. Reabri as passagens locais de suporte; não usa o exemplo6.4 nem os passos de algoritmo corrigidos. As contas sintéticas são próprias. Fonte e interpretação seguem sujeitas à revisão científica por unidade.

## RDF — telas12/14 e referência44

Os itens13/27/29 de Concepts tratam de referências históricas, isomorfismo de datasets e terminologia IRI. Reabri os detalhes27/29; as figuras/falas examinadas não usam essas definições. [Lista W3C](https://www.w3.org/2001/sw/wiki/RDF1.1_Errata), [detalhe27](https://lists.w3.org/Archives/Public/public-rdf-comments/2019Aug/0000.html), [detalhe29](https://lists.w3.org/Archives/Public/public-rdf-comments/2021Mar/0002.html).

A proposição externa da tela12 é a representação por sujeito/predicado/objeto, apoiada em3.1 da versão2014; as ligações concretas são do grafo próprio. Não encontrei nessa lista alteração dessa proposição. Não migrei silenciosamente para RDF1.2. [RDF1.1 Concepts,3.1](https://www.w3.org/TR/2014/REC-rdf11-concepts-20140225/#section-triples).

## Evidências e limite de integração

Consultas e extensão exata em `fontes/impacto-erratas-usadas-v1/consultas.json`; hashes/trechos locais no JSON acompanhante. A consulta atual não foi confundida com as tentativas HTTP anteriores que falharam.

As skills científica e HTML orientaram o confronto proposição→passagem→aviso. Não foram alterados C01/F21, julgamentos canônicos, referências aprovadas ou fonte pendente. Permanecem separados os três exames remotos inconclusivos e a pergunta metodológica QT-GRAFO-01. Este parecer não aprova automaticamente o uso das obras ou o conjunto da apresentação.
