// Acquisition log only: metadata is not evidence of scientific support.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const [id, requestedUrl, mode = 'html'] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(id ?? '') || !requestedUrl?.startsWith('https://')) throw new Error('Invalid explicit acquisition target');
const dir = path.dirname(new URL(import.meta.url).pathname);
const dest = path.join(dir, `${id}-consulta.json`);
if (fs.existsSync(dest)) throw new Error('Refusing to overwrite an acquisition');
const started_at = new Date().toISOString();
let record;
try {
  const response = await fetch(requestedUrl, {headers: {'User-Agent': 'BibliographicMetadataCheck/1.0', Accept: mode === 'json' ? 'application/json' : 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.5'}, signal: AbortSignal.timeout(20000)});
  const bytes = Buffer.from(await response.arrayBuffer());
  const text = bytes.toString('utf8');
  const omitted_response_headers = [...response.headers.keys()].filter(key => /^(set-cookie|authorization|www-authenticate)$/i.test(key));
  const headers = Object.fromEntries([...response.headers].filter(([key]) => !omitted_response_headers.includes(key)));
  record = {requested_url: requestedUrl, resolved_url: response.url, started_at, retrieved_at: new Date().toISOString(), http_status: response.status, headers, omitted_response_headers, response_bytes: bytes.length, response_sha256: crypto.createHash('sha256').update(bytes).digest('hex'), role: 'metadata', scientific_support: 'NOT_ASSESSED'};
  if (mode === 'json') {
    try { record.metadata_response = JSON.parse(text); } catch { record.error_excerpt = text.slice(0, 600); }
  } else if (mode === 'pdf-head') {
    record.pdf_signature = bytes.subarray(0, 16).toString('latin1');
    record.note = 'HTTP acquisition only; original PDF not copied and not treated as read.';
  } else {
    record.title_tag = text.match(/<title\b[^>]*>[\s\S]*?<\/title>/i)?.[0] ?? null;
    record.bibliographic_meta_tags = [...text.matchAll(/<meta\b[^>]*(?:citation_|dc\.|DC\.|dcterms\.|article:|og:title|og:url)[^>]*>/g)].map(x => x[0]).filter(x => !/abstract|description|affiliation|email/i.test(x));
    record.canonical_link_tags = [...text.matchAll(/<link\b[^>]*(?:canonical|errat|crossmark)[^>]*>/gi)].map(x => x[0]);
    const plain = text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    record.status_keyword_windows = [...plain.matchAll(/.{0,90}(?:retract(?:ed|ion)|errata|corrigendum|correction notice|superseded|withdrawn|latest version|last revised|Status of This Document).{0,150}/gi)].slice(0, 12).map(x => x[0]);
    record.scope_note = 'Selected literal HTML metadata tags and status-keyword windows from the fetched response; full page not preserved. No absence claim is inferred solely from an empty keyword array.';
  }
} catch (error) {
  record = {requested_url: requestedUrl, started_at, retrieved_at: new Date().toISOString(), outcome: 'UNAVAILABLE', error: String(error), scientific_support: 'NOT_ASSESSED'};
}
fs.writeFileSync(dest, JSON.stringify(record, null, 2) + '\n', {flag: 'wx'});
console.log(JSON.stringify({id, path: dest, http_status: record.http_status, outcome: record.outcome, title: record.title_tag, response_sha256: record.response_sha256}));
