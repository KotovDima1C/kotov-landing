const badges=[
 ['#99cfff','#405793','Серебро','<path d="M24 18h24v13c0 16-24 16-24 0zM24 21h-7v5q0 10 9 10m22-15h7v5q0 10-9 10M36 43v7m-9 2h18" /><path fill="#fff" stroke="none" d="M31 25q6-7 10 0q2 4-5 9h6v3H30v-3q10-8 7-9q-2-1-4 2z"/>'],
 ['#64efd0','#176456','Публикации','<path d="M35 49q-7-6-17-4V21q11-2 17 4q8-6 19-4v24q-10-2-19 4zM35 25v24M23 29l7 1m-7 6 7 1m11-7 7-1m-7 8 7-1"/>'],
 ['#ffdc59','#9c5311','Кепка','<path d="M19 36q0-15 15-17q14 0 16 16l9 6q-2 6-18 2l-8 3q-13-2-14-5zM19 36q14 3 31-1m-17 1q0-13 6-15M32 18h5"/><path fill="#fff8bd" stroke="none" d="m43 24 1 3 4 1-3 2 1 3-3-2-3 2 1-3-3-2 4-1z"/>'],
 ['#ffaa70','#954628','Бронза','<path d="m20 17 10 15h12l10-15H41l-5 8-5-8z"/><circle cx="36" cy="39" r="13"/><path fill="none" stroke="#fff1c3" d="M32 34q7-4 7 1q0 4-4 4q5 0 5 4q-1 4-8 2"/>'],
 ['#ffa3d3','#7c3676','Сцена','<path d="M22 31v2a14 14 0 0 0 28 0v-2M36 47v6m-7 0h14" fill="none" stroke="#ffdbf4"/><rect x="28" y="16" width="16" height="24" rx="8"/><path d="M28 24h5m-5 6h5m6-6h5m-5 6h5"/>'],
 ['#ffd45d','#ad5a19','Форма','<path d="m36 14 7 12 14 3-10 11 2 14-13-7-13 7 2-14-10-11 14-3z"/><path d="M32 30l-5 5 5 5m8-10 5 5-5 5" fill="none"/>'],
 ['#c7a3ff','#624291','Список','<path d="m36 14 7 12 14 3-10 11 2 14-13-7-13 7 2-14-10-11 14-3z"/><path d="M30 32h12m-12 6h12" fill="none"/>']
]
const medal=(n)=>{
 const [hi,lo,,icon]=badges[n]
 return '<svg viewBox="0 0 72 80" aria-hidden="true" style="--hi:'+hi+';--lo:'+lo+'">'+
 '<path fill="var(--lo)" stroke="#10191d" stroke-width="2" d="M16 46 9 76l13-5 7 8 7-25 7 25 7-8 13 5-7-30Z"/>'+
 '<path fill="var(--hi)" d="m21 55-5 15 4-2 5-14m26 1 5 15-4-2-5-14"/>'+
 '<path fill="var(--lo)" stroke="#10191d" stroke-width="2" d="M36 2 62 14 69 39 53 62 36 69 19 62 3 39 10 14Z"/>'+
 '<path fill="var(--hi)" d="M36 4 61 15 67 38 52 58l-16 7-16-7L5 38l6-23Z"/>'+
 '<path fill="#fff" opacity=".5" d="M36 4 61 15 36 9 11 15Z"/>'+
 '<circle cx="36" cy="34" r="25" fill="#111c24" stroke="var(--lo)" stroke-width="2"/>'+
 '<circle cx="36" cy="34" r="22" fill="var(--lo)" opacity=".42"/>'+
 '<g stroke="#09151a" stroke-width="2.2" fill="var(--hi)" stroke-linejoin="round" stroke-linecap="round">'+icon+'</g>'+
 '<path fill="#fff" d="m13 10 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></svg>'
}
const list=find('#medals'),reward=find('#reward')
// Все описания занимают одну ячейку. Её высоту задаёт самое длинное на текущей ширине.
const panels=db.awards.map((a,i)=>{
 const panel=document.createElement('div')
 panel.className='award-card'
 panel.style.setProperty('--metal',badges[i][0])
 panel.innerHTML=medal(i)+'<div><small>'+esc(a.year)+'　/　'+esc(a.venue)+'</small><h3>'+esc(a.title)+'</h3><p>'+esc(a.summary)+'</p><a href="'+esc(a.url)+'" target="_blank" rel="noopener noreferrer">'+(i===1?'Публикации на Инфостарте':'Источник')+' ↗</a></div>'
 reward.append(panel)
 return panel
})
function selectBadge(i){
 if(reward.dataset.selected===String(i))return
 reward.dataset.selected=i
 reward.style.setProperty('--metal',badges[i][0])
 panels.forEach((panel,n)=>panel.setAttribute('aria-hidden',String(n!==i)))
 ;[...list.children].forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
 find('#count').textContent=(i+1)+' / '+db.awards.length
}
for(const [n,a] of db.awards.entries()){
 const b=document.createElement('button')
 b.innerHTML=medal(n)+'<span>'+esc(a.year)+'</span>'
 b.style.setProperty('--metal',badges[n][0])
 b.setAttribute('aria-label',a.year+' — '+a.title+', '+a.venue)
 b.onpointerenter=e=>{if(e.pointerType==='mouse')selectBadge(n)}
 b.onclick=b.onfocus=()=>selectBadge(n)
 b.onkeydown=e=>{
  const arrows={ArrowRight:1,ArrowLeft:-1,ArrowUp:-1,ArrowDown:1}
  if(Object.hasOwn(arrows,e.key)){
   e.preventDefault();list.children[(n+arrows[e.key]+badges.length)%badges.length].focus()
  }
 }
 list.append(b)
}
selectBadge(0)
const face=find('#portrait')
face.onclick=()=>{
 const photo=face.firstElementChild.src.endsWith('-mult.webp')
 face.firstElementChild.src=photo?'img/dmitry.webp':'img/dmitry-mult.webp'
 face.lastElementChild.textContent=photo?'Мульт':'Фото'
 face.setAttribute('aria-label',photo?'Показать мультяшный портрет':'Показать фотографию')
}
