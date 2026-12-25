// Hands, feet and walking for every person in the film. The hand is a small 3D skeleton (wrist, palm, four fingers with
// three bones, a thumb with two bones on its own base), so it bends only at joints, only in the natural direction, from any side.
// Local hand frame: 1 = length of the palm, y from wrist to fingertips, x towards the thumb, z towards the back of the hand.
const L=require('./dasar.js');
const {W,H,TAU,cl,lerp,sm,ease,mixc,rgb,glow,createCanvas}=L;
const {sin,cos,hypot,atan2,acos,PI,max,min,abs}=Math;
const kan=()=>{const c=createCanvas(W,H);return{c,g:c.getContext('2d')}};
// ---------- skeleton ----------
const JARI=[{x:.295,y:.955,z:0,r:.100,l:[.44,.27,.17],s:.10},{x:.095,y:1.0,z:.018,r:.104,l:[.48,.31,.18],s:.015},{x:-.108,y:.955,z:.008,r:.099,l:[.45,.285,.175],s:-.075},{x:-.288,y:.86,z:-.022,r:.084,l:[.345,.205,.155],s:-.19}];
const BATAS=[[-.42,1.62],[0,1.95],[0,1.35]],kl=(v,[a,b])=>min(b,max(a,v));
const sil=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],nrm=a=>{const d=hypot(...a)||1;return a.map(v=>v/d)};
// pose: j = four fingers [knuckle, middle joint, end joint] in radians, s = spread, t = thumb [away from palm edge, in front of palm, joint 1, joint 2, roll]
const lipat=(k,sel=.06)=>[0,1,2,3].map(i=>{const q=cl(k*(1+sel*i)+(k>0&&k<1?.02*i:0));return[1.42*q,1.72*q,1.02*q]});
const POSE={
  datar:{j:[[.02,.06,.03],[.02,.06,.03],[.02,.07,.04],[.03,.08,.04]],s:.35,t:[.52,.22,.12,.08,0]},
  terbuka:{j:[[-.10,.10,.05],[-.12,.08,.05],[-.10,.10,.06],[-.06,.14,.07]],s:1.55,t:[1.02,.20,.02,.02,0]},
  santai:{j:[[.20,.40,.22],[.30,.50,.28],[.40,.56,.31],[.46,.58,.32]],s:.60,t:[.66,.30,.20,.20,.15]},
  kepal:{j:[[1.40,1.75,1.0],[1.45,1.78,1.0],[1.48,1.78,1.0],[1.50,1.74,1.0]],s:.1,t:[.42,.95,.62,.78,.5]},
  ketuk:{j:[[1.02,1.72,1.05],[.98,1.80,1.10],[1.12,1.78,1.05],[1.24,1.74,1.0]],s:.1,t:[.42,.86,.55,.70,.4]},
  tunjuk:{j:[[.30,.20,.10],[1.12,1.45,.75],[1.26,1.52,.80],[1.34,1.50,.80]],s:.25,t:[.50,.62,.42,.45,.3]},
  gelas:{j:[[.58,.78,.42],[.62,.84,.46],[.68,.86,.46],[.74,.84,.44]],s:.4,t:[.82,.92,.18,.22,.5]},
  sendok:{j:[[.74,.86,.28],[.96,1.02,.40],[1.18,1.36,.66],[1.28,1.42,.70]],s:.2,t:[.50,.86,.30,.34,.5]},
  sutil:{j:[[1.05,1.28,.55],[1.14,1.40,.62],[1.22,1.46,.66],[1.30,1.46,.66]],s:.2,t:[.52,.92,.42,.42,.5]},
  jumput:{j:[[.62,.62,.22],[.70,.66,.26],[.92,.86,.40],[1.02,.92,.44]],s:.05,t:[.36,.74,.20,.16,.6]},
  hp:{j:[[.30,.46,.26],[.32,.50,.28],[.34,.52,.30],[.38,.52,.30]],s:.4,t:[.62,-.30,.12,.16,1.75]},
  telur:{j:[[.36,.52,.30],[.40,.56,.32],[.44,.58,.34],[.50,.58,.34]],s:.75,t:[.98,.40,.05,.12,.5]},
  tadah:{j:[[.16,.28,.18],[.18,.32,.20],[.22,.36,.22],[.28,.40,.24]],s:.25,t:[.78,.18,.05,.05,.1]},
  usap:{j:[[.06,.12,.06],[.06,.12,.06],[.07,.14,.07],[.09,.17,.08]],s:.8,t:[.78,.18,.06,.06,0]},
  pegang:{j:[[.95,.92,.40],[1.0,.98,.42],[1.05,1.0,.44],[1.08,1.0,.44]],s:.25,t:[.48,.98,.22,.24,.7]},
};
const lp=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>lp(v,b[i],k)):lerp(a,b,k);
const P_=p=>typeof p==='string'?POSE[p]:p;
// from one pose to another: the fingers follow the wrist a little later, one after the other
const campur=(A,B,k)=>{A=P_(A);B=P_(B);if(k<=0)return A;if(k>=1)return B;const q=i=>sm(cl(k*1.32-.075*i-.02));return{j:A.j.map((f,i)=>lp(f,B.j[i],q(i+.6))),s:lerp(A.s,B.s,q(1)),t:lp(A.t,B.t,q(0))}};
// thumb and index finger: k 0 almost touching, 1 wide apart
const cubit=k=>({j:[[lerp(.70,.12,k),lerp(.98,.34,k),lerp(.42,.14,k)],[lerp(.94,.80,k),1.22,.60],[1.10,1.36,.70],[1.20,1.40,.70]],s:lerp(.8,1.4,k),t:[lerp(.56,1.0,k),lerp(.62,.36,k),lerp(.34,.02,k),lerp(.34,.04,k),lerp(.75,.45,k)]});
function ibuJari(T){const[a,o,m,i,ro=0]=T,A=kl(a,[.05,1.25]),d=[sin(A)*cos(o),cos(A)*cos(o),-sin(o)];let p=[.215,.205,-.055],D=nrm(d);const w=nrm([-1,.12,-.42]),J=[[...p,.135]],V=[];
  const tg=()=>nrm(w.map((v,k)=>v-dt(w,D)*D[k]));[[.40,.116,0],[.33,.107,kl(m,[-.15,1.1])],[.20,.091,kl(i,[-.2,1.3])]].forEach(([l,r,q])=>{const u=tg();D=nrm(D.map((v,k)=>v*cos(q)+u[k]*sin(q)));p=p.map((v,k)=>v+D[k]*l);const u2=tg(),n0=u2.map(v=>-v),b=sil(D,n0);J.push([...p,r]);const n=n0.map((v,k)=>v*cos(ro)+b[k]*sin(ro));V.push({d:D,n,w:nrm(sil(D,n)),l})});return{J,V,ib:1}}
