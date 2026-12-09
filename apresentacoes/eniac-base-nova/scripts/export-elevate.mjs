import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PDFDocument } from 'pdf-lib';
import { launchBrowser } from './browser.mjs';
import { startServer } from './server.mjs';

const selection = process.argv[2] ?? '1';
assert.match(selection, /^(?:[1-7]|serie)$/);
const browser = await launchBrowser();
const server = await startServer();
const module = selection === 'serie' ? 0 : Number(selection);
const screenshotDir = process.env.ELEVATE_SCREENSHOTS;
const expectedSections = {
  1: ['1.1','1.1.1','1.1.2','1.1.3','1.2','1.2.1','1.2.2','1.2.3','1.3'],
  2: ['2.1','2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.2','2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7'],
  3: ['3.1', '3.2', '3.2.1', '3.2.2', '3.2.3', '3.2.4', '3.2.5', '3.3', '3.3.1', '3.3.2', '3.3.3', '3.3.4', '3.4', '3.4.1', '3.4.2', '3.4.3', '3.4.4', '3.4.5', '3.4.6', '3.5', '3.5.1', '3.5.2', '3.5.3', '3.5.4', '3.5.5', '3.5.6'],
  4: ['4.1', '4.1.1', '4.1.2', '4.1.3', '4.2', '4.2.1', '4.2.2', '4.2.3', '4.3', '4.3.1', '4.3.2', '4.3.3'],
  5: ['5.1', '5.2', '5.2.1', '5.2.2', '5.2.3', '5.3', '5.3.1', '5.3.2', '5.3.3', '5.3.4', '5.4', '5.4.1', '5.4.2', '5.4.3', '5.5', '5.5.1', '5.5.2', '5.5.3'],
  6: ['6.1','6.2','6.2.1','6.2.2','6.2.3','6.2.4','6.3','6.3.1','6.3.2','6.3.3','6.4','6.4.1','6.4.2','6.4.3','6.4.4','6.4.5','6.5','6.5.1','6.5.2','6.5.3','6.5.4','6.5.5','6.5.6'],
  7: ['7.1','7.2','7.2.1','7.2.2','7.2.3','7.2.4','7.2.5','7.3','7.3.1','7.3.2','7.3.3','7.3.4','7.4','7.4.1','7.4.2','7.4.3','7.4.4','7.5','7.5.1','7.5.2','7.5.3','7.5.4','7.5.5'],
};
const viewport = { width: 1664, height: 1088 };
const url = server.url + '/elevate.html';
const faults = [];
const geometry = [];

async function prepare(page, suffix = '') {
  page.on('pageerror', err => faults.push(err.message));
  page.on('response', response => {
    if (!response.ok() && response.status() !== 304) faults.push(`${response.status()} ${response.url()}`);
  });
  await page.route('**/*', route => route.request().url().startsWith(server.url + '/') ? route.continue() : route.abort());
  await page.goto(url + suffix);
  await page.locator('[data-course-slide]').first().waitFor({state:'attached'});
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(img => img.decode()));
  });
}

async function checkFooter(slide, expectedLabel, expectedCount) {
  const footer = slide.locator('.slide-footer');
  assert.equal(await footer.locator('div').textContent(),expectedLabel);
  assert.equal(await footer.locator('span').textContent(),expectedCount);
  const layout = await footer.evaluate(element => {
    const labelText = document.createRange();
    labelText.selectNodeContents(element.firstElementChild);
    const counter = element.lastElementChild.getBoundingClientRect();
    return {
      lines: labelText.getClientRects().length,
      gap: counter.left - labelText.getBoundingClientRect().right,
    };
  });
  assert.equal(layout.lines,1,`Rodapé em mais de uma linha: ${expectedLabel}`);
  assert.ok(layout.gap>=12,`Rodapé sem folga para o contador: ${expectedLabel}`);
}

