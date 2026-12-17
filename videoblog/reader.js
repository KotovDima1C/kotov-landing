const q=s=>document.querySelector(s)
q('input')?.addEventListener('input',e=>{
 let count=0
 for(const a of document.querySelectorAll('.row')){
 a.hidden=!a.textContent.toLowerCase().includes(e.target.value.toLowerCase().trim())
 if(!a.hidden)count++
 }
 q('#empty').hidden=!!count
})
for(const p of document.querySelectorAll('pre')){
 const b=document.createElement('button'),code=p.textContent
 b.textContent='Скопировать код'
 b.onclick=async()=>{try{await navigator.clipboard.writeText(code);b.textContent='Скопировано'}catch{b.textContent='Выделите код вручную'}}
 p.prepend(b)
}
const d=q('dialog')
d.onclick=()=>d.close()
for(const a of document.querySelectorAll('a[href^="img/"]')){
 a.onclick=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();q('dialog img').src=a.href;d.showModal()}
}
const m=q('.movie')
if(m){
 const url='https://www.youtube.com/watch?v=J-y1EO-zhlU'
 const b=document.createElement('button')
 b.append(m.querySelector('img'),'▶  Смотреть на YouTube ↗')
 b.onclick=()=>window.open(url,'_blank','noopener,noreferrer')
 m.replaceChildren(b)
}
