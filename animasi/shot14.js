// 14. 44.10-48.40 The answer to shot 1. Same record, same place, but the sun comes up: the record stops, the needle lifts,
// he holds the journal, steps down, walks three calm steps towards the light and looks back once.
const D=require('./dasar.js'),T=require('./tokoh.js'),B=require('./benda.js'),AN=require('./anatomi.js');
const {W,H,TAU,cl,lerp,sm,ease,mixc,rgb,sR,nz,glow,gelap,sinar,lukis,jalur,cuci,mekar,kam,kf,ada,kabur,PINK}=D;const {sin,cos,PI,abs,exp,sqrt}=Math;
const EMAS=[255,214,146],PERSIK=[255,214,190],BIRU=[172,198,220],KRIM=[255,244,222];
const DX=540,DY=1218,RX=690,RY=236,TB=20,RJ=508,RS=602,X0=545,Y0=1424,HZ=952; // record, his old path, where he stands, horizon
const S0=400,F=T.UK.F;
// ---------- time ----------
const T0=43.9,T1=45.05; // the record turns slower and slower and stands still when the needle lifts
const rot=t=>{const v=cl((t-T0)/(T1-T0));return -.20*(T1-T0)/2.6*(1-v)**2.6}; // 0 = stopped
const dibawa=t=>-RS*sin(rot(t)); // the record still carries him a little
// steps in pixels of the ground: [time, place, foot, how much lower the ground is]
const ST=[[43,15,0],[43,-21,1],[45.55,112,0],[46.05,236,1],[46.55,318,0]]; // the ground under foot 0 lies 0, 54, 82 lower, under foot 1: 0, 70
const BX=[[44.85,[0]],[45.18,[6]],[45.55,[62]],[46.05,[182]],[46.55,[268]],[46.95,[284]],[49,[286]]],bx=t=>jalur(t,BX)[0];
const BY=[[44.9,[0]],[45.24,[2]],[45.55,[28]],[45.82,[52]],[46.05,[62]],[46.55,[76]],[46.95,[79]],[49,[79]]],by=t=>jalur(t,BY)[0];
const besar=t=>lerp(S0,545,sm((t-45.1)/1.85)); // he comes a little closer to us
const kamera=t=>{const k=lerp(sm((t-43.9)/4.9),(t-43.9)/4.9,.35),z=lerp(1.02,.68,k);return kam(z,lerp(546,768,k),lerp(960,860,k))};
const peluk=t=>ease((t-44.42)/.53),lepas=t=>ease((t-T1)/.50),hatiHangat=t=>sm((t-47.33)/.20)*exp(-Math.max(0,t-47.60)*.85);
// ---------- pose ----------
function pose(t){const S=besar(t),x=bx(t),y=by(t),br=.006*sin(t*2.1),pk=peluk(t);
  const R=[0,1].map(n=>{const j=AN.jejakT(t,ST,n,{ayun:.38,bangun:.14,angkat:.055}),O=ST.filter(s=>s[2]===n),G=n?[0,70]:[0,54,82];let i=0;while(i<O.length-2&&j.x>=O[i+1][1]-.01)i++;const u=cl((j.x-O[i][1])/(O[i+1][1]-O[i][1])),yg=lerp(G[i],G[i+1],u);return{x:(j.x-x)/S,y:j.y+(y-yg)/S,naik:j.y,th:j.th,yg}});
  const jl=ada(t,45.2,46.75,.3),h=AN.pinggul(R,F,.604,lerp(.632,.650,jl)),c=.045*jl,rem=.010*sm((t-44.75)/.2)*(1-sm((t-45.05)/.35)),p=[-c*.12,-h],n=[p[0]+c*.40,p[1]-.385+br+rem*.6];
  const tun=ada(t,44.80,45.10,.22,.4),k=[n[0]+c*.16+.012+.020*tun,n[1]-.225+br+.016*tun];
  const kaki=i=>{const A=AN.pergelangan(R[i],F),L=AN.lututT(p,A,.303);return{L,A,tapak:{x:R[i].x,y:-R[i].y,th:R[i].th},jauh:i===1,lapis:i===1?-1:0}};
  // journal: first held low with both hands, then drawn to the chest
  const b=[n[0]+lerp(.098,.056,pk),n[1]+lerp(.352,.286,pk)],br2=lerp(.12,-.07,pk)+.01*sin(t*2.1),q=(u,v)=>[b[0]+u*cos(br2)-v*sin(br2),b[1]+u*sin(br2)+v*cos(br2)];
  const dekat=T.tekuk([n[0]-.040,n[1]+.062],q(lerp(-.010,-.034,pk),lerp(-.020,-.045,pk)),1,.188,.172),jauh=T.tekuk([n[0]+.050,n[1]+.060],q(lerp(.020,.012,pk),lerp(.066,.060,pk)),-1,.210,.164);
  const arah=a=>Math.atan2(a.H[1]-a.E[1],a.H[0]-a.E[0]);
  const toleh=ease((t-46.86)/.50),kd=sm((t-47.74)/.17)*(1-sm((t-48.00)/.20));
  const muka={yaw:lerp(kf(t,[[44.2,.40],[44.9,.46],[45.35,.62],[45.8,.86]]),-.10+.03*sin(t*.9),toleh),pitch:kf(t,[[44.3,.55],[44.9,.75],[45.25,.55],[45.7,-.10],[46.7,-.28],[47.35,.02]]),
    buka:kf(t,[[44.2,.66],[44.72,.60],[44.92,.02],[45.22,.02],[45.46,.74],[46.86,.80],[47.3,.78]])*(1-kd),senyum:kf(t,[[44.2,-.05],[44.95,.40],[45.8,.38],[46.95,.45],[47.42,.92]]),alis:kf(t,[[44.2,.55],[45.0,.30],[46.9,.30],[47.4,.42]]),merah:kf(t,[[44.5,.55],[45.1,.8],[47.3,.95]]),lengkung:.060,air:.5*sm((t-46.98)/.4),basah:.85*sm((t-46.98)/.45),py:lerp(kf(t,[[44.3,.8],[45.5,0]]),0,toleh)};
  return{S,x,y,b,br2,R,P:{n,p,k,ht:kf(t,[[44.3,.07],[44.92,.17],[45.22,.15],[45.7,.03],[46.8,.02],[47.4,-.055]])+.012*sin(t*1.3),hx:.020,hati:[n[0]+.022,n[1]+.082],kaki:[kaki(1),kaki(0)],muka,
    lengan:[{...jauh,b:.24,m:1,ang:arah(jauh)+.42,pose:'telur',lapis:1,bay:.6},{...dekat,b:.24,m:-1,ang:arah(dekat)-.16,pose:'telur',lapis:1,bay:.9}]}}}
