# Candidatura mecânica — integração científica 24/25

Proposta separada, **não aplicada** ao canônico. Transfere somente os 74 pares já examinados no parecer `cientifica-mecanismos-24-25-v2`: 70 PASS e 4 NA condicionais. Não amplia o escopo para F21, atribuição, referências, alertas ou aprovação integral.

## Versão e aplicação posterior

- Base canônica congelada: `742bd4efda101aca2879a8ff71ed941ab43871c5f76bfbb686ada96959483857`.
- Material composto v4: `cfe90a2c9370225b0e6d3e0c7afec44e7dfcc33636eb0d3619e17a59e805890b`.
- Parecer-fonte: `59fe09448194d4a86923ee8ddf707e5a30dcd7834f87ec5be101da6b083ebdd2`.
- Candidato: `85c04e3200587ca44a1e2196a32709e5576d0998c2fe342128719994032052f5`.

Antes de uma aplicação separadamente autorizada pelo coordenador, executar na raiz do projeto:

```bash
python3 apresentacoes/eniac-html/planejamento/integracao-cientifica-24-25-v1/helper.py verify --expected-candidate-sha256 85c04e3200587ca44a1e2196a32709e5576d0998c2fe342128719994032052f5
```

O helper não tem comando `apply`. Ele exige o hash explícito do candidato, confere a base ainda inalterada e reconstrói a transformação para comparar o conteúdo. Qualquer mudança posterior no canônico exige reconciliação, não substituição cega por esta cópia. Atualização posterior do andamento pertence ao coordenador; este pacote preserva `progress` literalmente.

## Arquivos e preservação

- `original/`: cópias integrais do review, manifesto, material composto e parecer usados como base.
- `candidato/review-v4.json`: candidato integral, mantendo ordem e todos os checks alheios aos 74 pares.
- `diff.json`: mudanças exatas de checks, fontes e testemunhos.
- `original/delta-alvo.json`, `candidato/delta-alvo.json` e `diff.patch`: comparação do recorte alterado. O patch compara esses recortes reais; **não é patch de aplicação ao review integral**.
- `fontes/`: cópias duráveis dos oito conteúdos primários/códigos efetivamente usados pelos testemunhos, com inventário de origem.
- `gate-original.json`, `gate-candidato.json`: resultados completos do núcleo real do gate, executado sem o efeito colateral da CLI que atualizaria o painel.
- `recibo.json`: hashes exigidos, campos preservados e diferença entre os gates.
- `test_helper.py`, `run_tests.py`, `testes.log`, `testes-recibo.json`: testes discriminadores e registro de execução.

Foram mantidos sem mudança workflow/history, progress, contrato, cobertura, autoria/atribuição, referências, pedidos de fonte, alertas, responsável e todos os checks fora do recorte. IDs temporários foram convertidos para os IDs globais v4; âncoras locais e externas são agora testemunhos diretos distintos. Offsets Unicode, hashes das unidades e trechos foram confrontados com o composto atual.

As fontes externas têm papel `evidence`, não são disfarçadas de código/método próprio. Os dois códigos próprios têm papel `original`. A cadeia bibliográfica e a identidade formal dos conteúdos externos permanecem pendentes neste candidato: `reference` não foi inventada e `identity_check` não recebeu PASS. Isso não substitui a futura análise de autoria/F21/referências; tais registros permanecem exatamente como estavam, em UNKNOWN.

## Gate diagnóstico

O gate real continua `REJECTED`: 87.363 erros na base e 87.215 no candidato. A diferença são exatamente 148 diagnósticos retirados — estado UNKNOWN e evidência vazia de cada um dos 74 pares. Não há erro acrescentado nem diagnóstico inválido dos 74 pares ou das novas fontes/testemunhos.

Os erros restantes são pendências globais já existentes, inclusive autoria/F21, etapas de revisão e critérios não examinados nas próprias telas 24/25. Não são dispensados por este pacote. Nenhum par precisou ser promovido sem prova nem mantido UNKNOWN por exigência nova do gate.

Os discriminadores verificam hash explícito/base, offsets Unicode, hash da unidade, IDs temporários incorretos, origem/role camuflada, trecho primário inventado, preservação de campos/checks alheios, NA indevido e rejeição específica pelo gate de âncora, fonte, bytes ou par ausentes. Não basta observar que o gate global já estava vermelho.

O primeiro diff integral foi interrompido por custo de comparação sobre os 42.270 checks repetitivos. A comparação foi limitada ao delta real, preservando ambas as cópias integrais e o teste de igualdade de todos os campos não alterados. Isso não alterou o candidato nem o canônico.

Sem commits, push ou edição canônica. A skill científica orientou a separação entre evidência material, transferência mecânica de julgamentos e aprovação integral.
