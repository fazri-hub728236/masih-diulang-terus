// A blanket with a soft edge, held by hands that come over the edge; the arms go under it.
const D=require('./dasar.js'),T=require('./tokoh.js');const {TAU,rgb,mixc,glow,gelap,lukis,kurva}=D;const {sin,cos,PI,max}=Math;
// o: x0,x1 upper corners, e(x) edge height, bx0,bx1,by lower corners, c three colours, hem, lutut [[x,y,rx,ry]], lipat [[x1,y1,x2,y2]], motif, t, dalam(g)
function selimut(g,o){const t=o.t,n=12,P=Array.from({length:n+1},(_,i)=>{const x=o.x0+(o.x1-o.x0)*i/n;return[x,o.e(x)]}),y0=P[0][1],y1=P[n][1],by=o.by,w=o.bx1-o.bx0;
  const jalan=g=>{g.moveTo(...P[0]);kurva(g,P,0,0);g.bezierCurveTo(o.x1+(o.bx1-o.x1)*.75,y1+(by-y1)*.10,o.bx1+4,y1+(by-y1)*.55,o.bx1+7*sin(t*.6),by-26);g.bezierCurveTo(o.bx0+w*.80,by+22,o.bx0+w*.68,by-4,o.bx0+w*.52,by+16);g.bezierCurveTo(o.bx0+w*.36,by+30,o.bx0+w*.18,by-4,o.bx0+7*sin(t*.5),by-16);g.bezierCurveTo(o.bx0-4,y0+(by-y0)*.55,o.x0-(o.x0-o.bx0)*.75,y0+(by-y0)*.10,...P[0]);g.closePath()};
  gelap(g,(o.bx0+o.bx1)/2,by,w*.58,o.bayang||[12,10,40],.6,54,.8);
  lukis(g,jalan,{c:o.c,b:[o.bx0,y0,o.bx1,by],garisC:o.garis||[122,62,98],garis:.7,garisW:4,nz:620,tepiW:26,dalam:g=>{for(const[x,y,rx,ry]of o.lutut||[]){glow(g,x+16,y-34,rx,mixc(o.c[0],[255,255,255],.45),.34,ry*.8,'source-over');gelap(g,x-rx*.78,y+44,rx*.62,mixc(o.c[2],[60,20,60],.35),.32,ry)}
    g.strokeStyle=rgb(mixc(o.c[2],[90,30,80],.4),.36);g.lineWidth=5;g.lineCap='round';for(const[a,b,c,d]of o.lipat||[]){g.beginPath();g.moveTo(a,o.e(a)+b);g.quadraticCurveTo((a+c)/2+16*sin(t*.5+a),(o.e(a)+b+d)/2,c,d);g.stroke()}if(o.dalam)o.dalam(g);
    g.beginPath();kurva(g,P.map(p=>[p[0],p[1]+15]),0,1);g.strokeStyle=rgb(o.hem||[255,240,220],.80);g.lineWidth=20;g.stroke()}})}
// arm hangs from the shoulder and disappears under the blanket
const lenganBawah=(g,x,y,S,s,w,o={})=>T.tabung(g,T.alur([x,y],[x+s*(o.a??.055)*S,y+.205*S],[x+s*(o.b??.02)*S,y+.36*S],[.038*S,.034*S,.030*S],.34),{w,ow:max(2,S*.0082),ys:o.ys||[y-.3*S,y+.6*S],lx:o.lx??.6,sambung:0});
// closed hand over the edge: knuckles on top, four fingers down, thumb towards the middle
function tanganTepi(g,x,y,u,s,w,o={}){const f=u*.42,ow=o.ow||Math.max(2,u*.055),R=[];for(let i=0;i<4;i++)R.push([x+s*(i-1.5)*f*1.02,y-u*.10+Math.abs(i-1.35)*u*.05,u*([.80,.90,.84,.68][i])]);const isi=rgb(o.isi||mixc(w.c0,w.c1,.35)),gr=rgb(w.edge,.95);g.save();g.lineCap=g.lineJoin='round';
  // thumb lies along the hem
  g.beginPath();g.moveTo(x-s*f*1.5,y+u*.05);g.quadraticCurveTo(x-s*f*2.5,y+u*.02,x-s*f*3.0,y+u*.24);g.strokeStyle=gr;g.lineWidth=f*.98+ow*2;g.stroke();g.strokeStyle=isi;g.lineWidth=f*.98;g.stroke();
  // back of the hand, just visible above the edge
  g.beginPath();g.ellipse(x,y-u*.06,f*2.05,u*.30,0,0,TAU);g.fillStyle=gr;g.lineWidth=ow*2;g.strokeStyle=gr;g.stroke();for(const[X,Y,l]of R){g.beginPath();g.moveTo(X,Y);g.lineTo(X,Y+l*.72);g.lineWidth=f*.98+ow*2;g.stroke()}g.beginPath();g.ellipse(x,y-u*.06,f*2.05,u*.30,0,0,TAU);g.fillStyle=isi;g.fill();g.strokeStyle=isi;for(const[X,Y,l]of R){g.beginPath();g.moveTo(X,Y);g.lineTo(X,Y+l*.72);g.lineWidth=f*.98;g.stroke()}
  g.strokeStyle=rgb(w.edge,.62);g.lineWidth=ow*.8;for(let i=0;i<3;i++){const X=(R[i][0]+R[i+1][0])/2;g.beginPath();g.moveTo(X,y+u*.10);g.lineTo(X,y+Math.min(R[i][2],R[i+1][2])*.72);g.stroke()}g.restore()}
module.exports={selimut,lenganBawah,tanganTepi};