// plain pale journal, seen a little from the side; no title
function jurnal(h,x,y,S,r,hang){const w=.250*S,a=.318*S,d=.032*S,g1=[248,247,212],g2=[226,230,178],gr=[138,132,92];h.save();h.translate(x,y);h.rotate(r);h.transform(1,-.09,0,1,0,0);
  const path=g=>g.roundRect(-w/2,-a/2,w,a,.013*S);lukis(h,g=>g.roundRect(-w/2-d,-a/2+.010*S,w,a,.013*S),{c:[mixc(g2,[120,120,84],.25),mixc(g2,[110,104,84],.45)],b:[-w,-a/2,w,a/2],nz:S*.5,garisC:gr,garis:.95,garisW:S*.012,tepiW:S*.02});
  h.fillStyle=rgb([255,250,234]);h.fillRect(-w/2-d*.72,-a/2+.018*S,d*.9,a-.022*S);h.strokeStyle=rgb([196,182,146],.7);h.lineWidth=max1(S*.004);for(const u of[.25,.5,.75]){h.beginPath();h.moveTo(-w/2-d*u,-a/2+.020*S);h.lineTo(-w/2-d*u,a/2-.004*S);h.stroke()}
  lukis(h,path,{c:[mixc(g1,[255,236,190],.25*hang),g2],b:[-w/2,-a/2,w/2,a/2],miring:1,nz:S*.5,garisC:gr,garis:.95,garisW:S*.0125,tepiW:S*.026,tepiC:[176,172,118]});h.restore()}