function rangka(P){const R=JARI.map((J,i)=>{const a=kl(P.j[i][0],BATAS[0]),b=kl(P.j[i][1],BATAS[1]),c=kl(P.j[i][2],BATAS[2]),sp=J.s*P.s*1.9*(1-.85*cl(a/1.3))+(a>.4?-J.x*.16*cl((a-.4)/1):0),d0=[sin(sp),cos(sp),0],w=[cos(sp),-sin(sp),0];let th=0,p=[J.x,J.y,J.z];const Q=[[...p,J.r*1.03]],V=[];[a,b,c].forEach((q,k)=>{th+=q;const d=[d0[0]*cos(th),d0[1]*cos(th),-sin(th)],n=[d0[0]*sin(th),d0[1]*sin(th),cos(th)];p=p.map((v,m)=>v+d[m]*J.l[k]);Q.push([...p,J.r*[1,.92,.82][k]]);V.push({d,n,w,l:J.l[k],q})});return{J:Q,V}});R.push(ibuJari(P.t));return R}
// ---------- projection. M: x,y (screen, middle of the palm), u (px per palm length), rot, m (-1 mirrors), telapak (we look at the palm), yaw, pitch ----------
function mata(M){const s=M.telapak?-1:1,cy=cos(M.yaw||0),sy=sin(M.yaw||0),cp=cos(M.pitch||0),sp=sin(M.pitch||0),cr=cos(M.rot||0),sr=sin(M.rot||0),m=M.m||1,oy=M.asal??.5,pp=M.persp??.10;
  const v=a=>{let x=a[0],y=a[1],z=a[2]*s;const x1=x*cy+z*sy,z1=z*cy-x*sy,y1=y*cp-z1*sp,z2=z1*cp+y*sp;const X=m*x1,Y=-y1;return[X*cr-Y*sr,X*sr+Y*cr,z2]};
  return{v,p:a=>{const q=v([a[0],a[1]-oy,a[2]]),k=1+pp*q[2];return[M.x+M.u*q[0]*k,M.y+M.u*q[1]*k,q[2],(a[3]||0)*M.u*k]}}}
