import { Confetti } from '../../components/Magic'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import StageFrame from '../../components/StageFrame'
import { wishes } from '../../data/wishes'

export default function WishesStage({ onNext }: { onNext: () => void }) {
  const [found, setFound] = useState<number[]>([])
  const [active, setActive] = useState<number | null>(null)
  const positions = [[12,18],[37,12],[68,17],[82,43],[28,57],[58,68]]
  const open = (i: number) => { setActive(i); setFound(v => v.includes(i) ? v : [...v, i]) }
  return (
    <StageFrame wide>
      <div className="wishes-sky">
        <div className="stage-heading"><p className="stage-kicker">سماء الأمنية</p><h1>اكتشفي النجوم {found.length}/6</h1></div>
        {wishes.map((_, i) => <button key={i} className={`wish-star ${found.includes(i) ? 'found' : ''}`} style={{ left: `${positions[i][0]}%`, top: `${positions[i][1]}%` }} onClick={() => open(i)} aria-label={`نجمة أمنية ${i + 1}`}>✦</button>)}
        <AnimatePresence>{active !== null && <motion.div className="wish-popup" initial={{ opacity: 0, y: 15, scale: .95 }} animate={{ opacity: 1, y: 0, scale: 1 }}><button onClick={() => setActive(null)}>×</button><p>{wishes[active]}</p></motion.div>}</AnimatePresence>
        {found.length === 6 && <Confetti />}
        {found.length === 6 && <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="primary-button wishes-next" onClick={onNext}>بقت شغلة وحدة… 💌</motion.button>}
      </div>
    </StageFrame>
  )
}
