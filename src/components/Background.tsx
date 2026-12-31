import { useMemo } from 'react'

export default function Background({ hearts = false, fireworks = false }: { hearts?: boolean; fireworks?: boolean }) {
  const stars = useMemo(() => Array.from({ length: 45 }, (_, i) => ({
    id: i, left: (i * 37) % 100, top: (i * 61) % 100, delay: (i % 9) * .35, size: 1 + (i % 3)
  })), [])
  return (
    <div className="space-background" aria-hidden="true">
      <div className="moon" />
      {stars.map(s => <i key={s.id} className="star" style={{ left: `${s.left}%`, top: `${s.top}%`, animationDelay: `${s.delay}s`, width: s.size, height: s.size }} />)}
      {hearts && Array.from({ length: 12 }).map((_, i) => <i key={i} className="floating-heart" style={{ left: `${(i * 29 + 7) % 100}%`, animationDelay: `${i * .7}s` }}>♥</i>)}
      {fireworks && Array.from({ length: 5 }).map((_, i) => <i key={i} className="firework" style={{ left: `${12 + i * 19}%`, top: `${18 + (i % 3) * 12}%`, animationDelay: `${i * .8}s` }} />)}
    </div>
  )
}
