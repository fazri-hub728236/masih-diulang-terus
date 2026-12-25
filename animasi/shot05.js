// 5. 10.90-15.20 Near black and glowing pink. The jar in his chest, packed; the lid trembles; then a silence like one quiet breath at night: two slow heartbeats, crickets, a few fireflies.
const D=require('./dasar.js'),T=require('./tokoh.js'),B=require('./benda.js');
const {W,H,TAU,cl,lerp,sm,ease,sj,mixc,rgb,sR,nz,glow,gelap,lukis,kurva,cuci,mekar,kam,ayun,lin,detak,PINK,HEART}=D;const {sin,cos,PI,abs}=Math;
const JX=540,JY=1062,JW=432,JH=470,KT=[[255,236,232],[190,104,142]];
const BL=(()=>{const o=[];const rows=[[-52,4,66],[-128,4,68],[-206,4,66],[-284,4,66],[-356,3,62],[-420,3,54]];rows.forEach(([y,n,s],r)=>{for(let i=0;i<n;i++)o.push({x:(i-(n-1)/2)*(r>4?88:102)+(r%2?16:-12),y:y+12*(sR(i+r*7,2)-.5),s:s*(.95+.14*sR(i+r*5,3)),r:TAU*sR(i+r*9,4),sd:r*4+i})});return o})();
// the two beats of the silence, as heard: 13.25 and 14.35, each with its softer second half
const denyut=t=>{let v=0;for(const d of[13.25,14.35])for(const[o,k]of[[0,1],[.27,.55]]){const u=t-d-o;if(u>=-.017&&u<1.2)v+=k*sm((u+.017)/.10)*Math.exp(-Math.max(0,u-.08)*3.4)}return cl(v,0,1.15)};
// fireflies: place, first light, 1 = lives at the dark edge and stays while the journal opens
const KN=[[214,700,12.98,0],[868,612,13.22,0],[176,1108,13.50,0],[905,1086,13.72,0],[724,1246,13.95,0],[92,486,13.36,1],[1002,372,13.62,1],[64,1262,14.05,1]];
function kunang(g,t){KN.forEach(([x0,y0,ta,tepi],i)=>{const a=sm((t-ta)/1.1)*(1-(tepi?sm((t-15.32)/.44):sm((t-15.02)/.26)));if(a<=.004)return;const u=t-12.9,x=x0+22*nz(u*.30+i*3.7,61)+(tepi?(x0<540?-1:1)*14*sm((t-15.1)/.7):0),y=y0-7*u+20*nz(u*.27+i*5.1,63),b=.50+.50*sm(.5+.5*sin(u*(1.5+.35*sR(i,64))+i*2.4)),q=1+.35*sR(i,65);
  glow(g,x,y,74*q,[255,176,84],.30*a*b);glow(g,x,y,25*q,[255,206,120],.75*a*b);glow(g,x,y,8.5*q,[255,246,214],1*a*(.55+.45*b))})}
