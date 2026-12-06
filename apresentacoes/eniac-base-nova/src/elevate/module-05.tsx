import { useState } from 'react';
import { Activity, BrainCircuit, ChartBar, Database, Files, FileText, Filter, GitMerge, Hash, Layers, ListChecks, MessageSquare, ScanText, Search, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { Columns, Diagram, Edge, Node, Note, Panel, Quote } from './Primitives';
import { Code, Compare, Practice, Sheet, Steps } from './Teaching';
import { modulePages } from './Series';

const lessons = [
  ['5.1','Preparar a consulta e gerar candidatos','Sinais, restrições e resultados.',ScanText],
  ['5.2','Elegibilidade, filtros e segurança','O universo autorizado e aplicável.',ShieldCheck],
  ['5.3','Pool, Top-K, scores e thresholds','Limites e cortes por etapa.',Filter],
  ['5.4','Reranking: ordenar evidências disponíveis','Mesmo conjunto, outra ordem.',ListChecks],
  ['5.5','Montar um contexto útil e suficiente','Preservar evidências completas.',Layers],
  ['5.6','Tipos de pergunta e pipeline completo','Uma execução do início ao fim.',MessageSquare],
  ['5.7','Operação: latência, custo e escala','Instrumentar as etapas.',Activity],
] as const;
const headings = {
  '5.1.1':'Preparar a query sem mudar a necessidade','5.1.2':'Texto, identificadores e restrições','5.1.3':'Candidatos antes do contexto',
  '5.2.1':'Definir o universo elegível','5.2.2':'Pre-filter e post-filter não são equivalentes','5.2.3':'Um filtro incorreto exclui evidência válida','5.2.4':'Autorização não pode depender da resposta do modelo',
  '5.3.1':'Limites por etapa: pool, reranking e contexto','5.3.2':'Interpretar o score na escala do mecanismo','5.3.3':'Combinar quantidade e corte','5.3.4':'Calibrar sem perder evidência necessária',
  '5.4.1':'Refinar candidatos que já foram encontrados','5.4.2':'Métodos de comparação e implementação do projeto','5.4.3':'O mesmo conjunto antes e depois','5.4.4':'Medir o efeito e o custo do refinamento',
  '5.5.1':'Selecionar evidências, não concatenar candidatos','5.5.2':'Preservar condições e evidências complementares','5.5.3':'Caber no limite e ainda ser suficiente',
  '5.6.1':'Necessidades diferentes exigem cobertura diferente','5.6.2':'Permitir falta de evidência suficiente','5.6.3':'Da consulta ao conjunto de candidatos','5.6.4':'Do pool à resposta: inspecionar o trace',
  '5.7.1':'Latência e custo de ponta a ponta','5.7.2':'Escala sem perder o objetivo','5.7.3':'Registrar operação, configuração e dados sensíveis','5.7.4':'Da execução à avaliação',
};
const {opening,page}=modulePages(5,lessons,headings);
const scores=[93,88,81,69,62];
const decimal=(value:number)=> (value/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
function ThresholdChart({threshold}: {threshold:number}) {
  const count=scores.filter(score=>score>=threshold).length;
  return <div className="e-threshold-chart" aria-label={`K igual a cinco e limiar ${decimal(threshold)}. ${count} passam no corte.`}>
    <div className="e-threshold-heading"><strong>K = 5</strong><strong>Limiar = {decimal(threshold)}</strong><strong>{count} de 5 passam</strong></div>
    {scores.map((score,index)=><div className="e-threshold-row" key={score}>
      <strong>{index+1}º</strong>
      <div className="e-threshold-track">
        <span className={score>=threshold?'retained':'discarded'} style={{width:`${score}%`}}/>
        <span className="e-threshold-marker" style={{left:`${threshold}%`}}/>
      </div>
      <strong>{decimal(score)}</strong><span>{score>=threshold?'Passa':'Excluído'}</span>
    </div>)}
  </div>;
}
function ThresholdLab() {
  const [threshold,setThreshold]=useState(75);
  return <>
    <div className="e-live e-window-lab"><label>Limiar de score <input type="range" min={60} max={95} step={1} aria-valuetext={decimal(threshold)} value={threshold} onChange={e=>setThreshold(Number(e.currentTarget.value))}/></label>
      <div aria-live="polite"><ThresholdChart threshold={threshold}/></div>
    </div>
    <div className="e-paper"><ThresholdChart threshold={75}/></div>
    <Note>A linha tracejada indica o corte. Pode haver menos de K resultados. Scores e limiar são ilustrativos.</Note>
  </>;
}
const before=[['D7','0,89'],['D4','0,88'],['D2','0,87'],['D9','0,85'],['D1','0,84']];
const after=[['D2','0,97'],['D7','0,91'],['D1','0,83'],['D4','0,61'],['D9','0,32']];
function Rerank() {
  const row=(index:number)=> 63+index*72;
  return <Diagram height={440} label="Os mesmos cinco IDs mudam de ordem. D2 passa da terceira para a primeira posição.">
    <text x={42} y={31} className="e-svg-label">Retriever</text>
    <text x={985} y={31} className="e-svg-label">Reranker</text>
    {before.map(([id],index)=>{
      const target=after.findIndex(([key])=>key===id);
      return <Edge key={id} d={`M510 ${row(index)+29} C700 ${row(index)+29} 780 ${row(target)+29} 964 ${row(target)+29}`} dashed={id==='D2'}/>;
    })}
    {[before,after].map((list,side)=>list.map(([id,score],index)=>{
      const x=side?978:38;
      return <g key={`${side}-${id}`}>
        <rect x={x} y={row(index)} width={472} height={58} rx={12} fill={id==='D2'?'#E7F1F1':'#F8FAFC'} stroke={id==='D2'?'#0F766E':'#CBD5E1'} strokeWidth={2}/>
        <text x={x+22} y={row(index)+37} fontSize={24} fontWeight={680} fill="#0F172A">{index+1} · {id}</text>
        <text x={x+443} y={row(index)+37} fontSize={24} fontWeight={680} fill="#334155" textAnchor="end">{score}</text>
      </g>;
    }))}
  </Diagram>;
}
function QuerySignals() {
  return <Diagram height={300} label="O processamento da query pode produzir texto lexical, embedding e metadados para filtro.">
    <Node x={18} y={108} h={86} w={240} icon={MessageSquare} lines={['Query do','usuário']}/>
    <Edge d="M258 151 H340"/>
    <Node x={353} y={108} h={86} w={412} icon={ScanText} lines={['Processar a consulta']} tone="dark"/>
    <Edge d="M765 151 H886 V50 H995"/><Edge d="M886 151 H995"/><Edge d="M886 151 V251 H995"/>
    <Node x={1008} y={12} h={76} w={465} icon={Hash} lines={['Texto lexical']}/>
    <Node x={1008} y={113} h={76} w={465} icon={Layers} lines={['Embedding da query']}/>
    <Node x={1008} y={213} h={76} w={465} icon={Filter} lines={['Metadados e filtros']} tone="teal"/>
  </Diagram>;
}
const scenario='Qual é o limite atual para compra de cadeira ergonômica no Brasil?';
const answer='Cadeiras ergonômicas são elegíveis e o limite total de reembolso no Brasil é de R$ 1.200 a cada 24 meses.';

export const module05 = [
  opening,
  page('5.1','Compare a pergunta com a consulta executada','consulta executada',<Practice title="Do texto original à query" task="Execute uma pergunta. Abra o rastreio e os resultados da busca." see="Compare a entrada do usuário com as consultas registradas." scope="No baseline podem coincidir. Reescrita via modelo depende de preset com a etapa habilitada." target="chat"/>,'Conecte as representações do módulo 4 às etapas de uma execução.'),
  page('5.1.1','Prepare a query preservando a necessidade','preservando a necessidade',<>
    <Quote>Estou viajando amanhã e acho que minha VPN parou depois que trocaram meu certificado semana passada, então queria saber se existe algum procedimento para conseguir acesso novamente.</Quote>
    <Panel icon={Search} title="Núcleo do exemplo" tone="teal"><div className="e-terms">{['VPN','Certificado','Recuperar acesso'].map(value=><span key={value}>{value}</span>)}</div></Panel>
    <Note>Preserve a intenção e as condições relevantes. O tamanho da pergunta, por si só, não define a arquitetura.</Note>
  </>,'A consulta preparada precisa preservar o vínculo entre a troca do certificado e a perda de acesso.'),
  page('5.1.2','A consulta pode fornecer três tipos de sinal','três tipos de sinal',<>
    <QuerySignals/>
    <Note>Sinais ilustrativos · intent = política de reembolso · country = BR · year = 2026.</Note>
    <Note>Datas, intervalos e validade aberta dependem do contrato. Identidade e permissões vêm da aplicação.</Note>
  </>,'Os valores ilustram sinais e não são um filtro de autorização pronto.'),
  page('5.1.3','O pool vem antes da seleção de contexto','antes da seleção de contexto',<>
    <Steps titles={['Usuário','Query','Retrieval','Resultados','Selecionar contexto','LLM','Resposta']} icons={[MessageSquare,ScanText,Search,Files,Filter,BrainCircuit,FileText]}/>
    <Note>Um guia de ergonomia pode mencionar cadeira e deixar de fora sua regra de reembolso. Confira conteúdo e aplicabilidade.</Note>
  </>,'Este módulo define cortes e seleção. O próximo ensina o diagnóstico.'),
  page('5.2','Confira a aplicabilidade antes de executar','antes de executar',<Practice title="Benefício em Portugal" task="Consulte o benefício em Portugal no corpus ACME. Confira país e domínio nos ajustes." see="Abra os metadados dos resultados, além dos textos mais próximos." scope="Filtros de demonstração ilustram elegibilidade. Autorização de produção depende da política de acesso." target="chat"/>,'Use a mesma situação do capítulo 4 para analisar o conjunto permitido.'),
  page('5.2','Veja quais candidatos o filtro exclui','candidatos o filtro exclui',<Practice title="Filtros antes de selecionar evidência" task="Confira país, domínio e vigência no chat. Execute e inspecione os metadados." see="Observe o conjunto que restou e se alguma informação útil foi excluída." scope="O app demonstra filtros específicos. A posição pre/post depende do backend e do plano de busca." target="chat"/>,'Mostre o filtro efetivamente executado.'),
  page('5.2.1','Defina o universo elegível da consulta','universo elegível da consulta',<Sheet headers={['Função','Exemplo de restrição']} rows={[
    ['Assunto','Categoria ou documento apropriado.'],
    ['Aplicabilidade','País BR, departamento ou público.'],
    ['Vigência','Versão e intervalo válidos.'],
    ['Autorização','Tenant e permissões do usuário autenticado.'],
  ]} note="A aplicação precisa aplicar as condições ao executar a busca. Confira os candidatos eliminados por cada filtro."/>,'Diferencie condições derivadas da pergunta de identidade e permissões autenticadas.'),
  page('5.2.2','Antes da busca, o filtro restringe o universo','filtro restringe o universo',<>
    <Steps label="Pre-filter · exemplo ilustrativo" titles={['1 milhão de chunks','country = BR','80 mil chunks','Busca vetorial','Top-100 elegíveis']} icons={[Database,Filter,Files,Search,ListChecks]}/>
    <Steps label="Post-filter · corte inicial diferente" titles={['Busca','Top-10','7 inelegíveis saem','3 resultados']} icons={[Search,ListChecks,Filter,Files]}/>
    <Note>Os três restantes podem deixar de fora outros elegíveis. A autorização precisa impedir que qualquer conteúdo proibido chegue ao modelo.</Note>
  </>,'A posição do filtro afeta cobertura. Confira o plano do backend.'),
  page('5.2.3','O documento pode usar outro valor de país','outro valor de país',<>
    <Compare cards={[
      ['Metadado do documento correto',<Code>country = "Brazil"</Code>,FileText],
      ['Filtro executado',<Code>country = "BR"</Code>,Filter,'warn'],
    ]}/>
    <Note>Uma busca vazia tem várias causas possíveis. Confira a convenção aplicada para país e departamento.</Note>
  </>,'Mostre como um filtro sintaticamente válido pode excluir a evidência relevante.'),
  page('5.2.4','Autorização vale antes de recuperar e gerar','antes de recuperar e gerar',<>
    <Compare cards={[
      ['Fluxo inseguro','Recuperar documento proibido → enviar ao LLM → instruir “não mostre isso”. O conteúdo já foi exposto.',Files,'warn'],
      ['Fluxo com autorização','O contexto autenticado determina tenant e permissões. A recuperação e o contexto só usam dados autorizados.',ShieldCheck],
    ]}/>
    <Note>Avalie segurança e cobertura separadamente. O laboratório demonstra um conjunto específico de controles.</Note>
  </>,'Um resultado de outro tenant continua proibido mesmo se estiver em primeiro lugar.'),
  page('5.3','Ajuste os limites uma etapa por vez','uma etapa por vez',<Practice title="Pool e Top-K no BM25" task="Em Ajustes avançados, compare Pool de candidatos e Top-K na mesma pergunta." see="Observe resultados retornados, descartes e contexto enviado." scope="Mantenha as outras configurações fixas para atribuir o efeito ao limite alterado." target="chat"/>,'Cada limite atua sobre um conjunto diferente.'),
  page('5.3','Veja o que um limiar remove','o que um limiar remove',<Practice title="Teste de corte explícito" task="Execute BM25 sem limiar e anote os scores. Repita com um threshold escolhido." see="Verifique quais candidatos foram descartados e se sobrou evidência suficiente." scope="O limiar pertence à escala do mecanismo. BM25 e Dense precisam de calibração própria." target="chat"/>,'Inclua o caso em que não resta evidência.'),
  page('5.3.1','Um limite por etapa do pipeline','por etapa do pipeline',<Sheet headers={['Etapa','O que o limite controla']} rows={[
    ['Candidate pool','Quantos candidatos ficam disponíveis para refinamento.'],
    ['Reranking','Quais candidatos disponíveis serão reordenados.'],
    ['Contexto final','Quantas evidências serão enviadas dentro do orçamento.'],
  ]} note="Rank 6 fica fora de Top-5. O reranker reordena o que recebeu. Recuperar novos candidatos exige outra busca."/>,'Altere um limite de cada vez e avalie cobertura, ruído e custo.'),
  page('5.3.2','O significado do score depende do mecanismo','depende do mecanismo',<>
    <Compare cards={[
      ['Score do exemplo',<Code>cosine = 0,84</Code>,ChartBar],
      ['Interpretação equivocada','“84% de chance de o documento ser relevante.”',Search,'warn'],
    ]}/>
    <Note>Cosseno, dot product, BM25 e reranker têm escalas próprias. Interprete cada score no estágio que o produziu.</Note>
  </>,'Um valor de similaridade não calcula confiabilidade da evidência.'),
  page('5.3.3','Combine Top-K com um limiar de score','limiar de score',<ThresholdLab/>,'No exemplo fixo K=5 e threshold=0,75. Três passam. As posições não indicam IDs; vazio exige investigação.'),
  page('5.3.4','Um candidato relevante pode ficar fora do corte','fora do corte',<Sheet headers={['Query','Relevante','Score','Limiar de 0,75']} rows={[
    ['Q1','Sim','0,81','Passa'],['Q2','Sim','0,68','Excluído'],['Q3','Não','0,73','Excluído'],['Q4','Sim','0,79','Passa'],['Q5','Não','0,61','Excluído'],
  ]} note="Q2 é relevante e fica abaixo de 0,75. Calibre com exemplos rotulados e confira se o corte perde condições necessárias."/>,'Os números são hipotéticos. Observe perguntas relevantes perdidas, além do total de descartes.'),
  page('5.4','Observe a reordenação no projeto','reordenação no projeto',<Practice title="Híbrida com reranker LLM" task="Execute o preset e abra a lista antes/depois da reordenação." see="Veja os candidatos que chegaram, a nova ordem e o contexto enviado." scope="O preset requer autorização e créditos. O reranker opera sobre o pool que recebeu." target="chat"/>,'Diferencie cobertura da primeira busca de qualidade da ordenação.'),
  page('5.4.1','O refinamento trabalha com o pool disponível','pool disponível',<>
    <Steps titles={['1 milhão de chunks','Retriever rápido','Top-100','Refinar ordem','Top-5','LLM']} icons={[Database,Search,Files,ListChecks,Filter,BrainCircuit]}/>
    <Note>Presença e posição são problemas diferentes. Compare a nova ordem, o corte e o efeito sobre a evidência enviada.</Note>
  </>,'Os volumes são ilustrativos. O ranker posterior não busca o que o retriever descartou.'),
  page('5.4.2','Como cada método compara query e trecho','compara query e trecho',<Sheet headers={['Abordagem','Como compara','Consequência']} rows={[
    ['Bi-encoder','Codifica separadamente a query e o documento.','Representações dos documentos podem ser pré-computadas.'],
    ['Cross-encoder','Processa cada par query/documento em conjunto.','Avaliação por par, adequada a um subconjunto.'],
    ['Reranker do projeto','LLM generativo pontua os candidatos recebidos.','Inspecione contrato, scores, custo e limites.'],
  ]} note="O projeto usa o LLM generativo na etapa de reranking."/>,'Os três métodos têm implementações e perfis de custo diferentes.'),
  page('5.4.3','O mesmo conjunto, em outra ordem','em outra ordem',<>
    <Rerank/><Note>D2 sobe da terceira para a primeira posição. Compare posições. Os dois conjuntos de scores têm escalas próprias.</Note>
  </>,'Scores hipotéticos. Uma posição melhor não comprova que o trecho sustenta a resposta.'),
  page('5.4.4','Mais candidatos mudam cobertura e latência','cobertura e latência',<Sheet headers={['Pool','Recall antes do rerank','Latência']} rows={[
    ['10','72%','Baixa'],['50','91%','Média'],['100','96%','Maior'],['500','99%','Muito maior'],
  ]} note="Números hipotéticos. Compare nas mesmas perguntas e confira elegibilidade, latência e resposta."/>,'O gráfico hipotético serve para formular hipótese, não escolher parâmetros universais.'),
  page('5.5','Veja quais evidências cabem no orçamento','cabem no orçamento',<Practice title="Orçamento de contexto no laboratório" task="Mantenha pergunta e preset. Altere somente Orçamento de contexto em Ajustes avançados." see="Compare os candidatos com os trechos que chegaram à geração." scope="O orçamento do laboratório é em caracteres. Os exemplos teóricos desta aula usam tokens." target="chat"/>,'Recuperar um item não garante que ele cabe ou complementa o contexto.'),
  page('5.5.1','Selecione pela evidência necessária','pela evidência necessária',<Sheet headers={['Posição','Candidato','Decisão no exemplo']} rows={[
    ['1','Política vigente','Selecionada'],['2','Cópia da política','Descartada'],['3','Política antiga','Descartada'],['4','FAQ','Selecionado'],['5','Guia relacionado','Fora da seleção exibida'],
  ]} note="Autoridade, vigência, aplicabilidade, tamanho e complementaridade orientam a seleção."/>,'As posições são ilustrativas e não identificadores reais. A fonte não explicita uma razão particular para o guia relacionado.'),
  page('5.5.2','Preserve condições e evidências complementares','evidências complementares',<>
    <Compare cards={[
      ['Três trechos do mesmo documento',<Code>{'Chunk 7 — introdução da regra\nChunk 8 — exceção\nChunk 9 — exemplo'}</Code>,Files],
      ['Top-5 de trechos próximos',<Code>{'42, 43, 44, 45, 46\n\nEvidência complementar: 92'}</Code>,Layers],
    ]}/>
    <Note>Preserve condições e ordem quando necessárias. Cópia, versão e overlap exigem decisões distintas.</Note>
  </>,'Uma exceção do mesmo documento pode ser indispensável. Um ranking ocupado por trechos próximos pode deixar o chunk 92 de fora.'),
  page('5.5.3','5.400 tokens em um espaço de 4.000','espaço de 4.000',<>
    <Columns>
      <Panel icon={Files} title="Candidatos"><Sheet headers={['Chunk','Tokens']} rows={ [['1','800'],['2','1.200'],['3','900'],['4','1.500'],['5','1.000']]}/></Panel>
      <Panel icon={Filter} title="Orçamento para documentos" tone="teal"><p className="e-big-value">4.000 tokens</p><p>O total de 5.400 exige selecionar trechos, preservando valores e condições necessários.</p></Panel>
    </Columns>
    <Note>A soma usa tokens. O laboratório mede seu orçamento em caracteres.</Note>
  </>,'A seleção precisa caber e ainda sustentar o que foi perguntado.'),
  page('5.6','Localize a etapa onde a evidência se perdeu','evidência se perdeu',<Practice title="Inspecione o rastreio" task="Execute a consulta e abra lista, filtros, reranking, descartes e contexto." see="Diferencie trecho ausente, fora do pool, mal posicionado e descartado na montagem." scope="Resultados da busca são um recorte da base. Confira a ingestão antes de concluir que o fato inexiste." target="chat"/>,'Localize a primeira perda, em vez de atribuir tudo à geração.'),
  page('5.6','Compare o que foi configurado e executado','configurado e executado',<Practice title="Leia o JSON da execução" task="Após consultar, abra O que foi configurado e o que foi executado?" see="Localize as consultas, etapas realizadas e resultados." scope="O rastreio documenta a execução local. Integração com Langfuse e monitoramento em produção são outros cenários." target="chat"/>,'Um preset descreve comportamento previsto; o trace revela o comportamento executado.'),
  page('5.6.1','A pergunta define a evidência necessária','evidência necessária',<Sheet headers={['Necessidade','O que conferir']} rows={[
    ['Fato direto','Valor e condições.'],
    ['Regra com exceção','Regra e todos os trechos necessários à exceção.'],
    ['Identificador','A ocorrência solicitada.'],
    ['Paráfrase','Conteúdo que atende ao pedido.'],
    ['País ou versão','Evidência aplicável e autorizada.'],
  ]}/>,'Passe da forma linguística para o conjunto de evidências que a resposta requer.'),
  page('5.6.1','Cadeira elegível, limite diferente','limite diferente',<>
    <Quote>O funcionário temporário pode reembolsar uma cadeira de R$ 900?</Quote>
    <Compare cards={ [['Elegibilidade','A cadeira é um item elegível.',FileText],['Condição específica','Limite para temporários: R$ 600.',Filter]]}/>
    <Note>O exemplo exige a regra de elegibilidade e o limite para o público consultado.</Note>
  </>,'Não confunda este caso ilustrativo com o limite geral da próxima execução.'),
  page('5.6.2','Deixe a resposta declarar evidência insuficiente','evidência insuficiente',<>
    <Quote>Não encontrei informação suficiente nas fontes disponíveis.</Quote>
    <Compare cards={[
      ['Estacionamento residencial','Os candidatos podem não sustentar o benefício. Scores baixos orientam conferir cobertura e restrições.',Search],
      ['O que avaliar','Confira se o sistema se abstém quando falta suporte e responde quando a evidência é suficiente.',ListChecks],
    ]}/>
  </>,'A abstenção no exemplo delimita as fontes disponíveis sem afirmar que o benefício não existe.'),
  page('5.6.3','Da pergunta aos sinais que entram na busca','sinais que entram na busca',<>
    <Quote>{scenario}</Quote>
    <Compare cards={[
      ['Consulta semântica',<Code>limite para compra de cadeira ergonômica</Code>,Search],
      ['Restrições',<Code>{'country = BR\nstatus = active'}</Code>,Filter],
    ]}/>
    <Note>Exemplo ilustrativo em um corpus de 500 mil chunks. Inspecione texto enviado e filtros efetivos antes de comparar as listas.</Note>
  </>,'A consulta e a restrição representam partes diferentes da necessidade.'),
  page('5.6.3','Dois Top-30 produzem 45 candidatos únicos','45 candidatos únicos',<>
    <Steps label="Da consulta ao pool" titles={['Query','Processar','Aplicar filtros','BM25 e Dense','Fusão','Pool']} icons={[MessageSquare,ScanText,Filter,Search,GitMerge,Files]}/>
    <Sheet headers={['Etapa','Saída parcial ilustrativa']} rows={[
      ['BM25 Top-30','D17, D51, D82, …'],
      ['Vetorial Top-30','D82, D21, D17, …'],
      ['Fusão','D17, D82, D21, …'],
      ['Pool consolidado','45 candidatos únicos'],
    ]}/>
  </>,'Listas abreviadas. Os três IDs visíveis não bastam para calcular a fusão ou a quantidade final.'),
  page('5.6.4','Do pool para o contexto efetivamente usado','contexto efetivamente usado',<>
    <Steps titles={['Pool','Reranking','Deduplicar','Selecionar','LLM','Resposta']} icons={[Files,ListChecks,Layers,Filter,BrainCircuit,FileText]}/>
    <Sheet headers={['Estágio','Caso da cadeira ergonômica']} rows={[
      ['Reranking','D82, D17 e D21 aparecem no início.'],
      ['Sobreposição','D17 e D18 têm overlap no conjunto disponível.'],
      ['Contexto final','D82 e D21, com 1.700 tokens ilustrativos.'],
    ]}/>
  </>,'O trace precisa mostrar IDs, scores por canal, fusão, descartes, reranking e contexto efetivo. D18 estava fora dos trechos de listas abreviadas.'),
  page('5.6.4','Confira a resposta nas duas passagens','nas duas passagens',<>
    <Compare cards={[
      ['Elegibilidade','Cadeiras ergonômicas são equipamentos elegíveis.',FileText],
      ['Limite total no Brasil','R$ 1.200 a cada 24 meses.',FileText],
    ]}/>
    <Quote>{answer}</Quote>
    <Note>Exemplo ilustrativo. Encontre no trace a evidência usada e a primeira etapa em que um trecho necessário se perderia.</Note>
  </>,'Neste caso, ambas as condições sobrevivem à seleção do contexto.'),
  page('5.7','Use o trace para explicar a execução','explicar a execução',<Practice title="Da configuração aos resultados" task="Abra O que foi configurado e o que foi executado? e confira o JSON após consultar." see="Localize as etapas executadas, os candidatos e dados para investigar custos." scope="A execução local mostra rastreamento específico. Telemetria e observabilidade em produção dependem de outra integração." target="chat"/>,'Relacione o trace a perguntas operacionais sobre tempo, volume e falhas.'),
  page('5.7.1','295 ms em uma execução sequencial','execução sequencial',<>
    <Sheet headers={['Etapa','Tempo hipotético']} rows={[
      ['Embedding','40 ms'],['Busca vetorial','30 ms'],['BM25','20 ms'],['Fusão','5 ms'],['Reranking','200 ms'],['Total','295 ms'],
    ]}/>
    <Note>A soma cobre as cinco etapas sequenciais. Seleção e geração ficam fora deste cálculo. Para chamadas concorrentes, meça o tempo decorrido.</Note>
  </>,'Embeddings, busca, reranking e infraestrutura têm custos. Menos contexto pode reduzir geração; confira custo total e resultado.'),
  page('5.7.2','O volume muda o custo da operação','custo da operação',<>
    <Compare cards={[
      ['Uma base menor',<p className="e-big-value">10 mil chunks</p>,Database],
      ['Uma escala muito maior',<p className="e-big-value">100 milhões</p>,Database],
    ]}/>
    <Note>Meça índice, memória, filtros, replicação e throughput. O objetivo continua sendo evidência suficiente dentro do tempo e custo disponíveis.</Note>
  </>,'Volumes ilustrativos para discutir condições de operação, sem prescrever infraestrutura distribuída.'),
  page('5.7.3','Registre os sinais da execução e proteja os dados','proteja os dados',<Sheet headers={['Registrar','Finalidade']} rows={[
    ['Configuração solicitada e efetiva','Identificar o que foi executado.'],
    ['Tempos e chamadas por etapa','Localizar gargalo e custo.'],
    ['Falhas, vazios e descartes','Orientar a investigação.'],
    ['Política de logs','Proteger conteúdo e dados sensíveis.'],
  ]} note="Score baixo e retorno vazio orientam investigação. A evidência de referência vem da avaliação."/>,'Evite atribuir uma causa só a partir de um indicador.'),
  page('5.7.4','De uma execução à avaliação sistemática','à avaliação sistemática',<>
    <Steps titles={['Definir referências','Avaliar recuperação','Avaliar contexto','Avaliar resposta','Comparar mudanças']} icons={[FileText,Search,Layers,MessageSquare,ChartBar]}/>
    <Note>Uma demonstração fornece um caso observado. No Módulo 6, compare qualidade e operação com as mesmas referências.</Note>
  </>,'Retome os requisitos de evidência aplicável, qualidade, tempo e custo.'),
];
