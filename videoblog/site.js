const find=s=>document.querySelector(s), each=(s,f)=>document.querySelectorAll(s).forEach(f)
if(window.top!==window)document.addEventListener('click',e=>{
 const link=e.target.closest('a[href]')
 if(link?.protocol==='https:'){link.target='_blank';link.rel='noopener noreferrer'}
})
const store=(k,val)=>{try{localStorage.setItem('kotov-blog-'+k, JSON.stringify({val,until:Date.now()+180*86400000}))}catch{}}
function read(k){try{const x=JSON.parse(localStorage.getItem('kotov-blog-'+k));if(x?.until>Date.now())return x.val;localStorage.removeItem('kotov-blog-'+k)}catch{}}
const systemDark=matchMedia('(prefers-color-scheme: dark)')
const tone=find('.tone'), toggle=find('#theme'), palette=find('#palette')
const choices=[...palette.querySelectorAll('button')]
let mode=read('theme')||'dark', timer
function paint(){
 const active=choices.find(b=>b.dataset.choice===mode)||choices[2]
 document.documentElement.classList.toggle('light',mode==='light'||mode==='system'&&!systemDark.matches)
 for(const b of choices)b.setAttribute('aria-pressed',String(b===active))
 toggle.replaceChildren(active.querySelector('svg').cloneNode(true))
 toggle.setAttribute('aria-label','Тема сайта. Сейчас '+active.textContent.toLowerCase())
}
function showTone(open){
 clearTimeout(timer)
 palette.hidden=!open
 toggle.setAttribute('aria-expanded',String(open))
}
tone.onpointerenter=e=>{if(e.pointerType==='mouse')showTone(true)}
tone.onpointerleave=()=>{if(!palette.contains(document.activeElement))timer=setTimeout(()=>showTone(false),180)}
toggle.onclick=e=>showTone(e.pointerType==='mouse'||palette.hidden)
toggle.onkeydown=e=>{
 if(e.key==='ArrowDown'){e.preventDefault();showTone(true);palette.querySelector('[aria-pressed=true]').focus()}
}
tone.onfocusout=e=>{if(!tone.contains(e.relatedTarget))showTone(false)}
for(const b of choices)b.onclick=()=>{
 mode=b.dataset.choice;store('theme',mode);paint();toggle.focus({preventScroll:true});showTone(false)
}
document.addEventListener('pointerdown',e=>{if(!tone.contains(e.target))showTone(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!palette.hidden){toggle.focus();showTone(false)}})
systemDark.addEventListener('change',paint)
paint()

