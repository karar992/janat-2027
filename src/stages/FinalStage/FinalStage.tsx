import { Confetti } from '../../components/Magic'
import { useEffect, useRef } from 'react'
import StageFrame from '../../components/StageFrame'

export default function FinalStage({ onReplay }: { onReplay: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return
    const ctx = canvas.getContext('2d'); if (!ctx) return
    canvas.width = innerWidth; canvas.height = innerHeight
    let particles: { x:number;y:number;vx:number;vy:number;a:number;c:string }[] = []
    const colors = ['#fff1ae','#e8a1c8','#cbb5ff','#ffffff']
    const add = (x=Math.random()*canvas.width, y=Math.random()*canvas.height*.55) => { for(let i=0;i<18;i++){const a=Math.random()*Math.PI*2,s=Math.random()*3+1;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,a:1,c:colors[i%colors.length]})} }
    const id = window.setInterval(() => add(), 900)
    const tap = (e: PointerEvent) => add(e.clientX, e.clientY)
    addEventListener('pointerdown', tap)
    let raf = 0
    const draw = () => { ctx.clearRect(0,0,canvas.width,canvas.height); particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.a-=.008;ctx.globalAlpha=Math.max(p.a,0);ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,1.7,0,Math.PI*2);ctx.fill()});particles=particles.filter(p=>p.a>0);raf=requestAnimationFrame(draw)}
    draw()
    return () => { clearInterval(id); cancelAnimationFrame(raf); removeEventListener('pointerdown', tap) }
  }, [])

  const downloadCard = () => {
    const canvas = document.createElement('canvas'); canvas.width = 1200; canvas.height = 1200
    const ctx = canvas.getContext('2d')!
    const gradient = ctx.createLinearGradient(0,0,1200,1200); gradient.addColorStop(0,'#160a2d');gradient.addColorStop(.55,'#52366f');gradient.addColorStop(1,'#b77e9d')
    ctx.fillStyle=gradient;ctx.fillRect(0,0,1200,1200)
    ctx.fillStyle='#f9d8e8';ctx.font='700 78px Arial';ctx.textAlign='center';ctx.fillText('JANAT',600,300)
    ctx.fillStyle='#fff';ctx.font='700 150px Arial';ctx.fillText('2027',600,520)
    ctx.fillStyle='#f4d9a0';ctx.font='700 58px Arial';ctx.fillText('Happy New Year',600,650)
    ctx.fillStyle='#fff';ctx.font='42px Arial';ctx.fillText('كل عام وإنتِ بخير يا جنات ❤️',600,760)
    for(let i=0;i<55;i++){ctx.globalAlpha=(i%5)/5+.2;ctx.fillStyle=i%2?'#fff':'#f6d89a';ctx.beginPath();ctx.arc((i*137)%1200,(i*83)%1200,3+(i%4),0,Math.PI*2);ctx.fill()}
    ctx.globalAlpha=1;ctx.fillStyle='#ffdbe9';ctx.fillText('صنع بحب من كرار ❤️',600,1080)
    const link=document.createElement('a');link.download='JANAT-2027-Happy-New-Year.png';link.href=canvas.toDataURL('image/png');link.click()
  }
  return (
    <StageFrame>
      <canvas ref={canvasRef} className="fireworks-canvas" />
      <div className="final-celebration">
        <p className="hello-2027">HELLO 2027</p>
        <h1>كل عام وإنتِ بخير يا جنات ❤️</h1>
        <Confetti /><p>المسي الشاشة وطلعي ألعاب نارية 🎆</p>
        <p className="final-copy">سنة جديدة، فرص جديدة، أحلام جديدة، وأمنيات أتمنى تتحقق كلها إلج.</p>
        <p className="final-message">أتمنى تكون 2027 من أجمل السنوات بحياتج.<br />سنة تضحكين بيها أكثر، تنجحين أكثر، وتفرحين بأشياء كنتِ تنتظرينها من زمان.<br /><strong>كل سنة وإنتِ بخير يا جنات.</strong></p>
        <p className="happy">Happy New Year 2027 ❤️</p>
        <div className="final-actions"><button className="secondary-button" onClick={onReplay}>إعادة مشاهدة الرحلة</button><button className="primary-button" onClick={downloadCard}>خلي هاي اللحظة ذكرى 📸</button></div>
      </div>
    </StageFrame>
  )
}
