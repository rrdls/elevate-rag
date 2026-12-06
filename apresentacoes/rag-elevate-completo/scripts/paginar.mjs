import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { launchBrowser } from './browser.mjs';
import { startServer } from './server.mjs';

const file = name => new URL('../' + name, import.meta.url);
const sources = JSON.parse(await readFile(file('src/content/source.json'), 'utf8'));
const short = JSON.parse(await readFile(file('src/content/slides.json'), 'utf8'));
const pages = [];
const splitBlocks = new Map();
const browser = await launchBrowser();
const server = await startServer();
const page = await browser.newPage({ viewport: { width: 1664, height: 990 } });
const info = node => {
  if (typeof node !== 'object') return String(node);
  return node?.children?.map(info).join(['text','title','label','caption','bold','italic'].includes(node.name) ? '' : ' ') ?? '';
};
const plain = node => info(node).trim().replace(/\s+/g, ' ');
const hasControl = node=>typeof node==='object' && (
  ['slider','segmented-control','select','input','radio-group','checkbox','button','pressable'].includes(node.name) ||
  node.children.some(hasControl)
);
const isLayout = node => typeof node === 'object' && ['divider','spacer'].includes(node.name);
const showStates = {
  '1:78': [['Com contexto', {withContext:true}]],
  '1:110': [['110.000 tokens na documentação', {docTokens:110000}]],
  '1:136': [['Evidência no início', {position:'start'}],['Evidência no final', {position:'end'}]],
  '2:84': [['Recuperação', {stage:1}],['Aumento de contexto', {stage:2}],['Geração', {stage:3}],['Resposta', {stage:4}]],
  '4:266': [['Busca lexical por código de erro', {scenario4:'0',strategy4:'lex'}],['Busca densa em linguagem natural', {scenario4:'1',strategy4:'dense'}]],
};
const quizSize = { '2:164': 5, '3:305': 5, '4:278': 6 };

function sections(source) {
  let course = {index:0,title:'Abertura do módulo',section:'Abertura do módulo',blocks:[]};
  let section = course.section;
  const groups=[course];
  for (let index=1; index<source.nodes.length; index++) {
    const node=source.nodes[index];
    if (node.name==='title' && node.props.size!=='md') {
      const title=plain(node);
      const anchor=title.match(/^(\d+\.\d+(?:\.\d+)?)(?:\.|\s)/)?.[1];
      if (anchor) section=anchor;
      else if (node.props.size!=='md') section=title;
      course={index,title, section, blocks:[], size:node.props.size};
      groups.push(course);
    } else if (!isLayout(node)) course.blocks.push({index});
  }
  return groups.map((value,index) => {
    const children = value.blocks.length ? [] : groups.slice(index+1).filter(next => next.title.startsWith(value.section+'.') && next.title.match(/^\d+\.\d+\.\d+/)).map(next=>next.title);
    return {...value, subtopics:children.length?children:undefined};
  });
}

let attempts = 0;
async function measure(draft) {
  attempts++;
  return page.evaluate(course => window.medirAula(course), draft);
}
const contentHeight = m => Math.max(0, ...m.heights);
const fits = m => contentHeight(m) <= m.space && !m.horizontal.length;
function notes(source, section, title) {
  const match = short.find(slide => slide.module === source.module && slide.section?.startsWith(section) && slide.notes);
  return match?.notes ?? '';
}
async function split(source, ref, base) {
  let node=source.nodes[ref.index];
  for (const i of ref.path ?? []) node=node.children[i];
  const probe=async blocks=>fits(await measure({...base,blocks}));
  if (node.name==='table') {
    const head=node.children[0]?.children?.some(cell=>cell.props?.header) ?? false;
    const length=node.children.length-Number(head);
    const result=[];
    for(let start=0;start<length;) {
      let end=start+1;
      assert.ok(await probe([{...ref,rows:[start,end]}]), `Linha ${start}, M${source.module} bloco ${ref.index}`);
      while(end<length && await probe([{...ref,rows:[start,end+1]}])) end++;
      result.push([{...ref,rows:[start,end]}]); start=end;
    }
    return result;
  }
  if (node.name==='__chatgptClientDefinedWidget') {
    const snippet=source.snippets[source.widgets[node.props.invocationId]];
    if (!snippet.image) {
      const count=snippet.text.split('\n').length;
      const chunks=[];
      for(let start=0;start<count;) {
        let end=start+1;
        assert.ok(await probe([{...ref,lines:[start,end]}]), `Código M${source.module}.${ref.index} linha ${start}`);
        while(end<count && await probe([{...ref,lines:[start,end+1]}])) end++;
        chunks.push([{...ref,lines:[start,end]}]);start=end;
      }
      return chunks;
    }
  }
  if (['row','grid','card','box','fragment','list','grid-item'].includes(node.name)) {
    const chunks=[];
    let current=[];
    for (const [i,child] of node.children.entries()) {
      if (typeof child!=='object' || isLayout(child)) continue;
      const part={...ref,path:[...(ref.path ?? []),i]};
      if(await probe([...current,part])) {current.push(part);continue;}
      if(current.length){chunks.push(current);current=[];}
      if(await probe([part])) current.push(part);
      else chunks.push(...await split(source,part,base));
    }
    if (current.length) chunks.push(current);
    assert.ok(chunks.length,`Bloco vazio após divisão M${source.module}.${ref.index}`);
    return chunks;
  }
  throw new Error(`Bloco indivisível M${source.module}:${ref.index} ${node.name} ${plain(node).slice(0,100)}: ${JSON.stringify(await measure({...base,blocks:[ref]}))}`);
}

