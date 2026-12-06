import { useId } from 'react';
import { Braces, Database, FileCode2, FileText, GitBranch, Layers, ListChecks, ListOrdered, Merge, Network, Search, ShieldCheck, SlidersHorizontal, TextSearch } from 'lucide-react';

export function BaselineOverview({ lines: l, models }: { lines: string[]; models?: { model: string }[] }) {
  const id = useId().replace(/:/g, '');
  const marker = `${id}-baseline-sequence`;
  const context = `${id}-baseline-context`;
  return <svg className="diagram-svg overview-diagram" viewBox="0 0 1488 586" role="img" aria-label="Fluxo do baseline: indexação offline dos serviços; consulta em buscas densa e lexical paralelas, fusão RRF, candidatos deduplicados, seleção pelo modelo e conferência de códigos na lista.">
    <defs>{[[marker, '#475569'], [context, '#0f766e']].map(([key, color]) => <marker key={key} id={key} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="m0 0 7 3.5-7 3.5Z" fill={color} /></marker>)}</defs>
    <text x="0" y="26" fontSize="24" fontWeight="650" fill="#0f766e">01 · {l[0]}</text>
    {[
      { x: 0, w: models ? 400 : 380, Icon: FileText, labels: [l[1], l[2]] },
      { x: 480, w: 370, Icon: Layers, labels: [l[3], l[4]] },
      { x: 960, w: 528, Icon: Database, labels: [l[5], l[6]] },
    ].map(({ x, w, Icon, labels }) => <g key={x}><rect x={x} y="52" width={w} height="108" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" /><Icon x={x + 24} y="80" width="50" height="50" stroke="#2563eb" strokeWidth={1.5} /><text x={x + 92} y="98" fontSize="25" fontWeight="650" fill="#0f172a">{labels.map((line, i) => <tspan key={i} x={x + 92} dy={i ? 32 : 0}>{line}</tspan>)}</text></g>)}
    <g fill="none" stroke="#475569" strokeWidth="2.5" markerEnd={`url(#${marker})`}><path d={models ? 'M406 106H466' : 'M386 106H466'} /><path d="M856 106H946" /></g>
    <text x="0" y="215" fontSize="24" fontWeight="650" fill="#0f766e">02 · {l[7]}</text>
    <path d="M1224 160V240H396V288" fill="none" stroke="#0f766e" strokeWidth="2" strokeDasharray="7 6" markerEnd={`url(#${context})`} /><text x="810" y="225" fontSize="24" textAnchor="middle" fill="#0f766e">{l[21]}</text>
    <rect x="194" y="298" width="406" height="242" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <rect x="0" y="363" width="148" height="112" rx="14" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" /><FileText x="56" y="379" width="36" height="36" stroke="#0f766e" strokeWidth={1.5} /><text x="74" y="449" fontSize="24" textAnchor="middle" fontWeight="650" fill="#0f172a">{l[8]}</text>
    {[
      { y: 314, Icon: Search, label: l[9], detail: l[10] },
      { y: 442, Icon: TextSearch, label: l[11], detail: l[12] },
    ].map(({ y, Icon, label, detail }, i) => <g key={y}><rect x="214" y={models ? y - 8 : y} width="366" height={models ? 98 : 82} rx="12" fill="#eff6ff" stroke="#2563eb" strokeWidth="1.5" /><Icon x="236" y={y + 22} width="36" height="36" stroke="#2563eb" strokeWidth={1.5} /><text x="292" y={y + (models ? 26 : 33)} fontSize="25" fontWeight="650" fill="#0f172a">{label}</text><text x="292" y={y + (models ? 50 : 63)} fontSize={models ? 20 : 23} fill="#475569">{detail}</text>{models && <text x="292" y={y + 74} fontSize="22" fontWeight="500" fill="#2563eb">{models[i].model}</text>}</g>)}
    <g fill="none" stroke="#475569" strokeWidth="2" markerEnd={`url(#${marker})`}><path d="M148 419H172V355H208" /><path d="M172 419V483H208" /><path d="M580 355H624V419H644" /><path d="M580 483H624V419" markerEnd="none" /></g>
    {[
      { x: 650, w: 160, Icon: Merge, label: l[13], detail: l[14], llm: false },
      { x: 844, w: 180, Icon: ListOrdered, label: l[15], detail: l[16], llm: false },
      { x: 1058, w: 180, Icon: Braces, label: l[17], detail: l[18], llm: true },
      { x: 1272, w: 216, Icon: ShieldCheck, label: l[19], detail: l[20], llm: false },
    ].map(({ x, w, Icon, label, detail, llm }, i) => <g key={x}><rect x={x} y="337" width={w} height="166" rx="14" fill={llm ? '#e7f1f1' : '#f8fafc'} stroke={llm ? '#0f766e' : '#cbd5e1'} strokeWidth="1.5" /><Icon x={x + w / 2 - 20} y="358" width="40" height="40" stroke={llm ? '#0f766e' : '#2563eb'} strokeWidth={1.5} /><text x={x + w / 2} y="422" fontSize="23" fontWeight="650" textAnchor="middle" fill="#0f172a">{label}</text><text x={x + w / 2} y={i < 2 ? 454 : 474} fontSize="22" textAnchor="middle" fill="#475569">{(i === 0 ? detail.replace(" nas ", "|nas ") : i === 1 ? detail.replace(" · ", "|") : detail).split("|").map((line, j) => <tspan key={j} x={x + w / 2} dy={j ? 25 : 0}>{line}</tspan>)}</text>{i < 3 && <path d={`M${x + w + 3} 419h23`} fill="none" stroke="#475569" strokeWidth="2" markerEnd={`url(#${marker})`} />}</g>)}
    <text x="650" y="561" fontSize="24" fill="#475569">{l[22]}</text>
  </svg>;
}

export function PipelineOverview({ lines: l }: { lines: string[] }) {
  const id = useId().replace(/:/g, '');
  const stages = [
    { x: 0, w: 116, lines: [l[5]], Icon: FileText, role: '' },
    { x: 140, w: 148, lines: l[6].split(' '), Icon: Layers, role: 'LLM' },
    { x: 312, w: 148, lines: l[7].split(' '), Icon: GitBranch, role: 'LLM' },
    { x: 484, w: 148, lines: l[8].split(' '), Icon: FileText, role: 'LLM' },
    { x: 656, w: 148, lines: [l[9]], Icon: Braces, role: 'LLM' },
    { x: 828, w: 148, lines: [l[10]], Icon: SlidersHorizontal, role: 'LLM' },
    { x: 1000, w: 148, lines: l[11].split(' '), Icon: Search, role: 'GRAFO' },
    { x: 1172, w: 148, lines: l[12].split(' '), Icon: ListChecks, role: 'LLM' },
    { x: 1344, w: 144, lines: l[13].split(' '), Icon: FileCode2, role: '' },
  ];
  return <svg className="diagram-svg overview-diagram" viewBox="0 0 1488 586" role="img" aria-label="Visão geral redesenhada: construção do grafo SINAPI e sete etapas de vinculação, da descrição aos serviços; tracejado indica contexto do grafo e linha contínua indica sequência.">
    <defs>{[['sequence', '#475569'], ['context', '#0f766e']].map(([name, color]) => <marker key={name} id={`${id}-${name}`} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="m0 0 7 3.5-7 3.5Z" fill={color} /></marker>)}</defs>
    <text x="0" y="26" fontSize="24" fontWeight="650" fill="#0f766e">01 · {l[0]}</text>
    {[
      { x: 0, w: 380, Icon: FileText, label: l[1].split(' ') },
      { x: 480, w: 370, Icon: FileCode2, label: [l[2].split(' e ')[0] + ' e', l[2].split(' e ')[1]] },
      { x: 960, w: 528, Icon: Network, label: l[3].split(' · ') },
    ].map(({ x, w, Icon, label }) => <g key={x}>
      <rect x={x} y="52" width={w} height="108" rx="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
      <Icon x={x + 26} y={80} width={52} height={52} stroke="#0f766e" strokeWidth={1.5} />
      <text x={x + 100} y={label.length > 1 ? 98 : 115} fontSize="26" fontWeight="650" fill="#0f172a">{label.map((line, i) => <tspan key={i} x={x + 100} dy={i ? 32 : 0}>{line}</tspan>)}</text>
    </g>)}
    <g fill="none" stroke="#475569" strokeWidth="2.5" markerEnd={`url(#${id}-sequence)`}><path d="M386 106H466" /><path d="M856 106H946" /></g>
    <text x="0" y="215" fontSize="24" fontWeight="650" fill="#0f766e">02 · {l[4]}</text>
    <path d="M1224 160V258H214" fill="none" stroke="#0f766e" strokeWidth="2" strokeDasharray="7 6" />
    <text x="800" y="239" textAnchor="middle" fontSize="24" fill="#0f766e">{l[14]}</text>
    <g fill="none" stroke="#0f766e" strokeWidth="2" strokeDasharray="7 6" markerEnd={`url(#${id}-context)`}>{stages.slice(1, 7).map(stage => <path key={stage.x} d={`M${stage.x + stage.w / 2} 258V294`} />)}</g>
    {stages.map(({ x, w, lines, Icon, role }, i) => <g key={x}>
      <rect x={x} y="300" width={w} height="184" rx="14" fill={role === 'GRAFO' ? '#0f172a' : role ? '#e7f1f1' : '#f8fafc'} stroke={role ? '#0f766e' : '#cbd5e1'} strokeWidth="1.5" />
      {role && <text x={x + w / 2} y="326" fontSize="22" textAnchor="middle" fontWeight="650" fill={role === 'GRAFO' ? 'white' : '#0f766e'}>{String(i).padStart(2, '0')}</text>}
      <Icon x={x + w / 2 - 18} y={role ? 345 : 330} width={36} height={36} stroke={role === 'GRAFO' ? 'white' : '#0f766e'} strokeWidth={1.5} />
      <text x={x + w / 2} y={lines.length > 1 ? 412 : 427} fontSize="23" fontWeight="650" textAnchor="middle" fill={role === 'GRAFO' ? 'white' : '#0f172a'}>{lines.map((line, j) => <tspan key={j} x={x + w / 2} dy={j ? 28 : 0}>{line}</tspan>)}</text>
      {role && <text x={x + w / 2} y="468" fontSize="22" textAnchor="middle" fill={role === 'GRAFO' ? 'white' : '#0f766e'}>{role}</text>}
      {i < stages.length - 1 && <path d={`M${x + w + 3} 392H${stages[i + 1].x - 5}`} fill="none" stroke="#475569" strokeWidth="2" markerEnd={`url(#${id}-sequence)`} />}
    </g>)}
    <Braces x="0" y="531" width="30" height="30" stroke="#0f766e" strokeWidth={1.5} /><text x="44" y="554" fontSize="24" fill="#0f172a">{l[15]}</text>
    <Database x="670" y="531" width="30" height="30" stroke="#0f766e" strokeWidth={1.5} /><text x="714" y="554" fontSize="24" fill="#0f172a">{l[16]}</text>
  </svg>;
}

type Node = { x: number; y: number; w: number; h: number; lines: string[]; tone?: 'teal' | 'blue' | 'light'; small?: boolean };
function GraphNode({ x, y, w, h, lines, tone = 'light', small }: Node) {
  return <g><rect x={x} y={y} width={w} height={h} rx="25" fill={tone === 'teal' ? '#0f766e' : tone === 'blue' ? '#eff6ff' : '#e7f1f1'} stroke={tone === 'blue' ? '#2563eb' : '#0f766e'} strokeWidth="2" /><text x={x + w / 2} y={y + h / 2 - (lines.length - 1) * 17 + 10} fill={tone === 'teal' ? 'white' : '#0f172a'} textAnchor="middle" fontSize={small ? 25 : 30} fontWeight="650">{lines.map((t, i) => <tspan key={i} x={x + w / 2} dy={i ? 34 : 0}>{t}</tspan>)}</text></g>;
}
export function KnowledgeGraph({ instance = false }: { instance?: boolean }) {
  const id = useId().replace(/:/g, '');
  const marker = `${id}-arrow`;
  const label = (x: number, y: number, text: string, color = '#0f766e') => <g><rect x={x - text.length * 7.7 - 9} y={y - 28} width={text.length * 15.4 + 18} height="40" rx="6" fill="white" /><text x={x} y={y} fontFamily="JetBrains Mono Variable" fontSize={instance ? 25 : 26} textAnchor="middle" fill={color}>{text}</text></g>;
  return <svg viewBox="0 0 1488 430" className="diagram-svg" role="img" aria-label={instance ? 'Subgrafo do serviço 89714 e expansão por navegação inversa' : 'Projeção das relações do esquema entre serviço, componente, família, caderno e valor'}>
    <defs><marker id={marker} markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="m0 0 10 5-10 5Z" fill="#0f766e" /></marker><marker id={`${marker}-blue`} markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="m0 0 10 5-10 5Z" fill="#2563eb" /></marker></defs>
    <g fill="none" stroke="#0f766e" strokeWidth="3" markerEnd={`url(#${marker})`}><path d="M350 204 650 103" /><path d="M350 230H753" /><path d="M350 258 700 375" /><path d="M930 103H1174" /></g>
    {label(478, 155, 'COMPONENTE')}{label(552, 214, 'pertenceAoCaderno')}{label(510, 343, instance ? 'DIMENSAO_NOMINAL' : 'predicado do atributo')}{label(1052, 83, 'normalizadoComo')}
    <GraphNode x={18} y={164} w={332} h={120} tone="teal" lines={instance ? ['Serviço', '89714'] : ['Serviço SINAPI']} />
    <GraphNode x={650} y={57} w={280} h={90} lines={instance ? ['tubo instalado', 'em ramal'] : ['Componente', 'original']} />
    <GraphNode x={1174} y={57} w={295} h={90} lines={instance ? ['Família TUBO'] : ['Família', 'normalizada']} />
    <GraphNode x={753} y={187} w={380} h={86} lines={instance ? ['caderno de esgoto'] : ['Caderno técnico']} />
    <GraphNode x={700} y={334} w={345} h={86} tone="blue" lines={instance ? ['recurso 100 MM'] : ['Valor de atributo']} />
    {instance && <><path d="M1320 55C1240 4 920 4 810 55" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeDasharray="10 7" markerEnd={`url(#${marker}-blue)`} /><rect x="945" y="3" width="230" height="30" rx="6" fill="white"/><text x="1060" y="25" textAnchor="middle" fill="#2563eb" fontSize="22" fontWeight="650">navegação inversa</text><rect x="54" y="301" width="260" height="40" rx="7" fill="#f8fafc" stroke="#cbd5e1" /><text x="184" y="329" fontSize="22" textAnchor="middle" fill="#475569">código literal: “89714”</text></>}
  </svg>;
}

export function BuildingSection() {
  const id = useId().replace(/:/g, '');
  return <svg viewBox="0 0 760 600" className="diagram-svg" role="img" aria-label="Corte didático sem escala: ramal horizontal, prumada vertical, subcoletor aéreo acima do solo e continuação enterrada">
    <defs><pattern id={`${id}-ground`} width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12 12 0" stroke="#cbd5e1" strokeWidth=".8" /></pattern><marker id={`${id}-flow`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="m0 0 6 3-6 3Z" fill="#0f766e" /></marker></defs>
    <path d="M20 508h720v82H20Z" fill={`url(#${id}-ground)`} /><path d="M20 508h720" stroke="#64748b" strokeWidth="2" />
    <path d="M64 20H620V508H64Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" /><path d="M64 20h20v488H64ZM600 20h20v488h-20ZM64 265h556v23H64ZM64 485h556v23H64Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
    <path d="M151 344h95v141h-95Z" fill="white" stroke="#cbd5e1" strokeWidth="2" /><path d="M166 359v126M180 408h17" fill="none" stroke="#94a3b8" strokeWidth="2" />
    <path d="M118 91h133q-1 39-66 39t-67-39Z" fill="white" stroke="#475569" strokeWidth="2" /><path d="M176 91V75q0-18 13-18t13 18v5" fill="none" stroke="#475569" strokeWidth="5" />
    <path d="M185 132v36q0 25 27 25h291q24 0 24 26v192q0 30 29 30h93q24 0 24 26v70q0 27 28 27h38" fill="none" stroke="#0f766e" strokeWidth="29" />
    <path d="M185 132v36q0 25 27 25h291q24 0 24 26v192q0 30 29 30h93q24 0 24 26v70q0 27 28 27h38" fill="none" stroke="#e7f1f1" strokeWidth="24" />
    <path d="M185 134v33q0 21 27 21h290q20 0 20 30v191q0 35 32 35h94q29 0 29 26v65" fill="none" stroke="white" strokeWidth="4" />
    {[246,468].map(x => <rect key={x} x={x} y="175" width="9" height="36" fill="#e7f1f1" stroke="#0f766e" strokeWidth="1.5" />)}
    <rect x="509" y="322" width="36" height="9" fill="#e7f1f1" stroke="#0f766e" strokeWidth="1.5" /><rect x="588" y="423" width="9" height="36" fill="#e7f1f1" stroke="#0f766e" strokeWidth="1.5" />
    <g fill="none" stroke="#0f766e" strokeWidth="3.5" markerEnd={`url(#${id}-flow)`}><path d="M339 193h44" /><path d="M527 350v40" /><path d="M610 441h32" /></g>
    <g fill="#0f766e" stroke="white" strokeWidth="2.5"><circle cx="470" cy="193" r="9" /><circle cx="527" cy="348" r="9" /><circle cx="607" cy="441" r="9" /></g>
    <path d="M475 191 670 110h70M533 348h207M613 439 689 445h51" fill="none" stroke="#0f766e" strokeWidth="2.5" />
    <rect x="28" y="526" width="95" height="36" rx="5" fill="white"/><text x="43" y="552" fontSize="28" fill="#475569">solo</text><text x="340" y="590" fontSize="28" fill="#475569">continuação enterrada</text>
  </svg>;
}

export function FactorTree() {
  const id = useId().replace(/:/g, '');
  return <svg className="diagram-svg" viewBox="0 0 760 400" role="img" aria-label="Árvore adaptada da composição 89714, com caminho ativo para 100 MM e alternativas 40, 50 e 75 MM">
    <defs><marker id={`${id}-active`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="m0 0 8 4-8 4Z" fill="#0f766e" /></marker></defs>
    {[104,286,468,650].map((x,i) => <path key={i} d={`M380 128 ${x} 270`} stroke={i === 3 ? '#0f766e' : '#94a3b8'} strokeWidth={i === 3 ? 4 : 2} strokeDasharray={i === 3 ? undefined : '7 6'} fill="none" markerEnd={i === 3 ? `url(#${id}-active)` : undefined} />)}
    <rect x="153" y="27" width="454" height="104" rx="15" fill="#0f766e" /><text x="380" y="68" textAnchor="middle" fill="white" fontSize="26" fontWeight="650"><tspan x="380">TUBO PVC SÉRIE NORMAL</tspan><tspan x="380" dy="34">INSTALADO EM RAMAL</tspan></text>
    {[40,50,75,100].map((v,i) => <g key={v}><rect x={31 + i * 182} y="275" width="147" height="77" rx="11" fill={v === 100 ? '#0f766e' : '#f8fafc'} stroke={v === 100 ? '#0f766e' : '#94a3b8'} strokeWidth="2" /><text x={104 + i * 182} y="324" fontSize="27" fontWeight="650" textAnchor="middle" fill={v === 100 ? 'white' : '#475569'}>{v} MM</text></g>)}
  </svg>;
}
