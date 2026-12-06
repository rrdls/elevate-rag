import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PDFDocument } from 'pdf-lib';
import { launchBrowser } from './browser.mjs';
import { startServer } from './server.mjs';

const root = new URL('../', import.meta.url);
const file = path => new URL(path, root);
const plan = JSON.parse(await readFile(file('src/content/pages.json')));
const source = JSON.parse(await readFile(file('src/content/source.json')));
const slides = [{module:0},{module:0},{module:0}];
for (const module of [1,2,3,4]) slides.push({module,divider:true}, ...plan.filter(page => page.module === module));
const count = slides.length;
const locations = new Map();

function record(module, index) {
  return plan.filter(page => page.module === module).flatMap(page => page.blocks.filter(ref => ref.index === index));
}

function coverage(node, refs, module, index) {
  const label = `M${module}:${index}`;
  if (['divider', 'spacer'].includes(node.name)) return;
  assert.ok(refs.length, `Sem destino: ${label} (${node.name})`);
  if (refs.some(ref => !ref.path?.length && !ref.lines && !ref.rows && !ref.questions)) return;
  if (refs.some(ref => ref.lines)) {
    const m = source[module-1];
    const length = m.snippets[m.widgets[node.props.invocationId]].text.split('\n').length;
    return verifyInterval(refs.map(ref => ref.lines), length, label);
  }
  if (refs.some(ref => ref.rows)) {
    const hasHeader = node.children[0]?.children.some(cell => cell.props?.header) ?? false;
    return verifyInterval(refs.map(ref => ref.rows), node.children.length - Number(hasHeader), label);
  }
  if (refs.some(ref => ref.questions)) {
    const length = node.children.filter(child => child.name === 'fragment').length;
    verifyInterval(refs.filter(ref => !ref.reveal).map(ref => ref.questions), length, label + ' exercício');
    return verifyInterval(refs.filter(ref => ref.reveal).map(ref => ref.questions), length, label + ' gabarito');
  }
  for (const [position, child] of node.children.entries()) {
    if (typeof child !== 'object') {
      assert.equal(String(child).trim(), '', `Texto sem destino em bloco dividido: ${label}`);
      continue;
    }
    coverage(child, refs.filter(ref => ref.path?.[0] === position).map(ref => ({ ...ref, path: ref.path.slice(1) })), module, index);
  }
}

function verifyInterval(intervals, length, label) {
  const covered = intervals.flatMap(([a,b]) => Array.from({length:b-a},(_,i)=>a+i)).sort((a,b)=>a-b);
  assert.deepEqual(covered, Array.from({length},(_,i)=>i), `Intervalos de ${label}`);
}

for (const mod of source) {
  for (const [index, node] of mod.nodes.entries()) {
    if (index === 0) continue;
    if (plan.some(page => page.module === mod.module && page.heading === index)) continue;
    const refs = record(mod.module,index);
    coverage(node, refs, mod.module, index);
  }
  for (const snippet of mod.snippets) {
    if (snippet.image) assert.match(await readFile(file('public/assets/curso/'+snippet.image), 'utf8'), /^<svg/);
  }
  for (const index of Object.values(mod.widgets)) assert.ok(mod.snippets[index], `Importação de bloco M${mod.module}`);
}

slides.forEach((slide,i) => {
  for (const ref of slide.blocks ?? []) {
    const key = `${slide.module}:${ref.index}`;
    const existing=locations.get(key) ?? [];
    existing.push({id:i+1, ref, slide});
    locations.set(key,existing);
  }
});
console.log(`Cobertura estrutural: ${source.reduce((sum,m)=>sum+m.nodes.length,0)} blocos originais · ${count} slides.`);

const browser = await launchBrowser();
const server = await startServer();
const errors = [];
const viewport = { width: 1664, height: 1088 };
const screenshot = process.env.RAG_ELEVATE_SCREENSHOTS;
const cases = [];

async function configure(page) {
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', res => { if (!res.ok() && res.status() !== 304) errors.push(`${res.status()} ${res.url()}`); });
  await page.route('**/*', route => {
    if (route.request().url().startsWith(server.url + '/')) return route.continue();
    errors.push(`Recurso externo: ${route.request().url()}`);
    return route.abort();
  });
}

