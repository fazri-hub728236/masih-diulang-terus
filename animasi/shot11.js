// 11. 29.75-34.35 Cream and dark green with a red thread. The knot in his head runs down his arm into the pen and becomes calm lines.
const D=require('./dasar.js'),T=require('./tokoh.js'),B=require('./benda.js'),AN=require('./anatomi.js');
const {W,H,TAU,cl,lerp,sm,ease,sj,mixc,rgb,sR,nz,glow,gelap,sinar,lukis,kurva,cuci,mekar,kam,ayun,lin,kf,kanvas}=D;const {sin,cos,PI,abs}=Math;
const S=830,KX=500,KY=808,R=.235*S,MER=[204,44,52],HJ=[34,78,62],KR=[250,238,212];
const LW={c0:[255,254,248],c1:[226,222,206],edge:[70,92,78],ted:[96,118,96],pipi:[255,150,150],gurat:[40,54,50]};
// three lines, one for every stroke of the pen that is heard
const BR=[{t0:31.24,t1:32.06,y:1354,x0:424,x1:704},{t0:32.28,t1:32.98,y:1406,x0:418,x1:706},{t0:33.18,t1:33.98,y:1458,x0:412,x1:668}];
const titik=(b,u)=>{const x=lerp(b.x0,b.x1,u),a=u*TAU*9;return[x+9.5*sin(a),b.y-12*(1-cos(a))*(.62+.5*nz(u*10,b.y))+3*sin(u*8)]};
const ujungPena=t=>{const a=BR.map(b=>[lin(t,b.t0,b.t1),b]);for(let i=0;i<3;i++){const b=BR[i];if(t<b.t0){const p=i?titik(BR[i-1],1):[480,1330],q=titik(b,0),t0=i?BR[i-1].t1:29.4,u=sm((t-t0)/(b.t0-t0));return[lerp(p[0],q[0],u),lerp(p[1],q[1],u)-26*(i?sin(PI*u):1-u),0]}if(t<b.t1)return[...titik(b,lin(t,b.t0,b.t1)),1]}const p=titik(BR[2],1),u=sm((t-BR[2].t1)/.6);return[p[0]+26*u,p[1]-26*u,0]};
// knot inside the head, unit = R
const NS=250,SMP=Array.from({length:NS},(_,i)=>[.60*sin(i*.37+4.2*nz(i*.045,3))*(.72+.28*nz(i*.11,5)),-.42+.33*sin(i*.29+1+4.6*nz(i*.05,8))*(.74+.26*nz(i*.13,6))]);
const halus=(g,P)=>{g.moveTo(...P[0]);for(let i=1;i<P.length-1;i++)g.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2)};
const benangG=(g,P,w,a=1)=>{if(P.length<3)return;g.lineCap=g.lineJoin='round';g.strokeStyle=rgb([120,20,34],.35*a);g.lineWidth=w*1.7;g.beginPath();halus(g,P.map(p=>[p[0]+1.5,p[1]+3]));g.stroke();g.strokeStyle=rgb(MER,a);g.lineWidth=w;g.beginPath();halus(g,P);g.stroke();g.strokeStyle=rgb([255,150,140],.5*a);g.lineWidth=w*.28;g.beginPath();halus(g,P.map(p=>[p[0]-1,p[1]-w*.18]));g.stroke()};
function daun(g,x,y,l,rot,c,t,sd){g.save();g.translate(x,y);g.rotate(rot+.05*sin(t*.7+sd));lukis(g,g=>{g.moveTo(0,0);g.bezierCurveTo(l*.25,-l*.24,l*.75,-l*.20,l,0);g.bezierCurveTo(l*.75,l*.16,l*.25,l*.20,0,0)},{c:[mixc(c,[200,220,150],.16),c],b:[0,-l*.2,l,l*.2],garis:.45,garisW:2.5,nz:l*1.4,tepiW:9});g.strokeStyle=rgb([200,220,170],.35);g.lineWidth=2.5;g.beginPath();g.moveTo(l*.04,0);g.quadraticCurveTo(l*.5,-l*.03,l*.95,0);g.stroke();g.restore()}
function gambar(g,t){const u=lin(t,29.4,34.7),C=kam(1.0+.05*sm(u),525,985),sw=ayun(t),b=5*sin(t*1.75);g.save();C.pakai(g);
  let G=g.createLinearGradient(0,0,0,1300);G.addColorStop(0,rgb([226,202,160]));G.addColorStop(1,rgb([242,224,188]));g.fillStyle=G;g.fillRect(-100,-100,W+200,H+200);cuci(g,.38,3,-t*2,0);
  // window light with leaf shadows on the wall
  g.save();g.globalCompositeOperation='soft-light';g.transform(1,.10,-.16,1,150,-40);for(const[x,y,w,h]of[[90,190,300,420],[420,190,300,420],[90,640,300,420],[420,640,300,420]]){g.fillStyle='rgba(255,252,226,.55)';g.fillRect(x,y,w,h)}g.restore();for(let i=0;i<9;i++){const x=820+70*sin(i*2.1),y=300+i*92,a=.16;g.save();g.translate(x+8*sin(t*.6+i),y);g.rotate((i%2?.5:2.6)+.06*sin(t*.7+i));g.fillStyle=rgb([92,122,84],a);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(50,-50,130,-44,190,0);g.bezierCurveTo(130,40,50,42,0,0);g.fill();g.restore()}
  sinar(g,-140,-80,.86,1900,80,430,[255,226,160],.10+.03*sw);
  // plant
  for(const[x,y,l,r,s]of[[930,1180,250,-2.05,1],[930,1180,230,-1.62,2],[930,1190,210,-1.15,3],[925,1190,200,-2.5,4],[935,1190,190,-.8,5],[925,1190,150,-2.86,6]])daun(g,x,y,l,r,[42,92,70],t,s);lukis(g,g=>{g.moveTo(862,1170);g.lineTo(998,1170);g.lineTo(976,1290);g.lineTo(884,1290);g.closePath()},{c:[[214,120,92],[160,76,70]],b:[862,1170,998,1290]});
  // he sits behind the desk
  const lk=cl(kf(t,[[29.75,0],[31.2,.30],[32.06,.52],[32.98,.80],[33.65,1]],x=>x)),pn=ujungPena(t),n=[0,-1.0],Y=KY+1.232*S,oy=b;const rin=sm((t-32.2)/1.8);
  const muka={yaw:.10+.05*sin(t*.6),pitch:.55-.35*rin,buka:kf(t,[[30,.62],[33,.75],[33.9,.08]]),senyum:kf(t,[[30,-.25],[32,.35],[33.8,.95]]),alis:1-sm((t-30.6)/1.6),merah:lerp(.45,.95,rin),py:.9*(1-rin),px:.3,kedip:t<33.2?T.kedip(t,1.4):0};
  const m0=Math.floor(lk*(NS-8)),sis=SMP.slice(m0),gy=1-.25*lk;
  const isi=(q,R)=>{glow(q,-R*.1,-R*.35,R*1.1,[255,240,190],.25+.55*rin,R*.9,'source-over');if(rin>0)for(let i=0;i<8;i++){const a=i*2.4+t*.2,r=R*(.25+.4*sR(i,3));glow(q,r*cos(a),-R*.35+r*.6*sin(a),7,[255,206,110],.8*rin)}if(sis.length>6){const P=sis.map(([x,y],i)=>[R*(x*gy+.02*sin(t*.9+i*.5)),R*((y+.33)*gy-.33+.02*cos(t*.8+i*.43))]);P.unshift([-R*.55,R*1.05],[-R*.70,R*.55],[-R*.80,R*.05],[-R*.66,-R*.28]);const hb=sm((t-33.62)/.4);benangG(q,P.slice(0,Math.max(0,Math.ceil(P.length*(1-hb)))),R*.034)}};
  // writing hand: the wrist follows the tip of the pen
  const u0=.082*S,an=2.02+.05*sin(t*1.1)+(pn[2]?.03*sin(t*9):0),pose=AN.cubit(0),dir=[.50,-.866],gp=[pn[0]+dir[0]*56,pn[1]+dir[1]*56],M={x:0,y:0,u:u0,rot:an+PI/2,m:1,telapak:0,yaw:0,pitch:0,asal:0,persp:.05},of=AN.ujung(M,pose,0),wr=[gp[0]-of[0]-4,gp[1]-of[1]-6],q2=p=>[(p[0]-KX)/S,(p[1]-Y-oy)/S];
  const pena=(h,z,a,k)=>{if(k)return;h.lineCap='round';const p=(d)=>[pn[0]+dir[0]*d,pn[1]+dir[1]*d];h.strokeStyle=rgb([24,50,42]);h.lineWidth=21;h.beginPath();h.moveTo(...p(34));h.lineTo(...p(212));h.stroke();h.strokeStyle=rgb([58,120,94]);h.lineWidth=14;h.beginPath();h.moveTo(...p(36));h.lineTo(...p(210));h.stroke();h.strokeStyle=rgb([250,226,170]);h.lineWidth=15;h.beginPath();h.moveTo(...p(150));h.lineTo(...p(158));h.stroke();h.fillStyle=rgb([226,190,120]);h.strokeStyle=rgb([90,70,50]);h.lineWidth=2.5;h.beginPath();h.moveTo(pn[0],pn[1]);const s=[-dir[1]*8,dir[0]*8],c=p(34);h.lineTo(c[0]+s[0],c[1]+s[1]);h.lineTo(c[0]-s[0],c[1]-s[1]);h.closePath();h.fill();h.stroke()};
  const sh=s=>[s*.070,n[1]+.056],AK={...T.tekuk(sh(1),q2(wr),-1),m:1,ang:an,pose,lapis:1,pegang:pena,jari:1},AL={...T.tekuk(sh(-1),q2([334,1364]),1),m:-1,ang:1.12,pose:'santai',lapis:1};
  const P={n,p:[0,-.60],k:[.004*sin(t*.8),-1.232-.0*b],ht:.05+.02*sin(t*.7)-.03*rin,hati:[0,n[1]+.125],muka,kaki:[],lengan:[]},opt={w:LW,lx:-.6,isiKepala:isi,rims:[[-.35,-1.45,[255,244,206],.35,.6]],auraC:[255,240,200],aura:.12+.22*rin};
  T.tokoh(g,KX,Y+oy,S,P,t,opt);
  // desk in front of him
  lukis(g,g=>{g.moveTo(-60,1236);g.lineTo(W+60,1236);g.lineTo(W+60,1628);g.lineTo(-60,1628);g.closePath()},{c:[[48,104,82],[34,78,62]],b:[0,1236,W,1628],garis:.4,nz:900});lukis(g,g=>g.rect(-60,1628,W+120,460),{c:[[26,60,50],[14,36,32]],b:[0,1628,W,1960],garis:.4,nz:900});gelap(g,KX,1250,330,[14,40,32],.45,44,.9);glow(g,300,1300,420,[255,244,190],.12+.03*sw,120);
  // page
  const hal=g=>{g.moveTo(330,1300);g.lineTo(770,1292);g.lineTo(826,1520);g.lineTo(286,1532);g.closePath()};gelap(g,565,1532,310,[10,34,28],.5,30,.7);lukis(g,hal,{c:[[255,250,234],[246,232,204]],b:[286,1292,826,1532],garisC:[120,110,84],garis:.6,nz:700,tepiW:10});g.strokeStyle=rgb([120,150,130],.28);g.lineWidth=2.5;for(const b of BR){g.beginPath();g.moveTo(b.x0-22,b.y+14);g.lineTo(764+(b.y-1330)*.22,b.y+10);g.stroke()}
  glow(g,560,1410,300,[255,240,190],.22*rin,140);
  for(const b of BR){const k=lin(t,b.t0,b.t1);if(k<=0)continue;const n=Math.max(4,Math.round(150*k)),L=[];for(let i=0;i<=n;i++)L.push(titik(b,k*i/n));L.push(L[L.length-1]);benangG(g,L,6)}
  // arms over the desk
  T.tokoh(g,KX,Y+oy,S,{...P,lengan:[AL,AK]},t,{...opt,hanyaLengan:1,nama:'lengan'});
  // thread runs from the neck over the shoulder, down the arm, into the pen
  const Q=p=>[KX+p[0]*S,Y+oy+p[1]*S],leher=[KX-R*.42,KY+R*.93+oy],A=T.alur(Q(AK.S),Q(AK.E),Q(AK.H),[10,10,10],.34).map(p=>[p.x+5*sin(p.y*.03+t*1.1),p.y-6]),J=[leher,[KX-R*.30,KY+R*1.13+oy],[KX,KY+R*1.20+oy],...A,[lerp(wr[0],gp[0],.55)+6,lerp(wr[1],gp[1],.55)-4],gp,[pn[0],pn[1]]],maju=sm((t-29.86)/1.30),jm=Math.max(3,Math.round(J.length*maju));const habis=sm((t-33.62)/.45),mulai=Math.round((J.length-3)*habis);if(maju>0&&jm-mulai>3)benangG(g,J.slice(mulai,jm),7);
  if(maju>0&&maju<1){const p=J[Math.min(jm,J.length)-1];glow(g,p[0],p[1],34,[255,170,150],.8)}
  B.cahayaHangat(g,t,14,1,91,{x0:80,x1:1000,y0:560,y1:1240,t0:29.5,c:[255,214,130],k:.8});B.debu(g,t,36,[255,250,220],.5,12);g.restore();mekar(g,.14)}
module.exports={gambar,lapis:{vin:.36,vc:[.42,.40,.24],angkat:0,hangat:.15}};
