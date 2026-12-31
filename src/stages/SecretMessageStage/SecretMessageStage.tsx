import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import StageFrame from '../../components/StageFrame'
import { secretMessage } from '../../data/messages'

export default function SecretMessageStage({ onNext }: { onNext: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <StageFrame>
      <div className="secret-wrap">
        <h1>بقت شغلة وحدة ما تعرفيها...</h1>
        <motion.button className={`envelope ${open ? 'open' : ''}`} onClick={() => setOpen(true)} whileTap={{ scale: .98 }} aria-label="افتحي الظرف">
          <span className="envelope-flap" /><span className="envelope-heart">♥</span>
        </motion.button>
        <AnimatePresence>{open && <motion.div className="secret-letter" initial={{ opacity: 0, y: 35, rotateX: -15 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: .35, duration: .8 }}><p>{secretMessage}</p></motion.div>}</AnimatePresence>
        {open && <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="primary-button" onClick={onNext}>لحظة الاحتفال الأخيرة 🎆</motion.button>}
      </div>
    </StageFrame>
  )
}
