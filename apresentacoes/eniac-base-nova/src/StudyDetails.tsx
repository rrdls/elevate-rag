import { FileText, GitBranch, SlidersHorizontal } from 'lucide-react';
import type { Slide } from './SlideView';
import { ElectricalInstallationIllustration, HydrosanitaryInstallationIllustration } from './illustrations';
import './study-details.css';

export function GraphScope() {
  const counts=[['2','classes SINAPI'],['12','grupos funcionais'],['35','cadernos técnicos'],['3.174','serviços'],['500','componentes originais'],['307','grupos normalizados'],['133','tipos de atributos'],['1.227','valores de atributos']];
  return <div className="sd-scope">
    <p className="sd-lead">Caracterização do recorte do estudo · não de todo o SINAPI</p>
    <div className="sd-scope-layout">
      <div className="sd-scope-classes">{[{name:'Instalações hidrossanitárias',code:'INHI',Art:HydrosanitaryInstallationIllustration},{name:'Instalações elétricas',code:'INEL',Art:ElectricalInstallationIllustration}].map(({name,code,Art})=><section key={code}><Art/><h2>{name}</h2><strong>{code}</strong></section>)}</div>
      <dl className="sd-scope-counts">{counts.map(([n,label])=><div key={label}><dd>{n}</dd><dt>{label}</dt></div>)}</dl>
    </div>
    <p className="sd-scope-source">Classes, grupos funcionais e componentes originais: artefato do estudo. Demais contagens: artigo. Ilustrações didáticas por IA.</p>
    <div className="sd-note">307 / 133 / 1.227 são contagens publicadas, não uma recontagem do RDF atual.</div>
  </div>;
}

export function ErrorDiagnosis() {
  return <div className="sd-diagnosis">
    <p className="sd-lead">O registro intermediário ajuda a localizar onde a alternativa aceitável deixa de estar disponível.</p>
    <section className="sd-reported-errors"><h2>Dificuldades relatadas no artigo</h2><div>{[{Icon:FileText,text:'Descrições pouco específicas'},{Icon:SlidersHorizontal,text:'Atributos ausentes ou divergentes'},{Icon:GitBranch,text:'Confusões de contexto e serviços semelhantes'}].map(({Icon,text})=><p key={text}><Icon size={30} aria-hidden="true"/>{text}</p>)}</div></section>
    <section className="sd-error-location"><h2>Como investigar o local da perda</h2><table><thead><tr><th>Sinal ao confrontar o registro com a referência</th><th>Etapa a examinar</th></tr></thead><tbody>
      <tr><td>Nenhum ramo preserva alternativa aceitável.</td><td>Classe, grupo, caderno ou componente</td></tr>
      <tr><td>Há ramo compatível, mas nenhum código aceitável chega à lista.</td><td>Atributos, consulta, ordenação e corte</td></tr>
      <tr><td>Há código aceitável nos candidatos, mas nenhum na resposta.</td><td>Seleção final pelo LLM</td></tr>
    </tbody></table></section>
    <div className="sd-note">Local da perda não é causa comprovada. Esta síntese não apresenta frequências por motivo.</div>
  </div>;
}

export function ModelConfiguration({slide}:{slide:Slide}) {
  return <div className="sd-models">
    <p className="sd-lead">LLMs orientados a custo, de provedores distintos.</p>
    <table><thead><tr><th>Função</th><th>Identificação utilizada</th><th>Configuração documentada</th></tr></thead><tbody>
      <tr><td>Interpretação e seleção</td><td><strong>GPT-5.4 nano</strong><code>openai/gpt-5.4-nano</code></td><td>Temperatura 0 · raciocínio <code>low</code>.<br/>Saída estruturada, quando suportada.</td></tr>
      <tr><td>Interpretação e seleção</td><td><strong>Gemini 3.1 Flash Lite</strong><code>google/gemini-3.1-flash-lite</code></td><td>Temperatura 0 · raciocínio <code>low</code>.<br/>Saída estruturada, quando suportada.</td></tr>
      <tr><td>Busca densa</td><td><strong>Qwen3-Embedding</strong><code>qwen3-embedding:0.6b</code></td><td>Registros: Ollama, dimensão configurada 1.024.<br/>Coleção: cosseno.</td></tr>
      <tr><td>Busca lexical</td><td><strong>Qdrant/bm25</strong><span>via FastEmbed</span></td><td>Evidência lexical para o comparador híbrido.</td></tr>
    </tbody></table>
    <div className="sd-note">Janela de contexto e limite de saída em tokens não são informados no artigo.</div>
    <p className="sd-model-source">Modelos, temperatura, saída estruturada e motivo da escolha dos LLMs: artigo. Raciocínio, execução densa e similaridade: registros/código preservados. {slide.lines.at(-1)}</p>
  </div>;
}
