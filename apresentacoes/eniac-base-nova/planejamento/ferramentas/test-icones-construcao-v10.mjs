import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {project,validateIcons} from './verificar-icones-construcao-v10.mjs';

const receipt=JSON.parse(fs.readFileSync(path.join(project,'validacao/regressao-icones-construcao-v10.json')));
const cards=receipt.media[0].cards;
test('Cinco ícones reais conferidos nas duas mídias',()=>{
 assert.deepEqual(receipt.media.map(m=>m.medium),['screen','print']);
 for(const m of receipt.media)validateIcons(m.cards);
 assert.equal(receipt.unchanged_image_count,90);assert.equal(receipt.unchanged_content_ids.length,45);
 assert.deepEqual(receipt.images.filter(i=>!i.byte_equal).map(i=>[i.id,i.medium]),[[14,'render'],[14,'pdf-render']]);
});
test('Omissão, duplicação e troca de etapa são rejeitadas',()=>{
 assert.throws(()=>validateIcons(cards.slice(1)));
 const duplicate=structuredClone(cards);duplicate[1]=duplicate[0];assert.throws(()=>validateIcons(duplicate));
 const swapped=structuredClone(cards);[swapped[0],swapped[1]]=[swapped[1],swapped[0]];assert.throws(()=>validateIcons(swapped));
});
test('Ícone grande, sobre texto ou fora da margem é rejeitado',()=>{
 for(const mutation of [c=>c.icon.width=48,c=>c.icon.bottom=c.titleTop+1,c=>c.icon.right=c.right,c=>c.icon.left=c.indexRight]){
  const changed=structuredClone(cards);mutation(changed[0]);assert.throws(()=>validateIcons(changed));
 }
});
test('Não aceitar marca de aprovação, seta nova ou substituição silenciosa de rótulo',()=>{
 for(const mutation of [c=>c.icon.classes=['lucide-check'],c=>c.outgoingArrows=2,c=>c.title='Validado',c=>c.icons=0]){
  const changed=structuredClone(cards);mutation(changed[3]);assert.throws(()=>validateIcons(changed));
 }
});
test('Redução de fonte, outra cor e ícone focável não passam',()=>{
 for(const mutation of [c=>c.titleSize=22,c=>c.paragraphSize=18,c=>c.icon.color='rgb(0, 0, 0)',c=>c.icon.hidden='false',c=>c.icon.focusable='true']){
  const changed=structuredClone(cards);mutation(changed[2]);assert.throws(()=>validateIcons(changed));
 }
});