// ---------- outlines ----------
function kapsul(g,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],d=hypot(dx,dy),r=a[3],q=b[3];if(d<=abs(r-q)+.01){const c=r>q?a:b;g.moveTo(c[0]+c[3],c[1]);g.arc(c[0],c[1],c[3],0,TAU);g.closePath();return}const t=atan2(dy,dx),be=acos((r-q)/d);g.moveTo(a[0]+r*cos(t+be),a[1]+r*sin(t+be));g.arc(a[0],a[1],r,t+be,t-be+TAU);g.arc(b[0],b[1],q,t-be,t+be);g.closePath()}
function lambung(C,n=26){const P=[];for(const c of C)for(let i=0;i<n;i++){const a=i/n*TAU;P.push([c[0]+c[3]*cos(a),c[1]+c[3]*sin(a)])}P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),h=Q=>{const S=[];for(const p of Q){while(S.length>1&&cr(S[S.length-2],S[S.length-1],p)<=0)S.pop();S.push(p)}S.pop();return S};return h(P).concat(h(P.slice().reverse()))}
const jalan=(g,Q)=>{Q.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.closePath()};
const TELAPAK=[[.165,.03,0,.125],[-.155,.03,0,.118],[-.255,.30,-.045,.140],[.285,.915,0,.108],[.095,.955,.012,.112],[-.108,.91,.004,.108],[-.272,.82,-.018,.098],[.215,.30,-.05,.150]];
// ---------- drawing ----------
// o: pose, warna:{c0 (fingertips), c1 (wrist), g (shade), garis, kuku, a (strength of the lines)}, lengan:{ke:[X,Y]|l, w0,w1, baju}, bagian 'belakang'|'depan', atop
function gambar(g,M,pose,o={}){const P=P_(pose),R=rangka(P),E=mata(M),U=M.u,wr=o.warna,bg=o.bagian,flat=wr.isi,det=flat?0:(o.detail??cl((U-34)/26));
  const gw=wr.garisW??max(.7,U*.020),L_=nrm(o.cahaya||[-.42,-.66,.62]),teduh=wr.teduh??.55;
  // colour along the hand axis plus shade of the visible side
  const y0=M.y,ax=E.v([0,1,0]),pos=q=>cl(.5+((q[0]-M.x)*ax[0]+(q[1]-M.y)*ax[1])/(U*3)),wn=(q,n,s=1)=>{const v=n[2]<0?n.map(e=>-e):n,k=cl(.58-.62*dt(v,L_))*teduh*s;return rgb(mixc(mixc(wr.c1,wr.c0,pos(q)),wr.g,k))};
  const D=R.map((r,i)=>{const J=r.J.map(E.p),V=r.V.map(v=>({d:E.v(v.d),n:E.v(v.n),w:E.v(v.w),l:v.l,q:v.q}));return{i,J,V,ib:r.ib,z:(J[2][2]*1.0+J[3][2]+J[1][2]*.6)/2.6}});
  const zP=E.p([0,.62,0])[2];const depan=D.filter(d=>d.z>=zP-.03+(d.ib?-.02:0)).sort((a,b)=>a.z-b.z),blk=D.filter(d=>!depan.includes(d)).sort((a,b)=>a.z-b.z);
  // web between thumb and index
  const T3=R[4].J,selaput=[T3[0],[lerp(T3[0][0],T3[1][0],.82),lerp(T3[0][1],T3[1][1],.82),lerp(T3[0][2],T3[1][2],.82),.072],[.325,.70,0,.066]].map(E.p);
  const nz=E.v([0,0,1])[2],pan=D.map((d,i)=>!d.ib&&(d.V[0].q||0)<.95&&d.V[0].n[2]*nz>0?(M.telapak?.36:.26)*(1-.55*cl((d.V[0].q||0)/.95)):0),bt=(d,f,k=1)=>{const a=d.J[0],b=d.J[1];return[lerp(a[0],b[0],f),lerp(a[1],b[1],f),0,lerp(a[3],b[3],f)*k]};
  const telapak=lambung(TELAPAK.map(E.p)),panjang=lambung(TELAPAK.map(E.p).concat(D.filter((d,i)=>pan[i]>0).map(d=>bt(d,pan[d.i],1.03)))),web=lambung(selaput);
  const pj=d=>{g.beginPath();const J=d.ib?d.J:d.J;for(let k=0;k<3;k++)kapsul(g,J[k],J[k+1])};
  const garis=()=>{g.strokeStyle=wr.garis;g.lineWidth=gw*2;g.lineJoin='round';if(o.atop)g.globalCompositeOperation='source-atop';g.stroke();if(o.atop)g.globalCompositeOperation='source-over'};
  const jari=(d,tepi=1)=>{const{J,V}=d,sb=!d.ib&&pan[d.i]>0;if(tepi){pj(d);garis()}
    if(flat){pj(d);g.fillStyle=flat;g.fill()}else{const s=[0,1,2].sort((a,b)=>(J[a][2]+J[a+1][2])-(J[b][2]+J[b+1][2])),nq=d.ib?.55:1,nj=[V[0].n,nrm(V[0].n.map((v,k)=>v+V[1].n[k])),nrm(V[1].n.map((v,k)=>v+V[2].n[k])),V[2].n];
      pj(d);g.fillStyle=wn(J[1],nj[1],nq);g.fill();for(const k of s){const a=J[k],b=J[k+1],G=g.createLinearGradient(a[0],a[1],b[0]+.01,b[1]);if(k===0&&(sb||d.ib)){const c=wn(a,nP,.7);G.addColorStop(0,c);G.addColorStop(sb?pan[d.i]*1.15:.45,c)}else G.addColorStop(0,wn(a,nj[k],nq));G.addColorStop(1,wn(b,nj[k+1],nq));g.fillStyle=G;g.beginPath();kapsul(g,a,b);g.fill()}}
    if(det>0){const al=det*(wr.a??1);g.save();pj(d);g.clip();g.lineCap=g.lineJoin='round';
      // round form: shade along the far edge, light along the near edge
      const rr=J[1][3];for(const[c,w,dx,a]of[[wr.g,1.15,.70,.10],[wr.g,.85,.80,.10],[wr.g,.5,.95,.12],[wr.terang||[255,255,255],.50,-.66,(wr.kilau??.5)*.42],[wr.terang||[255,255,255],.24,-.74,(wr.kilau??.5)*.5]]){g.strokeStyle=rgb(c,a*al);g.lineWidth=rr*w;g.beginPath();const f0=sb?pan[d.i]*1.3:d.ib?.55:.1;J.forEach((q,k)=>{const Q=k?q:[lerp(J[0][0],J[1][0],f0),lerp(J[0][1],J[1][1],f0)];g[k?'lineTo':'moveTo'](Q[0]-L_[0]*rr*dx*1.3,Q[1]-L_[1]*rr*dx*1.3)});g.stroke()}
      g.restore();
      // creases over the joints
      if(!o.polos)for(const k of(d.ib?[1,2]:[1,2])){const n=nrm(V[k-1].n.map((v,m)=>v+V[k].n[m])),fc=n[2],pg=fc>0,q=V[k].q??0;if(abs(fc)<.25||(pg&&q>1.0))continue;const w=V[k].w,dd=V[k-1].d,r=J[k][3],s=pg?1:-1,cx=J[k][0]+n[0]*r*.55*s,cy=J[k][1]+n[1]*r*.55*s;g.strokeStyle=rgb(wr.lipatan||wr.g,(pg?.34:.42)*al*cl((abs(fc)-.2)*2));g.lineWidth=max(.6,U*.0095);g.lineCap='round';
        for(const e of(k===1&&pg?[-.24,.24]:[0])){const lw=pg?.46:.70,X=cx+dd[0]*r*e,Y=cy+dd[1]*r*e,bu=(pg?(e||.12)*.55:-.16)*r;g.beginPath();g.moveTo(X-w[0]*r*lw,Y-w[1]*r*lw);g.quadraticCurveTo(X+dd[0]*bu*1.4,Y+dd[1]*bu*1.4,X+w[0]*r*lw,Y+w[1]*r*lw);g.stroke()}}
      // nail
      const v=V[2],nv=v.n[2];if(nv>.10&&!o.polos){const a=J[2],b=J[3],r=b[3],al2=al*cl((nv-.08)*4),lk=v.l*U,cx=lerp(a[0],b[0],.86)+v.n[0]*r*.62,cy=lerp(a[1],b[1],.86)+v.n[1]*r*.62,hu=[v.d[0]*(lk*.36+r*.20),v.d[1]*(lk*.36+r*.20)],hw=[v.w[0]*r*.66,v.w[1]*r*.66];g.save();g.transform(hu[0],hu[1],hw[0],hw[1],cx,cy);g.beginPath();g.moveTo(-.86,-.62);g.quadraticCurveTo(-1.12,0,-.86,.62);g.quadraticCurveTo(-.7,.96,.1,.94);g.quadraticCurveTo(.86,.86,1.06,0);g.quadraticCurveTo(.86,-.86,.1,-.94);g.quadraticCurveTo(-.7,-.96,-.86,-.62);g.closePath();g.restore();
        g.fillStyle=rgb(wr.kuku||mixc(wr.c0,[255,236,232],.55),(wr.kukuA??.85)*al2);g.fill();g.strokeStyle=rgb(wr.lipatan||wr.g,.34*al2);g.lineWidth=max(.6,U*.0085);g.stroke();
        g.strokeStyle=rgb([255,255,255],.55*al2*(wr.kilau??.5)*1.4);g.lineWidth=max(.6,U*.012);g.beginPath();g.moveTo(cx-hu[0]*.35-hw[0]*.38,cy-hu[1]*.35-hw[1]*.38);g.lineTo(cx+hu[0]*.35-hw[0]*.38,cy+hu[1]*.35-hw[1]*.38);g.stroke()}}};
  const nP=E.v([0,0,1]);
  const isiTelapak=()=>{if(flat)return flat;const a=E.p([0,1.0,0]),b=E.p([0,-.05,0]),G=g.createLinearGradient(a[0],a[1],b[0]+.01,b[1]);G.addColorStop(0,wn(a,nP,.7));G.addColorStop(1,wn(b,nP));return G};
  const lengan=()=>{const A=o.lengan;if(A===0||A===null)return;const a=A||{},w=E.p([0,.02,0]),arah=E.v([a.lx||0,-1,0]),e=a.ke||[w[0]+arah[0]*U*(a.l??2.2),w[1]+arah[1]*U*(a.l??2.2)],dx=e[0]-w[0],dy=e[1]-w[1],d=hypot(dx,dy)||1,ux=dx/d,uy=dy/d,nx=-uy,ny=ux,tw=(.74+.26*abs(cos(M.yaw||0)))*U,h0=(a.w0??.262)*tw,h1=(a.w1??.33)*tw,mx=min(.5,1.3*U/d);
    const jl=(q0,q1,s0=0,s1=1)=>{const P0=[w[0]+ux*d*s0,w[1]+uy*d*s0],P1=[w[0]+ux*d*s1,w[1]+uy*d*s1];g.beginPath();g.moveTo(P0[0]+nx*q0,P0[1]+ny*q0);g.bezierCurveTo(P0[0]+ux*d*mx*.5+nx*q0,P0[1]+uy*d*mx*.5+ny*q0,P0[0]+ux*d*mx+nx*q1*1.04,P0[1]+uy*d*mx+ny*q1*1.04,P1[0]+nx*q1,P1[1]+ny*q1);g.lineTo(P1[0]-nx*q1,P1[1]-ny*q1);g.bezierCurveTo(P0[0]+ux*d*mx-nx*q1*1.04,P0[1]+uy*d*mx-ny*q1*1.04,P0[0]+ux*d*mx*.5-nx*q0,P0[1]+uy*d*mx*.5-ny*q0,P0[0]-nx*q0,P0[1]-ny*q0);g.arc(P0[0],P0[1],q0,atan2(-ny,-nx),atan2(ny,nx),!0);g.closePath()};
    jl(h0,h1);garis();const c=flat||(()=>{const G=g.createLinearGradient(w[0],w[1],e[0],e[1]);G.addColorStop(0,wn(w,nP));G.addColorStop(1,rgb(mixc(wr.c1,wr.g,.35*teduh)));return G})();g.fillStyle=c;g.fill();
    if(det>0){g.save();jl(h0,h1);g.clip();g.lineCap='round';const s=(nx*L_[0]+ny*L_[1])>0?-1:1;for(const[cc,f,ww,al]of[[wr.g,.78,.62,.20],[wr.g,.98,.34,.20],[wr.terang||[255,255,255],-.86,.20,(wr.kilau??.5)*.8]]){g.strokeStyle=rgb(cc,al*det);g.lineWidth=h1*ww;g.beginPath();g.moveTo(w[0]+nx*h0*s*f,w[1]+ny*h0*s*f);g.quadraticCurveTo(w[0]+ux*d*mx*.7+nx*h1*s*f,w[1]+uy*d*mx*.7+ny*h1*s*f,e[0]+nx*h1*s*f,e[1]+ny*h1*s*f);g.stroke()}
      if(M.telapak&&!o.polos){g.strokeStyle=rgb(wr.lipatan||wr.g,.36*det);g.lineWidth=max(.6,U*.0095);for(const k of[.02,.075]){const X=w[0]+ux*U*k,Y=w[1]+uy*U*k;g.beginPath();g.moveTo(X+nx*h0*.8,Y+ny*h0*.8);g.quadraticCurveTo(X+ux*U*.03,Y+uy*U*.03,X-nx*h0*.8,Y-ny*h0*.8);g.stroke()}}g.restore()}
    // sleeve with a cuff and folds
    if(a.baju){const b=a.baju,u0=b.u??.30,q0=h0*(b.k||1.34),q1=h1*(b.k1||b.k||1.42),P0=[w[0]+ux*d*u0,w[1]+uy*d*u0],yy=.30;jl(q0,q1,u0,1);garis();const G=g.createLinearGradient(P0[0]+nx*q1,P0[1]+ny*q1,P0[0]-nx*q1,P0[1]-ny*q1),lt=(nx*L_[0]+ny*L_[1])>0;G.addColorStop(lt?0:1,rgb(b.c[0]));G.addColorStop(lt?1:0,rgb(b.c[1]));g.fillStyle=G;g.fill();
      g.fillStyle=rgb(b.dalam||mixc(b.c[1],[10,4,20],.5));g.beginPath();g.ellipse(P0[0],P0[1],q0*yy,q0*1.0,atan2(uy,ux),0,TAU);g.fill();
      // the wrist comes out of the sleeve
      g.save();g.beginPath();g.ellipse(P0[0],P0[1],q0*yy*.86,q0*.93,atan2(uy,ux),0,TAU);g.rect(P0[0]-ux*U*9-abs(nx)*0-U*9,P0[1]-uy*U*9-U*9,0,0);g.clip();jl(h0,h1);g.fillStyle=c;g.fill();g.restore();
      g.strokeStyle=rgb(b.lis||mixc(b.c[0],[255,240,220],.4),.8);g.lineWidth=max(1,U*.028);g.lineCap='round';g.beginPath();g.ellipse(P0[0],P0[1],q0*yy,q0,atan2(uy,ux),-PI/2,PI/2);g.stroke();
      g.save();jl(q0,q1,u0,1);g.clip();for(let i=0;i<3;i++){const s=u0+(1-u0)*(.14+.2*i),X=w[0]+ux*d*s,Y=w[1]+uy*d*s;g.strokeStyle=rgb(mixc(b.c[1],[10,4,20],.6),.26);g.lineWidth=U*.035;g.beginPath();g.moveTo(X+nx*q1*(i%2?1:-1),Y+ny*q1*(i%2?1:-1));g.quadraticCurveTo(X+ux*U*.10,Y+uy*U*.10,X+nx*q1*(i%2?-.1:.1),Y+ny*q1*(i%2?-.1:.1));g.stroke()}g.restore()}};
  const badanTelapak=()=>{g.fillStyle=isiTelapak();g.beginPath();jalan(g,panjang);g.fill();g.beginPath();jalan(g,web);g.fill();
    if(det>0&&!o.polos){const al=det*(wr.a??1);g.save();g.beginPath();jalan(g,telapak);g.clip();g.lineCap='round';g.strokeStyle=rgb(wr.lipatan||wr.g,.40*al);g.lineWidth=max(.7,U*.0105);const q=(a,b,c,d)=>{const[A,B,C_,D_]=[a,b,c,d].map(E.p);g.beginPath();g.moveTo(A[0],A[1]);g.bezierCurveTo(B[0],B[1],C_[0],C_[1],D_[0],D_[1]);g.stroke()};
      if(M.telapak){// soft pads and the three lines of a palm
        for(const[x,y,r,a]of[[.235,.36,.21,.16],[-.245,.34,.17,.12],[0,.84,.30,.08]]){const p=E.p([x,y,-.12]),G=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r*U);G.addColorStop(0,rgb(wr.terang||[255,255,255],a*al*1.6));G.addColorStop(1,rgb(wr.terang||[255,255,255],0));g.fillStyle=G;g.fillRect(p[0]-r*U,p[1]-r*U,2*r*U,2*r*U)}
        if(!depan.some(d=>d.ib))q([.36,.71,-.1],[.14,.70,-.1],[-.02,.42,-.1],[.03,.10,-.1]);q([.36,.69,-.1],[.18,.64,-.1],[.0,.56,-.1],[-.22,.44,-.1]);q([-.36,.63,-.1],[-.18,.62,-.1],[.02,.70,-.1],[.10,.86,-.1])}
      else{// knuckles and tendons
        for(let i=0;i<4;i++){const J=JARI[i],b=cl(P.j[i][0]/1.2),p=E.p([J.x*.98,J.y-.03,.10]),n=E.v([0,0,1])[2];if(n<.2)continue;g.strokeStyle=rgb(wr.lipatan||wr.g,(.26+.2*b)*al);const w=E.v([1,0,0]),d=E.v([0,1,0]),r=J.r*U*.62;g.beginPath();g.moveTo(p[0]-w[0]*r,p[1]-w[1]*r);g.quadraticCurveTo(p[0]+d[0]*r*.8,p[1]+d[1]*r*.8,p[0]+w[0]*r,p[1]+w[1]*r);g.stroke();
          const a=E.p([J.x*.92,J.y-.12,.1]),c=E.p([J.x*.36,.22,.1]);g.strokeStyle=rgb(wr.g,.10*al);g.lineWidth=U*.03;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(c[0],c[1]);g.stroke();g.lineWidth=max(.7,U*.0105)}}
      g.restore()}};
  g.save();
  const semua=()=>{// one plain silhouette first, so that inner lines never leak outside
    g.fillStyle=flat||wn([M.x,M.y],nP);for(const d of D){if(bg==='belakang'&&d.ib)continue;pj(d);g.fill()}g.beginPath();jalan(g,telapak);jalan(g,web);g.fill()};
  if(bg==='jari'){for(const d of D.filter(d=>!d.ib).sort((a,b)=>a.z-b.z)){const J=d.J,k=o.mulai??1;d.J=[k<1?[lerp(J[0][0],J[1][0],k),lerp(J[0][1],J[1][1],k),J[0][2],J[1][3]]:J[1],J[1],J[2],J[3]];jari(d)}}
  else if(bg==='depan'){const t=D[4];if(o.atop){pj(t);g.fillStyle=wn(t.J[1],t.V[0].n);g.fill()}// thumb with its ball, over the object
    g.beginPath();jalan(g,lambung([E.p([.235,.24,-.05,.142]),t.J[0],[...t.J[1].slice(0,3),t.J[1][3]*1.02]]));garis();g.fillStyle=isiTelapak();g.fill();jari(t,1);g.beginPath();kapsul(g,[...t.J[0].slice(0,3),t.J[0][3]*.92],[...t.J[1].slice(0,3),t.J[1][3]*.96]);g.fillStyle=flat||wn(t.J[1],t.V[0].n);g.fill()}
  else{if(o.atop)semua();const pakai=d=>!(bg==='belakang'&&d.ib),dp=depan.filter(d=>!(pan[d.i]>0)),dt_=D.filter(d=>pan[d.i]>0).sort((a,b)=>a.z-b.z),bl=blk.filter(d=>!(pan[d.i]>0));
    g.beginPath();jalan(g,telapak);jalan(g,web);garis();if(!o.tanpaLengan)lengan();
    for(const d of bl)if(pakai(d))jari(d);
    // curled fingers behind the hand get the edge of the palm in front of them
    if(bl.some(d=>!d.ib)){g.save();g.beginPath();[[-1.4,.42,0],[1.4,.42,0],[1.4,1.9,0],[-1.4,1.9,0]].forEach((q,i)=>{const p=E.p(q);g[i?'lineTo':'moveTo'](p[0],p[1])});g.clip();g.beginPath();jalan(g,panjang);garis();g.restore()}
    for(const d of dt_)if(pakai(d))jari(d);badanTelapak();
    for(const d of dp)if(pakai(d)){jari(d);if(d.ib){g.save();g.beginPath();jalan(g,telapak);jalan(g,web);g.clip();g.beginPath();kapsul(g,bt(d,-.04,1.16),bt(d,.62,1.0));g.fillStyle=flat||wn(d.J[0],nP,.7);g.fill();g.restore();
      if(!flat&&det>0&&!o.polos){g.strokeStyle=rgb(wr.lipatan||wr.g,.34*det*(wr.a??1));g.lineWidth=max(.7,U*.0105);g.lineCap='round';const s=M.m*(M.telapak?1:1),p0=E.p([.10,.18,-.12]),p1=E.p([.02,.48,-.12]),p2=E.p([.20,.70,-.1]);g.beginPath();g.moveTo(p0[0],p0[1]);g.quadraticCurveTo(p1[0],p1[1],p2[0],p2[1]);g.stroke()}}}}
  g.restore();return{D,E}}
