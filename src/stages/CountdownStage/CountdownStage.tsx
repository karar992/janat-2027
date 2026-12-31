import { Confetti } from '../../components/Magic'
import { useEffect, useState } from 'react'
import StageFrame from '../../components/StageFrame'

function getDiff() {
  const now = Date.now()
  const target = Date.UTC(2026, 11, 31, 21, 0, 0)
  const diff = Math.max(0, target - now)
  return { days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, minutes: Math.floor(diff / 60000) % 60, seconds: Math.floor(diff / 1000) % 60, arrived: diff === 0 }
}

export default function CountdownStage({ onNext }: { onNext: () => void }) {
  const [time, setTime] = useState(getDiff)
  useEffect(() => { const id = window.setInterval(() => setTime(getDiff()), 1000); return () => clearInterval(id) }, [])
  const cells = [['days', time.days], ['hours', time.hours], ['minutes', time.minutes], ['seconds', time.seconds]] as const
  return (
    <StageFrame>
      <div className="countdown-wrap">
        {time.arrived && <Confetti />}
        {time.arrived ? <h1 className="arrived">وصلنا لـ 2027!<br />سنة جديدة سعيدة يا جنات ❤️</h1> :
          <>
            <p className="stage-kicker">حسب توقيت العراق</p>
            <h1>لحظة بداية 2027</h1>
            <div className="countdown-grid">
              {cells.map(([label, value]) => <div className="time-card" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label === 'days' ? 'يوم' : label === 'hours' ? 'ساعة' : label === 'minutes' ? 'دقيقة' : 'ثانية'}</span></div>)}
            </div>
          </>}
        <button className="primary-button" onClick={onNext}>خل نشوف المفاجأة الجاية ✨</button>
      </div>
    </StageFrame>
  )
}
