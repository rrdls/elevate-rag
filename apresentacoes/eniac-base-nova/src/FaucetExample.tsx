import { useId } from 'react';
import { FileText } from 'lucide-react';
import type { Slide } from './SlideView';

const art = './previas-exemplos-kg/01-torneira-v2-setas.png';
const crops = {
  sensor: {box:'0 90 990 650',label:'Torneira cromada de mesa: chamada curva aponta para o sensor de presença'},
  pressure: {box:'1000 0 672 385',label:'Torneira cromada de mesa: chamada curva aponta para o botão de pressão'},
  lever: {box:'1000 390 672 350',label:'Torneira cromada de mesa: chamada curva aponta para a alavanca'},
};

export function FaucetIllustration({ variant = 'sensor' }: { variant?: keyof typeof crops }) {
  const crop=crops[variant];
  const id=useId().replace(/:/g,'');
  const [x,y,width,height]=crop.box.split(' ').map(Number);
  return <svg className={`faucet-art faucet-art-${variant}`} viewBox={crop.box} role="img" aria-label={crop.label}>
    <defs><clipPath id={`${id}-crop`}><rect x={x} y={y} width={width} height={height}/></clipPath></defs>
    <image href={art} width="1672" height="941" clipPath={`url(#${id}-crop)`}/>
  </svg>;
}

