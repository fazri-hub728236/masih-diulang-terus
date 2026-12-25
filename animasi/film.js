// The whole film: which shot, how two shots melt into each other, light of the music, text, watermark.
const D=require('./dasar.js'),{lapis}=require('./kertas.js'),TK=require('./teks.js'),RK=require('./rekaman.js'),A=require('./alih.js');
const {W,H,cl,lerp,sm,kan,bersih,ayun}=D;
const SHOT=[[1,0,3.10],[2,3.10,5.90],[3,5.90,8.70],[4,8.70,10.90],[5,10.90,14.00],[6,14.00,17.55],[7,17.55,19.95],[8,19.95,23.45],[9,23.45,27.05],[10,27.05,29.75],[11,29.75,34.35],[12,34.35,40.65],[13,40.65,44.00]];
const FOTO={6:'dipegang',8:'halaman',13:'sampul'};
// passage after shot n: from, to, kind
const ALIH={1:[2.80,3.40,'kepala'],2:[5.62,6.18,'cahaya',[176,190,206]],3:[8.42,8.98,'larut'],4:[10.62,11.18,'larut'],5:[14.00,14.25,'buka'],6:[17.30,17.90,'buku'],7:[19.67,20.25,'balik'],8:[23.17,23.73,'cahaya',[255,240,206]],9:[26.75,27.35,'sayap'],10:[29.45,30.05,'cahaya',[255,226,190]],11:[34.05,34.65,'benang'],12:[40.42,40.96,'cahaya',[255,236,222]]};
const mentah=kan(),La=kan(),Lb=kan(),hasil=kan();
// colour of the parts: muted and lonely, then warm and wide
const warna=t=>{const h=sm((t-13.9)/.4);return{sat:lerp(lerp(.90,.97,sm((t-10.05)/1)),1.06,h),hangat:lerp(0,.35,h),angkat:lerp(0,4,h)}};
async function shot(L,s,n){const t=n/30,g=bersih(L),sw=ayun(t);if(FOTO[s]){await RK.rekaman(g,FOTO[s],n);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.05*sw;g.drawImage(L.c,0,0);g.restore();return}
  const M=require(`./shot${String(s).padStart(2,'0')}.js`),q=bersih(mentah);q.fillStyle='#000';q.fillRect(0,0,W,H);M.gambar(q,t);lapis(q,g,n,{...warna(t),...M.lapis,gain:(1+.08*sw)*((M.lapis||{}).gain||1)})}
const no=t=>{for(const s of SHOT)if(t<s[2]-1e-6)return s[0];return 13};
async function gambar(n,opt={}){const t=n/30;let ps=0;for(const k in ALIH)if(t>=ALIH[k][0]-1e-6&&t<ALIH[k][1]-1e-6)ps=+k;const g=bersih(hasil);
  if(ps){const[a,b,j,c]=ALIH[ps];await shot(La,ps,n);await shot(Lb,ps+1,n);A[j](g,La.c,Lb.c,cl((t-a+1/60)/(b-a)),t,c)}else{await shot(La,no(t),n);g.drawImage(La.c,0,0)}
  if(!opt.polos){TK.teks(g,t);const p=D.kf(t,[[14.05,0],[17.45,0],[17.75,1],[19.85,1],[20.1,0],[29.7,0],[29.95,.9],[34.2,.9],[34.5,0]]);TK.tandaAir(g,p)}return hasil}
module.exports={gambar,SHOT,ALIH,N:1320};
