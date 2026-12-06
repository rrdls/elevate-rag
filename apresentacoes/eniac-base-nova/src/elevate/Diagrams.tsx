import {
  BookOpen, BrainCircuit, Clock3, Coins, FileCheck2, FileText, GitBranch, ListChecks,
  MessageSquare, ScanText, ShieldAlert, SlidersHorizontal, TextCursor,
} from 'lucide-react';
import { Diagram, Edge, Node } from './Primitives';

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

export function Tradeoff() {
  const criteria = [
    { label: 'Custo', question: 'Quanto custa a consulta?', icon: Coins },
    { label: 'Latência', question: 'Quanto tempo até a resposta?', icon: Clock3 },
    { label: 'Qualidade', question: 'A resposta atende à tarefa?', icon: FileCheck2 },
  ];
  return <Diagram height={453} label="Três critérios orientam a decisão em produção. Custo: quanto custa a consulta? Latência: quanto tempo até a resposta? Qualidade: a resposta atende à tarefa?">
    <rect x="2" y="26" width="1484" height="270" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
    <rect x="1004" y="39" width="468" height="244" rx="13" fill="#E7F1F1" />
    <path d="M496 62 V260 M992 62 V260" stroke="#CBD5E1" strokeWidth="2" />
    {criteria.map(({ label, question, icon: Icon }, index) => {
      const x = 248 + index * 496;
      const color = index === 2 ? '#0F766E' : '#334155';
      return <g key={label}>
        <rect x={x - 38} y="65" width="76" height="76" rx="16" fill={index === 2 ? '#0F766E' : '#E2E8F0'} />
        <Icon x={x - 20} y={83} size={40} strokeWidth={1.7} color={index === 2 ? '#FFFFFF' : color} aria-hidden />
        <text x={x} y="193" fill={index === 2 ? color : '#0F172A'} fontSize="38" fontWeight="730" textAnchor="middle">{label}</text>
        <text x={x} y="239" fill="#475569" fontSize="27" textAnchor="middle">{question}</text>
        <circle cx={x} cy="296" r="5" fill={color} />
      </g>;
    })}
    <path d="M248 301 V335 H1240 V301 M744 301 V359" fill="none" stroke="#64748B" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="535" y="359" width="418" height="69" rx="14" fill="#0F172A" />
    <SlidersHorizontal x={564} y={379} size={28} strokeWidth={1.7} color="#A6E0D7" aria-hidden />
    <text x="762" y="404" fill="#FFFFFF" fontSize="28" fontWeight="690" textAnchor="middle">Decisão em produção</text>
  </Diagram>;
}

export function Plausibility() {
  return <Diagram height={450} label="A pergunta pode ser respondida com informação suficiente. Caso falte evidência, o modelo ainda prevê uma continuação, pode usar padrões plausíveis e produzir uma resposta convincente que pode ser uma alucinação.">
    <Node x={20} y={51} w={319} h={91} icon={MessageSquare} lines={['Pergunta do usuário']} />
    <Edge d="M339 97 H379"/>
    <Node x={393} y={29} w={464} h={135} icon={ScanText} lines={['Há informação suficiente','no contexto ou nos','padrões aprendidos?']} tone="blue"/>
    <Edge d="M857 97 H975"/>
    <text x="916" y="84" className="e-svg-small" textAnchor="middle">Sim</text>
    <Node x={989} y={51} w={475} h={91} icon={BrainCircuit} lines={['Modelo gera resposta']} tone="teal"/>
    <Edge d="M625 164 V197 Q625 205 617 205 H213 Q205 205 205 213 V245"/>
    <text x="646" y="199" className="e-svg-small">Não</text>
    <Node x={20} y={258} w={371} h={125} icon={TextCursor} lines={['Modelo ainda prevê','uma continuação']} />
    <Edge d="M391 320 H429"/>
    <Node x={443} y={258} w={330} h={125} icon={ListChecks} lines={['Padrões plausíveis']} />
    <Edge d="M773 320 H811"/>
    <Node x={825} y={258} w={339} h={125} icon={MessageSquare} lines={['Resposta','aparentemente','convincente']} />
    <Edge d="M1164 320 H1202"/>
    <Node x={1216} y={258} w={248} h={125} icon={ShieldAlert} lines={['Possível','alucinação']} tone="warn"/>
  </Diagram>;
}