// screen position of a fingertip (0 index .. 3 little, 4 thumb): the pad, not the bone
function ujung(M,pose,i){const r=rangka(P_(pose))[i],E=mata(M),v=r.V[2],q=r.J[3];const p=E.p([q[0]+v.d[0]*q[3]*.55,q[1]+v.d[1]*q[3]*.55,q[2]+v.d[2]*q[3]*.55]);return[p[0],p[1]]}
// place the hand so that a fingertip lies on (tx,ty)
function letak(M,pose,i,tx,ty){const p=ujung(M,pose,i);return{...M,x:M.x+tx-p[0],y:M.y+ty-p[1]}}
// bend the thumb until its tip reaches (tx,ty) as far as a real thumb can
function jempolKe(M,pose,tx,ty,it=7){const P={...P_(pose)},E=mata(M);let T=P.t.slice();const jr=T=>{const r=ibuJari(T),q=r.J[3],v=r.V[2],p=E.p([q[0]+v.d[0]*.05,q[1]+v.d[1]*.05,q[2]]);return(p[0]-tx)**2+(p[1]-ty)**2+((T[2]-P.t[2])**2+(T[3]-P.t[3])**2)*M.u*M.u*.004};const B=[[.05,1.25],[-1,1],[-.15,1.0],[-.2,1.1]];let st=.22,e=jr(T);for(let n=0;n<it;n++){for(const k of[0,2,3])for(const s of[1,-1]){const Q=T.slice();Q[k]=kl(Q[k]+s*st*(k?1.3:1),B[k]);const q=jr(Q);if(q<e){e=q;T=Q}}st*=.68}P.t=T;return P}
// ---------- ready-made colours ----------
const PUTIH={c0:[255,255,255],c1:[240,243,255],g:[128,136,206],garis:'rgb(146,152,218)',kuku:[236,226,250],kukuA:.9,lipatan:[134,140,206],kilau:.8,teduh:.55};
const hangat=(a=[190,100,80],b=[104,50,64])=>({c0:a,c1:b,g:mixc(b,[30,10,34],.62),garis:rgb(mixc(b,[30,10,34],.55),.85),kuku:mixc(a,[255,214,180],.42),kukuA:.7,lipatan:mixc(b,[24,8,30],.7),terang:[255,214,150],kilau:.42,teduh:.5,a:.8});
const kulit=(h,k=.62)=>{const c=typeof h==='string'?L.hex(h):h,d=mixc(c,[74,28,46],k);return{c0:mixc(c,[255,236,214],.14),c1:c,g:d,garis:rgb(mixc(c,[70,26,44],.52)),kuku:mixc(c,[255,232,222],.62),kukuA:.85,lipatan:mixc(c,[80,30,46],.72),terang:[255,240,220],kilau:.42,teduh:.42}};
// ---------- hand on its own layer: light from the scene, soft contact shadow ----------
const la=kan();
function tangan(g,x,y,u,rot,pose,o={}){const a=o.a??1;if(a<=.004)return;const M={x,y,u,rot,m:o.cermin?-1:1,telapak:o.telapak?1:0,yaw:o.yaw||0,pitch:o.pitch||0,asal:o.asal,persp:o.persp};const h=la.g,ke=o.lengan&&o.lengan.ke,R=max(2.1,((o.lengan&&o.lengan.l)??2.2)+1)*u;
  const x0=max(0,Math.floor(min(x-R,ke?ke[0]-u:x))),y0=max(0,Math.floor(min(y-R,ke?ke[1]-u:y))),x1=min(W,Math.ceil(max(x+R,ke?ke[0]+u:x))),y1=min(H,Math.ceil(max(y+R,ke?ke[1]+u:y))),w=x1-x0,q=y1-y0;if(w<2||q<2)return;
  h.setTransform(1,0,0,1,0,0);h.globalCompositeOperation='source-over';h.globalAlpha=1;h.filter='none';h.clearRect(x0,y0,w,q);h.save();h.beginPath();h.rect(x0,y0,w,q);h.clip();const r_=gambar(h,M,pose,{...o,warna:o.warna||PUTIH});
  h.globalCompositeOperation='source-atop';for(const r of o.rims||[]){if(r[3]<=0)continue;const X=x+r[0]*u,Y=y+r[1]*u,k=h.createRadialGradient(X,Y,0,X,Y,r[4]*u);k.addColorStop(0,rgb(r[2],r[3]));k.addColorStop(.5,rgb(r[2],r[3]*.36));k.addColorStop(1,rgb(r[2],0));h.fillStyle=k;h.fillRect(x0,y0,w,q)}if(o.gelap){h.fillStyle=rgb(o.gelap[0],o.gelap[1]);h.fillRect(x0,y0,w,q)}h.restore();
  g.save();g.globalAlpha*=a;if(o.bay){const b=o.bay===1?{}:o.bay,A=g.globalAlpha;g.save();g.globalAlpha=A*(b.a??.42);g.filter=`blur(${max(1.5,u*(b.r??.10))}px) brightness(0.12)`;g.drawImage(la.c,x0,y0,w,q,x0+u*(b.x??.07),y0+u*(b.y??.12),w,q);g.restore()}g.drawImage(la.c,x0,y0,w,q,x0,y0,w,q);g.restore();return r_}