async function checkFrame(s, mode) {
  const clipped = await s.evaluate(el => {
    const frame = el.getBoundingClientRect();
    const footer = el.querySelector('footer').getBoundingClientRect();
    const nodeLabels = [...el.querySelectorAll('[data-diagram-node]')].flatMap(node => {
      const text = node.querySelector('text');
      const label = text.getBBox();
      const box = node.querySelector('rect').getBBox();
      const right = box.x + box.width - label.x - label.width;
      const left = label.x - box.x;
      const top = label.y - box.y;
      const bottom = box.y + box.height - label.y - label.height;
      return Math.min(left,right)<11 || Math.min(top,bottom)<7
        ? [{name:text.textContent, inset:{left,right,top,bottom}}] : [];
    });
    return nodeLabels.concat([...el.querySelectorAll('.e-body, .e-body > *, .e-panel, .e-panel > *, .e-quote, .e-flow-box strong, .e-matrix td, .e-matrix th, .e-diagram text, .e-agenda li, .e-agenda-print li, .e-section-opening, .e-section-opening > *, .e-lesson-index a, img')]
      .filter(n => !n.closest('.e-paper') || getComputedStyle(n.closest('.e-paper')).display !== 'none')
      .flatMap(n => {
        const b = n.getBoundingClientRect();
        if (!b.width || !b.height || (b.left >= frame.left-1 && b.right <= frame.right+1 && b.top >= frame.top-1 && b.bottom <= footer.top + 1)) return [];
        return [{name:n.textContent.trim().slice(0,95), left:Math.round(b.left-frame.left), right:Math.round(b.right-frame.right), bottom:Math.round(b.bottom-footer.top)}];
      }));
  });
  if (clipped.length) geometry.push({mode, slide: await s.getAttribute('data-course-slide'), clipped});
}

