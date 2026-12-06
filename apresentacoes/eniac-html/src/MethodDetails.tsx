import { ArrowDown, ArrowRight, FileText, Layers } from 'lucide-react';
import type { Slide } from './SlideView';

// Detalhamentos separados; não altera os dois diagramas gerais existentes.
export function CandidateMerge({ slide: s }: { slide: Slide }) {
  return <div className="body-stack">
    <p className="lead">{s.lines[0]}</p>
    <div className="merge-flow">
      <div className="merge-branches">{[['Ramo 1', 'A', '4', 'B', '3'], ['Ramo 2', 'A', '2', 'C', '3']].map(([title,a,pa,b,pb]) => <div className="panel" key={title}><h3>{title}</h3><div className="merge-item"><b>{a}</b><span>{pa} pontos</span></div><div className="merge-item"><b>{b}</b><span>{pb} pontos</span></div></div>)}</div>
      <ArrowRight className="flow-arrow"/>
      <div className="panel tinted merge-ranking"><span className="eyebrow">UNIR · DEDUPLICAR · ORDENAR</span><h3>A conserva 4 pontos</h3>{[['A','4'],['B','3'],['C','3']].map(([code,score],i)=><div className={`merge-item ${i===2?'below-cut':''}`} key={code}><span>{i+1}º</span><b>{code}</b><span>{score} pontos</span></div>)}<p>k = 2 → seguem A e B</p></div>
    </div>
    <p className="caption">{s.lines[5]}</p><div className="notice">{s.lines[6]}</div><p className="caption">{s.lines[7]}</p>
  </div>;
}

export function EmbeddingEncoding({ slide: s }: { slide: Slide }) {
  return <div className="body-stack"><p className="lead">{s.lines[0]}</p>
    <div className="encoding-path">
      <div className="panel"><FileText size={62}/><h3>Um texto</h3><p>Entrada ou descrição<br/>oficial do serviço</p><div className="text-token">Texto <b>EOS</b></div></div>
      <ArrowRight className="flow-arrow"/>
      <div className="panel tinted"><Layers size={62}/><h3>Codificador</h3><code>qwen3-embedding:0.6b</code><ArrowDown size={30}/><p>Última camada:<br/>representação de EOS</p></div>
      <ArrowRight className="flow-arrow"/>
      <div className="panel"><span className="eyebrow">SAÍDA</span><h3>Um vetor por texto</h3><div className="symbolic-vector">[ v<sub>1</sub> · v<sub>2</sub> · … · v<sub>n</sub> ]</div><p>Coordenadas numéricas</p></div>
    </div><p className="caption">{s.lines[2]}</p><div className="notice">{s.lines[3]}</div><p className="caption">{s.lines[4]}</p>
  </div>;
}

export function LexicalWeight({ slide: s }: { slide: Slide }) {
  return <div className="body-stack"><p className="lead">{s.lines[0]}</p><div className="weight-detail">
    <div className="panel tinted"><span className="eyebrow">PARCELA DOCUMENTAL · FASTEMBED 0.8.0</span><code className="weight-formula">w = f(a+1) / [f+a(1−b+bL/L<sub>0</sub>)]</code><p>{s.lines[2]}</p></div>
    <div className="panel"><span className="eyebrow example-status">EXEMPLO SINTÉTICO · a = 1,2 · L = L₀</span><div className="weight-example"><div><span>1 ocorrência</span><strong>1</strong></div><div><span>2 ocorrências</span><strong>1,375</strong></div></div><h3>Dobrar ocorrências ≠ dobrar peso</h3></div>
  </div><div className="notice">{s.lines[4]}</div><p className="caption">{s.lines[5]}</p></div>;
}

export function LexicalIdf({ slide: s }: { slide: Slide }) {
  return <div className="body-stack"><p className="lead">{s.lines[0]}</p><div className="idf-detail">
    <div className="panel"><span className="eyebrow">TERMOS COINCIDENTES</span><h3>Peso documental × IDF</h3><p>{s.lines[1]}</p><p>{s.lines[2]}</p></div>
    <div className="panel tinted"><span className="eyebrow example-status">EXEMPLO DIDÁTICO · MANNING ET AL., 2008</span><code>IDF = log<sub>10</sub>(N/df)</code><p>N = total de documentos<br/>df = documentos com o termo</p><div className="weight-example"><span>N = 100</span><div><span>df = 10</span><strong>IDF = 1</strong></div><div><span>df = 100</span><strong>IDF = 0</strong></div></div></div>
  </div><div className="notice">{s.lines[6]}</div><p className="caption">{s.lines[5]}</p></div>;
}

export function ProtocolRules({ slide: s }: { slide: Slide }) {
  return <div className="body-stack"><p className="lead">{s.lines[0]}</p><div className="protocol-rules">
    <div className="panel"><span className="eyebrow">COMPARAR RÓTULOS</span><h3>Normalização</h3><p>{s.lines[2]}</p><code>100 MM <span className="sans-symbol">→</span> 100MM</code></div>
    <div className="panel tinted"><span className="eyebrow">RECEBER A SAÍDA FINAL</span><h3>Controles diferentes</h3><p>{s.lines[4]}</p><p>{s.lines[5]}</p></div>
  </div><p className="caption">{s.lines[1]}</p><div className="notice">{s.lines[6]}</div></div>;
}
