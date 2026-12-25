// Spoken words on the picture. Every word starts exactly at its "mulai" in Transkrip.json.
const fs=require('fs'),path=require('path'),D=require('./dasar.js');const {W,H,cl,sm,ease,rgb,kan,createCanvas,GlobalFonts}=D;
GlobalFonts.registerFromPath('C:/Windows/Fonts/Quicksand-Bold.ttf','QT');
const K=JSON.parse(fs.readFileSync(path.join(__dirname,'..','Transkrip.json'),'utf8')).kata;
const terang=[255,250,240],tinta=[58,34,46],putih=[255,255,255];
// style: c colour, e accent, b shadow colour, ba its strength, g glow colour
const G={merah:{c:terang,e:[255,206,120],b:[52,14,24],ba:.62},biru:{c:[246,244,255],e:[255,196,104],b:[8,10,34],ba:.7},hujan:{c:[250,250,250],e:[255,208,92],b:[24,34,52],ba:.62},plum:{c:[255,246,240],e:[255,186,120],b:[30,10,34],ba:.7},gelap:{c:[255,240,246],e:[255,140,176],b:[14,2,10],ba:.7},
 jurnal:{c:[74,38,50],e:[190,44,84],b:[255,250,244],ba:.95},salju:{c:[92,52,56],e:[196,50,52],b:[255,255,255],ba:.9},halaman:{c:[70,44,54],e:[190,48,78],b:[255,253,248],ba:.95},toska:{c:[255,252,238],e:[255,214,96],b:[6,44,52],ba:.62},malam:{c:[255,246,236],e:[255,196,160],b:[12,16,48],ba:.65},hijau:{c:[52,66,50],e:[190,44,50],b:[255,250,232],ba:.9},film:{c:[255,246,230],e:[255,198,110],b:[24,12,26],ba:.7}};
// [first word, last word, lines, emphasised words, y of the middle, style]; lines hold word numbers
const F=[
 [[[0,1]],[],440,'merah'],[[[2]],[],440,'merah'],[[[3,4],[5]],[],400,'merah'],
 [[[6,7],[8]],[],400,'biru'],[[[9,10],[11]],[],400,'biru'],[[[12]],[12],400,'biru'],
 [[[13,14]],[],400,'hujan'],[[[15,16]],[],400,'hujan'],[[[17],[18]],[18],400,'hujan'],
 [[[19,20],[21]],[],420,'plum'],[[[22,23],[24]],[],420,'plum'],[[[25,26],[27]],[],1312,'gelap'],[[[28],[29]],[29],1312,'gelap'],
 [[[30],[31],[32]],[31,32],1180,'jurnal'],[[[33,34],[35]],[],1180,'jurnal'],[[[36],[37]],[],1180,'jurnal'],
 [[[38],[39]],[],520,'salju'],[[[40],[41],[42]],[41,42],520,'salju'],
 [[[43]],[],1290,'halaman'],[[[44,45],[46]],[],1290,'halaman'],[[[47,48],[49]],[49],1290,'halaman'],
 [[[50],[51]],[],400,'toska'],[[[52,53],[54]],[],400,'toska'],[[[55],[56,57]],[55],400,'toska'],
 [[[58,59],[60]],[],372,'malam'],[[[61,62]],[],372,'malam'],[[[63,64],[65]],[],372,'malam'],
 [[[66]],[],400,'hijau'],[[[67],[68]],[],400,'hijau'],[[[69],[70,71]],[70,71],400,'hijau'],[[[72,73],[74]],[],400,'hijau'],
 [[[75],[76,77]],[],440,'film'],[[[78],[79]],[],440,'film'],[[[80,81]],[],440,'film'],[[[82,83],[84]],[],440,'film'],[[[85],[86,87]],[],440,'film'],[[[88],[89],[90]],[89],412,'film',92],
 [[[91,92],[93],[94]],[],1075,'jurnal']];
const m=createCanvas(8,8).getContext('2d'),lebar=(s,z)=>{m.font=`${z}px QT`;return m.measureText(s).width},MAX=720,ZN=108,ZE=138;
// lay out once
const FR=F.map(([baris,tekan,y,gy,kecil],fi)=>{const st=G[gy],L=baris.map(b=>{const e=b.some(i=>tekan.includes(i));let z=e?ZE:kecil||ZN,w;do{w=b.map(i=>lebar(K[i].kata,z));const sp=z*.27,tot=w.reduce((a,v)=>a+v,0)+sp*(b.length-1);if(tot<=MAX||z<=90){return{b,e,z,w,sp,tot}}z-=2}while(1)});
  const th=L.map(l=>l.z*1.12),T=th.reduce((a,v)=>a+v,0);let yy=y-T/2;const kata=[];L.forEach((l,j)=>{let x=W/2-l.tot/2;const base=yy+th[j]*.5+l.z*.35;l.b.forEach((i,k)=>{kata.push({i,s:K[i].kata,t:K[i].mulai,x:x+l.w[k]/2,y:base,z:l.z,w:l.w[k],e:tekan.includes(i),L:l});x+=l.w[k]+l.sp});l.t=l.b.map(i=>K[i].mulai);l.d=l.b.map((_,k)=>{let v=0;for(let j=0;j<=k;j++)v+=l.w[j]+(j?l.sp:0);return(l.tot-v)/2});yy+=th[j]});return{kata,st,gy,t0:kata[0].t,ak:K[baris.flat().pop()].akhir,kotak:[W/2-Math.max(...L.map(l=>l.tot))/2,y-T/2,W/2+Math.max(...L.map(l=>l.tot))/2,y+T/2]}});
