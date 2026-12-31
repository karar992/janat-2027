import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

type Props = {
  playing: boolean
  volume: number
  muted: boolean
  onToggle: () => void
  onVolume: (value: number) => void
  onMute: () => void
}

export default function MusicPlayer({ playing, volume, muted, onToggle, onVolume, onMute }: Props) {
  return (
    <div className="music-player">
      <div id="yt-player" aria-hidden="true" />
      <button className="icon-button" onClick={onToggle} aria-label={playing ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}>
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
      <button className="icon-button" onClick={onMute} aria-label="كتم الصوت">
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
      <input aria-label="مستوى الصوت" className="volume-slider" type="range" min="0" max="100" value={volume} onChange={e => onVolume(Number(e.target.value))} />
    </div>
  )
}
