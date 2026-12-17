(() => {
 const button=document.querySelector('#motion')
 const canvas=document.querySelector('#particles'),ctx=canvas.getContext('2d')
 if(!ctx)return
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const key='kotov-series-motion'
 let choice=null
 try{choice=localStorage.getItem(key)}catch{}
 const letters=Array.from('01СэпБлЯЖ27ИФА89НП3&{}[]()+=<>;#%?')
 let w,h,flakes=[],frame=0,last=0,active=false
 const random=(min,max)=>min+Math.random()*(max-min)
 function resize(){
  w=window.innerWidth
  h=window.innerHeight
  const scale=Math.min(window.devicePixelRatio||1,1.6)
  canvas.width=Math.round(w*scale)
  canvas.height=Math.round(h*scale)
  ctx.setTransform(scale,0,0,scale,0,0)
  const count=Math.min(178,Math.max(38,Math.floor(w*h/8300)))
  flakes=Array.from({length:count},()=>{
   const angle=random(0,Math.PI*2),v=random(5,21)
   return {
    x:random(0,w),y:random(0,h),dx:Math.cos(angle)*v,dy:Math.sin(angle)*v+6,
    phase:random(0,6.28),speed:random(.25,.9),size:Math.round(random(10,18)),
    color:Math.random()<.62?'#52ffe3':'#c298ff',opacity:random(.16,.42),
    char:letters[Math.floor(random(0,letters.length))]
   }
  })
 }
 function draw(now){
  frame=requestAnimationFrame(draw)
  if(now-last<40)return
  const dt=Math.min((now-last)/1000,.08)
  last=now
  ctx.clearRect(0,0,w,h)
  for(const f of flakes){
   const phase=f.phase+f.speed*now/1000
   f.x=(f.x+(f.dx+Math.sin(phase)*8)*dt+w+42)%(w+42)
   f.y=(f.y+(f.dy+Math.cos(phase*1.4)*8)*dt+h+42)%(h+42)
   ctx.fillStyle=f.color
   ctx.globalAlpha=f.opacity*(.8+.2*Math.sin(phase))
   ctx.font='500 '+f.size+'px Consolas,monospace'
   ctx.fillText(f.char,f.x-21,f.y-21)
  }
 }
 function sync(){
  active=choice===null?!reduce.matches:choice==='on'
  document.querySelector('#aura').classList.toggle('still',!active)
  button.setAttribute('aria-pressed',String(active))
  const action=active?'Выключить анимацию':'Включить анимацию'
  button.title=action
  button.setAttribute('aria-label',action)
  button.querySelector('span').textContent=action
  cancelAnimationFrame(frame)
  ctx.clearRect(0,0,w,h)
  if(active&&!document.hidden){last=0;frame=requestAnimationFrame(draw)}
 }
 button.hidden=false
 button.onclick=()=>{
  choice=active?'off':'on'
  try{localStorage.setItem(key,choice)}catch{}
  sync()
 }
 window.addEventListener('resize',resize)
 document.addEventListener('visibilitychange',sync)
 reduce.addEventListener('change',sync)
 resize()
 sync()
})()