const max1=v=>Math.max(1,v);
// ---------- the world ----------
function langit(g,t,C){const hy=C.p(0,HZ)[1],k=(t-43.9)/4.5,sx=884-26*k,sy=hy-118-26*k,nf=.5+.5*sin(t*1.25),hh=hatiHangat(t);let G=g.createLinearGradient(0,0,0,hy+30);
  G.addColorStop(0,rgb([146,182,212]));G.addColorStop(.30,rgb([186,206,220]));G.addColorStop(.56,rgb([240,206,190]));G.addColorStop(.80,rgb([250,184,154]));G.addColorStop(1,rgb([255,206,164]));g.fillStyle=G;g.fillRect(0,0,W,hy+60);
  gelap(g,sx,sy,1050,[255,196,156],.60+.05*nf,800,1.3);gelap(g,sx,sy,520,[255,214,166],.66+.06*nf+.08*hh,440,1.5);
  // thin clouds, lit from below
  for(const[x,y,w,a,s]of[[180,250,360,.34,5],[760,190,420,.28,-4],[960,560,340,.34,-5],[250,610,420,.34,6],[620,760,380,.30,4],[90,820,300,.30,5]]){const X=x+s*(t-44)*3+16*sin(t*.17+y),Y=y+(hy-HZ)*.6;for(const[u,q]of[[-.55,.55],[0,.9],[.55,.62]]){gelap(g,X+u*w,Y,w*.66*q,[255,240,226],a,w*.115*q,1.0);gelap(g,X+u*w+12,Y+w*.045,w*.52*q,[250,190,168],a*.62,w*.060*q,1.1)}}
  // the sun and slow rays
  for(let i=0;i<9;i++)sinar(g,sx,sy,PI*.90+i*.175+.035*sin(t*.32+i*1.7),1650,14,80+42*(i%3),[255,204,162],(.070+.050*(i%2))*(.80+.20*sin(t*.7+i*1.9))+.03*hh);
  G=g.createRadialGradient(sx,sy,0,sx,sy,86);G.addColorStop(0,rgb([255,254,244]));G.addColorStop(.76,rgb([255,248,222]));G.addColorStop(1,rgb([255,232,176],0));g.fillStyle=G;g.beginPath();g.arc(sx,sy,86,0,TAU);g.fill();
  cuci(g,.26,3,-t*3,0);
  // hills far away, each paler than the next
  const dx=-(C.p(540,0)[0]-540)*.0-60*k;for(const[y,a,f,s,c,d]of[[34,40,.0052,1.2,[222,190,200],[250,214,190]],[12,30,.0071,3.4,[190,184,206],[238,208,196]]]){lukis(g,g=>{g.moveTo(-60,hy+80);for(let x=-60;x<=W+60;x+=40)g.lineTo(x,hy-y-a*(.5+.5*sin((x-dx*(d[0]-c[0])*.02)*f+s))-a*.35*sin(x*f*2.3+s*2));g.lineTo(W+60,hy+80);g.closePath()},{c:[c,d],b:[0,hy-y-a*1.4,W,hy+26],garis:0,tepi:0,noda:.35,nz:900})}
  gelap(g,sx-30,hy-6,620,[255,222,178],.55+.05*nf,80);for(const[x,w,s]of[[140,420,9],[620,520,-7],[1010,360,6]])gelap(g,x+s*(t-44)*2,hy+4,w,[255,236,214],.62,42,1.0);return[sx,sy,hy]}
function tanah(g,t,C,sun){const G=g.createLinearGradient(0,HZ,0,2320);G.addColorStop(0,rgb([252,208,160]));G.addColorStop(.10,rgb([242,196,168]));G.addColorStop(.32,rgb([222,196,188]));G.addColorStop(.62,rgb([180,194,206]));G.addColorStop(1,rgb([140,168,192]));g.save();C.pakai(g);g.fillStyle=G;g.fillRect(-420,HZ,2300,1500);
  // light of the sun on the wet grass
  const wx=(sun[0]-540)/C.z+(540-C.p(0,0)[0])/C.z;gelap(g,wx,HZ+120,560,[255,222,160],.55,190);gelap(g,wx-60,HZ+420,420,[255,220,176],.35,330);
  for(let i=0;i<330;i++){const v=sR(i,2)**1.35,y=HZ+34+1120*v,x=-330+2050*sR(i,1),h=(9+15*sR(i,3))*(.5+1.5*v),s=sin(t*.9+x*.009)*h*.30;if(((x-DX)/(RX+26))**2+((y-DY-10)/(RY+30))**2<1)continue;g.strokeStyle=rgb(i%3===0?[255,240,206]:i%3===1?[164,180,176]:[206,184,166],.62);g.lineWidth=1.6+2.0*v;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+s*.3,y-h*.6,x+s,y-h);g.stroke()}g.restore()}
