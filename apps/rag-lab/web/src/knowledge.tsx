import { ChevronRight, FileText, UploadCloud } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { api, sourceName } from './lab';

type Config = {strategy: string; size: number; overlap: number};
type Chunk = {text: string; page?: number; section?: string; offset?: number};
type Preview = {id: string; name: string; config: Config; chunks: Chunk[]};
type RecordMeta = Chunk & {id: string; source: string; number: number; embedding_model: string; config: Config};
type RecordDetail = RecordMeta & {vectors: {dense: number[]; lexical?: {indices: number[]; values: number[]}}};
type Catalog = {id: string; dimension: number; model: string; documents: {id: string; name: string; count: number; config: Config}[]};
type RecordPage = {items: RecordMeta[]; cursor: string | null};
const strategies: Record<string, string> = {structural: 'Estrutural', recursive: 'Recursivo', fixed: 'Fixo'};

export function KnowledgeBase() {
  const [tab, setTab] = useState<'documents' | 'ingest' | 'records'>('documents');
  const [base, setBase] = useState<Catalog | null>(null);
  const [health, setHealth] = useState<string>();
  const [file, setFile] = useState<File>();
  const [config, setConfig] = useState<Config>({strategy: 'structural', size: 800, overlap: 100});
  const [preview, setPreview] = useState<Preview>();
  const [document, setDocument] = useState('');
  const [records, setRecords] = useState<RecordPage>();
  const [record, setRecord] = useState<RecordDetail>();
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function refresh() {
    const [catalog, info] = await Promise.all([api<Catalog | null>('/base'), api<{qdrant: string}>('/health')]);
    setBase(catalog); setHealth(info.qdrant);
  }
  useEffect(() => { void refresh().catch((err: Error) => setError(err.message)); }, []);

  function changeConfig(next: Config) { setConfig(next); setPreview(undefined); setStatus(''); }

  async function prepare(event: FormEvent) {
    event.preventDefault();
    if (!file || busy) return;
    setError(''); setStatus(''); setPreview(undefined); setBusy(true);
    const data = new FormData();
    data.set('file', file);
    for (const [key, value] of Object.entries(config)) data.set(key, String(value));
    try { setPreview(await api<Preview>('/previews', {method: 'POST', body: data})); }
    catch (err) { setError((err as Error).message); }
    finally { setBusy(false); }
  }

  async function publish() {
    if (!preview || busy) return;
    setBusy(true); setError(''); setStatus('Indexando nos dois índices…');
    try {
      await api('/previews/' + preview.id + '/publish', {method: 'POST'});
      setPreview(undefined); setFile(undefined);
      await refresh();
      setStatus('Documento publicado nos índices lexical e semântico.');
      setTab('documents');
    } catch (err) { setStatus(''); setError((err as Error).message); }
    finally { setBusy(false); }
  }

  async function openDocument(id: string, cursor?: string) {
    if (!base || !id) return;
    setTab('records'); setDocument(id); setRecord(undefined); setError(''); setBusy(true);
    if (!cursor) setRecords(undefined);
    try {
      const query = new URLSearchParams({document_id: id});
      if (cursor) query.set('cursor', cursor);
      const next = await api<RecordPage>('/base/' + base.id + '/records?' + query);
      setRecords(current => ({items: [...(cursor ? current?.items ?? [] : []), ...next.items].sort((a, b) => a.number - b.number), cursor: next.cursor}));
    } catch (err) { setError((err as Error).message); }
    finally { setBusy(false); }
  }

  async function openRecord(id: string) {
    if (!base) return;
    setError(''); setBusy(true);
    try { setRecord(await api<RecordDetail>('/base/' + base.id + '/records/' + id)); }
    catch (err) { setError((err as Error).message); }
    finally { setBusy(false); }
  }

  return <section className="knowledge">
    <div className="page-heading"><div><h1>Base de conhecimento</h1><p>Prepare documentos e inspecione o que ficou indexado.</p></div>
      {tab !== 'ingest' && <button className="primary" disabled={busy} onClick={() => { setTab('ingest'); setStatus(''); }}><UploadCloud size={17}/> Adicionar documento</button>}
    </div>
    <nav className="base-tabs" aria-label="Base de conhecimento">
      <button disabled={busy} className={tab === 'documents' ? 'current' : ''} onClick={() => setTab('documents')}>Documentos</button>
      <button disabled={busy} className={tab === 'ingest' ? 'current' : ''} onClick={() => setTab('ingest')}>Ingestão</button>
      <button disabled={busy} className={tab === 'records' ? 'current' : ''} onClick={() => {
        if (base?.documents.length && !records) void openDocument(base.documents[0].id);
        else setTab('records');
      }}>Registros</button>
    </nav>
    {error && <p className="feedback" role="alert">{error}</p>}
    {status && <p className="notice" role="status">{status}</p>}
    {tab === 'documents' && <>
      <div className="base-index">
        <div><strong>Lexical</strong><span>BM25 · {health === 'unavailable' ? 'indisponível' : base ? 'indexado' : 'vazio'}</span></div>
        <div><strong>Semântico</strong><span>{health === 'unavailable' ? 'indisponível' : base ? base.dimension + ' dimensões · indexado' : 'vazio'}</span></div>
        <div><strong>Híbrido</strong><span>Fusão dos rankings por RRF</span></div>
      </div>
      <div className="panel document-list"><h2>Documentos{base ? ' · ' + base.documents.length : ''}</h2>
        {!base && <p>Nenhum documento publicado. Adicione um arquivo para começar.</p>}
        {base?.documents.map(item => <button key={item.id} disabled={busy} onClick={() => void openDocument(item.id)}>
          <FileText size={19}/><span><strong>{item.name}</strong><small>{item.count} trechos · {strategies[item.config.strategy]}</small></span><ChevronRight size={17}/>
        </button>)}
      </div>
    </>}
    {tab === 'ingest' && <>
      <form className="panel" onSubmit={prepare}>
        <h2>Configurar ingestão</h2>
        <label className="upload"><UploadCloud size={22}/><span>Arquivo PDF, Markdown ou TXT</span>
          <input type="file" required accept=".pdf,.md,.txt" disabled={busy} onChange={event => {
            setFile(event.target.files?.[0]); setPreview(undefined); setStatus('');
          }}/></label>
        <div className="fields">
          <label>Estratégia<select disabled={busy} value={config.strategy} onChange={event => changeConfig({...config, strategy: event.target.value})}>
            {Object.entries(strategies).map(([value, name]) => <option key={value} value={value}>{name}</option>)}</select></label>
          <label>Tamanho (caracteres)<input type="number" required min={100} max={4000} value={config.size} disabled={busy}
            onChange={event => changeConfig({...config, size: event.target.valueAsNumber || 0})}/></label>
          <label>Overlap (caracteres)<input type="number" required min={0} max={1000} value={config.overlap} disabled={busy}
            onChange={event => changeConfig({...config, overlap: event.target.valueAsNumber || 0})}/></label>
        </div>
        <button type="submit" className="secondary" disabled={busy || !file}>{busy && !preview ? 'Preparando…' : 'Gerar prévia'}</button>
      </form>
      {preview && <div className="panel preview"><header><div><h2>Prévia · {preview.chunks.length} trechos</h2>
          <p>Publicar prepara os índices lexical e semântico, usados também na busca híbrida.</p></div>
          <button className="primary" disabled={busy} onClick={() => void publish()}>Publicar</button></header>
        {preview.chunks.map((chunk, index) => <details key={index} open={index === 0}><summary>Trecho {index + 1} · {chunk.text.length} caracteres{chunk.page ? ' · p. ' + chunk.page : ''}{chunk.section ? ' · ' + chunk.section : ''}</summary>
          <p className="verbatim">{chunk.text}</p>{chunk.offset != null && <small>Posição inicial no bloco: {chunk.offset}</small>}</details>)}
      </div>}
    </>}
    {tab === 'records' && <div className="record-layout">
      <div className="panel">
        <h2>Trechos indexados</h2>
        {base ? <label>Documento<select value={document} disabled={busy} onChange={event => void openDocument(event.target.value)}>
          <option value="" disabled>Selecione um documento</option>
          {base.documents.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select></label> : <p>Publique um documento para inspecionar seus registros.</p>}
        <div className="record-list">{records?.items.map(item => <button type="button" key={item.id} disabled={busy}
          aria-pressed={record?.id === item.id} onClick={() => void openRecord(item.id)}>
          <strong>Trecho {item.number}</strong><span>{item.text}</span>
        </button>)}</div>
        {records?.cursor && <button className="secondary" disabled={busy} onClick={() => void openDocument(document, records.cursor!)}>Carregar mais</button>}
      </div>
      <div className="panel"><h2>Registro no Qdrant</h2>
        {!record ? <p>Selecione um trecho para abrir seus dados.</p> : <>
          <p><strong>{sourceName(record)}</strong></p><code className="break">{record.id}</code>
          <p className="verbatim">{record.text}</p>
          <dl><dt>Estratégia</dt><dd>{strategies[record.config.strategy]}</dd><dt>Tamanho e overlap</dt><dd>{record.config.size} / {record.config.overlap}</dd>
            <dt>Posição no bloco</dt><dd>{record.offset ?? '—'}</dd><dt>Modelo de embedding</dt><dd>{record.embedding_model}</dd></dl>
          <details><summary>Vetor semântico · {record.vectors.dense.length} dimensões</summary><pre>{JSON.stringify(record.vectors.dense)}</pre></details>
          <details><summary>Vetor lexical · {record.vectors.lexical?.indices.length ?? 0} posições</summary><pre>{JSON.stringify(record.vectors.lexical ?? null, null, 2)}</pre></details>
        </>}
      </div>
    </div>}
  </section>;
}
