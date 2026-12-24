/* MC-LUNA-SCENES v1: living pictures for Luna's three songs */
(function(){
if(window.__mcLunaScenes||location.hostname.indexOf('app.clicksites.ai')>-1)return;window.__mcLunaScenes=1;
var BASE=document.currentScript.src.replace(/[^\/]*$/,''),MUSIC='https://moonlight-city-world.pages.dev/assets/music/';
var FILES=['city_theme','luna_stars','luna_hope'],CFGS=[{"title": "คืนนี้เมืองยังเปิดไฟ", "moon": [507, 258], "win": [525, 412, 292], "flames": [[63, 851]], "chim": [[300, 322], [705, 338]], "n": 1, "ch": [120, 85, 0.56], "wins": [[685, 426, 7, 10], [695, 426, 6, 10], [684, 439, 7, 11], [694, 440, 6, 11], [350, 462, 8, 10], [346, 471, 4, 11], [351, 472, 4, 7], [288, 487, 8, 6], [456, 498, 6, 14], [288, 497, 8, 10], [430, 498, 7, 8], [508, 601, 11, 33], [494, 592, 10, 14], [688, 597, 14, 12], [671, 597, 13, 12], [494, 608, 10, 17], [688, 613, 14, 17], [671, 614, 16, 17], [670, 630, 13, 12], [685, 628, 11, 8], [436, 634, 5, 8], [437, 645, 3, 8], [494, 677, 13, 10], [508, 678, 11, 10]]}, {"title": "ปล่อยคืนนี้ให้ดาวดูแล", "moon": [504, 244], "win": [417, 450, 375], "flames": [], "lamp": [[770, 877]], "chim": [], "n": 2, "ch": [85, 95, 0.56], "wins": []}, {"title": "แสงเล็ก ๆ ยังอยู่", "moon": [497, 250], "win": [420, 420, 285], "flames": [[707, 712], [744, 788], [138, 1075], [634, 682]], "lamp": [[573, 1090]], "chim": [], "n": 3, "ch": [100, 85, 0.55], "wins": [[290, 391, 6, 8], [182, 392, 7, 6], [523, 401, 11, 17], [668, 402, 11, 13], [211, 414, 9, 9], [286, 429, 11, 15], [315, 430, 10, 20], [350, 437, 14, 29], [615, 435, 6, 15], [621, 436, 4, 14], [510, 449, 16, 29], [400, 456, 6, 14], [407, 455, 8, 15], [447, 454, 8, 12], [463, 453, 7, 12], [550, 455, 5, 8], [366, 474, 5, 18], [170, 471, 23, 3], [199, 471, 31, 3], [339, 490, 3, 16], [349, 491, 19, 21], [514, 496, 14, 14], [504, 502, 7, 14], [192, 506, 15, 16], [637, 505, 13, 13], [289, 516, 5, 7], [410, 527, 25, 30], [481, 523, 9, 13], [547, 522, 7, 7], [662, 523, 5, 9], [455, 530, 5, 11], [473, 533, 8, 10], [653, 537, 9, 6], [191, 547, 8, 10], [626, 554, 7, 8], [300, 564, 22, 21], [214, 566, 6, 9], [540, 567, 8, 9], [602, 570, 6, 7], [508, 576, 7, 6], [363, 580, 8, 8], [446, 590, 19, 22], [617, 582, 7, 6], [275, 589, 9, 9], [551, 592, 7, 7], [226, 593, 15, 4], [611, 595, 17, 2], [481, 601, 6, 7], [545, 608, 9, 9], [372, 616, 14, 19], [515, 630, 30, 30], [586, 621, 10, 14], [303, 626, 10, 11], [549, 626, 15, 10], [269, 627, 7, 7], [549, 635, 11, 8], [281, 640, 10, 12], [545, 641, 11, 9], [389, 644, 10, 11], [309, 656, 17, 12], [537, 653, 12, 7], [452, 664, 9, 9], [514, 663, 6, 9], [501, 669, 9, 7], [379, 675, 6, 6]]}];
function factory(cv,CFG,bg,ch){var g=cv.getContext('2d'),au={paused:true},an=null,data=null,ext=null,level=0;
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)},TAU=Math.PI*2;
function glow(x,y,r,rgb,a){if(a<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);
q.addColorStop(0,`rgba(${rgb},${Math.min(a,1)})`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function puff(x,y,t,n,h,w,a,seed){for(let i=0;i<n;i++){const k=(t*.12+i/n+rnd(seed+i))%1;
glow(x+Math.sin(k*6+t*.7+seed)*w*k,y-k*h,4+k*16,"225,220,245",a*Math.sin(k*Math.PI))}}
function render(t){
 let beat=0;
 if(an&&!au.paused){an.getByteFrequencyData(data);let s=0;for(let i=1;i<40;i++)s+=data[i];beat=s/39/255}
 else if(ext&&!ext.paused)beat=.35+.25*Math.pow(Math.max(0,Math.sin(ext.currentTime*TAU*1.2)),3);
 level+=(beat-level)*(CFG.n==2?.08:.13);
 const m=!au.paused&&au.duration?au:(ext&&!ext.paused&&ext.duration?ext:null),pr=m?m.currentTime/m.duration:(t/14)%1;
 const [ox,oy,s]=CFG.ch,[wx,wy,wr]=CFG.win,K=1080/832,z=1.01+.01*Math.sin(t*TAU/16);
 g.setTransform(1,0,0,1,0,0);g.fillStyle="#0e1024";g.fillRect(0,0,1080,1710);
 g.save();g.beginPath();g.rect(0,0,1080,1578);g.clip();g.translate(540,789);g.scale(K*z,K*z);g.translate(-416,-608);
 if(bg.complete)g.drawImage(bg,0,0);
 // sky effects stay behind Luna, inside the window
 g.save();g.beginPath();g.arc(wx,wy,wr*.94,0,TAU);g.clip();g.globalCompositeOperation="lighter";
 glow(...CFG.moon,110+14*Math.sin(t*.9)+45*level,"255,214,140",.2+.25*level);
 for(let i=0;i<44;i++){const a=Math.pow(.5+.5*Math.sin(t*(1+rnd(i+9)*2)+i*3),4);
  glow(wx-wr+rnd(i)*2*wr,wy-wr+rnd(i+50)*wr*(CFG.n==2?1.3:.8),3+rnd(i+3)*3+level*3,"255,240,205",a*.9)}
 CFG.wins.forEach((w,i)=>{let a=.08+.18*(.5+.5*Math.sin(t*(.5+rnd(i))+i*7))+level*.55*rnd(i+20);
  if(CFG.n==2)a*=1-.85*Math.min(1,Math.max(0,pr*1.6-rnd(i+40)*.6));
  glow(w[0],w[1],8+Math.min(28,Math.max(w[2],w[3]))+level*8,"255,176,70",a)});
 CFG.chim.forEach((p,j)=>puff(p[0],p[1],t*.7,6,95,20,.11,j*13+5));
 if(CFG.n==1)for(let i=0;i<10;i++){const k=(t*(.022+rnd(i)*.012)+rnd(i+70))%1,x=wx-wr*.7+rnd(i+5)*wr*1.4+Math.sin(t*.5+i)*12,
  y=wy+wr*.7-k*wr*1.6,a=Math.sin(k*Math.PI);glow(x,y,17+level*9,"255,160,70",.6*a);glow(x,y,5,"255,235,180",a)}
 if(CFG.n==2)[[[120,420],[160,375],[215,395],[255,330]],[[580,330],[640,365],[625,440],[690,465],[730,410]],[[220,200],[275,160],[340,190],[380,130]]]
  .forEach((c,j)=>{const cyc=(t+j*4)%12,draw=Math.min(cyc/5,1)*(c.length-1),al=cyc>9?(12-cyc)/3:1;
  g.strokeStyle=`rgba(190,215,255,${.6*al})`;g.lineWidth=1.5;g.beginPath();g.moveTo(...c[0]);
  for(let i=1;i<c.length&&i-1<draw;i++){const f=Math.min(1,draw-(i-1)),p=c[i-1],q=c[i];g.lineTo(p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f)}g.stroke();
  c.forEach((p,i)=>{glow(p[0],p[1],10+level*9,"210,228,255",al*.9);glow(p[0],p[1],3,"255,255,255",al)})});
 const sp=CFG.n==2?5.5:9,sh=(t%sp)/1.2;if(sh<1){const x=wx+wr*.7-sh*230,y=wy-wr*.75+sh*105,q=g.createLinearGradient(x,y,x+70,y-32);
  q.addColorStop(0,`rgba(255,245,220,${Math.sin(sh*Math.PI)})`);q.addColorStop(1,"rgba(255,245,220,0)");
  g.strokeStyle=q;g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+70,y-32);g.stroke()}
 g.restore();
 // candles and lamps
 g.save();g.globalCompositeOperation="lighter";
 CFG.flames.forEach((p,i)=>{const fl=.8+.12*Math.sin(t*11+i*2)+.08*Math.sin(t*23.7+i);
  glow(p[0],p[1],120+(CFG.n==3?110*pr:0),"255,150,55",.11*fl+.06*level);glow(p[0]+Math.sin(t*7+i)*1.2,p[1],18*fl,"255,205,110",.6*fl)});
 (CFG.lamp||[]).forEach(p=>glow(p[0],p[1],90+40*level,"255,190,90",.22+.1*Math.sin(t*1.6)+.2*level));
 g.restore();
 // Luna and Lumi, breathing gently
 const br=1+.004*Math.sin(t*TAU/4.6);
 g.save();g.translate(ox+700*s,oy+1665*s);g.scale(1,br);g.translate(-700*s,-1665*s);g.scale(s,s);
 if(ch.complete)g.drawImage(ch,0,0);
 const sleep=CFG.n==2?Math.min(1,Math.max(0,(t%12-3)/1.5))*(t%12>11?12-t%12:1):(t%5.3<.28?Math.sin(t%5.3/.28*Math.PI):0);
 if(sleep>.02)[[519,1482,23,22,.12],[598,1498,21,20,.2]].forEach(e=>{g.save();g.translate(e[0],e[1]);g.rotate(e[4]);
  const rx=e[2],ry=e[3],y=-ry+1.35*ry*sleep;g.beginPath();g.ellipse(0,0,rx,ry,0,0,TAU);g.clip();g.fillStyle="#2a2223";
  g.beginPath();g.moveTo(-rx-4,-ry-4);g.lineTo(rx+4,-ry-4);g.lineTo(rx+4,y);g.quadraticCurveTo(0,y+15,-rx-4,y);g.fill();
  if(sleep>.95)g.fillRect(-rx-4,-ry,2*rx+8,2*ry);
  g.strokeStyle="#070506";g.lineWidth=3.5;g.lineCap="round";g.beginPath();g.moveTo(-rx+3,y);g.quadraticCurveTo(0,y+15,rx-3,y);g.stroke();g.restore()});
 g.globalCompositeOperation="lighter";
 puff(722,822,t*1,9,230,55,.14,1);
 glow(570,1445,34+8*Math.sin(t*2),"255,200,90",.25+.18*Math.sin(t*2)+level*.3);
 g.restore();
 // foreground magic
 g.save();g.globalCompositeOperation="multiply";
 if(CFG.n==2){g.fillStyle=`rgba(100,115,200,${.05+.25*pr})`;g.fillRect(0,0,832,1216)}
 if(CFG.n==3){g.fillStyle=`rgba(90,95,160,${.3*(1-pr)})`;g.fillRect(0,0,832,1216)}
 g.globalCompositeOperation="lighter";
 if(CFG.n==1)for(let i=0;i<20;i++){const k=(t*(.03+rnd(i+90)*.03)+rnd(i+91))%1;
  glow(rnd(i+92)*832+Math.sin(t*.8+i)*18,1200-k*1000,4+level*6,"255,215,130",Math.sin(k*Math.PI)*(.3+level))}
 if(CFG.n==2)for(let i=0;i<30;i++){const k=(t*(.028+rnd(i+200)*.025)+rnd(i+201))%1,x=rnd(i+202)*832+Math.sin(t*.6+i)*20,y=k*1120,
  a=Math.sin(k*Math.PI)*(.55+level),r=3+rnd(i+203)*4;glow(x,y,r*2.8,"170,200,255",a*.6);
  g.strokeStyle=`rgba(255,250,235,${a})`;g.lineWidth=1.1;g.beginPath();g.moveTo(x-r,y);g.lineTo(x+r,y);g.moveTo(x,y-r);g.lineTo(x,y+r);g.stroke()}
 if(CFG.n==3){const nF=12+Math.floor(28*pr);for(let i=0;i<nF;i++){const v=.12+rnd(i+300)*.16,
   x=40+rnd(i+301)*750+Math.sin(t*v*2+i)*42,y=160+rnd(i+302)*940+Math.cos(t*v*1.7+i*2)*36,
   a=Math.pow(.5+.5*Math.sin(t*(.9+rnd(i+303))+i*5),2)*(.7+level);glow(x,y,13+level*10,"200,235,110",a*.6);glow(x,y,3.5,"255,255,200",a)}
  const orb=u=>[416+Math.sin(u*.55)*270,560+Math.sin(u*1.1)*200+Math.cos(u*.55)*70];
  for(let i=14;i>0;i--){const p=orb(t-i*.09);glow(p[0],p[1],8-i*.4,"255,225,140",.4*(1-i/15))}
  const o=orb(t);glow(o[0],o[1],38+level*25+25*pr,"255,210,110",.45+.2*level);glow(o[0],o[1],7,"255,250,215",1)}
 if(level>.04){g.font="24px serif";g.textAlign="center";for(let i=0;i<6;i++){const k=(t*.11+i/6)%1;
  g.fillStyle=`rgba(255,222,150,${Math.sin(k*Math.PI)*.8})`;g.fillText(i%2?"♪":"♫",ox+720*s+i%3*42+Math.sin(k*7+i)*22,oy+800*s-k*260)}}
 if(CFG.n==2&&sleep>.9){g.globalCompositeOperation="source-over";g.fillStyle="#e1ebff";for(let i=0;i<3;i++){const k=(t*.3+i/3)%1;
  g.globalAlpha=Math.sin(k*Math.PI);g.font=`bold ${14+k*14}px sans-serif`;g.fillText("z",ox+690*s+k*34,oy+1390*s-k*80)}g.globalAlpha=1}
 g.restore();g.restore();
 const q=g.createLinearGradient(0,1500,0,1580);q.addColorStop(0,"rgba(14,16,36,0)");q.addColorStop(1,"#0e1024");
 g.fillStyle=q;g.fillRect(0,1500,1080,80);g.textAlign="center";
 g.fillStyle="#f7ead0";g.font="bold 54px sans-serif";g.fillText(CFG.title,540,1638);
 g.fillStyle="#e8c77e";g.font="30px sans-serif";g.fillText("ลูน่า · Moonlight City",540,1686);
}

return function(t,a){ext=a;render(t)}}


var EXTRA=[{"title": "ริมหน้าต่างยามค่ำ", "base": 2, "theme": "lofi", "file": null}, {"title": "ฝนพรำข้างโคมไฟ", "base": 1, "theme": "rain", "file": null}, {"title": "กล่องดนตรีใต้แสงจันทร์", "base": 3, "theme": "box", "file": null}, {"title": "หลับสนิทในคืนเงียบ", "base": 2, "theme": "sleep", "file": null}, {"title": "เปียโนบ่ายในคาเฟ่", "base": 1, "theme": "cafe", "file": null}, {"title": "แสงเช้าในห้องสมุด", "base": 2, "theme": "morning", "file": null}, {"title": "จดจ่อเบา ๆ", "base": 3, "theme": "focus", "file": null}, {"title": "เดินกลับบ้านใต้ดาว", "base": 1, "theme": "walk", "file": null}, {"title": "กระท่อมคืนหนาว", "base": 3, "theme": "snow", "file": "city_cabin"}, {"title": "ความทรงจำใต้แสงฝน", "base": 2, "theme": "memory", "file": "city_rainlight"}];
function factory2(cv,E,C,bg,ch){var g=cv.getContext('2d'),TAU=Math.PI*2,level=0;
var rnd=function(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function glow(x,y,r,c,a){if(a<=0)return;var q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+Math.min(a,1)+')');q.addColorStop(1,'rgba('+c+',0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function line(x,y,x2,y2,c,w){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}
function tint(mode,c){g.save();g.globalCompositeOperation=mode;g.fillStyle=c;g.fillRect(0,0,832,1216);g.restore()}
function note(i,x,y,a,sz,c){g.font=sz+'px serif';g.textAlign='center';g.fillStyle='rgba('+c+','+a+')';g.fillText(i%2?'♪':'♫',x,y)}
function stars(t,w,n){for(var i=0;i<n;i++){var a=Math.pow(.5+.5*Math.sin(t*(1+rnd(i+9)*2)+i*3),4);glow(w[0]-w[2]+rnd(i)*2*w[2],w[1]-w[2]+rnd(i+50)*w[2],3+rnd(i+3)*3,'255,240,205',a*.9)}}
function rain(t,w,n,al){for(var i=0;i<n;i++){var k=(t*(.9+rnd(i)*.6)+rnd(i+1))%1,x=w[0]-w[2]+rnd(i+2)*w[2]*2.2-k*50,y=w[1]-w[2]+k*w[2]*2;line(x,y,x-5,y+24,'rgba(185,210,255,'+al+')',1.3)}
 for(var j=0;j<14;j++){var u=(t*.7+rnd(j+40))%1;g.strokeStyle='rgba(215,230,255,'+(1-u)*.5+')';g.lineWidth=1;g.beginPath();g.ellipse(w[0]-w[2]*.8+rnd(j+41)*w[2]*1.6,w[1]+w[2]*(.35+rnd(j+42)*.4),3+u*14,1+u*4,0,0,TAU);g.stroke()}}
var SKY={
lofi:function(t,w){stars(t,w,40);for(var i=0;i<3;i++){var x=w[0]-w[2]+((t*9+i*230)%(w[2]*2+200))-100,y=w[1]-w[2]*.45+i*70;for(var j=0;j<4;j++)glow(x+j*34,y+(j%2)*9,42,'160,150,215',.13)}},
rain:function(t,w){rain(t,w,150,.45);var f=t%11;if(f<.35)glow(w[0],w[1]-w[2]*.6,w[2]*1.4,'190,205,255',.22*Math.sin(f/.35*Math.PI))},
box:function(t,w,m){stars(t,w,30);for(var r=0;r<3;r++){var R=70+r*55,d=(r%2?-1:1)*t*(.35-r*.07);g.strokeStyle='rgba(255,214,140,.28)';g.lineWidth=1.5;g.beginPath();g.arc(m[0],m[1],R,0,TAU);g.stroke();
 for(var i=0;i<6+r*3;i++){var a=d+i*TAU/(6+r*3);glow(m[0]+Math.cos(a)*R,m[1]+Math.sin(a)*R,9,'255,225,160',.8)}}},
sleep:function(t,w){stars(t,w,55);for(var b=0;b<3;b++)for(var x=-w[2];x<=w[2];x+=16){var y=w[1]-w[2]*.45+b*55+Math.sin(x*.012+t*.35+b*2)*32;glow(w[0]+x,y,46,['90,220,190','120,150,255','190,130,240'][b],.07+.03*Math.sin(t*.4+b))}},
cafe:function(t,w){stars(t,w,14);for(var i=0;i<22;i++){var k=(t*.03+rnd(i+5))%1;glow(w[0]-w[2]+rnd(i)*w[2]*2,w[1]+w[2]*.7-k*w[2]*1.3,14+rnd(i+2)*22,'255,180,90',.3*Math.sin(k*Math.PI))}},
morning:function(t,w){var q=g.createLinearGradient(0,w[1]-w[2],0,w[1]+w[2]*.6);q.addColorStop(0,'rgba(90,140,200,.55)');q.addColorStop(1,'rgba(255,170,100,.75)');g.save();g.globalCompositeOperation='screen';g.fillStyle=q;g.fillRect(0,0,832,1216);g.restore();
 glow(w[0]+w[2]*.35,w[1]-w[2]*.3,120+8*Math.sin(t),'255,240,190',.8);for(var i=0;i<4;i++){var x=w[0]-w[2]*.6+((t*12+i*180)%(w[2]*1.5));g.strokeStyle='rgba(60,50,70,.7)';g.lineWidth=2;var y=w[1]-w[2]*.35+i*26+Math.sin(t*2+i)*6,f=5+4*Math.sin(t*8+i);g.beginPath();g.moveTo(x-9,y-f);g.quadraticCurveTo(x,y,x+9,y-f);g.stroke()}},
focus:function(t,w,m){stars(t,w,26);for(var i=0;i<4;i++){var k=(t*.16+i/4)%1;g.strokeStyle='rgba(170,220,255,'+(1-k)*.45+')';g.lineWidth=2;g.beginPath();g.arc(m[0],m[1],50+k*260,0,TAU);g.stroke()}
 for(var j=0;j<11;j++){var u=(t*1.6+j)%11,h=2+Math.floor(5*(.5+.5*Math.sin(t*2.4+j*.9)));for(var n=0;n<h;n++)glow(w[0]-150+j*30,w[1]+w[2]*.25-n*16,6,'160,215,255',.55)}},
walk:function(t,w){stars(t,w,70);for(var i=0;i<3;i++){var k=((t+i*1.7)%5)/1.3;if(k<1){var x=w[0]+w[2]*(.8-i*.3)-k*240,y=w[1]-w[2]*.8+i*55+k*110;line(x,y,x+60,y-28,'rgba(255,245,220,'+Math.sin(k*Math.PI)+')',2.2)}}
 var s=Math.floor(t*1.6)%11;for(var j=0;j<=s;j++){var px=w[0]-w[2]*.75+j*w[2]*.15,py=w[1]+w[2]*.12-j*9+(j%2)*16;glow(px,py,13,'255,220,140',.8);for(var d=-1;d<2;d++)glow(px+d*7,py-10+Math.abs(d)*3,5,'255,235,180',.8)}},
snow:function(t,w){stars(t,w,20);for(var i=0;i<230;i++){var k=(t*(.06+rnd(i)*.07)+rnd(i+1))%1,x=w[0]-w[2]+rnd(i+2)*w[2]*2+Math.sin(t+i)*14,y=w[1]-w[2]+k*w[2]*2;glow(x,y,3.5+rnd(i+3)*7,'240,248,255',.95)}},
memory:function(t,w){rain(t,w,80,.3);for(var i=0;i<9;i++){var k=(t*(.025+rnd(i)*.02)+rnd(i+7))%1,x=w[0]-w[2]*.8+rnd(i+8)*w[2]*1.6+Math.sin(t*.5+i)*18,y=w[1]+w[2]*.7-k*w[2]*1.5,r=16+rnd(i+9)*22,a=Math.sin(k*Math.PI);
 glow(x,y,r,'255,205,150',.35*a);g.strokeStyle='rgba(255,240,220,'+.6*a+')';g.lineWidth=1.4;g.beginPath();g.arc(x,y,r*.7,0,TAU);g.stroke()}}};
var GRADE={lofi:'rgba(235,200,225,.14)',rain:'rgba(90,120,190,.28)',box:'rgba(120,110,200,.16)',sleep:'rgba(70,90,175,.34)',cafe:'rgba(255,190,120,.22)',focus:'rgba(100,150,210,.22)',walk:'rgba(120,120,200,.14)',snow:'rgba(130,175,225,.3)',memory:'rgba(110,120,185,.26)'};
return function(t,au){var beat=au&&!au.paused?.35+.25*Math.pow(Math.max(0,Math.sin(t*TAU*1.2)),3):0;level+=(beat-level)*.1;
 var o=C.ch[0],oy=C.ch[1],s=C.ch[2],w=C.win,m=C.moon,K=1080/832,z=1.01+.01*Math.sin(t*TAU/16),T=E.theme;
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#0e1024';g.fillRect(0,0,1080,1710);
 g.save();g.beginPath();g.rect(0,0,1080,1578);g.clip();g.translate(540,789);g.scale(K*z,K*z);g.translate(-416,-608);
 if(bg.complete)g.drawImage(bg,0,0);if(GRADE[T])tint('multiply',GRADE[T]);
 g.save();g.beginPath();g.arc(w[0],w[1],w[2]*.94,0,TAU);g.clip();if(T!=='morning'){g.globalCompositeOperation='lighter';glow(m[0],m[1],105+40*level,'255,214,140',.2+.2*level)}SKY[T](t,w,m);g.restore();
 g.save();g.globalCompositeOperation='lighter';
 (C.flames||[]).forEach(function(p,i){var f=.8+.12*Math.sin(t*11+i*2)+.08*Math.sin(t*23.7+i);glow(p[0],p[1],T==='snow'?190:115,'255,150,55',(T==='snow'?.2:.11)*f);glow(p[0],p[1],18*f,'255,205,110',.6*f)});
 (C.lamp||[]).forEach(function(p){glow(p[0],p[1],90+40*level,'255,190,90',.24+.1*Math.sin(t*1.6))});
 if(T==='rain'||T==='lofi')glow(770,860,230,'255,180,90',.2+.03*Math.sin(t*2));g.restore();
 var br=1+(T==='sleep'?.007:.004)*Math.sin(t*TAU/(T==='sleep'?6:4.6));
 g.save();g.translate(o+700*s,oy+1665*s);g.scale(1,br);g.translate(-700*s,-1665*s);g.scale(s,s);if(ch.complete)g.drawImage(ch,0,0);
 var sl=T==='sleep'?1:(t%5.3<.28?Math.sin(t%5.3/.28*Math.PI):0);
 if(sl>.02)[[519,1482,23,22,.12],[598,1498,21,20,.2]].forEach(function(e){g.save();g.translate(e[0],e[1]);g.rotate(e[4]);var rx=e[2],ry=e[3],y=-ry+1.35*ry*sl;g.beginPath();g.ellipse(0,0,rx,ry,0,0,TAU);g.clip();g.fillStyle='#2a2223';g.beginPath();g.moveTo(-rx-4,-ry-4);g.lineTo(rx+4,-ry-4);g.lineTo(rx+4,y);g.quadraticCurveTo(0,y+15,-rx-4,y);g.fill();if(sl>.95)g.fillRect(-rx-4,-ry,2*rx+8,2*ry);g.strokeStyle='#070506';g.lineWidth=3.5;g.lineCap='round';g.beginPath();g.moveTo(-rx+3,y);g.quadraticCurveTo(0,y+15,rx-3,y);g.stroke();g.restore()});
 g.globalCompositeOperation='lighter';
 for(var i=0;i<9;i++){var k=(t*.12+i/9)%1;glow(722+Math.sin(k*6+t*.7)*55*k,822-k*(T==='cafe'||T==='snow'?320:220),4+k*16,'225,220,245',(T==='cafe'||T==='snow'?.24:.13)*Math.sin(k*Math.PI))}
 glow(570,1445,34+8*Math.sin(t*2),'255,200,90',.25+.18*Math.sin(t*2));g.restore();
 g.save();g.globalCompositeOperation='lighter';
 if(T==='lofi'||T==='cafe'||T==='box')for(var n=0;n<9;n++){var u=(t*.09+n/9)%1;note(n,80+rnd(n+3)*680+Math.sin(u*7+n)*26,900-u*700,Math.sin(u*Math.PI)*.85,22+rnd(n)*14,'255,222,150')}
 if(T==='morning'){tint('soft-light','rgba(255,200,120,.45)');g.globalCompositeOperation='lighter';for(var h=0;h<3;h++){g.fillStyle='rgba(255,225,160,'+(.05+.02*Math.sin(t*.7+h))+')';g.beginPath();g.moveTo(520+h*80,120);g.lineTo(580+h*80,120);g.lineTo(150+h*170,1216);g.lineTo(40+h*170,1216);g.fill()}
  for(var d=0;d<55;d++)glow((rnd(d)*832+t*7)%832,(rnd(d+1)*1100+Math.sin(t*.5+d)*25),3+rnd(d+2)*4,'255,235,180',.55)}
 if(T==='focus'||T==='walk'||T==='sleep'||T==='box')for(var f=0;f<16;f++){var v=(t*(.02+rnd(f+90)*.02)+rnd(f+91))%1;glow(rnd(f+92)*832+Math.sin(t*.6+f)*18,1190-v*980,4+level*5,T==='focus'?'170,220,255':'255,215,130',Math.sin(v*Math.PI)*.7)}
 if(T==='sleep'){g.font='bold 24px sans-serif';for(var zz=0;zz<3;zz++){var y2=(t*.25+zz/3)%1;g.fillStyle='rgba(225,235,255,'+Math.sin(y2*Math.PI)+')';g.fillText('z',o+690*s+y2*34,oy+1390*s-y2*80)}}
 g.restore();g.restore();
 var q=g.createLinearGradient(0,1500,0,1580);q.addColorStop(0,'rgba(14,16,36,0)');q.addColorStop(1,'#0e1024');g.fillStyle=q;g.fillRect(0,1500,1080,80);
 g.textAlign='center';g.fillStyle='#f7ead0';g.font='bold 54px sans-serif';g.fillText(E.title,540,1638);g.fillStyle='#e8c77e';g.font='30px sans-serif';g.fillText('ลูน่า · Moonlight City',540,1686)}}
var tm,ALL=CFGS.map(function(c){return c.title}).concat(EXTRA.map(function(e){return e.title}));
var cur=0,live=null,own=null,ov,cv,draw,raf=0,t0=0,cache={},ch;
function img(f){var i=new Image();i.src=BASE+f;return i}
function idx(a){var u=(a&&(a.currentSrc||a.src))||'';for(var i=0;i<3;i++)if(u.indexOf(FILES[i])>-1)return i;for(var j=0;j<EXTRA.length;j++)if(EXTRA[j].file&&u.indexOf(EXTRA[j].file)>-1)return 3+j;return -1}
function radio(){var p=document.getElementById('mcm');if(!p)return -1;var h=p.querySelector('[data-r=title]');return h?ALL.indexOf(h.textContent.trim()):-1}
function radioOn(){var p=document.getElementById('mcm');return !!p&&p.classList.contains('mcm-on')}
var last=-1;function watch(){var i=radioOn()?radio():-1;if(i!==last){last=i;if(i>-1){if(ov&&!ov.hidden)show(i);else cur=i;pill(true)}}}
function seen(a){var i=idx(a);if(i<0)return;live=a;if(ov&&!ov.hidden)show(i);else cur=i;pill(true)}
var op=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){var a=this,r=op.apply(a,arguments);setTimeout(function(){seen(a)},0);return r};
document.addEventListener('play',function(e){seen(e.target)},true);
function scene(i){if(!ch)ch=img('char.webp');if(!cache[i]){if(i<3)cache[i]=factory(cv,CFGS[i],img('base'+(i+1)+'.jpg'),ch);else{var e=EXTRA[i-3];cache[i]=factory2(cv,e,CFGS[e.base-1],img('base'+e.base+'.jpg'),ch)}}return cache[i]}
function show(i){cur=i;draw=scene(i);ov.querySelector('select').value=i}
function playing(){return (radioOn()&&radio()===cur)||(!!live&&!live.paused&&idx(live)===cur)}
function file(){return cur<3?FILES[cur]:EXTRA[cur-3].file}
function toggle(){var M=window.MoonlightMusic;
 clearTimeout(tm);if(playing()){if(radioOn()&&M)M.pause();if(live&&!live.paused)live.pause();return}
 if(M&&M.playByTitle){if(own)own.pause();M.playByTitle(ALL[cur]);clearTimeout(tm);tm=setTimeout(function(){if(!playing())mine()},900)}else mine()}
function mine(){var f=file();if(!f){alert('เพลงนี้เล่นได้จาก Moonlight Radio ที่หน้าหลักของเมืองค่ะ');return}if(!own)own=new Audio();if(idx(own)!==cur)own.src=MUSIC+f+'.mp3';own.play().catch(function(){})}
function pick(i){var was=playing();if(was){var M=window.MoonlightMusic;if(radioOn()&&M)M.pause();if(live&&!live.paused)live.pause()}show(i);if(was)toggle()}
function loop(ms){if(!ov||ov.hidden)return;if(!t0)t0=ms;var t=(ms-t0)/1000,el=live&&!live.paused&&idx(live)===cur?live:null;draw(t,el||(playing()?{paused:false,currentTime:t,duration:180}:null));
 ov.querySelector('.mls-play').textContent=playing()?'❚❚ พักเพลง':(cur<3?'▶ ฟังลูน่าร้อง':'▶ ฟังเพลง');raf=requestAnimationFrame(loop)}
function build(){var st=document.createElement('style');st.textContent=
 '.mls-ov{position:fixed;inset:0;z-index:2147483000;background:#0e1024;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:8px;box-sizing:border-box}.mls-ov[hidden],.mls-pill[hidden]{display:none}'+
 '.mls-ov canvas{max-width:100%;min-height:0;flex:0 1 auto;max-height:calc(100% - 100px);aspect-ratio:1080/1710;border-radius:14px}'+
 '.mls-ov select{font:600 15px sans-serif;border:1px solid #e8c77e;border-radius:12px;padding:9px;background:#1b1f42;color:#f7ead0;max-width:92vw}.mls-row{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.mls-ov button,.mls-pill{font:600 14px/1.2 sans-serif;border:1px solid #e8c77e;border-radius:999px;padding:9px 14px;background:#1b1f42;color:#f7ead0;cursor:pointer}'+
 '.mls-ov button[aria-pressed=true],.mls-ov .mls-play{background:#f4c973;color:#1b1f42}.mls-pill{position:fixed;right:10px;bottom:150px;z-index:99990;box-shadow:0 4px 16px #0008}'+
 '.mls-card{display:block;width:min(560px,calc(100% - 24px));margin:18px auto;padding:0;border:1px solid #e8c77e;border-radius:18px;overflow:hidden;background:#141833;color:#f7ead0;cursor:pointer;text-align:center;font:inherit;position:relative;z-index:2}'+
 '.mls-card img{display:block;width:100%;height:230px;object-fit:cover;object-position:50% 38%}.mls-card b{display:block;font-size:18px;padding:12px 8px 2px}.mls-card span{display:block;font-size:13px;opacity:.85;padding:0 8px 14px}';
 document.head.appendChild(st)}
function open(i){if(!ov){ov=document.createElement('div');ov.className='mls-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','ภาพมีชีวิตประกอบเพลงของลูน่า');
 ov.innerHTML='<div class="mls-row"><select aria-label="เลือกเพลง">'+ALL.map(function(n,k){return '<option value="'+k+'">'+(k+1)+'. '+n+'</option>'}).join('')+'</select></div><canvas width="1080" height="1710"></canvas><div class="mls-row"><button type="button" class="mls-play"></button><button type="button" class="mls-x">✕ ปิด</button></div>';
 cv=ov.querySelector('canvas');ov.querySelector('.mls-play').onclick=toggle;ov.querySelector('.mls-x').onclick=function(){ov.hidden=true;cancelAnimationFrame(raf)};
 ov.querySelector('select').onchange=function(){pick(+this.value)}}
 /* a modal dialog sits above everything else, so mount inside it when one is open */
 var d=document.querySelector('dialog[open]');(d||document.body).appendChild(ov);ov.hidden=false;cancelAnimationFrame(raf);show(i==null?cur:i);raf=requestAnimationFrame(loop)}
var pl;function pill(on){if(!pl){pl=document.createElement('button');pl.type='button';pl.className='mls-pill';pl.textContent='🎨 ภาพมีชีวิตของเพลงนี้';pl.onclick=function(){open()};document.body.appendChild(pl)}pl.hidden=!on;
 clearTimeout(pl.t);pl.t=setTimeout(function(){if(!live||live.paused)pl.hidden=true},15000)}
function card(){var b=document.createElement('button');b.type='button';b.className='mls-card';
 b.innerHTML='<img alt="ลูน่ากับลูมิข้างหน้าต่างยามค่ำ" loading="lazy" src="'+BASE+'card.jpg"><b>🌙 ฟังลูน่าร้องเพลง · ภาพมีชีวิต</b><span>13 เพลง ภาพวาดอนิเมะที่ขยับไปกับเพลง</span>';b.onclick=function(){open()};return b}
function place(){if(document.querySelector('.mls-card'))return;
 if(/lunahouse/.test(location.pathname)){var h=document.querySelector('[role=alert]'),box=document.body;box.insertBefore(card(),box.firstChild);return}
 var m=document.querySelector('main');if(!m)return;var at=document.getElementById('music');
 while(at&&at.parentNode!==m)at=at.parentNode;m.insertBefore(card(),at||null)}
function room(){var t=document.getElementById('explorerTitle'),a=document.getElementById('placeActions'),d=document.getElementById('cityExplorer');if(!t||!a||!d||!d.open)return;
 var b=a.querySelector('.mls-entry'),is=/ลูน่า|Luna/.test(t.textContent);
 if(is&&!b){b=document.createElement('button');b.type='button';b.className='button cream mls-entry';b.textContent='🎨 ฟังลูน่าร้อง · ภาพมีชีวิต';b.onclick=function(){open()};a.appendChild(b)}else if(!is&&b)b.remove()}
function init(){setInterval(watch,800);build();place();room();var k=0;new MutationObserver(function(){clearTimeout(k);k=setTimeout(function(){place();room()},60)}).observe(document.body,{childList:true,subtree:true,characterData:true})}
window.LunaScenes={open:open};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