const page = await browser.newPage({ viewport });
await configure(page);
await page.goto(server.url+'/');
async function go(id) {
  await page.evaluate(value => { location.hash = 'slide='+value; },id);
  const current=page.locator(`.current [data-slide="${id}"]`);
  await current.waitFor();
  return current;
}
const chosen = (key, condition = ref=>!ref.preset&&!ref.reveal) => locations.get(key).find(item=>condition(item.ref)).id;
const capture = async (id, current) => {
  if (!screenshot) return;
  await current.locator('img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
  await page.evaluate(()=>document.fonts.ready);
  await current.screenshot({path:join(screenshot,`tela-${String(id).padStart(3,'0')}.png`)});
};
async function has(locator, regex) {
  await locator.page().waitForFunction(({ selector, source, flags }) => new RegExp(source,flags).test(document.querySelector(selector)?.textContent ?? ''), {selector:'.current .source-blocks',source:regex.source,flags:regex.flags},{timeout:4000});
}

try {
  if (screenshot) await mkdir(screenshot,{ recursive:true });
  await go(1);
  await page.keyboard.press('ArrowRight');
  await page.getByRole('link',{name:'linkedin.com/in/rrdls'}).waitFor();
  await page.keyboard.press('n');
  assert.ok(await page.getByLabel('Notas do apresentador').isVisible());
  await page.keyboard.press('n');
  await page.keyboard.press('g');
  await page.getByRole('button',{name:'Módulo 3 · Indexação'}).click();
  await page.locator('.current [data-module="3"][data-kind="divider"]').waitFor();
  await page.keyboard.press('g');
  const outline = page.getByRole('navigation',{name:'Ir à seção'});
  await outline.getByRole('button',{name:/3\.4\.5/}).click();
  await page.locator('.current h1').filter({hasText:/proximidade semântica/i}).waitFor();
  await page.keyboard.press('End');
  await page.locator(`.current [data-slide="${count}"]`).waitFor();
  cases.push('capa, perfil, notas, índice de módulos e seções, teclado e chegada à última tela');

  const ground = await go(chosen('1:78'));
  await ground.getByRole('button',{name:'Com contexto',exact:true}).click();
  await has(ground,/fundamentada na documentação/i);
  await ground.getByRole('button',{name:'Sem contexto',exact:true}).click();
  await has(ground,/30 segundos/);
  const cost = await go(chosen('1:110'));
  const doc = cost.getByRole('slider',{name:/Tokens da documentação completa/});
  await doc.focus();
  await page.keyboard.press('ArrowRight');
  await has(cost,/6,600\.00/);
  const position = await go(chosen('1:136'));
  await position.getByRole('button',{name:'Início',exact:true}).click();
  await has(position,/Informação relevante no início/i);
  cases.push('M1: demonstração com contexto, custo e posição da evidência');

  const pipeline = await go(chosen('2:84'));
  await pipeline.getByRole('button',{name:/Próxima etapa/}).click();
  await has(pipeline,/payment-002/);
  await go(chosen('2:84',r=>r.preset?.stage===4));
  await has(pipeline,/Resposta/);
  cases.push('M2: etapas e dados do Query Pipeline');

  const chunks=await go(chosen('3:105'));
  assert.match(await chunks.locator('.source-game').textContent(), /43palavras/);
  await chunks.getByRole('slider',{name:/Chunk Size/}).focus();
  await page.keyboard.press('End');
  await has(chunks,/25 palavras/);
  await chunks.getByRole('button',{name:/Restaurar parâmetros/}).click();
  await has(chunks,/43palavras/);
  const storage=await go(chosen('3:212'));
  await storage.getByRole('combobox').selectOption('768');
  await has(storage,/3\s*KiB/);
  const vector=await go(chosen('3:274'));
  await has(vector,/0\.819/);
  await vector.getByRole('slider',{name:/Ângulo entre os vetores/}).focus();
  await page.keyboard.press('End');
  await has(vector,/-1\.000/);
  cases.push('M3: tamanho e overlap, armazenamento e métricas vetoriais');

  const bm = await go(chosen('4:79'));
  await has(bm,/3\.961/);
  await bm.getByRole('slider',{name:/Frequência no documento/}).focus();
  await page.keyboard.press('Home');
  await has(bm,/0\.000/);
  const topk = await go(chosen('4:222'));
  await has(topk,/1\.500/);
  await topk.getByRole('slider',{name:/Top-K/}).focus();
  await page.keyboard.press('End');
  await has(topk,/10\.000/);
  const results = await go(chosen('4:266'));
  await has(results,/100%/);
  await results.getByRole('combobox').selectOption('0');
  await results.getByRole('button',{name:'BM25',exact:true}).click();
  await has(results,/PAY-042/);
  await results.getByRole('button',{name:/Reiniciar demonstração/}).click();
  await has(results,/3\/3/);
  cases.push('M4: fórmula BM25, orçamento Top-K, consulta, estratégia, filtros e cobertura do Retrieval Playground');

  for (const key of ['2:164','3:305','4:278']) {
    const questions = locations.get(key).filter(entry=>!entry.ref.reveal);
    for (const entry of questions) {
      const current=await go(entry.id);
      for (const group of await current.getByRole('group').all()) await group.getByRole('radio').first().check();
    }
    const current=page.locator('.current');
    const reveal=current.getByRole('button',{name:/Ver respostas|Ver resultado/});
    assert.ok(await reveal.isEnabled(), key);
    await reveal.click();
    const answer = locations.get(key).find(entry=>entry.ref.reveal);
    await go(answer.id);
    assert.match(await page.locator('.current').textContent(), /Gabarito/);
  }
  cases.push('três exercícios interativos com estado entre páginas e gabaritos na edição');

  if (screenshot) for (const [key, id] of locations) {
    if (['1:14','1:78','1:110','2:61','2:84','2:161','3:105','3:171','3:196','3:274','4:79','4:266','4:272'].includes(key)) {
      await capture(id[0].id, await go(id[0].id));
    }
  }

  const mobile=await browser.newPage({viewport:{width:390,height:844}});
  await configure(mobile);
  await mobile.goto(server.url+`/#slide=${chosen('3:171')}`);
  await mobile.locator('.current svg').first().waitFor();
  assert.ok(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await mobile.close();

  const printing=await browser.newPage({viewport});
  await configure(printing);
  await printing.emulateMedia({media:'print'});
  await printing.goto(server.url+'/?print=1');
  await printing.locator(`[data-slide="${count}"]`).waitFor();
  await printing.evaluate(async()=>{
    await document.fonts.ready;
    await Promise.all([...document.images].map(img=>img.decode()));
  });
  assert.equal(await printing.locator('[data-slide]:visible').count(),count);
  assert.equal(await printing.locator('.no-print:visible').count(),0);
  const problems=await printing.evaluate(()=>[...document.querySelectorAll('.course-slide')].flatMap(el=>{
    const slide=el.getBoundingClientRect(), foot=el.querySelector('footer').getBoundingClientRect();
    const overflow=[...el.querySelectorAll('.course-subtopics,.source-block,h1')].flatMap(node=>{
      const box=node.getBoundingClientRect();
      return box.bottom>foot.top+1 || box.left<slide.left-1 || box.right>slide.right+1
        ? [{id:el.dataset.slide, kind:'geometria', origin:node.dataset.origin, bottom:Math.round(box.bottom-foot.top)}] : [];
    });
    const scroll=[...el.querySelectorAll('.source-results')].filter(node=>node.scrollHeight>node.clientHeight+2)
      .map(node=>({id:el.dataset.slide,kind:'recorte da área de resultados',height:node.clientHeight,scroll:node.scrollHeight}));
    const math=[...el.querySelectorAll('.katex-error')].map(node=>({id:el.dataset.slide,kind:'fórmula',text:node.textContent}));
    return [...overflow,...scroll,...math];
  }));
  assert.deepEqual(errors,[]);
  assert.deepEqual(problems,[]);

  const destination = process.argv.includes('--pdf') ? file('entrega/rag-elevate-integral.pdf') : null;
  const temporary = destination ? null : await mkdtemp(join(tmpdir(),'rag-integral-pdf-'));
  if (destination) await mkdir(new URL('.',destination),{recursive:true});
  const bytes=await printing.pdf({path:destination?.pathname??join(temporary,'verificacao.pdf'),printBackground:true,preferCSSPageSize:true});
  const pdf=await PDFDocument.load(bytes);
  assert.equal(pdf.getPageCount(),count);
  assert.ok(pdf.getPages().every(p=>p.getWidth()===960&&p.getHeight()===540));
  const receipt={slides:count,modules:[1,2,3,4].map(module=>({module,slides:slides.filter(s=>s.module===module).length})),
    webCases:cases,pdfPages:pdf.getPageCount(),pageSize:[960,540],chromium:browser.version()};
  console.log(JSON.stringify(receipt,null,2));
  if (destination) {
    await writeFile(file('entrega/verificacao.json'),JSON.stringify(receipt,null,2)+'\n');
    console.log(destination.pathname);
  }
} finally {
  await browser.close();
  await server.close();
}
