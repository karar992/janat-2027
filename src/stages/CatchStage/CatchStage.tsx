import { useEffect, useState } from 'react'
import StageFrame from '../../components/StageFrame'
import { Confetti } from '../../components/Magic'

const GOAL = 12
export default function CatchStage({ onNext }: { onNext: () => void }) {
  const [score, setScore] = useState(0)
  const [items, setItems] = useState<{ id: number; x: number }[]>([])
  const done = score >= GOAL
  useEffect(() => {
    if (done) return
    const timer = window.setInterval(() => setItems(v => [...v.slice(-9), { id: Date.now(), x: Math.random() * 80 }]), 550)
    return () => clearInterval(timer)
  }, [done])
  const grab = (id: number) => { navigator.vibrate?.(30); setItems(v => v.filter(i => i.id !== id)); setScore(s => s + 1) }
  return (
    <StageFrame>
      <div className="catch-wrap">
        <p className="stage-kicker">لعبة سريعة</p>
        <h1>{done ? 'جمعتيهن كلهن! 🥹' : `صيدي القلوب ${score}/${GOAL}`}</h1>
        <div className="catch-area">{!done && items.map(i => <button key={i.id} style={{ left: `${i.x}%` }} onPointerDown={() => grab(i.id)}>💖</button>)}</div>
        {done && <><Confetti /><button className="primary-button" onClick={onNext}>نفتح الصناديق 🎁</button></>}
      </div>
    </StageFrame>
  )
}
