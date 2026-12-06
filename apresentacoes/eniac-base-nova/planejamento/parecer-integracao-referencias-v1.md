# Integração localizada da bibliografia — telas 41–44

Responsável: `/root/html_article_coverage`. Data: 18/10/2026, UTC.

As quatro telas finais do [roteiro mestre](ROTEIRO-MESTRE.md) agora contêm 17 entradas, distribuídas em **5 + 4 + 3 + 5**: quinze obras externas e dois grupos de materiais autorais. A primeira integração tinha 43 telas no total e sete referências na tela 42; a renderização mostrou corte da última entrada, e o coordenador autorizou a divisão sem diminuir a fonte. O roteiro agora tem **44 telas**. As entradas apresentam autoria, título, veículo/instituição, ano ou versão disponível e identificador/link quando existente; não são apenas listas de nomes. Esta é uma integração bibliográfica localizada, não aprovação científica global do roteiro ou aprovação da legibilidade da nova renderização.

## Contrato e preservação

- Escopo da primeira edição: somente os blocos 41–43, incluindo suas falas. Na segunda intervenção, expressamente autorizada pelo coordenador, apenas os blocos 42–44 foram reagrupados; a tela 41 foi preservada. Contexto anterior examinado: fecho da tela 40; contexto posterior: fim do roteiro.
- Perfil: português, público de Computação sem pressupor domínio de Engenharia Civil; fontes permitidas: pacote bibliográfico indicado pelo coordenador e seus originais/metadados locais identificados.
- Skill científica e recursos obrigatórios relidos; nenhuma fonte foi considerada lida integralmente por apenas aparecer na bibliografia. Não foram reescritos argumentos, resultados ou métodos nos blocos 1–40.
- Hash do roteiro antes do patch: `81b472f90de7dac5e85b135e79a42450842caa413e5aa9a86b4da2b24f058ff5`.
- Hash do roteiro imediatamente após o patch: `1d59731e1575c0bd481991c43d2a25933adab1de4c278a5c881c6d21904a8643`.
- O prefixo integral das telas 1–40 tinha, antes e imediatamente depois do patch, o mesmo SHA-256: `eefec9d57a7361f10f07c0fd174940c6294376f23243f5f9d59acaefe9d3a050`. O coordenador editou esse prefixo posteriormente; a comparação acima documenta exclusivamente a preservação no meu patch, não uma proibição às suas alterações.
- Hash dos três blocos finais na primeira integração: `eb8688fee960710aff8e8802f83d0119d258226c7bbcb58a21d0f2bc0c8b1853`.
- Hash atual dos quatro blocos 41–44 após a divisão: `b5113def1f659268a65eb09cd0a0a4d08f4e2c29efc9f66c163b07cb3c5c009e`.
- A tela 41 conservou o hash de corpo `3758871414c70b9c3ca8c958e0ee40567ec15fe8b10c4456081cf0f30a0a437f` antes e depois da divisão. As 17 entradas não foram reescritas: mudaram o agrupamento, os títulos e as falas de apresentação dos grupos.

## Fontes, metadados e limites por entrada

Base: [bibliografia-conferida.md](bibliografia-conferida.md), SHA-256 `dc99255fb41cd5e534d1e1a71f50aa162a3a646f05527bf37a2b16fc513f75a4`, e [bibliografia-conferida.json](bibliografia-conferida.json), SHA-256 `2d4f8cbc36c0409299df7fcb3d392e159173f5c454eea20e7b1e99c4a1b2a02d`.

Os hashes dos 60 artefatos externos indicados no pacote e dos sete arquivos autorais de suporte foram recalculados; todos coincidem. O [recibo desta integração](parecer-integracao-referencias-v1.json) conserva os caminhos absolutos, papéis, hashes esperados/atuais, metadados de cada obra, corpos das três seções e limites de consulta. Hash íntegro prova identidade dos bytes, não suporte científico por si só.

