// 9. 23.45-27.05 Teal and warm yellow. The lid opens; crumpled papers unfold and fly away as paper birds.
const D=require('./dasar.js'),T=require('./tokoh.js'),B=require('./benda.js');
const {W,H,TAU,cl,lerp,sm,ease,sj,mixc,rgb,sR,nz,glow,gelap,sinar,lukis,kurva,jalur,cuci,mekar,kam,ayun,lin,kf}=D;const {sin,cos,PI,abs}=Math;
const S=790,GY=1772,JX=540,JY=1340,JW=232,JH=216,KN=[[255,250,228],[236,184,110]],KN2=[[250,240,214],[206,164,122]];
// papers: when they leave the jar, side, way through the air
const BR=[[24.16,-1,150,700,1],[24.28,1,935,770,1.05],[24.42,-1,235,985,.8],[24.55,1,850,1010,.85],[24.72,-1,70,430,.95],[24.90,1,990,470,.9],[25.12,-1,190,1190,.7],[25.30,1,905,1240,.72],[25.55,-1,120,860,.8],[25.80,1,960,880,.8],[26.1,-1,250,620,.7]];
const jalan=(i,t)=>{const[t0,d,x,y,z]=BR[i],a=t-t0;const K=[[0,[JX+d*20,JY-JH-10]],[.75,[JX+d*165,JY-JH-95-20*(i%3)]],[1.7,[lerp(JX,x,.80),lerp(JY-JH-100,y,.55)]],[2.9,[x,y]],[4.6,[x+d*150,y-250]]];return jalur(a,K)};
function burung(g,i,t){const[t0,d,x,y,z]=BR[i],a=t-t0;if(a<0)return;const p=jalan(i,t),q=jalan(i,t+.08),v=[q[0]-p[0],q[1]-p[1]],k=kf(a,[[.22,0],[.80,1],[1.02,1],[1.62,2]],sm),s=lerp(38,lerp(60,82,z),sm(a/1.3))*z*1.05,sd=i*1.7+3;const arah=i%4===3?-d:d;const rot=lerp(sd+a*.9,0,sm(cl(k-.6)/1))+(k>1?cl(v[1]/40,-.5,.4)*arah*.6:0);glow(g,p[0],p[1],s*2.0,[255,226,140],.26*sm(a/.4));B.kertasHidup(g,p[0],p[1],s,rot,k,.15+.85*sin(a*4.3+i*1.1)*sm((a-1.2)/.4),sd,i%3?KN:KN2,{hadap:arah,a:sm(a/.16)})}
function gambar(g,t){const u=lin(t,23.1,27.4),C=kam(1.06-.05*sm(u),540,1010-14*u),sw=ayun(t),bukaT=ease((t-24.06)/.62),cah=sm((t-24.05)/.5);g.save();C.pakai(g);
  let G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,rgb([20,98,108]));G.addColorStop(.42,rgb([44,134,138]));G.addColorStop(.74,rgb([128,178,150]));G.addColorStop(1,rgb([236,196,104]));g.fillStyle=G;g.fillRect(-100,-100,W+200,H+200);
  glow(g,540,1120,820,[255,206,96],.10+.12*cah+.05*sw,760);for(let i=0;i<6;i++)sinar(g,840,-160,1.62+i*.17+.02*sin(t*.4+i),2100,30,120+30*(i%3),[255,226,140],(.09+.07*(i%2))*(.6+.6*cah));
  // soft clouds
  for(const[x,y,w,a]of[[150,640,260,.30],[930,560,300,.26],[800,1080,340,.24],[180,1160,300,.24]]){const X=x+14*sin(t*.24+y);for(const[q,s]of[[-.5,.55],[0,.8],[.5,.6]])gelap(g,X+q*w,y-20*s,w*.62*s,[236,246,222],a,w*.30*s,1.1)}cuci(g,.42,2,-t*5,0);
  // meadow
  lukis(g,g=>{g.moveTo(-60,1640);g.bezierCurveTo(240,1570,420,1610,620,1590);g.bezierCurveTo(820,1570,960,1600,1140,1560);g.lineTo(1140,H+60);g.lineTo(-60,H+60);g.closePath()},{c:[[226,196,96],[64,138,120]],b:[0,1570,W,H],garis:.2,nz:900});g.lineCap='round';for(let i=0;i<120;i++){const x=1100*sR(i,1)-10,y=1625+260*sR(i,2),h=22+30*sR(i,3),s=sin(t*.9+x*.012)*9;g.strokeStyle=rgb(i%3?[78,150,122]:[248,220,130],.55);g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+s*.3,y-h*.6,x+s,y-h);g.stroke()}
  for(const i of[8,9,4,5])burung(g,i,t);
  if(cah>0){glow(g,JX,900,520,[255,206,96],.18*cah,620);for(let i=0;i<5;i++)sinar(g,JX,JY-JH,-PI/2+(i-2)*.36+.03*sin(t*.5+i),1000,30,120,[255,196,84],.24*cah)}
  T.bayangan(g,540,GY+2,190,26,[30,84,82],.55);
  const lega=sm((t-24.35)/1.3),b=.007*sin(t*1.9),napas=.012*sm((t-24.4)/.7)*(1-sm((t-25.3)/.9)),n=[0,-1.02-b-napas],y0=(JY-GY)/S;
  const L=[-1,1].map(s=>({...T.tekuk([s*.068,n[1]+.055],[s*(JW/2/S+.040),y0+.118],-s),m:s>0?1:-1,ang:s>0?PI+.10:-.10,pose:'gelas',lapis:1,lepas:0}));
  const P={n,p:[0,-.64],k:[.012*sin(t*.8)*lega,n[1]-.232+.012*(1-lega)],ht:lerp(0,.05*sin(t*.9),lega),kepalaAkhir:0,muka:{yaw:lerp(0,.16*sin(t*.7),lega),pitch:lerp(.35,-.25,lega),buka:kf(t,[[24.3,.55],[24.8,1],[25.7,1],[26.1,.05]]),senyum:kf(t,[[24.3,-.85],[25.3,.9]]),alis:1-sm((t-24.4)/.8),py:lerp(.8,-.6,lega),merah:lerp(.4,.95,lega),kedip:t<25.6?T.kedip(t,.55):0,mulut:.8*D.ada(t,24.6,25.15,.25,.3)},kaki:[-1,1].map(s=>({P:[s*.045,-.64],L:[s*.064,-.345],A:[s*.068,-.052],tapak:{depan:1,x:s*.072,y:0,m:s},lapis:0})),lengan:L,hati:[0,n[1]+.080]};
  const lidY=JY-JH-3,lk=ease((t-24.06)/2.6),lx=JX-lerp(0,300,sm((t-24.2)/2.1)),ly=lidY-70*bukaT*(1-sm((t-24.8)/1.8))+452*ease((t-24.75)/2.0)+3*sin(t*1.3)*bukaT,lr=-.05*bukaT-1.02*sin(PI*cl((t-24.2)/2.55))*.55;
  const topl=h=>{B.toples(h,JX,JY,JW,JH,{c:[255,246,214],gc:[96,96,84],dalam:mixc([128,112,92],[244,176,74],.35+.65*cah),isiA:.92,isi:h=>{glow(h,0,-JH*.4,150,[255,214,110],.25+.40*cah);const tinggal=[[-72,-32,36],[-2,-30,37],[68,-32,36],[-38,-80,36],[34,-82,36],[-76,-116,32],[2,-126,34],[74,-120,32],[-34,-168,32],[36,-170,31]];tinggal.forEach(([x,y,s],i)=>{const pg=24.16+(9-i)*.20;if(t<pg)B.kertasHidup(h,x+1.2*sin(t*1.5+i),y+1.2*cos(t*1.3+i),s,i*1.3,0,0,i*1.7+3,KN)});}})};
  T.tokoh(g,JX,GY,S,P,t,{w:{...T.PUTIH,c1:[222,232,222],edge:[72,116,122],ted:[70,120,124]},lx:.5,rims:[[0,-.86,[255,206,96],.60*cah,.42],[-.4,-1.0,[120,170,166],.20,.7]],auraC:[255,226,140],aura:.16,hatiTutup:0,sesudah:null,antara:null,sebelum:null,jeda:null});
  // jar stands in front of the body, the hands again on top of it
  topl(g);if(cah>0)glow(g,JX,JY-JH-4,150,[255,206,96],.50*cah,54,'source-over');
  if(t<26.95)B.tutup(g,lx,ly,JW*.90,lr,[214,122,84]);
  T.tokoh(g,JX,GY,S,{...P,lengan:L.map(a=>({...a,sambungAtas:1}))},t,{w:{...T.PUTIH,c1:[222,232,222],edge:[72,116,122],ted:[70,120,124]},lx:.5,rims:[[0,-.72,[255,206,96],.34*cah,.3]],aura:0,hati:0,hanyaTangan:1,nama:'tangan'});
  for(const i of[0,1,2,3,6,7,10])burung(g,i,t);
  B.cahayaHangat(g,t,34,1,51,{x0:60,x1:1020,y0:560,y1:1640,t0:23,c:[255,226,130]});B.debu(g,t,60,[255,246,200],.55,5);g.restore();mekar(g,.16)}
module.exports={gambar,lapis:{vin:.34,vc:[.10,.30,.34]}};
