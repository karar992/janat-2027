import { Confetti } from '../../components/Magic'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import StageFrame from '../../components/StageFrame'
import { surpriseGifts } from '../../data/gifts'

export default function GiftsStage({ onNext }: { onNext: () => void }) {
  const [opened, setOpened] = useState<number[]>([])
  const open = (i: number) => setOpened(v => v.includes(i) ? v : [...v, i])
  return (
    <StageFrame wide>
      <div className="stage-heading"><p className="stage-kicker">المفاجآت الصغيرة</p><h1>ثلاثة صناديق، وأماني إلج</h1></div>
      <div className="gift-grid">
        {surpriseGifts.map((gift, i) => (
          <motion.button whileTap={{ scale: .96 }} className={`surprise-box box-${i + 1} ${opened.includes(i) ? 'opened' : ''}`} key={gift.title} onClick={() => open(i)}>
            <span className="box-lid" />
            <span className="box-ribbon" />
            <AnimatePresence>{opened.includes(i) && <motion.span className="box-message" initial={{ opacity: 0, y: 25, scale: .8 }} animate={{ opacity: 1, y: -18, scale: 1 }}>{gift.message}</motion.span>}</AnimatePresence>
            <span className="box-title">{opened.includes(i) ? 'انفتَح' : gift.title}</span>
          </motion.button>
        ))}
      </div>
      {opened.length === 3 && <Confetti />}
      {opened.length === 3 && <motion.button initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="primary-button" onClick={onNext}>يلا للمرحلة الجاية ✨</motion.button>}
    </StageFrame>
  )
}