// ---------- small hands for whole figures, drawn straight into the figure (gradient colours stay in place) ----------
// (x,y) = wrist, ang = direction of the fingers (0 = right, PI/2 = down), u = palm length in local units, px = palm length on screen
function kecil(g,x,y,ang,u,isi,garis,pose='santai',o={}){const px=o.px??99,M={x,y,u,rot:ang+PI/2,m:o.cermin?-1:1,telapak:o.telapak?1:0,yaw:o.yaw??0,pitch:o.pitch||0,asal:0,persp:0};
  if(px<5.5){const c=cos(ang),s=sin(ang),n=M.m*(1);g.save();g.lineCap='round';g.strokeStyle=isi;g.lineWidth=u*.72;g.beginPath();g.moveTo(x+c*u*.3,y+s*u*.3);g.lineTo(x+c*u*1.25,y+s*u*1.25);g.stroke();g.lineWidth=u*.26;g.beginPath();g.moveTo(x+c*u*.4,y+s*u*.4);g.lineTo(x+c*u*.95-s*u*.55*n,y+s*u*.95+c*u*.55*n);g.stroke();g.restore();return}
  const W_={warna:{isi,garis:px<13?isi:garis,garisW:px<13?0.0001:u*(px<30?.030:.024),c0:[255,255,255],c1:[255,255,255],g:[0,0,0]},lengan:0,tanpaLengan:1,polos:1,detail:0,bagian:o.bagian};
  if(px<13||o.bagian==='jari'){gambar(g,M,pose,W_);return}
  g.save();g.beginPath();const c=cos(ang),s=sin(ang),q=(a,b)=>[x+c*a*u-s*b*u,y+s*a*u+c*b*u];[[.12,-3],[4,-3],[4,3],[.12,3]].forEach((v,i)=>g[i?'lineTo':'moveTo'](...q(...v)));g.clip();gambar(g,M,pose,W_);g.restore();g.fillStyle=isi;g.beginPath();kapsul(g,[...q(-.02,0),0,u*.20],[...q(.24,0),0,u*.255]);g.fill()}
