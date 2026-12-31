import { Confetti } from '../../components/Magic'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import StageFrame from '../../components/StageFrame'

const slices = [
  'أمنية حلوة', 'مفاجأة', 'رسالة خاصة', 'تحدي ضحك', 'هدية افتراضية', 'حظج حلو اليوم'
]
const messages = [
  'أمنية حلوة: يرجعلج كل شي حلو اشتاقيتي إله.',
  'مفاجأة: خبر حلو راح يوصلج بهالسنة وإنتِ ما متوقعة.',
  'رسالة خاصة: وجودج بالدنيا يثبت إن الهواية أشياء تستاهل.',
  'تحدي ضحك: سوي أغرب وجه عندج وخلي كرار يحكم 😄',
  'هدية افتراضية: سوار ذهبي لطيف يحميج من أيام التعب.',
  'حظج حلو اليوم: أي شي ضايقج راح يخلص بطريقة حلوة.',
]

export default function WheelStage({ onNext }: { onNext: () => void }) {
  const [rotation, setRotation] = useState(0)
  const [spins, setSpins] = useState(0)
  const [result, setResult] = useState<number | null>(null)
  const [spinning, setSpinning] = useState(false)

  const spin = () => {
    if (spinning || spins >= 3) return
    setSpinning(true); setResult(null)
    const index = Math.floor(Math.random() * 6)
    const nextRotation = rotation - (rotation % 360) + 1800 + 330 - index * 60
    setRotation(nextRotation)
    window.setTimeout(() => { setResult(index); setSpins(v => v + 1); setSpinning(false) }, 4200)
  }
  return (
    <StageFrame>
      <div className="wheel-wrap">
        <div className="stage-heading"><p className="stage-kicker">عجلة الحظ</p><h1>دوريها وشوفي نصيبج</h1></div>
        <div className="wheel-area">
          <span className="wheel-pointer">◆</span>
          <motion.div className="luck-wheel" animate={{ rotate: rotation }} transition={{ duration: 4.2, ease: [0.12, 0.75, 0.12, 1] }}>
            {slices.map((_, i) => <span key={i} className="wheel-label" style={{ transform: `rotate(${i * 60 + 30}deg)` }}>{['🌟','🎁','💌','😂','💍','🍀'][i]}</span>)}
          </motion.div>
        </div>
        <p className="spins-left">الدورات المتبقية: {3 - spins}</p>
        <button className="primary-button" onClick={spin} disabled={spinning || spins >= 3}>{spinning ? 'العجلة تدور…' : spins >= 3 ? 'اكتمل النصيب' : 'لفّي العجلة 🎡'}</button>
        <AnimatePresence>{result !== null && <motion.div className="wheel-result" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><strong>{slices[result]}</strong><p>{messages[result]}</p></motion.div>}</AnimatePresence>
        {spins >= 3 && <Confetti />}
        {spins >= 3 && <button className="secondary-button" onClick={onNext}>نجوم الأماني تنتظرج ✨</button>}
      </div>
    </StageFrame>
  )
}
