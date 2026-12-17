// При открытии макета с диска навигация остаётся локальной.
if (location.protocol === 'file:' || ['localhost','127.0.0.1'].includes(location.hostname)) {
 const files = {"kotov.top": "index.html", "naparnik.kotov.top": "naparnik.html", "speaker.kotov.top": "speaker.html", "vmeste.kotov.top": "vmeste.html", "article.kotov.top": "articles.html"}
 for (const a of document.querySelectorAll('a[href^="https://"]')) {
  const u = new URL(a.href)
  if (Object.hasOwn(files,u.hostname) && u.pathname === '/') a.href = files[u.hostname] + u.search + u.hash
 }
}
