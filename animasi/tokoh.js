// Peluk Pelan: round white head, simple face, small body, glowing pink heart. Units: 1 = about two thirds of the figure, ground at y 0, up is negative.
const D=require('./dasar.js'),AN=require('./anatomi.js');
const {W,H,TAU,cl,lerp,sm,ease,mixc,rgb,sR,glow,kanvas,kurva,HEART,PINK,detak}=D;const {sin,cos,hypot,atan2,PI,max,min,abs}=Math;
const UK={paha:.305,betis:.305,F:.172,atas:.212,bawah:.202,telapak:.082,kepala:.235};
const PUTIH={c0:[255,253,250],c1:[222,217,240],edge:[132,116,172],ted:[116,100,170],pipi:[255,150,170],gurat:[62,42,86]};
const lp=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k)),q3=(a,b,c,k)=>{const u=1-k;return a.map((v,i)=>u*u*v+2*u*k*b[i]+k*k*c[i])};
// ---------- limbs: a smooth tube with a round joint ----------
function alur(S,E,Z,r,b=.30){const A=lp(E,S,b),B=lp(E,Z,b),P=[],tb=(p,u)=>P.push({x:p[0],y:p[1],r:u<.5?lerp(r[0],r[1],sm(u*2)):lerp(r[1],r[2],sm(u*2-1))});for(let i=0;i<10;i++)tb(lp(S,A,i/10),.5*(1-b)*i/10);for(let i=0;i<=12;i++)tb(q3(A,E,B,i/12),lerp(.5-.5*b,.5+.5*b,i/12));for(let i=1;i<=10;i++)tb(lp(B,Z,i/10),lerp(.5+.5*b,1,i/10));return P}
const rantai=(g,P,k=1)=>{for(let i=0;i+1<P.length;i++)AN.kapsul(g,[P[i].x,P[i].y,0,P[i].r*k],[P[i+1].x,P[i+1].y,0,P[i+1].r*k])};
// w palette, ys [top,bottom] of the whole figure for one shared gradient, sambung: the start melts into the body, lx light from the left (-1) or right (1)
function tabung(g,P,o){const n=P.length,w=o.w,R=P[n>>1].r,ow=o.ow,a=P[0],m=P[Math.round(n*.30)],lx=o.lx??-.6;g.save();g.lineCap=g.lineJoin='round';
  const pudar=(c,al)=>{if(!o.sambung)return rgb(c,al);const G=g.createLinearGradient(a.x,a.y,m.x,m.y);G.addColorStop(.15,rgb(c,0));G.addColorStop(1,rgb(c,al));return G};
  // soft shadow on what lies behind
  if(o.bay){g.save();g.globalCompositeOperation='source-atop';for(const[k,al]of[[3.2,.10],[2.2,.10],[1.3,.10]]){g.beginPath();g.translate(0,R*.22);rantai(g,P);g.strokeStyle=pudar(w.ted,al*o.bay);g.lineWidth=R*k*.7;g.stroke()}g.restore()}
  if(o.tahap!==2){g.beginPath();rantai(g,P);g.strokeStyle=pudar(w.edge,.95);g.lineWidth=ow*2;g.stroke()}if(o.tahap===1){g.restore();return}
  const G=g.createLinearGradient(0,o.ys[0],0,o.ys[1]);const c0=o.jauh?mixc(w.c0,w.ted,.26):w.c0,c1=o.jauh?mixc(w.c1,w.ted,.34):w.c1;G.addColorStop(0,rgb(c0));G.addColorStop(1,rgb(c1));
  g.beginPath();rantai(g,P);g.fillStyle=G;g.fill();
  g.beginPath();rantai(g,P);g.clip();for(let i=0;i<4;i++){const v=i/3,f=lerp(.55,1.02,v);g.beginPath();P.forEach((p,j)=>g[j?'lineTo':'moveTo'](p.x-lx*p.r*f,p.y+.55*p.r*f));g.strokeStyle=pudar(w.ted,o.jauh?.07:.085);g.lineWidth=R*lerp(1.3,.35,v);g.stroke()}g.beginPath();P.forEach((p,j)=>g[j?'lineTo':'moveTo'](p.x+lx*p.r*.55,p.y-.35*p.r));g.strokeStyle=pudar(w.kilau||[255,255,255],w.kilauA??.30);g.lineWidth=R*.45;g.stroke();g.restore()}
