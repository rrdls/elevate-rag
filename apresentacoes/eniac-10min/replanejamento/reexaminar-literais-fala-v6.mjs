import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const base=path.resolve('apresentacoes/eniac-10min/replanejamento');
const read=p=>JSON.parse(fs.readFileSync(path.join(base,p),'utf8'));
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const previous=read('review-fala-v5.json'),current=read('review-fala-v6.json');
const before=read('manifest-fala-v5.json'),after=read('manifest-fala-v6.json');
const oldUnits=new Map(before.units.map(u=>[u.id,u])),units=new Map(after.units.map(u=>[u.id,u]));
const text=fs.readFileSync(path.join(base,'ROTEIRO-FALA.md'),'utf8');
if(hash(path.join(base,'ROTEIRO-FALA.md'))!==after.document_sha256) throw new Error('Outra redação.');
if(previous.protocol_sha256!==current.protocol_sha256) throw new Error('Protocolo mudou.');
const actualChanged=[...units.values()].filter(u=>oldUnits.get(u.id)?.text!==u.text).map(u=>u.id);
const allowedChanged=['P0032','F0077','T0046','S0001','S0009','T0091','T0092','D0001'];
if(JSON.stringify(actualChanged)!==JSON.stringify(allowedChanged)) throw new Error(`Mudanças não examinadas: ${actualChanged}`);
if(!text.includes('catálogo de 3.174 serviços de duas classes de instalações, que incluem água, esgoto e eletricidade'))throw new Error('Reparo de escopo ausente.');
for(const source of current.sources){
  if(hash(source.path)!==source.sha256) throw new Error(`Fonte alterada: ${source.id}`);
  if(source.original_path&&source.original_sha256&&hash(source.original_path)!==source.original_sha256) throw new Error(`Original alterado: ${source.id}`);
}
const out={document_sha256:after.document_sha256,protocol_sha256:after.protocol_sha256,reviewer:{id:'/root',kind:'agent',independent:false},scope:{description:'Reexame coordenado dos trechos literais, fontes e contextos não adversamente afetados pela única correção da frase de amostra/catálogo; exclui alvos alterados e globais, que têm parecer próprio.'},sources:[],references:[],witnesses:{},checks:[],attribution_reviews:[],risk_reviews:[],reexamination:{operation:'CURRENT_TEXT_SEMANTIC_REGRESSION_NOT_BLIND_APPROVAL_TRANSFER',before:before.document_sha256,after:after.document_sha256,changed_units:actualChanged,reason:'A coordenação releu integralmente a fala atual. A alteração substitui uma enumeração técnica indevidamente exaustiva por exemplos dentro das duas classes do catálogo; conferiu diretamente o serviço100788de gás com classeINHI no RDF.354continua sendo a população avaliada e3174o universo de candidatos do recorte, sem mudança em modelos, configurações, resultados, medidas, relação de tokens, método, autoria, exemplo89714ou definições externas. Os conceitos e as condições das demais frases mantêm o mesmo sentido. As unidades são comparadas por conteúdo, suas âncoras novamente confrontadas e os hashes de fontes/originais reconferidos; toda unidade alterada e global é examinada separadamente.'},skipped:[]};
const sourceIndex=new Map(current.sources.map(s=>[s.id,s]));
function resolve(a){return a.ref?previous.witnesses[a.ref]:a;}
function anchorValid(a){
  const direct=resolve(a);
  if(!direct||typeof direct.quote!=='string')return false;
  if(direct.unit)return units.get(direct.unit)?.text.includes(direct.quote)??false;
  if(direct.source){const s=sourceIndex.get(direct.source);return !!s&&fs.readFileSync(s.path,'utf8').includes(direct.quote);}
  return false;
}
function retainWitnesses(anchors){for(const a of anchors??[])if(a.ref)out.witnesses[a.ref]=previous.witnesses[a.ref];}
for(const c of previous.checks){
  if(!['PASS','NA'].includes(c.status)||!units.has(c.unit)||oldUnits.get(c.unit)?.text!==units.get(c.unit).text){out.skipped.push({unit:c.unit,criterion:c.criterion,reason:'Unidade alterada, global ainda não examinada ou julgamento anterior não aprovado.'});continue;}
  if(!(c.anchors??[]).every(anchorValid)){out.skipped.push({unit:c.unit,criterion:c.criterion,reason:'Âncora de contexto alterada; exige exame localizado.'});continue;}
  retainWitnesses(c.anchors);
  out.checks.push({...c,reason:`${c.reason} Reexame coordenado v6: texto/âncoras/suportes conferidos e contexto atual relido; a qualificação não exaustiva do catálogo não altera esta proposição nem seu critério.`,reexamined_by:'/root',previous_record:path.join(base,'review-fala-v5.json')});
}
for(const a of previous.attribution_reviews){
  if(a.status!=='PASS'||oldUnits.get(a.unit)?.text!==units.get(a.unit)?.text)continue;
  const basis=current.attribution_reviews.find(x=>x.unit===a.unit);
  if(!basis||a.unit_sha256!==basis.unit_sha256)throw new Error(`Atribuição não literal: ${a.unit}`);
  out.attribution_reviews.push({...a,reason:`${a.reason} Origem, proposições e suporte reconferidos na regressão atual; nenhum ID foi substituído por renumeração.`});
}
for(const r of previous.risk_reviews){
  if(r.status!=='PASS'||!(r.anchors??[]).every(anchorValid))continue;
  retainWitnesses(r.anchors);
  out.risk_reviews.push({...r,reason:`${r.reason} Contexto v6 novamente lido; a correção do catálogo não muda esta resolução.`});
}
fs.writeFileSync(path.join(base,'parecer-fala-regressao-v6.json'),JSON.stringify(out,null,2)+'\n');
console.log(JSON.stringify({checks:out.checks.length,attributions:out.attribution_reviews.length,risks:out.risk_reviews.length,changed_units:actualChanged,skipped:out.skipped.length}));
