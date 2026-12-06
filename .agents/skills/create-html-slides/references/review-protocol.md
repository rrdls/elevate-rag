# Revisão objetiva e evidências por slide

## Modo operacional — padrão para apresentações

Objetivo: entregar uma apresentação clara, fiel e tecnicamente utilizável, com revisão localizada e proporcional ao risco. Não exigir uma nova auditoria acadêmica exaustiva para cada ajuste visual. Esse modo não altera nem aprova retrospectivamente os registros do modo exaustivo abaixo.

### Um relatório, três frentes

Usar um único Markdown com versão/artefatos, tabela por slide, achados e testes. Uma linha por slide cobre cinco dimensões: **clareza/fluxo; fontes/fidelidade; números/mecanismos; visual; fala**. Usar `CONFERIDO`, `RESSALVA` ou `PENDENTE`, acompanhados de observação localizada quando necessário. Apontar para fontes e pareceres existentes; não duplicá-los como novos JSONs. Não transformar ausência de registro antigo em defeito constatado ou aprovação.

Se houver agentes disponíveis e autorizados, distribuir três tarefas independentes e completas:

| Frente | Escopo | Retorno esperado |
| --- | --- | --- |
| Visual | Todas as telas/páginas: leitura, fontes, margens, diagramas, consistência | Achados por slide, gravidade, imagem/local e reparo; sem editar a produção |
| Científica | Artigo, explicações aprofundadas, fontes, números e código material | Divergências, conceitos sem preparação e ressalvas necessárias; referências localizadas |
| Narrativa | Roteiro inteiro, cobertura do artigo, transições e conclusão | Omissões, repetições e saltos por slide/conexão, com proposta pontual |

O coordenador edita, resolve conflitos e faz uma leitura final do conjunto. Não repetir três auditorias completas de cada parecer recebido. Erro de quota implica execução local; registrar a indisponibilidade e não depender de agentes imaginariamente ativos. Um revisor distinto não é revisão por pares.

### O que bloqueia e o que não bloqueia

- **Bloqueante:** número divergente da fonte; conclusão sem suporte material; conceito essencial incompreensível; mecanismo/seta/etapa inventada; exemplo apresentado como observação; crédito necessário ausente; texto/figura ilegível ou cortado; nota/interface impressa; PDF ou navegação quebrados. Corrigir ou delimitar honestamente antes de liberar.
- **Ressalva:** limitação conhecida e exposta, sem tornar falsa a apresentação. Exemplo: números transcritos corretamente do artigo, apresentados como publicados, mas sem consulta original de recontagem preservada; não alegar reprodução independente. Registrar a limitação, sem inventar origem ou mudar resultados.
- **Melhoria opcional:** refinamento estético, microajuste subpixel sem efeito visível, outra ilustração igualmente adequada ou documentação administrativa adicional. Não bloquear a entrega por esse refinamento.
- **Pendência essencial:** se falta a evidência necessária para uma afirmação material, não chamar de mera ressalva para encerrar. Consultar o que for acessível; pedir decisão só quando realmente indispensável. Não pedir novamente arquivos já disponíveis.

Não há compensação por média: um defeito bloqueante continua bloqueante. Uma lacuna puramente documental não exige recriar a apresentação ou simular que o gate científico exaustivo passou. A regra de citar cada frase externa continua, com o crédito visível e apoio consultado; fórmulas e suas legendas são avaliadas como objetos semânticos reais, não pela fronteira acidental do extrator.

### Execução curta e robusta

1. Confirmar artigo, roteiro, público, escopo e versão renderizada. Reutilizar as evidências válidas; registrar o que mudou desde o último exame.
2. Fazer uma passada integral nas telas e no roteiro, consultando os pareceres já produzidos. Conferir números publicados e mecanismos materiais no código. Examinar todas as páginas PDF; inspeção anterior pode ser reutilizada quando a página não mudou, com correspondência demonstrada de modo simples.
3. Consolidar os achados no relatório único. Tratar primeiro os bloqueantes, depois as melhorias que têm impacto real. Não fabricar mais trabalho quando o exame não encontrou defeito.
4. Executar os testes existentes, build e verificações de navegador/exportação pertinentes. Regenerar PDF se a apresentação mudou; não regenerar por mudança apenas documental da skill. Não criar uma suíte nova para testar a serialização do parecer.
5. Após correções, rever as unidades afetadas, suas conexões e a regressão técnica pertinente. Uma mudança de ícone exige seu exame visual e dependências, não reiniciar a leitura de todo o artigo ou duplicar o inventário científico.
6. Fechar o relatório: cobertura real, bloqueantes resolvidos/abertos, ressalvas, testes, URL/PDF/roteiro e próximo passo. `CONFERIDA PARA USO COM RESSALVAS` exige todas as telas examinadas e nenhum bloqueante aberto; não equivale a `ACCEPTED_RECORD` de um gate exaustivo. Se ainda falta exame material, manter `EM REVISÃO`.

