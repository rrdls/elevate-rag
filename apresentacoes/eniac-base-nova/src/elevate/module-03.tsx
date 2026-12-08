import { useState } from 'react';
import {
  ArrowRight, BookOpen, BrainCircuit, Cloud, Code2, Copy, Database, FileCode, FileText, Files, Fingerprint, FolderOpen,
  GitBranch, Globe, History, Image, Layers, ListChecks, ListFilter, Menu, ScanText, Search, ShieldCheck, Table2, Ticket, Wrench,
} from 'lucide-react';
import { IngestionFlow } from './Diagrams';
import { Columns, Flow, Items, Note, Panel, Quote } from './Primitives';
import { Code, Compare, Practice, Sheet, Steps } from './Teaching';
import { modulePages } from './Series';

const lessons = [
  ['3.0','Arquitetura básica de ingestão','Da fonte à base pesquisável.',Database,
    '/capitulo-2#2-10-arquitetura-basica-de-ingestao'],
  ['3.1','Preparar conhecimento e acessar fontes','Da origem ao conteúdo pesquisável.',Files],
  ['3.2','Parsing e preservação das relações','Ordem, tabelas e estrutura.',ScanText],
  ['3.3','Limpeza e normalização sem destruir evidência','Ruído e significado.',Wrench],
  ['3.4','Estrutura, metadados, contexto e proveniência','Interpretação, acesso e rastreabilidade.',Fingerprint],
  ['3.5','Chunking: tamanho, fronteiras e overlap','Unidades recuperáveis.',Layers],
  ['3.6','Estratégias e unidades por tipo de documento','Fronteiras que respeitam a fonte.',FileCode],
  ['3.7','Indexação e ciclo de vida','Publicação, versões e repetição.',Database],
  ['3.8','Inspecionar e validar a ingestão','Da prévia à comparação controlada.',ListChecks],
] as const;
const headings = {
  '3.1.1':'Da fonte ao conteúdo pesquisável','3.1.2':'Uma unidade preparada para a busca','3.1.3':'Responsabilidades do pipeline de ingestão','3.1.4':'Loading e identidade da fonte',
  '3.2.1':'Extrair palavras não basta','3.2.2':'Ordem de leitura e colunas','3.2.3':'PDF textual, PDF digitalizado e OCR','3.2.4':'Ruído e quebras trazidos pela extração','3.2.5':'HTML, Markdown e documentos estruturados',
  '3.3.1':'Remover ruído antes de indexar','3.3.2':'Normalizar sem destruir identificadores','3.3.3':'Preservar números, condições e negações','3.3.4':'Duplicação de arquivos e de blocos',
  '3.4.1':'O trecho precisa manter seu assunto','3.4.2':'Identidade e atributos do documento e do chunk','3.4.3':'Representação de busca e evidência original','3.4.4':'Elegibilidade e autorização antes da geração','3.4.5':'Do resultado à fonte original',
  '3.5.1':'Por que dividir documentos','3.5.2':'Granularidade sem perder a condição','3.5.3':'Overlap: continuidade e repetição','3.5.4':'Uma regra e sua exceção precisam continuar juntas',
  '3.6.1':'Fixed-size, recursive e structure-aware','3.6.2':'Tabelas: preservar linha, coluna e valor','3.6.3':'Código: preservar unidades lógicas','3.6.4':'FAQ, documentos curtos e quando não dividir',
  '3.7.1':'Publicar representações no índice','3.7.2':'Identidade do processamento e mudanças nos chunks','3.7.3':'Atualização, vigência e disponibilidade no índice','3.7.4':'Exclusão precisa chegar à base pesquisável','3.7.5':'Repetir uma ingestão sem duplicar',
  '3.8.1':'Inspecionar parsing, chunks e metadados','3.8.2':'Conferir a prévia antes de publicar','3.8.3':'Comparar uma mudança e seguir para os mecanismos',
};
const {opening,page}=modulePages(3,lessons,headings);
const equipment='Funcionários podem solicitar reembolso para monitor, teclado, mouse e cadeira ergonômica.';
const limit='O limite total é de R$ 1.200 por período de 24 meses.';
const approval='Compras superiores a R$ 5.000 precisam de aprovação do diretor da área.';
const exception='A regra não se aplica a despesas emergenciais relacionadas a incidentes de severidade crítica.';

function Windows({overlap}: {overlap:number}) {
  const stride=500-overlap;
  const extent=1500;
  return <div className="e-window-plot" aria-label="Posição das janelas de 500 tokens">
    {[0,1,2].map(index=>{
      const start=1+index*stride;
      return <div className="e-window-row" key={index}>
        <strong>Chunk {index+1}</strong>
        <div className="e-window-track">
          <div className="e-window-range" style={{left:`${100*(start-1)/extent}%`,width:`${100*500/extent}%`}}>
            {index>0&&overlap>0&&<span className="e-window-shared" style={{width:`${overlap/5}%`}} aria-hidden/>}
            <span>{start}–{start+499}</span>
            {index<2&&overlap>0&&<span className="e-window-shared e-window-shared-end" style={{width:`${overlap/5}%`}} aria-hidden/>}
          </div>
        </div>
      </div>;
    })}
    <p>Janela de <strong>500 tokens</strong> · Avanço de <strong>{stride}</strong> · <strong>{overlap} tokens</strong> em comum entre vizinhos</p>
  </div>;
}
function Overlap() {
  const [value,setValue]=useState(100);
  return <>
    <div className="e-live e-window-lab"><label>Overlap em tokens <input type="range" min={0} max={150} step={50} value={value} onChange={e=>setValue(Number(e.currentTarget.value))}/></label><div aria-live="polite"><Windows overlap={value}/></div></div>
    <div className="e-paper"><Windows overlap={100}/></div>
    <Note>A área âmbar mostra a repetição. Mais overlap aumenta armazenamento e processamento. Uma exceção distante ainda pode ficar fora do chunk.</Note>
  </>;
}