// a small phone held from both sides, seen from behind: the fingers lie across its back, the thumbs are on the hidden side. (x,y) = middle of the phone, z = size (1 = phone .124 wide)
function genggam(g,x,y,z,o={}){const T0=g.getTransform(),k=Math.hypot(T0.a,T0.b);for(const s of[-1,1]){const a=(o.sisi||[1,1])[s<0?0:1];if(a<=0)continue;g.save();g.globalAlpha*=a;const u=.078*z;kecil(g,x+s*.118*z,y+.082*z,atan2(-.52,-s*.85),u,o.isi||'#f4f5ff',o.garis||'#aab2e4','hp',{px:u*k,cermin:s<0,bagian:'belakang'});g.restore()}}
// ---------- feet ----------
// side view. (x,y) = ground point under the ankle, F = length of the foot, d = direction, th = heel lifted (+) or toes lifted (-), tb = toes stay flat
// contact point stays where it is: ball of the foot for th>0, heel for th<0
const BL=[.445,-.045],TM=[-.17,0];
const mataKaki=(th)=>{const p=th>=0?[.445,0]:TM,x=0-p[0],y=-.30-p[1],c=cos(th),s=sin(th);return[p[0]+x*c-y*s,p[1]+x*s+y*c]}; // ankle joint relative to the ground point, foot length = 1
function kakiSisi(g,x,y,F,d,th,o={}){const c=cos(th),s=sin(th),pv=th>=0?[.445,0]:TM;const A=(px,py)=>{const a=px-pv[0],b=py-pv[1];return[x+d*F*(pv[0]+a*c-b*s),y+F*(pv[1]+a*s+b*c)]},tq=th>0?th*(1-(o.jari??1)):th,ct=cos(tq),stt=sin(tq),B=(px,py)=>{const a=px-pv[0],b=py-pv[1];return[x+d*F*(pv[0]+a*ct-b*stt),y+F*(pv[1]+a*stt+b*ct)]};
  const isi=o.isi,gr=o.garis,lw=F*(o.garisW??.028),kt=(K,f)=>{f.forEach((q,i)=>{if(i===0)g.moveTo(...K(...q));else if(q.length===2)g.lineTo(...K(...q));else if(q.length===4)g.quadraticCurveTo(...K(q[0],q[1]),...K(q[2],q[3]));else g.bezierCurveTo(...K(q[0],q[1]),...K(q[2],q[3]),...K(q[4],q[5]))})};
  const blk=[[.50,-.150],[.36,-.175,.22,-.235,.135,-.34],[.115,-.375,.108,-.42],[-.118,-.42],[-.120,-.34,-.128,-.285,-.158,-.225],[-.245,-.16,-.262,-.03,-.155,-.002],[-.075,.012,.02,-.004,.13,-.040],[.24,-.066,.33,-.006,.445,0],[.53,-.03,.50,-.150]],jr=[[.40,-.158],[.52,-.142,.62,-.128,.70,-.098],[.768,-.072,.775,-.012,.708,-.002],[.60,.006,.52,.004,.43,0],[.37,-.03,.40,-.158]];
  const isiJ=o.jenis==='sepatu'||o.jenis==='selop';g.save();g.lineJoin=g.lineCap='round';
  const cat=(K,f,c_)=>{g.beginPath();kt(K,f);g.closePath();if(gr&&lw*0+1&&!o.tanpaGaris){g.strokeStyle=gr;g.lineWidth=lw*2;g.stroke()}g.fillStyle=c_;g.fill()};
  if(o.jenis==='sepatu'){const S1=[[.50,-.185],[.36,-.205,.24,-.26,.15,-.36],[.02,-.345,-.13,-.37],[-.15,-.30,-.20,-.24],[-.275,-.16,-.272,-.05,-.255,-.035],[.10,-.035,.46,-.035]],S2=[[.40,-.198],[.56,-.176,.70,-.165,.765,-.105],[.80,-.07,.79,-.035],[.60,-.035,.42,-.035]],a1=[[-.272,-.05],[-.29,.0,-.245,0],[.1,0,.30,-.005],[.40,0,.47,0],[.47,-.05]],a2=[[.42,-.05],[.42,0],[.70,.004,.76,0],[.83,-.01,.80,-.05]];cat(A,S1,isi);cat(B,S2,isi);cat(A,a1,o.sol||'#e8e2f2');cat(B,a2,o.sol||'#e8e2f2');if(o.tali!==0&&(o.px??99)>16){g.strokeStyle=o.taliC||'rgba(255,255,255,.7)';g.lineWidth=F*.03;for(const q of[.22,.30,.38]){g.beginPath();g.moveTo(...A(q-.03,-.275+(q-.22)*.42));g.lineTo(...A(q+.05,-.205+(q-.22)*.34));g.stroke()}}g.restore();return A}
  // bare foot; toes bend at the ball
  cat(B,jr,isi);cat(A,blk,isi);g.beginPath();g.fillStyle=isi;kt(A,[[.36,-.165],[.50,-.15],[.50,-.01],[.36,-.012]]);g.closePath();if(th<.25||(o.jari??1)===0)g.fill();
  if((o.px??99)>20&&!o.polos){const gg=o.gurat||gr||'rgba(0,0,0,.2)';g.strokeStyle=gg;g.lineWidth=F*.016;
    // toes: big one in front, seams of the others behind it; ankle bone; heel
    g.beginPath();g.moveTo(...B(.60,-.118));g.quadraticCurveTo(...B(.565,-.07),...B(.585,-.022));g.stroke();g.beginPath();g.arc(...A(-.005,-.262),F*.036,2.6,5.6);g.stroke();
    if(o.kuku){g.fillStyle=o.kuku;g.beginPath();const p=B(.708,-.079);g.ellipse(p[0],p[1],F*.040,F*.017,d*.50+(d<0?0:0)+d*tq,0,TAU);g.fill()}
    if(o.sinar){g.strokeStyle=o.sinar;g.lineWidth=F*.024;g.beginPath();const sd=o.sinarSisi||1;if(sd<0){g.moveTo(...A(-.112,-.40));g.bezierCurveTo(...A(-.115,-.33),...A(-.128,-.285),...A(-.152,-.225));g.quadraticCurveTo(...A(-.235,-.15),...A(-.215,-.05))}else{g.moveTo(...A(.10,-.40));g.bezierCurveTo(...A(.13,-.33),...A(.22,-.228),...A(.40,-.158));g.lineTo(...B(.60,-.118))}g.stroke()}}
  if(o.jenis==='sandal'){g.strokeStyle=o.tali||'#7c3a4a';g.lineWidth=F*.075;g.beginPath();g.moveTo(...A(.20,-.03));g.quadraticCurveTo(...A(.30,-.20),...A(.50,-.145));g.stroke();cat(A,[[-.24,-.005],[-.27,.05,-.20,.055],[.1,.055,.46,.05],[.47,-.005]],o.sol||'#5a2a3a');cat(B,[[.40,-.005],[.40,.05],[.70,.055,.78,.04],[.82,.01,.77,-.005]],o.sol||'#5a2a3a')}
  g.restore();return A}
