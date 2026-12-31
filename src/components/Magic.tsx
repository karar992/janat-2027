import { useEffect } from 'react'

const icons = ['💗', '✨', '🌸', '💫']
function spawn(x: number, y: number, cls: string) {
  const el = document.createElement('i')
  el.className = cls
  el.textContent = icons[Math.floor(Math.random() * 4)]
  el.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.random() * 120 - 60}px;--dy:${-20 - Math.random() * 90}px;animation-delay:${cls === 'rain' ? Math.random() : 0}s`
  el.onanimationend = () => el.remove()
  document.body.appendChild(el)
}

export function Confetti() {
  useEffect(() => { for (let i = 0; i < 40; i++) spawn(Math.random() * innerWidth, -30, 'rain') }, [])
  return null
}

export default function Magic() {
  useEffect(() => {
    const tap = (e: PointerEvent) => { for (let i = 0; i < 5; i++) spawn(e.clientX, e.clientY, 'spark') }
    addEventListener('pointerdown', tap)
    return () => removeEventListener('pointerdown', tap)
  }, [])
  return <p className="signature">صنع بحب من كرار ❤️</p>
}
