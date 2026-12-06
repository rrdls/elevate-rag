import type { Slide } from './SlideView';

export function DenseExplanation({ slide: s }: { slide: Slide }) {
  return <div className="body-stack">
    <div className="dense-explanation">
      <div className="dense-encoding panel">
        <span className="eyebrow example-status">DOIS VETORES SINTÉTICOS</span>
        <svg viewBox="0 0 440 300" role="img" aria-label="Vetores unitários sintéticos u igual a um zero e v igual a zero vírgula oito zero vírgula seis" className="cosine-vectors">
          <path d="M50 30V250H410" stroke="#cbd5e1" strokeWidth="2" fill="none"/>
          <path d="M50 250L370 250L356 240M370 250L356 260" stroke="#0f766e" strokeWidth="5" fill="none"/>
          <path d="M50 250L306 58L290 60M306 58L301 75" stroke="#2563eb" strokeWidth="5" fill="none"/>
          <text x="190" y="290" fill="#0f766e" fontSize="26">u = (1; 0)</text>
          <text x="140" y="34" fill="#2563eb" fontSize="26">v = (0,8; 0,6)</text>
        </svg>
        <p>‖u‖ = 1 · ‖v‖ = 1</p>
      </div>
      <div className="panel tinted cosine-calculation">
        <span className="eyebrow">COMPARAR VETORES NÃO NULOS</span>
        <code>cos(u,v) = Σ<sub>i</sub> u<sub>i</sub>v<sub>i</sub> / (||u|| ||v||)</code>
        <p className="caption">Cosseno: produto interno normalizado [Manning et al., 2008].</p>
        <p>{s.lines[3]}</p>
        <div className="cosine-worked">
          <span className="eyebrow example-status">EXEMPLO NUMÉRICO SINTÉTICO</span>
          <code>u = (1; 0); v = (0,8; 0,6)</code>
          <code>(1 × 0,8 + 0 × 0,6) / (1 × 1)</code>
          <strong>0,8</strong>
        </div>
        <p className="caption">{s.lines[5]}</p>
      </div>
    </div>
    <div className="notice">Similaridade ordena aproximações; não certifica compatibilidade técnica.</div>
  </div>;
}

export function LexicalExplanation({ slide: s }: { slide: Slide }) {
  return <div className="body-stack lexical-body">
    <p className="lead">{s.lines[0]}</p>
    <div className="lexical-explanation">
      <div className="panel lexical-preparation"><span className="eyebrow">PREPARAR E IDENTIFICAR</span><h3>SIFÃO → SIFAO</h3><p>Remoção de diacríticos no código próprio</p><p>{s.lines[2]}</p><code>termo <span className="sans-symbol">→</span> chave inteira</code><p className="caption">{s.lines[3]}</p></div>
      <div className="panel lexical-representation">
        <span className="eyebrow example-status">FORMA ESPARSA · EXEMPLO DIDÁTICO</span>
        <h3>“tubo pvc 100”</h3>
        <p>Vocabulário: tubo · pvc · 100 · 75</p>
        <div className="sparse-rows">
          <div><span>Frequências</span><code>(1, 1, 1, 0)</code></div>
          <div><span>Índices presentes</span><code>[0, 1, 2]</code></div>
          <div><span>Valores</span><code>[1, 1, 1]</code></div>
        </div>
        <p className="caption">Índices pequenos e frequências são didáticos, não hashes reais nem pesos de recuperação.</p>
      </div>
    </div>
    <div className="notice">Guardar apenas as posições presentes e seus valores.</div>
  </div>;
}