function piringan(g,t){const r0=rot(t);
  gelap(g,DX-70,DY+34,RX*1.16,[92,96,132],.62,RY*1.20,.75);
  // side and face
  let G=g.createLinearGradient(DX-RX,0,DX+RX,0);G.addColorStop(0,rgb([84,60,84]));G.addColorStop(.6,rgb([120,82,92]));G.addColorStop(1,rgb([214,158,120]));g.beginPath();g.ellipse(DX,DY+TB,RX,RY,0,0,PI);g.lineTo(DX-RX,DY);g.ellipse(DX,DY,RX,RY,0,PI,0,true);g.closePath();g.fillStyle=G;g.fill();g.strokeStyle=rgb([70,46,70],.75);g.lineWidth=3;g.beginPath();g.ellipse(DX,DY+TB,RX,RY,0,0,PI);g.stroke();
  G=g.createLinearGradient(DX+RX*.7,DY-RY,DX-RX*.6,DY+RY);G.addColorStop(0,rgb([206,146,124]));G.addColorStop(.38,rgb([156,108,116]));G.addColorStop(1,rgb([112,82,110]));g.beginPath();g.ellipse(DX,DY,RX,RY,0,0,TAU);g.fillStyle=G;g.fill();
  g.save();g.translate(DX,DY);g.scale(1,RY/RX);g.beginPath();g.arc(0,0,RX,0,TAU);g.clip();
    G=g.createConicGradient(-.62,0,0);for(const[u,a]of[[0,.55],[.06,.22],[.13,0],[.42,0],[.50,.24],[.57,.05],[.64,0],[.86,0],[.94,.22],[1,.55]])G.addColorStop(u,rgb([255,224,172],a));g.fillStyle=G;g.beginPath();g.arc(0,0,RX,0,TAU);g.fill();
    for(let i=0;i<34;i++){const r=RX*(.33+.655*i/34);g.beginPath();g.arc(0,0,r+1.6*sin(i*2.3),0,TAU);g.strokeStyle=i%6===2?rgb([74,46,74],.50):rgb(i%2?[74,46,74]:[255,220,180],i%2?.24:.20);g.lineWidth=i%6===2?5:2.4;g.stroke()}
    g.rotate(r0);
    for(let i=0;i<70;i++){const a=sR(i,31)*TAU,r=RX*(.35+.62*sR(i,32));g.beginPath();g.arc(r*cos(a),r*sin(a),1.4+2.4*sR(i,33),0,TAU);g.fillStyle=rgb([255,246,226],.25+.25*sR(i,34));g.fill()}
    // his old footprints, all the way round
    for(let i=0;i<38;i++){const a=PI/2-i*.21*400/RJ,r=RJ+(i%2?9:-9);g.save();g.translate(r*cos(a),r*sin(a));g.rotate(a-PI/2);g.scale(1,1.9);g.fillStyle=rgb([255,238,214],.34);g.beginPath();g.ellipse(14,0,15,5,0,0,TAU);g.fill();g.beginPath();g.ellipse(-13,0,8,4.4,0,0,TAU);g.fill();g.restore()}
    const R=RX*.30,tk=[186,110,96];g.beginPath();g.arc(0,0,R,0,TAU);G=g.createRadialGradient(0,0,10,0,0,R);G.addColorStop(0,rgb([255,246,226]));G.addColorStop(1,rgb([250,218,184]));g.fillStyle=G;g.fill();g.strokeStyle=rgb(tk,.8);g.lineWidth=7;g.beginPath();g.arc(0,0,R*.90,0,TAU);g.stroke();g.lineWidth=3;g.beginPath();g.arc(0,0,R*.52,0,TAU);g.stroke();
    for(const s of[-1,1]){g.save();g.rotate(s*.62-PI/2);g.translate(R*.70,0);g.rotate(PI/2);g.fillStyle=rgb(tk,.9);g.beginPath();g.arc(0,-15,9,0,TAU);g.fill();g.beginPath();g.ellipse(0,8,8,16,0,0,TAU);g.fill();g.restore()}g.strokeStyle=rgb(tk,.8);g.lineWidth=4;g.beginPath();for(let i=0;i<=40;i++){const a=.5+i/40*2.2;g.lineTo(R*(.72+.05*sin(i*1.7))*cos(a),R*(.72+.05*sin(i*1.7))*sin(a))}g.stroke();
  g.restore();
  g.strokeStyle=rgb([255,232,190],.75);g.lineWidth=3.5;g.beginPath();g.ellipse(DX,DY,RX-2,RY-1,0,-1.25,.42);g.stroke();
  gelap(g,DX,DY-3,16,[90,56,70],1,8,.4);g.fillStyle=rgb([255,236,208]);g.beginPath();g.roundRect(DX-6,DY-26,12,28,6);g.fill();
  // the arm: the needle lifts at 45.05, then the arm goes back to its rest
  const l=lepas(t),ay=ease((t-45.30)/1.9),ang=lerp(2.112,1.40,ay),px=1062+621*cos(ang),py=930+621*.342*sin(ang),jalanT=t<T1?1.2*nz(t*2,4)*(1-cl((t-T0)/(T1-T0))):0,nx=px,ny=py-58*l+jalanT;
  gelap(g,px+10,py+16,74,[84,58,84],.42*(1-.45*l),20);gelap(g,1050,1022,150,[96,84,110],.55,44);lukis(g,g=>{g.ellipse(1062,1004,74,40,0,0,PI);g.lineTo(988,930);g.ellipse(1062,930,74,42,0,PI,0,true);g.closePath()},{c:[[238,200,172],[176,130,128]],b:[1140,900,980,1050]});lukis(g,g=>{g.ellipse(1062,930,74,42,0,0,TAU)},{c:[[255,232,200],[206,160,140]],b:[980,890,1130,980]});
  const P0=[1064,884],P3=[nx+lerp(34,2,ay),ny-40],vx=P3[0]-P0[0],vy=P3[1]-P0[1],P1=[P0[0]+vx*.083,P0[1]+vy*.40],P2=[P0[0]+vx*lerp(.465,.62,ay),P0[1]+vy*lerp(.83,.74,ay)],sd=lerp(-.62,Math.atan2(P2[1]-P3[1],P2[0]-P3[0]),sm(ay*1.2));
  for(const[w,c]of[[25,[136,96,104]],[18,[255,238,212]],[6,[255,252,240]]]){g.strokeStyle=rgb(c);g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(...P0);g.bezierCurveTo(...P1,...P2,...P3);g.stroke()}
  g.save();g.translate(P3[0]-15*cos(sd)-lerp(2,0,ay),P3[1]-15*sin(sd)+lerp(5,0,ay));g.rotate(sd);lukis(g,g=>g.roundRect(-34,-19,66,34,8),{c:[[255,242,220],[222,180,152]],b:[-34,-19,34,16]});g.strokeStyle=rgb([255,250,236]);g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-24,14);g.lineTo(-32,34);g.stroke();g.restore();
  if(l>0&&l<1)glow(g,742,1118,60,[255,236,190],.5*sin(PI*l))}
