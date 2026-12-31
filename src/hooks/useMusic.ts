import { useEffect, useRef, useState } from 'react'

type YouTubePlayer = {
  playVideo: () => void
  pauseVideo: () => void
  setVolume: (volume: number) => void
  mute: () => void
  unMute: () => void
}

type PlayerOptions = {
  height: string
  width: string
  videoId: string
  playerVars: Record<string, number>
  events: {
    onReady: (event: { target: YouTubePlayer }) => void
    onStateChange: (event: { data: number }) => void
    onAutoplayBlocked: () => void
    onError: (event: { data: number }) => void
  }
}

declare global {
  interface Window {
    YT?: {
      Player: new (elementId: string, options: PlayerOptions) => YouTubePlayer
      PlayerState: { PLAYING: number }
    }
    onYouTubeIframeAPIReady?: () => void
  }
}

const SONG_URL = 'https://youtu.be/6eRqQImINlU?si=E-nsMmIdEE9Nksz_'

export function useMusic() {
  const playerRef = useRef<YouTubePlayer | null>(null)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(45)
  const [muted, setMuted] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    let active = true
    const createPlayer = () => {
      const YT = window.YT
      if (!active || !YT?.Player || !document.getElementById('yt-player') || playerRef.current) return

      playerRef.current = new YT.Player('yt-player', {
        height: '200',
        width: '200',
        videoId: '6eRqQImINlU',
        playerVars: { autoplay: 0, controls: 1, playsinline: 1, modestbranding: 1, rel: 0 },
        events: {
          onReady: (event: { target: YouTubePlayer }) => {
            if (!active) return
            event.target.setVolume(volume)
            setReady(true)
            setStatus('')
          },
          onStateChange: (event: { data: number }) => {
            if (active) setPlaying(event.data === YT.PlayerState.PLAYING)
          },
          onAutoplayBlocked: () => {
            if (active) setStatus('المتصفح يحتاج لمسة منج حتى يشغّل الأغنية.')
          },
          onError: (event: { data: number }) => {
            if (!active) return
            const message = event.data === 101 || event.data === 150
              ? 'الفيديو ما يسمح بتشغيله داخل الموقع. افتحيه مباشرة على يوتيوب.'
              : 'تعذر تحميل مشغل يوتيوب. جرّبي فتح الأغنية مباشرة.'
            setStatus(message)
          },
        },
      })
    }

    if (window.YT?.Player) {
      createPlayer()
    } else {
      let script = document.querySelector<HTMLScriptElement>('script[data-janat-youtube]')
      if (!script) {
        script = document.createElement('script')
        script.src = 'https://www.youtube.com/iframe_api'
        script.dataset.janatYoutube = 'true'
        document.head.appendChild(script)
      }
      script.onerror = () => {
        if (active) setStatus('ما كدرنا نتصل بيوتيوب. افتحي الأغنية من الرابط أدناه.')
      }
      const previousCallback = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        previousCallback?.()
        createPlayer()
      }
    }

    return () => { active = false }
  }, [])

  const play = () => {
    if (!playerRef.current) {
      setStatus(ready ? 'المشغل دا يتهيأ، جربي بعد لحظة.' : 'المشغل دا يحمّل، انتظري شوي أو افتحي الأغنية على يوتيوب.')
      return
    }
    setStatus('')
    playerRef.current.playVideo()
  }

  const toggle = () => {
    if (!playerRef.current) {
      setStatus('المشغل دا يحمّل، انتظري شوي أو افتحي الأغنية على يوتيوب.')
      return
    }
    setStatus('')
    if (playing) playerRef.current.pauseVideo()
    else playerRef.current.playVideo()
  }

  const changeVolume = (value: number) => {
    setVolume(value)
    setMuted(value === 0)
    playerRef.current?.setVolume(value)
  }

  const toggleMute = () => {
    if (!playerRef.current) return
    if (muted) {
      playerRef.current.unMute()
      setMuted(false)
    } else {
      playerRef.current.mute()
      setMuted(true)
    }
  }

  return { ready, playing, volume, muted, status, songUrl: SONG_URL, play, toggle, changeVolume, toggleMute }
}