function ContextFaucetArtwork({ variant }: { variant: keyof typeof crops }) {
  const id=useId().replace(/:/g,'');
  const sensor=variant==='sensor';
  const box=sensor?'120 90 760 650':variant==='pressure'?'1020 0 550 385':'1020 395 550 350';
  const [x,y,width,height]=box.split(' ').map(Number);
  const calls=sensor?[
    {x:245,y:8,w:176,h:44,text:['Cromada'],path:'M245 30 Q212 16 188 46'},
    {x:248,y:130,w:184,h:76,text:['Sensor de','presença'],path:'M248 168 Q219 167 195 183'},
    {x:250,y:282,w:166,h:44,text:['De mesa'],path:'M250 304 Q212 304 178 267'},
  ]:variant==='pressure'?[
    {x:230,y:4,w:200,h:76,text:['Botão de','pressão'],path:'M230 42 Q179 21 124 58'},
  ]:[
    {x:260,y:92,w:170,h:44,text:['Alavanca'],path:'M260 114 Q230 82 294 61'},
  ];
  return <svg className="faucet-art faucet-context-art" viewBox="0 0 440 350" role="img" aria-label={sensor?'Torneira cromada de mesa, com chamadas para acabamento, sensor de presença e fixação na bancada':variant==='pressure'?'Torneira com chamada para o botão de pressão':'Torneira com chamada para a alavanca'}>
    <defs>
      <marker id={`${id}-tip`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="m0 0 8 4-8 4Z" fill="#0f766e"/></marker>
      <clipPath id={`${id}-clean-crop`}><rect x={x} y={y} width={width} height={height}/></clipPath>
    </defs>
    <svg x="0" y={sensor?0:10} width="440" height={sensor?350:330} viewBox={box}>
      <image href="./previas-exemplos-kg/01-torneira-v3-sem-anotacoes.png" width="1672" height="941" clipPath={`url(#${id}-clean-crop)`}/>
    </svg>
    {calls.map(call=><g className="faucet-callout" key={call.text.join(' ')}>
      <path d={call.path} fill="none" stroke="#0f766e" strokeWidth="2.2" markerEnd={`url(#${id}-tip)`}/>
      <rect x={call.x} y={call.y} width={call.w} height={call.h} rx="10" fill="#e7f1f1"/>
      <text x={call.x+call.w/2} y={call.y+30} textAnchor="middle" fontSize="24" fontWeight="650" fill="#0f172a">{call.text.map((line,index)=><tspan key={line} x={call.x+call.w/2} dy={index?29:0}>{line}</tspan>)}</text>
    </g>)}
  </svg>;
}

export function FaucetContext({ slide }: { slide: Slide }) {
  const l=slide.lines;
  return <div className="body-stack faucet-context">
    <div className="lighting-input"><FileText size={32} strokeWidth={1.5} aria-hidden="true"/><span className="eyebrow">DESCRIÇÃO</span><p className="faucet-input-description">{l[0].split(/(cromada|mesa|lavatório|sensor de presença)/g).map((part,index)=>index%2?<strong key={index}>{part}</strong>:part)}</p></div>
    <div className="faucet-alternatives">
      {[{variant:'sensor',title:'Sensor de presença',code:'100854'},{variant:'pressure',title:'Botão de pressão',code:'106779'},{variant:'lever',title:'Alavanca',code:'106778'}].map(item=><div className="panel faucet-service" key={item.code}>
        <h2>{item.title}</h2><ContextFaucetArtwork variant={item.variant as keyof typeof crops}/><p><code>{item.code}</code> · serviço SINAPI</p>
      </div>)}
    </div>
    <p className="caption">{l[1]}</p>
  </div>;
}

function FaucetFactorTree() {
  const id=useId().replace(/:/g,'');
  const nodes=[
    {id:'root',x:450,y:34,w:260,text:['TORNEIRA'],active:true},
    {id:'kitchen',x:146,y:136,w:264,text:['PIA DE COZINHA'],active:false},
    {id:'basin',x:450,y:136,w:234,text:['LAVATÓRIO'],active:true},
    {id:'tank',x:752,y:136,w:204,text:['TANQUE'],active:false},
    {id:'chrome',x:450,y:238,w:234,text:['CROMADA'],active:true},
    {id:'plastic',x:752,y:238,w:204,text:['PLÁSTICA'],active:false},
    {id:'deck',x:450,y:340,w:234,text:['MESA'],active:true},
    {id:'wall',x:752,y:340,w:204,text:['PAREDE'],active:false},
    {id:'auto',x:146,y:452,w:264,text:['FECHAMENTO','AUTOMÁTICO'],active:false},
    {id:'sensor',x:450,y:452,w:264,text:['SENSOR DE','PRESENÇA'],active:true},
    {id:'lever',x:752,y:452,w:264,text:['COM ALAVANCA'],active:false},
  ];
  const edges=[['root','kitchen'],['root','basin'],['root','tank'],['basin','chrome'],['basin','plastic'],['chrome','deck'],['chrome','wall'],['deck','auto'],['deck','sensor'],['deck','lever']];
  return <svg className="faucet-factor-tree" viewBox="0 0 900 520" role="img" aria-label="Árvore documental adaptada: TORNEIRA, LAVATÓRIO, CROMADA, MESA e SENSOR DE PRESENÇA em destaque; alternativas selecionadas em cinza">
    <defs><marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="m0 0 8 4-8 4Z" fill="#0f766e"/></marker></defs>
    {edges.map(([from,to])=>{const a=nodes.find(n=>n.id===from)!,b=nodes.find(n=>n.id===to)!,active=a.active&&b.active;return <path key={to} d={`M${a.x} ${a.y+32} L${b.x} ${b.y-34}`} fill="none" stroke={active?'#0f766e':'#94a3b8'} strokeWidth={active?4:2} strokeDasharray={active?undefined:'7 6'} markerEnd={active?`url(#${id}-arrow)`:undefined}/>;})}
    {nodes.map(n=><g key={n.id}><rect x={n.x-n.w/2} y={n.y-28} width={n.w} height={n.text.length>1?74:57} rx="12" fill={n.active?'#0f766e':'#f8fafc'} stroke={n.active?'#0f766e':'#cbd5e1'} strokeWidth="1.8"/><text x={n.x} y={n.y+9} textAnchor="middle" fontSize="28" fontWeight="650" fill={n.active?'white':'#475569'}>{n.text.map((t,i)=><tspan key={t} x={n.x} dy={i?31:0}>{t}</tspan>)}</text></g>)}
  </svg>;
}

export function FaucetDocument({ slide }: { slide: Slide }) {
  const l=slide.lines;
  return <div className="body-stack faucet-document">
    <p className="lead">{l[0]}</p>
    <div className="faucet-document-layout"><FaucetFactorTree/><figure className="faucet-document-object"><FaucetIllustration/><figcaption><strong>Torneira com sensor</strong><span>Serviço 100854 [CAIXA, 2026].</span></figcaption></figure></div>
    <p className="caption">{l[1]}</p><div className="notice">{l[3]}</div>
  </div>;
}