// ---------- paper birds of shot 9 ----------
const KN=[[255,250,234],[226,160,110]],KN2=[[255,240,220],[206,142,124]];
// start, size, way over the screen, in front of him or behind
const BR=[[46.16,88,[-90,1370],[330,1345],[735,1270],1],[46.24,68,[-80,900],[300,820],[610,800],0],[46.31,76,[-90,1120],[250,1010],[560,900],0],[46.40,58,[-70,700],[260,690],[600,740],0],[46.47,94,[-120,1470],[360,1400],[800,1330],1],[46.56,64,[-80,1010],[290,900],[640,850],0]];
function burung(g,t,sun,depan){BR.forEach(([a0,s0,A,b,c,d],i)=>{if(d!==depan)return;const u=(t-a0)/(47.62-a0-.02*(5-i));if(u<=0||u>=1)return;const E=[sun[0]-70+22*(i%3),sun[1]-30+26*(i%2)-10*i],Kk=[[0,A],[.34,b],[.66,c],[1,E]],p=jalur(u,Kk),q=jalur(Math.min(1,u+.02),Kk),v=[q[0]-p[0],q[1]-p[1]],s=s0*lerp(1,.24,sm(u*1.02)),al=sm(u/.06)*(1-sm((u-.84)/.16));
  glow(g,p[0],p[1],s*1.8,[255,222,150],.12*al);B.kertasHidup(g,p[0],p[1]+4*sin(t*6+i),s,cl(Math.atan2(v[1],v[0])*.6,-.5,.3),2,.10+.80*sin(t*9.5+i*1.9),i*1.7+3,i%2?KN:KN2,{hadap:1,a:al})})}
