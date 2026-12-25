// Real footage, clean: one source frame per picture (30 fps on both sides), very slow zoom, no grain, nothing drawn over it.
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),D=require('./dasar.js');const {W,H,cl,sm}=D;
const TMP=process.env.SEMENTARA||path.join(__dirname,'..','render-sementara');
// name: file, first source frame, frames, time of the first one on the clock of the shot (film time - 1.2), zoom from-to, centre of the zoom, y: small shift down (keeps the lower edge of the journal clear of the watermark)
const R={dipegang:{f:'jurnal-dipegang.mp4',s:6,n:122,t:14.00,z:[1.03,1.105],p:[540,1920],y:t=>36*(1-sm((t-14.4)/.8))},halaman:{f:'jurnal-halaman.mp4',s:28,n:130,t:19.55,z:[1,1.035],p:[540,820]},sampul:{f:'jurnal-sampul.mp4',s:78,n:114,t:40.20,z:[1,1.05],p:[540,760]}};
const map=n=>path.join(TMP,'rekaman',n);
function siapkan(){for(const[k,r]of Object.entries(R)){const d=map(k);if(fs.existsSync(d)&&fs.readdirSync(d).filter(x=>x.endsWith('.png')).length>=r.n)continue;fs.mkdirSync(d,{recursive:true});execFileSync('ffmpeg',['-v','error','-y','-i',path.join(__dirname,'..',r.f),'-vf',`select=between(n\\,${r.s}\\,${r.s+r.n-1}),scale=in_color_matrix=bt709:in_range=tv:out_range=pc:flags=accurate_rnd+full_chroma_int+lanczos,format=rgb24`,'-fps_mode','passthrough','-compression_level','2',path.join(d,'%04d.png')])}}
const _i={};
async function muat(k,n){const r=R[k],i=cl(n-Math.round(r.t*30),0,r.n-1)+1,f=path.join(map(k),String(i).padStart(4,'0')+'.png');if(_i[k]?.f!==f)_i[k]={f,im:await D.loadImage(fs.readFileSync(f))};return _i[k].im}
async function rekaman(g,k,n){const r=R[k],im=await muat(k,n),u=sm(cl((n/30-r.t)/(r.n/30))*.5+.25)*2-.3125,z=r.z[0]+(r.z[1]-r.z[0])*cl((n/30-r.t)/(r.n/30));g.save();g.imageSmoothingQuality='high';g.translate(r.p[0],r.p[1]+(r.y?r.y(n/30):0));g.scale(z,z);g.drawImage(im,-r.p[0],-r.p[1],W,H);g.restore()}
module.exports={rekaman,siapkan,R};
