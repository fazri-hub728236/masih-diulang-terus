// 2. 3.10-5.90 Navy and soft amber. The empty cinema in his head: one viewer, one memory, again and again.
const D=require('./dasar.js'),T=require('./tokoh.js'),B=require('./benda.js'),BI=require('./bioskop.js');
const {W,H,lerp,sm,mixc,rgb,nz,glow,mekar,kam,ayun,lin}=D;const {sin}=Math;
const BIRU={c0:[206,204,236],c1:[112,112,176],edge:[60,60,120],ted:[40,40,104],pipi:[255,150,170],gurat:[62,42,86]};
// seen from behind: round head, shoulders, the light of the screen around him
function penonton(g,t,o={}){const x=540+2*sin(t*.6),n=2.4*sin(t*1.9),y=1262+n,R=92,w=o.w||BIRU,rim=o.rim||[255,206,136],a=o.a??1;glow(g,x,y+118,190,D.PINK,.20+.16*D.detak(t),150);const ys=[y-R,1440];T.tabung(g,[{x,y:y+80,r:24},{x,y:y+120,r:36},{x,y:y+190,r:42}],{w,ow:3,ys,lx:0});T.kepala(g,x,y,R,(o.miring||0)+.02*nz(t*.4,8),null,w,{ow:3,lx:0});
  g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(const[k,b]of[[15,.16],[6,.42]]){g.strokeStyle=rgb(rim,b*a);g.lineWidth=k;g.beginPath();g.arc(x,y,R-k*.45,Math.PI*1.08,Math.PI*1.92);g.stroke()}g.restore()}
function gambar(g,t){const u=lin(t,2.8,6.2),C=kam(1.085-.055*sm(u*1.0)+.0*t,540+10*sin(t*.4),930+18*u);g.save();C.pakai(g);
  BI.ruang(g,t,{...BI.ulang((t-2.62)/1.42),terang:.92+.08*nz(t*1.6,3)+.05*ayun(t),penonton:g=>penonton(g,t)});
  B.debu(g,t,85,[255,222,166],.62,7,{x0:180,x1:1000,y0:60,y1:1150,tepi:1});g.restore();mekar(g,.50)}
module.exports={gambar,penonton,BIRU,lapis:{vin:.58,vc:[.05,.06,.22]}};
