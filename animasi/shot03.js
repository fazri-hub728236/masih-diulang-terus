// 3. 5.90-8.70 Grey-blue and mustard. A heavy cloud on his shoulders; it rains only on him.
const D=require('./dasar.js'),T=require('./tokoh.js'),B=require('./benda.js');
const {W,H,TAU,cl,lerp,sm,ease,sj,mixc,rgb,sR,nz,glow,gelap,lukis,kurva,jalur,cuci,mekar,kam,ayun,kanvas}=D;const {sin,cos,PI,abs,max}=Math;
const S=430,GY=1392,LK=.185,ST=[4.30,4.93,5.55,6.17,6.80,7.42,8.04,8.66,9.28,9.90].map((t,i)=>[t,i*LK,i%2]),BX=ST.map(s=>[s[0],[s[1]-LK*.45]]),bx=t=>jalur(t,BX)[0];
const CEP=.40; // the world goes by
const kelabu=[128,146,168],mus=[222,168,62];
const ORG=[{x:1215,y:1236,S:268,d:-1,v:.42,sd:2,baju:[92,108,134],celana:[62,70,94],kulit:[232,196,172],rambut:'panjang',rc:[62,46,58],payung:[226,172,66],panjang:.32},{x:-250,y:1262,S:292,d:1,v:.56,sd:5,baju:[196,160,96],celana:[74,78,100],kulit:[214,172,146],rambut:'hijab',rc:[120,136,160],payung:[212,150,52],panjang:.40},{x:1400,y:1214,S:246,d:-1,v:.46,sd:7,baju:[108,124,146],celana:[66,72,96],kulit:[236,204,184],rambut:'pendek',rc:[48,40,54],payung:[238,190,92],panjang:.16}];
function awan(g,x,y,k,t,bag){const P=[[-262,30,92],[-190,-62,112],[-70,-112,138],[70,-92,126],[178,-30,104],[236,48,76],[100,52,104],[-40,58,118],[-160,62,104]];const nap=1+.012*sin(t*1.7);
  const path=(g,d)=>{for(const[i,[a,b,r]]of P.entries()){if(bag&&![6,7,8].includes(i))continue;const X=x+a*k*nap+5*sin(t*.8+i*1.4),Y=y+b*k*nap+4*cos(t*.7+i);g.moveTo(X+(r+d)*k,Y);g.arc(X,Y,(r+d)*k,0,TAU)}};
  const L=kanvas('awan'+(bag||0)),q=L.g;q.beginPath();path(q,3.5);q.fillStyle=rgb([54,66,94]);q.fill();const G=q.createLinearGradient(0,y-250*k,0,y+170*k);G.addColorStop(0,rgb([168,182,202]));G.addColorStop(.5,rgb([112,128,156]));G.addColorStop(1,rgb([70,82,114]));q.beginPath();path(q,0);q.fillStyle=G;q.fill();q.globalCompositeOperation='source-atop';for(const[i,[a,b,r]]of P.entries()){const X=x+a*k*nap+5*sin(t*.8+i*1.4),Y=y+b*k*nap+4*cos(t*.7+i);glow(q,X-r*.25*k,Y-r*.42*k,r*.95*k,[206,216,230],bag?.10:.30,r*.72*k,'source-atop',1.3);gelap(q,X+r*.2*k,Y+r*.72*k,r*.9*k,[52,62,94],.34,r*.55*k);q.globalCompositeOperation='source-atop'}
  q.globalAlpha=.55;q.globalCompositeOperation='soft-light';q.drawImage(D.noda(3),x-420*k,y-380*k,840*k,760*k);q.globalAlpha=1;q.globalCompositeOperation='destination-in';q.beginPath();path(q,3.5);q.fillStyle='#000';q.fill();q.globalCompositeOperation='source-over';g.drawImage(L.c,0,0)}
