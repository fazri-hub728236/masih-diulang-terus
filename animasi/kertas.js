// Last pass over a drawn picture: living hand-drawn edges, paper, light film grain, soft vignette, colour and light.
const {W,H,cl,lerp,sm,fbm}=require('./dasar.js');
const N=W*H,A=new Float32Array(N),B=new Float32Array(N),C=new Float32Array(N),K=new Float32Array(N),V=new Float32Array(N);let siap=0;
const besar=(src,n,sc,out,amp)=>{for(let y=0;y<H;y++){const v=(y/sc)%n,j=v|0,fy=v-j,j1=(j+1)%n;for(let x=0;x<W;x++){const u=(x/sc)%n,i=u|0,fx=u-i,i1=(i+1)%n;out[y*W+x]+=amp*(((1-fy)*((1-fx)*src[j*n+i]+fx*src[j*n+i1])+fy*((1-fx)*src[j1*n+i]+fx*src[j1*n+i1])))}}};
function siapkan(){if(siap)return;siap=1;const n=256;besar(fbm(n,16,2,101),n,3.2,A,5.2);besar(fbm(n,16,2,202),n,3.2,B,5.2);besar(fbm(n,16,2,303),n,3.2,C,5.2);
  // paper: fibres and tooth
  besar(fbm(n,64,2,404),n,1.6,K,.075);besar(fbm(n,128,1,505),n,1.0,K,.055);besar(fbm(n,8,3,606),n,5.1,K,.05);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=(x-W/2)/(W*.74),v=(y-H*.47)/(H*.66),d=Math.sqrt(u*u+v*v);V[y*W+x]=sm((d-.42)/.75)}}
// o: garis (edge wobble in px), kertas, grain, vin, sat, gain, angkat (lifted blacks), hangat (warm shift)
function lapis(g,out,n,o={}){siapkan();const t=n/30,src=g.getImageData(0,0,W,H),s=src.data,D=out.createImageData(W,H),d=D.data,wb=(o.garis??1)*.40,ka=o.kertas??1,gr=(o.grain??1)*5.2,vi=o.vin??.42,sa=o.sat??1,ga=o.gain??1,an=o.angkat??0,hg=o.hangat??0,vc=o.vc||[.10,.05,.14];
  const ca=Math.cos(t*.9),sa_=Math.sin(t*.9);let r=(n*7919+13)|0;const W4=W*4;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=y*W+x,q=p*4,w1=A[p]*ca+B[p]*sa_,w2=C[p]*ca-A[p]*sa_;let u=x+w1*wb,v=y+w2*wb;u=u<0?0:u>W-1.001?W-1.001:u;v=v<0?0:v>H-1.001?H-1.001:v;const i=u|0,j=v|0,fx=u-i,fy=v-j,e=j*W4+i*4,k00=(1-fx)*(1-fy),k10=fx*(1-fy),k01=(1-fx)*fy,k11=fx*fy;
    let R=s[e]*k00+s[e+4]*k10+s[e+W4]*k01+s[e+W4+4]*k11,G=s[e+1]*k00+s[e+5]*k10+s[e+W4+1]*k01+s[e+W4+5]*k11,Bl=s[e+2]*k00+s[e+6]*k10+s[e+W4+2]*k01+s[e+W4+6]*k11;
    const L=.3*R+.59*G+.11*Bl;r=(Math.imul(r,1664525)+1013904223)|0;const ns=((r>>>16)/65536-.5)*gr*(1.15-L/420),pp=1+K[p]*ka*(1.0-L/255*.62),vv=V[p]*vi,m=ga*pp;
    R=(L+(R-L)*sa)*m;G=(L+(G-L)*sa)*m;Bl=(L+(Bl-L)*sa)*m;R=R*(1-vv*(1-vc[0]))+an+ns+hg*L*.10;G=G*(1-vv*(1-vc[1]))+an+ns+hg*L*.035;Bl=Bl*(1-vv*(1-vc[2]))+an+ns-hg*L*.05;
    // soft shoulder so that light never burns out hard
    d[q]=R>225?225+30*(1-Math.exp(-(R-225)/30)):R;d[q+1]=G>225?225+30*(1-Math.exp(-(G-225)/30)):G;d[q+2]=Bl>225?225+30*(1-Math.exp(-(Bl-225)/30)):Bl;d[q+3]=255}
  out.putImageData(D,0,0)}
module.exports={lapis};
