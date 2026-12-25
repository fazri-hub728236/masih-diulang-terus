// 4. 8.70-10.90 Plum and dim orange. The room fills with papers up to the ceiling, slowly, as if under water.
const D=require('./dasar.js'),T=require('./tokoh.js'),B=require('./benda.js');
const {W,H,TAU,cl,lerp,sm,ease,sj,mixc,rgb,sR,nz,glow,gelap,sinar,lukis,cuci,mekar,kam,ayun,lin,kabur}=D;const {sin,cos,PI,abs}=Math;
const S=560,GY=1378,KT=[[250,226,204],[176,120,128]],KT2=[[214,176,186],[126,78,112]];
const LB=Array.from({length:64},(_,i)=>{const q=sR(i,3);return{x:60+960*sR(i,1),y:1360-1290*q,lahir:8.15+2.0*q*q+.45*sR(i,2),s:78+74*sR(i,4),r:TAU*sR(i,5),f:sR(i,6)*6,z:sR(i,7),sd:i*1.37+2}});
const lem=(g,p,t)=>{const u=sm((t-p.lahir)/1.1);if(u<=0)return;const x=p.x+34*sin(t*.55+p.sd)+16*nz(t*.4,p.sd),y=p.y+(1-u)*230+22*sin(t*.7+p.sd*2.1),dx=x-540,dy=y-1090,d=Math.hypot(dx/330,dy/400),dor=p.z>.62?(Math.hypot(dx/390,(y-1180)/330)<1?(1-Math.hypot(dx/390,(y-1180)/330))*390:0):d<1?(1-d)*230:0;const X=x+(dx>=0?1:-1)*dor,teks=y>250&&y<560&&abs(X-540)<330?.55:1;g.save();g.globalAlpha=u*teks*(.62+.38*p.z);B.lembar(g,X,y,p.s*(.75+.5*p.z),p.r+.22*sin(t*.5+p.sd)+t*.05,p.f+.35*sin(t*.42+p.sd*1.3),p.z>.45?KT:KT2,p.sd);g.restore()};
function gambar(g,t){const u=lin(t,8.4,11.2),C=kam(1.0+.055*sm(u),540,985),sw=ayun(t),L=.62+.06*nz(t*.8,2)+.10*sw;g.save();C.pakai(g);
  let G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,rgb([44,22,54]));G.addColorStop(.5,rgb([92,46,84]));G.addColorStop(1,rgb([46,20,50]));g.fillStyle=G;g.fillRect(-100,-100,W+200,H+200);
  // small room: side walls, ceiling, floor
  g.fillStyle=rgb([56,28,64]);g.beginPath();g.moveTo(-60,-60);g.lineTo(150,190);g.lineTo(150,1262);g.lineTo(-60,1540);g.fill();g.beginPath();g.moveTo(W+60,-60);g.lineTo(930,190);g.lineTo(930,1262);g.lineTo(W+60,1540);g.fill();g.fillStyle=rgb([36,18,46]);g.beginPath();g.moveTo(-60,-60);g.lineTo(W+60,-60);g.lineTo(930,190);g.lineTo(150,190);g.fill();G=g.createLinearGradient(0,1262,0,H);G.addColorStop(0,rgb([112,56,82]));G.addColorStop(1,rgb([50,22,50]));g.fillStyle=G;g.beginPath();g.moveTo(150,1262);g.lineTo(930,1262);g.lineTo(W+320,H+60);g.lineTo(-320,H+60);g.fill();g.strokeStyle=rgb([40,16,46],.35);g.lineWidth=3;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(540+i*92,1262);g.lineTo(540+i*230,H);g.stroke()}
  // door on the left, closed; little window without view on the right
  lukis(g,g=>g.roundRect(196,820,150,442,10),{c:[[104,52,86],[78,38,72]],b:[196,820,346,1262]});g.fillStyle=rgb([240,170,110],.8);g.beginPath();g.arc(326,1056,8,0,TAU);g.fill();lukis(g,g=>g.roundRect(706,800,160,200,10),{c:[[58,30,72],[74,40,86]],b:[706,800,866,1000]});g.strokeStyle=rgb([120,66,98]);g.lineWidth=9;g.strokeRect(706,800,160,200);g.beginPath();g.moveTo(786,800);g.lineTo(786,1000);g.moveTo(706,900);g.lineTo(866,900);g.stroke();
  cuci(g,.55,4,0,0);
  // lamp hangs in the middle
  const lx=540+14*sin(t*.8),ly=650;g.strokeStyle=rgb([30,14,38]);g.lineWidth=5;g.beginPath();g.moveTo(540,150);g.quadraticCurveTo(540,ly-300,lx,ly-52);g.stroke();sinar(g,lx,ly,PI/2+.01*sin(t*.8),900,60,440,[255,176,104],.62*L);glow(g,lx,ly+60,560,[255,160,92],.42*L,620);
  // light under water on the walls
  g.save();g.globalCompositeOperation='lighter';g.lineWidth=7;for(let i=0;i<9;i++){g.strokeStyle=rgb([255,190,140],.020);g.beginPath();for(let x=-40;x<=W+40;x+=40)g.lineTo(x,240+i*118+26*sin(x*.011+t*.8+i*1.9)+14*sin(x*.023-t*.6+i));g.stroke()}g.restore();
  for(const p of LB)if(p.z<.62)lem(g,p,t);
  lukis(g,g=>{g.moveTo(lx-22,ly-56);g.lineTo(lx+22,ly-56);g.quadraticCurveTo(lx+40,ly-20,lx+84,ly+14);g.quadraticCurveTo(lx,ly+34,lx-84,ly+14);g.quadraticCurveTo(lx-40,ly-20,lx-22,ly-56);g.closePath()},{c:[[196,104,76],[140,66,66]],b:[lx-84,ly-56,lx+84,ly+30],nz:260});glow(g,lx,ly+22,74,[255,220,160],.95,34);
  // floor scribbles crawl towards him
  g.strokeStyle=rgb([250,214,190],.20);g.lineWidth=4;g.lineCap='round';for(let i=0;i<5;i++){g.beginPath();B.simpul(g,190+i*175,1470+60*sin(i*2),70,i*2.3+1,t,18);g.stroke()}
  T.bayangan(g,560,GY+4,330,46,[24,8,30],.7);
  // he sits hugging his knees
  const b=.008*sin(t*2.0),hip=[-.17,-.095],n=[-.075,-.455-b],K1=[.165,-.385],A1=[.175,-.052],K2=[.215,-.372],A2=[.235,-.052],H1=[.262,-.205],P={n,p:hip,k:[.035,-.665-b*1.4],ht:.20+.015*sin(t*1.1),hati:[-.030,-.372],hx:.0,muka:{yaw:.42,pitch:.55,buka:.55,senyum:-.7,alis:1,py:.9,merah:.4,kedip:T.kedip(t,2.2)},kaki:[{L:K2,A:A2,tapak:{x:.262,y:0,th:0},jauh:1,lapis:-1},{L:K1,A:A1,tapak:{x:.202,y:0,th:0},lapis:0}],lengan:[{...T.tekuk([-.04,-.40-b],[.215,-.262],1),jauh:1,lapis:-1,pose:null},{...T.tekuk([.10,-.31],[.215,-.262],1),pose:null,lapis:-1,jauh:1},{...T.tekuk([-.095,-.395-b],[.178,-.232],1),lapis:1,ang:.62,m:-1,tutup:1}]};
  T.tokoh(g,520,GY,S,P,t,{w:{...T.PUTIH,c0:[255,246,238],c1:[214,184,206],edge:[118,66,110],ted:[106,52,104]},lx:.1,rims:[[.05,-1.1,[255,206,150],.45,.7],[-.3,-.1,[92,44,96],.35,.5]],auraC:[255,190,140],aura:.22,hatiTutup:0});
  for(const p of LB)if(p.z>=.62&&p.y<1330)lem(g,p,t);
  // two sheets close to the lens
  kabur(g,9,q=>{C.pakai;for(const[x,y,s,r,sd]of[[70,1560,330,.4,3.3],[1010,1330,300,-.5,5.1]]){const v=sm((t-8.9)/1.6);B.lembar(q,x+20*sin(t*.5+sd),y+(1-v)*500+18*sin(t*.6+sd),s,r+.1*sin(t*.4+sd),.4+.3*sin(t*.4+sd),KT2,sd)}},.80);
  B.cahayaHangat(g,t,30,sj(t,10.02,10.9),21,{x0:110,x1:970,y0:560,y1:1500,t0:10});B.debu(g,t,40,[255,200,160],.4,4);g.restore();mekar(g,.45)}
module.exports={gambar,lapis:{vin:.60,vc:[.12,.04,.16]}};
