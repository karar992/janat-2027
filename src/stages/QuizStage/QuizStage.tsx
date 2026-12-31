import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import StageFrame from '../../components/StageFrame'
import { questions } from '../../data/questions'

export default function QuizStage({ onNext }: { onNext: () => void }) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  const choose = (i: number) => { if (selected !== null) return; setSelected(i) }
  const next = () => {
    if (index === questions.length - 1) setDone(true)
    else { setIndex(v => v + 1); setSelected(null) }
  }
  if (done) return <StageFrame><div className="glass-card celebration-card"><div className="big-emoji">🏆</div><h1>النتيجة: جنات خرافية 2027!</h1><p>كل إجابة أثبتت إن هالسنة راح يكون إلها طابع خاص جداً… طابعج أنتِ 😂❤️</p><button className="primary-button" onClick={onNext}>نختار هدية الجاية 🎁</button></div></StageFrame>
  const item = questions[index]
  return (
    <StageFrame>
      <div className="quiz-card glass-card">
        <div className="quiz-progress"><span>السؤال {index + 1} من {questions.length}</span><div><i style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div></div>
        <h1>{item.q}</h1>
        <div className="quiz-options">
          {item.options.map((option, i) => <button key={option} className={selected === i ? 'selected' : ''} onClick={() => choose(i)}>{option}</button>)}
        </div>
        <AnimatePresence>{selected !== null && <motion.div className="answer-comment" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><span>{item.comments[selected]}</span><button className="small-button" onClick={next}>{index === questions.length - 1 ? 'شوف النتيجة ✨' : 'السؤال التالي'}</button></motion.div>}</AnimatePresence>
      </div>
    </StageFrame>
  )
}
