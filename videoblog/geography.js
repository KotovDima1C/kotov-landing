// Схема прежней главной. Направления расходятся из Иркутска.
const geo = {
 'Санкт-Петербург':[30.31,59.94,'right'],
 'Москва':[37.62,55.75,'right'],
 'Екатеринбург':[60.61,56.84,'above'],
 'Томск':[84.95,56.48,'above'],
 'Иркутск':[104.30,52.29,'left']
}
const map=document.querySelector('#talkMap')
const layer=map.querySelector('.routes'),lines=layer.querySelector('svg')
const historyList=document.querySelector('#history'),entries=[...historyList.querySelectorAll('.appearance')]
const reset=document.querySelector('#reset'),expand=document.querySelector('#expand')
const where=document.querySelector('#where')
const cities=new Map()
for(const row of entries){
 const city=row.querySelector('em').textContent.split('·').pop().trim()
 row.dataset.city=city
 if(geo[city])cities.set(city,(cities.get(city)||0)+1)
}
function xy(name){
 const [lon,lat]=geo[name]
 return [(lon-28)/78*100,(61-lat)/10*100]
}
const [hx,hy]=xy('Иркутск')
let chosen='',full=false
function render(){
 for(const entry of entries)entry.hidden=!!chosen&&entry.dataset.city!==chosen
 for(const btn of layer.querySelectorAll('button'))btn.setAttribute('aria-pressed',String(btn.dataset.city===chosen))
 for(const path of lines.children)path.classList.toggle('selected',path.dataset.city===chosen||chosen==='Иркутск')
 reset.hidden=!chosen
 where.textContent=chosen?chosen+' · '+cities.get(chosen):'Все выступления'
 historyList.classList.toggle('short',!chosen&&!full)
 expand.hidden=!!chosen||entries.length<=3
 expand.setAttribute('aria-expanded',String(full))
 expand.textContent=full?'Свернуть ↑':'Показать все выступления ↓'
}
for(const [city,[,,side]] of Object.entries(geo)){
 const count=cities.get(city)
 if(!count)continue
 const [x,y]=xy(city)
 const btn=document.createElement('button')
 btn.className='city '+side
 btn.type='button'
 btn.dataset.city=city
 btn.style.left=x+'%'
 btn.style.top=y+'%'
 btn.style.setProperty('--size',String(count))
 btn.setAttribute('aria-label',city+' · Выступлений '+count)
 btn.innerHTML='<span class="pin"></span><span class="cityName">'+city+'<b>'+count+'</b></span>'
 btn.onclick=()=>{chosen=chosen===city?'':city;render()}
 layer.append(btn)
 if(city==='Иркутск')continue
 const path=document.createElementNS('http://www.w3.org/2000/svg','path')
 path.setAttribute('d','M'+hx+' '+hy+' Q'+((hx+x)/2)+' '+(y-33)+' '+x+' '+y)
 path.dataset.city=city
 lines.append(path)
}
if(cities.size){
 map.hidden=false
 document.querySelector('#places').textContent=cities.size+' городов · '+entries.length+' выступлений'
}
reset.onclick=()=>{
 const current=layer.querySelector('[aria-pressed=true]')
 chosen=''
 render()
 current?.focus({preventScroll:true})
}
expand.onclick=()=>{
 full=!full
 render()
 if(!full)historyList.scrollIntoView({block:'start'})
}
render()