function gambar(g,t){const C=kamera(t),q=pose(t),S=q.S,z=C.z,hh=hatiHangat(t);g.save();const sun=langit(g,t,C);tanah(g,t,C,sun);g.save();C.pakai(g);piringan(g,t);g.restore();
  // mist over the meadow and the far edge of the record
  for(const[x,y,w,h,a,s]of[[80,1010,520,46,.55,8],[760,1000,560,42,.50,-7],[1220,1080,460,60,.42,-9],[-60,1230,380,70,.40,9]]){const p=C.p(x+s*(t-44)*3+20*sin(t*.3+x),y);gelap(g,p[0],p[1],w*z,[255,242,228],a,h*z,1.0)}
  burung(g,t,sun,0);B.cahayaHangat(g,t,11,.7,71,{x0:60,x1:1020,y0:620,y1:1700,t0:44,c:[255,222,150]});
  const gx=X0+q.x+dibawa(t),p=C.p(gx,Y0+q.y),s=S*z;
  // long soft shadow away from the sun, contact shadows under both feet
  g.save();g.translate(p[0],p[1]);g.rotate(PI-.17);for(const[u,a]of[[.45,.20],[.80,.16],[1.15,.10]])gelap(g,s*u,0,s*.62,[84,66,112],a,s*(.075+.045*u),1.1);g.restore();
  for(const k of q.P.kaki)T.bayangan(g,p[0]+k.tapak.x*s+s*.03,p[1]+(k.jauh?q.y-q.R[1].yg:q.y-q.R[0].yg)*-z+4*z,s*.17,s*.034,[80,60,92],.55*(1-cl(q.R[k.jauh?1:0].naik*9)));
  // the last heartbeat: once, warm and wide, behind him
  const hc=[p[0]+(q.P.hati[0]+q.P.hx)*s,p[1]+q.P.hati[1]*s];if(hh>0){gelap(g,hc[0],hc[1],s*1.75,[255,168,148],.50*hh,s*1.75,1.5);gelap(g,hc[0],hc[1],s*.85,[255,138,150],.55*hh,s*.85,1.5)}
  const w={...T.PUTIH,c0:[255,253,247],c1:[240,226,226],edge:[142,102,118],ted:[150,122,152],pipi:[255,150,150]};
  T.tokoh(g,p[0],p[1],s,q.P,t,{w,lx:.7,rims:[[.55,-1.45,[255,214,150],.55,.72],[.42,-.62,[255,206,150],.36,.55],[-.62,-.9,[150,172,216],.24,.8]],auraC:[255,226,184],aura:.16+.05*hh,dada:0,peluk:(h,Q)=>{const c=Q(q.b);jurnal(h,c[0],c[1],s,q.br2,1)}});
  // the last heartbeat glows once more over him, softly; the heart lies on top of the arms, as in shot 1
  if(hh>0){glow(g,hc[0],hc[1],s*.62,[255,130,140],.22*hh);glow(g,hc[0],hc[1],s*.24,PINK,.34*hh)}T.hati(g,hc[0],hc[1],.050*s*(1+.12*hh),t,1,.6);
  burung(g,t,sun,1);B.debu(g,t,80,[255,240,200],.62,9);g.restore();mekar(g,.10)}
module.exports={gambar,kamera,pose,lapis:{vin:.26,vc:[.42,.40,.52]}};
