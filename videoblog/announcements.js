// Анонсы встреч Дмитрия. Поля записи:
// date — YYYY-MM-DD, title — название, city — город, url — ссылка на пост в Telegram.
// Архив встреч ведётся отдельно, после подтверждения, что событие прошло.
const announcements = []
function renderAnnouncements(items) {
 const box=document.querySelector('#announcements')
 const now=new Date()
 const today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
 const entries=items.filter(x=>x.date>=today && /^https:\/\/t\.me\//.test(x.url))
 box.replaceChildren()
 for(const item of entries.sort((a,b)=>a.date.localeCompare(b.date))){
  const entry=document.createElement('article')
  entry.className='entry'
  const date=document.createElement('time'),name=document.createElement('a'),where=document.createElement('span')
  date.dateTime=item.date
  date.textContent=new Date(item.date+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long'})
  name.href=item.url
  name.textContent=item.title
  where.className='place'
  where.textContent=item.city
  const title=document.createElement('div')
  title.append(name)
  entry.append(date,title,where)
  box.append(entry)
 }
 document.querySelector('#upcoming').hidden=!entries.length
}
renderAnnouncements(announcements)
