import { ArrowRight, FileText } from 'lucide-react';
import type { Slide } from './SlideView';

function MountingIllustration({ recessed }: { recessed: boolean }) {
  const offset = recessed ? 0 : 34;
  return <svg viewBox="0 0 620 238" role="img" aria-label={recessed ? 'Plafon quadrado encaixado no forro, com a face luminosa junto ao plano do teto' : 'Plafon quadrado fixado abaixo do plano do teto, com a espessura da luminária aparente'}>
    <ellipse cx="310" cy="199" rx="149" ry="14" fill="#e7f1f1" opacity=".65" />
    <path d="m68 81 232-60 245 67-232 75Z" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
    <path d="m68 81 245 82v10L68 91Zm245 82 232-75v10l-232 75Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
    {recessed && <path d="m182 89 119-32 134 37-120 39Z" fill="#334155" stroke="#0f172a" strokeWidth="2" />}
    {!recessed && <>
      <path d="m188 91 113-30 127 35v34l-113 37-127-42Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
      <path d="m315 133 113-37v34l-113 37Z" fill="#94a3b8" />
    </>}
    <g transform={`translate(0 ${offset})`}>
      <path d="m188 91 113-30 127 35-113 37Z" fill="white" stroke="#0f766e" strokeWidth="3" strokeLinejoin="round" />
      <path d="m204 92 98-25 110 30-98 31Z" fill="#e7f1f1" />
      <path d="m224 92 79-20 88 25-78 24Z" fill="#f8fafc" />
      <path d="m223 140-10 22m101-12v23m91-34 12 21" fill="none" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" />
    </g>
    <path d={recessed ? 'M432 99h53l20 28' : 'M430 139h55l20 18'} fill="none" stroke="#0f766e" strokeWidth="1.7" />
    <circle cx="432" cy={recessed ? 99 : 139} r="4" fill="#0f766e" />
    <text x="503" y={recessed ? 151 : 182} textAnchor="middle" fill="#0f766e" fontSize="22" fontWeight="600">{recessed ? 'encaixada' : 'sob o teto'}</text>
  </svg>;
}

export function LightingContext({ slide }: { slide: Slide }) {
  const l = slide.lines;
  return <div className="body-stack lighting-context">
    <div className="lighting-input"><FileText size={34} strokeWidth={1.5} aria-hidden="true" /><span className="eyebrow">DESCRIÇÃO</span><strong>{l[0]}</strong></div>
    <div className="lighting-alternatives">
      {[{recessed:true,title:l[1],service:l[2]},{recessed:false,title:l[3],service:l[4]}].map(item => <div className="panel lighting-service" key={item.title}>
        <div className="lighting-service-heading"><h2>{item.title}</h2><span>LED · 18 W</span></div>
        <MountingIllustration recessed={item.recessed} />
        <p className="lighting-service-code">{item.service}</p>
      </div>)}
    </div>
    <div className="notice lighting-inference"><ArrowRight size={30} aria-hidden="true" /><strong>{l[5]}</strong></div>
    <p className="caption">{l[6]}</p>
  </div>;
}
