import type { ReactNode } from 'react';
import { BookOpen, FileText, Layers, Search, ShieldCheck, type LucideIcon } from 'lucide-react';
import { Columns, Demo, Flow, Matrix, Note, Panel, type Tone } from './Primitives';

type Comparison = readonly [title: string, body: ReactNode, icon?: LucideIcon, tone?: Tone];

export function Compare({cards}: {cards: Comparison[]}) {
  return <Columns columns={cards.length===3?3:2}>{cards.map(([title,body,icon=FileText,tone],index)=>
    <Panel key={title} title={title} icon={icon} tone={tone??(index===cards.length-1?'teal':'neutral')}>
      {typeof body==='string'?<p>{body}</p>:body}
    </Panel>
  )}</Columns>;
}

export function Code({children}: {children: string}) {
  return <pre className="e-pre">{children}</pre>;
}

export function Steps({titles, label, icons}: {titles:string[]; label?:string; icons?:LucideIcon[]}) {
  const symbols = icons ?? [FileText,Layers,Search,BookOpen,ShieldCheck];
  return <div className="e-step-group">{label&&<h3>{label}</h3>}<Flow label={label} steps={titles.map((title,i)=>({
    title,icon:symbols[i%symbols.length],tone:i===titles.length-1?'teal':'neutral',
  }))}/></div>;
}

export function Sheet({headers,rows,note}: {headers:string[]; rows: ReactNode[][]; note?: ReactNode}) {
  return <><Matrix headers={headers} rows={rows}/>{note&&<Note>{note}</Note>}</>;
}

export function Practice({title,task,see,scope,target='ingestao'}: {
  title:string;task:string;see:string;scope:string;target?:string;
}) {
  return <Demo title={title} task={task} observation={see} limit={scope} href={`http://localhost:5173/laboratorio#${target}`}/>;
}
