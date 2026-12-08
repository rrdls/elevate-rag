import {
  BookOpen, BrainCircuit, Clock3, Coins, Database, FileCheck2, FileText, Files, GitBranch, Layers, ListChecks,
  MessageSquare, ScanText, Search, SlidersHorizontal, TextCursor, Wrench,
} from 'lucide-react';
import { Diagram, Edge, Flow, Node } from './Primitives';

export function IngestionFlow() {
  return <Flow label="Da fonte à base pesquisável" steps={[
    {icon:Files,title:'Fontes'}, {icon:ScanText,title:'Loading / parsing'}, {icon:Wrench,title:'Limpeza'},
    {icon:FileText,title:'Chunking'}, {icon:BookOpen,title:'Metadados'}, {icon:Layers,title:'Representar'},
    {icon:Database,title:'Indexar'}, {icon:Search,title:'Base pesquisável',tone:'teal'},
  ]}/>;
}

export function TrainAndInfer() {
  return <Diagram height={455} label="O treinamento ajusta os parâmetros a partir de grandes volumes de texto. Na inferência o prompt entra no modelo treinado, que gera a resposta.">
    <rect x="3" y="4" width="1480" height="180" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2"/>
    <rect x="3" y="269" width="1480" height="180" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2"/>
    <text x="26" y="45" className="e-svg-label">Treinamento</text><text x="26" y="311" className="e-svg-label">Inferência</text>
    <Node x={26} y={70} w={320} h={89} icon={BookOpen} lines={['Grandes volumes','de texto']} />
    <Edge d="M346 115 H394"/>
    <Node x={408} y={70} w={264} h={89} icon={SlidersHorizontal} lines={['Treinamento']} />
    <Edge d="M672 115 H720"/>
    <Node x={734} y={70} w={332} h={89} icon={GitBranch} lines={['Ajuste dos','parâmetros']} />
    <Edge d="M1066 115 H1114"/>
    <Node x={1128} y={70} w={330} h={89} icon={BrainCircuit} lines={['LLM treinado']} tone="teal"/>
    <Edge d="M1293 159 V226 H744 V317" dashed/>
    <text x="1018" y="215" textAnchor="middle" className="e-svg-small">Modelo disponível para uso</text>
    <Node x={26} y={330} w={320} h={89} icon={MessageSquare} lines={['Prompt do usuário']} />
    <Edge d="M346 375 H563"/>
    <Node x={576} y={330} w={336} h={89} icon={BrainCircuit} lines={['LLM treinado']} tone="dark"/>
    <Edge d="M912 375 H1115"/>
    <Node x={1128} y={330} w={330} h={89} icon={FileText} lines={['Resposta']} tone="teal"/>
  </Diagram>;
}

export function Autoregression() {
  return <Diagram height={490} label="O contexto entra no LLM. Ele produz probabilidades, uma estratégia seleciona um token e adiciona esse token ao contexto, repetindo o ciclo.">
    <Node x={23} y={85} w={272} h={115} icon={MessageSquare} lines={['Contexto atual']} />
    <Edge d="M295 142 H335"/>
    <Node x={348} y={85} w={210} h={115} icon={BrainCircuit} lines={['LLM']} tone="dark"/>
    <Edge d="M558 142 H598"/>
    <Node x={611} y={85} w={352} h={115} icon={ListChecks} lines={['Probabilidades dos','próximos tokens']} tone="blue"/>
    <Edge d="M963 142 H1003"/>
    <Node x={1016} y={85} w={448} h={115} icon={TextCursor} lines={['Seleção de um token']} />
    <Edge d="M1240 200 V267"/>
    <Node x={1016} y={280} w={448} h={115} icon={FileText} lines={['Adicionar token','ao contexto']} tone="teal"/>
    <Edge d="M1016 338 H160 V213" dashed/>
    <text x="580" y="324" className="e-svg-small" textAnchor="middle">O contexto atualizado alimenta a próxima previsão</text>
  </Diagram>;
}

export function ContextTradeoff() {
  const criteria = [
    { label: 'Custo', lines: ['Mais tokens podem', 'encarecer a chamada.'], icon: Coins },
    { label: 'Latência', lines: ['Mais informação pode exigir', 'mais tempo de processamento.'], icon: Clock3 },
    { label: 'Qualidade', lines: ['Informação útil ajuda.', 'Ruído pode prejudicar a resposta.'], icon: FileCheck2 },
  ];
  return <Diagram height={432} label="Custo, latência e qualidade orientam a escolha do contexto. Mais tokens podem encarecer a chamada. Mais informação pode exigir mais tempo de processamento. Informação útil pode melhorar a resposta e ruído pode prejudicá-la.">
    <rect x="2" y="14" width="1484" height="272" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2"/>
    <rect x="1004" y="27" width="468" height="246" rx="13" fill="#E7F1F1"/>
    <path d="M496 44 V256 M992 44 V256" fill="none" stroke="#CBD5E1" strokeWidth="2"/>
    {criteria.map(({ label, lines, icon: Icon }, index) => {
      const x = 248 + index * 496;
      const color = index === 2 ? '#0F766E' : '#334155';
      return <g key={label}>
        <rect x={x - 34} y="44" width="68" height="68" rx="15" fill={index === 2 ? '#0F766E' : '#E2E8F0'}/>
        <Icon x={x - 18} y={60} size={36} strokeWidth={1.7} color={index === 2 ? '#FFFFFF' : color} aria-hidden/>
        <text x={x} y="163" fill={index === 2 ? color : '#0F172A'} fontSize="36" fontWeight="730" textAnchor="middle">{label}</text>
        <text x={x} y="207" fill="#475569" fontSize="26" textAnchor="middle">
          {lines.map((line, lineIndex) => <tspan key={line} x={x} dy={lineIndex ? 31 : 0}>{line}</tspan>)}
        </text>
        <circle cx={x} cy="286" r="5" fill={color}/>
      </g>;
    })}
    <path d="M248 291 V324 H1240 V291 M744 291 V346" fill="none" stroke="#64748B" strokeWidth="2.5" strokeLinejoin="round"/>
    <rect x="534" y="346" width="420" height="68" rx="14" fill="#0F172A"/>
    <SlidersHorizontal x={564} y={366} size={28} strokeWidth={1.7} color="#A6E0D7" aria-hidden/>
    <text x="768" y="390" fill="#FFFFFF" fontSize="28" fontWeight="690" textAnchor="middle">Escolha do contexto</text>
  </Diagram>;
}
