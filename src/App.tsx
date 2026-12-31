import { useState, type ReactNode, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Background from './components/Background'
import ProgressBar from './components/ProgressBar/ProgressBar'
import MusicPlayer from './components/MusicPlayer/MusicPlayer'
import WelcomeStage from './stages/WelcomeStage/WelcomeStage'
import CountdownStage from './stages/CountdownStage/CountdownStage'
import GiftsStage from './stages/GiftsStage/GiftsStage'
import QuizStage from './stages/QuizStage/QuizStage'
import GiftSelectionStage from './stages/GiftSelectionStage/GiftSelectionStage'
import MemoryStage from './stages/MemoryStage/MemoryStage'
import WheelStage from './stages/WheelStage/WheelStage'
import WishesStage from './stages/WishesStage/WishesStage'
import SecretMessageStage from './stages/SecretMessageStage/SecretMessageStage'
import FinalStage from './stages/FinalStage/FinalStage'
import { useProgress } from './hooks/useProgress'
import { useMusic } from './hooks/useMusic'
import Magic from './components/Magic'
import CatchStage from './stages/CatchStage/CatchStage'
import './App.css'

const wrongMessages = [
  'هسه هالسؤال بسيط، بس إنتِ زدتينا تعقيد 😄',
  'لا يعني، لا بعد تلعبين بسؤال ميلادج؟ 😂',
  'الرمز مو صح… بس حظج الحلو مستمر!',
  'قريبة! بس الإبهار يحتاج الرمز الصح ✨',
]

function Login({ onSuccess, onMusicStart }: { onSuccess: () => void; onMusicStart: () => void }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [opening, setOpening] = useState(false)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const normalized = code.trim().replace(/[^\d]/g, '')
    if (normalized === '266') {
      setError('')
      setOpening(true)
      onMusicStart()
      window.setTimeout(onSuccess, 2100)
    } else setError(wrongMessages[Math.floor(Math.random() * wrongMessages.length)])
  }
  return (
    <main className={`login-screen ${opening ? 'opening' : ''}`}>
      <Background hearts />
      <motion.div className="login-card" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
        <div className="moon-mark">✦</div>
        <h1>أكو مفاجأة تنتظرج يا جنات...</h1>
        <p>بس قبل لا تدخلين، عندي سؤال صغير...</p>
        <h2>شنو تاريخ ميلادج؟ ❤️</h2>
        <form onSubmit={submit}>
          <input value={code} onChange={e => setCode(e.target.value)} inputMode="numeric" placeholder="يوم / شهر" aria-label="رمز الدخول" />
          <button className="primary-button" type="submit">افتحي باب المفاجأة ✨</button>
        </form>
        {error && <motion.p className="wrong-message" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{error}</motion.p>}
      </motion.div>
      {opening && <div className="magic-door"><div className="door-light"><span>2027</span></div>{Array.from({ length: 28 }).map((_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${i * .025}s` }} />)}</div>}
    </main>
  )
}

function App() {
  const { state, setUnlocked, setStage, reset } = useProgress()
  const music = useMusic()
  const next = () => setStage(Math.min(state.stage + 1, 11))
  const back = () => setStage(Math.max(state.stage - 1, 1))
  const onUnlocked = () => { setUnlocked(true); setStage(state.stage || 1) }
  const replay = () => { reset(); window.setTimeout(() => setStage(1), 30) }

  const stageIndex = state.stage || 1
  const stageViews: Record<number, ReactNode> = {
    1: <WelcomeStage onNext={next} />,
    2: <CountdownStage onNext={next} />,
    3: <CatchStage onNext={next} />,
    4: <GiftsStage onNext={next} />,
    5: <QuizStage onNext={next} />,
    6: <GiftSelectionStage onNext={next} />,
    7: <MemoryStage onNext={next} />,
    8: <WheelStage onNext={next} />,
    9: <WishesStage onNext={next} />,
    10: <SecretMessageStage onNext={next} />,
    11: <FinalStage onReplay={replay} />,
  }

  return (
    <div className="experience">
      <Magic />
      <Background hearts={state.unlocked && stageIndex !== 11} fireworks={state.unlocked && (stageIndex === 2 || stageIndex === 11)} />
      {state.unlocked ? (
        <>
          <ProgressBar stage={stageIndex} onBack={back} />
          <AnimatePresence mode="wait"><motion.div key={stageIndex} className="stage-shell">{stageViews[stageIndex]}</motion.div></AnimatePresence>
        </>
      ) : <Login onSuccess={onUnlocked} onMusicStart={music.play} />}
      <MusicPlayer compact={state.unlocked} ready={music.ready} playing={music.playing} volume={music.volume} muted={music.muted} status={music.status} songUrl={music.songUrl} onToggle={music.toggle} onVolume={music.changeVolume} onMute={music.toggleMute} />
    </div>
  )
}

export default App
