const pointCloud = [[112,54],[218,72],[290,44],[327,107],[234,126],[126,129],[179,94]] as const;
const queryPoint = [159,72] as const;

export function NeighborSketch({exact}: {exact:boolean}) {
  const visited: readonly number[] = exact ? [0,1,2,3,4,5,6] : [0,1,4,5,6];
  return <svg className="e-m5-sketch e-neighbor-sketch" viewBox="0 0 370 152" role="img"
    aria-label={exact?'Consulta comparada com todos os pontos elegíveis.':'A mesma consulta explora somente parte dos pontos elegíveis.'}>
    <rect x={1} y={1} width={368} height={148} rx={11} fill="#fff" stroke="#CBD5E1"/>
    {pointCloud.map(([x,y],index)=>visited.includes(index) &&
      <line key={index} x1={queryPoint[0]} y1={queryPoint[1]} x2={x} y2={y} stroke="#769F9C" strokeWidth="1.7"/>)}
    {pointCloud.map(([x,y],index)=><circle key={index} cx={x} cy={y} r={6}
      fill={visited.includes(index)?'#0F766E':'#CBD5E1'} stroke="white" strokeWidth={1.5}/>)}
    <path d="M159 63 l9 9 -9 9 -9 -9 Z" fill="#0F172A"/>
    <text x={18} y={44} className="e-m5-svg-muted">Consulta</text>
    <path d="M83 43 L148 65" fill="none" stroke="#64748B" strokeDasharray="3 3"/>
  </svg>;
}

const graphX={A:139,B:247,C:368,D:455,E:520,F:607,G:674} as const;
type GraphNode=keyof typeof graphX;
const graphLayers: readonly (readonly GraphNode[])[] = [
  ['A','C','F'],['A','B','C','D','F'],['A','B','C','D','E','F','G'],
];
const route: readonly (readonly [GraphNode,GraphNode])[] = [['A','C'],['C','D'],['D','E']];

export function HnswSketch() {
  return <svg className="e-m5-sketch e-index-sketch" viewBox="0 0 730 256" role="img"
    aria-label="Grafo HNSW ilustrativo com três camadas. Os nós superiores reaparecem abaixo. A rota vai de A a C, desce, segue até D, desce e chega a E.">
    {graphLayers.map((nodes,index)=>{
      const y=44+index*77;
      return <g key={y}>
        <rect x={2} y={y-28} width={726} height={56} rx={10} fill={index===2?'#E7F1F1':'#F8FAFC'} stroke="#CBD5E1"/>
        <text x={13} y={y+6} className="e-m5-svg-muted">Camada {2-index}</text>
        <path d={nodes.map((id,position)=>`${position===0?'M':'L'}${graphX[id]} ${y}`).join(' ')}
          stroke="#94A3B8" strokeWidth="2" fill="none"/>
      </g>;
    })}
    <path d="M139 44 H368 V121 H455 V198 H520" fill="none" stroke="#0F766E" strokeWidth="4"/>
    {graphLayers.map((nodes,index)=>nodes.map(id=>{
      const y=44+index*77;
      const featured=route[index].includes(id);
      return <g key={`${index}-${id}`}>
        <circle cx={graphX[id]} cy={y} r={14} fill={featured?'#0F766E':'#fff'} stroke={featured?'#0F766E':'#94A3B8'} strokeWidth="2"/>
        <text x={graphX[id]} y={y+6} textAnchor="middle" fill={featured?'#fff':'#475569'} fontSize={16} fontWeight={700}>{id}</text>
      </g>;
    }))}
    <text x={139} y={248} className="e-m5-svg-muted">Percurso ilustrativo de A até a região de E</text>
  </svg>;
}

const clusters = [[139,61,false],[318,165,true],[489,70,true],[620,168,false]] as const;
const clusterOffsets = [[-46,-14],[-28,18],[-1,-25],[32,-16],[46,16],[5,23]] as const;

export function IvfSketch() {
  return <svg className="e-m5-sketch e-index-sketch" viewBox="0 0 730 256" role="img"
    aria-label="Quatro grupos de vetores com um centroide em cada grupo. A consulta explora apenas os dois grupos de centroides mais próximos.">
    {clusters.map(([x,y,selected],index)=><g key={x}>
      <ellipse cx={x} cy={y} rx={73} ry={45} fill={selected?'#E7F1F1':'#F8FAFC'} stroke={selected?'#0F766E':'#CBD5E1'} strokeWidth="2"/>
      {clusterOffsets.map(([dx,dy])=><circle key={dx} cx={x+dx} cy={y+dy} r={4} fill={selected?'#4C9991':'#94A3B8'}/>)}
      <path d={`M${x} ${y-10} l10 10 -10 10 -10 -10 Z`} fill={selected?'#0F766E':'#64748B'}/>
      <text x={x+13} y={y+5} className="e-m5-svg-muted">C{index+1}</text>
    </g>)}
    <path d="M383 85 L478 71 M380 91 L325 155" fill="none" stroke="#0F766E" strokeWidth="2" strokeDasharray="5 4"/>
    <circle cx={383} cy={85} r={7} fill="#0F172A" stroke="white" strokeWidth="2"/>
    <text x={349} y={63} className="e-m5-svg-muted">Consulta</text>
    <text x={100} y={247} className="e-m5-svg-muted">C1–C4 · centroides. Em verde, as listas exploradas.</text>
  </svg>;
}

export function TraceWaterfall({stages,total}: {stages:readonly (readonly [string,number])[]; total:number}) {
  return <div className="e-m5-waterfall" aria-label="Linha do tempo sequencial do recorte de recuperação">
    <div className="e-m5-waterfall-row">
      <strong>Recuperação · span pai</strong>
      <span className="e-m5-waterfall-track"><i style={{width:'100%'}}/></span><strong>{total} ms</strong>
    </div>
    {stages.map(([name,ms],index)=>{
      const start=stages.slice(0,index).reduce((sum,[,duration])=>sum+duration,0);
      return <div key={name} className="e-m5-waterfall-row">
        <span>↳ {name}</span><span className="e-m5-waterfall-track">
          <i style={{marginLeft:start/total*100+'%',width:ms/total*100+'%'}}/>
        </span><span>{ms} ms</span>
      </div>;
    })}
  </div>;
}

const windowAllocation = [
  ['Instruções',1500],['Histórico',4000],['Pergunta e outros',500],['Evidências',4000],['Reserva de resposta',2000],
] as const;

export function ContextWindowBar() {
  const total=windowAllocation.reduce((sum,[,count])=>sum+count,0);
  return <section className="e-m5-window-budget" aria-label="Distribuição hipotética da janela de contexto">
    <h3>Janela total · {total.toLocaleString('pt-BR')} tokens <small>Exemplo hipotético</small></h3>
    <div className="e-m5-window-track" aria-hidden>
      {windowAllocation.map(([label,count])=><span key={label} style={{width:count/total*100+'%'}}/>)}
    </div>
    <ul>{windowAllocation.map(([label,count])=><li key={label}>
      <span aria-hidden/> {label} · <strong>{count.toLocaleString('pt-BR')}</strong>
    </li>)}</ul>
  </section>;
}