function gambar(g,t){const getar=sm((t-11.45)/.25)*(1-sm((t-12.80)/.07)),diam=sm((t-12.83)/.28),bt=detak(t),lub=denyut(t),cah=(1-.965*diam),lm=Math.max(0,t-12.85),C=kam(t<12.85?1.0+.05*sm(lin(t,10.6,14)):1.03672+.01975*lm+.0075*lm*lm,540,860);g.save();C.pakai(g);
  let G=g.createRadialGradient(540,860,60,540,860,1200);G.addColorStop(0,rgb([24,4,14]));G.addColorStop(.5,rgb([10,2,7]));G.addColorStop(1,rgb([5,1,4]));g.fillStyle=G;g.fillRect(-100,-100,W+200,H+200);cuci(g,.4,3);
  // body: chin, shoulders, arms; a pale skin lit from inside
  const w={kilauA:.05,c0:[66,22,42],c1:[26,8,20],edge:[34,12,34],ted:[44,14,44],pipi:[255,130,160],gurat:[40,14,40]},ys=[200,1900],b=4*sin(t*2.0)*(1-diam);
  for(const s of[-1,1]){T.tabung(g,T.alur([540+s*318,640-b],[540+s*452,1330],[540+s*400,2080],[128,112,92],.34),{w,ow:5,ys,lx:-s*.8})}
  const bd=g=>{g.moveTo(420,250);g.bezierCurveTo(430,410,330,430,262,500-b);g.bezierCurveTo(180,590,196,900,190,1200);g.bezierCurveTo(186,1460,250,1700,300,2000);g.lineTo(780,2000);g.bezierCurveTo(830,1700,894,1460,890,1200);g.bezierCurveTo(884,900,900,590,818,500-b);g.bezierCurveTo(750,430,650,410,660,250);g.closePath()};
  lukis(g,bd,{c:[[72,24,46],[36,10,26],[12,3,10]],b:[190,250,890,1900],garisC:[30,10,30],garis:.9,garisW:5,tepiW:60,tepiC:[24,6,26],dalam:g=>{glow(g,540,830,440,PINK,.46*(.8+.5*bt),520)}});
  T.kepala(g,540,-560-b*1.2,860,0,null,w,{ow:5,lx:0});gelap(g,540,352,330,[24,6,24],.55,74);
  // window in the chest where the jar stands
  gelap(g,JX,JY-JH*.48,JW*.80,[18,4,18],.85,JH*.78,.9);
  const jx=JX+2.0*sin(t*61)*getar,jr=.004*sin(t*47)*getar;
  B.toples(g,jx,JY,JW,JH,{rot:jr,c:[255,190,214],dalam:[70,12,40],isiA:.55,isi:g=>{glow(g,0,-JH*.46,230,PINK,.42+.35*bt);for(const q of BL){const j=getar*2.4,x=q.x+j*sin(t*53+q.sd*2.2),y=q.y+j*cos(t*59+q.sd*1.7)-(getar*4*sR(q.sd,8))+1.2*sin(t*1.4+q.sd);B.kertasHidup(g,x,y,q.s,q.r+.02*getar*sin(t*50+q.sd),0,0,q.sd,KT);}
    glow(g,0,-JH*.46,190,PINK,.16+.20*bt);gelap(g,-JW*.5,-JH*.4,110,[60,10,46],.55,JH*.7);gelap(g,JW*.5,-JH*.4,110,[60,10,46],.55,JH*.7)}});
  // heart pressed between the papers
  // lid
  const ty=JY-JH-3-abs(sin(t*37)*7+sin(t*23)*4)*getar,tr=(.034*sin(t*41)+.018*sin(t*29))*getar;if(getar>.01)glow(g,JX,ty+4,JW*.55,[255,190,206],.55*getar,34);B.tutup(g,jx,ty,JW*.86,tr,[186,92,126]);
  if(getar>.01)for(let i=0;i<8;i++){const v=(t*1.4+sR(i,5))%1;glow(g,JX+(sR(i,6)-.5)*JW*.7,ty-v*110,7,[255,200,214],.6*getar*(1-v))}
  // the light goes out
  g.fillStyle=rgb([5,1,7],(.945-.13*lub)*diam);g.fillRect(-100,-100,W+200,H+200);if(diam>0)glow(g,JX,JY-JH*.47,430,PINK,.20*lub*diam,470);g.restore();
  const p=C.p(JX,JY-JH*.47),z=C.z;g.save();const k=lerp(1,1+.24*lub,diam);gelap(g,p[0],p[1],112*z,[92,14,58],.75*(1-diam),112*z,1.1);glow(g,p[0],p[1],lerp(250,300+300*lub,diam)*z,PINK,lerp(.24,.15+.62*lub,diam));glow(g,p[0],p[1],130*z,[255,150,184],lerp(.16,.24+.60*lub,diam));g.translate(p[0],p[1]);g.beginPath();HEART(g,64*z*k*(1+.05*bt*(1-diam)));G=g.createLinearGradient(0,-60,0,60);G.addColorStop(0,rgb(mixc(mixc([255,128,170],[255,166,196],diam),[255,190,210],lub)));G.addColorStop(1,rgb(mixc([224,40,108],[242,76,134],diam)));g.fillStyle=G;g.globalAlpha=lerp(1,.66+.34*cl(lub),diam);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-27*z,-21*z,11*z,7*z,-.6,0,TAU);g.fill();g.restore();
  B.cahayaHangat(g,t,9,.8*(1-diam),31,{x0:140,x1:940,y0:360,y1:1150,t0:10,c:[255,170,150]});if(t<15.2)kunang(g,t);mekar(g,.5)}
module.exports={gambar,kunang,lapis:{vin:.5,vc:[.05,.01,.06],hangat:0}};
