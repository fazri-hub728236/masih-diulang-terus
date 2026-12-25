// node render.js range <f0> <f1>   raw RGBA to stdout      node render.js sheet <out.jpg> <columns> <width> <frame> ...
const fs=require('fs'),D=require('./dasar.js'),F=require('./film.js');const [,,mode,...a]=process.argv;
const tulis=b=>new Promise((r,x)=>process.stdout.write(b,e=>e?x(e):r()));
(async()=>{require('./rekaman.js').siapkan();
if(mode==='range'){for(let n=+a[0];n<+a[1];n++){const L=await F.gambar(n);await tulis(Buffer.from(L.g.getImageData(0,0,D.W,D.H).data.buffer))}}
else{const[out,c,w,...L]=a,cw=+w,ch=Math.round(cw*16/9),S=D.kan(cw*+c,ch*Math.ceil(L.length/+c));S.g.imageSmoothingQuality='high';S.g.font='bold 20px Arial';for(let i=0;i<L.length;i++){const p=L[i].endsWith('p'),n=parseInt(L[i]),R=await F.gambar(n,{polos:p}),x=i%+c*cw,y=Math.floor(i/+c)*ch;S.g.drawImage(R.c,x,y,cw,ch);S.g.fillStyle='#000';S.g.fillText((n/30).toFixed(2),x+7,y+23);S.g.fillStyle='#ff0';S.g.fillText((n/30).toFixed(2),x+6,y+22)}fs.writeFileSync(out,S.c.toBuffer(out.endsWith('png')?'image/png':'image/jpeg',92))}})().catch(e=>{console.error(e);process.exit(1)});
