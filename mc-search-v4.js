(function () {
  if (window.__mcSearch4) return;
  window.__mcSearch4 = true;
  window.__mcSearch = true;

  var LINE = 'https://line.me/R/ti/p/@737bsjsf';
  /* ชื่อ, คำค้น, ปลายทาง: u = เปิดหน้า, p = จุดบนแผนที่, b = ปุ่มในหน้า */
  var ITEMS = [
    ['🔮 ดูดวง', 'แม่หมอ ดูดวง ดูดวงกับแม่หมอ ถามไพ่ ทำนาย ความรัก การงาน', {u: '/maemor'}],
    ['🃏 เปิดไพ่ฟรีวันนี้', 'ไพ่ เปิดไพ่ ไพ่ฟรี ไพ่รายวัน ทาโรต์ ไพ่ยิปซี สำรวจตัวเอง ทบทวนใจ', {u: '/moonlighttarotdailyv6'}],
    ['🕯 ห้องแม่หมอ เรียนไพ่', 'ห้องแม่หมอ เรียนไพ่ คอร์สไพ่', {u: '/maemor-tarot-room'}],
    ['🌙 บ้านลูน่า', 'ลูน่า บ้านลูน่า คุยกับลูน่า นิทาน นอน', {u: '/lunahouse'}],
    ['🎓 โรงเรียนใต้แสงจันทร์', 'โรงเรียน เรียน คอร์ส หลับ academy', {u: '/moonlightacademy'}],
    ['🍳 ครัวคู่ใจ', 'ครัว ทำอาหาร เมนู เอลิอัส เกมทำอาหาร', {u: '/moonlightkitchen'}],
    ['🎬 ดูซีรีส์', 'ซีรีส์ หนัง การ์ตูน ดูหนัง คลิป', {u: '/series'}],
    ['📅 กิจกรรมชาวเมือง', 'กิจกรรม ภารกิจ แสตมป์ โหวต', {u: '/cityactivities'}],
    ['💬 ติดต่อทาง LINE', 'ไลน์ line ติดต่อ สั่งซื้อ สอบถาม แอดมิน', {u: LINE}],
    ['🎮 ลานเกม', 'เกม เล่นเกม จับคู่ งู ทายภาพ แต่งตัว', {b: 'ลานเกมเมืองจันทร์'}],
    ['🏮 เกมผู้จุดโคม', 'โคม จุดโคม ผู้จุดโคม', {b: 'ผู้จุดโคมแห่งเมืองจันทร์'}],
    ['🎤 คาราโอเกะ', 'คาราโอเกะ ร้องเพลง', {b: 'ร้องคาราโอเกะ'}],
    ['📖 อ่านหนังสือ ระบายสี', 'อ่านหนังสือ ระบายสี หนังสือภาพ', {b: 'เปิดมุมอ่านหนังสือ'}],
    ['🚉 สถานี', 'สถานี รถไฟ', {p: 'สำรวจ สถานี'}],
    ['☕ คาเฟ่', 'คาเฟ่ กาแฟ ร้านกาแฟ cafe', {p: 'สำรวจ Moonlight Café'}],
    ['📚 ห้องสมุด', 'ห้องสมุด ไลรา เรื่องเล่า', {p: 'สำรวจ ห้องสมุด'}],
    ['🔭 หอดูดาว', 'หอดูดาว ดูดาว คุณตา โอไรออน', {p: 'สำรวจ หอดูดาว'}],
    ['🌳 ต้นไม้ความทรงจำ', 'ต้นไม้ ความทรงจำ', {p: 'สำรวจ ต้นไม้'}],
    ['🌉 สะพานหิน', 'สะพาน ริมน้ำ', {p: 'สำรวจ สะพาน'}],
    ['🌅 ลานแสงเช้า', 'ลานแสงเช้า ตอนเช้า โซล', {p: 'สำรวจ Dawn Square'}],
    ['🏡 บ้านพัก', 'บ้านพัก ห้องพัก พักผ่อน', {p: 'สำรวจ ย่านบ้านพัก'}],
    ['🧺 ตลาดเช้า', 'ตลาด ตลาดเช้า ผัก ผลไม้', {p: 'สำรวจ ตลาดเช้า'}],
    ['🏮 ตลาดโคมไฟ', 'ตลาด ตลาดโคมไฟ ตลาดกลางคืน', {p: 'สำรวจ ตลาดโคมไฟ'}],
    ['🌶 ซอยกลิ่นหอม', 'ตลาด ซอย เครื่องเทศ เครื่องปรุง', {p: 'สำรวจ ซอยกลิ่นหอม'}],
    ['🛍 Moonlight Mall', 'ห้าง ช็อป ซื้อของ สติกเกอร์ สินค้า mall', {p: 'ห้าง Moonlight Mall'}],
    ['🌙 ห้องของลูน่า', 'ลูน่า ห้องลูน่า luna', {u: 'https://moonlight-card.nutnitippr1.workers.dev/luna'}],
    ['☕ ห้องอลิอัส', 'อลิอัส เอลิอัส อริอัส ห้องอลิอัส elias', {u: 'https://moonlight-card.nutnitippr1.workers.dev/elias'}],
    ['🎀 ห้องไลรา', 'ไลรา ห้องไลรา ความสัมพันธ์ lyra', {u: 'https://moonlight-card.nutnitippr1.workers.dev/lyra'}],
    ['🌿 ห้องมีนา', 'มีนา ห้องมีนา สุขภาพ สมุนไพร mina', {u: 'https://moonlight-card.nutnitippr1.workers.dev/mina'}],
    ['🐈‍⬛ ห้องลูมิ', 'ลูมิ ห้องลูมิ แมว lumi', {u: 'https://moonlight-card.nutnitippr1.workers.dev/lumi'}],
    ['🐶 ห้องโซล', 'โซล ห้องโซล หมา สุนัข sol', {u: 'https://moonlight-card.nutnitippr1.workers.dev/sol'}],
    ['🕯 ห้องคุณตาโอไรออน', 'คุณตา โอไรออน คุณตาโอไรออน ห้องคุณตาโอไรออน orion', {u: 'https://moonlight-card.nutnitippr1.workers.dev/orion'}],
    ['⭐ ห้องโนวา', 'โนวา ห้องโนวา nova', {u: 'https://moonlight-card.nutnitippr1.workers.dev/nova'}],
    ['🔮 ห้องแม่หมอ ฟังกำลังใจ', 'แม่หมอ ห้องฟังแม่หมอ กำลังใจ', {u: 'https://moonlight-card.nutnitippr1.workers.dev/maemor'}],
    ['🙏 สวดมนต์กับลูน่า', 'สวดมนต์ บทสวด สวดมนต์แปล นะโม ปฏิจจสมุปบาท อิติปิโส พาหุง สมาธิ นั่งสมาธิ', {u: 'https://claude.ai/artifact/TVHb3Ybr1Kch8ZaYgGep6b'}],
    ['📚 ตู้นิทานธรรมะ', 'ตู้นิทาน นิทานธรรมะ นิทาน ธรรมะ ชาดก', {u: 'https://claude.ai/artifact/TVHb3Ybr1Kch8ZaYgGep6b'}],
    ['📖 ห้องนิทานลูน่า ทศชาติ', 'ทศชาติ ชาดก นิทาน พระเตมีย์ พระเนมิราช พระมหาชนก สุวรรณสาม', {u: 'https://luna-nitan.nutnitippr1.workers.dev'}],
    ['🌬 หายใจกับลูมิ', 'หายใจ ลมหายใจ หายใจกับลูมิ เครียด', {b: 'เริ่มหายใจ'}],
    ['💛 พักใจ', 'พักใจ เรื่องอบอุ่น เหนื่อย เหงา กังวล', {a: '#pause'}],
    ['🌧 นอนหลับ เพลงและเสียงฝน', 'นอนหลับ นอนไม่หลับ เสียงฝน เพลง กล่องดนตรี', {a: '#music'}]
  ];
  var POPULAR = [0, 1, 3, 6, 9, 24];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/\s+/g, '')
      .replace(/(ช่วย|อยาก|ต้องการ|พาไป|ไปที่|ไป|หน้า|เปิด|ค้นหา|หน่อย|ค่ะ|ครับ|คะ)/g, '');
  }
  function search(q) {
    var k = norm(q), out = [];
    if (!k) return out;
    ITEMS.forEach(function (it, i) {
      var words = it[1].split(' '), score = 0;
      words.forEach(function (w) {
        var n = norm(w);
        if (!n) return;
        if (n === k) score += 10;
        else if (n.indexOf(k) !== -1) score += 3;
        else if (k.indexOf(n) !== -1) score += n.length;
      });
      if (score) out.push({i: i, s: score});
    });
    out.sort(function (a, b) { return b.s - a.s; });
    return out.slice(0, 6).map(function (o) { return o.i; });
  }

  var css = el('style');
  css.textContent =
    '#mcs{--f:clamp(18px,3.4vw,32px);margin:14px auto;width:100%;max-width:940px;padding:0 12px;box-sizing:border-box;position:relative;z-index:30;font-family:inherit;text-align:center}' +
    '#mcs *{box-sizing:border-box}' +
    '#mcs .card{background:linear-gradient(160deg,#fff8e7,#f7e7bb);border:3px solid #e2b95c;border-radius:26px;padding:14px 12px 16px;box-shadow:0 8px 28px rgba(226,185,92,.35)}' +
    '#mcs .ttl{color:#141d3d;font-weight:700;font-size:calc(var(--f)*1.12);line-height:1.6;margin:0 0 8px}' +
    '#mcs .row{display:flex;gap:8px;align-items:center;background:#fff;border:2px solid #141d3d;border-radius:999px;padding:5px}' +
    '#mcs input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:#141d3d;font-size:var(--f);line-height:1.6;padding:8px 12px}' +
    '#mcs input::placeholder{color:#5a6078;opacity:1}' +
    '#mcs button{min-height:max(48px,calc(var(--f)*2.5));cursor:pointer;font-family:inherit;line-height:1.5}' +
    '#mcs .mic{flex:none;border:0;border-radius:999px;background:#141d3d;color:#ffe3a1;font-size:var(--f);font-weight:700;padding:0 18px}' +
    '#mcs .mic.on{background:#a8321f;color:#fff}' +
    '#mcs .msg{color:#141d3d;font-size:var(--f);line-height:1.7;margin-top:8px}' +
    '#mcs .msg:empty{display:none}' +
    '#mcs .list{display:grid;grid-template-columns:repeat(auto-fit,minmax(calc(var(--f)*8.5),1fr));gap:10px;margin-top:12px}' +
    '#mcs .list button{background:#141d3d;color:#fff8e7;border:2px solid #e2b95c;border-radius:18px;padding:8px 10px;font-size:var(--f);font-weight:600}';

  var box = el('div'); box.id = 'mcs';
  var row = el('div', 'row');
  var input = el('input');
  input.type = 'search';
  input.placeholder = '🔍 พิมพ์ชื่อหน้า';
  input.setAttribute('aria-label', 'ค้นหาหน้าที่ต้องการ');
  input.setAttribute('enterkeyhint', 'search');
  var mic = el('button', 'mic', '🎙 พูด');
  mic.type = 'button';
  mic.setAttribute('aria-label', 'พูดเพื่อค้นหา');
  var msg = el('div', 'msg'); msg.setAttribute('aria-live', 'polite');
  var list = el('div', 'list');
  row.appendChild(input); row.appendChild(mic);
  var card = el('div', 'card');
  card.appendChild(el('div', 'ttl', 'อยากไปไหนในเมืองคะ'));
  card.appendChild(row); card.appendChild(msg); card.appendChild(list);
  box.appendChild(card);

  function go(i) {
    var t = ITEMS[i][2];
    msg.textContent = ''; input.value = ''; input.blur(); show(POPULAR);
    if (t.u) { window.location.href = t.u; return; }
    var found = null;
    if (t.p) found = document.querySelector('button[aria-label^="' + t.p + '"]');
    if (t.a) {
      var l = document.querySelector('a[href="' + t.a + '"]');
      if (l) l.click(); else window.location.hash = t.a;
      return;
    }
    if (t.b) {
      Array.prototype.forEach.call(document.querySelectorAll('button'), function (b) {
        if (found) return;
        if (box.contains(b)) return;
        if (b.textContent.indexOf(t.b) !== -1) found = b;
      });
    }
    if (found) { found.scrollIntoView({block: 'center'}); found.click(); }
    else msg.textContent = 'ยังเปิดจุดนี้ไม่ได้ ลองเลื่อนดูในแผนที่เมืองนะคะ';
  }
  function show(ids) {
    list.textContent = '';
    ids.forEach(function (i) {
      var b = el('button', '', ITEMS[i][0]);
      b.type = 'button';
      b.onclick = function () { go(i); };
      list.appendChild(b);
    });
  }
  function run() {
    var q = input.value.trim();
    if (!q) { msg.textContent = ''; show(POPULAR); return []; }
    var r = search(q);
    msg.textContent = r.length ? 'แตะหน้าที่ต้องการได้เลยค่ะ' : 'ยังไม่เจอค่ะ ลองเลือกจากหน้ายอดนิยมนะคะ';
    show(r.length ? r : POPULAR);
    return r;
  }
  input.addEventListener('input', run);
  input.addEventListener('focus', run);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { var r = run(); if (r.length) go(r[0]); }
    if (e.key === 'Escape') { input.value = ''; msg.textContent = ''; show(POPULAR); input.blur(); }
  });
  document.addEventListener('click', function (e) {
    if (!box.contains(e.target)) { msg.textContent = ''; show(POPULAR); }
  });

  var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  var rec = null;
  var NOVOICE = 'เบราว์เซอร์นี้ใช้ปุ่มพูดไม่ได้ค่ะ แตะช่องค้นหา แล้วกดไมค์บนแป้นพิมพ์แทนได้นะคะ';
  mic.onclick = function (e) {
    e.stopPropagation();
    if (!Rec) { msg.textContent = NOVOICE; return; }
    if (rec) { rec.stop(); return; }
    rec = new Rec();
    rec.lang = 'th-TH';
    rec.interimResults = false;
    mic.classList.add('on');
    msg.textContent = 'กำลังฟังอยู่ค่ะ… พูดชื่อที่อยากไปได้เลย';
    var heard = false;
    rec.onresult = function (ev) {
      heard = true;
      input.value = ev.results[0][0].transcript;
      run();
    };
    rec.onerror = function (ev) {
      heard = true;
      msg.textContent = ev.error === 'not-allowed' ? 'ยังไม่ได้อนุญาตให้ใช้ไมค์ค่ะ เปิดสิทธิ์ไมค์แล้วลองใหม่นะคะ' : 'ฟังไม่ทันค่ะ ลองกดพูดอีกครั้งนะคะ';
    };
    rec.onend = function () {
      mic.classList.remove('on'); rec = null;
      if (!heard) msg.textContent = 'ยังไม่ได้ยินเสียงค่ะ ลองกดพูดอีกครั้งนะคะ';
    };
    try { rec.start(); } catch (err) { msg.textContent = NOVOICE; mic.classList.remove('on'); rec = null; }
  };

  var tries = 0;
  function mount() {
    var main = document.querySelector('main');
    if (main) {
      if (!document.getElementById('mcs')) main.insertBefore(box, main.firstChild);
      if (!css.parentNode) document.head.appendChild(css);
    }
    tries += 1;
    if (tries !== 20) setTimeout(mount, 1000);
  }
  mount();

  show(POPULAR);

  /* หน้าแนะนำตัว: ให้พอดีจอมือถือ */
  if (!document.querySelector('meta[name="viewport"]')) {
    var vp = el('meta'); vp.name = 'viewport'; vp.content = 'width=device-width, initial-scale=1';
    document.head.appendChild(vp);
  }

  /* ขยายเฉพาะตัวหนังสือที่เล็กเกินไป */
  function bigger() {
    var w = window.innerWidth;
    if (w >= 1100) return;
    var min = Math.min(21, Math.max(14, w * 0.021));
    var all = document.body.querySelectorAll('*');
    var todo = [];
    Array.prototype.forEach.call(all, function (n) {
      if (n.getAttribute('data-mcf') || box.contains(n)) return;
      if (/^(SCRIPT|STYLE|svg|OPTION)$/.test(n.nodeName)) return;
      var own = Array.prototype.some.call(n.childNodes, function (c) { return c.nodeType === 3 ? c.textContent.trim() !== '' : false; });
      if (!own) return;
      var size = parseFloat(window.getComputedStyle(n).fontSize);
      if (size && min > size) todo.push(n);
    });
    todo.forEach(function (n) {
      n.setAttribute('data-mcf', '1');
      n.style.setProperty('font-size', min + 'px', 'important');
      n.style.setProperty('line-height', '1.6', 'important');
    });
  }

  /* กล่องทักทายต้องไม่บังช่องค้นหา: ซ่อนไว้ระหว่างที่ทับกัน เลื่อนลงแล้วกลับมาเอง */
  function popups() {
    var out = [], t;
    var walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while ((t = walk.nextNode())) {
      if (!/ยินดีต้อนรับกลับมา|อยากทำอะไรดี/.test(t.textContent)) continue;
      var n = t.parentElement;
      while (n && n !== document.body) {
        var pos = window.getComputedStyle(n).position;
        if (pos === 'fixed' || pos === 'absolute') {
          if (!box.contains(n) && !n.contains(box)) out.push(n);
          break;
        }
        n = n.parentElement;
      }
    }
    return out;
  }
  function unblock() {
    var r = box.getBoundingClientRect();
    popups().forEach(function (n) {
      var p = n.getBoundingClientRect();
      var hit = r.bottom > p.top && p.bottom > r.top && r.right > p.left && p.right > r.left;
      if (hit) {
        n.setAttribute('data-mch', '1');
        n.style.setProperty('visibility', 'hidden', 'important');
        Array.prototype.forEach.call(n.querySelectorAll('*'), function (c) { c.style.setProperty('visibility', 'hidden', 'important'); });
      } else if (n.getAttribute('data-mch')) {
        n.removeAttribute('data-mch');
        n.style.removeProperty('visibility');
        Array.prototype.forEach.call(n.querySelectorAll('*'), function (c) { c.style.removeProperty('visibility'); });
      }
    });
  }
  window.addEventListener('scroll', unblock, {passive: true});
  setInterval(unblock, 700);

  var wait = null;
  function tidy() { wait = null; unblock(); bigger(); }
  function later() { if (!wait) wait = setTimeout(tidy, 500); }
  later();
  setTimeout(tidy, 3000);
  new MutationObserver(later).observe(document.body, {childList: true, subtree: true});
})();
