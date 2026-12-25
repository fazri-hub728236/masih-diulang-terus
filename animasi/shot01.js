// 1. 0.00-3.10 Dusty red and cream. A giant record turns under his feet; he walks and stays where he is.
const D=require('./dasar.js'),T=require('./tokoh.js'),B=require('./benda.js');
const {W,H,TAU,cl,lerp,sm,ease,sj,mixc,rgb,sR,nz,glow,gelap,sinar,lukis,jalur,cuci,mekar,kam,ayun}=D;const {sin,cos,PI,abs,exp,log}=Math;
const M0=[150,74,68],M1=[96,38,46],KRIM=[246,228,198],HIT=[64,24,36];
const DX=540,DY=1218,RX=690,RY=236,S=400,LK=.21,RJ=84*38/TAU,f=RJ/RX; // path of 38 steps: every step falls into an old footprint
const ST=[-.82,-.38,.13,.72,1.16,1.60,2.06,2.47,2.91,3.35,3.79,4.23].map((t,i)=>[t,i*LK,i%2]),BX=ST.map(s=>[s[0],[s[1]-LK*.42]]),bx=t=>jalur(t,BX)[0];
const kamera=t=>{const k=ease((t-2.30)/1.22),z=(1+.040*t/3.1)*exp(k*log(6.4)),u=1-1/z*(1+.040*t/3.1);return kam(z,lerp(540,547,cl(u*1.15)),lerp(960-6*t,896,cl(u*1.15)))};
function gambar(g,t){const C=kamera(t),sw=ayun(t),rot=bx(t)*S/RJ;g.save();
  let G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,rgb([104,44,50]));G.addColorStop(.42,rgb([168,88,78]));G.addColorStop(.62,rgb([150,72,68]));G.addColorStop(1,rgb([74,28,38]));g.fillStyle=G;g.fillRect(0,0,W,H);g.save();C.pakai(g);
  // a big pale lamp far behind him
  glow(g,540,860,620,[255,206,160],.30+.05*sw,700);gelap(g,540,840,300,[214,138,112],.30,300,1.1);
  cuci(g,.55,1,-t*4,0);sinar(g,80,-120,1.13,1900,60,420,[255,222,180],.30+.05*sw);
  // plinth of the player
  lukis(g,g=>{g.ellipse(DX,DY+66,RX*1.13,RY*1.16,0,0,TAU)},{c:[[120,52,54],[62,22,34]],b:[-200,900,1300,1560],garis:.35,tepiW:30});gelap(g,DX,DY+52,RX*1.05,[30,8,18],.55,RY*1.06,.7);
  // edge and face of the record
  g.beginPath();g.ellipse(DX,DY+20,RX,RY,0,0,TAU);g.fillStyle=rgb([36,12,24]);g.fill();G=g.createLinearGradient(0,DY-RY,0,DY+RY);G.addColorStop(0,rgb([104,46,54]));G.addColorStop(1,rgb([70,26,40]));g.beginPath();g.ellipse(DX,DY,RX,RY,0,0,TAU);g.fillStyle=G;g.fill();
  g.save();g.translate(DX,DY);g.scale(1,RY/RX);g.beginPath();g.arc(0,0,RX,0,TAU);g.clip();
    // light on the grooves stands still while the record turns
    G=g.createConicGradient(-.15,0,0);for(const[u,a]of[[0,0],[.05,.20],[.10,0],[.36,0],[.45,.34],[.52,.08],[.60,0],[.80,0],[.88,.13],[.94,0],[1,0]])G.addColorStop(u,rgb([255,208,176],a));g.fillStyle=G;g.beginPath();g.arc(0,0,RX,0,TAU);g.fill();
    for(let i=0;i<34;i++){const r=RX*(.33+.655*i/34);g.beginPath();g.arc(0,0,r+1.6*sin(i*2.3),0,TAU);g.strokeStyle=i%6===2?rgb([30,8,20],.55):rgb(i%2?[30,8,20]:[214,140,120],i%2?.26:.13);g.lineWidth=i%6===2?5:2.4;g.stroke()}
    g.rotate(rot);// everything below turns with the record
    for(let i=0;i<70;i++){const a=sR(i,31)*TAU,r=RX*(.35+.62*sR(i,32));g.beginPath();g.arc(r*cos(a),r*sin(a),1.4+2.4*sR(i,33),0,TAU);g.fillStyle=rgb(KRIM,.18+.25*sR(i,34));g.fill()}
    g.strokeStyle=rgb(KRIM,.30);g.lineWidth=3;g.lineCap='round';for(const[a,r0,r1]of[[.6,.42,.66],[2.5,.70,.95],[4.4,.5,.9]]){g.beginPath();g.moveTo(RX*r0*cos(a),RX*r0*sin(a));g.quadraticCurveTo(RX*(r0+r1)/2*cos(a+.05),RX*(r0+r1)/2*sin(a+.05),RX*r1*cos(a+.03),RX*r1*sin(a+.03));g.stroke()}
    // his old footprints, all the way round
    for(let i=0;i<38;i++){const a=PI/2-i*LK*S/RJ,r=RJ+(i%2?9:-9);g.save();g.translate(r*cos(a),r*sin(a));g.rotate(a-PI/2);g.scale(1,1.9);g.fillStyle=rgb([255,226,196],.34);g.beginPath();g.ellipse(14,0,15,5,0,0,TAU);g.fill();g.beginPath();g.ellipse(-13,0,8,4.4,0,0,TAU);g.fill();g.restore()}
    // label
    const R=RX*.30;g.beginPath();g.arc(0,0,R,0,TAU);G=g.createRadialGradient(0,0,10,0,0,R);G.addColorStop(0,rgb([250,232,204]));G.addColorStop(1,rgb([226,186,150]));g.fillStyle=G;g.fill();g.strokeStyle=rgb([150,66,62],.8);g.lineWidth=7;g.beginPath();g.arc(0,0,R*.90,0,TAU);g.stroke();g.lineWidth=3;g.beginPath();g.arc(0,0,R*.52,0,TAU);g.stroke();
    // two small figures on the label: the same old story
    for(const s of[-1,1]){g.save();g.rotate(s*.62-PI/2);g.translate(R*.70,0);g.rotate(PI/2);g.fillStyle=rgb([150,66,62],.95);g.beginPath();g.arc(0,-15,9,0,TAU);g.fill();g.beginPath();g.ellipse(0,8,8,16,0,0,TAU);g.fill();g.restore()}g.strokeStyle=rgb([150,66,62],.8);g.lineWidth=4;g.beginPath();for(let i=0;i<=40;i++){const a=.5+i/40*2.2;g.lineTo(R*(.72+.05*sin(i*1.7))*cos(a),R*(.72+.05*sin(i*1.7))*sin(a))}g.stroke();
  g.restore();
  gelap(g,DX,DY-3,16,[40,14,24],1,8,.4);g.fillStyle=rgb([236,206,176]);g.beginPath();g.roundRect(DX-6,DY-26,12,28,6);g.fill();
  // arm with the needle, on the groove behind him
  {const nx=742,ny=1112+1.8*sin(rot*9)+1.2*nz(t*2,4),P=[[1064,884],[1040,960],[930,1040],[nx+34,ny-40]];gelap(g,nx+10,ny+16,74,[24,6,16],.55,20);lukis(g,g=>{g.ellipse(1062,930,74,42,0,0,TAU)},{c:[[214,170,136],[122,60,56]],b:[980,890,1130,980]});
    for(const[w,c]of[[25,[70,28,36]],[18,[240,214,182]],[6,[255,244,226]]]){g.strokeStyle=rgb(c);g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(...P[0]);g.bezierCurveTo(...P[1],...P[2],...P[3]);g.stroke()}
    g.save();g.translate(nx+20,ny-26);g.rotate(-.62);lukis(g,g=>g.roundRect(-34,-19,66,34,8),{c:[[250,230,202],[196,142,116]],b:[-34,-19,34,16]});g.restore();g.strokeStyle=rgb([255,244,226]);g.lineWidth=4;g.beginPath();g.moveTo(nx+2,ny-12);g.lineTo(nx-6,ny+6);g.stroke();glow(g,nx-6,ny+6,26+8*sin(t*5),[255,224,180],.55)}
  g.restore();
  // he walks, the same place under him again and again
  const p=C.p(540,DY+RY*f),s=S*C.z,P=T.jalanSisi(t,ST,bx,{condong:.05,hmax:.654,muka:{buka:.62,senyum:-.35,alis:.65,merah:.45,py:.6,kedip:T.kedip(t,1.3)},kx:.012,ht:.07+.02*sin(t*1.1)});
  for(const k of P.kaki){const y=-(RY*f)*(1-cos(k.tapak.x*S/RJ))/S;k.tapak.y+=y;k.A=[k.A[0],k.A[1]+y]}
  for(const k of P.kaki)T.bayangan(g,p[0]+k.tapak.x*s+s*.03,p[1]+4*C.z,s*.17,s*.035,[24,6,16],.55*(1-cl(-k.tapak.y*9)));
  // long shadow away from the lamp light
  g.save();g.translate(p[0],p[1]);g.transform(1,0,1.25,.16,0,0);gelap(g,0,-s*.55,s*.20,[30,8,20],.36,s*.75,1.2);g.restore();
  T.tokoh(g,p[0],p[1],s,P,t,{w:{...T.PUTIH,c1:[236,214,214],edge:[150,86,98],ted:[150,84,100]},lx:-.7,rims:[[-.75,-1.5,[255,226,184],.50,.9],[.5,-.4,[150,60,66],.28,.8]],auraC:[255,214,184],aura:.26});
  g.save();C.pakai(g);B.debu(g,t,70,[255,226,190],.55,3);g.restore();mekar(g,.42);g.restore()}
// where his head is on screen: the next shot opens inside it
const kepala=t=>{const C=kamera(t),p=C.p(540,DY+RY*f),s=S*C.z;return[p[0]+.05*s,p[1]-1.262*s,.235*s]};
module.exports={gambar,kamera,kepala,lapis:{vin:.55,vc:[.22,.05,.10]}};
