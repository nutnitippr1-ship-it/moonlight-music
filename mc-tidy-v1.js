/* MC-TIDY v1: one bottom bar + menu instead of floating buttons; hide duplicate welcome; fix labels.
   Nothing is deleted: remove this script tag to restore the page. */
(function () {
  if (window.__mcTidy) return; window.__mcTidy = 1;
  var path = location.pathname.replace(/\/+$/, '');
  function $(s, r) { return (r || document).querySelector(s); }
  function all(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function txt(e) { return (e.textContent || '').replace(/\s+/g, ' ').trim(); }

  if (/\/series$/.test(path)) {
    var cleanTitles = function () {
      all('a[href*="youtu"]').forEach(function (a) {
        var w = document.createTreeWalker(a, 4), n;
        while ((n = w.nextNode())) {
          var v = n.nodeValue.replace(/Season\s*\d+\s*EP\.\s*\d+\s*[—–-]?\s*/i, '').replace(/\s*EP\.\s*\d+/gi, '');
          if (v !== n.nodeValue) n.nodeValue = v;
        }
      });
    };
    cleanTitles(); setInterval(cleanTitles, 700); return;
  }
  if (!/\/moonlight-city$/.test(path)) return;

  var css = '.mct-off{display:none!important}'
    + '#mct-bar{position:fixed;left:0;right:0;bottom:0;z-index:99990;display:flex;background:#121738;border-top:2px solid #d9b96a;padding:4px 4px calc(4px + env(safe-area-inset-bottom))}'
    + '#mct-bar button,#mct-bar a{flex:1;min-height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:none;border:0;color:#f6ecd0;font:600 13px/1.4 inherit;font-family:inherit;text-decoration:none;cursor:pointer;margin:0;padding:0}'
    + '#mct-bar span{font-size:21px;line-height:1.2}'
    + '#mct-menu{position:fixed;left:8px;right:8px;bottom:70px;max-width:420px;margin:0 auto;z-index:99991;background:#fbf4e2;border:2px solid #d9b96a;border-radius:18px;padding:12px;display:grid;grid-template-columns:1fr 1fr;gap:8px;max-height:65vh;overflow:auto;box-shadow:0 8px 28px rgba(0,0,0,.5)}'
    + '#mct-menu[hidden],#mct-bar[hidden]{display:none}'
    + '#mct-menu button{min-height:48px;border:1px solid #d9b96a;border-radius:12px;background:#171c42;color:#fff;font-size:15px;font-family:inherit;cursor:pointer;padding:6px}'
    + 'body{padding-bottom:76px!important}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function off(e) { if (e && !e.classList.contains('mct-off')) e.classList.add('mct-off'); }
  function fixedRoot(e) {
    while (e && e !== document.body) { if (getComputedStyle(e).position === 'fixed') return e; e = e.parentElement; }
    return null;
  }
  function lantern() {
    return all('button,a').filter(function (b) {
      return !b.closest('#mct-menu') && txt(b).replace(/[^ก-๙]/g, '') === 'ผู้จุดโคม' && (b.classList.contains('mct-off') || fixedRoot(b));
    })[0];
  }
  function radio() { return $('[aria-label="เครื่องเล่นเพลง Moonlight City"]'); }
  var radioAsked = false, lanternEl = null;

  function tidy() {
    off($('#mck-fab')); off($('#mcmodes-btn')); off($('#soundDock'));
    lanternEl = lanternEl && lanternEl.isConnected ? lanternEl : lantern(); off(lanternEl);
    var r = radio();
    if (r) {
      var closed = !!$('[aria-label="เปิดเครื่องเล่นเพลง"]', r);
      if (closed && !radioAsked) off(r); else r.classList.remove('mct-off');
      if (!closed) radioAsked = false;
    }
    /* greeting popup: the cat button stays */
    all('body > div').forEach(function (d) {
      if (/ยินดีต้อนรับสู่ Moonlight City/.test(d.textContent) && d.textContent.length < 200 && getComputedStyle(d).position === 'fixed') off(d);
    });
    /* second welcome block */
    all('h1').forEach(function (h) {
      if (!/ลงรถไฟตรงนี้ได้เลย/.test(h.textContent)) return;
      var e = h;
      while (e.parentElement && e.textContent.indexOf('แวะพักได้เสมอ') < 0) e = e.parentElement;
      if (e.textContent.indexOf('แวะพักได้เสมอ') >= 0 && e.textContent.indexOf('จดหมายจากเมือง') < 0) off(e);
    });
    all('span,div').forEach(function (s) {
      if (s.children.length || txt(s) !== '🔮 ห้องแม่หมอ · เร็ว ๆ นี้') return;
      var a = document.createElement('a'); a.href = '/maemor-tarot-room'; a.className = s.className;
      a.style.cssText = s.style.cssText + ';opacity:1;text-decoration:underline;color:inherit';
      a.textContent = '🔮 ห้องแม่หมอ · คอร์ส 7 คืน'; s.parentNode.replaceChild(a, s);
    });
    var big = all('dialog[open],[role="dialog"],#mcg-ov').some(function (d) {
      if (d.hidden) return false;
      var cs = getComputedStyle(d), b = d.getBoundingClientRect();
      return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0' && b.height > innerHeight * 0.6 && b.width > innerWidth * 0.8 && b.top < innerHeight && b.bottom > 0;
    });
    bar.hidden = big; if (big) menu.hidden = true;
  }

  function item(label, fn) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = label;
    b.onclick = function (ev) { ev.stopPropagation(); menu.hidden = true; fn(); };
    menu.appendChild(b);
  }
  function fill() {
    menu.textContent = '';
    if (lanternEl) item('🏮 ผู้จุดโคม', function () { lanternEl.click(); });
    var k = $('#mck-fab'); if (k) item('🎤 คาราโอเกะ', function () { k.click(); });
    var m = $('#mcmodes-btn'); if (m) item('🎛 โหมดของเมือง', function () { m.click(); });
    var r = radio();
    if (r) item('🎵 เครื่องเล่นเพลง', function () {
      radioAsked = true; r.classList.remove('mct-off');
      var o = $('[aria-label="เปิดเครื่องเล่นเพลง"]', r); if (o) o.click();
    });
    all('#soundDock button').forEach(function (s) { item(txt(s), function () { s.click(); }); });
    var train = all('button').filter(function (b) { return /ขึ้นรถไฟขบวนแรก/.test(b.textContent) && !b.closest('#mct-menu'); })[0];
    if (train) item('🚂 ขึ้นรถไฟ', function () { train.click(); });
  }

  var menu = document.createElement('div'); menu.id = 'mct-menu'; menu.hidden = true; menu.setAttribute('aria-label', 'เมนูของเมือง');
  var bar = document.createElement('nav'); bar.id = 'mct-bar'; bar.setAttribute('aria-label', 'ทางลัด');
  function tab(tag, icon, label) {
    var e = document.createElement(tag); if (tag === 'button') e.type = 'button';
    var s = document.createElement('span'); s.textContent = icon; e.appendChild(s); e.appendChild(document.createTextNode(label)); bar.appendChild(e); return e;
  }
  tab('button', '🏠', 'หน้าแรก').onclick = function () { menu.hidden = true; scrollTo({ top: 0, behavior: 'smooth' }); };
  tab('button', '🔍', 'ค้นหา').onclick = function () {
    menu.hidden = true;
    var i = $('input[aria-label="ค้นหาหน้าที่ต้องการ"]');
    if (i) { i.scrollIntoView({ block: 'center' }); i.focus(); }
  };
  tab('a', '🔮', 'แม่หมอ').href = '/maemor';
  var line = tab('a', '💬', 'LINE'); line.href = 'https://line.me/R/ti/p/@737bsjsf'; line.target = '_blank'; line.rel = 'noopener';
  tab('button', '☰', 'เมนู').onclick = function (ev) { ev.stopPropagation(); if (menu.hidden) fill(); menu.hidden = !menu.hidden; };
  document.addEventListener('click', function (ev) { if (!menu.hidden && !menu.contains(ev.target)) menu.hidden = true; });
  function start() { document.body.appendChild(menu); document.body.appendChild(bar); tidy(); setInterval(tidy, 700); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
