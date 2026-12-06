// Small, literal metadata/status extracts; not scientific-content certification.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const dir = path.dirname(new URL(import.meta.url).pathname);
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const jobs = [
  {id:'herman-identidade',url:'https://www.w3.org/2005/Talks/1214-Trento-IH/',patterns:[['heading','<h[12]\\b[^>]*>[\\s\\S]*?</h[12]>'],['date','. {0,0}14\\s*(?:December|Dec|Nov)\\s*2005.{0,80}'.replace('. {0,0}','.{0,60}')],['author','.{0,35}Ivan Herman.{0,70}']]},
  {id:'manning-identidade',url:'https://nlp.stanford.edu/IR-book/',patterns:[['heading','<h1\\b[^>]*>[\\s\\S]*?</h1>'],['identity','.{0,35}Christopher[\\s\\S]{0,320}'],['book-year','.{0,50}(?:Cambridge|2009\\.04\\.07|ISBN)[\\s\\S]{0,130}']]},
  {id:'manning-errata-detalhe',url:'https://nlp.stanford.edu/IR-book/html/errata.html',patterns:[['printing','.{0,75}(?:printing|[Ee]rrata)[\\s\\S]{0,160}']]},
  {id:'rdf-errata-detalhe',url:'https://www.w3.org/2014/rdf1.1-errata',patterns:[['concepts-row','<tr\\b[^>]*>(?:(?!</tr>)[\\s\\S])*?Concepts(?:(?!</tr>)[\\s\\S])*?</tr>'],['page-version','.{0,60}(?:last edited|oldid=)[\\s\\S]{0,130}']]},
  {id:'sevgili-decisao',url:'https://www.semantic-web-journal.net/content/neural-entity-linking-survey-models-based-deep-learning-1',patterns:[['heading','<h1\\b[^>]*>[\\s\\S]*?</h1>'],['authors','Authors:</div>[\\s\\S]{0,500}'],['decision','Decision/Status:[\\s\\S]{0,320}']]},
  {id:'tcu-identidade',url:'https://portal.tcu.gov.br/publicacoes-institucionais/cartilha-manual-ou-tutorial/orientacoes-para-elaboracao-de-planilhas-orcamentarias-de-obras-publicas',patterns:[['title','<h1\\b[^>]*>[\\s\\S]*?</h1>'],['document-date','.{0,100}(?:03/11/2014|2014-11-03)[\\s\\S]{0,100}']]},
  {id:'neon-editora-complemento',url:'https://journals.sagepub.com/doi/full/10.3233/AO-150145',patterns:[['citation-meta','<meta\\b[^>]*citation_(?:title|author|date|volume|issue|firstpage|lastpage|doi)[^>]*>'],['status','.{0,60}(?:[Rr]etract(?:ed|ion)|[Cc]orrigendum|[Cc]orrection notice|Pages:)[\\s\\S]{0,180}']]}
];
const results = await Promise.all(jobs.map(async job => {
  const dest = path.join(dir,`${job.id}-extrato.json`);
  if(fs.existsSync(dest)) return {id:job.id,outcome:'EXISTS_NOT_OVERWRITTEN'};
  let record = {requested_url:job.url,started_at:new Date().toISOString(),role:'metadata',scientific_support:'NOT_ASSESSED'};
  try {
    const response=await fetch(job.url,{signal:AbortSignal.timeout(18000),headers:{'User-Agent':'BibliographicMetadataCheck/1.0'}});
    const body=Buffer.from(await response.arrayBuffer()); const text=body.toString('utf8');
    const extracts=job.patterns.map(([field,pattern])=>({field,regex:pattern,literal_matches:[...text.matchAll(new RegExp(pattern,'gi'))].slice(0,10).map(m=>m[0])}));
    record={...record,retrieved_at:new Date().toISOString(),resolved_url:response.url,http_status:response.status,response_bytes:body.length,response_sha256:sha(body),extracts,extent:'selected_literal_metadata_and_status_fragments',limits:'Empty or partial matches are not proof of absent notices. No full scientific text was preserved or certified.'};
  } catch(error) {record={...record,retrieved_at:new Date().toISOString(),outcome:'UNAVAILABLE',error:String(error)};}
  fs.writeFileSync(dest,JSON.stringify(record,null,2)+'\n',{flag:'wx'});
  return {id:job.id,status:record.http_status,outcome:record.outcome,matched:record.extracts?.map(x=>({field:x.field,count:x.literal_matches.length}))};
}));
console.log(JSON.stringify(results,null,2));
