import { motion } from 'framer-motion'

export default function ProgressBar({ stage, onBack }: { stage: number; onBack: () => void }) {
  return (
    <div className="progress-wrap">
      <button className="back-btn" onClick={onBack} disabled={stage <= 1} aria-label="المرحلة السابقة">←</button>
      <div className="progress-track" aria-label={`التقدم ${stage} من 10`}>
        <motion.div className="progress-fill" animate={{ width: `${stage * 10}%` }} transition={{ duration: .7 }} />
      </div>
      <span className="progress-number">{stage}/10</span>
    </div>
  )
}