// front view (or back view): (x,y) ground point, F = foot length, m = side (-1 left on screen, 1 right), k = toes lifted 0..1, bel = seen from behind
function kakiDepan(g,x,y,F,m,o={}){const k=o.k||0,isi=o.isi,gr=o.garis,lw=F*.028,b=o.lebar??.36,sp=o.buka??.12;g.save();g.lineJoin=g.lineCap='round';const q=(px,py)=>[x+m*F*px,y+F*py];
  if(o.bel){// heel and ankle, the front of the foot shows a little on the outside; with the heel lifted the sole is seen
    const u=k;g.beginPath();g.moveTo(...q(-.105,-.42));g.bezierCurveTo(...q(-.10,-.28),...q(-.155,-.20),...q(-.150,-.09));g.quadraticCurveTo(...q(-.13,0),...q(0,0));g.quadraticCurveTo(...q(.14,0),...q(.158,-.09));g.bezierCurveTo(...q(.16,-.20),...q(.10,-.28),...q(.105,-.42));g.closePath();const sh=()=>{if(gr){g.strokeStyle=gr;g.lineWidth=lw*2;g.stroke()}g.fillStyle=isi;g.fill()};
    if(u<.08){g.save();g.beginPath();g.ellipse(...q(.10,-.055),F*.17,F*.055,m*.05,0,TAU);sh();g.restore();g.beginPath();g.moveTo(...q(-.105,-.42));g.bezierCurveTo(...q(-.10,-.28),...q(-.155,-.20),...q(-.150,-.09));g.quadraticCurveTo(...q(-.13,0),...q(0,0));g.quadraticCurveTo(...q(.14,0),...q(.158,-.09));g.bezierCurveTo(...q(.16,-.20),...q(.10,-.28),...q(.105,-.42));g.closePath();sh()}
    else{const h=u*.62;/* sole */g.beginPath();g.moveTo(...q(-.13,-h));g.bezierCurveTo(...q(-.17,-h*.55),...q(-.19,-.12),...q(-.16,-.05));g.quadraticCurveTo(...q(0,.035),...q(.20,-.045));g.bezierCurveTo(...q(.24,-.14),...q(.15,-h*.5),...q(.13,-h));g.closePath();if(gr){g.strokeStyle=gr;g.lineWidth=lw*2;g.stroke()}g.fillStyle=o.telapak||isi;g.fill();
      g.beginPath();g.moveTo(...q(-.10,-.40-h));g.bezierCurveTo(...q(-.10,-.26-h),...q(-.15,-.20-h),...q(-.145,-.07-h));g.quadraticCurveTo(...q(-.12,.03-h),...q(0,.03-h));g.quadraticCurveTo(...q(.13,.03-h),...q(.150,-.07-h));g.bezierCurveTo(...q(.155,-.20-h),...q(.10,-.26-h),...q(.10,-.40-h));g.closePath();sh()}
    if((o.px??99)>20&&!o.polos){g.strokeStyle=o.gurat||gr;g.lineWidth=F*.016;const h=k<.08?0:k*.62;for(const s of[-1,1]){g.beginPath();g.moveTo(...q(s*.045,-.40-h));g.quadraticCurveTo(...q(s*.035,-.26-h),...q(s*.06,-.18-h));g.stroke()}}g.restore();return}
  // front: narrow at the ankle, wide at the toes, big toe on the inside
  const h=.40+.05*k,w=b/2;const badan=()=>{g.beginPath();g.moveTo(...q(-.095,-h));g.bezierCurveTo(...q(-.10,-.28),...q(-w*.92,-.20),...q(-w*.98+sp*.2,-.075-k*.10));g.quadraticCurveTo(...q(-w+sp*.2,.012-k*.06),...q(-w*.5+sp*.3,.012-k*.06));g.lineTo(...q(w*.72+sp,.0-k*.06));g.quadraticCurveTo(...q(w+sp,-.01-k*.06),...q(w*.92+sp,-.08-k*.10));g.bezierCurveTo(...q(w*.80+sp*.6,-.19),...q(.105,-.28),...q(.098,-h));g.closePath()};
  badan();if(gr){g.strokeStyle=gr;g.lineWidth=lw*2;g.stroke()}g.fillStyle=o.jenis==='sepatu'?isi:isi;g.fill();
  if(o.jenis==='sepatu'){g.save();badan();g.clip();g.fillStyle=o.sol||'#e8e2f2';g.fillRect(x-F,y-F*.045,2*F,F*.1);if((o.px??99)>16){g.strokeStyle=o.taliC||'rgba(255,255,255,.7)';g.lineWidth=F*.03;for(const e of[-.30,-.245,-.19]){g.beginPath();g.moveTo(...q(-.055+sp*.3,e));g.lineTo(...q(.055+sp*.3,e));g.stroke()}}g.restore()}
  else if((o.px??99)>14&&!o.polos){// five toes
    const T=[[-.118,.052],[-.040,.040],[.028,.036],[.090,.032],[.146,.029]];for(const[tx,r]of T){const p=q(tx+sp*(.35+tx),-r*.92-k*.05);g.beginPath();g.ellipse(p[0],p[1],F*r*.98,F*r*1.05,0,0,TAU);if(gr){g.strokeStyle=o.gurat||gr;g.lineWidth=F*.018;g.stroke()}g.fillStyle=isi;g.fill()}
    g.beginPath();g.ellipse(...q(sp*.45,-.120-k*.06),F*(w*.86),F*.062,m*.12,0,TAU);g.fillStyle=isi;g.fill();
    if((o.px??99)>34)for(const[tx,r]of T){const p=q(tx+sp*(.35+tx),-r*1.05-k*.05);g.fillStyle=o.kuku||'rgba(255,255,255,.5)';g.beginPath();g.ellipse(p[0],p[1]-F*r*.10,F*r*.52,F*r*.42,0,0,TAU);g.fill()}}
  if(o.jenis==='sandal'){g.strokeStyle=o.tali||'#7c3a4a';g.lineWidth=F*.062;g.beginPath();g.moveTo(...q(-w*.86+sp*.2,-.05));g.quadraticCurveTo(...q(-.02,-.17),...q(-.075+sp*.3,-.085));g.moveTo(...q(w*.86+sp,-.05));g.quadraticCurveTo(...q(.08,-.18),...q(-.075+sp*.3,-.085));g.stroke();g.fillStyle=o.sol||'#5a2a3a';g.beginPath();g.roundRect(Math.min(q(-w,0)[0],q(w+sp,0)[0])-F*.01,y-F*.004,F*(b+sp*.9),F*.05,F*.02);g.fill()}
  g.restore()}