const CEPAT={12:12.70,15:18.48,17:20.92,20:24.34,37:41.80}; // gone before the silence, before a page is turned and before the next picture
FR.forEach((f,i)=>{const n=FR[i+1],akhir=f.kata[f.kata.length-1].t;f.t1=i===FR.length-1?43.70:CEPAT[i]?CEPAT[i]:Math.min(f.ak+.62,Math.max(n.t0-.15,Math.min(akhir+.24,n.t0)))});// start of the soft fade out
// the visible words of a line stay in the middle: every new word slides the line to its new centre in .15 s
const tengah=(l,t)=>{let d=l.d[0];for(let k=1;k<l.d.length;k++)d+=(l.d[k]-l.d[k-1])*sm((t-l.t[k]+.07)/.15);return d};
const _c={};
function gambarKata(q,st){const k=q.i+'';if(_c[k])return _c[k];const P=90,w=Math.ceil(q.w+P*2),h=Math.ceil(q.z*1.3+P*2),c=createCanvas(w,h),g=c.getContext('2d'),c2=createCanvas(w,h),h2=c2.getContext('2d'),bx=w/2,by=P+q.z;const tulis=(g,col,bl,al,dy=0,n=1)=>{g.save();g.font=`${q.z}px QT`;g.textAlign='center';if(bl){g.shadowColor=rgb(col,al);g.shadowBlur=bl;g.shadowOffsetX=0;g.shadowOffsetY=5000+dy;g.fillStyle='#000';for(let i=0;i<n;i++)g.fillText(q.s,bx,by-5000)}else{g.fillStyle=rgb(col,al);g.fillText(q.s,bx,by)}g.restore()};
  tulis(g,st.b,40,st.ba*.8,4,2);tulis(g,st.b,14,st.ba*.75,3,1);const col=q.e?st.e:st.c;tulis(g,col,26,.38);tulis(g,col,0,1);if(q.e){tulis(h2,col,46,.8,0,2);tulis(h2,col,20,.5)}return _c[k]={c,c2,bx,by,w,h}}
function teks(g,t){for(const f of FR){if(t<f.t0-1e-6||t>=f.t1+.15)continue;const out=1-sm((t-f.t1)/.15);for(const q of f.kata){const u=t-q.t+1e-6;if(u<0)continue;const k=sm((u+1/30)/(.20+1/30)),S=gambarKata(q,f.st),r=(1-k)*9+(1-out)*3,x=q.x+tengah(q.L,t)-S.bx,y=q.y-S.by+14*(1-ease((u+1/30)/(.20+1/30)));g.save();if(q.e){const p=sm((u-.1)/.9)*(.72+.28*Math.sin(u*2.4));g.globalAlpha=out*k*p*.75;g.globalCompositeOperation=f.gy==='jurnal'||f.gy==='salju'||f.gy==='halaman'||f.gy==='hijau'?'source-over':'lighter';g.drawImage(S.c2,x,y);g.globalCompositeOperation='source-over'}g.globalAlpha=k*out;if(r>.4)g.filter=`blur(${r.toFixed(2)}px)`;g.drawImage(S.c,x,y);g.restore()}}}
// last words, without a voice: a slow fade
const FAJAR={c:[92,50,66],e:[190,44,84],b:[255,247,234],ba:.95},AK=['Pelan-pelan','aja, ya.'].map((s,i)=>({i:'akhir'+i,s,z:104,w:lebar(s,104),y:420+(i-.5)*118+36}));
function penutup(g,t){if(t<46.90-1e-6)return;const k=sm((t-46.90+1/30)/.5),r=(1-k)*7;for(const q of AK){const S=gambarKata(q,FAJAR);g.save();g.globalAlpha=k;if(r>.4)g.filter=`blur(${r.toFixed(2)}px)`;g.drawImage(S.c,W/2-S.bx,q.y-S.by+8*(1-k));g.restore()}}
// watermark, bottom centre: white on dark shots, ink on light ones (k 0..1)
const _a=kan(420,120);
function tandaAir(g,k=0){const a=_a.g;a.clearRect(0,0,420,120);a.font='34px QT';a.textAlign='center';for(const[al,c,h]of[[1-k,putih,'rgba(12,6,18,.85)'],[k,tinta,'rgba(255,252,244,.80)']]){if(al<=.01)continue;a.globalAlpha=al;a.shadowColor=h;a.shadowBlur=9;a.fillStyle=rgb(c);a.fillText('@pelukpelan',210,70);a.shadowBlur=0}a.globalAlpha=1;g.save();g.globalAlpha=.5;g.drawImage(_a.c,W/2-210,1510-70);g.restore()}
module.exports={teks,penutup,tandaAir,FR,K,tengah};