try {
  await page.goto(server.url+'/?medir');
  await page.waitForFunction(()=>typeof window.medirAula==='function');
  for (const source of sources) {
    const start=pages.length;
    for (const sec of sections(source)) {
      let title=sec.title.replace(/^(\d+\.\d+(?:\.\d+)?)\.(?=\s)\s*/, '');
      const base={module:source.module,title,section:sec.section,heading:sec.index,notes:notes(source,sec.section,title)};
      let current=[];
      const group=[];
      const commit=()=>{ if(current.length){group.push({...base,blocks:current});current=[];} };
      for(const [position,ref] of sec.blocks.entries()) {
        const next=sec.blocks[position+1];
        const quiz=quizSize[`${source.module}:${ref.index}`];
        if (quiz) {
          commit();
          for(const reveal of [false,true]) {
            for(let start=0;start<quiz;start+=2) {
              const draft={...base,title:reveal?'Gabarito · '+title:title,blocks:[{...ref,questions:[start,Math.min(start+2,quiz)],reveal}]};
              const sizing=await measure(draft);
              assert.ok(fits(sizing), `Exercício M${source.module}.${ref.index} ${JSON.stringify(sizing)}`);
              group.push(draft);
            }
          }
          continue;
        }
        if(current.length && source.nodes[ref.index].name==='title' && next) {
          const pair=await measure({...base,blocks:[...current,ref,next]});
          if(!fits(pair)) commit();
        }
        const states=showStates[`${source.module}:${ref.index}`];
        if(states) {
          const context=[...current,ref];
          const contextual=await measure({...base,blocks:context});
          if (fits(contextual)) {
            group.push({...base,blocks:context});
            current=[];
          } else {
            commit();
            const sizing=await measure({...base,blocks:[ref]});
            assert.ok(fits(sizing), `Laboratório original M${source.module}.${ref.index}: ${JSON.stringify(sizing)}`);
            group.push({...base,blocks:[ref]});
          }
          for(const [label,preset] of states) {
            const draft={...base,title:label,blocks:[{...ref,preset}]};
            const measureState=await measure(draft);
            assert.ok(fits(measureState), `Laboratório M${source.module}.${ref.index} estado ${label}: ${JSON.stringify(measureState)}`);
            group.push(draft);
          }
          continue;
        }
        const attempt=await measure({...base,blocks:[...current,ref]});
        if(fits(attempt)){current.push(ref);continue;}
        commit();
        const retry=await measure({...base,blocks:[ref]});
        if(fits(retry)){current.push(ref);continue;}
        const pieces=await split(source,ref,base);
        splitBlocks.set(`${source.module}:${ref.index}`,pieces.length);
        group.push(...pieces.map(blocks=>({...base,blocks})));
      }
      commit();
      if(!group.length) group.push({...base,blocks:[],subtopics:sec.subtopics});
      const arranged=[];
      const canJoin=item=>item?.blocks.length && item.title===title && item.blocks.every(ref=>
        !ref.preset && !ref.questions && !ref.path?.length && !ref.lines && !ref.rows &&
        !hasControl(source.nodes[ref.index]));
      const prose=item=>item.blocks.every(ref=>['text','title','list','fragment','blockquote','cite'].includes(source.nodes[ref.index].name));
      for (let i=0;i<group.length;i++) {
        const left=group[i], right=group[i+1];
        if (canJoin(left)&&canJoin(right)&&(prose(left)||prose(right))) {
          const a=await measure(left), b=await measure(right);
          if(Math.min(contentHeight(a),contentHeight(b))<=250) {
            const combined={...left,blocks:[...left.blocks,...right.blocks],columnBreak:left.blocks.length};
            if(fits(await measure(combined))) { arranged.push(combined);i++;continue; }
          }
        }
        arranged.push(left);
      }
      arranged.forEach((item,index)=>{
        const originalNotes=item.blocks.map(ref=>source.nodes[ref.index]).filter(node=>['text','blockquote','list'].includes(node.name))
          .map(plain).filter(Boolean).slice(0,4).join('\n\n');
        pages.push({...item,notes:item.notes||originalNotes||`Fonte: módulo ${source.module}, ${sec.title}`,part:index+1,totalParts:arranged.length});
      });
    }
    console.log(`M${source.module}: ${pages.length-start} telas de conteúdo`);
  }
  console.log('Divisões internas:',JSON.stringify(Object.fromEntries(splitBlocks)), 'Medições:',attempts);
  await writeFile(file('src/content/pages.json'), JSON.stringify(pages,null,2)+'\n');
} finally {
  await page.close();
  await browser.close();
  await server.close();
}