export const module03 = [
  opening,
  page('3.0','Da fonte à base pesquisável','base pesquisável',<>
    <div className="e-ingestion-stages"><IngestionFlow/></div>
    <Note>A preparação transforma documentos em trechos com metadados e representações que podem ser encontrados no índice.</Note>
  </>,'Percorra o fluxo da esquerda para a direita. A representação pode usar embeddings ou outros sinais de busca. Os próximos slides retomam cada etapa.'),
  page('3.0.1','De onde vêm os dados?','vêm os dados?',<>
    <Columns columns={3}>
      <Panel icon={Files} title="Arquivos"><Items items={[
        {icon:FileText,text:'PDF'},{icon:FileText,text:'DOCX'},{icon:Globe,text:'HTML'},{icon:FileCode,text:'Markdown'},
      ]}/></Panel>
      <Panel icon={BookOpen} title="Bases de conhecimento e drives" tone="teal"><Items items={[
        {icon:BookOpen,text:'Confluence'},{icon:BookOpen,text:'Notion'},{icon:Cloud,text:'Google Drive'},{icon:FolderOpen,text:'SharePoint'},
      ]}/></Panel>
      <Panel icon={Database} title="Sistemas e desenvolvimento"><Items items={[
        {icon:Database,text:'Bancos de dados'},{icon:Code2,text:'APIs'},{icon:GitBranch,text:'Repositórios Git'},{icon:Ticket,text:'Tickets'},
      ]}/></Panel>
    </Columns>
    <Note>A ingestão começa pelo acesso aos dados em cada fonte.</Note>
  </>,'Use o catálogo como conjunto de exemplos de fontes. A etapa de acesso depende da origem dos dados.',
    undefined,'2-10-1-data-sources'),
  page('3.0.2','Loading e parsing preservam a estrutura','preservam a estrutura',<>
    <Columns>
      <Panel icon={FileText} title="O que pode vir em um PDF" tone="teal"><Items items={[
        {icon:FileText,text:'Título e parágrafos'},{icon:Table2,text:'Tabelas'},
        {icon:Layers,text:'Cabeçalhos e rodapés'},{icon:Image,text:'Imagens'},{icon:BookOpen,text:'Notas'},
      ]}/></Panel>
      <Panel icon={ScanText} title="Exemplo de extração">
        <div className="e-ingestion-example"><Items items={[
          {icon:FileText,text:'Na origem: “Prazo para pagamento: 30 dias”'},
        ]}/><Code>{'Prazo pagamento\n30\ndias\nPágina 18\nConfidencial'}</Code></div>
      </Panel>
    </Columns>
    <Note>Uma extração ruim separa os 30 dias da regra de pagamento e mistura o conteúdo com a paginação.</Note>
  </>,'Loading carrega o arquivo. Parsing extrai o conteúdo e o organiza em uma estrutura que as etapas seguintes podem usar. No exemplo, confira a ligação entre o prazo de pagamento e os 30 dias.',
    undefined,'2-10-2-loading-e-parsing'),
  page('3.0.3','Limpeza remove ruído do conteúdo','remove ruído',<>
    <Columns>
      <Panel icon={Wrench} title="O que pode ser removido" tone="teal"><Items items={[
        {icon:Layers,text:'Cabeçalhos repetidos e rodapés'},{icon:Menu,text:'Menus e elementos de navegação'},
        {icon:FileCode,text:'Caracteres incorretos'},{icon:Copy,text:'Conteúdo duplicado'},
      ]}/></Panel>
      <Panel icon={FileText} title="Exemplo · política de viagens">
        <div className="e-ingestion-example">
          <div><strong>Antes</strong><Code>{'CONFIDENCIAL — ACME\nPolítica de viagens\nO prazo para prestação de contas é de sete dias.\nPágina 18 de 42\nCONFIDENCIAL — ACME'}</Code></div>
          <div><strong>Depois</strong><Code>{'Política de viagens\nO prazo para prestação de contas é de sete dias.'}</Code></div>
        </div>
      </Panel>
    </Columns>
  </>,'No exemplo, o processo retira as marcas repetidas e a paginação. O título e a regra dos sete dias continuam juntos.',
    undefined,'2-10-3-limpeza'),
  page('3.0.4','Chunking divide o documento em trechos','divide o documento em trechos',<>
    <Columns>
      <Panel icon={BookOpen} title="Manual de RH · 400 páginas"><Items items={[
        {icon:FileText,text:'Férias'},{icon:FileText,text:'Benefícios'},{icon:FileText,text:'Desligamento'},
        {icon:FileText,text:'Equipamentos'},{icon:FileText,text:'Viagens'},
      ]}/></Panel>
      <Panel icon={Search} title="Consulta sobre férias" tone="teal">
        <p>A busca pode recuperar o trecho sobre <strong>férias</strong> como uma unidade do manual.</p>
      </Panel>
    </Columns>
    <Note>Chunks são partes menores do documento que podem ser recuperadas separadamente.</Note>
  </>,'Mostre a passagem do manual inteiro para unidades menores. Para a pergunta sobre férias, a região relevante pode ser localizada sem devolver as 400 páginas. O tema será aprofundado na seção de chunking.',
    undefined,'2-10-4-chunking'),
  page('3.0.5','Metadados acompanham o conteúdo','acompanham o conteúdo',<>
    <Columns>
      <Panel icon={Fingerprint} title="Registro ilustrativo">
        <Code>{JSON.stringify({document_id:'RH-042',title:'Política de Home Office',department:'RH',version:'3',valid_from:'2026-01-01',language:'pt-BR'},null,2)}</Code>
      </Panel>
      <Panel icon={ListChecks} title="O que os metadados permitem" tone="teal"><Items items={[
        {icon:ListFilter,text:'Filtrar resultados'},{icon:FolderOpen,text:'Organizar documentos'},
        {icon:ShieldCheck,text:'Controlar permissões'},{icon:History,text:'Identificar versões'},
        {icon:FileText,text:'Fornecer citações'},
      ]}/></Panel>
    </Columns>
  </>,'Metadados são informações armazenadas junto com o conteúdo. Mostre como identificar a política, seu departamento, a versão, a vigência e o idioma. Esses campos podem apoiar filtros e regras da aplicação.',
    undefined,'2-10-5-metadados'),
  page('3.0.6','Embeddings representam texto em vetores','texto em vetores',<>
    <div className="e-embedding-transform">
      <Panel icon={FileText} title="Texto de entrada"><p>Política para reembolso de notebook</p></Panel>
      <ArrowRight size={34} strokeWidth={1.8} aria-hidden/>
      <Panel icon={BrainCircuit} title="Modelo de embedding" tone="dark"><p>Transforma o texto em um vetor.</p></Panel>
      <ArrowRight size={34} strokeWidth={1.8} aria-hidden/>
      <Panel icon={Layers} title="Vetor de saída" tone="teal"><Code>[0.12, -0.83, 0.29, …, 0.41]</Code></Panel>
    </div>
    <Note>Vetor ilustrativo. A busca compara vetores para encontrar textos semanticamente semelhantes.</Note>
  </>,'Mostre primeiro a frase e depois o vetor produzido pelo modelo. Leia alguns números para deixar a ideia concreta. O Módulo 4 aprofunda embeddings e busca vetorial.',
    undefined,'2-10-6-embeddings'),
  page('3.0.7','Indexação torna o conteúdo pesquisável','torna o conteúdo pesquisável',<>
    <div className="e-ingestion-stages"><Flow label="Do conhecimento bruto ao conhecimento pesquisável" steps={[
      {icon:Files,title:'Conhecimento bruto',description:'Documentos e dados das fontes.'},
      {icon:Layers,title:'Conhecimento preparado',description:'Trechos, metadados e representações.'},
      {icon:Search,title:'Conhecimento pesquisável',description:'Unidades disponíveis para a busca no índice.',tone:'teal'},
    ]}/></div>
    <Note>O índice organiza o material para encontrar os trechos relevantes de forma eficiente.</Note>
  </>,'Retome o diagrama inicial e situe a indexação no fim da ingestão. A próxima seção volta ao acesso e à preparação das fontes.',
    undefined,'2-10-7-indexacao'),
  page('3.1','Da fonte à prévia de ingestão','prévia de ingestão',<Practice title="Veja cada estágio da preparação" task="Envie um Markdown descartável. Gere a prévia e abra Original, Limpo, Blocos, Chunks e Metadados." see="Associe cada aba à transformação que preparou a evidência." scope="A prévia pode ser revisada antes de publicar no índice."/>,'Retome a separação do capítulo 2. O módulo 4 aprofunda as representações.'),
  page('3.1.1','Onde a ingestão pode buscar conteúdo','buscar conteúdo',<>
    <Sheet headers={['Origem','Exemplos']} rows={[
      ['Arquivos','PDF, DOCX, HTML e Markdown'],
      ['Bases de conhecimento','Confluence, Notion, Google Drive e SharePoint'],
      ['Sistemas e desenvolvimento','Banco de dados, APIs, repositórios Git e tickets'],
    ]} note="Acesso à fonte é a primeira etapa. Para a busca, prepare unidades que preservem conteúdo, estrutura e origem."/>
  </>,'O catálogo é ilustrativo. Os conectores do app são um conjunto separado.'),
  page('3.1.2','Uma unidade pronta para recuperar','pronta para recuperar',<>
    <Compare cards={[
      ['Página 12 · seção 4.2',<><p><strong>Equipamentos elegíveis</strong></p><p>{equipment}</p><p>{limit}</p></>],
      ['Unidade preparada',<><p>{equipment}</p><p>{limit}</p></>,Layers],
    ]}/>
    <Note>Exemplo fictício. Dispositivos, limite total e período continuam associados na unidade.</Note>
  </>,'A unidade é uma ilustração. O processamento de um PDF real exige conferir a fonte.'),
  page('3.1.2','A unidade leva sua origem e suas condições','origem e suas condições',<Compare cards={[
    ['Origem e condições',<Code>{JSON.stringify({document_id:'RH-HOME-OFFICE-2026',section:'Equipamentos elegíveis',page:12,country:'BR',status:'active'},null,2)}</Code>,Fingerprint],
    ['O que rastrear',<><p>Documento, seção e página localizam a passagem. País e estado descrevem escopo e vigência.</p><p>Disponibilidade na busca depende da publicação.</p></>,Search],
  ]}/>,'Use os campos para voltar à página e conferir a passagem. A prévia não mede qualidade de recuperação.'),
  page('3.1.3','Responsabilidades na preparação do conteúdo','preparação do conteúdo',<>
    <Steps label="Acesse a fonte e preserve sua estrutura" titles={['Fontes','Loading','Parsing','Limpeza','Normalização','Estrutura']} icons={[Files,Database,ScanText,Wrench,Wrench,BookOpen]}/>
    <Steps label="Prepare unidades e publique para busca" titles={['Chunking','Metadados','Representação','Indexação','Base pesquisável']} icons={[Layers,Fingerprint,FileCode,Database,Search]}/>
    <Note>A estrutura extraída orienta o chunking. A representação pode ser vetorial, lexical ou combinar canais.</Note>
  </>,'Uma etapa pode acumular responsabilidades. O desenho não pressupõe uma chamada de sistema por bloco.'),
  page('3.1.4','Loading · preservar a identidade da fonte','identidade da fonte',<Compare cards={[
    ['Identidade de origem',<Code>{JSON.stringify({source_id:'doc-9821',source:'google-drive',name:'policy.pdf'},null,2)}</Code>,Fingerprint],
    ['Por que levar o identificador','Rastrear, atualizar ou remover o mesmo documento lógico.',History],
  ]}/>,'O registro é ilustrativo. Upload e integração com um conector corporativo são capacidades diferentes.'),
  page('3.2','Compare a extração antes de dividir','antes de dividir',<Practice title="PDF textual na prévia" task="Use um PDF textual descartável. Compare os modos de extração e mantenha tamanho e overlap." see="Confira ordem de leitura, quebras e relações no texto extraído." scope="O laboratório não faz OCR ou recuperação multimodal. PDF digitalizado pode não fornecer texto utilizável."/>,'O parsing precisa preservar as relações que dão sentido aos caracteres.'),
  page('3.2.1','Cada país precisa conservar seu limite','conservar seu limite',<>
    <Compare cards={[
      ['Relação perdida',<Code>{'Brasil Portugal\nR$ 1.200 € 900'}</Code>,ScanText,'warn'],
      ['Relação preservada',<Sheet headers={['País','Limite de reembolso']} rows={ [['Brasil','R$ 1.200'],['Portugal','€ 900']]}/>,FileText],
    ]}/>
    <Note>Valores fictícios. Posição, alinhamento e hierarquia ligam cada país à moeda e ao limite.</Note>
  </>,'Use a seção 4.2 como referência. Ter todas as palavras no resultado não garante que a relação sobreviveu.'),
  page('3.2.2','Duas colunas podem virar uma ordem errada','ordem errada',<>
    <Compare cards={[
      ['Na página',<Sheet headers={['Coluna 1 · férias','Coluna 2 · viagens']} rows={ [['Prazo de 30 dias','Limite de R$ 900']]}/>,BookOpen,'teal'],
      ['Sequência extraída',<Code>{'Política de férias\nPolítica de viagens\nPrazo: 30 dias\nLimite: R$ 900'}</Code>,ScanText,'warn'],
    ]}/>
    <Note>Compare com a página original e confira qual título corresponde a cada valor.</Note>
  </>,'A leitura linha a linha pode intercalar os títulos e suas condições.'),
  page('3.2.3','PDF textual, imagem e erro de OCR','erro de OCR',<>
    <Steps label="Reconhecer texto de um PDF digitalizado" titles={['Imagem','OCR','Texto reconhecido']} icons={[Files,ScanText,FileText]}/>
    <Compare cards={ [['Valor impresso',<Code>R$ 1.200</Code>,FileText,'teal'],['Reconhecimento com erro',<Code>R$ I.200</Code>,ScanText,'warn']]}/>
    <Note>Mesmo com texto extraível, confira a ordem e as relações. OCR pode trocar caracteres.</Note>
  </>,'A letra I no valor extraído é um erro ilustrativo. O app web não faz OCR.'),
  page('3.2.4','Encontre as quebras introduzidas na extração','quebras introduzidas na extração',<>
    <Compare cards={ [['Na página',<Code>{'autenti-\ncação'}</Code>],['Texto extraído',<Code>autenti- cação</Code>,ScanText,'warn'],['Após correção',<Code>autenticação</Code>,Wrench]]}/>
    <Note>A mesma inspeção localiza cabeçalhos repetidos e paginação. Confira hífens de identificadores antes de normalizar.</Note>
  </>,'Separe a detecção do problema da regra de correção.'),
  page('3.2.5','Use a hierarquia que a fonte oferece','hierarquia que a fonte oferece',<>
    <Compare cards={ [['HTML',<Code>{'<h1>Política de férias</h1>\n<h2>Elegibilidade</h2>\n<p>...</p>'}</Code>,FileCode],['Markdown',<Code>{'# Segurança\n\n## VPN\n\n### Certificados'}</Code>,FileText]]}/>
    <Note>Preserve títulos e conteúdo principal. Separe navegação. Em DOCX, estilos e tabelas dependem do parser.</Note>
  </>,'O suporte de upload tem limites. Mesmo com estrutura explícita é necessário revisar a extração.'),
  page('3.3','O que mudou entre original e limpo?','entre original e limpo?',<Practice title="Compare a mesma fonte" task="Gere a prévia com limpeza e compare Original e Limpo." see="Confira números, códigos e condições uma a uma." scope="As regras deste laboratório cobrem um conjunto específico de transformações."/>,'A utilidade da transformação depende do significado preservado.'),
  page('3.3.1','Remova repetições sem apagar a regra','sem apagar a regra',<>
    <Compare cards={[
      ['Antes',<Code>{'CONFIDENCIAL — ACME\n\nPolítica de viagens\n\nO prazo para prestação de contas é de sete dias.\n\nPágina 18 de 42\nCONFIDENCIAL — ACME'}</Code>],
      ['Depois',<Code>{'Política de viagens\n\nO prazo para prestação de contas é de sete dias.'}</Code>,Wrench],
    ]}/>
    <Note>Ruído afeta sinais lexicais e vetoriais. Preserve condições de acesso e conteúdo útil, mesmo que se repitam.</Note>
  </>,'A busca usa o conteúdo indexado. Limpeza é transformação desse conteúdo.'),
  page('3.3.2','Normalize espaços e preserve códigos','preserve códigos',<>
    <Compare cards={[
      ['Espaços e quebras',<><Code>{'múltiplos    espaços\n→ múltiplos espaços'}</Code><p>Confira a transformação no texto limpo.</p></>,Wrench],
      ['Identificador',<><Code>ERR-84921</Code><p>O hífen faz parte do código da consulta.</p></>,Fingerprint],
    ]}/>
    <Note>Ao normalizar espaços, quebras ou Unicode, confira a correspondência de caracteres que carregam significado.</Note>
  </>,'Compare antes e depois da transformação.'),
  page('3.3.3','Remover uma palavra pode inverter a regra','inverter a regra',<>
    <Compare cards={[
      ['Regra original',<p><strong>NÃO</strong> é necessária aprovação.</p>,FileText,'teal'],
      ['Após perder a negação','É necessária aprovação.',ScanText,'warn'],
    ]}/>
    <Note>Ao limpar, confira números, unidades, códigos, nomes, títulos, símbolos e negações.</Note>
  </>,'Compare a afirmação que cada texto sustenta.'),
  page('3.3.4','Cinco resultados podem repetir a mesma política','repetir a mesma política',<>
    <Steps label="Efeito de cópias na recuperação" titles={['Query','Top-5','Cinco cópias da mesma política']} icons={[Search,Layers,Files]}/>
    <Compare cards={[
      ['Possíveis cópias na origem',<Code>{'policy.pdf\npolicy-copy.pdf\npolicy-final.pdf\npolicy-final-v2.pdf'}</Code>,Files],
      ['Blocos repetidos no parsing','Cheque se a repetição surgiu durante a extração. Investigue se são cópias ou versões com diferenças relevantes.',ScanText],
    ]}/>
  </>,'Diversidade de evidência e manutenção de versões são decisões diferentes. A lista e o Top-5 são ilustrações.'),
  page('3.4','Metadados acompanham o trecho','acompanham o trecho',<Practice title="Confira os campos da prévia" task="Preencha título, domínio, país e versão no arquivo de ensaio. Gere a prévia e abra Metadados." see="Identifique quais valores vieram da fonte e quais foram informados na preparação." scope="Confira a correção dos dados antes de usá-los em filtros ou políticas de acesso."/>,'Mostre os campos que terão função na recuperação.'),
  page('3.4','Volte do chunk à origem','do chunk à origem',<Practice title="Localize a passagem" task="Selecione um chunk na prévia. Abra página, bloco, metadados e intervalo." see="Localize a evidência no texto limpo da página pelo intervalo [início, fim)." scope="O intervalo é relativo ao texto limpo. Coordenadas visuais e offsets no arquivo binário são outras referências."/>,'Use o clique como exercício de rastreabilidade.'),
  page('3.4','Identifique o texto usado como evidência','usado como evidência',<Practice title="Fonte e contexto auxiliar" task="Compare passagem, título, caminho da seção e metadados de um chunk com o original." see="Identifique quais palavras da fonte sustentam a afirmação e quais informações apenas direcionam a busca." scope="A geração de summaries e keywords para indexação pertence aos exemplos e scripts da aula."/>,'A inspeção web não gera automaticamente summaries ou keywords.'),
  page('3.4.1','A hierarquia dá assunto ao trecho','dá assunto ao trecho',<>
    <Steps label="Caminho da seção" titles={['Política de viagens','Viagens internacionais','Hospedagem','Limite por diária']}/>
    <Quote>O limite é de R$ 1.000 por diária.</Quote>
    <Note>Junte título e caminho ao trecho, com página e posição quando disponíveis. Confira se esse contexto ajuda a recuperação.</Note>
  </>,'O caminho vem da estrutura da fonte. A regra por diária pertence à seção de hospedagem em viagens internacionais.'),
  page('3.4.2','Documento e chunk têm identidades próprias','identidades próprias',<Compare cards={[
    ['Registro ilustrativo',<Code>{JSON.stringify({chunk_id:'ch-819',document_id:'doc-92',title:'Política de Viagens',country:'BR',department:'Finance',version:'2026.2',status:'active',page:22,language:'pt-BR'},null,2)}</Code>,Fingerprint],
    ['Como ler os atributos',<><p><strong>Identidade.</strong> Ligue o chunk ao documento lógico.</p><p><strong>Origem.</strong> Título, página e idioma ajudam a localizar e interpretar.</p><p><strong>Elegibilidade.</strong> País, versão e estado delimitam o escopo.</p></>,BookOpen],
  ]}/>,'O JSON ilustra os papéis, sem definir o contrato de API. Confirme os valores dos campos.'),
  page('3.4.3','O que a busca representa e o que a geração usa','o que a geração usa',<Sheet headers={['Destino','Função','Conteúdo']} rows={[
    ['Busca','Localizar a passagem','Texto, caminho da seção e outros sinais auxiliares.'],
    ['Geração','Fundamentar a resposta','Passagem original interpretável e proveniência.'],
  ]} note="Título e seção podem vir diretamente da fonte. Resumos ou descrições gerados exigem avaliação."/>,'Em caso de divergência, confirme o suporte na passagem original. O upload não produz automaticamente summaries ou keywords.'),
  page('3.4.4','Aplique autorização antes de enviar evidências','antes de enviar evidências',<>
    <Compare cards={[
      ['Escopo da consulta',<Code>{'country = BR\nstatus = active'}</Code>,Search],
      ['Condição de acesso',<Code>access_group = finance-directors</Code>,ShieldCheck],
    ]}/>
    <Note>Use os campos para aplicar a política de acesso antes de fornecer o trecho ao modelo.</Note>
  </>,'Campo preenchido é metadado. A filtragem e a autorização dependem da aplicação. O capítulo 5 aprofunda elegibilidade.'),
  page('3.4.5','Rastreie a resposta até a fonte','até a fonte',<>
    <Steps titles={['Resposta','Chunk','Seção','Página','Documento','Fonte original']}/>
    <Note>A origem permite citar, auditar, diagnosticar e manter. Volte à passagem para verificar se ela sustenta a afirmação.</Note>
  </>,'No laboratório, offsets se referem ao texto limpo. Posição visual na página é uma referência distinta.'),
  page('3.5','Compare tamanhos no mesmo arquivo','no mesmo arquivo',<Practice title="Tamanho muda a unidade recuperável" task="Gere duas prévias, com chunks menores e maiores. Anote tamanho e overlap." see="Compare quantidade de chunks e se regra e condição continuam juntas em Blocos e Chunks." scope="O tamanho no app é em caracteres. Para medir recall, teste perguntas com a base publicada."/>,'Escolha evidência que precisa sobreviver à mudança de fronteira.'),
  page('3.5','Mude só a sobreposição entre janelas','sobreposição entre janelas',<Practice title="Continuidade e repetição" task="Mantenha arquivo e tamanho. Varie somente o overlap entre duas prévias." see="Confira se o trecho repetido realmente reúne a condição separada." scope="Overlap aumenta redundância. A configuração precisa ser avaliada para as perguntas e fontes da aplicação."/>,'Os valores de overlap do laboratório seguem a unidade de caracteres.'),
  page('3.5.1','Por que dividir um documento?','dividir um documento?',<Sheet headers={['Objetivo','Decisão']} rows={[
    ['Localizar passagem','Identifique onde está a evidência no documento relacionado.'],
    ['Respeitar a entrada','Limite do embedding e janela de geração são restrições diferentes.'],
    ['Manter foco','Assuntos misturados podem diluir o sinal mesmo quando a entrada cabe.'],
    ['Preservar significado','Mantenha regra e exceção interpretáveis.'],
    ['Conservar origem','A resposta precisa apontar a passagem usada.'],
  ]}/>,'Busque suficiência para a pergunta, além de tamanho compatível com cada etapa.'),
  page('3.5.2','Um corte também pode separar condições','separar condições',<>
    <Steps label="Exemplo de regra fragmentada" titles={['Funcionários podem solicitar','até R$ 1.200','a cada 24 meses.']}/>
    <Compare cards={ [['Menor','Mais granularidade, com risco de perder condições e referências.'],['Maior','Mais entorno, com risco de misturar assuntos e aumentar custo.']]}/>
    <Note>Declare a unidade. Parâmetros do app usam caracteres. O exemplo seguinte usa tokens.</Note>
  </>,'Caracteres e tokens não são intercambiáveis. O tamanho depende da fonte, das perguntas e das restrições.'),
  page('3.5.3','Overlap · veja onde os tokens se repetem','os tokens se repetem',<Overlap/>,'Mostre o exemplo de janelas 1–500, 401–900 e 801–1300 com 100 tokens em comum. Compare com o estado sem sobreposição.'),
  page('3.5.4','Separe a regra da exceção e teste o resultado','regra da exceção',<>
    <Quote>Uma compra emergencial de R$ 10.000 durante um incidente crítico precisa de aprovação?</Quote>
    <Compare cards={[
      ['Chunk A · regra',approval,FileText,'warn'],
      ['Chunk B · exceção',exception,FileText],
    ]}/>
    <Note>Política fictícia · Se a busca recuperar só A, o modelo recebe a regra geral sem a exceção aplicável.</Note>
  </>,'Este é o corte problemático da seção 5.3 de aprovação. Faça a pergunta antes de revelar a composição seguinte.'),
  page('3.5.4','Recupere a regra com a exceção aplicável','exceção aplicável',<>
    <Panel title="Unidade de recuperação · seção 5.3" icon={FileText} tone="teal"><p>{approval}</p><p><strong>Exceção.</strong> {exception}</p></Panel>
    <Note>No cenário fictício de R$ 10.000, a exceção se aplica porque a despesa é emergencial e o incidente é de severidade crítica.</Note>
  </>,'Outras situações exigem conferir as condições na própria evidência.'),
  page('3.6','Veja onde o corte fixo cai','o corte fixo cai',<Practice title="Corte fixo na prática" task="Selecione corte fixo e gere a prévia de um texto com regra e exceção." see="Identifique as fronteiras e confira se uma condição foi separada." scope="O corte do laboratório é por caracteres. Outras estratégias são apresentadas na aula."/>,'Compare visualmente com a unidade preservada na aula anterior.'),
  page('3.6','Compare fronteiras com estrutura','fronteiras com estrutura',<Practice title="A estrutura influencia o corte" task="Use o mesmo Markdown com títulos e parágrafos para comparar corte fixo e estratégia estrutural." see="Acompanhe como blocos e títulos chegam aos chunks." scope="O modo estrutural usa a organização do documento. O modo semântico e os exemplos de HTML/DOCX ficam nas demonstrações específicas."/>,'No app, a estrutura é diferente de segmentar por similaridade de embeddings.'),
  page('3.6.1','Três formas de escolher as fronteiras','escolher as fronteiras',<Sheet headers={['Estratégia','Unidade de corte','O que conferir']} rows={[
    ['Fixed-size','Unidade e tamanho definidos','Separa regra e exceção?'],
    ['Recursive','Tenta separadores progressivamente menores','Separadores e limites combinam com a fonte?'],
    ['Structure-aware','Títulos, seções e unidades extraídas','O parser recuperou a hierarquia corretamente?'],
  ]} note="Semantic chunking procura mudanças de assunto. Avalie o custo adicional e a sensibilidade da técnica."/>,'Compare as estratégias mantendo a mesma fonte. O benefício depende da qualidade real da preparação.'),
  page('3.6.1','Do título à unidade estrutural','unidade estrutural',<Compare cards={[
    ['Hierarquia disponível',<Code>{'# Política de viagens\n\n## Hospedagem\n\n### Limites'}</Code>,FileCode],
    ['Unidade contextualizada',<Code>{'Título: Política de viagens\nSeção: Hospedagem > Limites\n\nA diária máxima...'}</Code>,Layers],
  ]}/>,'Mostre como um caminho derivado de cabeçalhos dá contexto sem inventar fatos.'),
  page('3.6.2','Preserve linha, cabeçalho e valor','linha, cabeçalho e valor',<Sheet headers={['Linha','Cabeçalho preservado','Valor fictício']} rows={[
    ['Brasil','Limite de reembolso','R$ 1.200'],
    ['Portugal','Limite de reembolso','€ 900'],
  ]} note="Tabelas extensas podem exigir uma consulta estruturada. Integração SQL é uma capacidade separada do upload."/>,'O chunk precisa dizer o que o valor mede e a qual linha pertence.'),
  page('3.6.3','Preserve a unidade lógica do código','unidade lógica do código',<>
    <Compare cards={[
      ['Esboço de função',<Code>{'def authenticate_user(...):\n    ...'}</Code>,FileCode,'teal'],
      ['Fronteira dentro da função',<Code>{'Chunk A: assinatura + metade da função\nChunk B: restante da função'}</Code>,Layers,'warn'],
    ]}/>
    <Note>Funções, métodos, classes e módulos precisam de suas dependências relevantes. Confira o contexto e os limites disponíveis.</Note>
  </>,'O esboço não é executável. O upload não promete análise de AST.'),
  page('3.6.4','Quando faz sentido manter a unidade inteira?','manter a unidade inteira?',<>
    <Compare cards={[
      ['FAQ',<Code>{'Pergunta: Como redefinir minha senha?\nResposta: Acesse...'}</Code>,BookOpen,'teal'],
      ['Documento curto','Mantenha inteiro se o conteúdo for coerente e couber no método de representação.',FileText],
    ]}/>
    <Note>FAQ funciona como par pergunta–resposta. Um documento de 180 tokens é um exemplo, com decisão dependente do caso.</Note>
  </>,'A fronteira de FAQ preserva a relação entre pergunta e resposta.'),
  page('3.7','Documento, processamento e conteúdo','processamento e conteúdo',<Practice title="Identidades da prévia" task="Abra as legendas de document_id, ingestion_id e content_hash em Metadados." see="Diferencie identidade do documento lógico, processamento com configuração e impressão do conteúdo." scope="Mudanças de configuração ou conteúdo podem produzir um processamento diferente para o mesmo documento lógico."/>,'Volte ao source_id de 3.1 e diferencie os três níveis.'),
  page('3.7','Publique uma alteração controlada','uma alteração controlada',<Practice title="Atualizar sem manter evidência antiga" task="Publique um documento descartável e reenvie uma alteração com a mesma identidade lógica." see="Compare versão, documentos publicados e snapshot. Consulte a nova passagem." scope="A substituição altera o índice e pode invalidar conversas anteriores. Preserve o corpus ACME usado em avaliação."/>,'Faça a demonstração somente com o documento descartável.'),
  page('3.7','Repita a mesma publicação','a mesma publicação',<Practice title="Procure duplicação indevida" task="Repita o mesmo arquivo descartável com a mesma configuração de processamento e publicação." see="Compare a identidade da ingestão e as contagens de documentos e chunks." scope="O ensaio de idempotência pressupõe os mesmos dados e parâmetros."/>,'Reprocessar com uma nova configuração é um cenário diferente.'),
  page('3.7.1','Do texto aos canais de busca','canais de busca',<>
    <Steps label="Canal vetorial" titles={['Texto enriquecido','Embedding','Índice vetorial']} icons={[FileText,Layers,Database]}/>
    <Steps label="Canal lexical" titles={['Texto','Índice lexical']} icons={[FileText,Database]}/>
    <Note>Os dois canais podem coexistir. Cada um depende da publicação, e o índice lexical recebe texto diretamente.</Note>
  </>,'O desenho não pressupõe paralelismo, embeddings no canal lexical ou obrigatoriedade dos dois índices.'),
  page('3.7.2','Identifique de onde veio cada chunk','de onde veio cada chunk',<Sheet headers={['Campo','O que identifica']} rows={[
    ['document_id','Documento lógico.'],
    ['ingestion_id','Processamento do conteúdo com a sua configuração.'],
    ['content_hash','Impressão digital do conteúdo.'],
  ]} note="Se conteúdo, parser ou fronteiras mudarem, as novas unidades podem receber outros IDs."/>,'Mostre quais valores mudarão no teste e qual vínculo permanece.'),
  page('3.7.3','Atualize os chunks usados na consulta','chunks usados na consulta',<>
    <Compare cards={ [['Antes',<Code>limite = 800</Code>,History],['Depois',<Code>limite = 1.200</Code>,FileText]]}/>
    <Steps label="Atualização com canal vetorial" titles={['Detectar alteração','Invalidar chunks antigos','Gerar novos chunks','Gerar embeddings','Atualizar índices']}/>
  </>,'Instrua a remover ou invalidar as antigas unidades consultáveis, de acordo com a política de ciclo de vida.'),
  page('3.7.3','Vigência, atualização e publicação','atualização e publicação',<Compare cards={[
    ['Versão e condições temporais',<Code>{JSON.stringify({version:'2026.3',valid_from:'2026-07-01',status:'active',updated_at:'2026-07-02'},null,2)}</Code>,History],
    ['Três momentos','Quando a regra vale, quando a fonte foi atualizada e quando a representação chegou ao índice. Cada processo precisa acompanhar seu estado.',Database],
  ]}/>,'Batch, incremental e sincronização precisam de controle de estado. O exemplo não informa quando o índice foi atualizado.'),
  page('3.7.4','A exclusão precisa chegar à busca','chegar à busca',<>
    <Compare cards={[
      ['Origem',<p><code>policy-old.pdf</code> foi removido.</p>,Files],
      ['Base consultada','Se os chunks antigos continuarem elegíveis, a aplicação ainda poderá usá-los.',Search,'warn'],
    ]}/>
    <Note>Aplique retenção e acesso à base consultada. Use documentos descartáveis para verificar o caminho de exclusão.</Note>
  </>,'Ocultar um arquivo da interface é diferente de remover sua acessibilidade no índice. Preserve o corpus comparativo.'),
  page('3.7.5','Repetir a ingestão deve preservar a quantidade','preservar a quantidade',<>
    <Steps label="A repetição cria cópias" titles={['Documento','10 chunks','Rodar novamente','Mais 10 duplicados']}/>
    <Steps label="Repetição idempotente" titles={['Mesmos IDs','Upsert','Sem duplicação']} icons={[Fingerprint,Database,ShieldCheck]}/>
    <Note>Teste com os mesmos dados e parâmetros. A mudança de configuração exige tratar as unidades antigas.</Note>
  </>,'Mesmo com IDs estáveis e upsert, é preciso tratar unidades obsoletas e exclusões.'),
  page('3.8','Inspecione o que ficou pesquisável','o que ficou pesquisável',<Practice title="Inspecione antes de culpar a busca" task="Abra um documento publicado em Inspecionar e percorra Original, Limpo, Blocos e Chunks." see="Localize a evidência e verifique se a regra chegou inteira à representação pesquisável." scope="A inspeção aponta perdas anteriores à ordenação, causadas por parsing ou divisão."/>,'Separe falhas de preparação das falhas do ranking.'),
  page('3.8','Compare prévias e formule uma hipótese','formule uma hipótese',<Practice title="Inspeção e avaliação" task="Compare duas prévias do mesmo arquivo. Registre quais regras ficaram completas e onde sobrou ruído." see="Use as mesmas perguntas para medir se a mudança de preparação melhorou a recuperação." scope="A comparação de presets usa um snapshot. Para comparar ingestões, use execuções separadas ou a demonstração específica."/>,'Uma prévia informa o estado do processamento. Avaliação é observação com perguntas e critério comuns.'),
  page('3.8.1','Se o valor de Portugal saiu errado','valor de Portugal saiu errado',<Sheet headers={['Conferência','O que comparar']} rows={[
    ['Parsing','Ordem, títulos e ligação de Portugal ao valor.'],
    ['Limpeza','Números, símbolos, códigos e negações.'],
    ['Chunks','Fronteiras, unidade, repetição, regra e exceção.'],
    ['Metadados','country, versão e caminho até a fonte.'],
  ]} note="Relação perdida, fragmentação, país incorreto e versão antiga são hipóteses distintas para o mesmo sintoma."/>,'Compare cada etapa com a fonte original para localizar onde o erro apareceu.'),
  page('3.8.2','Passe pela prévia antes de publicar','prévia antes de publicar',<>
    <Steps label="No laboratório" titles={['Arquivo de ensaio','Parser e estratégia','Tamanho e overlap','Gerar prévia','Revisar']}/>
    <Note>Percorra Original, Limpo, Blocos, Chunks e Metadados. Compare-os com o PDF textual, Markdown ou texto de ensaio.</Note>
    <Note>Os parâmetros usam caracteres. O laboratório não faz OCR. O comando de publicação altera a base local.</Note>
  </>,'Separe os testes reais de prévia dos JSONs ilustrativos. Preserve o corpus das comparações.'),
  page('3.8.3','Altere uma decisão e meça novamente','meça novamente',<>
    <Steps label="Comparação controlada" titles={['Hipótese','Mesma fonte e perguntas','Uma mudança','Reindexar','Medir']}/>
    <Note>Confira significado, origem, elegibilidade, versões e exclusões. Use snapshots distintos para comparar ingestões.</Note>
    <Note>Módulo 4: representações e busca. Módulo 5: filtros e contexto.</Note>
  </>,'Mudanças ilustrativas não medem ganho real. Retome as hipóteses quando houver perguntas de avaliação.'),
];
