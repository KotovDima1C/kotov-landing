(() => {
  'use strict'
  const site = document.currentScript.dataset.site
  const names = {
    vmeste: 'Вместе',
    speaker: 'Спикер',
    article: 'Журнал Котова',
    naparnik: '1С:Напарник'
  }
  if (!Object.hasOwn(names, site) || document.querySelector('#kc')) return
  const counters = window.kotovCounters || {}
  const { host, id, revision } = counters[site] || {}
  const enabled = location.protocol === 'https:' && location.hostname === host &&
    Number.isSafeInteger(id) && id > 0 && Number.isSafeInteger(revision) &&
    Object.values(counters).filter(c => c.id === id).length === 1
  const preview = location.protocol === 'file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname)
  const scope = enabled ? 'counter-' + id : 'preview'
  const key = ['kotov','consent',site,scope,revision].join(':')
  const lifetime = 180 * 86400000
  const naparnik = site === 'naparnik'
  const title = names[site]
  const root = document.createElement('div')
  root.id = 'kc'
  root.className = 'kc-' + site
  root.innerHTML = `
    <div class="kc-settings">
      <button type="button" class="kc-open" aria-haspopup="dialog">Настройки cookie</button>
      <span class="kc-state" role="status"></span>
    </div>
    <div class="kc-notice" role="region" aria-label="Файлы cookie" hidden>
      <div class="kc-inside">
        <div class="kc-copy">
          <strong>Файлы cookie · ${title}</strong>
          <p>${enabled
            ? 'С вашего разрешения Яндекс Метрика будет считать посещения этого сайта. Выбор можно изменить внизу страницы.'
            : 'Яндекс Метрика поможет узнать, сколько людей открывают страницы. В этом примере данные не отправляются.'}
          <button type="button" class="kc-details" aria-haspopup="dialog">Подробнее</button></p>
        </div>
        <div class="kc-actions">
          <button type="button" data-kc="no">Только необходимые</button>
          <button type="button" data-kc="yes">Разрешить аналитику</button>
        </div>
      </div>
    </div>
    <dialog aria-labelledby="kc-title" class="kc-dialog">
      <div class="kc-top"><strong id="kc-title">Настройки cookie</strong><button type="button" class="kc-close" aria-label="Закрыть">×</button></div>
      <p class="kc-current"></p>
      <h4>Что хранит браузер</h4>
      <p>Выбор для сайта «${title}» хранится в локальном хранилище браузера до 180 дней. ${site === 'article' ? 'Он действует в архиве и во всех статьях журнала. ' : ''}На других сайтах выбор делается отдельно.</p>
      ${naparnik ? '<p>Включение и выключение анимации запоминается отдельно до изменения настройки или очистки данных браузера. При запуске встроенного плеера сайт подключается к YouTube. Площадка может получать данные об устройстве и воспроизведении.</p>' : ''}
      <h4>Статистика посещений</h4>
      <p>${enabled
        ? 'Только с вашего согласия подключается Яндекс Метрика. Она помогает Дмитрию Котову узнать, сколько людей посещают сайт и какие страницы они открывают.'
        : 'Счётчик Яндекс Метрики здесь не подключён. Ваш выбор не запускает сбор статистики.'}</p>
      <p>При подключении Метрика может использовать cookie и обрабатывать IP-адрес, идентификатор браузера, данные об устройстве и просмотренных страницах. Вебвизор и карта кликов отключены.</p>
      <p>Чтобы отозвать разрешение, выберите «Только необходимые». Это остановит дальнейший сбор на этом сайте. Ранее сохранённые cookie можно удалить в настройках браузера.</p>
      <p class="kc-links"><a href="https://yandex.ru/legal/confidential/" target="_blank" rel="noopener noreferrer">Политика Яндекса ↗</a><a href="https://yandex.ru/support/metrica/ru/general/cookie-usage" target="_blank" rel="noopener noreferrer">Сроки хранения cookie ↗</a></p>
      <div class="kc-actions">
        <button type="button" data-kc="no">Только необходимые</button>
        <button type="button" data-kc="yes">Разрешить аналитику</button>
      </div>
    </dialog>`
  document.body.append(root)
  const q = s => root.querySelector(s)
  const notice = q('.kc-notice'), dialog = q('dialog')
  const available = preview || enabled
  if (!available) {
    q('.kc-dialog .kc-actions').hidden = true
    q('.kc-open').textContent = 'О файлах cookie'
    q('.kc-dialog h4 + p').textContent = 'На этой странице выбор аналитики не сохраняется, поскольку счётчик отключён.'
  }

  function read() {
    try {
      const entry = JSON.parse(localStorage.getItem(key))
      if (entry && ['yes','no'].includes(entry.value) &&
          Number.isSafeInteger(entry.until) && entry.until > Date.now() &&
          entry.until <= Date.now() + lifetime) return entry
      if (entry) localStorage.removeItem(key)
    } catch {}
    return null
  }

  let decision = read(), timer, tracking = false, tag = null
  function allowed() {
    return enabled && decision?.value === 'yes' && decision.until > Date.now()
  }
  function stop() {
    if (!enabled) return
    window['disableYaCounter' + id] = true
    if (tracking) {
      tracking = false
      if (typeof window.ym === 'function') window.ym(id, 'destruct')
    }
    if (tag && !tag.dataset.loaded) {
      tag.onload = null
      tag.remove()
      tag = null
    }
  }
  function start() {
    if (!allowed() || tracking) return
    window['disableYaCounter' + id] = false
    if (tag?.dataset.loaded) {
      if (typeof window.ym !== 'function') return
      window.ym(id, 'init', {
        webvisor: false, clickmap: false, trackLinks: false, trackHash: false,
        accurateTrackBounce: false, disableYtm: true, sendTitle: false, ecommerce: false
      })
      tracking = true
      return
    }
    if (tag) return
    // Загружаем библиотеку только после выбора. При отзыве во время загрузки
    // команды init в очереди нет, обработчик загрузки также отключается.
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments) }
    window.ym.l = window.ym.l || Date.now()
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://mc.yandex.ru/metrika/tag.js'
    script.referrerPolicy = 'no-referrer'
    script.onload = () => {
      if (tag !== script) return
      script.dataset.loaded = '1'
      start()
    }
    script.onerror = () => {
      script.remove()
      if (tag === script) tag = null
    }
    tag = script
    document.head.append(script)
  }

  function fit() {
    root.style.setProperty('--kc-gap', notice.hidden ? '0px' : notice.offsetHeight + 'px')
  }
  function refresh() {
    clearTimeout(timer)
    if (decision && decision.until <= Date.now()) decision = read()
    const value = decision?.value
    const description = value === 'yes' ? 'Аналитика разрешена' : value === 'no' ? 'Только необходимые' : 'Выбор не сделан'
    notice.hidden = !available || !!decision
    q('.kc-state').textContent = enabled ? description : 'Статистика отключена'
    q('.kc-current').textContent = enabled ? description : preview ? 'Предпросмотр · ' + description : 'Статистика отключена'
    root.querySelectorAll('[data-kc]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.kc === value)))
    fit()
    if (decision) timer = setTimeout(refresh, Math.min(2147483647, Math.max(1, decision.until - Date.now())))
    if (allowed()) start()
    else stop()
  }

  function sync() {
    decision = read()
    refresh()
  }
  root.addEventListener('click', e => {
    const button = e.target.closest('button')
    if (!button) return
    if (button.matches('.kc-open, .kc-details')) {
      dialog.showModal()
      dialog.scrollTop = 0
      return
    }
    if (button.matches('.kc-close')) { dialog.close(); return }
    if (!button.dataset.kc || !available) return
    decision = { value: button.dataset.kc, until: Date.now() + lifetime }
    try { localStorage.setItem(key, JSON.stringify(decision)) } catch {}
    if (dialog.open) dialog.close()
    refresh()
  })
  window.addEventListener('storage', e => { if (e.key === key || e.key === null) sync() })
  window.addEventListener('pageshow', e => { if (e.persisted) sync() })
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(notice)
  refresh()
})()
