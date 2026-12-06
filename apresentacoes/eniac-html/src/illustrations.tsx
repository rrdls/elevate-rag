import { useId } from 'react';

export function PipeIllustration({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return <svg className={className} viewBox="0 0 820 320" role="img" aria-label="Ilustração vetorial de tubo com ponta e bolsa, sem escala">
    <defs>
      <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e2e8f0" /><stop offset=".24" stopColor="#fff" /><stop offset=".65" stopColor="#f1f5f9" /><stop offset="1" stopColor="#aebbc8" /></linearGradient>
      <linearGradient id={`${id}-inner`}><stop stopColor="#64748b" /><stop offset="1" stopColor="#e2e8f0" /></linearGradient>
      <linearGradient id={`${id}-rim`}><stop stopColor="#f8fafc" /><stop offset=".5" stopColor="#cbd5e1" /><stop offset="1" stopColor="#fff" /></linearGradient>
      <radialGradient id={`${id}-shadow`}><stop stopColor="#0f172a" stopOpacity=".13" /><stop offset="1" stopColor="#0f172a" stopOpacity="0" /></radialGradient>
    </defs>
    <ellipse cx="428" cy="284" rx="365" ry="21" fill={`url(#${id}-shadow)`} />
    <path d="M191 69 744 99Q782 160 744 223L191 250Z" fill={`url(#${id}-body)`} stroke="#334155" strokeWidth="2" />
    <path d="M199 85 742 110M199 235 742 212" stroke="#fff" strokeWidth="3" opacity=".8" />
    <ellipse cx="743" cy="161" rx="30" ry="62" fill={`url(#${id}-rim)`} stroke="#334155" strokeWidth="2" />
    <ellipse cx="744" cy="161" rx="24" ry="55" fill={`url(#${id}-inner)`} stroke="#64748b" strokeWidth="1.5" />
    <path d="M117 49 207 60Q252 160 207 260L117 272Z" fill={`url(#${id}-body)`} stroke="#334155" strokeWidth="2" />
    <path d="M159 54Q217 159 159 268M176 56Q230 159 176 264" fill="none" stroke="#94a3b8" strokeWidth="1.4" />
    <ellipse cx="116" cy="160" rx="64" ry="112" fill={`url(#${id}-rim)`} stroke="#334155" strokeWidth="2.4" />
    <ellipse cx="116" cy="160" rx="51" ry="99" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
    <ellipse cx="121" cy="160" rx="43" ry="93" fill={`url(#${id}-inner)`} />
    <path d="M99 65Q62 104 64 160T98 252" fill="none" stroke="#fff" strokeWidth="4" opacity=".8" />
    <path d="M124 63Q162 111 163 160T127 258" fill="none" stroke="#64748b" strokeWidth="2" />
  </svg>;
}

export function BuildingIllustration({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return <svg className={className} viewBox="0 0 700 580" role="img" aria-label="Maquete vetorial ilustrativa de uma edificação e sua prancha, sem escala">
    <defs><linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e0f2fe" /><stop offset="1" stopColor="#a6cbd4" /></linearGradient></defs>
    <path d="m32 356 250-129 378 198-254 129Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.3" />
    <path d="m48 339 238-121 355 189-238 121Z" fill="white" stroke="#94a3b8" strokeWidth="1.3" />
    <g stroke="#cbd5e1" strokeWidth="1" opacity=".6">{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${70 + i * 29} ${350 - i * 15}l328 174`} />)}{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${60 + i * 34} ${345 + i * 18}l221-112`} />)}</g>
    <path d="m109 188 220-108 264 137-220 112Z" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
    <path d="M109 188v227l264 139V329Z" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
    <path d="M373 329v225l220-114V217Z" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
    <path d="m124 188 205-96 247 125-203 103Z" fill="#edf2f7" stroke="#64748b" strokeWidth="1.5" />
    <path d="m109 300 264 137 220-113" fill="none" stroke="#334155" strokeWidth="5" />
    <path d="m109 316 264 138 220-114" fill="none" stroke="white" strokeWidth="5" />
    <g fill={`url(#${id}-glass)`} stroke="#475569" strokeWidth="1.5">{[0,1].flatMap(f => [0,1,2,3,4].map(w => <path key={`${f}-${w}`} d={`M${130 + w * 44} ${226 + w * 23 + f * 112}v62l30 16v-62Z`} />))}{[0,1].flatMap(f => [0,1,2,3].map(w => <path key={`r${f}-${w}`} d={`M${392 + w * 46} ${341 - w * 24 + f * 111}v64l30-16v-63Z`} />))}</g>
    <g stroke="white" strokeWidth="2" opacity=".75">{[0,1].flatMap(f => [0,1,2,3,4].map(w => <path key={`${f}-${w}`} d={`m${136 + w * 44} ${245 + w * 23 + f * 112} 15-3`} />))}</g>
    <path d="m293 101 35-17 51 25-35 17Z" fill="white" stroke="#64748b" /><path d="M293 101v22l51 26v-23m0 23 35-18v-22" fill="#e2e8f0" stroke="#64748b" />
    <g transform="translate(426 29) rotate(14)"><rect width="203" height="150" fill="white" stroke="#94a3b8" /><path d="M17 25h145M17 37h104M32 61h141v62H32ZM93 61v62M32 93h61M122 61v28h51" stroke="#94a3b8" fill="none" /><path d="M173 110v22h20M187 110v22" stroke="#cbd5e1" fill="none" /></g>
  </svg>;
}