// ---------- hands ----------
// small on screen: a clean closed hand; larger: thumb and four fingers. (x,y) wrist, ang direction of the fingers, u palm length in px
function telapak(g,x,y,ang,u,pose,m,o){const w=o.w,isi=rgb(o.jauh?mixc(lp(w.c0,w.c1,.6),w.ted,.30):lp(w.c0,w.c1,o.nada??.45)),gr=rgb(w.edge,.95);
  if((u<21&&!o.jari)||o.tutup){const c=cos(ang),s=sin(ang),q=(a,b,r)=>[x+c*a*u-s*b*u*m,y+s*a*u+c*b*u*m,0,r*u],I=()=>{g.beginPath();AN.kapsul(g,q(.0,0,.27),q(.55,0,.40));AN.kapsul(g,q(.55,0,.40),q(1.02,.03,.33));AN.kapsul(g,q(.42,-.24,.17),q(.84,-.44,.145))};g.save();g.lineJoin='round';I();g.strokeStyle=gr;g.lineWidth=o.ow*2;g.stroke();I();g.fillStyle=isi;g.fill();
    g.strokeStyle=rgb(w.edge,.6);g.lineWidth=max(1,u*.06);g.lineCap='round';g.beginPath();for(const v of u<21?[.12]:[-.13,.05,.22]){const a=q(.86-.25*Math.abs(v-.05),v,0),b=q(1.30-1.1*(v-.05)**2,v*.92+.01,0);g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}g.stroke();g.restore();return}
  if(u<58){AN.kecil(g,x,y,ang,u,isi,gr,pose,{px:u,cermin:m<0,yaw:o.yaw||0,telapak:o.dalam});return}
  const W_={...AN.PUTIH,c0:w.c0,c1:lp(w.c0,w.c1,.55),g:w.ted,garis:gr,garisW:o.ow,lipatan:w.edge};const c=cos(ang),s=sin(ang);g.save();g.beginPath();[[.06,-3],[4,-3],[4,3],[.06,3]].forEach((v,i)=>g[i?'lineTo':'moveTo'](x+c*v[0]*u-s*v[1]*u,y+s*v[0]*u+c*v[1]*u));g.clip();AN.gambar(g,{x,y,u,rot:ang+PI/2,m,telapak:o.dalam?1:0,yaw:o.yaw||0,pitch:o.pitch||0,asal:0,persp:.05},pose,{warna:W_,lengan:0,tanpaLengan:1,bagian:o.bagian});g.restore();
  if(o.bagian!=='depan'){g.fillStyle=isi;g.beginPath();AN.kapsul(g,[x-c*u*.02,y-s*u*.02,0,u*.235],[x+c*u*.24,y+s*u*.24,0,u*.262]);g.fill()}}
