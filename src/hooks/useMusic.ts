import { useEffect, useRef, useState } from 'react'

declare global {
  interface Window {
    YT?: any
    onYouTubeIframeAPIReady?: () => void
  }
}

export function useMusic() {
  const playerRef = useRef<any>(null)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(45)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const create = () => {
      if (!document.getElementById('yt-player') || playerRef.current) return
      playerRef.current = new window.YT.Player('yt-player', {
        height: '120',
        width: '200',
        videoId: '6eRqQImINlU',
        playerVars: { autoplay: 0, controls: 1, modestbranding: 1, rel: 0 },
        events: {
          onReady: (e: any) => { e.target.setVolume(volume); setReady(true) },
          onStateChange: (e: any) => setPlaying(e.data === 1),
        },
      })
    }
    if (window.YT?.Player) create()
    else {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(tag)
      window.onYouTubeIframeAPIReady = create
    }
  }, [])

  const play = () => {
    if (ready && playerRef.current) playerRef.current.playVideo()
  }
  const toggle = () => {
    if (!ready || !playerRef.current) return
    playing ? playerRef.current.pauseVideo() : playerRef.current.playVideo()
  }
  const changeVolume = (value: number) => {
    setVolume(value)
    setMuted(value === 0)
    playerRef.current?.setVolume(value)
  }
  const toggleMute = () => {
    if (!playerRef.current) return
    if (muted) { playerRef.current.unMute(); setMuted(false) } else { playerRef.current.mute(); setMuted(true) }
  }
  return { ready, playing, volume, muted, play, toggle, changeVolume, toggleMute }
}