| Tela | Referência | O que foi conservado/confrontado | Limite que permanece |
| --- | --- | --- | --- |
| 41 | TCU, 2014 | Título do manual, autoria institucional, Brasília/TCU/2014; URL institucional. | Manual conceitual, não prova de legislação vigente; sem nova consulta remota. |
| 41 | IBGE, 2017 | Folha de rosto/ficha: título por extenso, Rio/2017, série 43 e ISBN 978-85-240-4408-3. | Consulta nominal/identidade; não certificação de todo o método de cálculo do livro. |
| 41 | CAIXA, 2023 | Capa do caderno: última atualização 08/2023 e aferição 08/2022; título de instalações prediais de esgoto/tubos/conexões. | O link institucional identifica SINAPI; a edição exata é o PDF local preservado, não a versão corrente presumida do portal. |
| 41 | Sevgili et al., 2022 | Autoria do manuscrito; Crossref local confirma Semantic Web 13(3), 527–570 e DOI; arXiv v4 identifica conteúdo consultado. | Não fingir leitura integral da versão definitiva da editora ao indicar sua identidade. |
| 41 | Manning et al., 2008 | Página dos autores identifica os três autores, título, Cambridge University Press e 2008; link da seção de métricas mantido. | Edição HTML consultada, sem afirmar nova auditoria de todo o livro ou de todas as erratas. |
| 42 | Gatto et al., 2025 | Página oficial e Crossref local: três autores, título, conferência, ano, DOI 10.35490/EC3.2025.370. | Conteúdo usado previamente: resumo; identificação não amplia a extensão lida. |
| 42 | Sousa et al., 2025 | Página oficial e Crossref local: quatro autores, título, conferência, ano, DOI 10.35490/EC3.2025.454. | Consulta de resumo/método do pacote; não outra avaliação integral neste pacote. |
| 42 | Boscariol et al., 2024 | Página oficial: três autoras, título e DOI 10.35490/EC3.2024.286. | Abstract/excerto preservados; não converter proposta em desempenho experimental demonstrado. |
| 42 | Iranmanesh et al., 2025 | Página oficial: três autoras, título e DOI 10.35490/EC3.2025.366. | Abstract oficial; não foi declarada leitura integral. |
| 43 | Herman, 2005 | Identificação primária previamente transcrita do tutorial e proveniência W3C/Trento/14-12-2005; localizador p.49. | Nesta integração, não houve nova abertura remota do tutorial completo; o registro anterior foi preservado como tal. |
| 43 | W3C, 2014 | Cabeçalho primário RDF: título, três editores, Recommendation de 25-02-2014 e URL versionada. | Metadados/identidade e consulta localizada; não certificação do grafo próprio. |
| 43 | Suárez-Figueroa et al., 2015 | Título, três autores, Applied Ontology 10(2), ano e DOI no registro primário local. | Paginação conflitante entre UPM/Crossref foi omitida, sem resolução inventada. Suporte conceitual anterior continua limitado ao conteúdo efetivamente consultado. |
| 44 | Qwen3-Embedding | Snapshot arXiv: doze autores, título, ano 2025 e v1; link é explicitamente versionado. | O registro informa versão posterior; não apresentamos v1 como a versão mais recente nem como prova da implantação histórica. |
| 44 | FastEmbed 0.8.0 | Snapshot GitHub da tag: organização, arquivo, tag v0.8.0 e URL primária; data ausente no arquivo identificado por `s.d.`. | Não inferir ambiente histórico completo ou data de publicação a partir do ano da tarefa. |
| 44 | Cormack et al., 2009 | Cabeçalho do artigo e Crossref local: três autores, título, SIGIR/2009, pp.758–759 e DOI. | A existência dessa fonte não atribui a constante do artigo à execução histórica do Qdrant. |
| 44 | Artigo apresentado | Título e três autores preservados do cabeçalho LaTeX; link local aponta para o original consultado. | Ano bibliográfico, DOI e páginas não aparecem no cabeçalho; não foram inventados. |
| 44 | Implementação e avaliador | Material autoral separado; arquivos têm hashes, e o repositório é o endereço declarado no artigo. | Sem nova verificação remota de disponibilidade; commit-base não congela servidores, dependências ou todo o ambiente histórico. |

## Layout proposto, ainda não aprovado visualmente

- Tela 41: duas colunas, com três entradas institucionais à esquerda e Sevgili/Manning à direita. Evitar uma coluna única de texto corrido.
- Tela 42: duas colunas para os quatro estudos relacionados. O título passa a “Referências: trabalhos relacionados”, para evitar a quebra em duas linhas observada na versão anterior.
- Tela 43: as três fontes da representação; título “Referências: representação”. Preservar a referência NeOn completa, que era a entrada cortada.
- Tela 44: três fontes externas e dois materiais autorais; título “Referências: recuperação e código”. Qwen tem doze autores e é a entrada mais longa, portanto sua autoria precisa de quebra previsível.
- Manter corpo bibliográfico de pelo menos 24 px no canvas 1600×900, conforme o critério de conteúdo da skill. Identificador pode ser link clicável com texto curto, evitando exibir URL institucional longa. Não reduzir fonte para manter artificialmente a contagem.
- **A composição anterior com sete entradas reprovou na inspeção visual real.** Abri a screenshot: o título ocupava duas linhas, a referência NeOn invadia o rodapé e sua continuação ficava cortada na borda inferior. O coordenador informou renderização com corpo de 24 px e determinou a divisão, sem diminuir esse tamanho. Preservei a [evidência de corte](evidencia-ref42-corte-43-telas.png), SHA-256 `06f54bfcd3f6e28fbfdf94c9a0228864f3e7cd62ff7dccd87b7637f4d93777fb`. Os critérios de legibilidade/clipping estavam reprovados nessa versão; a nova composição de 44 telas ainda exige inspeção própria.

## Verificações executadas e pendências

Executado após a divisão: contagem exata de 44 seções; entradas 5/4/3/5; presença dos quinze títulos e respectivos anos/versões por comparação normalizada; **19 links** nos quatro blocos (18 HTTPS e um local); o local resolve no repositório. Os 67 hashes de suporte conferem, e o hash da tela 41 permaneceu igual. O recibo conserva também a primeira distribuição 5/7/5 como histórico. Esses testes mecânicos e o confronto bibliográfico localizado não equivalem a aprovação do texto científico inteiro.

O link local do artigo-fonte é útil no Markdown, mas precisa de mapeamento/serviço de download no HTML; não basta deixar um `../../../...tex` como se o navegador já servisse a raiz do repositório. Se o runtime não expuser o original, remover esse href visual ou oferecer um artefato servido, sem alterar a identidade da obra. Os demais links já são endereços HTTPS indicados nas fontes, porém não tiveram disponibilidade remota revalidada nesta tarefa.

As quatro falas são notas organizacionais de encerramento e de alcance da consulta, não novos argumentos sobre desempenho. A fala da tela 41 distingue edição/aferição e publicação/manuscrito; a da 42 não promove bibliografia a leitura integral; a da 43 apresenta as três fontes de representação; a da 44 separa material autoral de dependências externas. Não foram adicionadas obras apenas por figurarem no BibTeX do artigo, nem reinserida a citação de Shen retirada pelo coordenador.

Pendente: renderizar 41–44 e PDF, verificar tamanhos/overflow/links, reconciliar os créditos visíveis e executar o gate científico e o gate de slides da versão integral atual. Não há aprovação científica global por este parecer, nem commit feito por este agente.
