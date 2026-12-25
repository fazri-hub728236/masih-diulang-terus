// Base of the vertical engine: size, curves, noise, colours, layers, soft light, painted shapes.
const {createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas');
const W=1080,H=1920,CX=540,CY=960,TAU=Math.PI*2;
// ---------- curves ----------
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,k)=>a+(b-a)*k,sm=x=>{x=cl(x);return x*x*(3-2*x)},ease=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)};
const sj=(t,a,b)=>sm((t-a)/(b-a)),ej=(t,a,b)=>ease((t-a)/(b-a)),lin=(t,a,b)=>cl((t-a)/(b-a));
const ada=(t,a,b,f=.3,h=f)=>sm((t-a)/f)*(1-sm((t-b)/h)); // up at a, down after b
const lpv=(a,b,k)=>typeof a==='number'?lerp(a,b,k):a.map((v,i)=>lpv(v,b[i],k));
const kf=(t,K,e=sm)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const[a,v]=K[i-1],[b,w]=K[i];return lpv(v,w,e((t-a)/(b-a)))}return K[K.length-1][1]};
// smooth path through keys [t,[...]] (Catmull-Rom with real key times, no stops)
const jalur=(t,K)=>{const n=K.length;if(t<=K[0][0])return K[0][1].slice();if(t>=K[n-1][0])return K[n-1][1].slice();let i=1;while(t>=K[i][0])i++;const[t0,p0]=K[i-1],[t1,p1]=K[i],h=t1-t0,u=(t-t0)/h,m=(j,k)=>{if(j<=0||j>=n-1)return 0;const a=K[j-1],b=K[j+1];return(b[1][k]-a[1][k])/(b[0]-a[0])};
  return p0.map((v,k)=>{const u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*m(i-1,k)+(-2*u3+3*u2)*p1[k]+(u3-u2)*h*m(i,k)})};
