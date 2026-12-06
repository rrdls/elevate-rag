import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root=process.cwd(),base=path.join(root,'apresentacoes/eniac-10min/producao');
const source='dissertacao-nova-versao-template-ufsc/textos/resultados-discussao.tex';
const text=fs.readFileSync(path.join(root,source),'utf8');
const table=text.slice(text.indexOf('\\label{tab:resultados-hit}'),text.indexOf('\\end{table}',text.indexOf('\\label{tab:resultados-hit}')));
const rows=[...table.matchAll(/^(GPT-5\.4 nano|Gemini 3\.1 Flash Lite) & (5|10|15) & (\d+) & ([\d,]+)\\% & ([\d,]+)\\% & ([\d,]+) \\\\/gm)].map(m=>({model:m[1],k:Number(m[2]),graph_hits:Number(m[3]),graph_rate:Number(m[4].replace(',','.')),hybrid_rate:Number(m[5].replace(',','.')),delta_pp:Number(m[6].replace(',','.'))}));
const hybrid=[219,253,273,221,257,292],N=354;
if(rows.length!==6)throw new Error('A tabela-fonte não produziu seis pares.');
rows.forEach((r,i)=>{r.hybrid_hits=hybrid[i];for(const [hits,rate]of[[r.graph_hits,r.graph_rate],[r.hybrid_hits,r.hybrid_rate]])if(Number((100*hits/N).toFixed(2))!==rate)throw new Error('Contagem/rótulo divergente.');if(Math.abs(r.graph_rate-r.hybrid_rate-r.delta_pp)>.011)throw new Error('Diferença divergente.');});
if(rows[5].graph_hits!==342||rows[5].hybrid_hits!==292||rows[5].delta_pp!==14.12)throw new Error('Condição destacada divergente.');
const font=fs.readFileSync(path.join(root,'apresentacoes/eniac-10min/assets/InterVariable.woff2')).toString('base64');
const pct=n=>n.toFixed(2).replace('.',',')+'%';
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const label=(x,y,s,size=26,color='#0F172A',weight=500,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" ${extra}>${e(s)}</text>`;
const x0=240,width=870,axisTop=294,axisBottom=862;
const geom=[];
let body='';
for(const tick of[0,20,40,60,80,100]){const x=x0+width*tick/100;body+=`<path d="M${x} ${axisTop}V${axisBottom}" stroke="#CBD5E1" stroke-width="1.5"/>`+label(x,axisBottom+39,String(tick),22,'#64748B',500,'text-anchor="middle"');}
const ys=[355,429,503,657,731,805];
body+=label(68,283,'GPT-5.4 nano',30,'#0F172A',700)+label(68,585,'Gemini 3.1 Flash Lite',30,'#0F172A',700);
rows.forEach((r,i)=>{
 const y=ys[i];
 if(i===5)body+=`<rect x="62" y="${y-38}" width="1190" height="77" rx="12" fill="#E7F1F1" opacity=".76"/>`;
 body+=label(95,y+7,`k = ${r.k}`,27,'#334155',600);
 for(const [series,value,color,dy]of[['Grafo',r.graph_rate,'#0F766E',-24],['Híbrido',r.hybrid_rate,'#2563EB',8]]){
  const w=width*value/100;
  body+=`<rect data-model="${e(r.model)}" data-k="${r.k}" data-series="${series}" data-rate="${value}" x="${x0}" y="${y+dy}" width="${w}" height="22" rx="5" fill="${color}"/>`+label(x0+w+11,y+dy+20,pct(value),24,color,700);
  geom.push({model:r.model,k:r.k,series,percentage:value,x:x0,width:w,axis_width:width,label:pct(value)});
 }
});
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><defs><style>@font-face{font-family:Inter;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}text{font-family:Inter,sans-serif}</style></defs><rect width="1920" height="1080" fill="#fff"/>
${label(68,48,'ENIAC · Vinculação de serviços SINAPI',25,'#0F172A',700)}${label(1852,48,'09 / 11',25,'#334155',500,'text-anchor="end"')}<path d="M68 67H1852" stroke="#94A3B8"/>
${label(68,151,'Hit@3 maior nos seis pares observados',68,'#0F172A',800)}
${label(68,209,'N = 354 descrições por condição · até 3 códigos finais',29,'#475569',500)}
<rect x="1060" y="190" width="22" height="22" rx="4" fill="#0F766E"/>${label(1095,211,'Proposta com grafo',25,'#0F766E',650)}<rect x="1415" y="190" width="22" height="22" rx="4" fill="#2563EB"/>${label(1450,211,'Comparador híbrido',25,'#2563EB',650)}
${body}${label(x0+width/2,943,'Hit@3 (%) · mesma escala de 0 a 100',24,'#64748B',500,'text-anchor="middle"')}
<rect x="1302" y="268" width="550" height="650" rx="28" fill="#E7F1F1"/>
${label(1340,326,'GEMINI · k = 15',26,'#0F766E',750)}${label(1334,451,'96,61%',107,'#0F766E',800)}${label(1340,503,'342 / 354 · proposta com grafo',27,'#0F172A',600)}
<path d="M1340 541H1814" stroke="#94B7B3"/>${label(1340,601,'82,49%',69,'#2563EB',750)}${label(1340,649,'292 / 354 · comparador híbrido',27,'#0F172A',600)}
${label(1340,756,'+14,12',69,'#0F172A',800)}${label(1340,803,'pontos percentuais',32,'#0F172A',600)}${label(1340,858,'Mesmos modelo, k e conjunto.',23,'#475569',500)}
<path d="M68 981H1852" stroke="#CBD5E1"/>
${label(68,1023,'Comparação descritiva de sistemas completos; não isola o efeito causal da ontologia.',24,'#475569',500)}
</svg>`;
fs.writeFileSync(path.join(base,'slide-09-exato.svg'),svg);
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const receipt={recorded_at:new Date().toISOString(),state:'DRAFT_VISUAL_NOT_YET_APPROVED',source,source_sha256:sha(path.join(root,source)),source_locator:'Tabela tab:resultados-hit e nota com as seis contagens híbridas',N,rows,geometry:geom,svg_sha256:sha(path.join(base,'slide-09-exato.svg')),checks:['6pares/12barras','Taxas = arredondamento das contagens/N','Eixo comum0–100, origem0','Largura de cada barra =870*taxa/100','342vs292/14,12pp na mesma condição','Sem inferência causal ou marca de significância']};
fs.writeFileSync(path.join(base,'dados-grafico-exato.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({svg:'slide-09-exato.svg',pairs:rows.length,geometry_checks:geom.length,svg_sha256:receipt.svg_sha256}));
