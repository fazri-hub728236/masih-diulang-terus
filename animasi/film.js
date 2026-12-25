// The whole film: which shot, how two shots melt into each other, light of the music, text, watermark.
const D=require('./dasar.js'),{lapis}=require('./kertas.js'),TK=require('./teks.js'),RK=require('./rekaman.js'),A=require('./alih.js');
const {W,H,cl,lerp,sm,kan,bersih,ayun}=D;
const SHOT=[[1,0,3.10],[2,3.10,5.90],[3,5.90,8.70],[4,8.70,10.90],[5,10.90,15.20],[6,15.20,18.75],[7,18.75,21.15],[8,21.15,24.65],[9,24.65,28.25],[10,28.25,30.95],[11,30.95,35.55],[12,35.55,41.85],[13,41.85,44.10],[14,44.10,48.40]];
// shots 6-13 were drawn for a film with a shorter silence: they keep their own clock, 1.2 s (36 frames) behind the film
const GESER=36,geser=s=>s>=6&&s<=13?GESER:0;
const FOTO={6:'dipegang',8:'halaman',13:'sampul'};
// passage after shot n: from, to, kind
const ALIH={1:[2.80,3.40,'kepala'],2:[5.62,6.18,'cahaya',[176,190,206]],3:[8.42,8.98,'larut'],4:[10.62,11.18,'larut'],5:[15.20,15.80,'buka'],6:[18.50,19.10,'buku'],7:[20.87,21.45,'balik'],8:[24.50,24.85,'terang',[192,206,190]],9:[27.95,28.55,'sayap'],10:[30.65,31.25,'cahaya',[255,226,190]],11:[35.25,35.85,'benang'],12:[41.62,42.16,'cahaya',[255,236,222]],13:[43.90,44.40,'cahaya',[255,232,204]]};
const mentah=kan(),La=kan(),Lb=kan(),hasil=kan();
// colour of the parts: muted and lonely, then warm and wide
const warna=t=>{const h=sm((t-15.1)/.4);return{sat:lerp(lerp(.90,.97,sm((t-10.05)/1)),1.06,h),hangat:lerp(0,.35,h),angkat:lerp(0,4,h)}};
async function shot(L,s,nf){const n=nf-geser(s),t=n/30,g=bersih(L),sw=s===14||(s===5&&t>=13.9)?0:ayun(t);if(FOTO[s]){await RK.rekaman(g,FOTO[s],n);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.05*sw;g.drawImage(L.c,0,0);g.restore();return}
  const M=require(`./shot${String(s).padStart(2,'0')}.js`),q=bersih(mentah);q.fillStyle='#000';q.fillRect(0,0,W,H);M.gambar(q,t);lapis(q,g,n,{...warna(nf/30),...M.lapis,gain:(1+.08*sw)*((M.lapis||{}).gain||1)})}
const no=t=>{for(const s of SHOT)if(t<s[2]-1e-6)return s[0];return 14};
// watermark at the bottom: 0 white on dark, 1 ink on light
const AIR=[[15.44,0],[15.57,1],[35.35,1],[35.65,0],[37.35,0],[37.65,1],[39.86,1],[40.02,0],[43.98,0],[44.28,1]];
async function gambar(n,opt={}){const t=n/30;let ps=0;for(const k in ALIH)if(t>=ALIH[k][0]-1e-6&&t<ALIH[k][1]-1e-6)ps=+k;const g=bersih(hasil);
  if(ps){const[a,b,j,c]=ALIH[ps];await shot(La,ps,n);await shot(Lb,ps+1,n);A[j](g,La.c,Lb.c,cl((t-a+1/60)/(b-a)),(n-geser(ps))/30,c)}else{await shot(La,no(t),n);g.drawImage(La.c,0,0)}
  if(!opt.polos){TK.teks(g,t);TK.penutup(g,t);TK.tandaAir(g,D.kf(t,AIR));}return hasil}
module.exports={gambar,SHOT,ALIH,N:1452};
