import { ChevronDown, ChevronUp, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useState } from 'react'

type Props = {
  compact: boolean
  ready: boolean
  playing: boolean
  volume: number
  muted: boolean
  status: string
  songUrl: string
  onToggle: () => void
  onVolume: (value: number) => void
  onMute: () => void
}

export default function MusicPlayer({ compact, ready, playing, volume, muted, status, songUrl, onToggle, onVolume, onMute }: Props) {
  const [collapsed, setCollapsed] = useState(false)
  useEffect(() => {
    if (!compact) setCollapsed(false)
    else if (ready || status) setCollapsed(true)
  }, [compact, ready, status])

  return (
    <aside className={`music-player ${collapsed ? 'is-compact' : ''}`} aria-label="مشغل موسيقى JANAT 2027">
      <div className="music-player-heading">
        <span className="music-orbit" aria-hidden="true">♫</span>
        <div><strong>أغنية الرحلة</strong><small>شغّليها وخليها ويّاج ✨</small></div>
        <button className="music-collapse" onClick={() => setCollapsed(value => !value)} aria-label={collapsed ? 'إظهار مشغل الفيديو' : 'تصغير مشغل الفيديو'}>
          {collapsed ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
        </button>
      </div>
      <div id="yt-player" className="youtube-player-frame" title="مشغل YouTube للأغنية" />
      <div className="music-controls">
        <button className="icon-button" onClick={onToggle} aria-label={playing ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}>
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button className="icon-button" onClick={onMute} aria-label={muted ? 'إلغاء كتم الصوت' : 'كتم الصوت'}>
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <input aria-label="مستوى الصوت" className="volume-slider" type="range" min="0" max="100" value={volume} onChange={e => onVolume(Number(e.target.value))} />
      </div>
      {status && <p className="music-status" role="status">{status}</p>}
      {collapsed && <button className="music-expand" onClick={() => setCollapsed(false)}>عرض الفيديو</button>}
      <a className="youtube-fallback" href={songUrl} target="_blank" rel="noreferrer">فتح الأغنية على يوتيوب ↗</a>
    </aside>
  )
}
