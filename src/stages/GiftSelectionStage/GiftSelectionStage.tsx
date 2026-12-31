import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import StageFrame from '../../components/StageFrame'
import { selectionGifts } from '../../data/gifts'

export default function GiftSelectionStage({ onNext }: { onNext: () => void }) {
  const [opened, setOpened] = useState<number[]>([])
  const [active, setActive] = useState<number | null>(null)
  const open = (i: number) => { setActive(i); setOpened(v => v.includes(i) ? v : [...v, i]) }
  return (
    <StageFrame wide>
      <div className="stage-heading"><p className="stage-kicker">اختاري هديتج</p><h1>مو لازم تختارين وحدة… افتحيهن كلهن</h1></div>
      <div className="selection-grid">
        {selectionGifts.map((gift, i) => <motion.button key={gift.title} className={`selection-gift ${opened.includes(i) ? 'opened' : ''}`} onClick={() => open(i)} whileTap={{ scale: .97 }}><span className="gift-icon">{gift.icon}</span><strong>{gift.title}</strong><small>{opened.includes(i) ? 'انفتحت' : 'اضغطي للفتح'}</small></motion.button>)}
      </div>
      <AnimatePresence>{active !== null && <motion.div className="gift-modal" initial={{ opacity: 0, scale: .92, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }}><button className="modal-close" onClick={() => setActive(null)}>×</button><span className="modal-icon">{selectionGifts[active].icon}</span><h2>{selectionGifts[active].title}</h2><p>{selectionGifts[active].message}</p></motion.div>}</AnimatePresence>
      {opened.length === 3 && <button className="primary-button" onClick={onNext}>الهدية رقم الجاية هو لغز الذكرى 🧠</button>}
    </StageFrame>
  )
}
