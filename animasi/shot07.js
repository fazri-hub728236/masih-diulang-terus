// 7. 17.55-19.95 White and one warm red. A page as wide as a field of snow, small footprints, one line of handwriting ahead.
const D=require('./dasar.js'),T=require('./tokoh.js'),B=require('./benda.js');
const {W,H,TAU,cl,lerp,sm,ease,sj,mixc,rgb,sR,nz,glow,gelap,lukis,jalur,cuci,mekar,kam,ayun,lin}=D;const {sin,cos,PI,abs}=Math;
const S=128,GY=1212,LK=.235,ME=[196,50,52],ST=[15.92,16.44,16.95,17.46,17.97,18.48,18.98,19.49,20.0,20.5,21].map((t,i)=>[t,i*LK,i%2]),BX=ST.map(s=>[s[0],[s[1]-LK*.42]]),bx=t=>jalur(t,BX)[0],X0=236,SX=x=>X0+x*S;
// flowing handwriting, no letters: k 0..1 how much is written
function garisTulis(g,x,y,w,h,k,sd){const n=170,m=Math.round(n*k);g.moveTo(x,y);for(let i=1;i<=m;i++){const u=i/n,a=u*TAU*11,b=.55+.45*nz(u*13,sd),kata=sm((nz(u*7.5,sd+4)+.62)*3.2);g.lineTo(x+w*u+h*.30*sin(a)*kata,y-h*.48*(1-cos(a))*b*kata*(sR(Math.floor(u*11),sd+6)>.72?1.7:1)+h*.10*sin(u*9))}}
function gambar(g,t){const u=lin(t,17.2,20.3),C=kam(1.05-.045*sm(u),540,985-8*u),sw=ayun(t);g.save();C.pakai(g);
  let G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,rgb([255,250,246]));G.addColorStop(.50,rgb([252,241,236]));G.addColorStop(.545,rgb([238,216,212]));G.addColorStop(.60,rgb([250,240,236]));G.addColorStop(1,rgb([240,224,220]));g.fillStyle=G;g.fillRect(-100,-100,W+200,H+200);
  // far edges of the page lie like low hills
  for(const[y,a,c,sd]of[[1010,26,[246,226,220],1],[1046,20,[250,236,230],2]]){g.beginPath();g.moveTo(-100,y);for(let x=-100;x<=W+100;x+=40)g.lineTo(x,y-a*sin((x+sd*260)*.0046)-a*.5*sin(x*.011+sd));g.lineTo(W+100,y+300);g.lineTo(-100,y+300);g.closePath();g.fillStyle=rgb(c);g.fill();g.strokeStyle=rgb([214,160,154],.35);g.lineWidth=2.5;g.stroke()}
  G=g.createLinearGradient(0,1060,0,H);G.addColorStop(0,rgb([252,241,237]));G.addColorStop(.25,rgb([255,250,247]));G.addColorStop(1,rgb([240,223,219]));g.fillStyle=G;g.fillRect(-100,1090,W+200,H);cuci(g,.20,2,-t*3,0);
  // one warm red margin line, as on a page, running to the horizon
  g.strokeStyle=rgb([206,84,80],.30);g.lineWidth=5;g.beginPath();g.moveTo(-40,H+40);g.quadraticCurveTo(90,1420,150,1064);g.stroke();
  glow(g,860,760,620,[255,226,206],.30+.10*sw);
  // the line that waits for him
  g.save();g.translate(556,GY+26);g.transform(1,0,-.35,.74,0,0);g.lineCap=g.lineJoin='round';glow(g,170,-10,240,[255,150,130],.20+.06*sin(t*1.6),90,'source-over');g.strokeStyle=rgb([170,60,60],.16);g.lineWidth=11;g.beginPath();garisTulis(g,2,8,344,62,1,5);g.stroke();g.strokeStyle=rgb(ME);g.lineWidth=5.5;g.beginPath();garisTulis(g,0,0,344,62,1,5);g.stroke();g.restore();
  // footprints behind him, a little blue-red shade in the snow
  const J=[0,1];for(let i=-8;i<ST.length;i++){const ts=i<0?0:ST[i][0],x=SX((i<0?i:i)*LK)+6,n=((i%2)+2)%2;if(ts+.06>t)continue;const y=GY+(n?-5:4);g.save();g.translate(x,y);g.globalAlpha=sm((t-ts)/.2)*(i<0?.8:1);g.fillStyle=rgb([190,118,120],.55);g.beginPath();g.ellipse(4,0,7.4,2.7,0,0,TAU);g.fill();g.beginPath();g.ellipse(-6.5,0,3.6,2.3,0,0,TAU);g.fill();g.fillStyle=rgb([255,255,255],.9);g.beginPath();g.ellipse(2,3.2,9,1.2,0,0,TAU);g.fill();g.restore()}
  const X=SX(bx(t)),P=T.jalanSisi(t,ST,bx,{condong:.05,hmax:.652,kaki:{angkat:.05},muka:{buka:1,senyum:.25,alis:.15,yaw:.66,merah:.8,kedip:T.kedip(t,.9)},ht:.02+.02*sin(t*1.2)});
  g.save();g.translate(X,GY);g.transform(1,0,-1.5,-.30,0,0);gelap(g,0,S*.60,S*.20,[196,110,116],.32,S*.66,1.2);g.restore();T.bayangan(g,X,GY+2,S*.24,S*.035,[150,70,80],.45);
  T.tokoh(g,X,GY,S,P,t,{w:{...T.PUTIH,c0:[255,255,255],c1:[238,214,220],edge:[126,62,80],ted:[190,120,140]},lx:.6,auraC:[255,190,180],aura:.34,auraR:1.25});
  // paper snow
  for(let i=0;i<34;i++){const v=20+26*sR(i,4),x=((sR(i,1)*1200+t*9*(sR(i,2)-.2)+26*nz(t*.3+i,3))%1200+1200)%1200-60,y=(sR(i,5)*1900+t*v)%1960-20,s=3+7*sR(i,6);g.save();g.translate(x,y);g.rotate(t*.6*(sR(i,7)-.5)+i);g.fillStyle=rgb(i%5?[255,255,255]:[236,150,140],i%5?.95:.55);g.fillRect(-s/2,-s*.35,s,s*.7);g.restore()}
  g.restore();mekar(g,.12)}
module.exports={gambar,garisTulis,lapis:{vin:.24,vc:[.86,.62,.60],kertas:1.0,gain:1.05,sat:1.04,hangat:.1,angkat:0,grain:.8}};
