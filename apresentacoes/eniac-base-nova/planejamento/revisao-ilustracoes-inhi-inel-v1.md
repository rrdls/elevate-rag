# Reexame localizado — ilustrações INHI e INEL

Responsável: `/root`, 18/10/2026. Pedido específico do autor, sem alteração da pesquisa ou dos quantitativos. Produção/captura v9, 46 telas. Parecer localizado, não aprovação integral da apresentação.

## Problema constatado e decisão

Na versão anterior da tela 15, `BuildingIllustration` mostrava uma edificação genérica e `Sparkles` mostrava estrelas. Esses desenhos não permitiam reconhecer as duas instalações nomeadas; não bastava o rótulo INHI/INEL para torná-los fiéis ao domínio. O exame de função da ilustração (V05) precisava rejeitar esse uso, independentemente de não haver cortes ou de os ícones terem o mesmo traço. O parecer histórico não é reescrito para esconder a omissão.

## Substituições implementadas

- **INHI:** lavatório com bacia, torneira sobre a bacia, saída de esgoto ao centro e tubulação aparente de esgoto com sifão e conexão lateral. O desenho torna reconhecível o domínio hidrossanitário em vez de usar o edifício inteiro como metonímia indistinta.
- **INEL:** quadro com módulos de proteção, eletrodutos e pontos de tomada/luminária. O desenho representa elementos físicos da instalação, não estrelas ou um símbolo genérico de energia. Não há esquema de condutores ou norma de ligação inventada.
- Dois SVGs autorais no mesmo módulo de ilustrações, com contornos navy/slate, superfícies claras, destaque teal e sombra leve. Gradientes recebem IDs derivados de `useId`, sem colisão entre as instâncias da visão geral/impressão.
- Textos acessíveis identificam os elementos e o estatuto esquemático; o elétrico explicita que não é um diagrama de ligação. Os números, títulos, rótulos de classes, fala, roteiro e tabelas da pesquisa não foram alterados. As figuras não alegam que o catálogo contém somente os objetos exemplificados ou que houve uma execução/instalação observada.

## Inspeção atual nas duas mídias

O coordenador abriu a captura web e a página PDF 15 inteira. Em ambas: os desenhos estão dentro dos painéis; bacia/torneira/sifão são distinguíveis à esquerda; quadro/eletrodutos/tomada/luminária são distinguíveis à direita; títulos e badges INHI/INEL ficam abaixo sem sobreposição. A coluna quantitativa mantém sua hierarquia e espaço, e o aviso de recorte publicado continua inteiro no rodapé do corpo. Não foi reduzida a fonte para encaixar as figuras.

**V05/15: exame localizado favorável para as substituições**, com correspondência figura–categoria e limites acima. Isso não aprova C04/15, os quantitativos pendentes, outros critérios científicos ou o conjunto. Os testes novos apenas discriminam o uso dos componentes específicos e a preservação dos números; reconhecibilidade e pertinência foram examinadas nas imagens, não provadas por regex.

Verificações executadas: build, 54 testes, percurso de 46 telas/falas sem cortes ou colisões detectados e PDF diagnóstico de 46 páginas. A regressão por bytes e os limites estão em `validacao/regressao-ilustracoes-v9.json`; comparação de tela/impressão em `validacao/comparacao-screen-print.json`.

## Continuação

A versão compacta **não será iniciada na sequência**, por instrução mais recente do autor. As figuras corrigidas passam a pertencer à base completa reutilizável, caso ele retome a ideia em uma conversa futura. Continuar agora a revisão integral da completa, sem transferir automaticamente pareceres anteriores para os novos objetos ou declarar aprovação global.