try {
  if (screenshotDir) await mkdir(screenshotDir, {recursive:true});
  const page = await browser.newPage({viewport});
  await prepare(page);
  const deck = await page.locator('[data-course-slide]').evaluateAll(slides=>slides.map(el=>({
    id:Number(el.dataset.courseSlide), module:Number(el.dataset.module), section:el.dataset.section, layout:el.dataset.layout, title:el.querySelector('h1').textContent,
  })));
  assert.deepEqual(deck.slice(0,4).map(s=>s.title),['Retrieval-Augmented Generation (RAG)','Renato Ramos','Percurso do curso','Fundamentos de LLMs']);
  const chosen = module ? deck.filter(s=>s.module===module) : deck;
  const counts = Object.groupBy(deck, slide => slide.module);
  assert.deepEqual(Object.entries(counts).map(([number, slides])=>[Number(number), slides.length]),
    [[1,17],[2,16],[3,28],[4,21],[5,27],[6,24],[7,24]]);
  const lessonLabels = new Map(await page.locator('.e-lesson-index-module a strong').allTextContents()
    .then(labels=>labels.map(label=>label.match(/^(\d+\.\d+) (.+)$/).slice(1))));
  const openers = deck.filter(slide=>slide.layout==='section-opening');
  const sectionsOpenedByContent = new Set(['3.1','5.1','6.1','7.1']);
  assert.deepEqual(openers.map(slide=>[slide.section,slide.title]),
    [...lessonLabels].filter(([section])=>!sectionsOpenedByContent.has(section)));
  assert.deepEqual(deck.filter(slide=>slide.section==='3.1').map(slide=>slide.title),['Pipeline de ingestão']);
  assert.deepEqual(deck.filter(slide=>slide.section==='3.4').map(slide=>slide.title),['Chunking','Por que criar chunks?']);
  assert.deepEqual(deck.filter(slide=>/^4\.1(?:\.|$)/.test(slide.section ?? '')).map(slide=>slide.title),[
    'Similaridade semântica','Embeddings: do texto ao vetor','Como o modelo aprende representações?',
    'Modelo de embedding versus LLM generativo',
    'Textos diferentes, sentidos próximos','Similaridade de cosseno','Consulta e documento no mesmo espaço vetorial',
    'O que acompanha o vetor','Como funciona a busca vetorial?',
  ]);
  assert.deepEqual(deck.filter(slide=>/^4\.2(?:\.|$)/.test(slide.section ?? '')).map(slide=>slide.title),[
    'Similaridade lexical','Busca lexical: termos e identificadores exatos','Análise lexical: do texto aos termos',
    'Índice invertido: dos termos aos documentos','BM25: os fatores de relevância lexical','BM25: dos fatores ao score',
  ]);
  assert.deepEqual(deck.filter(slide=>/^4\.3(?:\.|$)/.test(slide.section ?? '')).map(slide=>slide.title),[
    'Busca híbrida','Busca híbrida: uma consulta, dois sinais','Como combinar scores de mecanismos diferentes?',
    'RRF: fusão pelas posições dos rankings','Qual resultado atende à consulta?',
  ]);
  assert.deepEqual(deck.filter(slide=>slide.section==='5.1').map(slide=>slide.title),['Pipeline de recuperação','Similaridade não garante relevância']);
  assert.deepEqual(counts[2].map(slide=>slide.title),[
    'Arquitetura RAG: do contexto à resposta','O conceito de Retrieval-Augmented Generation',
    'Geração sem RAG','Conhecimento paramétrico e não paramétrico','Retrieval-Augmented Generation (RAG)',
    'De onde saiu o prazo de devolução?','Grounding: o que sustenta a resposta?','Quando utilizar RAG?',
    'Os dois grandes fluxos de um sistema RAG','Dois fluxos de um sistema RAG','Ingestão: preparar e publicar conhecimento',
    'Fonte, Knowledge Store e índice','Preparar é diferente de consultar','Consulta: dos candidatos ao contexto final',
    'Localize a falha por etapa','Arquitetura consolidada do RAG',
  ]);
  assert.deepEqual(counts[3].map(slide=>slide.title),[
    'Ingestão, Parsing e Chunking','Pipeline de ingestão','Acesso, parsing e limpeza',
    'Fontes, loading e identidade do documento','Parsing: ordem de leitura e tabelas','PDF textual e PDF digitalizado',
    'Análise de layout e representação do documento','Limpeza e normalização','Estrutura e metadados',
    'A hierarquia dá contexto ao trecho','Metadados para localizar e filtrar','Metadados: herança e filtragem','Do resultado à fonte',
    'Chunking','Por que criar chunks?','Tamanho e fronteiras do chunk','Estratégias de corte',
    'Como funciona o chunking semântico?','Overlap entre chunks','Overlap: preservação de contexto versus redundância',
    'Unidades por tipo de conteúdo','Indexação e manutenção','Índice lexical e índice vetorial','Da prévia à publicação',
    'Identidade, hash e idempotência','Atualização, exclusão e repetição','Reindexação e versionamento','Valide com as mesmas perguntas',
  ]);
  assert.deepEqual(counts[5].map(slide=>slide.title),[
    'Retrieval e Estratégias de Recuperação','Pipeline de recuperação','Similaridade não garante relevância',
    'Consulta e filtros','Da pergunta à consulta executada','Filtros: aplicabilidade, vigência e autorização',
    'Filtros obrigatórios e preferências de ranking','Pre-filtering versus Post-filtering',
    'Candidatos, scores e reranking','Da coleção ao pool de candidatos','Busca exata e busca aproximada',
    'Índices aproximados: HNSW e IVF','O que o score mede','Top-K e Score Threshold','Bi-Encoder versus Cross-Encoder',
    'Reranking muda a ordem do pool','Seleção de contexto','Seleção de evidências complementares',
    'MMR: relevância versus diversidade','Seleção dentro do orçamento','Quando a evidência é suficiente?',
    'Rastreio e avaliação','Observabilidade em sistemas RAG','Onde a evidência se perdeu?',
    'Encontre a perda no trace','Latência e custo por etapa','Baseline: compare uma mudança por vez',
  ]);
  assert.deepEqual(counts[6].map(slide=>slide.title),[
    'Arquiteturas Avançadas','Quando evoluir o RAG','Transformações da consulta','Reescrita e expansão da consulta',
    'Multi-Query: múltiplas formulações e fusão','HyDE: da hipótese às fontes','Query Decomposition e Multi-Hop',
    'Expansão e compressão','Expansão e compressão do contexto','Parent-Child e Neighbor Expansion',
    'Recuperação hierárquica e RAPTOR','Roteamento e fontes','Query Routing e Federated Retrieval',
    'Dados estruturados: SQL e APIs','Graph RAG: recuperação por relações','Graph RAG: construção e recuperação',
    'Multimodal RAG: imagens e tabelas','Agentes e recuperação adaptativa','Agentic RAG: arquitetura e ciclo de execução',
    'O agente escolhe a próxima ação','Adaptive-RAG: escolha do esforço de recuperação',
    'Self-RAG: recuperação e reflexão aprendida','Corrective RAG: avaliação e correção','Adapte, verifique e corrija a busca',
  ]);
  assert.deepEqual(counts[7].map(slide=>slide.title),[
    'Avaliação de Sistemas RAG','O que avaliar','Métricas de recuperação','Precision@K e Recall@K',
    'RR e MRR: posição do primeiro relevante','Average Precision e MAP','nDCG: relevância e posição no ranking',
    'Context Recall, precisão e suficiência','Qualidade da resposta','Correção, completude e relevância',
    'Faithfulness: suporte das afirmações','Uma resposta fundamentada pode estar incorreta?',
    'Avaliação de citações: validade, suporte e cobertura','Golden dataset e avaliadores',
    'Casos de referência com e sem resposta','Construção de um Golden Dataset','Humanos, regras e juiz LLM',
    'Como avaliar e validar um juiz LLM?','Diagnóstico, regressões e produção','Onde a evidência se perdeu?',
    'Baseline e regressões','Experimentos e Quality Gates','Avaliação offline e online','Da produção ao conjunto de testes',
  ]);
  for (const opener of openers) {
    const first = deck.find(slide=>slide.section?.split('.').slice(0,2).join('.')===opener.section);
    const following = deck[opener.id];
    assert.equal(first.id,opener.id);
    assert.equal(following.section?.split('.').slice(0,2).join('.'),opener.section);
    assert.notEqual(following.layout,'section-opening');
  }
  const footers = new Map(Object.values(counts).flatMap(slides=>slides.map((slide,index)=>{
    const lesson = slide.section?.split('.').slice(0,2).join('.');
    const title = lessonLabels.get(lesson);
    if (lesson) assert.ok(title,`Aula ausente no índice para a seção ${slide.section}`);
    return [slide.id,[slide.layout==='cover'?'Elevate':lesson?`${lesson} · ${title}`:'Renato Ramos · Elevate',
      `${String(index+1).padStart(2,'0')} / ${slides.length}`]];
  })));
  const agenda = await page.locator('.e-agenda-module').evaluateAll(links=>links.map(link=>link.getAttribute('href')));
  assert.deepEqual(agenda, ['#slide=4','#modulo=2','#modulo=3','#modulo=4','#modulo=5','#modulo=6','#modulo=7']);
  for (const [number, expected] of Object.entries(expectedSections)) {
    const moduleSlides = deck.filter(s=>s.module===Number(number));
    if (!moduleSlides.length) continue;
    assert.deepEqual([...new Set(moduleSlides.flatMap(s=>s.section?.split(' · ') ?? []))], expected);
  }
  if (screenshotDir) await writeFile(path.join(screenshotDir,'slides.json'),JSON.stringify(chosen,null,2));
  const go = async id => {
    await page.evaluate(n=>{location.hash=`slide=${n}`;},id);
    const target=page.locator(`.current [data-course-slide="${id}"]`);
    await target.waitFor();
    return target;
  };
  for (const slide of chosen) {
    const current=await go(slide.id);
    await checkFrame(current,'tela');
    await checkFooter(current,...footers.get(slide.id));
    if(screenshotDir) await current.screenshot({path:path.join(screenshotDir,`tela-${String(slide.id).padStart(2,'0')}.png`)});
  }
  await page.keyboard.press('Home');
  await page.locator('.current [data-course-slide="1"]').waitFor();
  await page.keyboard.press('ArrowRight');
  await page.locator('.current [data-course-slide="2"]').waitFor();
  await page.keyboard.press('End');
  await page.locator(`.current [data-course-slide="${deck.length}"]`).waitFor();
  const agendaSlide = await go(3);
  const optionalLinks = await agendaSlide.locator('.e-agenda [data-complementary] .e-agenda-module')
    .evaluateAll(links=>links.map(link=>link.hash));
  assert.deepEqual(optionalLinks,['#modulo=6','#modulo=7']);
  await checkFrame(agendaSlide,'índice');
  const toggles = agendaSlide.locator('.e-agenda-toggle');
  assert.equal(await toggles.count(),Object.keys(counts).length);
  for (const [index,toggle] of (await toggles.all()).entries()) {
    await toggle.press('Enter');
    const panel = agendaSlide.locator('.e-agenda-panel:visible');
    assert.equal(await panel.count(),1);
    assert.equal(await toggle.getAttribute('aria-expanded'),'true');
    const links = await panel.locator('a').all();
    const expectedLessons = [...lessonLabels.keys()].filter(id=>id.startsWith(`${index+1}.`));
    assert.deepEqual(await panel.locator('a').evaluateAll(anchors=>anchors.map(a=>a.hash)),expectedLessons.map(id=>`#secao=${id}`));
    await checkFrame(agendaSlide,'índice expandido');
    for (const [lessonIndex,link] of links.entries()) {
      const lesson = expectedLessons[lessonIndex];
      const expectedSlide = deck.find(s=>s.section?.split('.').slice(0,2).join('.')===lesson);
      await link.click();
      await page.locator(`.current [data-course-slide="${expectedSlide.id}"]`).waitFor();
      await go(3);
    }
  }
  await toggles.last().press('Enter');
  assert.equal(await agendaSlide.locator('.e-agenda-panel:visible').count(),0);
  assert.equal(await page.locator('[data-course-slide] a[href*="/laboratorio"]').count(),0);
  const token = await go(deck.find(s=>s.title==='Gere uma resposta token a token').id);
  for (let i=0;i<7;i++) await token.getByRole('button',{name:'Gerar próximo token'}).click();
  assert.match(await token.locator('.e-transcript').textContent(), /A capital do Brasil é Brasília\./);
  assert.ok(await token.getByRole('button',{name:'Gerar próximo token'}).isDisabled());
  await token.getByRole('button',{name:'Reiniciar geração'}).click();
  assert.match(await token.locator('.e-transcript').textContent(), /Resposta ainda vazia/);
  await page.keyboard.press('n');
  assert.ok(await page.getByRole('link',{name:'Ver seção na plataforma'}).isVisible());
  for (const number of new Set(deck.map(slide=>slide.module))) {
    if (number===1) continue;
    await page.evaluate(n=>{location.hash=`modulo=${n}`;},number);
    const opening = page.locator(`.current [data-module="${number}"]:not([data-section])`);
    await opening.waitFor();
    const firstSection = expectedSections[number][0];
    await opening.locator(`.e-lesson-index a[href="#secao=${firstSection}"]`).click();
    await page.locator(`.current [data-section="${firstSection}"]`).waitFor();
  }
  if (deck.some(s=>s.title==='Overlap entre chunks')) {
    const overlap=await go(deck.find(s=>s.title==='Overlap entre chunks').id);
    const range=overlap.getByRole('slider',{name:'Overlap em palavras'});
    const chunks=overlap.locator('.e-live .e-overlap-chunks li');
    assert.match(await chunks.nth(1).textContent(), /13–28/);
    const repeated='fiscal. Reembolso Envie o';
    assert.equal((await chunks.nth(0).locator('mark').textContent()).replace(/\s+/g,' '),repeated);
    assert.equal(await chunks.nth(1).locator('mark').first().textContent(),await chunks.nth(0).locator('mark').textContent());
    await range.focus();
    await page.keyboard.press('Home');
    assert.match(await chunks.nth(1).textContent(), /17–32/);
    assert.match(await chunks.nth(1).locator('p').textContent(), /^pedido/);
    assert.equal(await chunks.locator('mark').count(),0);
    await page.keyboard.press('End');
    assert.equal(await chunks.count(),4);
    assert.match(await chunks.last().textContent(), /25–37/);
    const lastOverlap=await chunks.nth(2).locator('mark').last().textContent();
    assert.equal(await chunks.last().locator('mark').textContent(),lastOverlap);
  }
  const strategySlide = deck.find(slide=>slide.section==='3.4.2');
  if (strategySlide) {
    const comparison = await go(strategySlide.id);
    const result = comparison.locator('.e-chunk-result');
    const fragments = () => result.locator('.e-chunk-examples p').allTextContents();
    const fixed = await fragments();
    const text = parts => parts.join(' ').replace(/\s+/g,' ').trim();
    assert.deepEqual(fixed.map(chunk=>text([chunk]).split(' ').length),[16,16,5]);
    for (const [name,count] of [['Recursiva',3],['Estrutural',2],['Semântica',3]]) {
      await comparison.getByRole('button',{name:new RegExp('^'+name)}).press('Enter');
      assert.equal(await result.getByRole('heading',{name}).count(),1);
      const chunks=await fragments();
      assert.equal(chunks.length,count);
      assert.equal(text(chunks),text(fixed));
      if (name==='Semântica') assert.match(chunks.at(-1),/^Adiantamentos/);
    }
  }
  const cosineSlide=deck.find(slide=>slide.title==='Similaridade de cosseno');
  if (cosineSlide) {
    const cosine=await go(cosineSlide.id);
    const range=cosine.getByRole('slider',{name:'Ângulo entre A e B'});
    const result=cosine.locator('.e-angle-result');
    await range.fill('60');
    assert.deepEqual(await result.locator('dd').allTextContents(),['60°','0,5']);
    for (const [degrees,label,value] of [['0°','Mesma direção','1'],['90°','Ortogonal','0'],['180°','Direções opostas','−1']]) {
      await cosine.getByRole('button',{name:degrees,exact:true}).press('Enter');
      assert.equal(await result.getByRole('heading',{name:label}).count(),1);
      assert.deepEqual(await result.locator('dd').allTextContents(),[degrees,value]);
    }

    const fusion=await go(deck.find(s=>s.section==='4.3.2').id);
    const combinedIds=()=>fusion.locator('.e-live .e-ranking').last().locator('li')
      .evaluateAll(items=>items.map(item=>item.dataset.document));
    await fusion.getByRole('button',{name:'Só semântica'}).click();
    assert.deepEqual(await combinedIds(),['D2','D1']);
    await fusion.getByRole('button',{name:'Só BM25'}).click();
    assert.deepEqual(await combinedIds(),['D4','D1','D3']);
    await fusion.getByRole('button',{name:'Ambos'}).click();
    assert.deepEqual(await combinedIds(),['D1','D4','D2','D3']);
    assert.deepEqual(await fusion.locator('.e-live .e-fused-ranking li strong').allTextContents(),
      ['1º · D1','2º · D4','2º · D2','4º · D3']);
    assert.deepEqual(await fusion.locator('.e-live .e-rrf-value').allTextContents(),
      ['0,032258','0,016393empate','0,016393empate','0,015873']);
  }
  if (deck.some(s=>s.section==='5.3.3')) {
    const slide=await go(deck.find(s=>s.section==='5.3.3').id);
    const topK=slide.getByRole('slider',{name:'Top-K',exact:true});
    assert.equal(await slide.getByRole('slider').count(),1);
    const chart=slide.locator('.e-live .e-top-k-chart');
    const limitDocument=chart.locator('[data-document="D82"]');
    assert.match(await chart.textContent(), /3 de 5 candidatos retornados/);
    assert.deepEqual(await slide.locator('.e-live .e-m5-cut-results p').allTextContents(),
      ['Top-3 · D17 · D51 · D82','Threshold ≥ 0,85 · D17 · D51','Ambos os cortes · D17 · D51']);
    assert.match(await limitDocument.textContent(), /Retornado/);

    await topK.fill('2');
    assert.match(await chart.textContent(), /2 de 5 candidatos retornados/);
    assert.match(await limitDocument.textContent(), /Fora do Top-K/);
    assert.match(await limitDocument.textContent(), /0,81/);

    await topK.press('End');
    assert.match(await chart.textContent(), /5 de 5 candidatos retornados/);
    assert.match(await limitDocument.textContent(), /Retornado/);
  }
  const incident=await go(deck.find(slide=>slide.title==='O agente escolhe a próxima ação').id);
  for (const [label,expected] of [
    ['Consultar ticket',/Payments API/],
    ['Buscar runbook',/RUNBOOK-PAYMENTS-04/],
    ['Responder com fontes',/INC-9218 está aberto/],
  ]) {
    await incident.getByRole('button',{name:label,exact:true}).press('Enter');
    assert.match(await incident.locator('.e-incident-state').textContent(),expected);
  }
  const evaluation=await go(deck.find(slide=>slide.section==='7.2.1').id);
  for (const [top,precision,recall,f1] of [[3,'2/3 · 66,7%','2/4 · 50%','57,1%'],[5,'3/5 · 60%','3/4 · 75%','66,7%'],[6,'4/6 · 66,7%','4/4 · 100%','80%']]) {
    await evaluation.getByRole('button',{name:`K = ${top}`,exact:true}).click();
    assert.deepEqual(await evaluation.locator('.e-m7-cut-values dd').allTextContents(),[precision,recall,f1]);
    await checkFrame(evaluation,`métricas com K = ${top}`);
  }
  await page.close();

  const print = await browser.newPage({viewport});
  await print.emulateMedia({media:'print'});
  await prepare(print,`?print=1${module?`&modulo=${module}`:''}`);
  assert.equal(await print.locator('[data-course-slide]:visible').count(),chosen.length);
  assert.equal(await print.locator('.no-print:visible, .e-live:visible').count(),0);
  if (chosen.includes(strategySlide)) {
    const printable = print.locator(`[data-course-slide="${strategySlide.id}"]`);
    assert.deepEqual(await printable.locator('.e-chunk-comparison-print h3:visible').allTextContents(),
      ['Tamanho fixo','Recursiva','Estrutural','Semântica']);
  }
  if (chosen.includes(cosineSlide)) {
    assert.deepEqual(await print.locator(`[data-course-slide="${cosineSlide.id}"] .e-paper h3:visible`).allTextContents(),
      ['Mesma direção','Ortogonal','Direções opostas']);
  }
  if (chosen.some(s=>s.id===3)) {
    assert.deepEqual(await print.locator('.e-agenda-print .e-lesson-index a:visible').evaluateAll(links=>links.map(link=>link.hash)),
      [...lessonLabels.keys()].map(id=>`#secao=${id}`));
  }
  for (const slide of chosen) {
    const printed = print.locator(`[data-course-slide="${slide.id}"]`);
    await checkFrame(printed,'PDF');
    await checkFooter(printed,...footers.get(slide.id));
  }
  assert.deepEqual(faults,[]);
  if(geometry.length) console.table(geometry.map(e=>({...e,clipped:JSON.stringify(e.clipped)})));
  assert.deepEqual(geometry,[]);
  const buf = await print.pdf({preferCSSPageSize:true, printBackground:true});
  const pdf = await PDFDocument.load(buf);
  assert.equal(pdf.getPageCount(),chosen.length);
  assert.ok(pdf.getPages().every(p=>p.getWidth()===960 && p.getHeight()===540));
  const folder = new URL('../entrega/',import.meta.url);
  await mkdir(folder,{recursive:true});
  const filename = fileURLToPath(new URL(module?`elevate-modulo-${String(module).padStart(2,'0')}.pdf`:'elevate-serie.pdf',folder));
  await writeFile(filename,buf);
  console.log(`${chosen.length} slides, ${pdf.getPageCount()} páginas 16:9 e interações conferidas · Chromium ${browser.version()}`);
  console.log(filename);
} finally {
  await browser.close();
  await server.close();
}
