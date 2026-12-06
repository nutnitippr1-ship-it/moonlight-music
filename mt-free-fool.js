(function(){
var V="https://cdn.jsdelivr.net/gh/nutnitippr1-ship-it/moonlight-music@9dbd78f/mt-course-fool-1-1.mp4";
var T=["สวัสดีค่ะลูกศิษย์ทุกคน แม่หมอเป็นครูที่สร้างด้วยเอไอนะคะ วันนี้เราจะเริ่มเรียนไพ่ยิปซีใบแรกกัน คือ The Fool หรือ คนโง่ ไพ่ใบที่ศูนย์ ฟังชื่อแล้วอย่าเพิ่งตกใจ ใบนี้ไม่ได้แปลว่าโง่จริง ๆ ค่ะ แต่คือใบของการเริ่มต้นใหม่ ลองนึกภาพคนหนุ่มสาวที่ถือถุงใบเล็ก เดินยิ้มไปข้างหน้าอย่างไร้กังวล โดยไม่รู้ว่าข้างหน้าคือหน้าผา ไพ่ใบนี้ถูกวางไว้ต้นสำรับ เพราะทุกการเดินทางต้องมีก้าวแรก แม่หมอจะพาเรียนทีละขั้น ฟังง่าย ๆ สบาย ๆ ไปด้วยกันนะคะ", "มาดูสัญลักษณ์บนไพ่กันค่ะ ดวงอาทิตย์ด้านหลังหมายถึงความหวังและพลังบวก ถุงใบเล็กบนไม้คือประสบการณ์ที่ติดตัวมา ซึ่งยังมีน้อยเพราะเพิ่งเริ่มต้น ดอกกุหลาบสีขาวในมือคือความบริสุทธิ์และเจตนาดี สุนัขตัวเล็กข้างเท้าคือสัญชาตญาณและเพื่อนแท้ที่คอยเตือนเรา ส่วนหน้าผาคือความเสี่ยงที่รออยู่ ภูเขาสูงไกล ๆ บอกว่าทางข้างหน้ายังอีกยาวไกล ถ้าจำสัญลักษณ์เหล่านี้ได้ ต่อไปเวลาเปิดไพ่ใบนี้ เราจะอ่านเรื่องราวได้เองโดยไม่ต้องท่องจำเลยค่ะ", "แล้วไพ่ใบนี้บอกอะไรเราบ้าง เรื่องงาน คือโอกาสใหม่ งานใหม่ หรือการเปลี่ยนสายอาชีพ เหมาะกับงานสร้างสรรค์และงานที่ต้องกล้าลอง เรื่องการเงิน คือเริ่มต้นใหม่ ควรระวังการใช้จ่ายตามอารมณ์ เรื่องความรัก คือความสัมพันธ์ใหม่ ความรู้สึกสดใส หรือเปิดใจอีกครั้ง ส่วนสุขภาพ คือพลังชีวิตที่พร้อมเริ่มดูแลตัวเองใหม่ แต่ไม่ควรประมาท ถ้าเจ็บป่วยต้องไปพบแพทย์ค่ะ สรุปง่าย ๆ ไพ่ใบนี้คือสัญญาณว่า ถึงเวลาก้าวออกไปแล้ว", "ถ้าไพ่ The Fool กลับหัว แปลว่าให้ระวังความประมาท ตัดสินใจโดยไม่คิด หรือในทางกลับกัน คือกลัวจนไม่กล้าเริ่มสักที คำแนะนำของแม่หมอคือ ก้าวได้ แต่ให้มองทางด้วยนะคะ แบบฝึกหัดวันนี้ ให้ลูกศิษย์เขียนลงสมุดหนึ่งเรื่องที่อยากเริ่มทำ แล้วลองเปิดไพ่หนึ่งใบถามตัวเองดู ก่อนจบ ลองตอบหนึ่งข้อ ถ้าไพ่ The Fool ออกมา เราควรทำอย่างไรกับเรื่องใหม่ที่อยากเริ่ม ตอบในใจได้เลย แล้วเจอกันคลิปหน้าค่ะ"];
function mk(){
var s=document.getElementById("tonight"); if(!s||document.getElementById("mt-free-fool"))return;
var anchor=s.querySelector(".mm-lesson"); if(!anchor)return;
var d=document.createElement("div"); d.id="mt-free-fool";
d.style.cssText="margin:22px 0;padding:18px;border-radius:20px;background:rgba(255,255,255,.05);border:1px solid rgba(217,178,95,.4)";
var h=document.createElement("div"); h.style.cssText="font:600 13px Cinzel,Prompt,sans-serif;letter-spacing:.14em;color:#f0d28a;margin-bottom:6px"; h.textContent="LESSON 1-1 · เรียนฟรี";
var t=document.createElement("div"); t.style.cssText="font:600 18px/1.4 Prompt,sans-serif;margin-bottom:10px"; t.textContent="บทที่ 0 · The Fool กับแม่หมอ (คลิปสอน 2 นาที 52 วินาที)";
var v=document.createElement("video"); v.controls=true; v.preload="metadata"; v.setAttribute("playsinline",""); v.src=V; v.style.cssText="width:100%;border-radius:14px;background:#0d1530;display:block";
var n=document.createElement("p"); n.style.cssText="font:400 13px/1.6 Sarabun,sans-serif;opacity:.75;margin:8px 0 0"; n.textContent="แม่หมอในคลิปเป็นครูที่สร้างด้วยเอไอ เนื้อหาจัดทำโดยทีม Moonlight Tarot";
var det=document.createElement("details"); det.style.cssText="margin-top:10px"; var sm=document.createElement("summary"); sm.textContent="อ่านข้อความถอดเสียง"; sm.style.cssText="min-height:44px;display:flex;align-items:center;cursor:pointer;font:500 15px Prompt,sans-serif;color:#f0d28a";
det.appendChild(sm); T.forEach(function(x){var p=document.createElement("p");p.textContent=x;p.style.cssText="font:400 15px/1.75 Sarabun,sans-serif;margin:0 0 10px;opacity:.9";det.appendChild(p)});
var a=document.createElement("a"); a.href="/maemor-course"; a.textContent="ดูคอร์สครบ 78 ใบ →"; a.style.cssText="display:inline-flex;align-items:center;min-height:44px;margin-top:6px;color:#f0d28a;font:500 15px Prompt,sans-serif";
[h,t,v,n,det,a].forEach(function(e){d.appendChild(e)});
anchor.parentNode.insertBefore(d,anchor);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mk);else mk();
setTimeout(mk,1500);setTimeout(mk,4000);
})();
