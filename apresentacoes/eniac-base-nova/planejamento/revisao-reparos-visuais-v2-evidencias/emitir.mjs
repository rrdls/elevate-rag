import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {sha256} from '../../scripts/prepare-audit-input.mjs';

const directory=path.dirname(fileURLToPath(import.meta.url)),project=path.resolve(directory,'../..');
const hash=file=>sha256(fs.readFileSync(file)),ref=(file,locator)=>({path:path.resolve(file),sha256:hash(file),locator});
const manualPath=path.join(directory,'parecer-manual.json'),measuredPath=path.join(directory,'medicoes.json');
const manual=JSON.parse(fs.readFileSync(manualPath)),measured=JSON.parse(fs.readFileSync(measuredPath));
const ids=[1,45],criteria=['T01','T02','T03','V01','V02','V03','V04','V05'];
assert.deepEqual(manual.slides.map(s=>s.id),ids);assert.deepEqual(manual.criteria,criteria);
for(const file of measured.source_files)assert.equal(hash(file.path),file.sha256,`Insumo mudou: ${file.path}`);
const margins={};
for(const media of ['screen','print']){
 const node=measured.slides[0].media[media].colors.nodes.find(n=>n.text==='Serviços SINAPI');
 assert.equal(node.font_px,24);
 const right=Math.max(...node.fragments.map(r=>r.x+r.width));assert.ok(right<1544);
 margins[media]={right,limit:1544,clearance:1544-right,font_px:node.font_px};
}
const judgments=[];
for(const[index,slide]of manual.slides.entries())for(const criterion of criteria){
 const [status,reason]=slide[criterion],measure=measured.slides[index];assert.equal(status,'PASS');assert.ok(reason.trim());
 for(const image of [measure.image,measure.pdf_image])assert.equal(hash(image.path),image.sha256);
 judgments.push({unit:`S${String(slide.id).padStart(3,'0')}`,criterion,status,reason,na_condition:null,evidence:[ref(measure.image.path,`Tela ${slide.id}, imagem atual inteira aberta individualmente a 100%`),ref(measure.pdf_image.path,`Página ${slide.id}, raster PDF bd95efaa… aberto individualmente a 100%`),ref(measuredPath,`/slides/${index}; MediaBox, cores, fragmentos, CSS/tamanhos, fontes efetivas CDP e comparação entre mídias`),ref(manualPath,`/slides/${index}/${criterion}; juízo autoral, incluindo exceções V02 específicas`),ref(measured.inventory.path,`/slides/${slide.id-1}; versão atual/fala/objetos`),ref(measured.receipts.export.path,`/pages/${slide.id-1}; /raster_pages/${slide.id-1}`)]});
}
assert.equal(judgments.length,16);assert.equal(new Set(judgments.map(j=>`${j.unit}/${j.criterion}`)).size,16);
for(const judgment of judgments)for(const evidence of judgment.evidence)assert.equal(hash(evidence.path),evidence.sha256);
const receipt={schema_version:1,reviewer:manual.reviewer,state:'LOCAL_TWO_SLIDE_REPAIR_REVIEW_COMPLETED_NOT_DECK_APPROVAL',pdf:measured.pdf,inventory:measured.inventory,scope:{slide_ids:ids,criteria,excluded:['C01','C02','C03','C04','G01','G02','G03','G04','G05']},method:'Quatro imagens atuais abertas individualmente; medições atuais nas duas mídias; 16 juízos escritos pelo revisor, sem transportar aprovação dos pixels antigos.',measurements:ref(measuredPath,'Duas telas nas duas mídias; 98 pares de contraste, fontes efetivas e geometria'),manual:ref(manualPath,'Razões localizadas autorais'),catalog:ref(path.resolve(project,'../../.agents/skills/create-html-slides/references/review-criteria.json'),'Critérios vigentes'),judgments,counts:{expected:16,recorded:16,PASS:16,FAIL:0,UNKNOWN:0},cover_label_margin:margins,previous_finding:{unit:'S001',criterion:'T02',disposition:'Resolvido por novo exame da versão atual: rótulo de 24px agora está antes de x=1544 nas duas mídias. Parecer v1 permanece preservado, sem reescrita de seu FAIL.'},limits:['Revisão local de dois slides e oito critérios: as outras 43 telas não foram reaprovadas.','V02 inclui todas as categorias textuais dos dois slides e suas exceções estruturais explicitamente justificadas, não apenas os elementos alterados.','Não aprova C01–C04, relações científicas completas, fontes/definição de token ou critérios de conjunto.','Não altera conteúdo, runtime, inventário ou revisão canônica. O gate integral depende da reconciliação coordenada da versão atual.','Diagnósticos tipográficos permanecem em medicoes.json; conformidade de métricas/fontes não é prova automática de beleza ou pintura de cada glifo.']};
const json=path.join(project,'planejamento/revisao-reparos-visuais-v2.json'),md=json.replace(/\.json$/,'.md');
assert.ok(!fs.existsSync(json)&&!fs.existsSync(md));fs.writeFileSync(json,JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});
fs.writeFileSync(md,`# Rechecagem visual dos reparos — v2\n\nRevisor: ${manual.reviewer}. Quatro imagens atuais (navegador/PDF das telas 1 e 45) abertas individualmente a 100%. PDF SHA256 ${measured.pdf.sha256}; inventário visual v4 SHA256 ${measured.inventory.sha256}. O parecer v1 foi preservado.\n\n## Resultado\n\n16 PASS locais, nenhum FAIL ou UNKNOWN nos oito critérios declarados para estes dois slides. Não é aprovação científica ou do conjunto.\n\nServiços SINAPI permanece em 24 px e termina em x=${margins.screen.right} na tela e x=${margins.print.right} no print normalizado. Contra o limite x=1544, as folgas são ${margins.screen.clearance} e ${margins.print.clearance} px. A recuperação da margem foi medida; não se inferiu sucesso só de ausência de canvas overflow.\n\nA sexta referência ocupa a célula inferior direita com conteúdo/links/ressalva em 24 px, sem corte ou redução de fonte. Exceções V02 completas estão discriminadas abaixo. Medição atual: 98 pares de contraste sem valor abaixo de 4,5 ou fundo não resolvido; fontes efetivas locais confirmadas por CDP nas duas mídias e MediaBoxes relidas do PDF.\n\n${manual.slides.map(s=>`## Tela ${s.id}\n\n${criteria.map(c=>`${c} — ${s[c][0]}: ${s[c][1]}`).join('\n\n')}`).join('\n\n')}\n\n## Limites\n\n${receipt.limits.join('\n\n')}\n`,{flag:'wx'});
console.log(JSON.stringify({json,sha256:hash(json),markdown_sha256:hash(md),counts:receipt.counts,cover_label_margin:margins,evidence_references:judgments.reduce((sum,j)=>sum+j.evidence.length,0)},null,2));