export function HydrosanitaryInstallationIllustration() {
  return <img className="installation-illustration" data-scene="hydrosanitary" src="./assets/installation-hydrosanitary-v2.png" alt="Instalações hidrossanitárias: lavatório, torneira e tubulação de esgoto. Ilustração esquemática, sem escala." />;
}

export function ElectricalInstallationIllustration() {
  return <img className="installation-illustration" data-scene="electrical" src="./assets/installation-electrical-v2.png" alt="Instalações elétricas: quadro de distribuição, eletrodutos, tomada e luminária. Ilustração esquemática, não um diagrama de ligação elétrica." />;
}

export function DocumentIllustration({ variant = 'text', className = '' }: { variant?: 'text' | 'table' | 'book'; className?: string }) {
  const id = useId().replace(/:/g, '');
  return <svg className={className} viewBox="0 0 280 310" role="img" aria-label={variant === 'table' ? 'Planilha ilustrativa sem valores numéricos' : 'Documento técnico ilustrativo'}>
    <defs><linearGradient id={`${id}-paper`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="white" /><stop offset="1" stopColor="#f1f5f9" /></linearGradient></defs>
    <path d="m38 35 202-12 14 262-202 12Z" fill="#f1f5f9" stroke="#cbd5e1" /><path d="M29 26h211v264H29Z" fill="white" stroke="#94a3b8" />
    <path d="M20 17h211v264H20Z" fill={`url(#${id}-paper)`} stroke="#64748b" strokeWidth="1.8" />
    {variant === 'book' && <><path d="M20 17h18v264H20Z" fill="#0f766e" /><path d="M38 20v260M24 282h207" stroke="#cbd5e1" strokeWidth="2" /></>}
    <path d="M49 43h126M49 53h83" stroke="#cbd5e1" strokeWidth="5" />
    {variant === 'text' ? <g strokeWidth="6" strokeLinecap="round">{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M49 ${82 + i * 19}h${i % 3 === 0 ? 104 : 148}`} stroke={i === 1 || i === 5 ? '#0f766e' : '#cbd5e1'} />)}</g> : <><rect x="49" y="76" width="154" height="172" fill="white" stroke="#94a3b8" /><path d="M49 76h154v21H49Z" fill="#e7f1f1" /><path d="M121 76v172M165 76v172" stroke="#94a3b8" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M49 ${97 + i * 17}h154`} stroke="#cbd5e1" />)}</>}
    <rect x="20" y="43" width="6" height="44" fill="#2563eb" />
  </svg>;
}

export function GraphMotif({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 360 200" aria-hidden="true"><g stroke="#0f766e" strokeWidth="3"><path d="M180 100 75 42M180 100 61 155M180 100 280 36M180 100 304 130M180 100 205 175M280 36 304 130" /></g>{[[75,42],[61,155],[280,36],[304,130],[205,175]].map(([x,y], i) => <circle key={i} cx={x} cy={y} r="16" fill={i % 2 === 0 ? '#e7f1f1' : '#eff6ff'} stroke={i % 2 === 0 ? '#0f766e' : '#2563eb'} strokeWidth="2.5" />)}<circle cx="180" cy="100" r="29" fill="#0f766e" /><circle cx="171" cy="91" r="7" fill="white" opacity=".16" /></svg>;
}