const sR=(i,s=0)=>{const x=Math.sin(i*127.1+s*311.7+17.3)*43758.5453;return x-Math.floor(x)};
const nz=(x,s=0)=>{const i=Math.floor(x),u=x-i,k=u*u*(3-2*u);return lerp(sR(i,s),sR(i+1,s),k)*2-1}; // smooth noise -1..1
// ---------- colours ----------
const mixc=(a,b,s)=>a.map((v,i)=>lerp(v,b[i],s)),rgb=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a<0?0:+a.toFixed(4)})`,hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const PINK=[255,96,146];
// ---------- layers ----------
const kan=(w=W,h=H)=>{const c=createCanvas(w,h),g=c.getContext('2d');return{c,g,w,h}};
const bersih=k=>{const g=k.g;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.filter='none';g.clearRect(0,0,k.w,k.h);return g};
const _p={};const kanvas=(n,w=W,h=H)=>{const k=_p[n]||(_p[n]=kan(w,h));bersih(k);return k};
// ---------- soft light: cached round sprites ----------
const _s={};
function sprite(c,p=2){const k=c.map(v=>v|0).join()+'/'+p;if(_s[k])return _s[k];const n=192,q=kan(n,n),G=q.g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);for(let i=0;i<=16;i++){const u=i/16;G.addColorStop(u,rgb(c,Math.pow(1-u,p)*(1-.0*u)))}q.g.fillStyle=G;q.g.fillRect(0,0,n,n);return _s[k]=q.c}
function glow(g,x,y,rx,c,a,ry=rx,op='lighter',p=2){if(a<=.003||rx<.5)return;const A=g.globalAlpha,O=g.globalCompositeOperation;g.globalAlpha=A*cl(a);g.globalCompositeOperation=op;g.drawImage(sprite(c,p),x-rx,y-ry,rx*2,ry*2);g.globalAlpha=A;g.globalCompositeOperation=O}
const gelap=(g,x,y,rx,c,a,ry=rx,p=1.6)=>glow(g,x,y,rx,c,a,ry,'source-over',p);
// light beam from (x,y) towards angle a, half widths w0 -> w1, soft sides
function sinar(g,x,y,a,len,w0,w1,c,al){if(al<=.003)return;g.save();g.globalCompositeOperation='lighter';g.translate(x,y);g.rotate(a);const q=g.createLinearGradient(0,0,len,0);q.addColorStop(0,rgb(c,al*.34));q.addColorStop(.55,rgb(c,al*.16));q.addColorStop(1,rgb(c,0));g.fillStyle=q;for(const k of[1,.78,.5]){g.beginPath();g.moveTo(0,-w0*k);g.lineTo(len,-w1*k);g.lineTo(len,w1*k);g.lineTo(0,w0*k);g.fill()}g.restore()}
// ---------- textures ----------
function fbm(n,f0,okt,seed,gain=.5){const o=new Float32Array(n*n);let amp=1,tot=0;for(let k=0,f=f0;k<okt;k++,f*=2){const L=new Float32Array(f*f);for(let i=0;i<f*f;i++)L[i]=sR(i,seed+k*13);for(let y=0;y<n;y++){const v=y/n*f,j=v|0,fy=sm(v-j),j1=(j+1)%f;for(let x=0;x<n;x++){const u=x/n*f,i=u|0,fx=sm(u-i),i1=(i+1)%f;o[y*n+x]+=amp*(lerp(lerp(L[j*f+i],L[j*f+i1],fx),lerp(L[j1*f+i],L[j1*f+i1],fx),fy)*2-1)}}tot+=amp;amp*=gain}for(let i=0;i<n*n;i++)o[i]/=tot;return o}
const _n={};
// watercolour blotches as a grey picture (128 = nothing), with darker rims where the paint dried
function noda(seed=1){if(_n[seed])return _n[seed];const n=384,a=fbm(n,4,5,seed*7+3,.55),b=fbm(n,24,3,seed*7+40),k=kan(n,n),D=k.g.createImageData(n,n);for(let i=0;i<n*n;i++){const v=a[i]*1.9,e=Math.exp(-Math.pow((((v*2.4)%1+1)%1-.5)*7,2))*.16,q=cl(128+(v+b[i]*.25-e)*92,0,255);D.data[i*4]=D.data[i*4+1]=D.data[i*4+2]=q;D.data[i*4+3]=255}k.g.putImageData(D,0,0);return _n[seed]=k.c}
// wash over everything already painted; ox, oy move it with the camera
function cuci(g,a=.4,seed=1,ox=0,oy=0,z=1,op='soft-light'){g.save();g.globalCompositeOperation=op;g.globalAlpha=a;g.imageSmoothingQuality='high';const n=1500*z,x0=((ox%n)+n)%n-n,y0=((oy%n)+n)%n-n;for(let y=y0;y<H;y+=n)for(let x=x0;x<W;x+=n)g.drawImage(noda(seed),x,y,n+1,n+1);g.restore()}
// painted shape: gradient, blotches inside, pooled edge, pencil line. path(g) only builds the path
function lukis(g,path,o={}){g.save();g.beginPath();path(g);const b=o.b||[0,0,W,H];if(Array.isArray(o.c[0])){const G=g.createLinearGradient(b[0],b[1],o.miring?b[2]:b[0],b[3]);o.c.forEach((c,i)=>G.addColorStop(i/(o.c.length-1),rgb(c)));g.fillStyle=G}else g.fillStyle=rgb(o.c);g.fill();const c1=Array.isArray(o.c[0])?o.c[o.c.length-1]:o.c;
  if(o.noda!==0||o.tepi!==0){g.save();g.clip();if(o.noda!==0){g.globalCompositeOperation='soft-light';g.globalAlpha=o.noda??.5;const n=o.nz||700;g.drawImage(noda(o.seed||2),b[0]-n*.1,b[1]-n*.1,Math.max(n,b[2]-b[0]+n*.2),Math.max(n,b[3]-b[1]+n*.2));g.globalCompositeOperation='source-over';g.globalAlpha=1}
    if(o.tepi!==0){const e=o.tepiC||mixc(c1,[20,8,30],.45),w=o.tepiW||16;for(const[k,a]of[[2,.10],[1.1,.12],[.5,.14]]){g.strokeStyle=rgb(e,a*(o.tepi??1));g.lineWidth=w*k;g.beginPath();path(g);g.stroke()}}if(o.dalam)o.dalam(g);g.restore()}
  if(o.garis!==0){g.strokeStyle=rgb(o.garisC||mixc(c1,[24,8,34],.62),o.garis??.55);g.lineWidth=o.garisW||3;g.lineJoin=g.lineCap='round';g.beginPath();path(g);g.stroke()}g.restore()}
const poly=(g,P,tutup=1)=>{P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));if(tutup)g.closePath()};
// smooth closed or open curve through points
const kurva=(g,P,tutup=1,mulai=1)=>{const n=P.length,q=i=>tutup?P[(i+n)%n]:P[cl(i,0,n-1)];if(mulai)g.moveTo(...P[0]);for(let i=0;i<(tutup?n:n-1);i++){const a=q(i-1),b=q(i),c=q(i+1),d=q(i+2);g.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}if(tutup)g.closePath()};
const HEART=(g,s)=>{g.moveTo(0,.9*s);g.bezierCurveTo(-1.4*s,-.07*s,-.9*s,-1.1*s,-.1*s,-.57*s);g.quadraticCurveTo(0,-.47*s,.1*s,-.57*s);g.bezierCurveTo(.9*s,-1.1*s,1.4*s,-.07*s,0,.9*s);g.closePath()};
// ---------- blur a layer into g ----------
const LB=200,_h=kan((W+LB*2)/2,(H+LB*2)/2),_h2=kan((W+LB*2)/2,(H+LB*2)/2); // room around the picture, so that a moving camera never shows an edge
function kabur(g,r,draw,al=1){const A=bersih(_h);A.scale(.5,.5);A.translate(LB,LB);draw(A);const B=_h2.g;B.setTransform(1,0,0,1,0,0);B.globalCompositeOperation='copy';B.filter=`blur(${Math.max(.1,r/2)}px)`;B.drawImage(_h.c,0,0);B.filter='none';g.save();g.globalAlpha*=al;g.imageSmoothingQuality='high';g.drawImage(_h2.c,-LB,-LB,W+LB*2,H+LB*2);g.restore()}
const b1=kan(W/4,H/4),b2=kan(W/4,H/4),b3=kan(W/4,H/4);
// bloom of the bright parts
function mekar(g,k=.5,r=7){const a=b1.g,b=b2.g,c=b3.g;a.globalCompositeOperation='copy';a.imageSmoothingQuality='medium';a.drawImage(g.canvas,0,0,W/4,H/4);b.globalCompositeOperation='copy';b.drawImage(b1.c,0,0);b.globalCompositeOperation='multiply';b.drawImage(b1.c,0,0);c.globalCompositeOperation='copy';c.filter=`blur(${r}px)`;c.drawImage(b2.c,0,0);c.filter=`blur(${r*3.4}px)`;c.globalCompositeOperation='lighter';c.globalAlpha=.5;c.drawImage(b2.c,0,0);c.globalAlpha=1;c.filter='none';g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='screen';g.globalAlpha=k;g.imageSmoothingQuality='high';g.drawImage(b3.c,0,0,W,H);g.restore()}
// camera: zoom z around (x,y), which is shown at the centre of the picture (or at cx, cy)
const kamera=(g,z,x,y,rot=0,cx=CX,cy=CY)=>{g.translate(cx,cy);if(rot)g.rotate(rot);g.scale(z,z);g.translate(-x,-y)};
// the same camera for points: p(x,y) -> screen, z the scale
const kam=(z,x,y,cx=CX,cy=CY)=>({z,p:(X,Y)=>[(X-x)*z+cx,(Y-y)*z+cy],pakai:g=>{g.translate(cx,cy);g.scale(z,z);g.translate(-x,-y)}});
// ---------- time of the music and of the sounds ----------
const AKOR=[.40,3.15,5.90,8.65,11.45,14.00,16.80,19.50,22.40];
const ayun=t=>{let s=0;for(const a of AKOR){const u=t-a;if(u>0&&u<1.5)s+=sm(u/.42)*(1-sm((u-.42)/1.08))}return s}; // 0..1 swell at each chord
// heart: slow pulse, plus real beats heard in the sound track
const DETAK=[10.96,13.25,14.35,28.16,47.35]; // 28.16 is on the clock of shot 10
const detak=t=>{let s=.30*(.5+.5*Math.sin(t*2.3));for(const d of DETAK)for(const[o,k]of[[0,1],[.26,.7]]){const u=t-d-o;if(u>0&&u<.9)s+=k*Math.sin(Math.PI*cl(u/.16)*.5)*Math.exp(-u*5.2)}return s};
module.exports={createCanvas,GlobalFonts,loadImage,W,H,CX,CY,TAU,cl,lerp,sm,ease,sj,ej,lin,ada,lpv,kf,jalur,sR,nz,mixc,rgb,hex,PINK,kan,bersih,kanvas,sprite,glow,gelap,sinar,fbm,noda,cuci,lukis,poly,kurva,HEART,kabur,mekar,kamera,kam,AKOR,ayun,DETAK,detak};