export function FluencyAndEvidence() {
  return <Diagram height={295} label="Uma resposta bem escrita e confiante não garante que ela seja factualmente correta.">
    <Node x={24} y={69} w={524} h={134} icon={MessageSquare} lines={['Resposta bem escrita','e confiante']} tone="blue"/>
    <Edge d="M548 136 H933" dashed arrow={false}/>
    <text x="735" y="120" className="e-svg-small" textAnchor="middle">não garante</text>
    <Node x={933} y={69} w={531} h={134} icon={FileCheck2} lines={['Resposta factualmente','correta']} tone="teal"/>
  </Diagram>;
}

export function PromptEvidence() {
  return <Diagram height={322} label="Uma instrução melhor pode melhorar o comportamento. Uma instrução não equivale a criar conhecimento inexistente.">
    <Node x={42} y={118} w={398} h={108} icon={MessageSquare} lines={['Prompt melhor']} tone="dark"/>
    <Edge d="M440 172 H561 V79 H894"/>
    <text x="711" y="65" textAnchor="middle" className="e-svg-small">pode melhorar</text>
    <Node x={908} y={24} w={520} h={110} icon={SlidersHorizontal} lines={['Comportamento']} tone="teal"/>
    <Edge d="M561 172 V248 H908" dashed arrow={false}/>
    <text x="711" y="234" textAnchor="middle" className="e-svg-small">não equivale a</text>
    <Node x={908} y={193} w={520} h={110} icon={BookOpen} lines={['Criar conhecimento','inexistente']} />
  </Diagram>;
}

export function AttentionIllustration() {
  return <svg className="e-attention-art" viewBox="0 0 430 253" role="img" aria-label="Ilustração conceitual de atenção, com um token em destaque relacionado a três posições da entrada.">
    <rect x="2" y="2" width="426" height="249" rx="27" fill="#E7F1F1" stroke="#93C7C1" strokeWidth="2"/>
    <text x="215" y="40" textAnchor="middle" fill="#0F766E" fontSize="22" fontWeight="700">Atenção</text>
    <path d="M77 175 C77 127 152 121 215 103 M215 175 V103 M353 175 C353 127 278 121 215 103" fill="none" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
    {[43,181,319].map((x,i)=><g key={x}>
      <rect x={x} y="169" width="68" height="44" rx="9" fill={i===1?'#B5D8D4':'#FFFFFF'} stroke="#5CA39B" strokeWidth="2"/>
      <path d={`M${x+14} 191 h40`} stroke="#0F766E" strokeWidth="3" strokeLinecap="round"/>
    </g>)}
    <rect x="176" y="72" width="78" height="45" rx="9" fill="#0F766E"/>
    <path d="M192 94 h46" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"/>
    <text x="215" y="239" textAnchor="middle" fill="#475569" fontSize="19">Ilustração conceitual</text>
  </svg>;
}

export function DocumentIllustration() {
  return <svg className="e-document-art" viewBox="0 0 440 220" role="img" aria-label="Política de viagens em destaque diante de outros documentos da coleção.">
    <g fill="#F8FAFC" stroke="#A9BBCC" strokeWidth="2.5">
      <path d="M61 44 H174 L199 68 V199 H61 Z M174 44 V68 H199"/>
      <path d="M92 29 H205 L230 53 V184 H92 Z M205 29 V53 H230"/>
      <path d="M122 16 H235 L260 40 V171 H122 Z M235 16 V40 H260"/>
    </g>
    <g stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round"><path d="M143 70 H222 M143 86 H224 M143 102 H197 M143 118 H216"/></g>
    <path d="M258 54 H365 L396 85 V204 H258 Z M365 54 V85 H396" fill="#E7F1F1" stroke="#0F766E" strokeWidth="3" strokeLinejoin="round"/>
    <path d="M280 107 H374 M280 127 H374 M280 147 H348 M280 167 H359" stroke="#5CA39B" strokeWidth="3" strokeLinecap="round"/>
    <circle cx="378" cy="191" r="22" fill="#0F766E" stroke="#FFFFFF" strokeWidth="3"/>
    <path d="M368 191 l7 7 13-14" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}
