import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');

// Wiring/preservation discriminators, not proof of visual recognizability.
test('Recorte usa desenhos específicos das duas instalações, não prédio ou estrelas',()=>{
 const scope=read('src/SlideBody.tsx').split("case 'scope':")[1].split("case 'input':")[0];
 assert.ok(scope.includes('<HydrosanitaryInstallationIllustration />'));
 assert.ok(scope.includes('<ElectricalInstallationIllustration />'));
 assert.doesNotMatch(scope,/<BuildingIllustration|<Sparkles/);
 const figures=read('src/illustrations.tsx');
 assert.ok(figures.includes('Instalações hidrossanitárias: lavatório, torneira e tubulação de esgoto.'));
 assert.ok(figures.includes('Instalações elétricas: quadro de distribuição, eletrodutos, tomada e luminária.'));
 assert.ok(figures.includes('não um diagrama de ligação elétrica'));
 for(const name of ['hydrosanitary','electrical']) {
  assert.ok(figures.includes(`data-scene="${name}" src="./assets/installation-${name}-v2.png"`));
  const bytes=fs.readFileSync(new URL(`../public/assets/installation-${name}-v2.png`,import.meta.url));
  assert.equal(bytes.readUInt32BE(0),0x89504e47,'PNG local, não link externo');
  assert.ok(bytes.readUInt32BE(16)>=1024&&bytes.readUInt32BE(20)>=1024,'Resolução de origem suficiente para o painel');
  assert.equal(bytes[25],6,'Arte RGBA preserva transparência');
 }
});

test('Troca de ilustração não muda os quantitativos e seu universo declarado',()=>{
 const slide=JSON.parse(read('src/content/deck.json')).find(s=>s.kind==='scope');
 assert.deepEqual(slide.lines,[
  'Instalações hidrossanitárias e elétricas.',
  '3.174 serviços · 35 unidades de documentação.',
  '307 grupos normalizados de componentes.',
  '133 tipos de atributos · 1.227 valores.',
  'Contagens do recorte publicado, não de todo o SINAPI.'
 ]);
 assert.match(slide.notes,/não são contagens de todo o catálogo SINAPI/);
});
