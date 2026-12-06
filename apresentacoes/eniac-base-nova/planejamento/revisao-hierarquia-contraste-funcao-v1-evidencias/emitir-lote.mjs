import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {sha256} from '../../scripts/prepare-audit-input.mjs';
const directory=path.dirname(fileURLToPath(import.meta.url)), project=path.resolve(directory,'../..');
const hash=file=>sha256(fs.readFileSync(file));
const ref=(file,locator)=>({path:path.resolve(file),sha256:hash(file),locator});
// Apenas compila juízos previamente escritos pelo revisor; não decide PASS por medição.
const manualPaths=['observacoes-manuais.json','observacoes-manuais-22-45.json'].map(name=>path.join(directory,name));
const manuals=manualPaths.map(file=>JSON.parse(fs.readFileSync(file)));
assert.ok(manuals.every(manual=>manual.reviewer===manuals[0].reviewer));
const manual={reviewer:manuals[0].reviewer,slides:manuals.flatMap((document,fileIndex)=>document.slides.map((slide,index)=>({...slide,manualPath:manualPaths[fileIndex],manualIndex:index})))};
const correctionPath=path.join(directory,'retificacao-capa.json'),corrections=JSON.parse(fs.readFileSync(correctionPath));
for(const [index,correction] of corrections.judgments.entries()){
 const slide=manual.slides.find(s=>`S${String(s.id).padStart(3,'0')}`===correction.unit);
 assert.ok(slide&&['V01','V03','V05'].includes(correction.criterion));
 assert.deepEqual(slide[correction.criterion],[correction.supersedes.status,correction.supersedes.reason]);
 slide[correction.criterion]=[correction.status,correction.reason];
 (slide.corrections??={})[correction.criterion]={path:correctionPath,locator:`/judgments/${index}`};
}
const measuredPath=path.join(directory,'contrastes-computados-v2.json'), measured=JSON.parse(fs.readFileSync(measuredPath));
const inventoryPath=path.join(project,'validacao/slides-inventory-v2.json'),inventory=JSON.parse(fs.readFileSync(inventoryPath));
const expectedPdf='7d10a5c50563233875bf36f6fa4fa2876a59da4e90d04c0ada6c2c06eff657b1';
assert.equal(hash(inventoryPath),measured.inventory.sha256);
assert.equal(inventory.pdf.sha256,expectedPdf);
assert.equal(hash(path.resolve(path.dirname(inventoryPath),inventory.pdf.path)),expectedPdf);
assert.equal(inventory.pdf.page_count,45);
const final=process.argv.includes('--final');
const first=Number(process.argv[2]??1), last=Number(process.argv[3]??21);
const selected=manual.slides.filter(slide=>slide.id>=first&&slide.id<=last);
assert.deepEqual(selected.map(slide=>slide.id),Array.from({length:last-first+1},(_,index)=>first+index));
if(final)assert.deepEqual(manual.slides.map(slide=>slide.id),Array.from({length:45},(_,index)=>index+1));
for(const file of measured.source_files)assert.equal(hash(file.path),file.sha256,`Insumo mudou: ${file.path}`);
const judgments=[];
for(const slide of selected){
 const measure=measured.slides[slide.id-1];
 assert.equal(measure.id,slide.id);
 assert.equal(measure.title,inventory.slides[slide.id-1].title);
 for(const image of [measure.image,measure.pdf_image])assert.equal(hash(image.path),image.sha256,`Imagem alterada após medição: ${image.path}`);
 for(const criterion of ['V01','V03','V05']){
  const [status,reason]=slide[criterion];
  assert.ok(['PASS','FAIL','UNKNOWN'].includes(status)&&reason.trim());
  const pairs=measure.nodes.flatMap(node=>node.pairs.filter(pair=>pair.contrast!==null));
  const manualRef=slide.corrections?.[criterion]??{path:slide.manualPath,locator:`/slides/${slide.manualIndex}/${criterion}; juízo autoral`};
  judgments.push({unit:`S${String(slide.id).padStart(3,'0')}`,criterion,status,reason,na_condition:null,evidence:[ref(measure.image.path,`Tela ${slide.id}, imagem inteira aberta individualmente; regiões/objetos descritos na razão.`),ref(measure.pdf_image.path,`Página ${slide.id}, raster PDF aberto individualmente, PDF 7d10a5c5…`),ref(measuredPath,`/slides/${slide.id-1}/nodes; cor/fundo/razão por nó e papel`),ref(manualRef.path,manualRef.locator),ref(inventoryPath,`/slides/${slide.id-1}; título, fala, objetos e fontes declarados; não é aprovação científica`)],contrast_summary:criterion==='V03'?{minimum_measured_nonvariable_pair:Math.min(...pairs.map(pair=>pair.contrast)),measured_nonvariable_pairs:pairs.length,variable_pairs:measure.nodes.flatMap(node=>node.pairs).filter(pair=>pair.contrast===null).length}:undefined});
 }
}
const receipt={schema_version:1,reviewer:manual.reviewer,independence:'Não alterou conteúdo/composição; implementou verificações técnicas, mas juízos V01/V03/V05 aqui são exame visual próprio das imagens atuais, não importação de seus resultados.',state:final?'LOCAL_V01_V03_V05_REVIEW_COMPLETED_WITH_FINDINGS':'PARTIAL_LOCAL_REVIEW_NOT_DECK_APPROVAL',scope:{first,last,criteria:['V01','V03','V05'],excluded:['T01','T02','T03','V02','V04','C01','C02','C03','C04','G01','G02','G03','G04','G05']},pdf:ref(path.join(project,'validacao/exportacao-draft.pdf'),'PDF vigente, 45 páginas; sem nova exportação'),inventory:ref(inventoryPath,'Inventário canônico v2, não alterado'),catalog:ref(path.resolve(project,'../../.agents/skills/create-html-slides/references/review-criteria.json'),'Critérios vigentes; escopo exato V01/V03/V05'),measurements:ref(measuredPath,'45 telas medidas, sem julgamento automático; versão v2 compõe opacidade das formas SVG'),manual_sources:manualPaths.map(file=>ref(file,'Juízos escritos após inspeção, preservados em dois lotes')),judgments,counts:{expected:3*selected.length,recorded:judgments.length,PASS:judgments.filter(j=>j.status==='PASS').length,FAIL:judgments.filter(j=>j.status==='FAIL').length,UNKNOWN:judgments.filter(j=>j.status==='UNKNOWN').length},special_background:{slide:5,source:ref(path.join(project,'src/diagrams.tsx'),'SanitarySection: pattern ground stroke #CBD5E1 sobre transparência/branco; text continuação enterrada #475569'),ratios:{slate_on_white:7.577663953533317,slate_on_hatch:5.103827476683451},limit:'A hachura varia entre branco e #CBD5E1; ambos os extremos superam 4,5:1. Não é um gradiente nem PASS baseado em fundo branco assumido.'},limits:['Parecer local dos três critérios; não aprova dados, fontes, relações científicas, afiliações ou tempo de apresentação.','Razões V01/V05 vieram de inspeção individual; cálculos não aprovam beleza ou semântica.','Antialias do PDF pode variar; a paleta foi confrontada com os rasters, sem tratar pixels da borda dos glifos como cor nominal.','O único fundo variável não quantificado pelo coletor foi a hachura da tela 5, resolvida explicitamente pelos dois extremos da paleta. Bitmap de logos/foto não é texto sintético nem foi recolorido.','O canônico não é modificado nem há integração automática; reparos posteriores invalidam critérios afetados.']};
const out=final?path.join(project,'planejamento/revisao-hierarquia-contraste-funcao-v1.json'):path.join(directory,`lote-${String(first).padStart(2,'0')}-${String(last).padStart(2,'0')}.json`);
assert.ok(!fs.existsSync(out));
if(final)assert.ok(!fs.existsSync(out.replace(/\.json$/,'.md')));
fs.writeFileSync(out,JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});
if(final){const md=out.replace(/\.json$/,'.md');const rows=selected.map(slide=>`| ${slide.id} | ${slide.V01[0]}: ${slide.V01[1]} | ${slide.V03[0]}: ${slide.V03[1]} | ${slide.V05[0]}: ${slide.V05[1]} |`);fs.writeFileSync(md,`# Hierarquia, contraste e função visual — revisão local v1\n\nRevisor: ${manual.reviewer}. Todas as 45 screenshots e 45 páginas rasterizadas foram abertas individualmente. PDF 7d10a5c50563233875bf36f6fa4fa2876a59da4e90d04c0ada6c2c06eff657b1. Nenhum julgamento científico, T03 ou do conjunto é emitido aqui.\n\n## Resultado\n\n${receipt.counts.PASS} PASS locais; ${receipt.counts.FAIL} FAIL; ${receipt.counts.UNKNOWN} UNKNOWN. Os FAIL de contraste nas telas 32/33 não foram arredondados para aprovação. O registro JSON contém hashes reais e localizadores por critério.\n\nReparo necessário: os números HTML 82,49% e 83,05% usam #2563EB sobre #E7F1F1 opaco, com razão 4,4917401865512:1. Os rótulos dentro do SVG têm fundo com opacidade 0,75, cuja composição foi calculada separadamente; não receberam esse FAIL por engano. Nenhum conteúdo ou estilo foi alterado pelo revisor.\n\nA medição v2 contém 1.199 pares. A hachura da tela 5 foi examinada pelos extremos branco e #CBD5E1: o texto #475569 conserva respectivamente 7,5777:1 e 5,1038:1. O lote 1–21 e a primeira medição ficam preservados como histórico; o parecer integral aponta para a medição corrigida v2.\n\n| Tela | V01 — hierarquia | V03 — contraste/codificação | V05 — função das figuras |\n| --- | --- | --- | --- |\n${rows.join('\n')}\n\n## Limites\n\n${receipt.limits.join('\n\n')}\n`,{flag:'wx'});}
console.log(JSON.stringify({out,sha256:hash(out),counts:receipt.counts,retificacao:ref(correctionPath,'S001/V05: não inferir papel do terminal da capa')},null,2));
