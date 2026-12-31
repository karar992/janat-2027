import { Confetti } from '../../components/Magic'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import StageFrame from '../../components/StageFrame'

const symbols = ['♥', '🌹', '⭐', '🎁', '♥', '🌹', '⭐', '🎁']

export default function MemoryStage({ onNext }: { onNext: () => void }) {
  const [cards, setCards] = useState(() => symbols.map((symbol, i) => ({ id: i, symbol, open: false, matched: false })).sort(() => Math.random() - .5))
  const [picked, setPicked] = useState<number[]>([])
  const [attempts, setAttempts] = useState(0)
  const [locked, setLocked] = useState(false)
  const matchedCount = cards.filter(c => c.matched).length

  useEffect(() => {
    if (picked.length !== 2) return
    setLocked(true); setAttempts(a => a + 1)
    const [a, b] = picked
    const cardA = cards.find(c => c.id === a)!; const cardB = cards.find(c => c.id === b)!
    const timer = window.setTimeout(() => {
      if (cardA.symbol === cardB.symbol) setCards(v => v.map(c => c.id === a || c.id === b ? { ...c, matched: true, open: true } : c))
      else setCards(v => v.map(c => c.id === a || c.id === b ? { ...c, open: false } : c))
      setPicked([]); setLocked(false)
    }, 650)
    return () => clearTimeout(timer)
  }, [picked])

  const click = (id: number) => {
    if (locked || picked.includes(id) || cards.find(c => c.id === id)?.matched) return
    setCards(v => v.map(c => c.id === id ? { ...c, open: true } : c))
    setPicked(v => [...v, id])
  }

  return (
    <StageFrame>
      <div className="memory-wrap">
        <div className="stage-heading"><p className="stage-kicker">لعبة الذاكرة</p><h1>لگي الكروت المتشابهة</h1></div>
        <div className="memory-score">المحاولات: <strong>{attempts}</strong></div>
        <div className="memory-grid">{cards.map(card => <motion.button key={card.id} className={`memory-card ${card.open || card.matched ? 'open' : ''}`} onClick={() => click(card.id)} whileTap={{ scale: .92 }}><span className="card-back">✦</span><span className="card-face">{card.symbol}</span></motion.button>)}</div>
        {matchedCount === 8 && <motion.div className="memory-success" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}><Confetti /><p>ذاكرة جنات خرافية! ولا كارت گدر يهرب منج 😂✨</p><button className="primary-button" onClick={onNext}>نلف عجلة الحظ 🎡</button></motion.div>}
      </div>
    </StageFrame>
  )
}