// soft contact shadow: starts exactly under the sole, wider and paler while the foot is in the air. up in metres
function bayangKaki(g,x,y,len,tilt,up,a=.45,c=[14,6,26]){const k=cl(up/.12),w=len*(.56+.20*k),h=len*max(.06,tilt*.24)*(1+.5*k),al=a*(1-.72*k);g.save();g.translate(x,y);g.scale(1,h/w);for(const[r,q]of[[1.45+.5*k,.30],[1.05+.3*k,.45],[.78,.55*(1-k)]]){const G=g.createRadialGradient(0,0,0,0,0,w*r);G.addColorStop(0,rgb(c,al*q));G.addColorStop(.55,rgb(c,al*q*.75));G.addColorStop(1,rgb(c,0));g.fillStyle=G;g.beginPath();g.arc(0,0,w*r,0,TAU);g.fill()}g.restore()}
// ---------- walking ----------
// one foot of a walk. s = metres walked by the body, Lk = length of one step, n = 0|1, F = foot length.
// returns x (ground point under the ankle, in the walking direction, measured from the start), y (height), th (heel up +, toes up -), datar (flat and locked)
const MS=.31,RP=.07,FL=.56,TO=.655;
function jejak(s,Lk,n,o={}){const F=o.F||.17,jj=o.jinjit||0,g0=o.geser||0,c=s/(2*Lk)+n*.5+MS+g0,k=Math.floor(c),p=c-k,X=(k-n*.5-g0)*2*Lk,X1=X+2*Lk,hs=jj?-.0:-.34*min(1,Lk/.5),to=jj?.62:lerp(.5,.82,cl(Lk/.6)),hv=jj?.30*jj:0;
  if(p<RP){const u=p/RP;return{x:X,y:0,th:jj?lerp(.46,hv,sm(u)):hs*(1-sm(u)),datar:0,p}}
  if(p<FL)return{x:X,y:0,th:hv,datar:1,p};
  if(p<TO){const u=(p-FL)/(TO-FL);return{x:X,y:0,th:lerp(hv,to,u*u),datar:0,p}}
  const u=(p-TO)/(1-TO),e=sm(u);return{x:lerp(X,X1,e),y:Math.sin(PI*u)*(o.angkat??(jj?.075:.055))+.0,th:u<.5?lerp(to,jj?.35:.12,sm(u/.5)):lerp(jj?.35:.12,jj?.46:hs,sm((u-.5)/.5)),datar:0,p}}
// steps at given times: S=[[t,x,n],...] sorted; foot n stands at x from t on. d = direction the feet look
function jejakT(t,S,n,o={}){const O=S.filter(q=>q[2]===n),sw=o.ayun??.44,rs=o.bangun??.16,jj=o.jinjit||0,hv=.30*jj;let i=0;while(i<O.length-1&&t>=O[i+1][0])i++;const a=O[i],b=O[i+1],turun=sm((t-a[0])/(jj?.22:.12)),th0=i===0&&t<a[0]+1&&!o.mendarat0?hv:lerp(jj?.46:-.30,hv,turun);if(!b||t<b[0]-sw-rs)return{x:a[1],y:0,th:th0,datar:turun>=1?1:0};
  if(t<b[0]-sw){const u=(t-(b[0]-sw-rs))/rs;return{x:a[1],y:0,th:lerp(th0,jj?.60:.58,u*u),datar:0}}
  const u=(t-(b[0]-sw))/sw,e=sm(u);return{x:lerp(a[1],b[1],e),y:Math.sin(PI*u)*(o.angkat??.07),th:u<.5?lerp(jj?.60:.58,jj?.34:.12,sm(u/.5)):lerp(jj?.34:.12,jj?.46:-.30,sm((u-.5)/.5)),datar:0}}
// ankle in body space (x forward, y up is negative) for a foot of length F
const pergelangan=(j,F)=>{const a=mataKaki(j.th);return[j.x+a[0]*F,-j.y+a[1]*F]};
// two-bone limb: joint between a and b, bone lengths l1,l2, s = side of the bend
const sendi=(a,b,l1,l2,s)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L0=hypot(dx,dy)||1e-6,d=min(L0,l1+l2-.001),k=(l1*l1-l2*l2+d*d)/(2*d),q=Math.sqrt(max(0,l1*l1-k*k)),ux=dx/L0,uy=dy/L0;return[a[0]+ux*k-uy*q*s,a[1]+uy*k+ux*q*s]};
// knee of a leg from hip h to ankle a: a planted leg is almost straight, a swinging leg bends forward
const lututT=(h,a,l0=.374)=>{const l=max(l0,hypot(a[0]-h[0],a[1]-h[1])/2+.0015);return sendi(h,a,l*1.004,l*.998,-1)};
// height of the hip above the ground so that both planted legs can reach; kk = list of feet relative to the body
const pinggul=(kk,F,l=.785,hmax=.815)=>{let e=Math.exp(-hmax*60);for(const j of kk){const a=pergelangan(j,F),v=Math.sqrt(max(.05,l*l-a[0]*a[0]))-a[1];e+=Math.exp(-(v+(j.naik??j.y)*2.5)*60)}return -Math.log(e)/60};
// arm of a filled shape: tapered upper arm, elbow, forearm (never a curve)
const lenganDua=(g,S,E,H_,a=.046,b=.040,c=.028)=>{g.beginPath();kapsul(g,[...S,0,a],[...E,0,b]);kapsul(g,[...E,0,b],[...H_,0,c]);g.fill()};
// which way the hand turns: thumb towards w (screen direction); m = handedness on screen
const putarT=(ang,m,w)=>{const d=hypot(...w)||1,q=(m*-sin(ang)*w[0]+m*cos(ang)*w[1])/d;return -acos(max(-1,min(1,q*.74)))};
module.exports={sendi,lututT,pinggul,lenganDua,putarT,MS,POSE,lipat,campur,cubit,rangka,mata,gambar,ujung,letak,jempolKe,tangan,kecil,genggam,PUTIH,hangat,kulit,kakiSisi,kakiDepan,bayangKaki,jejak,jejakT,mataKaki,pergelangan,kapsul,lambung,P_};
