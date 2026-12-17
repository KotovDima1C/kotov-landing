const points=[
[0,'Заставка'],[141,'Знакомство и задача пилота'],[192,'Зачем нужен Spec Kit'],[237,'Что проверим в первом запуске'],[486,'Подключаем 1С:Напарник к OpenCode'],[579,'Ищем руководство с опечаткой в запросе'],[997,'Кому под силу настроить эту связку'],[1334,'Сравниваем Напарник и Codex'],[1524,'Устанавливаем Spec Kit с нуля'],[1750,'Проверяем инициализацию проекта'],[1964,'Разбираемся в командах Spec Kit'],[2095,'Шаблоны и чек-лист'],[2230,'Перезапускаем сессию после установки'],[2566,'Диктуем правки к заданию'],[2670,'Отчёт «Сроки поставки» и выбор даты'],[3039,'Переводим документы Spec Kit на русский'],[3475,'Что агент ищет в базе 1С'],[3705,'Проверяем описание отчёта'],[3813,'Работа с документацией 1С'],[3931,'Как Напарник прочитал ИТС'],[3991,'Права агента и итоги проверки']]
const q=s=>document.querySelector(s),v=q('video'),stage=q('#stage'),list=q('#chapters'),play=q('#play')
let active=-1
function time(t){return new Date(t*1000).toISOString().slice(t>=3600?11:14,19)}
function mark(t){
 const n=points.findLastIndex(p=>p[0]<=t)
 if(active===n||n<0)return
 if(active>=0)list.children[active].removeAttribute('aria-current')
 active=n
 const b=list.children[n]
 b.setAttribute('aria-current','true')
 q('#position').textContent=(n+1)+' / '+points.length
 q('#yt').href='https://www.youtube.com/watch?v=EDwjcjk1l_E&t='+points[n][0]+'s'
 if(b.offsetTop<list.scrollTop||b.offsetTop+b.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=b.offsetTop-48
}
function seek(t){
 if(location.protocol==='file:'){mark(t);window.open(q('#yt').href,'_blank','noopener');return}
 {
 const f=document.createElement('iframe')
 f.title='Подключение Spec Kit'
 f.allow='autoplay; fullscreen; picture-in-picture'
 f.src='https://www.youtube-nocookie.com/embed/EDwjcjk1l_E?autoplay=1&start='+t
 stage.replaceChildren(f)
 }
 mark(t)
 if(stage.getBoundingClientRect().bottom<80)stage.scrollIntoView({block:'start'})
}
for(const [t,title] of points){
 const b=document.createElement('button')
 b.innerHTML='<time>'+time(t)+'</time><span>'+title+'</span><b>▶</b>'
 b.onclick=()=>seek(t)
 list.append(b)
}
mark(0)
v.controls=false
play.hidden=false
play.onclick=()=>seek(0)
