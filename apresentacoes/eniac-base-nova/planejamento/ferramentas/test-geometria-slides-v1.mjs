import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PDFDocument} from 'pdf-lib';
import {inspectGeometry,mergeT01,pngSize} from './verificar-geometria-slides-v1.mjs';

const root=new URL('../../',import.meta.url),load=p=>JSON.parse(fs.readFileSync(new URL(p,root)));
const inventory=load('validacao/slides-inventory-v6.json'),browser=load('validacao/navegador.json'),exported=load('validacao/exportacao-pdf.json'),comparison=load('validacao/comparacao-screen-print.json');
const pdf=await PDFDocument.load(fs.readFileSync(new URL('validacao/exportacao-draft.pdf',root)));
const pages=pdf.getPages().map(page=>({media_box:page.getMediaBox(),rotation:page.getRotation().angle}));
const inspect=(i=inventory,b=browser,e=exported,c=comparison,p=pages,n=46)=>inspectGeometry(i,b,e,c,p,n);

test('T01 atual: 46 páginas reais, tela lógica, impressão uniforme e PNGs na dimensão contratada',()=>{
 const facts=inspect();assert.equal(facts.length,46);
 assert.equal(facts.reduce((n,p)=>n+p.smaller_diagnostics,0),1323);
 for(let id=1;id<=46;id++)for(const medium of ['render','pdf-render']){
  const file=new URL(`validacao/${medium}/slide-${String(id).padStart(2,'0')}.png`,root);
  assert.deepEqual(pngSize(fs.readFileSync(file)),{width:1600,height:900});
 }
});

test('T01: A4/rotação, página extra/ausente e metadado divergente do PDF real são rejeitados',()=>{
 for(const change of ['a4','rotation','wrong_metadata','missing','extra']){
  const actual=structuredClone(pages),exp=structuredClone(exported);
  if(change==='a4'){actual[45].media_box.width=842;actual[45].media_box.height=595;exp.pages[45].media_box=actual[45].media_box;}
  if(change==='rotation'){actual[45].rotation=90;exp.pages[45].rotation=90;}
  if(change==='wrong_metadata')exp.pages[45].media_box.width=959;
  if(change==='missing')actual.pop();
  if(change==='extra')actual.push(actual[45]);
  assert.throws(()=>inspect(inventory,browser,exp,comparison,actual),change);
 }
});

test('T01: ordens, escala, canvas e realocação de texto não são aprovados pelo status geral',()=>{
 const wrongOrder=structuredClone(exported);wrongOrder.pages[45].page=45;assert.throws(()=>inspect(inventory,browser,wrongOrder));
 const wrongTitle=structuredClone(browser);wrongTitle.slides[45].title='Outra página';assert.throws(()=>inspect(inventory,wrongTitle));
 for(const kind of ['scale','canvas','issue','delta']){
  const c=structuredClone(comparison);
  if(kind==='scale')c.slides[45].print.scale=.75;
  if(kind==='canvas')c.slides[45].print.logical_canvas.width=1500;
  if(kind==='issue')c.slides[45].comparison.issues.push({kind:'LINE_BREAK_CHANGED'});
  if(kind==='delta')c.slides[45].comparison.diagnostics[0].delta.x=3;
  assert.throws(()=>inspect(inventory,browser,exported,c),kind);
 }
 const exp=structuredClone(exported);exp.print_dom.slides[45].slot.height=721;assert.throws(()=>inspect(inventory,browser,exp));
});

test('T01: ler dimensão PNG não aceita arquivo de outro formato nem cabeçalho incompleto',()=>{
 assert.throws(()=>pngSize(Buffer.from('not a PNG')));
 const bytes=fs.readFileSync(new URL('validacao/render/slide-01.png',root));
 const wrong=Buffer.from(bytes);wrong[0]=0;assert.throws(()=>pngSize(wrong));
 const chunk=Buffer.from(bytes);chunk.write('IDAT',12);assert.throws(()=>pngSize(chunk));
});

test('T01: mesclagem exata preserva os outros critérios e recusa conflito/omissão/duplicação',()=>{
 const initial=Array.from({length:46},(_,i)=>({unit:`S${String(i+1).padStart(3,'0')}`,criterion:'T01',status:'UNKNOWN',reason:'',evidence:[]}));
 const other={unit:'S015',criterion:'V05',status:'PASS',reason:'Preservar exame',evidence:['old']};
 const incoming=initial.map(j=>({...j,status:'PASS',reason:`Geometria ${j.unit}`,evidence:['fixture']}));
 const base={judgments:[...initial,other]},result=mergeT01(base,incoming,46);
 assert.deepEqual(result.judgments.at(-1),other);assert.equal(base.judgments[0].status,'UNKNOWN');
 assert.throws(()=>mergeT01(base,incoming.slice(1),46));
 assert.throws(()=>mergeT01(base,[...incoming.slice(1),incoming[1]],46));
 const conflict=structuredClone(base);conflict.judgments[0].status='FAIL';assert.throws(()=>mergeT01(conflict,incoming,46));
 const wrong=structuredClone(incoming);wrong[0].criterion='C04';assert.throws(()=>mergeT01(base,wrong,46));
});
