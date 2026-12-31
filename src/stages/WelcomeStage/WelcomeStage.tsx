import StageFrame from '../../components/StageFrame'
import { Sparkles } from 'lucide-react'

export default function WelcomeStage({ onNext }: { onNext: () => void }) {
  return (
    <StageFrame>
      <div className="glass-card welcome-card">
        <div className="stage-kicker"><Sparkles size={15} /> بداية الرحلة</div>
        <h1>جناتتت! وصلتي أخيراً 😂❤️</h1>
        <p className="story-text">قبل لا تبدي السنة الجديدة، قررت أسويلج مكان صغير بيه شوية مفاجآت وألعاب ورسائل.
        <br /><br />بس انتبهي، مو كلشي راح ينكشف من البداية...<br />كل مرحلة بيها شي جديد، وكل ما تتقدمين راح تكتشفين مفاجأة ثانية.</p>
        <p className="ready-line">مستعدة نبدأ رحلتنا؟</p>
        <button className="primary-button" onClick={onNext}>يلااا نبدأ 🎆</button>
      </div>
    </StageFrame>
  )
}
