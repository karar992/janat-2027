import { useEffect, useState } from 'react'

export type ProgressState = { unlocked: boolean; stage: number; completed: number[] }
const KEY = 'janat-2027-progress'

export function useProgress() {
  const [state, setState] = useState<ProgressState>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '') as ProgressState
    } catch {
      return { unlocked: false, stage: 0, completed: [] }
    }
  })

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(state)) }, [state])

  const setUnlocked = (unlocked: boolean) => setState(s => ({ ...s, unlocked }))
  const setStage = (stage: number) => setState(s => ({ ...s, stage, completed: s.completed.includes(stage) ? s.completed : [...s.completed, stage] }))
  const complete = (stage: number) => setState(s => ({ ...s, completed: s.completed.includes(stage) ? s.completed : [...s.completed, stage] }))
  const reset = () => setState({ unlocked: false, stage: 0, completed: [] })

  return { state, setUnlocked, setStage, complete, reset }
}