find('#burger').onclick=()=>find('#burger').setAttribute('aria-expanded',find('#menu').classList.toggle('open'))
find('#menu').onclick=()=>{find('#menu').classList.remove('open');find('#burger').setAttribute('aria-expanded','false')}
function consent(open){
 find('#cookies').hidden=!open
 document.body.classList.toggle('choosing',open)
 each('[data-accept]',b=>b.setAttribute('aria-pressed',String(read('analytics')===b.dataset.accept)))
}
// Разрешение из локального макета или другого поддомена не используется.
const counterId=110165700
let metricTag,metricTimer,started=false
function syncConsent(){
 clearTimeout(metricTimer)
 const value=read('analytics')
 consent(!value)
 if(location.origin!=='https://kotov.top')return
 if(value!=='yes'){
  window['disableYaCounter'+counterId]=true
  if(started)window.ym?.(counterId,'destruct')
  started=false
  return
 }
 window['disableYaCounter'+counterId]=false
 metricTimer=setTimeout(syncConsent,3600000)
 if(!metricTag){
  window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)}
  window.ym.l=Date.now()
  metricTag=document.createElement('script')
  metricTag.async=true
  metricTag.referrerPolicy='no-referrer'
  metricTag.src='https://mc.yandex.ru/metrika/tag.js?id='+counterId
  metricTag.onload=()=>{metricTag.dataset.loaded='true';syncConsent()}
  metricTag.onerror=()=>{metricTag.remove();metricTag=null}
  document.head.append(metricTag)
 }else if(!started&&metricTag.dataset.loaded&&typeof window.ym==='function'){
  window.ym(counterId,'init',{webvisor:false,clickmap:false,trackLinks:false,accurateTrackBounce:false,disableYtm:true,ecommerce:false,sendTitle:false})
  started=true
 }
}
syncConsent()
window.addEventListener('storage',e=>{if(e.key===null||e.key==='kotov-blog-analytics')syncConsent()})
window.addEventListener('pageshow',e=>{if(e.persisted)syncConsent()})
find('#options').onclick=()=>{consent(true);find('[data-accept]').focus({preventScroll:true})}
each('[data-accept]',b=>b.onclick=()=>{store('analytics',b.dataset.accept);syncConsent();consent(false)})
each('dialog',d=>{const close=document.createElement('button');close.textContent='×';close.className='close';close.setAttribute('aria-label','Закрыть');close.onclick=()=>d.close();d.prepend(close);d.onclick=e=>{if(e.target===d && (e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom))d.close()}})
each('[data-open]',b=>b.onclick=()=>document.getElementById(b.dataset.open).showModal())
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
function fill(id,key){
 const rail=find('#'+id)
 rail.classList.toggle('vertical',key==='vertical')
 rail.innerHTML=db[key].map(v=>{
 const url=v.vk?'https://vkvideo.ru/video-'+v.id:v.kind==='shorts'?'https://www.youtube.com/shorts/'+v.id:'https://www.youtube.com/watch?v='+v.id
 const caption=v.channel|| (v.kind==='streams'?'Запись эфира':v.kind==='shorts'?'YouTube Shorts':'Видео')
 return '<article><a href="'+url+'"><div class="cover"><img src="img/'+(v.thumb||v.id+'.jpg')+'" alt="" loading="lazy">'+(v.dur?'<time>'+v.dur+'</time>':'')+'</div><h3>'+esc(v.title)+'</h3></a><div class="sub">'+esc(caption)+(v.page?' · <a href="'+v.page+'">К сериалу →</a>':'')+'</div></article>'
 }).join('')
 if(location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname)){
  for(const a of rail.querySelectorAll('a[href="https://naparnik.kotov.top/"]'))a.href='naparnik.html'
 }
 if(id==='feed'){
  const more=document.createElement('a')
  more.className='continue cover'
  more.href='https://www.youtube.com/@top_1c'+(key==='wide'?'':'/shorts')
  more.innerHTML='<img alt="" src="img/youtube.svg"><span>'+(key==='wide'?'Больше видео<br>на YouTube ↗':'Все Shorts<br>на YouTube ↗')+'</span>' 
  rail.append(more)
 }
 rail.scrollTo({left:0,behavior:'instant'})
 if(id==='feed'){
  find('#all').href=rail.lastElementChild.href
  find('#all').textContent=key==='wide'?'На канал YouTube ↗':'Все Shorts ↗'
 }
 rail.update()
}
each('[data-row]',box=>{
 const rail=find('#'+box.dataset.row)
 box.innerHTML='<button aria-label="Назад">←</button><button aria-label="Вперёд">→</button>'
 const [prev,next]=box.children
 rail.update=()=>{prev.disabled=rail.scrollLeft<3;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-3}
 rail.onscroll=rail.update
 new ResizeObserver(rail.update).observe(rail)
 for(const [b,k] of [[prev,-1],[next,1]])b.onclick=()=>rail.scrollBy({left:k*(rail.children[1].offsetLeft-rail.children[0].offsetLeft)})
})
each('[data-mode]',button=>button.onclick=()=>{
 each('[data-mode]',b=>b.setAttribute('aria-pressed',String(b===button)))
 fill('feed',button.dataset.mode)
})
fill('feed','wide');fill('guest','guest')
find('#posts').update()
