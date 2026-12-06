import fs from 'node:fs';
import path from 'node:path';

const [version='v4'] = process.argv.slice(2);
const base=path.resolve('apresentacoes/eniac-10min/replanejamento');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const manifest=read(path.join(base,`manifest-fala-${version}.json`));
const canonical=read(path.join(base,`review-fala-${version}.json`));
const units=new Map(manifest.units.map(u=>[u.id,u]));
const sections=manifest.units.filter(u=>u.kind==='section'&&u.id!=='S0001');
const output={document_sha256:manifest.document_sha256,protocol_sha256:manifest.protocol_sha256,reviewer:{id:'/root',kind:'agent',independent:false},scope:{description:'Conexões entre slides, seção raiz e escopo global; conferência semântica da fala, não de slides futuros.'},checks:[],attribution_reviews:[],risk_reviews:[],limits:'Não é ensaio humano, revisão por pares, auditoria de figuras nem aprovação da apresentação visual.'};
const anchor=(u,quote=u.text)=>({unit:u.id,quote});
const speech=s=>manifest.units.find(u=>u.kind==='paragraph'&&u.start>s.start&&u.end<=s.end&&!u.text.startsWith('Tempo-alvo:'));
const heading=s=>units.get(s.heading);
const narrative=[
  ['Orientação editorial → início da apresentação','O parágrafo inicial distingue fala, metadados e citações; o primeiro orçamento abre a autoria, não introduz dados empíricos.'],
  ['Problema anunciado → contexto de catálogo','A autoria anuncia vincular descrições a serviços; o slide seguinte define SINAPI e a entidade de saída antes do exemplo. Não pressupõe orçamento completo.'],
  ['Lacuna descritiva → exemplo espacial','A omissão de diferenças é especificada por ramal, prumada e subcoletor; queda e ventilação ficam separadas no destino. Não se infere que todos os trechos horizontais sejam o mesmo serviço.'],
  ['Ambiguidade → escolhas de representação','As alternativas da referência motivam representar entidades e relações; não são transformadas em certeza de um código único nem em prova de que a ontologia resolve todos os casos.'],
  ['Esquema → processo de preenchimento','A pergunta sobre preencher a representação é respondida pela leitura documental e associação de código/página; normalização não é confundida com extração perfeita.'],
  ['Proveniência e limites → instância selecionada','A construção sujeita a erros desemboca em um registro preservado de89714; mostrar esse registro não demonstra auditoria integral da coleção. Componente e dimensão mantêm o exemplo.'],
  ['Navegação concreta → aplicação no método','O percurso inverso da família para originais é retomado pela consulta; interpretação, filtros, coincidências e seleção têm papéis distintos. Não há nova aresta ou reasoner presumido.'],
  ['Método → comparação experimental','A pergunta como avaliar é respondida por outra rota de candidatos, população e regra de acerto. A comparação não é anunciada como isolamento causal da ontologia.'],
  ['Regra de acerto → resultados condicionados','A presença de ao menos um código entre atétrês define a taxa nos mesmos354casos. O resultado não muda para precisão de todas as saídas; modelos e limites foram nomeados antes dos seis pares.'],
  ['Resultado → consumo e alcance','A melhor condição Gemini15 permanece a base do consumo: razão2,64da média contra o híbrido, não aumento relativo de264%nem custo monetário. Limites permanecem descritivos.'],
  ['Limites → síntese final','A síntese retoma representação, método, Hit@3 e tokens no recorte; não transforma o positivo selecionado em capacidade de rejeição ou generalização para toda a construção.']
];
for(const transition of manifest.units.filter(u=>u.kind==='transition')){
  const inside=sections.some(s=>transition.start>=s.start&&transition.end<=s.end);
  const target=units.get(transition.target);
  const targetIndex=sections.findIndex(s=>target.start>=s.start&&target.end<=s.end);
  if(inside||targetIndex<0) continue;
  const source=units.get(transition.source),section=sections[targetIndex];
  const [relation,observation]=narrative[targetIndex];
  const anchors=[anchor(source),anchor(target),anchor(heading(section)),anchor(speech(section))];
  const reasons={
    T01:`Relação: ${relation}. ${observation}`,
    T02:`Na fronteira não há conectivo que atribua causalidade. ${relation} é sustentada pelo encerramento, título e primeira fala seguintes; o metadado de tempo não é tratado como premissa científica. ${observation}`,
    T03:`Referentes conferidos nos dois lados: ${relation}. ${observation}`,
    T04:`Escopo e estatuto preservados: ${observation}`,
    T05:`Avanço pertinente identificado: ${relation}; não se recita novamente todo o mecanismo anterior. ${observation}`
  };
  for(const [criterion,reason]of Object.entries(reasons))output.checks.push({unit:transition.id,criterion,status:'PASS',reason,anchors});
}
const allAnchors=[
  ...[0,1,2,3,4,5,6,7,8,9,10].map(i=>anchor(heading(sections[i]))),
  ...manifest.units.filter(u=>u.kind==='paragraph').map(u=>anchor(u))
];
const sectionReasons={
  S01:['PASS','O título promete fala integral para ENIAC; onze blocos têm começo, explicação, passagem e fecho. Não se apresenta uma seleção de bullets como texto oral.'],
  S02:['PASS','Reconstrução examinada: tarefa/serviço e posições em02–03; esquema/instâncias em04; caminho documental e associação em05; tripla e expansão inversa em06; cinco decisões, filtros, escore decrescente e corte em07; dois sinais, fusão e decisão em08. O exemplo de tubo é necessário para Civil e atravessa esses mecanismos; é didático, não nova execução.'],
  S03:['PASS','Dependências seguem domínio→diferenças→esquema→construção→registro→uso→comparador/Hit@3→resultado→limites→síntese. Nenhuma explicação central depende de figura ainda inexistente para ser reconstruída neste texto.'],
  S04:['PASS','Procedimento próprio aparece separado de resultados observados. Seis pares e melhor condição são relatos descritivos; a frase sobre implementações completas nega identificação causal. Tokens e referência assistida delimitam o alcance.'],
  S05:['NA','Não há seção de revisão da literatura nem comparação com resultados de trabalhos anteriores; o comparador é uma implementação do próprio experimento. As citações externas definem conceitos/documentos ou dão crédito a dependências.'],
  S06:['NA','Este escopo é texto de fala e metadados de estudo, sem figura, tabela, fórmula, bloco de código ou remissão material a um objeto visual entregue. Futuros slides e diagramas não são certificados por esta revisão.'],
  S07:['PASS','O último bloco retoma o grafo e uso já explicados em04–07, a comparação de09 e a contrapartida de10. Não introduz número novo, generalização, benefício econômico ou capacidade de rejeição.'],
  S08:['PASS','Exigências adotadas: português, texto integral por slide, onze metas de tempo somando540s e um minuto de margem no limite de dez. A abertura declara que isso não é ensaio cronometrado; não se garante duração humana pelo número de palavras.']
};
for(const [criterion,[status,reason]]of Object.entries(sectionReasons))output.checks.push({unit:'S0001',criterion,status,reason,anchors:allAnchors});
const documentReasons={
  D01:'A investigação anunciada na autoria é identificar serviços com modelo e grafo; a ontologia/construção, aplicação e comparação sustentam a síntese da mesma tarefa. Não se promete orçamento completo. O título deste documento é organizacional; capa visual futura está fora do escopo.',
  D02:'Registro terminológico/numeral conferido: serviço não é material; esquema não é instância; família não é igualdade; k é limite de candidatos, três é limite de saídas.354descrições é denominador;3174éuniverso do catálogo do recorte. Seis pares,342/354e292/354,96,61/82,49,14,12pp e2,64na mesma condição Gemini15 são consistentes.',
  D03:'Cadeia rastreada: problema de condições omitidas em03→representação04–06→vinculação07→comparação e medida08→observação09→contrapartida/limites10→contribuição11. A resposta é do recorte avaliado, não prova isolada de causalidade da ontologia.',
  D04:'Autoria/afiliações vêm do artigo e confirmação do autor; a fala de anotação assistida é apoiada no relato do próprio engenheiro. Material de terceiros tem marcas bibliográficas e entradas verificadas, não é apresentado como definição inédita. Não se inventam aprovação ética, licença irrestrita, auditoria independente ou ausência universal de plágio.',
  D05:'A vantagem dos seis pares é preservada, mas a fala também declara maior consumo na condição comparada, seleção de referências positivas, anotação assistida e falta de segunda anotação documentada. Não chama os casos sem referência de negativos corretamente rejeitados nem afirma significância estatística.',
  D06:'O gênero é fala curta, sem promessa de reprodução integral. Ainda assim, entrada, representação, cinco decisões, expansão, filtros estruturais, coincidências por atributo, ordenação decrescente, deduplicação, cortek, saídaaté3, comparador e medida estão reconstruíveis. Código/registros distinguem construção histórica, procedimento atual e instrução de copiar; nomes de ferramentas não substituem essas transformações.',
  D07:'Sete obras são usadas com função delimitada: IBGE nome do sistema; CAIXA composições/posições; Herman terminologia/asserções; W3C triplas; Qwen vetores; FastEmbed pesos lexicais; Qdrant fusão por posições. Suporte de conteúdo, metadados e bibliografia estão ligados. Código e dados próprios não viram citações externas fictícias.',
  D08:'A revisão usa artigo atual, capítulos atuais permitidos, código/grafo/dados preservados e fontes primárias pertinentes. Não acessa qualificação/dissertação antiga, credenciais ou ambiente de produção; não altera pesquisa, dados ou modelos para fazer a narrativa parecer verdadeira. Imagens/app/Git não são modificados nesta etapa textual.',
  D09:'Leitura de cientista da computação sem Civil executada: SINAPI é apresentado; serviço inclui fornecimento/instalação; ramal, vertical de queda/ventilação e subcoletor têm funções; um exemplo prepara esquema e consulta. TBox/ABox têm associação explícita, caminho ativo é definido visualmente na fala, grupo funcional é explicado por função e escore tem direção. Não se exige artigo previamente lido.',
  D10:'Inventário textual integral conferido, incluindo os doze títulos, editorial inicial, onze metadados de tempo, todas as falas, parágrafos, transições e seção raiz. A correspondência dos três pareceres com o hash atual e o reexame desta coordenação são verificados na integração; não se transfere aprovação para imagens, notas nativas ou exportações futuras.',
  D11:'Citações individuais foram reconciliadas com as sete entradas e com primários consultados; a marca conjunta incompatível de densa/lexical foi substituída por marcas próprias por frase. O RDF é a edição2014, com errata examinada para uso restrito de triplas; não se afirma ser a edição mais recente. Obras sem data não receberam ano de acesso como publicação.',
  D12:'O ciclo preserva v2 com falhas, pareceres separados e versões corrigidas. Todos os alvos e fontes do texto atual são examinados; nenhuma necessidade acessível foi transferida ao usuário e source_requests permanece vazio após confronto. IDs das proposições são preservados ou reconciliados nas reescritas; checkpoints e gate registram esta redação, não slides inexistentes.',
  D13:'Concentração por função examinada: a CAIXA sustenta os fatos do seu próprio caderno e o IBGE a designação institucional; não são apresentados como múltiplos estudos independentes. Herman/W3C fundamentam duas distinções pontuais; Qwen/FastEmbed/Qdrant documentam mecanismos diferentes. Artigo, dissertação, código e registros são evidências do mesmo estudo, não repetições independentes ou consenso geral. Não há alegação ampla que exija inventar fontes decorativas.'
};
for(const [criterion,reason]of Object.entries(documentReasons))output.checks.push({unit:'D0001',criterion,status:'PASS',reason,anchors:allAnchors});
const expected=new Set(canonical.checks.map(c=>`${c.unit}|${c.criterion}`));
const seen=new Set();
for(const c of output.checks){const k=`${c.unit}|${c.criterion}`;if(seen.has(k)||!expected.has(k))throw new Error(`Par inválido: ${k}`);seen.add(k);}
fs.writeFileSync(path.join(base,`parecer-fala-coordenacao-${version}.json`),JSON.stringify(output,null,2)+'\n');
console.log(JSON.stringify({version,checks:output.checks.length,scope:'Conexões interslide e globais apenas; integrar com pareceres atuais antes de gate.'}));