Usar uma rodada de achados e uma rodada de correção/regressão como plano normal. Defeito crítico novo sempre exige tratamento; esse planejamento não é uma autorização para ignorá-lo. Não ficar repetindo verificações sem mudança de conteúdo, evidência nova ou risco específico. Se a atividade só produzir registros sobre registros, interromper essa expansão e voltar ao exame da apresentação.

### Revisão visual final da série

Depois de montar o último módulo, percorrer cada slide renderizado em ordem e comparar telas vizinhas, módulos e os padrões de layout que se repetem. Usar o visualizador e, quando houver PDF, a impressão para conferir o aspecto real de projeção.

- **Setas e diagramas:** conferir se a direção, as pontas, as origens e os destinos estão claros. Ver se setas e linhas do mesmo tipo mantêm peso, significado e afastamento dos rótulos.
- **Texto e blocos:** conferir o texto inteiro dentro dos limites, com margens internas, quebras e tamanhos legíveis. Procurar cortes, sobreposições e rótulos apertados.
- **Imagens e composição:** avaliar se a figura pode ficar mais clara com reenquadramento, nova composição ou redesenho. Conferir as proporções entre títulos, textos, ícones, figuras e blocos, o espaço que cada elemento ocupa no slide e a proporção original das imagens. Conferir também escala, centralização, alinhamento, espaçamento e disposição no conjunto.

Registrar achados e reparos no relatório já usado pela série. Se houver correção, dúvida ou diferença entre Web e PDF, fazer uma segunda conferência dos slides afetados e das telas que compartilham o mesmo componente visual.

### Fronteira científica e conservação

Aplicar `write-scientific-text` ao texto científico criado/alterado e às unidades efetivamente auditadas, com fontes e conexões pertinentes. Não duplicar uma proposição idêntica quatro vezes porque aparece no roteiro, DOM, legenda e notas. Não declarar a ciência integral aprovada por este modo operacional. Preservar relatórios antigos, defeitos e pedidos; não converter `UNKNOWN` em `NA` ou apagar história para obter aprovação. A dissertação mantém seu próprio fluxo, sem mudança implícita.

## Modo exaustivo — somente por necessidade explícita

Usar o procedimento e os comandos abaixo quando o usuário pedir esse nível de rastreabilidade, ou quando um risco específico exigir esse recorte. Declarar o escopo e o custo antes de expandi-lo. O resultado do modo operacional não preenche automaticamente esse gate.

## Registro

Inventariar cada slide com ID, título, papel narrativo, fala, fontes, recursos, screenshot atual e página PDF correspondente. O registro de revisão deve conter `unit`, `criterion`, `status`, `reason`, `evidence` e a versão/hash da renderização. Critérios de conjunto usam a unidade `deck`.

Estados: `PASS` somente após teste/exame localizado; `FAIL` para defeito constatado e reparo necessário; `UNKNOWN` quando falta exame/evidência; `NA` apenas quando a condição do catálogo está demonstradamente ausente. Nenhum critério pode sumir por não ter sido avaliado.

O catálogo tem verificações mensuráveis e verificações semânticas com perguntas/condições de rejeição explícitas. Geometria, hash e razão de contraste são automáticos; clareza e fidelidade exigem julgamento responsável. Não alegar que um script provou beleza, ausência de plágio ou verdade científica. A skill `write-scientific-text` permanece responsável pelo gate do texto científico alterado, com suas unidades/conexões/fontes.

## Execução

