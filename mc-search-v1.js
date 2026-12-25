(function () {
  if (window.__mcSearch) return;
  window.__mcSearch = true;

  var LINE = 'https://line.me/R/ti/p/@737bsjsf';
  /* ชื่อ, คำค้น, ปลายทาง: u = เปิดหน้า, p = จุดบนแผนที่, b = ปุ่มในหน้า */
  var ITEMS = [
    ['🔮 ดูดวงกับแม่หมอ', 'แม่หมอ ดูดวง ดูดวงกับแม่หมอ ถามไพ่ ทำนาย ความรัก การงาน', {u: '/maemor'}],
    ['🃏 เปิดไพ่ฟรีวันนี้', 'ไพ่ เปิดไพ่ ไพ่ฟรี ไพ่รายวัน ทาโรต์ ไพ่ยิปซี', {u: '/moonlighttarotdailyv6'}],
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
    ['🛍 Moonlight Mall', 'ห้าง ช็อป ซื้อของ สติกเกอร์ สินค้า mall', {p: 'ห้าง Moonlight Mall'}]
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
    '#mcs{margin:12px auto;max-width:640px;padding:0 14px;box-sizing:border-box;position:relative;z-index:5;font-family:inherit}' +
    '#mcs *{box-sizing:border-box}' +
    '#mcs .row{display:flex;gap:8px;background:#141d3d;border:1px solid #d9b96e;border-radius:999px;padding:5px}' +
    '#mcs input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:#fff8e7;font-size:16px;line-height:1.6;padding:8px 14px}' +
    '#mcs input::placeholder{color:#c9c3b3}' +
    '#mcs button{min-height:44px;cursor:pointer;font-family:inherit;line-height:1.6}' +
    '#mcs .mic{width:44px;border:0;border-radius:50%;background:#f3d58b;font-size:20px}' +
    '#mcs .mic.on{background:#ff9d8a}' +
    '#mcs .msg{color:#fff8e7;background:#141d3d;border-radius:12px;padding:6px 12px;margin-top:8px;font-size:14px;line-height:1.7}' +
    '#mcs .msg:empty{display:none}' +
    '#mcs .list{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}' +
    '#mcs .list button{background:#fff8e7;color:#141d3d;border:1px solid #d9b96e;border-radius:999px;padding:6px 14px;font-size:15px}';

  var box = el('div'); box.id = 'mcs';
  var row = el('div', 'row');
  var input = el('input');
  input.type = 'search';
  input.placeholder = '🔍 อยากไปไหนในเมืองคะ';
  input.setAttribute('aria-label', 'ค้นหาหน้าที่ต้องการ');
  input.setAttribute('enterkeyhint', 'search');
  var mic = el('button', 'mic', '🎙');
  mic.type = 'button';
  mic.setAttribute('aria-label', 'พูดเพื่อค้นหา');
  var msg = el('div', 'msg'); msg.setAttribute('aria-live', 'polite');
  var list = el('div', 'list');
  row.appendChild(input); row.appendChild(mic);
  box.appendChild(row); box.appendChild(msg); box.appendChild(list);

  function go(i) {
    var t = ITEMS[i][2];
    list.textContent = ''; msg.textContent = ''; input.blur();
    if (t.u) { window.location.href = t.u; return; }
    var found = null;
    if (t.p) found = document.querySelector('button[aria-label^="' + t.p + '"]');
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
    if (e.key === 'Escape') { list.textContent = ''; msg.textContent = ''; input.blur(); }
  });
  document.addEventListener('click', function (e) {
    if (!box.contains(e.target)) { list.textContent = ''; msg.textContent = ''; }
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
})();