// ---------- head and face ----------
const kedip=(t,s=0)=>{const p=2.9,i=Math.floor((t+s)/p),u=(t+s)-i*p-.9-1.1*sR(i,71);return u>0&&u<.24?sin(PI*u/.24):0};
// f: yaw -1..1, pitch, buka 0..1 eyes, senyum -1..1, alis 0..1 worried, mulut 0..1 open, merah cheeks, air tears, basah wet lower lids
function kepala(g,x,y,R,rot,f,w,o={}){g.save();g.translate(x,y);g.rotate(rot||0);const lx=o.lx??-.6,ow=o.ow;
  g.beginPath();g.ellipse(0,0,R,R*.965,0,0,TAU);g.strokeStyle=rgb(w.edge,.95);g.lineWidth=ow*2;g.stroke();const G=g.createRadialGradient(lx*R*.42,-R*.45,R*.12,lx*R*.1,-R*.05,R*1.28);G.addColorStop(0,rgb(w.c0));G.addColorStop(.55,rgb(mixc(w.c0,w.c1,.28)));G.addColorStop(1,rgb(mixc(w.c1,w.ted,.22)));g.fillStyle=G;g.fill();
  if(o.isi){g.save();g.beginPath();g.ellipse(0,0,R*.985,R*.95,0,0,TAU);g.clip();o.isi(g,R);g.restore()}
  if(f){const ya=(f.yaw||0),px=(u)=>R*(sin(cl(u*.9+ya*.62,-1.5,1.5))),sk=u=>max(.25,cos(cl(u*.9+ya*.62,-1.5,1.5))),py=(f.pitch||0)*R*.16,al=f.a??1;g.globalAlpha*=al;
    // cheeks
    for(const s of[-1,1])D.glow(g,px(s*.62),R*.30+py,R*.23*sk(s*.62),w.pipi,(f.merah??.5)*.62,R*.15,'source-over',1.5);
    g.strokeStyle=g.fillStyle=rgb(w.gurat);g.lineCap=g.lineJoin='round';const lw=max(2,R*.045);
    for(const s of[-1,1]){const ex=px(s*.40),ey=R*.08+py,k=sk(s*.40),b=cl((f.buka??1)*(1-(f.kedip||0)));g.lineWidth=lw;
      if(b<.34){const d=R*(f.lengkung??.055),q=R*.125*k;g.beginPath();g.moveTo(ex-q,ey-d*.2);g.quadraticCurveTo(ex,ey+d*1.9,ex+q,ey-d*.2);g.stroke()}
      else{const gx=(f.px||0)*R*.03,gy=(f.py||0)*R*.03;g.beginPath();g.ellipse(ex+gx,ey+gy,R*.062*max(.6,k),R*.098*b,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.arc(ex+gx+R*.018,ey+gy-R*.036*b,R*.021,0,TAU);g.fill();g.fillStyle=rgb(w.gurat);
        if(b<.86){g.lineWidth=lw*.8;g.beginPath();g.moveTo(ex-s*R*.095*k,ey-R*(.098*b+.018));g.quadraticCurveTo(ex+s*R*.03*k,ey-R*(.098*b+.030),ex+s*R*.105*k,ey-R*(.098*b-.024));g.stroke()}}
      // wet eyes: a line of light on the lower lid
      if(f.basah&&b>=.34){const wy=ey+(f.py||0)*R*.03+R*.098*b;g.save();g.globalAlpha*=f.basah;g.fillStyle='rgb(176,208,244)';g.beginPath();g.ellipse(ex+(f.px||0)*R*.03,wy-R*.004,R*.074*max(.6,k),R*.026,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(ex-R*.022,wy-R*.012,R*.024,R*.011,0,0,TAU);g.fill();g.restore()}
      const aw=f.alis||0;if(aw>.02||f.alisTetap){g.save();g.globalAlpha*=f.alisTetap?1:cl(aw*2);g.lineWidth=lw*.78;g.beginPath();const by=ey-R*.25;g.moveTo(ex-s*R*.09*k,by-R*.075*aw);g.quadraticCurveTo(ex,by-R*.045,ex+s*R*.10*k,by+R*.035*aw);g.stroke();g.restore()}
      if(f.air){const u=f.air;glow(g,ex+s*R*.02,ey+R*(.13+.05*u),R*.07,[190,220,255],.5*u,R*.09,'source-over')}}
    const mx=px(0),my=R*.36+py,sn=f.senyum||0,mw=R*(.085+.03*abs(sn))*sk(0);g.lineWidth=lw*.9;if((f.mulut||0)>.05){g.beginPath();g.ellipse(mx,my,mw*.62,R*.055*f.mulut+R*.012,0,0,TAU);g.fill()}else{g.beginPath();g.moveTo(mx-mw,my-sn*R*.018);g.quadraticCurveTo(mx,my+sn*R*.075,mx+mw,my-sn*R*.018);g.stroke()}}
  g.restore()}
function hati(g,x,y,s,t,a=1,kuat=1){const k=detak(t),z=s*(1+.10*k);glow(g,x,y,s*(3.4+1.5*k),PINK,(.34+.36*k)*a*kuat);glow(g,x,y,s*1.9,[255,150,180],(.45+.3*k)*a*kuat);g.save();g.globalAlpha*=a;g.translate(x,y);g.beginPath();HEART(g,z);const G=g.createLinearGradient(0,-z,0,z);G.addColorStop(0,'#ff9dba');G.addColorStop(1,'#f4568a');g.fillStyle=G;g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-z*.42,-z*.32,z*.17,z*.11,-.6,0,TAU);g.fill();g.restore()}
// ---------- whole figure ----------
// P: n neck, p hip, k head, ht head tilt, muka face, lengan [{S,E,H,ang,pose,m,yaw,lapis}], kaki [{L,A,tapak,lapis}]
//    lapis: -1 behind the body, 0 over the body, 1 over the head. d: 1 looks right, -1 mirrored
// o: w palette, lx, rims [[x,y,colour,amount,radius] in units], teduh [colour,amount], aura, hati, sebelum(h,q), antara(h,q), peluk(h,q) something held against the chest, under the arms of layer 1, sesudah(h,q)
function tokoh(g,X,Y,S,P,t,o={}){const L=kanvas('tokoh'+(o.nama||'')),h=L.g,d=P.d||1,w=o.w||PUTIH,q=p=>[X+p[0]*S*d,Y+p[1]*S],ow=max(1.6,S*.0082),ys=[q(P.k)[1]-S*.2,Y+S*.02],lx=(o.lx??-.6),K={w,ow,ys,lx};
  const kaki=(k,tahap)=>{const jauh=k.jauh;tabung(h,alur(q(k.P||P.p),q(k.L),q(k.A),[.066*S,.046*S,.030*S],k.b??.24),{...K,jauh,sambung:!jauh&&!tahap&&!k.utuh,tahap});if(tahap===1)return;const T=k.tapak;if(T){const isi=rgb(jauh?mixc(w.c1,w.ted,.34):w.c1),gr=rgb(w.edge,.95),F=UK.F*S*(T.F||1),opt={isi,garis:gr,px:F,garisW:ow/F};if(T.depan){const p=q([T.x,T.y]);AN.kakiDepan(h,p[0],p[1],F,T.m*d,{...opt,k:T.k||0})}else{const p=q([T.x,T.y]);AN.kakiSisi(h,p[0],p[1],F,(T.d||1)*d,T.th||0,opt)}
      // ankle over the seam
      const a=q(k.A),b=q(lp(k.A,k.L,.12));h.fillStyle=isi;h.beginPath();AN.kapsul(h,[a[0],a[1],0,.0235*S],[b[0],b[1],0,.027*S]);h.fill()}};
  const lengan=a=>{const s=q(a.S),e=q(a.E),z=q(a.H);tabung(h,alur(s,e,z,[.040*S,.034*S,.0265*S],a.b??.34),{...K,jauh:a.jauh,sambung:!a.jauh,bay:a.bay??(a.lapis>=0?.8:0)});if(a.pose!==null){const an=a.ang!==undefined?(d>0?a.ang:PI-a.ang):atan2(z[1]-e[1],z[0]-e[0]);if(a.pegang)a.pegang(h,z,an,0);telapak(h,z[0],z[1],an,UK.telapak*S*(a.u||1),a.pose||'santai',(a.m||1)*d,{...K,jauh:a.jauh,yaw:a.yaw,dalam:a.dalam,pitch:a.pitch,nada:cl((z[1]-ys[0])/(ys[1]-ys[0])),jari:a.jari,tutup:a.tutup});if(a.pegang)a.pegang(h,z,an,1)}};
  const badan=tahap=>{const n=q(P.n),p=q(P.p),m=lp(n,p,.55),a=lp(n,p,.17),B=[{x:n[0],y:n[1],r:.044*S},{x:a[0],y:a[1],r:.076*S},{x:m[0],y:m[1],r:.086*S},{x:p[0],y:p[1],r:.090*S}];tabung(h,B,{...K,tahap});if(tahap===1)return;};
  const uji=(A,l,f)=>{for(const a of A||[])if((a.lapis??0)===l)f(a)};
  if(o.hanyaTangan){for(const a of P.lengan){const e=q(a.E),z=q(a.H),an=d>0?a.ang:PI-a.ang;telapak(h,z[0],z[1],an,UK.telapak*S*(a.u||1),a.pose||'santai',(a.m||1)*d,{...K,yaw:a.yaw,dalam:a.dalam,nada:cl((z[1]-ys[0])/(ys[1]-ys[0])),tutup:a.tutup})}h.globalCompositeOperation='source-atop';for(const r of o.rims||[]){const c=q([r[0],r[1]]);glow(h,c[0],c[1],r[4]*S,r[2],r[3],r[4]*S,'source-atop',1.4)}h.globalCompositeOperation='source-over';g.drawImage(L.c,0,0);return q}
  if(o.hanyaLengan){for(const a of P.lengan)lengan({...a,sambungKuat:1});g.drawImage(L.c,0,0);return q}
  if(o.sebelum)o.sebelum(h,q);uji(P.kaki,-1,kaki);uji(P.lengan,-1,lengan);if(!o.tanpaBadan)badan(1);uji(P.kaki,0,k=>kaki(k,1));uji(P.lengan,0,a=>{if(!a.jauh&&!a.lepas)tabung(h,alur(q(a.S),q(a.E),q(a.H),[.040*S,.034*S,.0265*S],.34),{...K,tahap:1})});if(!o.tanpaBadan)badan(2);uji(P.kaki,0,k=>kaki(k,2));const HB=()=>{if(!o.tanpaBadan&&o.dada!==0&&o.hati!==0){const c=q(P.hati||lp(P.n,P.p,.32));hati(h,c[0]+(P.hx||0)*S*d,c[1],.052*S,t,o.hati??1,.9)}};if(o.hatiTutup)HB();if(o.antara)o.antara(h,q);
  const kp=()=>{const k=q(P.k);kepala(h,k[0],k[1],UK.kepala*S*(P.kr||1),(P.ht||0)*d,P.muka?{...P.muka,yaw:(P.muka.yaw||0)*d,px:(P.muka.px||0)*d}:null,w,{lx,ow,isi:o.isiKepala})};
  if(P.kepalaAkhir){uji(P.lengan,0,lengan);kp()}else{kp();uji(P.lengan,0,lengan)}uji(P.kaki,1,kaki);if(!o.hatiTutup)HB();if(o.peluk)o.peluk(h,q);uji(P.lengan,1,lengan);if(o.sesudah)o.sesudah(h,q);
  // light of the scene falls on the figure only
  h.globalCompositeOperation='source-atop';if(o.teduh){h.fillStyle=rgb(o.teduh[0],o.teduh[1]);h.fillRect(0,0,W,H)}for(const r of o.rims||[]){const c=q([r[0],r[1]]);glow(h,c[0],c[1],r[4]*S,r[2],r[3],r[4]*S,'source-atop',1.4)}h.globalCompositeOperation='source-over';
  if(o.aura!==0){const c=q(lp(P.n,P.k,.5));glow(g,c[0],c[1],S*(o.auraR||1.15),o.auraC||[255,226,214],o.aura??.22,S*(o.auraR||1.15)*1.2)}
  g.save();g.globalAlpha*=o.a??1;g.drawImage(L.c,0,0);g.restore();
  // the heart shines through everything
  if(o.hati!==0&&o.sinarHati!==0){const c=q(P.hati||lp(P.n,P.p,.32));glow(g,c[0],c[1],S*(.30+.12*detak(t)),PINK,(.20+.20*detak(t))*(o.sinarHati??1)*(o.a??1))}return q}
// contact shadow on the ground
const bayangan=(g,x,y,rx,ry,c,a)=>D.glow(g,x,y,rx,c,a,ry,'source-over',1.3);
// ---------- walking, seen from the side ----------
// S steps [[time, place, foot 0|1],...]; bx(t) place of the body; returns pose with the body at x 0 and the feet relative to it
function jalanSisi(t,ST,bx,o={}){const F=UK.F,J=[0,1].map(n=>AN.jejakT(t,ST,n,{ayun:.36,bangun:.13,angkat:.06,...o.kaki})),x=bx(t),R=J.map(j=>({...j,x:j.x-x})),br=.006*sin(t*2.1),h=AN.pinggul(R,F,.604,o.hmax||.632)-(o.turun||0),c=o.condong||0,hip=[c*-.12,-h],n=[hip[0]+c*.40,hip[1]-.385+br+abs(c)*.05],k=[n[0]+c*.16+(o.kx||0),n[1]-.225+(o.ky||0)+br];
  const kaki=n_=>{const A=AN.pergelangan(R[n_],F),L=AN.lututT(hip,A,.303);return{L,A,tapak:{x:R[n_].x,y:-R[n_].y,th:R[n_].th},jauh:n_===1,lapis:n_===1?-1:0}};
  const lengan=n_=>{const s=[n[0]+(n_?.012:-.012),n[1]+.055],a=(o.ayun??.95)*R[1-n_].x*1.25+(o.a0||0),b=.28+.20*max(0,a),E=[s[0]+UK.atas*sin(a),s[1]+UK.atas*cos(a)],Z=[E[0]+UK.bawah*sin(a+b),E[1]+UK.bawah*cos(a+b)];return{S:s,E,H:Z,m:n_?1:-1,yaw:.35,jauh:n_===1,lapis:n_===1?-1:0,pose:'santai'}};
  return{n,p:hip,k,ht:o.ht??.05+.02*sin(t*1.3),kaki:[kaki(1),kaki(0)],lengan:o.lengan||[lengan(1),lengan(0)],R,hx:.022,muka:{yaw:.62,...o.muka}}}
// arm solved from shoulder to hand; s side of the elbow
const tekuk=(S,Z,s,a=UK.atas,b=UK.bawah)=>{const dd=hypot(Z[0]-S[0],Z[1]-S[1]),m=a+b-.004;const Q=dd>m?lp(S,Z,m/dd):Z;return{S,E:AN.sendi(S,Q,a,b,s),H:Q}};
module.exports={UK,PUTIH,lp,q3,alur,rantai,tabung,telapak,kedip,kepala,hati,tokoh,bayangan,jalanSisi,tekuk};
