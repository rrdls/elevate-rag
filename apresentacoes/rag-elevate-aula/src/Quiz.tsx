import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';

export type Question = { prompt: string; choices: readonly string[]; correct: number; why: string };

export function Quiz({ questions }: { questions: readonly Question[] }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [revealed, setRevealed] = useState(false);
  const q = questions[current];
  return <><div className="lesson-quiz lab-live">
    <div className="quiz-progress"><span>Questão {current + 1} de {questions.length}</span><span>{Object.keys(answers).length}/{questions.length} respondidas</span></div>
    <h3>{q.prompt}</h3>
    <div className="quiz-options" role="group" aria-label="Opções">
      {q.choices.map((choice, i) => <button key={choice} type="button" aria-pressed={answers[current] === i}
        data-correct={revealed && q.correct === i} onClick={() => setAnswers({ ...answers, [current]: i })}>{choice}</button>)}
    </div>
    <div className="quiz-feedback" aria-live="polite">{revealed && <><strong>{q.choices[q.correct]}</strong> · {q.why}</>}</div>
    <div className="quiz-actions no-print">
      <button type="button" onClick={() => setCurrent(current - 1)} disabled={current === 0}><ArrowLeft size={22} />Anterior</button>
      <button type="button" onClick={() => setRevealed(!revealed)}>{revealed ? 'Ocultar respostas' : 'Ver respostas'}</button>
      <button type="button" onClick={() => { setAnswers({}); setRevealed(false); setCurrent(0); }}><RotateCcw size={19} />Reiniciar</button>
      <button type="button" onClick={() => setCurrent(current + 1)} disabled={current === questions.length - 1}>Próxima<ArrowRight size={22} /></button>
    </div>
  </div><ol className="print-only quiz-print">{questions.map((q, i) =>
    <li key={q.prompt}><b>{i + 1}</b><div>{q.prompt}<small>{q.choices[q.correct]} · {q.why}</small></div></li>
  )}</ol></>;
}
