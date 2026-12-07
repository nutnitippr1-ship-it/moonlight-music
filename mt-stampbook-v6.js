/* MT-STAMPBOOK v1 · สมุดตราประทับ Moonlight Tarot (หน้า maemor-tarot-room) */
(function(){
 if(!/maemor-tarot-room/.test(location.pathname)) return;
 function mount(){
  if(document.getElementById("mt-stampbook")) return;
  var host=document.createElement("div");host.id="mt-stampbook";
  document.body.appendChild(host);
  var R=host.attachShadow({mode:"open"});
  R.innerHTML="<style>\n:host{display:block;--bg:#0b0c2a;--bg2:#15174a;--gold:#f1cf72;--ivory:#fdf3da;--mut:#c9cdf5;--ok:#7dffa8;--bad:#ff9d9d;--glass:rgba(9,10,34,.6)}\n*{box-sizing:border-box}\n.root{margin:0;font-family:Prompt,system-ui,sans-serif;background:radial-gradient(1200px 700px at 50% -10%,#232776 0,var(--bg) 60%);color:var(--ivory);line-height:1.5}\nh1,h2,h3{margin:0}.root{font-family:Prompt,system-ui,sans-serif}\n.wrap{max-width:760px;margin:0 auto;padding:18px 16px 60px}\n.kick{color:var(--gold);font-size:13px;letter-spacing:.08em}\nh1{font-size:30px;color:var(--gold);margin-top:4px}\n.sub{color:var(--mut);font-size:15px;margin:6px 0 14px}\n.tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin:10px -4px 14px;scrollbar-width:none}\n.tabs button{flex:0 0 auto;font:inherit;font-size:14px;padding:9px 15px;border-radius:99px;border:1px solid rgba(241,207,114,.4);background:var(--glass);color:var(--ivory);cursor:pointer}\n.tabs button[aria-selected=true]{background:var(--gold);color:#1b1a3a;font-weight:700}\n.card{background:var(--glass);border:1px solid rgba(241,207,114,.35);border-radius:20px;padding:16px;margin-bottom:14px}\n.prog{height:12px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden;margin:8px 0 4px}\n.prog i{display:block;height:100%;background:linear-gradient(90deg,#c99a2e,var(--gold));width:0;transition:width .6s}\n.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.st{min-width:0;overflow:hidden;word-break:break-word}.root{overflow:hidden;width:100%}.wrap{width:100%}\n.st{aspect-ratio:1/1.05;border-radius:16px;border:1.5px dashed rgba(241,207,114,.3);background:rgba(9,10,34,.45);opacity:.65;text-align:center;padding:6px 2px;display:flex;flex-direction:column;justify-content:center;font-size:11px;position:relative}\n.st b{font-family:Cinzel,serif;font-size:19px;color:var(--gold)}\n.st.on{opacity:1;border:2px solid var(--gold);background:radial-gradient(circle,rgba(241,207,114,.35),rgba(9,10,34,.6));animation:pop .6s}\n.st.next{opacity:1;border-color:var(--gold);cursor:pointer}\n.st .m{font-size:17px;margin-top:2px}\n@keyframes pop{0%{transform:scale(.7)}60%{transform:scale(1.08)}100%{transform:scale(1)}}\nsvg.map{width:100%;height:auto;display:block}\n.q{margin:14px 0}\n.q h3{font-size:17px;color:var(--gold);margin-bottom:8px}\n.opt{display:block;width:100%;text-align:left;font:inherit;font-size:16px;color:var(--ivory);background:rgba(255,255,255,.06);border:1px solid rgba(241,207,114,.3);border-radius:14px;padding:11px 14px;margin:7px 0;cursor:pointer}\n.opt.ok{border-color:var(--ok);background:rgba(125,255,168,.15)}\n.opt.bad{border-color:var(--bad);background:rgba(255,157,157,.15)}\n.opt:disabled{cursor:default}\n.btn{font:inherit;font-weight:700;font-size:16px;background:var(--gold);color:#1b1a3a;border:0;border-radius:14px;padding:12px 20px;cursor:pointer}\n.btn.ghost{background:transparent;color:var(--gold);border:1px solid var(--gold)}\nselect,input[type=text]{font:inherit;font-size:16px;width:100%;padding:11px 14px;border-radius:12px;border:1px solid rgba(241,207,114,.4);background:rgba(9,10,34,.7);color:var(--ivory)}\ntable{width:100%;border-collapse:collapse;font-size:15px}\nth,td{padding:10px 8px;border-bottom:1px solid rgba(241,207,114,.2);text-align:left;vertical-align:top}\nth{color:var(--gold);font-size:14px}\ntd:first-child{color:var(--mut);width:28%}\n.note{font-size:13px;color:var(--mut)}\n.res{font-size:20px;font-weight:700;margin:10px 0}\nimg.cert{width:100%;border-radius:12px;border:2px solid var(--gold)}\n[hidden]{display:none!important}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n</style>"+'<div class="root">'+"\n<div class=\"wrap\">\n<div class=\"kick\">MOONLIGHT TAROT · เควสต์ 22 ใบ</div>\n<h1>สมุดตราประทับ</h1>\n<div class=\"sub\">เรียนจบ + ตอบควิซครบ 3 ข้อ = ได้ตราประทับ 1 ดวง ครบ 22 ใบรับใบประกาศนียบัตร ✦</div>\n<div class=\"tabs\" role=\"tablist\">\n<button role=\"tab\" aria-selected=\"true\" data-t=\"quest\">เส้นทางของ The Fool</button>\n<button role=\"tab\" aria-selected=\"false\" data-t=\"quiz\">ควิซท้ายบท</button>\n<button role=\"tab\" aria-selected=\"false\" data-t=\"cmp\">เทียบสองใบ</button>\n<button role=\"tab\" aria-selected=\"false\" data-t=\"cert\">ใบประกาศ</button>\n</div>\n\n<section id=\"quest\">\n<div class=\"card\"><div style=\"display:flex;justify-content:space-between;align-items:baseline\"><b style=\"color:var(--gold)\">ความคืบหน้า</b><span id=\"pc\">0 / 22</span></div><div class=\"prog\"><i id=\"pb\"></i></div><div class=\"note\">ตราประทับเก็บไว้ในเบราว์เซอร์นี้ (ตัวอย่างทดลอง) · ตอนนี้เปิดสอบได้ 5 ใบแรก</div></div>\n<div class=\"card\"><svg class=\"map\" viewBox=\"0 0 720 300\" id=\"map\" aria-label=\"แผนที่เส้นทาง 22 ใบ\"></svg><div class=\"note\" style=\"margin-top:6px\">The Fool เดินทางผ่าน 22 ใบ จุดสว่างคือใบที่ผ่านแล้ว</div></div>\n<div class=\"grid\" id=\"grid\"></div>\n</section>\n\n<section id=\"quiz\" hidden>\n<div class=\"card\"><label for=\"lsel\" class=\"note\">เลือกบทที่จะทำควิซ</label><select id=\"lsel\"></select></div>\n<div id=\"qbox\" class=\"card\"></div>\n</section>\n\n<section id=\"cmp\" hidden>\n<div class=\"card\"><h2 style=\"color:var(--gold);font-size:20px;margin-bottom:8px\">The Empress ↔ The Emperor</h2>\n<table><tr><th></th><th>III Empress</th><th>IV Emperor</th></tr>\n<tr><td>พลัง</td><td>ให้ โอบอุ้ม</td><td>นำ วางโครงสร้าง</td></tr>\n<tr><td>ดาว · ธาตุ</td><td>ศุกร์ · ดิน</td><td>อังคาร · ไฟ (ราศีเมษ)</td></tr>\n<tr><td>ภาพจำ</td><td>ทุ่งข้าวสาลี แม่ผู้ใจดี</td><td>บัลลังก์หัวแกะ ภูเขา</td></tr>\n<tr><td>ความหมายเซน</td><td>Creativity</td><td>The Rebel</td></tr>\n<tr><td>คำหลัก</td><td>ความอุดมสมบูรณ์ เมตตา</td><td>อำนาจ โครงสร้าง ปกป้อง</td></tr>\n<tr><td>ระวัง</td><td>ให้มากจนเป็นภาระ</td><td>ใช้อำนาจเกินไป ดื้อรั้น</td></tr></table>\n<p class=\"note\" style=\"margin-top:10px\">จำง่าย ๆ: แม่ให้ใจ พ่อให้ทางและความมั่นคง ✦</p></div>\n</section>\n\n<section id=\"cert\" hidden>\n<div class=\"card\"><h2 style=\"color:var(--gold);font-size:20px\">ใบประกาศนียบัตร Moonlight Tarot</h2>\n<p class=\"note\">ได้เมื่อสะสมตราประทับครบ 22 ใบ ตอนนี้ดูตัวอย่างหน้าตาได้ก่อน</p>\n<label for=\"nm\" class=\"note\">ชื่อของคุณ</label><input id=\"nm\" type=\"text\" maxlength=\"40\" placeholder=\"เช่น สมหญิง ใจดี\">\n<div style=\"margin-top:12px\"><button class=\"btn\" id=\"mk\">สร้างตัวอย่างใบประกาศ</button></div>\n<div id=\"cwrap\" style=\"margin-top:14px\" hidden><img id=\"cimg\" class=\"cert\" alt=\"ใบประกาศตัวอย่าง\"><p class=\"note\">กดค้างที่รูปเพื่อบันทึก · ได้ใบจริงเมื่อผ่านควิซครบ 22 บท (ตอบถูกครบ 3/3 ทุกบท ระบบตรวจให้อัตโนมัติ)</p></div></div>\n</section>\n</div>\n\n"+'</div>';
  try{ (function(){ 
var N=[["0","The Fool"],["I","Magician"],["II","High Priestess"],["III","Empress"],["IV","Emperor"],["V","Hierophant"],["VI","Lovers"],["VII","Chariot"],["VIII","Strength"],["IX","Hermit"],["X","Wheel of Fortune"],["XI","Justice"],["XII","Hanged Man"],["XIII","Death"],["XIV","Temperance"],["XV","Devil"],["XVI","Tower"],["XVII","Star"],["XVIII","Moon"],["XIX","Sun"],["XX","Judgement"],["XXI","World"]];
var Q=[
[["ดวงอาทิตย์ด้านหลังหมายถึงอะไร?","ความหวังและพลังบวก",["ความเศร้า","ความร่ำรวย"]],["สุนัขตัวเล็กข้างเท้า คือสัญลักษณ์ของอะไร?","สัญชาตญาณและเพื่อนแท้",["ศัตรู","ความหิว"]],["The Fool คือไพ่ของอะไร?","การเริ่มต้นใหม่",["จุดจบ","คนโง่จริง ๆ"]]],
[["เครื่องหมายอินฟินิตี้เหนือศีรษะ คืออะไร?","ศักยภาพที่ไม่มีที่สิ้นสุด",["ความเหนื่อยล้า","ความลับ"]],["ถ้วย เหรียญ ดาบ ไม้เท้าบนโต๊ะ แทนอะไร?","อารมณ์ เงิน ความคิด การกระทำ",["สี่ฤดู","สี่ทิศ"]],["The Magician กลับหัว เตือนเรื่องอะไร?","ใช้ความสามารถหลอกลวง หรือไม่กล้าใช้ของดีที่มี",["ให้มากเกินไป","นอนน้อย"]]],
[["เสา B และ J คือสองด้านของอะไร?","ชีวิต ทั้งสว่างและมืด",["เงินและงาน","ความรักและความเกลียด"]],["ไพ่ The High Priestess แบบเซนชื่ออะไร?","Inner Voice เสียงภายใน",["Creativity","The Rebel"]],["คำแนะนำของไพ่ใบนี้คืออะไร?","เดินตามสัญชาตญาณในตัวคุณ",["รีบตัดสินใจ","ทำตามคนอื่น"]]],
[["The Empress มีดาวและธาตุอะไร?","ดาวศุกร์ ธาตุดิน",["ดาวอังคาร ธาตุไฟ","ดาวจันทร์ ธาตุน้ำ"]],["เซนของ The Empress ชื่อว่าอะไร?","Creativity ความรักที่ล้นออกมาเป็นการสร้างสรรค์",["The Rebel","Inner Voice"]],["ไพ่ The Empress เตือนเรื่องอะไร?","ให้มากเกินไปจนเป็นภาระและเหนื่อย",["ใช้อำนาจเผด็จการ","พูดมากเกินไป"]]],
[["หัวแกะบนบัลลังก์ The Emperor คือราศีอะไร?","ราศีเมษ",["ราศีสิงห์","ราศีธนู"]],["ดาวประจำไพ่ The Emperor คือดาวอะไร?","ดาวอังคาร",["ดาวศุกร์","ดาวจันทร์"]],["The Emperor กลับหัว เตือนเรื่องอะไร?","ใช้อำนาจเกินไป ดื้อรั้น หรือไม่กล้าตัดสินใจ",["ให้มากเกินไปจนเหนื่อย","ฟังเสียงข้างในมากไป"]]],
[["ไม้เท้าสามชั้นของ The Hierophant เชื่อมโยงอะไร?","โลก จิตใจ และจิตวิญญาณ",["เงิน งาน ความรัก","อดีต ปัจจุบัน อนาคต"]],["ไพ่ The Hierophant เป็นของราศีและดาวอะไร?","ราศีพฤษภ ดาวศุกร์",["ราศีเมษ ดาวอังคาร","ราศีกรกฎ ดาวจันทร์"]],["ประโยคเซนที่แม่หมออยากให้จำ คืออะไร?","ความว่างเปล่าคือหนทางการเรียนรู้",["ยิ่งรู้มาก ยิ่งดีเสมอ","กฎระเบียบสำคัญที่สุด"]]],
[["ประโยคที่แม่หมออยากให้จำจากไพ่ The Lovers คืออะไร?","รักแท้อยู่ในตัวคุณเอง",["รักใครก็ได้ ขอแค่ไม่เหงา","ยิ่งเกาะแน่น ยิ่งรักมาก"]],["ไพ่ The Lovers เป็นของราศีและดาวอะไร?","ราศีเมถุน ดาวพุธ",["ราศีมังกร ดาวเสาร์","ราศีกรกฎ ดาวจันทร์"]],["ถ้าไพ่ The Lovers กลับหัว ต้องระวังอะไร?","ความรักไม่สมดุล รักมากจนหวาดระแวง",["ความรักไม่มีวันจบ","ไม่ต้องระวังอะไร"]]],
[["ตามแบบเซน ประโยคที่แม่หมออยากให้จำจากไพ่ The Chariot คืออะไร?","ตื่นรู้อยู่เสมอ แล้วรถม้าจะไปถูกทาง",["ยิ่งเร็วยิ่งดี ใครขวางก็ชนไป","ชนะคนอื่นให้ได้ทุกครั้ง"]],["ไพ่ The Chariot เป็นของราศีและดาวอะไร?","ราศีกรกฎ ดวงจันทร์",["ราศีมังกร ดาวเสาร์","ราศีเมถุน ดาวพุธ"]],["คำแนะนำของไพ่ The Chariot คืออะไร?","ลองหันมาชื่นชมดอกไม้ริมทางบ้าง",["รีบไปให้ถึงเส้นชัยก่อนใคร","ห้ามแวะพักระหว่างทาง"]]],
[["ไพ่ Strength สอนว่าเราควรทำอย่างไรกับอารมณ์ดิบของตัวเอง?","เอาชนะสิงโตด้วยความอ่อนโยน",["ต่อสู้และกดมันไว้ให้สุดแรง","เมินเฉยแล้วหนีไปให้ไกล"]],["ไพ่ Strength เป็นของราศีและดาวอะไร?","ราศีสิงห์ · ดวงอาทิตย์",["ราศีกรกฎ · ดวงจันทร์","ราศีพิจิก · ดาวพลูโต"]],["ก่อนตอบสนองตอนที่ใจร้อนหรือโกรธ ไพ่ใบนี้แนะนำให้ทำอะไร?","หายใจลึก ๆ ก่อนตอบสนอง",["รีบตอบโต้ให้เร็วที่สุด","เก็บไว้ในใจแล้วทำเป็นลืม"]]]
];
var NAMES=["The Fool","The Magician","The High Priestess","The Empress","The Emperor","The Hierophant","The Lovers","The Chariot","The Strength"];
var done=[];try{done=JSON.parse(localStorage.getItem("mt_stamps")||"[]")}catch(e){}
function save(){try{localStorage.setItem("mt_stamps",JSON.stringify(done))}catch(e){}}
function has(i){return done.indexOf(i)>-1}
function renderQuest(){
 var g=R.getElementById("grid");g.innerHTML="";
 N.forEach(function(n,i){var d=document.createElement("div");var open=i<8;d.className="st"+(has(i)?" on":(open?" next":""));
  d.innerHTML="<b>"+n[0]+"</b><span>"+n[1]+"</span><span class='m'>"+(has(i)?"✦":(open?"▶":"🔒"))+"</span>";
  if(open&&!has(i)){d.onclick=function(){openQuiz(i)}}g.appendChild(d)});
 R.getElementById("pc").textContent=done.length+" / 22";
 R.getElementById("pb").style.width=(done.length/22*100)+"%";
 var s='<path d="M30 250 C 120 250,120 60,210 60 S 300 250,390 250 S 480 60,570 60 S 650 200,690 140" fill="none" stroke="rgba(241,207,114,.35)" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>';
 var P=R.getElementById("pth");
 var path=document.createElementNS("http://www.w3.org/2000/svg","path");path.setAttribute("fill","none");path.setAttribute("stroke","none");path.setAttribute("d","M30 250 C 120 250,120 60,210 60 S 300 250,390 250 S 480 60,570 60 S 650 200,690 140");
 var svg=R.getElementById("map");svg.innerHTML=s;svg.appendChild(path);var L=path.getTotalLength();
 N.forEach(function(n,i){var pt=path.getPointAtLength(L*i/21);var on=has(i);
  svg.insertAdjacentHTML("beforeend",'<circle cx="'+pt.x+'" cy="'+pt.y+'" r="'+(on?10:6)+'" fill="'+(on?"#f1cf72":"#2a2c6b")+'" stroke="#f1cf72" stroke-width="2"/>'+(on?'<circle cx="'+pt.x+'" cy="'+pt.y+'" r="18" fill="none" stroke="rgba(241,207,114,.4)" stroke-width="2"/>':""));
  if(i===0)svg.insertAdjacentHTML("beforeend",'<text x="30" y="285" fill="#fdf3da" font-size="16" text-anchor="middle" font-family="Prompt">เริ่ม</text>');
  if(i===21)svg.insertAdjacentHTML("beforeend",'<text x="690" y="170" fill="#fdf3da" font-size="16" text-anchor="middle" font-family="Prompt">ถึงจุดหมาย</text>')});
}
var sel=R.getElementById("lsel");
NAMES.forEach(function(n,i){var o=document.createElement("option");o.value=i;o.textContent="บทที่ 1-"+(i+1)+" · "+n;sel.appendChild(o)});
sel.onchange=function(){showQ(+sel.value)};
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function showQ(l){
 var box=R.getElementById("qbox");box.innerHTML="";var score=0,answered=0;
 var res=document.createElement("div");
 Q[l].forEach(function(q,qi){
  var div=document.createElement("div");div.className="q";div.innerHTML="<h3>ข้อ "+(qi+1)+". "+q[0]+"</h3>";
  var opts=shuffle([q[1]].concat(q[2]));var btns=[];
  opts.forEach(function(t){var b=document.createElement("button");b.className="opt";b.textContent=t;
   b.onclick=function(){btns.forEach(function(x){x.disabled=true;if(x.textContent===q[1])x.classList.add("ok")});
    if(t===q[1])score++;else b.classList.add("bad");answered++;if(answered===3)finish()};
   btns.push(b);div.appendChild(b)});
  box.appendChild(div)});
 box.appendChild(res);
 function finish(){
  if(score===3){if(!has(l)){done.push(l);save();renderQuest()}
   res.innerHTML='<div class="res" style="color:var(--ok)">ตอบถูกครบ 3 ข้อ ได้ตราประทับ ✦</div><div class="note">ดวงที่ '+done.length+' / 22 · ไปดูสมุดตราประทับได้เลย</div>';
  }else{res.innerHTML='<div class="res" style="color:var(--bad)">ถูก '+score+' / 3 ข้อ</div><div class="note">ทบทวนคลิปอีกรอบ แล้วลองใหม่ได้เลย ไม่มีหมดสิทธิ์</div>'}
  var r=document.createElement("button");r.className="btn ghost";r.style.marginTop="10px";r.textContent="ทำควิซใหม่";r.onclick=function(){showQ(l)};res.appendChild(r)}
}
function openQuiz(i){tab("quiz");sel.value=i;showQ(i)}
function tab(t){["quest","quiz","cmp","cert"].forEach(function(id){R.getElementById(id).hidden=id!==t});
 [].forEach.call(R.querySelectorAll(".tabs button"),function(b){b.setAttribute("aria-selected",b.dataset.t===t)})}
[].forEach.call(R.querySelectorAll(".tabs button"),function(b){b.onclick=function(){tab(b.dataset.t);if(b.dataset.t==="quiz")showQ(+sel.value)}});
R.getElementById("mk").onclick=function(){
 var name=(R.getElementById("nm").value||"ชื่อของคุณ").trim();
 var c=document.createElement("canvas");c.width=1600;c.height=1130;var x=c.getContext("2d");
 var g=x.createRadialGradient(800,300,100,800,565,1000);g.addColorStop(0,"#232776");g.addColorStop(1,"#0b0c2a");x.fillStyle=g;x.fillRect(0,0,1600,1130);
 x.strokeStyle="#f1cf72";x.lineWidth=6;x.strokeRect(40,40,1520,1050);x.lineWidth=2;x.strokeRect(62,62,1476,1006);
 x.textAlign="center";x.fillStyle="#f1cf72";x.font="700 34px Cinzel,serif";x.fillText("MOONLIGHT TAROT",800,150);
 x.fillStyle="#fdf3da";x.font="500 70px Prompt,sans-serif";x.fillText("ใบประกาศนียบัตร",800,270);
 x.font="400 36px Prompt,sans-serif";x.fillStyle="#c9cdf5";x.fillText("ขอมอบให้",800,360);
 x.fillStyle="#f1cf72";x.font="700 96px Prompt,sans-serif";x.fillText(name,800,500);
 x.fillStyle="#fdf3da";x.font="400 38px Prompt,sans-serif";x.fillText("ผู้เรียนจบคอร์สไพ่ยิปซีสำหรับผู้เริ่มต้น",800,610);x.fillText("Major Arcana ครบทั้ง 22 ใบ",800,665);
 x.fillStyle="#f1cf72";x.font="700 42px Prompt,sans-serif";x.fillText("✦ ✦ ✦",800,760);
 x.fillStyle="#c9cdf5";x.font="400 30px Prompt,sans-serif";x.fillText("แม่หมอ · Moonlight Tarot",800,900);var full=done.length>=22;var d=new Date();var code="MT-"+d.getFullYear()+("0"+(d.getMonth()+1)).slice(-2)+("0"+d.getDate()).slice(-2)+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
 x.fillText(full?("ออกให้เมื่อ "+d.toLocaleDateString("th-TH",{year:"numeric",month:"long",day:"numeric"})+" · รหัส "+code):"ตัวอย่างการออกแบบ ยังไม่ใช่ใบรับรองจริง",800,1010);
 R.getElementById("cimg").src=c.toDataURL("image/png");R.getElementById("cwrap").hidden=false};
renderQuest();showQ(0);
 })(); }catch(e){ if(window.console)console.error("mt-stampbook",e); }
 }
 if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
})();