// rain that belongs to the cloud only
function hujan(g,t,x,y0,y1,w,n,a,sd){g.save();g.lineCap='round';for(let i=0;i<n;i++){const T0=.62+.22*sR(i,sd),u=((t/T0+sR(i,sd+1))%1+1)%1,X=x+(sR(i+Math.floor(t/T0+sR(i,sd+1))*17,sd+2)-.5)*w,Y=lerp(y0,y1,u*u*.35+u*.65),l=44+46*sR(i,sd+3);g.strokeStyle=rgb([214,228,246],a*(.35+.5*sR(i,sd+4))*sm(u*8));g.lineWidth=2+1.8*sR(i,sd+5);g.beginPath();g.moveTo(X,Math.max(y0,Y-l));g.lineTo(X-3,Math.min(Y,y1));g.stroke();if(u>.9){const k=(u-.9)*10;g.strokeStyle=rgb([220,232,248],a*.55*(1-k));g.lineWidth=2;g.beginPath();g.ellipse(X,y1+8*sR(i,sd+6),4+18*k,1.5+4*k,0,0,TAU);g.stroke()}}g.restore()}
function gambar(g,t){const X=bx(t),px=(X-bx(5.6))*S,u=(t-5.6)/3.4,C=kam(1.0+.045*u,540,1000-6*u),sw=ayun(t);g.save();C.pakai(g);
  let G=g.createLinearGradient(0,0,0,1240);G.addColorStop(0,rgb([84,102,130]));G.addColorStop(.55,rgb([134,152,174]));G.addColorStop(1,rgb([188,194,196]));g.fillStyle=G;g.fillRect(-100,-100,W+200,1400);glow(g,760,980,640,[244,206,128],.32+.06*sw,430);
  // houses far away, two depths
  for(const[dp,c,y,sd]of[[.18,[116,134,158],1130,1],[.34,[92,108,134],1170,2]])for(let i=-1;i<9;i++){const w=170,x=i*w-((px*dp)%w)-60+0*sd,k=i+Math.floor(px*dp/w),h=(dp<.3?300:210)+190*sR(k,sd);g.fillStyle=rgb(c);g.beginPath();g.moveTo(x,y+80);g.lineTo(x,y-h);if(sR(k,sd+4)>.45)g.lineTo(x+w*.5,y-h-54);g.lineTo(x+w+1,y-h);g.lineTo(x+w+1,y+80);g.fill();for(let r=0;r<4;r++)for(let q=0;q<3;q++)if(sR(k*31+r*7+q,sd+8)>.62){g.fillStyle=rgb([246,204,112],dp<.3?.42:.66);g.beginPath();g.roundRect(x+28+q*44,y-h+44+r*62,20,30,4);g.fill()}}
  cuci(g,.5,2,-px*.1,0);
  // wet street
  G=g.createLinearGradient(0,1190,0,H);G.addColorStop(0,rgb([150,160,172]));G.addColorStop(.25,rgb([108,122,146]));G.addColorStop(1,rgb([52,62,88]));g.fillStyle=G;g.fillRect(-100,1196,W+200,H);g.fillStyle=rgb([176,184,190],.5);g.fillRect(-100,1196,W+200,5);
  for(let i=0;i<26;i++){const y=1220+680*(sR(i,61)**1.4),k=.35+(y-1220)/680,w=(120+240*sR(i,62))*k,x=((sR(i,63)*1500-px*(.5+k*.7))%1500+1500)%1500-200;g.fillStyle=rgb(i%4?[196,208,222]:[240,200,120],.13);g.beginPath();g.ellipse(x,y,w,5+9*k,0,0,TAU);g.fill()}
  // street lamp
  for(let i=0;i<3;i++){const x=((i*760+330-px*.62)%2280+2280)%2280-300;g.strokeStyle=rgb([62,72,98]);g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(x,1226);g.lineTo(x,840);g.quadraticCurveTo(x,800,x+42,802);g.stroke();glow(g,x+50,822,150,[255,212,120],.5);glow(g,x+50,822,40,[255,240,200],.95);glow(g,x+50,1300,70,[255,212,120],.35,150)}
  // people walk past, dry and busy
  for(const o of ORG){const s=(t-5.6)*o.v,x=o.x+o.d*s*o.S-px*CEP;glow(g,x+o.d*o.S*.12,o.y+o.S*.42,o.S*.45,o.payung,.30,o.S*.5);T.bayangan(g,x,o.y+3,o.S*.26,o.S*.04,[40,48,74],.5);B.orang(g,x,o.y,o.S,o.d,s,t,o)}
  // his puddle
  const hx=500,cx=hx-18;g.fillStyle=rgb([60,74,106],.55);g.beginPath();g.ellipse(cx+20,GY+16,300,40,0,0,TAU);g.fill();g.strokeStyle=rgb([206,220,240],.35);g.lineWidth=3;g.beginPath();g.ellipse(cx+20,GY+16,300,40,0,0,TAU);g.stroke();
  const P=T.jalanSisi(t,ST,bx,{condong:.20,hmax:.642,kaki:{ayun:.40,angkat:.045},muka:{buka:.50,senyum:-.75,alis:1,py:.8,yaw:.55,pitch:.5,merah:.35,kedip:T.kedip(t,.2)},kx:.035,ky:.035,ht:.14+.02*sin(t*1.2)});
  const cy=GY+(P.n[1]-.30)*S+4*sin(t*1.7),k=1.0,cX=hx+(P.n[0]-.165)*S;
  hujan(g,t,cX+6,cy+90,GY+6,500,70,.85,11);awan(g,cX,cy,k,t);
  for(const q of P.kaki)T.bayangan(g,hx+q.tapak.x*S+12,GY+3,S*.16,S*.03,[24,32,58],.55*(1-cl(-q.tapak.y*9)));
  // both hands hold the cloud from below, elbows forward
  const pg=(S0,Z,s)=>T.tekuk(S0,Z,s),n=P.n,b=.01*sin(t*1.7);P.lengan=[{...pg([n[0]+.02,n[1]+.055],[n[0]+.155,n[1]-.215+b],-1),m:1,lapis:-1,jauh:1,ang:-1.75,tutup:1},{...pg([n[0]-.015,n[1]+.055],[n[0]-.225,n[1]-.105+b],1),m:-1,lapis:1,ang:-2.05,tutup:1}];
  T.tokoh(g,hx,GY,S,P,t,{w:{...T.PUTIH,c0:[246,248,252],c1:[196,206,226],edge:[84,98,136],ted:[78,94,140]},lx:.6,rims:[[.6,-1.2,[255,226,160],.30,.8],[-.3,-1.35,[92,106,144],.42,.62]],auraC:[214,224,240],aura:.16});
  hujan(g,t,cX+30,cy+130,GY+22,470,44,.95,47);
  // drops that slide off his head
  g.restore();B.debu(g,t,26,[255,226,160],.35,9);mekar(g,.30)}
module.exports={gambar,hujan,lapis:{vin:.50,vc:[.10,.13,.24]}};