1. Congelar contrato, conteúdo, CSS/componentes, assets, build, screenshots e PDF. Registrar hashes reais; mudança posterior invalida as partes afetadas e a regressão do conjunto.
2. Executar medições, build e testes. Preencher apenas os critérios que seus resultados realmente provam; teste de overflow não aprova legibilidade ou semântica.
3. Inspecionar **cada** screenshot e página PDF. Registrar elemento, posição/trecho, observação e evidência específica por critério. “Está bom”, “segue o padrão” e motivos copiados indistintamente não bastam.
4. Para diagramas, inventariar setas/papéis/rótulos e confrontar com código/fontes; para gráficos, recalcular valores e geometria; para conteúdo, aplicar o gate científico no escopo alterado.
5. Usar subagentes revisores no piloto completo, como solicitado. Dar a cada revisor entradas atuais, catálogo, escopo e proibições. Separar arquivos de parecer e responsáveis por edição. Exigir exame dos mecanismos no código, não somente em READMEs.
6. O coordenador reconcilia julgamentos, confere relações entre blocos, corrige e repete render/export/revisão afetada. Divergência não se resolve por votação; falta de evidência continua UNKNOWN.
7. Executar gate de integridade/cobertura do registro. Aceitar apenas com todos os pares esperados, razões localizadas, evidências atuais, ausência de FAIL/UNKNOWN e nenhuma pendência bloqueante. Guardar relatório, cobertura e limites; não aprovar por pontuação média.

## Regressão e discriminadores

Testar o revisor/gate com registros em cópia temporária: remover um slide, deixar um critério UNKNOWN, adulterar hash de screenshot, retirar evidência e usar NA sem condição. Todos devem impedir aprovação. No runtime, confirmar que retirar um slide, trocar um resultado ou quebrar impressão/navegação é detectado pelos testes pertinentes. Não alterar o manuscrito ou os arquivos de produção para esse teste.

Pendências científicas herdadas não desaparecem porque os slides foram redesenhados. Informar separadamente: formato funcionando; revisão visual encerrada ou pendente; texto cientificamente aprovado ou rascunho; adequação temporal não avaliada enquanto não houver limite/ensaio.

## Comandos e esquema do gate

Na raiz do repositório:

```bash
python3 .agents/skills/create-html-slides/scripts/review_slides.py init --inventory caminho/inventory.json --review caminho/review.json
python3 .agents/skills/create-html-slides/scripts/review_slides.py gate --inventory caminho/inventory.json --review caminho/review.json --report caminho/gate.json
python3 -m unittest discover -s .agents/skills/create-html-slides/tests -v
```

`--catalog` é opcional e usa `references/review-criteria.json` desta skill. `init` valida os arquivos e cria somente julgamentos `UNKNOWN`, sem sobrescrever revisão existente. `gate` retorna código 0 apenas para registro íntegro/completo sem `FAIL`/`UNKNOWN`; código 1 reprova. O relatório contém cobertura, erros e limites. `ACCEPTED_RECORD` significa aceitação do registro técnico, não aprovação científica nem prova automática de qualidade visual.

O inventário contém `source_files: [{path, sha256}]`, `slides: [{id: 1, title, image: {path, sha256}, pdf_page: 1}]` e `pdf: {path, sha256, page_count}`. Os IDs são inteiros contíguos, em ordem desde 1; páginas correspondem aos IDs e cobrem exatamente o PDF declarado. Caminhos de fontes, screenshots e PDF são absolutos ou relativos à pasta do inventário. Incluir **todos** os arquivos que determinam conteúdo/composição, assets, build e fontes locais; o gate verifica os arquivos declarados, não descobre dependências omitidas.

O registro contém `schema_version: 1`, `inventory_sha256`, `catalog_sha256` e `judgments`. Cada julgamento contém `unit` (`S001`, `S002`, … ou `deck`), `criterion`, `status`, `reason`, `evidence: [{path, sha256, locator}]` e `na_condition` (`null`, exceto em `NA`). Deve haver exatamente um julgamento por par esperado. Em `NA`, copiar a condição exata do catálogo em `na_condition`, explicar sua ausência em `reason` e apontar a prova em `evidence`; critério não condicional não aceita `NA`. Todos os estados exigem motivo e evidência localizada; uma revisão iniciada ainda incompleta reprovará normalmente. Caminhos de evidência são absolutos ou relativos à pasta da revisão. Hashes SHA-256 usam hexadecimal minúsculo dos bytes atuais.

O script relê fontes, screenshots, PDF e evidências e compara seus hashes. Também vincula o registro aos bytes do inventário e do catálogo: qualquer alteração exige reconciliação/revisão, não apenas repetir o comando. Não interpreta pixels ou o PDF; a contagem PDF aqui é metadado confrontado com a cobertura, e medições de geometria/páginas reais precisam vir do exportador/testes correspondentes. A existência de uma evidência/razão/localizador não prova sua pertinência: o coordenador e revisores conferem esse conteúdo antes de registrar `PASS` ou `NA`.
