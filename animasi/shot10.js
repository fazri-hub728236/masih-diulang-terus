// 10. 27.05-29.75 Midnight blue and soft peach. Leaning against his smaller, younger self under one blanket.
const D=require('./dasar.js'),T=require('./tokoh.js'),B=require('./benda.js'),SL=require('./selimut.js');
const {W,H,TAU,cl,lerp,sm,ease,sj,mixc,rgb,sR,nz,glow,gelap,sinar,lukis,kurva,cuci,mekar,kam,ayun,lin,kf,detak}=D;const {sin,cos,PI,abs}=Math;
const BB={c0:[255,246,240],c1:[206,196,232],edge:[74,66,134],ted:[60,52,122],pipi:[255,150,150],gurat:[56,40,86]};
const BES={x:420,k:1012,R:142},KCL={x:664,k:1100,R:108};
function gambar(g,t){const u=lin(t,26.7,30.1),C=kam(1.0+.045*sm(u),540,1008),sw=ayun(t),L=1+.05*nz(t*1.1,2)+.05*sw;g.save();C.pakai(g);
  let G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,rgb([18,24,66]));G.addColorStop(.55,rgb([40,48,104]));G.addColorStop(1,rgb([26,26,70]));g.fillStyle=G;g.fillRect(-100,-100,W+200,H+200);cuci(g,.5,1);
  // night window with a round top
  const wx=500,wy=600,ww=640,wh=560,win=g=>{g.moveTo(wx-ww/2,wy+wh);g.lineTo(wx-ww/2,wy+150);g.bezierCurveTo(wx-ww/2,wy-40,wx+ww/2,wy-40,wx+ww/2,wy+150);g.lineTo(wx+ww/2,wy+wh);g.closePath()};
  lukis(g,win,{c:[[12,18,62],[44,64,136],[126,126,176]],b:[wx-ww/2,wy,wx+ww/2,wy+wh],garis:0,noda:.5,dalam:g=>{for(let i=0;i<70;i++){const x=wx-ww/2+ww*sR(i,1),y=wy+wh*.95*sR(i,2),s=1.2+2.6*sR(i,3)**2,b=.55+.45*sin(t*(.8+sR(i,4))+i*2);glow(g,x,y,s*5,[214,224,255],.40*b);g.fillStyle=rgb([255,252,240],.9*b);g.beginPath();g.arc(x,y,s*.62,0,TAU);g.fill()}
    glow(g,650,730,130,[255,236,206],.55);g.fillStyle=rgb([255,244,220]);g.beginPath();g.arc(650,730,44,-2.05,1.30);g.quadraticCurveTo(684,712,650+44*cos(-2.05),730+44*sin(-2.05));g.closePath();g.fill();
    for(const[x,y,w]of[[330,1000,190],[720,1040,230],[520,1080,210]])gelap(g,x+16*sin(t*.2+x),y,w,[150,150,204],.34,w*.32,1.1);const u=lin(t,28.0,29.1);if(u>0&&u<1){const X=lerp(300,560,u),Y=lerp(690,790,u);const q=g.createLinearGradient(X-130,Y-50,X,Y);q.addColorStop(0,'rgba(255,250,230,0)');q.addColorStop(1,rgb([255,250,230],.8*sin(PI*u)));g.strokeStyle=q;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(X-130,Y-50);g.lineTo(X,Y);g.stroke()}}});
  g.strokeStyle=rgb([84,84,148]);g.lineWidth=16;g.lineJoin='round';g.beginPath();win(g);g.stroke();g.lineWidth=9;g.beginPath();g.moveTo(wx,wy+8);g.lineTo(wx,wy+wh);g.moveTo(wx-ww/2,wy+270);g.lineTo(wx+ww/2,wy+270);g.stroke();g.strokeStyle=rgb([150,146,200],.4);g.lineWidth=3;g.beginPath();win(g);g.stroke();
  // curtains move in slow air
  g.strokeStyle=rgb([130,112,168]);g.lineWidth=13;g.lineCap='round';g.beginPath();g.moveTo(20,556);g.lineTo(980,556);g.stroke();
  for(const s of[-1,1]){const X=wx+s*(ww/2+18),a=14*sin(t*.55+s);lukis(g,g=>{g.moveTo(X-s*26,560);g.lineTo(X+s*104,560);g.bezierCurveTo(X+s*112,820,X+s*(98)+a*.4,1060,X+s*92+a,1330);g.quadraticCurveTo(X+s*30+a,1350,X-s*18+a,1324);g.bezierCurveTo(X-s*12+a*.5,1060,X-s*36,820,X-s*26,560);g.closePath()},{c:[[88,82,150],[52,50,112]],b:[X-110,560,X+110,1340],garis:.4,nz:500,dalam:g=>{g.strokeStyle=rgb([36,34,90],.45);g.lineWidth=5;for(const k of[10,42,74]){g.beginPath();g.moveTo(X+s*k,560);g.quadraticCurveTo(X+s*(k+8),940,X+s*k+a,1340);g.stroke()}}})}
  // floor and big cushion behind them
  G=g.createLinearGradient(0,1440,0,H);G.addColorStop(0,rgb([62,54,108]));G.addColorStop(1,rgb([24,22,62]));g.fillStyle=G;g.fillRect(-100,1440,W+200,H);
  lukis(g,g=>{g.moveTo(150,1530);g.bezierCurveTo(90,1240,190,1130,420,1140);g.bezierCurveTo(620,1120,840,1130,890,1290);g.bezierCurveTo(930,1400,920,1500,880,1550);g.closePath()},{c:[[112,98,166],[66,58,122]],b:[100,1130,920,1550],garis:.45,nz:760});
  // lamp on the right
  const lx=876,ly=1250;T.bayangan(g,lx,1478,90,16,[14,12,44],.6);g.fillStyle=rgb([120,74,92]);g.beginPath();g.ellipse(lx,1470,46,12,0,0,TAU);g.fill();g.fillRect(lx-6,ly+40,12,190);glow(g,lx-40,ly+40,560,[255,184,134],.50*L,520);lukis(g,g=>{g.moveTo(lx-38,ly-70);g.lineTo(lx+38,ly-70);g.lineTo(lx+76,ly+56);g.quadraticCurveTo(lx,ly+76,lx-76,ly+56);g.closePath()},{c:[[255,226,190],[250,176,130]],b:[lx-76,ly-70,lx+76,ly+70],garisC:[150,84,90],nz:240});glow(g,lx,ly+10,120,[255,226,180],.75*L,100);
  // bodies
  const nB=5*sin(t*1.75),nK=4*sin(t*1.75-.5),tar=ease((t-27.10)/1.05),mk=(c,n,nm,lean,muka,ht)=>{const S=c.R/.235,ny=c.k+c.R+n*.4;return{S,ny,P:{n:[0,0],p:[-lean*.10,.44],k:[lean*.055,-.232],ht,hati:[-.004,.125],muka,kaki:[],lengan:[]},nm}};
  const kd=T.kedip(t,1.0),bm=mk(BES,nB,'b',1,{yaw:.02,pitch:.35,buka:kf(t,[[28.2,.9],[28.8,.05]]),senyum:.85,merah:.95,kedip:kd,py:.8,px:.8},.17),km=mk(KCL,nK,'k',-1,{yaw:-.16,pitch:.2,buka:kf(t,[[27.6,1],[28.1,.05]]),senyum:.95,merah:1,kedip:T.kedip(t,.2),px:-.5},-.20);
  const op=c=>({w:BB,lx:.6,rims:[[.42,-.1,[255,206,160],.60,.55],[-.4,.1,[70,74,150],.42,.5]],auraC:[255,210,184],aura:.20,auraR:.8,nama:c,hatiTutup:0});
  T.tokoh(g,BES.x,bm.ny,bm.S,bm.P,t,op('b'));T.tokoh(g,KCL.x,km.ny,km.S,km.P,t,op('k'));
  // one blanket over both: the arms are under it, the hands come over the edge and pull it up
  const e=x=>lerp(1392,1284,tar)-24*Math.max(0,1-abs(x-BES.x)/260)+14*Math.max(0,1-abs(x-KCL.x)/190)+6*sin(x*.021+t*.7)+nB*.6;
  const La=D.kanvas('lenganselimut'),h=La.g;for(const[c,m]of[[KCL,km],[BES,bm]])for(const s of[-1,1])SL.lenganBawah(h,c.x+s*.066*m.S,m.ny+.058*m.S,m.S,s,BB,{ys:[900,1500]});h.globalCompositeOperation='source-atop';glow(h,900,1240,460,[255,206,160],.42,420,'source-atop');h.globalCompositeOperation='source-over';g.drawImage(La.c,0,0);
  T.hati(g,BES.x-.004*bm.S,bm.ny+.125*bm.S,.052*bm.S,t,1,.6);T.hati(g,KCL.x+.004*km.S,km.ny+.125*km.S,.052*km.S,t,1,.6);
  SL.selimut(g,{t,x0:226,x1:826,e,bx0:128,bx1:950,by:1626,c:[[255,206,178],[240,160,142],[176,104,128]],lutut:[[350,1440,150,120],[500,1455,120,110],[640,1475,100,92],[742,1482,86,84]],lipat:[[300,90,236,1600],[430,110,420,1610],[572,100,590,1604],[700,110,742,1590],[800,100,880,1570]],dalam:g=>{for(let i=0;i<16;i++){const x=190+((i*197)%720),y=1390+((i*83)%210),r=9+5*sR(i,4);g.save();g.translate(x,y+nB*.5);g.rotate(i);g.fillStyle=rgb([255,238,214],.62);g.beginPath();for(let k=0;k<10;k++){const q=k%2?r*.45:r;g.lineTo(q*cos(k*PI/5),q*sin(k*PI/5))}g.closePath();g.fill();g.restore()}for(const[m,c]of[[bm,BES],[km,KCL]])glow(g,c.x,e(c.x)+40,m.S*.17,D.PINK,.22+.22*detak(t),m.S*.13,'source-over')}});
  for(const[c,m,a,b]of[[BES,bm,-.135,.120],[KCL,km,-.105,.150]])for(const s of[-1,1]){const x=c.x+(s<0?a:b)*m.S;SL.tanganTepi(g,x,e(x)+2,.070*m.S,s,BB,{isi:[250,232,228]})}
  // heads again above the arms so that no hand touches a face
  B.cahayaHangat(g,t,20,1,71,{x0:120,x1:1000,y0:620,y1:1500,t0:26.5,c:[255,206,160]});B.debu(g,t,36,[255,226,200],.45,8);g.restore();mekar(g,.34)}
module.exports={gambar,lapis:{vin:.52,vc:[.06,.07,.24]}};
