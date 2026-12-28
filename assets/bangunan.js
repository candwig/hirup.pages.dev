/* Generator bangunan khas kampung kota Bandung: rumah petak dempet, ruko, warung, kos, masjid, sekolah.
   Detail (pintu, jendela nako, teralis, keramik, genteng) berupa bidang bertekstur dari satu atlas, jadi ringan di HP.
   Tidak membuat Mesh. Memanggil E(lapis, warna, titik, uv). Lokal: lantai y=0, muka +Z, pusat x=0/z=0.
   lapis: 'b' badan (berbayang), 'd' detail (tanpa bayangan), 'm' kaca yang menyala malam. */
(function(){
const BAN={};
function rng(a){return function(){let t=(a+=0x6d2b79f5);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
BAN.rng=rng;

/* ---------- atlas 1024x1024: 32 sel 128px di atas, 32 papan nama 256x64 di bawah ---------- */
const SEL={};['tembok','polos','genteng','gelombang','batu','keramik','pintu','pintuBesi','nako','jendela','jkecil','roster','rolling','etalase','kaca','pagar',
 'jemuran','meteran','ac','tanaman','kayu','dak','lantai','terpal','teralis','sandal','ventilasi','lengkung','bendera','plat','garisNako','daun'].forEach((n,i)=>SEL[n]=i);
const PAPAN=[['WARUNG NASI SUNDA','#2f7a3a'],['PULSA & TOKEN PLN','#c8332b'],['LAUNDRY KILOAN','#2c7fb8'],['TERIMA KOS PUTRI','#6b4a9a'],['BENGKEL MOTOR','#2f3438'],['FOTOCOPY & PRINT','#3b4a6b'],['SEBLAK CEU NOK','#d9342b'],['BASO TAHU MANG OYO','#b4533b'],
 ['PANGKAS RAMBUT ASGAR','#1f6f8b'],['GAS LPG & GALON','#2f7d5b'],['SURABI HANEUT','#8a5a2a'],['WARKOP 24 JAM','#2b2723'],['AYAM GEPREK','#c0391f'],['KONTRAKAN KOSONG','#d9a520'],['TOKO SEMBAKO BERKAH','#2f6fb0'],['COUNTER HP','#7a2f8a'],
 ['RUMAH MAKAN PADANG','#8a1f1f'],['APOTEK SEHAT','#1f8a6a'],['TOKO KAIN','#a8326a'],['PERCETAKAN JAYA','#2c5d9c'],['MINIMARKET','#c8332b'],['PUSKESMAS','#1f7a52'],['SEKOLAH','#8a3a2a'],['BANK','#1f3f7a'],
 ['KANTOR','#6b4a2f'],['MASJID','#1f6b4a'],['KUE BALOK','#5a3a26'],['CIRENG & CILOK','#e0782a'],['PENJAHIT','#4a6a3a'],['ALAT TULIS','#2a6a9a'],['ES KELAPA MUDA','#3a8a3a'],['DIJUAL / DIKONTRAKKAN','#b02a2a']];
const PADI=4;
function uvSel(n){const i=SEL[n],x=(i%8)*128+PADI,y=Math.floor(i/8)*128+PADI,s=128-PADI*2;return[x/1024,1-(y+s)/1024,(x+s)/1024,1-y/1024]}
function uvPapan(i){const k=i%32,x=(k%4)*256+2,y=512+Math.floor(k/4)*64+2;return[x/1024,1-(y+60)/1024,(x+252)/1024,1-y/1024]}
BAN.jmlPapan=PAPAN.length;

/* gambar satu sel di kanvas 120x120 */
function gambarSel(n,g,S){
 const R=rng(SEL[n]*977+5),f=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},bintik=(c,jml,uk)=>{for(let i=0;i<jml;i++)f(c,R()*S,R()*S,uk,uk)};
 const kusen=(t=9)=>{f('#ffffff',0,0,S,S);f('rgba(0,0,0,.25)',0,S-4,S,4);f('#2a3d48',t,t,S-2*t,S-2*t-2)};
 if(n==='tembok'){f('#fbfaf6',0,0,S,S);bintik('rgba(120,105,85,.10)',260,2);
  const gr=g.createLinearGradient(0,S*.72,0,S);gr.addColorStop(0,'rgba(90,80,60,0)');gr.addColorStop(1,'rgba(90,80,60,.30)');g.fillStyle=gr;g.fillRect(0,S*.72,S,S*.28);
  for(let i=0;i<7;i++)f('rgba(100,90,70,'+(.05+R()*.08)+')',R()*S,0,1+R()*3,10+R()*45);
  g.strokeStyle='rgba(80,70,55,.28)';g.lineWidth=1;g.beginPath();let x=R()*S,y=S*.45;g.moveTo(x,y);for(let i=0;i<5;i++){x+=(R()-.5)*14;y+=6+R()*6;g.lineTo(x,y)}g.stroke()}
 else if(n==='polos'){f('#ffffff',0,0,S,S);bintik('rgba(0,0,0,.05)',90,2)}
 else if(n==='genteng'){f('#d8d2cc',0,0,S,S);const h=S/5,w=S/6;for(let r=0;r<5;r++)for(let k=0;k<6;k++){const x=k*w,y=r*h;
   const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'rgba(0,0,0,.30)');gr.addColorStop(.45,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(0,0,0,.18)');g.fillStyle=gr;g.fillRect(x,y,w,h);
   f('rgba(0,0,0,'+(R()*.16)+')',x,y,w,h);f('rgba(0,0,0,.45)',x,y+h-3,w,3)}
  bintik('rgba(40,50,30,.22)',60,3)}
 else if(n==='gelombang'){f('#dcdcd8',0,0,S,S);for(let x=0;x<S;x+=10){f('rgba(0,0,0,.28)',x,0,3,S);f('rgba(255,255,255,.7)',x+5,0,3,S)}
  f('rgba(0,0,0,.22)',0,S/2,S,3);for(let i=0;i<14;i++)f('rgba(130,70,30,'+(.08+R()*.18)+')',R()*S,R()*S,3+R()*9,8+R()*30)}
 else if(n==='batu'){f('#57534c',0,0,S,S);const h=S/8;for(let r=0;r<8;r++){let x=-R()*20;while(x<S){const w=16+R()*24,v=120+R()*90|0;f('rgb('+(v+12)+','+v+','+(v-18)+')',x+1,r*h+1,w-2,h-2);x+=w}}}
 else if(n==='keramik'){f('#8d8a84',0,0,S,S);const s=S/5;for(let x=0;x<5;x++)for(let y=0;y<5;y++){const v=232+R()*23|0;f('rgb('+v+','+v+','+v+')',x*s+1,y*s+1,s-2,s-2);f('rgba(255,255,255,.7)',x*s+3,y*s+3,s*.35,3)}}
 else if(n==='pintu'){f('#f2f2f2',0,0,S,S);f('rgba(0,0,0,.35)',0,0,S,6);f('rgba(0,0,0,.35)',0,0,6,S);f('rgba(0,0,0,.35)',S-6,0,6,S);
  for(const[y,h]of[[14,40],[62,48]]){f('rgba(0,0,0,.28)',18,y,S-36,h);f('#dcdcdc',22,y+4,S-44,h-8)}f('#c8a040',S-30,58,12,5);f('#c8a040',S-24,58,5,12)}
 else if(n==='pintuBesi'){f('#e8e8e8',0,0,S,S);for(let x=8;x<S;x+=14)f('rgba(0,0,0,.30)',x,44,4,S-50);f('#2a3d48',14,10,S-28,28);for(let x=24;x<S-20;x+=12)f('#eeeeee',x,10,3,28);f('#444444',S-22,64,8,14)}
 else if(n==='nako'){kusen(8);for(let y=14;y<S-14;y+=13){f('#6d93a6',9,y,S-18,7);f('rgba(255,255,255,.45)',9,y,S-18,2)}f('#ffffff',S/2-4,0,8,S)}
 else if(n==='jendela'){kusen(10);f('#ffffff',S/2-4,0,8,S);f('#ffffff',0,34,S,6);for(const x of[10,66]){f('rgba(170,210,230,.35)',x+4,14,12,90)}f('rgba(230,210,170,.55)',12,42,18,S-54);f('rgba(230,210,170,.55)',S-30,42,18,S-54)}
 else if(n==='jkecil'){kusen(14);f('#ffffff',S/2-3,14,6,S-28);f('#6d93a6',16,26,S-32,8)}
 else if(n==='roster'){f('#e9e5da',0,0,S,S);const s=S/4;for(let x=0;x<4;x++)for(let y=0;y<4;y++){f('#3a362f',x*s+6,y*s+6,s-12,s-12);f('#e9e5da',x*s+s/2-2,y*s+6,4,s-12);f('#e9e5da',x*s+6,y*s+s/2-2,s-12,4)}}
 else if(n==='rolling'){f('#d6d6d6',0,0,S,S);for(let y=0;y<S;y+=9){f('rgba(0,0,0,.35)',0,y,S,2);f('rgba(255,255,255,.8)',0,y+3,S,2)}f('#555555',0,0,S,7);f('#777777',0,0,5,S);f('#777777',S-5,0,5,S);f('#333333',S/2-10,S-14,20,6);
  g.fillStyle='rgba(40,60,140,.35)';g.font='bold 15px sans-serif';g.fillText('SEDOT WC',14+R()*20,62);g.fillText('08xx',40,80)}
 else if(n==='etalase'){f('#3b2f26',0,0,S,S);const W=['#e23b2e','#f2b134','#2c7fd0','#3f9a4f','#f4f1e6','#e86aa0','#ff8c1a'];
  for(let r=0;r<3;r++){f('#a98a62',0,28+r*24,S,4);for(let x=3;x<S-6;x+=9+R()*3)f(W[R()*7|0],x,10+r*24+R()*4,7,18-R()*4)}
  for(let x=4;x<S;x+=9){const c=W[R()*7|0];for(let y=0;y<3;y++)f(c,x,y*8,7,7)}
  f('#c9b28a',0,S-34,S,34);f('rgba(160,200,215,.75)',6,S-28,S-12,24);for(let x=12;x<S-14;x+=17){f('#f4f1e6',x,S-22,12,16);f(W[R()*7|0],x,S-24,12,4)}}
 else if(n==='kaca'){f('#9fc4d6',0,0,S,S);for(let r=0;r<4;r++)for(let x=6;x<S-8;x+=8)f(['#c8564a','#d9a63a','#4a7ab0','#55905a','#e8e6dc'][R()*5|0],x,28+r*22,6,14);
  f('rgba(215,238,248,.45)',0,0,S,S);for(const x of[0,S/2-3,S-5])f('#6f767a',x,0,6,S);f('#6f767a',0,0,S,6);f('rgba(255,255,255,.5)',14,8,7,S-20);f('#c8332b',S/2-22,56,18,9);f('#2c5d9c',S/2+5,56,18,9)}
 else if(n==='pagar'){g.clearRect(0,0,S,S);for(let x=4;x<S;x+=15){f('#ffffff',x,8,6,S-8);g.fillStyle='#ffffff';g.beginPath();g.moveTo(x-1,10);g.lineTo(x+3,0);g.lineTo(x+7,10);g.fill()}f('#ffffff',0,20,S,7);f('#ffffff',0,S-20,S,7)}
 else if(n==='jemuran'){g.clearRect(0,0,S,S);f('#3a3a3a',0,8,S,3);const W=['#d9534f','#f2f2ea','#3b6fb6','#f2b134','#3f8a4f','#222831','#e86aa0'];let x=3;while(x<S-20){const c=W[R()*7|0],w=18+R()*10,h=30+R()*45;
   if(R()<.5){f(c,x,11,w,h);f(c,x-5,13,w+10,12)}else{f(c,x,11,w,16);f(c,x,27,w*.4,h-10);f(c,x+w*.6,27,w*.4,h-10)}f('#e8c060',x+2,6,4,8);x+=w+9}}
 else if(n==='meteran'){g.clearRect(0,0,S,S);f('#222222',56,0,5,50);f('#222222',56,4,64,4);f('#d8d6ce',30,44,56,70);f('#7a7a74',34,48,48,62);f('#e8eef0',42,56,32,20);f('#222222',46,62,24,8);f('#e8a020',40,86,36,8)}
 else if(n==='ac'){f('#eeece6',0,0,S,S);g.fillStyle='#555b5e';g.beginPath();g.arc(S*.4,S/2,S*.34,0,7);g.fill();for(let y=S*.18;y<S*.84;y+=8)f('#dddbd4',S*.06,y,S*.68,2);f('#b9b6ae',S*.8,8,4,S-16);bintik('rgba(120,80,40,.2)',30,3)}
 else if(n==='tanaman'){g.clearRect(0,0,S,S);for(let i=0;i<150;i++){const x=20+R()*80,y=10+R()*66,r=4+R()*7;g.fillStyle=['#2f6b34','#3f8a3f','#57a044','#79b04a'][R()*4|0];g.beginPath();g.ellipse(x,y,r,r*.55,R()*6,0,7);g.fill()}
  for(let i=0;i<5;i++){g.fillStyle=['#e86aa0','#e23b2e','#f4f1e6'][i%3];g.fillRect(24+R()*70,14+R()*50,6,6)}f('#a85a3c',34,82,52,38);f('#c26e4a',28,76,64,10)}
 else if(n==='kayu'){f('#ececec',0,0,S,S);for(let i=0;i<70;i++)f('rgba(60,40,20,'+(.06+R()*.14)+')',0,R()*S,S,1+R()*2);for(let x=0;x<S;x+=30)f('rgba(0,0,0,.3)',x,0,2,S)}
 else if(n==='dak'){f('#d6d3cc',0,0,S,S);bintik('rgba(60,55,45,.18)',320,3);for(let i=0;i<8;i++){g.fillStyle='rgba(60,60,40,'+(.08+R()*.12)+')';g.beginPath();g.ellipse(R()*S,R()*S,8+R()*22,5+R()*14,R()*3,0,7);g.fill()}}
 else if(n==='lantai'){f('#77746e',0,0,S,S);const s=S/4;for(let x=0;x<4;x++)for(let y=0;y<4;y++)f((x+y)&1?'#f4f2ec':'#d8d4ca',x*s+1,y*s+1,s-2,s-2)}
 else if(n==='terpal'){for(let x=0;x<S;x+=20){f('#ffffff',x,0,10,S);f('#8a8a8a',x+10,0,10,S)}f('rgba(0,0,0,.2)',0,S-10,S,10)}
 else if(n==='teralis'){g.clearRect(0,0,S,S);for(let x=20;x<S-10;x+=26)f('#ffffff',x,0,4,S);f('#ffffff',0,38,S,4);f('#ffffff',0,82,S,4);g.strokeStyle='#ffffff';g.lineWidth=3;g.beginPath();g.arc(S/2,S/2,17,0,7);g.stroke()}
 else if(n==='sandal'){g.clearRect(0,0,S,S);for(const[x,y,c]of[[18,30,'#2c5d9c'],[36,34,'#2c5d9c'],[66,56,'#d9534f'],[84,50,'#d9534f'],[40,78,'#2b2723'],[58,80,'#2b2723']]){g.fillStyle=c;g.beginPath();g.ellipse(x,y,7,16,(x%7-3)*.08,0,7);g.fill();f('#f4f1e6',x-6,y-5,12,2)}}
 else if(n==='ventilasi'){f('#f2f2f2',0,0,S,S);for(let x=10;x<S-8;x+=17)f('#2b2723',x,14,9,S-28);f('rgba(0,0,0,.25)',0,S-6,S,6)}
 else if(n==='lengkung'){g.clearRect(0,0,S,S);const b=(m,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(m,S);g.lineTo(m,S*.45);g.quadraticCurveTo(m,m+8,S/2,m);g.quadraticCurveTo(S-m,m+8,S-m,S*.45);g.lineTo(S-m,S);g.fill()};
  b(0,'#f4f1e6');b(12,'#2a4a48');for(let x=30;x<S-20;x+=20)f('#d9b95a',x,42,3,S-42);for(let y=58;y<S;y+=22)f('#d9b95a',14,y,S-28,3)}
 else if(n==='bendera'){f('#d9262b',0,0,S,S/2);f('#f6f4ee',0,S/2,S,S/2)}
 else if(n==='plat'){f('#1f3f7a',0,0,S,S);f('#f4f1e6',8,8,S-16,S-16);f('#1f3f7a',14,14,S-28,S-28);g.fillStyle='#fff';g.font='bold 40px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('RT 07',S/2,S/2)}
 else if(n==='garisNako'){g.clearRect(0,0,S,S);for(let y=10;y<S;y+=22)f('#ffffff',0,y,S,5);f('#ffffff',S/2-3,0,6,S)}
 else if(n==='daun'){g.clearRect(0,0,S,S);for(let i=0;i<230;i++){const x=R()*S,y=R()*R()*S,r=4+R()*8;g.fillStyle=['#2f6b34','#3f8a3f','#57a044','#79b04a'][R()*4|0];g.beginPath();g.ellipse(x,y,r,r*.6,R()*6,0,7);g.fill()}
  for(let i=0;i<14;i++){g.fillStyle='#d94a8a';g.fillRect(R()*S,R()*S*.6,6,6)}}
}
BAN.atlas=function(doc){const c=doc.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');
 const t=doc.createElement('canvas');t.width=t.height=120;const k=t.getContext('2d');
 const TEMBUS=['pagar','jemuran','meteran','tanaman','teralis','sandal','lengkung','garisNako','daun'];
 for(const n in SEL){const i=SEL[n],x=(i%8)*128,y=Math.floor(i/8)*128;k.clearRect(0,0,120,120);k.textAlign='left';k.textBaseline='alphabetic';gambarSel(n,k,120);
  if(!TEMBUS.includes(n))g.drawImage(t,x,y,128,128);g.clearRect(x+PADI,y+PADI,120,120);g.drawImage(t,x+PADI,y+PADI)}
 PAPAN.forEach(([teks,w],i)=>{const x=(i%4)*256,y=512+Math.floor(i/4)*64;g.fillStyle=w;g.fillRect(x,y,256,64);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(x+6,y+6,244,52);
  g.fillStyle='#fff';g.font='800 24px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(teks,x+128,y+33,232)});
 return c};

/* ---------- tipe ---------- */
BAN.tipeCfg={rumah:{lantai:[1,2]},ruko:{lantai:[2,3]},warung:{lantai:[1,1]},usaha:{lantai:[1,2]},sekolah:{lantai:[2,2]},masjid:{lantai:[1,1]},
 puskesmas:{lantai:[2,2]},kosan:{lantai:[2,3]},kantor:{lantai:[1,1]},bank:{lantai:[2,2]},minimarket:{lantai:[1,2]},posronda:{lantai:[1,1]}};
/* tipe bangunan dari tag map (POI / toko / lahan) */
BAN.dariTag=function(tag,nama){
 nama=(nama||'').toLowerCase();
 if(tag==='masjid')return 'masjid';
 if(tag==='puskesmas'||tag==='klinik')return 'puskesmas';
 if(tag==='sekolah'||tag==='madrasah')return 'sekolah';
 if(tag==='toko')return /alfamart|indomaret|aprilmart|miksu|minimarket|mart/.test(nama)?'minimarket':(/warung|warteg|kopi|kedai/.test(nama)?'warung':'ruko');
 if(tag==='bank'||tag==='atm')return 'bank';
 if(tag==='kantor')return 'kantor';
 return 'rumah'};
BAN.tipeToko=function(nama){nama=(nama||'').toLowerCase();
 if(/warteg|warung|kopi|kedai/.test(nama))return 'warung';
 if(/aprilmart|miksu|mart/.test(nama))return 'minimarket';
 return 'ruko'};
BAN.config=function(type,seed,w,d){const t=BAN.tipeCfg[type]||BAN.tipeCfg.rumah,R=rng((seed||1)*7919+13),[a,b]=t.lantai;
 let floors=a+(R()<.45?b-a:0);if(w<2.4||d<2.2)floors=1;else if(w<3&&floors>2)floors=2;
 return{type,w:+w.toFixed(2),d:+d.toFixed(2),floors,seed:seed||1,fh:2.3+R()*.2,buka:{l:true,r:true,b:true}}};

/* ---------- alat gambar ---------- */
const CAT=[0xf6f2e8,0xf6f2e8,0xf1e4c3,0xf1e4c3,0xbfe3c2,0x8fccae,0xf4c4bd,0xbcd8f0,0xf6da84,0xf0b888,0xded9d0,0xcdbbe6,0xb4dc6a,0x7fc0d4,0xffffff,0xc9c4ba];
const KUSEN=[0x8a5230,0x2f7a55,0x2f62a8,0xffffff,0x93342c,0x55595f,0x4a2f20];
const GENTENG=[0xc0583a,0xa8492f,0x8c3f2c,0xcc6e48,0x96604a,0xb4553a,0xa4533a,0x767a80,0x3f7a5c];
const SENG=[0xd4d6d2,0xbfc4c6,0xb08a74,0x9fb4bc,0xc9c2b4];
const KERAMIK=[0xffffff,0xbcd8c0,0xd8b89a,0x9fc0d8,0xc89088,0xb8b4ac];
function alat(E,R){
 const q=(l,n,c,a,b,d,e,uv)=>{const[u0,v0,u1,v1]=uv||uvSel(n);E(l,c,[a,b,d,e],[[u0,v0],[u1,v0],[u1,v1],[u0,v1]])};
 const tri=(l,n,c,a,b,d)=>{const[u0,v0,u1,v1]=uvSel(n);E(l,c,[a,b,d],[[u0,v0],[u1,v0],[(u0+u1)/2,v1]])};
 /* bidang menempel di sisi kotak B=[x0,x1,z0,z1]; s = x (muka/belakang) atau z (samping) */
 const titik=(B,m,s,y,o)=>m==='f'?[s,y,B[3]+o]:m==='b'?[s,y,B[2]-o]:m==='r'?[B[1]+o,y,s]:[B[0]-o,y,s];
 const plat=(B,m,l,n,c,s,y,w,h,o=.012,uv)=>{const k=m==='f'||m==='l'?1:-1,a=s-k*w/2,b=s+k*w/2;q(l,n,c,titik(B,m,a,y,o),titik(B,m,b,y,o),titik(B,m,b,y+h,o),titik(B,m,a,y+h,o),uv)};
 /* kotak: sisi memilih muka yang digambar (f b l r t) */
 const kotak=(l,n,c,x0,x1,y0,y1,z0,z1,sisi='fblrt',ct)=>{const B=[x0,x1,z0,z1];
  if(sisi.includes('f'))plat(B,'f',l,n,c,(x0+x1)/2,y0,x1-x0,y1-y0,0);
  if(sisi.includes('b'))plat(B,'b',l,n,c,(x0+x1)/2,y0,x1-x0,y1-y0,0);
  if(sisi.includes('l'))plat(B,'l',l,n,c,(z0+z1)/2,y0,z1-z0,y1-y0,0);
  if(sisi.includes('r'))plat(B,'r',l,n,c,(z0+z1)/2,y0,z1-z0,y1-y0,0);
  if(sisi.includes('t'))q(l,ct?ct[0]:n,ct?ct[1]:c,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0])};
 /* lereng bertekstur berulang: A-B bibir atap, D-C bubungan */
 const lereng=(l,n,c,A,B,C,D)=>{const pj=(p,r)=>Math.hypot(p[0]-r[0],p[1]-r[1],p[2]-r[2]),lerp=(p,r,t)=>[p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t,p[2]+(r[2]-p[2])*t];
  const nu=Math.max(1,Math.round(pj(A,B)/1.5)),nv=Math.max(1,Math.round(pj(A,D)/1.5));
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const at=(u,v)=>lerp(lerp(A,B,u),lerp(D,C,u),v);q(l,n,c,at(i/nu,j/nv),at((i+1)/nu,j/nv),at((i+1)/nu,(j+1)/nv),at(i/nu,(j+1)/nv))}};
 /* tanaman pot: dua bidang silang */
 const tanaman=(x,z,s,y=0)=>{for(const[a,b]of[[1,0],[0,1]])for(const k of[1,-1])q('d','tanaman',0xffffff,[x-a*s/2*k,y,z-b*s/2*k],[x+a*s/2*k,y,z+b*s/2*k],[x+a*s/2*k,y+s,z+b*s/2*k],[x-a*s/2*k,y+s,z-b*s/2*k])};
 const jendela=(B,m,s,y,w,h,gaya,c,nyala)=>{
  plat(B,m,'d',gaya,c,s,y,w,h,.016);
  if(nyala)plat(B,m,'m','polos',0xffffff,s,y+h*.1,w*.8,h*.8,.022);
  if(gaya==='nako'){if(nyala)plat(B,m,'d','garisNako',c,s,y+h*.08,w*.84,h*.84,.028)}
  else plat(B,m,'d','teralis',c,s,y+h*.08,w*.84,h*.84,.028);
  plat(B,m,'d','polos',0x9a968c,s,y-.07,w+.14,.07,.04)};
 const pagar=(x0,x1,y,h,z,c)=>{const n=Math.max(1,Math.round((x1-x0)/.9)),w=(x1-x0)/n;for(let i=0;i<n;i++){const a=x0+i*w;
   q('d','pagar',c,[a,y,z],[a+w,y,z],[a+w,y+h,z],[a,y+h,z]);q('d','pagar',c,[a+w,y,z-.015],[a,y,z-.015],[a,y+h,z-.015],[a+w,y+h,z-.015])}};
 /* bidang miring dua muka: kanopi dan awning */
 const atapTeras=(n,c,x0,x1,z0,z1,y0,y1,bawah=0x5a5148)=>{lereng('b',n,c,[x0,y1,z1],[x1,y1,z1],[x1,y0,z0],[x0,y0,z0]);
  q('d','polos',bawah,[x0,y0-.03,z0],[x1,y0-.03,z0],[x1,y1-.03,z1],[x0,y1-.03,z1]);
  q('d','polos',bawah,[x0,y1-.09,z1],[x1,y1-.09,z1],[x1,y1,z1],[x0,y1,z1])};
 const toren=(x,y,z,c)=>{for(const k of[-.28,.28]){kotak('d','polos',0x5a5f63,x+k-.035,x+k+.035,y,y+.6,z-.035,z+.035,'fblr')}
  kotak('d','polos',0x5a5f63,x-.34,x+.34,y+.55,y+.62,z-.3,z+.3,'fblrt');
  /* tangki silinder segi delapan */
  const r=.36,y0=y+.62,y1=y+1.32;for(let i=0;i<8;i++){const a=i*.7854,b=(i+1)*.7854,P=(t,h,s=1)=>[x+Math.sin(t)*r*s,h,z+Math.cos(t)*r*s];
   q('b','polos',c,P(a,y0),P(b,y0),P(b,y1),P(a,y1));tri('d','polos',c,P(a,y1),P(b,y1),[x,y1+.16,z])}};
 return{q,tri,plat,kotak,lereng,tanaman,jendela,pagar,atapTeras,toren}}

/* ---------- atap ---------- */
function atap(T,jenis,x0,x1,z0,z1,H,warna,cat,R){
 const w=x1-x0,d=z1-z0,mx=(x0+x1)/2,mz=(z0+z1)/2,o=.28,os=.05;
 if(jenis==='pelana'){ /* bubungan sejajar jalan */
  const h=Math.max(.55,Math.min(1.25,d*.24)),y=H-h*.14;
  T.lereng('b','genteng',warna,[x0-os,y,z1+o],[x1+os,y,z1+o],[x1+os,H+h,mz],[x0-os,H+h,mz]);
  T.lereng('b','genteng',warna,[x1+os,y,z0-o*.6],[x0-os,y,z0-o*.6],[x0-os,H+h,mz],[x1+os,H+h,mz]);
  T.q('d','kayu',0x7a5a40,[x1+os,y-.02,z1+o],[x0-os,y-.02,z1+o],[x0-os,H-.02,z1],[x1+os,H-.02,z1]);
  T.q('d','kayu',0x8a6a4a,[x0-os,y-.09,z1+o],[x1+os,y-.09,z1+o],[x1+os,y,z1+o],[x0-os,y,z1+o]);
  T.tri('b','tembok',cat,[x1,H,z1],[x1,H,z0],[x1,H+h,mz]);T.tri('b','tembok',cat,[x0,H,z0],[x0,H,z1],[x0,H+h,mz]);
  T.kotak('d','polos',0x6e3a2a,x0-os,x1+os,H+h-.03,H+h+.09,mz-.08,mz+.08,'fbt')}
 else if(jenis==='depan'){ /* atap pelana dengan segitiga menghadap jalan */
  const h=Math.max(.6,Math.min(1.35,w*.34)),y=H-h*.12;
  T.lereng('b','genteng',warna,[x1+os,y,z1+o],[x1+os,y,z0],[mx,H+h,z0],[mx,H+h,z1+o]);
  T.lereng('b','genteng',warna,[x0-os,y,z0],[x0-os,y,z1+o],[mx,H+h,z1+o],[mx,H+h,z0]);
  T.tri('b','tembok',cat,[x0,H,z1],[x1,H,z1],[mx,H+h,z1]);T.tri('b','tembok',cat,[x1,H,z0],[x0,H,z0],[mx,H+h,z0]);
  if(w>2)T.q('d','roster',0xffffff,[mx-.25,H+h*.2,z1+.02],[mx+.25,H+h*.2,z1+.02],[mx+.25,H+h*.2+.34,z1+.02],[mx-.25,H+h*.2+.34,z1+.02]);
  for(const[a,b]of[[x0-os,mx],[mx,x1+os]]){const ya=a<mx-.01?y:H+h,yb=a<mx-.01?H+h:y;T.q('d','kayu',0xf0ece0,[a,ya-.1,z1+o],[b,yb-.1,z1+o],[b,yb+.02,z1+o],[a,ya+.02,z1+o])}
  T.kotak('d','polos',0x6e3a2a,mx-.08,mx+.08,H+h-.03,H+h+.08,z0,z1+o,'lrt')}
 else if(jenis==='limas'){const h=Math.max(.65,Math.min(1.35,Math.min(w,d)*.3)),y=H-.06,A=[x0-os,y,z1+o],B=[x1+os,y,z1+o],C=[x1+os,y,z0-o*.6],D=[x0-os,y,z0-o*.6];
  const sisa=Math.abs(w-d)/2,R1=w>=d?[mx-sisa,H+h,mz]:[mx,H+h,mz+sisa],R2=w>=d?[mx+sisa,H+h,mz]:[mx,H+h,mz-sisa];
  if(w>=d){T.lereng('b','genteng',warna,A,B,R2,R1);T.lereng('b','genteng',warna,C,D,R1,R2);T.lereng('b','genteng',warna,B,C,R2,R2);T.lereng('b','genteng',warna,D,A,R1,R1)}
  else{T.lereng('b','genteng',warna,B,C,R2,R1);T.lereng('b','genteng',warna,D,A,R1,R2);T.lereng('b','genteng',warna,A,B,R1,R1);T.lereng('b','genteng',warna,C,D,R2,R2)}
  T.q('d','kayu',0x8a6a4a,[x0-os,y-.09,z1+o],[x1+os,y-.09,z1+o],[x1+os,y,z1+o],[x0-os,y,z1+o]);
  T.q('d','kayu',0x6a4a34,[x1+os,y-.02,z1+o],[x0-os,y-.02,z1+o],[x0,H-.02,z1],[x1,H-.02,z1])}
 else if(jenis==='seng'){ /* asbes atau seng, miring ke depan */
  const y0=H+.05,y1=H+Math.min(.75,d*.16),c=warna;
  T.lereng('b','gelombang',c,[x0-os,y0,z1+o],[x1+os,y0,z1+o],[x1+os,y1,z0-.05],[x0-os,y1,z0-.05]);
  T.q('d','polos',0x4a443c,[x1+os,y0-.03,z1+o],[x0-os,y0-.03,z1+o],[x0,H-.02,z1],[x1,H-.02,z1]);
  T.tri('b','tembok',cat,[x1,H,z1],[x1,H,z0],[x1,y1,z0]);T.tri('b','tembok',cat,[x0,H,z0],[x0,H,z1],[x0,y1,z0]);
  T.plat([x0,x1,z0,z1],'b','b','tembok',cat,mx,H,w,y1-H,0);
  if(R()<.7)for(let i=0;i<2;i++){const u=x0+.3+R()*Math.max(.1,w-.9),v=z0+.2+R()*Math.max(.1,d-.8),yy=y1+(y0-y1)*(v-z0)/d+.05;
   T.kotak('d','dak',R()<.5?0x9a9488:0xb0603c,u,u+.3,yy,yy+.1,v,v+.18)}}
 else{ /* dak beton: parapet, toren, jemuran, kamar atas */
  T.q('b','dak',0xc4c0b6,[x0,H,z1],[x1,H,z1],[x1,H,z0],[x0,H,z0]);
  const t=.1,hp=.34;
  T.kotak('b','tembok',cat,x0,x1,H,H+hp,z1-t,z1,'fbt');T.kotak('b','tembok',cat,x0,x1,H,H+hp,z0,z0+t,'fbt');
  T.kotak('b','tembok',cat,x0,x0+t,H,H+hp,z0+t,z1-t,'lrt');T.kotak('b','tembok',cat,x1-t,x1,H,H+hp,z0+t,z1-t,'lrt');
  const s=R()<.5?-1:1;
  if(w>1.8&&d>1.8&&R()<.65)T.toren(mx+s*(w/2-.55),H,z0+.55,R()<.6?0xf08a30:0x2f7ad0);
  if(w>2.6&&d>3&&R()<.3){const a=mx-s*(w/2-1.45),b=mx-s*(w/2-.12),xa=Math.min(a,b),xb=Math.max(a,b),zb=z0+Math.min(1.7,d*.45);
   T.kotak('b','tembok',cat,xa,xb,H,H+1.5,z0+.1,zb,'fblr');T.jendela([xa,xb,z0+.1,zb],'f',(xa+xb)/2,H+.5,.55,.6,'jkecil',0xffffff,false);
   T.lereng('b','gelombang',SENG[R()*5|0],[xa-.1,H+1.5,zb+.25],[xb+.1,H+1.5,zb+.25],[xb+.1,H+1.78,z0],[xa-.1,H+1.78,z0])}
  else if(w>1.6&&d>2&&R()<.7){const z=mz+R()*.4;for(const u of[x0+.2,x1-.2])T.kotak('d','polos',0x6a6e72,u-.03,u+.03,H,H+1.25,z-.03,z+.03,'fblr');
   for(const k of[0,-.012])T.q('d','jemuran',0xffffff,k?[x1-.2,H+.35,z+k]:[x0+.2,H+.35,z+k],k?[x0+.2,H+.35,z+k]:[x1-.2,H+.35,z+k],k?[x0+.2,H+1.25,z+k]:[x1-.2,H+1.25,z+k],k?[x1-.2,H+1.25,z+k]:[x0+.2,H+1.25,z+k])}
 }
}

/* ---------- rumah petak ---------- */
function rumah(T,cfg,R){
 const{w,d,floors}=cfg,x0=-w/2,x1=w/2,z0=-d/2,fh=cfg.fh,pilih=a=>a[R()*a.length|0],buka=cfg.buka;
 const cat=pilih(CAT),cat2=R()<.6?cat:pilih(CAT),kus=pilih(KUSEN),atapC=pilih(GENTENG),ker=pilih(KERAMIK);
 const teras=d>2.6?Math.min(.55,d*.14):d>1.9?.2:.06,zf=d/2-teras,H1=fh,B=[x0,x1,z0,zf];
 const sisi='lr'.split('').filter(k=>buka[k]).join('')+'b';
 T.kotak('b','tembok',cat,x0,x1,0,H1,z0,zf,'f'+sisi);
 /* teras keramik dan anak tangga */
 if(teras>.15){T.kotak('d','lantai',0xffffff,x0+.03,x1-.03,0,.1,zf,d/2-.03,'flrt');}
 /* dinding bawah: keramik, batu alam, atau cat beda */
 const bawah=R();
 if(bawah<.34)T.plat(B,'f','d','keramik',ker,0,0,w,.85,.008);
 else if(bawah<.52)T.plat(B,'f','d','batu',0xffffff,0,0,w,.75,.008);
 else if(bawah<.72)T.plat(B,'f','d','polos',pilih([0x8a8278,0xa85a40,0x5f7f6a,0x6a7a94]),0,0,w,.5,.008);
 /* muka bawah: pintu, jendela, ventilasi */
 const s=R()<.5?-1:1,pw=Math.min(.74,w*.42),px=w<2?0:s*(w/2-pw/2-Math.max(.14,w*.08));
 const besi=R()<.18;
 T.plat(B,'f','d','polos',0xe8e4da,px,.08,pw+.14,1.82,.014);
 T.plat(B,'f','d',besi?'pintuBesi':'pintu',besi?pilih([0x6a7076,0x2f4a3a,0x4a4a52]):kus===0xffffff?0x9a5a34:kus,px,.1,pw,1.72,.02);
 T.plat(B,'f','d','ventilasi',kus,px,1.94,pw,.2,.02);
 const sisaW=w-pw-.45;
 if(sisaW>.5){const jw=Math.min(1.35,sisaW-.1),jx=-s*(w/2-jw/2-Math.max(.14,(sisaW-jw)/2)),gaya=R()<.55?'nako':'jendela';
  T.jendela(B,'f',jx,.82,jw,.95,gaya,kus,R()<.6);
  T.plat(B,'f','d','ventilasi',kus,jx,1.9,jw,.2,.02)}
 if(w>2.2&&R()<.8)T.plat(B,'f','d','meteran',0xffffff,-s*(w/2-.22),1.45,.42,.62,.036);
 if(R()<.22)T.plat(B,'f','d','plat',0xffffff,px,2.17,.36,.14,.02);
 if(teras>.3&&R()<.55)T.q('d','sandal',0xffffff,[px-.34,.112,d/2-.04],[px+.34,.112,d/2-.04],[px+.34,.112,zf+.02],[px-.34,.112,zf+.02]);
 if(teras>.3){const n=R()*3|0;for(let i=0;i<n;i++)T.tanaman(-s*(w/2-.28-i*.42),zf+teras*.55,.45+R()*.3,.1)}
 /* samping dan belakang yang terlihat */
 for(const k of['l','r'])if(buka[k]&&d>2){const zm=-d*.12+(R()-.5)*.3;T.jendela(B,k,zm,.9,.6,.75,R()<.5?'nako':'jkecil',kus,R()<.35);
  if(R()<.4)T.plat(B,k,'d','ac',0xffffff,zm+(k==='l'?-.8:.8)*Math.min(1,d/4),1.7,.55,.4,.03);
  if(R()<.5){const x=k==='l'?x0-.04:x1+.04;T.kotak('d','polos',0xb8bcbe,x-.035,x+.035,0,H1*floors,zf-.22,zf-.15,'flr')}}
 if(buka.b&&w>1.8)T.jendela(B,'b',0,.95,.6,.7,'jkecil',kus,R()<.35);
 /* lantai atas, sering menjorok menutupi teras */
 let H=H1,zt=zf;
 for(let f=1;f<floors;f++){
  const maju=R()<.7,z=maju?d/2-.06:zf,U=[x0,x1,z0,z];
  T.kotak('b','tembok',cat2,x0,x1,H,H+fh,z0,z,'f'+sisi);
  T.kotak('d','polos',0x9a958a,x0,x1,H-.07,H+.06,z0,z+.03,'f'+sisi);
  if(maju)T.q('d','polos',0x8a857a,[x0,H-.07,zf],[x1,H-.07,zf],[x1,H-.07,z],[x0,H-.07,z]);
  const balkon=R()<.55,gaya=R();
  if(balkon){const rc=pilih([0x2c2f33,0xf4f1e6,0x8a5a3a,0x2f6b5a,0x9aa0a6]),zb=Math.min(d/2-.01,z+.2);
   T.kotak('d','polos',0x9a958a,x0+.02,x1-.02,H-.04,H+.06,z,zb,'flrt');T.pagar(x0+.05,x1-.05,H+.06,.62,zb-.02,rc)}
  if(gaya<.2){const n=Math.max(1,Math.round(w/.7));for(let i=0;i<n;i++)T.plat(U,'f','d','roster',0xffffff,x0+(i+.5)*w/n,H+.55,w/n-.08,1.1,.016);}
  else if(w>2.7){for(const u of[-w*.24,w*.24])T.jendela(U,'f',u,H+.75,Math.min(.9,w*.32),1,'jendela',kus,R()<.6)}
  else T.jendela(U,'f',0,H+.75,Math.min(1.3,w*.7),1,R()<.5?'nako':'jendela',kus,R()<.6);
  if(balkon&&w>1.8&&R()<.55){const zj=Math.min(d/2-.02,z+.16);T.q('d','jemuran',0xffffff,[x0+.2,H+.3,zj],[x1-.2,H+.3,zj],[x1-.2,H+1.15,zj],[x0+.2,H+1.15,zj])}
  for(const k of['l','r'])if(buka[k]&&d>2)T.jendela(U,k,-d*.1,H+.75,.6,.8,'jkecil',kus,R()<.35);
  H+=fh;zt=z}
 /* kanopi di atas pintu */
 if(floors===1||zt===zf){const j=R(),z1k=Math.min(d/2+.3,zf+.75);
  if(j<.72)T.atapTeras(j<.3?'gelombang':j<.5?'genteng':'terpal',j<.3?pilih(SENG):j<.5?atapC:pilih([0x6aa0d8,0xe86a50,0x58a870,0xf0c050]),x0+.04,x1-.04,zf,z1k,2.22,2.0);
  if(j<.3)for(const u of[x0+.1,x1-.1])T.kotak('d','polos',0x44484c,u-.03,u+.03,0,2.0,d/2-.1,d/2-.04,'fblr')}
 if(teras>.3&&R()<.3){const c=pilih([0x222428,0x2f5a46,0x6a3a2a,0xd8d8d8]),h=.85,zz=d/2-.05;
  if(s>0)T.pagar(x0+.05,Math.max(x0+.3,px-pw/2-.08),0,h,zz,c);else T.pagar(Math.min(x1-.3,px+pw/2+.08),x1-.05,0,h,zz,c)}
 /* tanaman rambat menggantung */
 if(R()<.12&&w>1.8){const u=(R()-.5)*(w-1.4),y=Math.min(H,H1+.3);T.q('d','daun',0xffffff,[u-.6,y-.95,zt+.05],[u+.6,y-.95,zt+.05],[u+.6,y+.05,zt+.05],[u-.6,y+.05,zt+.05])}
 const j=R(),kecil=w<2||d<2.2;
 const jenis=kecil?(j<.6?'seng':'dak'):floors>1?(j<.36?'dak':j<.62?'pelana':j<.76?'limas':j<.9?'depan':'seng'):(j<.4?'pelana':j<.58?'seng':j<.74?'limas':j<.9?'depan':'dak');
 atap(T,jenis,x0,x1,z0,zt,H,jenis==='seng'?pilih(SENG):atapC,floors>1?cat2:cat,R);
}

/* ---------- ruko, warung, minimarket, bank ---------- */
function usahaDepan(T,cfg,R,jenis){
 const{w,d,floors}=cfg,x0=-w/2,x1=w/2,z0=-d/2,fh=cfg.fh,pilih=a=>a[R()*a.length|0],buka=cfg.buka;
 const cat=jenis==='minimarket'?0xf6f4ee:jenis==='bank'?0xe8eaee:pilih(CAT),kus=pilih(KUSEN),zf=d/2-Math.min(.45,d*.1),B=[x0,x1,z0,zf],sisi='lr'.split('').filter(k=>buka[k]).join('')+'b',H1=fh+.15;
 T.kotak('b','tembok',cat,x0,x1,0,H1,z0,zf,'f'+sisi);
 T.kotak('d','lantai',0xffffff,x0+.02,x1-.02,0,.08,zf,d/2-.02,'flrt');
 const n=Math.max(1,Math.floor(w/1.9)),bw=(w-.16)/n;
 if(jenis==='warung'){
  T.plat(B,'f','d','etalase',0xffffff,0,.55,w-.3,1.45,.016);
  T.kotak('d','keramik',pilih(KERAMIK),x0+.12,x1-.12,0,.82,zf,zf+Math.min(.28,d/2-zf),'flrt',['kayu',0x9a6a44]);
  T.atapTeras('terpal',pilih([0xe8503c,0x3f9a5a,0x3f80d0,0xf0b030]),x0,x1,zf,Math.min(d/2+.45,zf+.95),2.42,2.05);
  for(let i=0;i<3;i++)T.tanaman(x0+.3+R()*(w-.6),d/2-.14,.3,.08)}
 else if(jenis==='minimarket'||jenis==='bank'){
  T.plat(B,'f','d','kaca',0xffffff,0,.1,w-.3,1.85,.016);
  T.plat(B,'f','m','polos',0xffffff,0,1.55,(w-.5)*.9,.18,.022);
  [[0xd9342b,2.02],[0xf2b134,2.1],[0x2c5d9c,2.18]].forEach(([c,y])=>T.plat(B,'f','d','polos',jenis==='bank'?0x1f3f7a:c,0,y,w,.075,.02))}
 else for(let i=0;i<n;i++){const u=x0+.08+(i+.5)*bw,r=R();
  if(r<.72)T.plat(B,'f','d','rolling',pilih([0xb8bcc0,0x7aa0c8,0x6aa878,0xd8a050,0xc8564a]),u,.08,bw-.1,1.95,.016);
  else if(r<.88)T.plat(B,'f','d','etalase',0xffffff,u,.08,bw-.1,1.9,.016);
  else T.plat(B,'f','d','kaca',0xffffff,u,.08,bw-.1,1.9,.016)}
 for(let i=0;i<=n;i++)T.kotak('d','tembok',cat,x0+i*bw,x0+i*bw+.16,0,H1,zf,zf+.1,'flr');
 /* papan nama */
 const sw=Math.min(w-.1,3.6),papan=jenis==='minimarket'?20:jenis==='bank'?23:Math.floor(R()*20),sy=jenis==='warung'?2.45:2.28,sz=jenis==='warung'?zf+.05:Math.min(d/2,zf+.14);
 const papanQ=(y,h,z)=>T.q('d','polos',0xffffff,[-sw/2,y,z],[sw/2,y,z],[sw/2,y+h,z],[-sw/2,y+h,z],uvPapan(papan));
 papanQ(sy,Math.min(.6,sw*.25),sz);
 let H=H1;
 if(jenis!=='warung'&&jenis!=='minimarket'&&R()<.6)T.atapTeras('gelombang',pilih(SENG),x0,x1,zf,d/2+.35,2.24,2.06);
 for(let f=1;f<floors;f++){
  T.kotak('b','tembok',cat,x0,x1,H,H+fh,z0,zf,'f'+sisi);
  T.kotak('d','polos',0x9a958a,x0,x1,H-.06,H+.06,z0,zf+.08,'f'+sisi);
  const m=Math.max(1,Math.floor(w/1.25));
  for(let i=0;i<m;i++){const u=x0+(i+.5)*w/m;T.jendela(B,'f',u,H+.8,Math.min(1,w/m-.22),1.05,'jendela',kus,R()<.55)}
  T.plat(B,'f','d','kayu',0xd8d0c0,0,H+1.92,w-.2,.1,.05);
  if(R()<.6)T.plat(B,'f','d','ac',0xffffff,(R()<.5?-1:1)*(w/2-.4),H+.22,.55,.4,.05);
  for(const k of['l','r'])if(buka[k]&&d>2.4)T.jendela(B,k,-d*.1,H+.8,.7,.9,'jkecil',kus,R()<.3);
  H+=fh}
 for(const k of['l','r'])if(buka[k]&&d>2.4)T.jendela(B,k,-d*.15,.9,.6,.8,'jkecil',kus,R()<.3);
 if(floors===1&&jenis==='warung')atap(T,R()<.6?'pelana':'seng',x0,x1,z0,zf,H,pilih(R()<.6?GENTENG:SENG),cat,R);
 else atap(T,floors>1&&R()<.25?'pelana':'dak',x0,x1,z0,zf,H,pilih(GENTENG),cat,R);
}

/* ---------- kos-kosan: selasar dan pintu berulang ---------- */
function kosan(T,cfg,R){
 const{w,d,floors}=cfg,x0=-w/2,x1=w/2,z0=-d/2,fh=cfg.fh,pilih=a=>a[R()*a.length|0],buka=cfg.buka;
 const cat=pilih(CAT),kus=pilih(KUSEN),zf=d/2-Math.min(.75,d*.2),B=[x0,x1,z0,zf],sisi='lr'.split('').filter(k=>buka[k]).join('')+'b',n=Math.max(1,Math.floor(w/1.25)),bw=w/n;
 let H=0;
 for(let f=0;f<floors;f++){
  T.kotak('b','tembok',cat,x0,x1,H,H+fh,z0,zf,'f'+sisi);
  for(let i=0;i<n;i++){const u=x0+(i+.5)*bw;T.plat(B,'f','d','pintu',kus===0xffffff?0x9a5a34:kus,u-bw*.2,H+.08,Math.min(.6,bw*.45),1.75,.018);
   if(bw>.9)T.jendela(B,'f',u+bw*.24,H+.95,bw*.38,.7,'nako',kus,R()<.6)}
  if(f){T.kotak('d','polos',0x9a958a,x0,x1,H-.08,H+.04,zf,d/2-.02,'flrt');T.q('d','polos',0x8a857a,[x0,H-.08,zf],[x1,H-.08,zf],[x1,H-.08,d/2-.02],[x0,H-.08,d/2-.02]);
   T.pagar(x0+.04,x1-.04,H+.04,.7,d/2-.05,0x2c2f33);
   if(R()<.8)T.q('d','jemuran',0xffffff,[x0+.15,H+.2,d/2-.02],[x1-.15,H+.2,d/2-.02],[x1-.15,H+1,d/2-.02],[x0+.15,H+1,d/2-.02])}
  for(const k of['l','r'])if(buka[k]&&d>2.4)T.jendela(B,k,-d*.12,H+.9,.6,.75,'jkecil',kus,R()<.4);
  H+=fh}
 for(const u of[x0+.08,x1-.08])T.kotak('d','tembok',cat,u-.06,u+.06,0,H,d/2-.14,d/2-.04,'fblr');
 T.kotak('d','lantai',0xffffff,x0,x1,0,.08,zf,d/2,'t');
 T.q('d','polos',0xffffff,[-.9,fh-.42,d/2-.01],[.9,fh-.42,d/2-.01],[.9,fh+.03,d/2-.01],[-.9,fh+.03,d/2-.01],uvPapan(R()<.5?3:13));
 atap(T,R()<.6?'dak':'pelana',x0,x1,z0,floors>1?d/2-.02:zf,H,pilih(GENTENG),cat,R);
}

/* ---------- masjid kampung: atap tumpang atau kubah, menara dengan toa ---------- */
function masjid(T,cfg,R){
 const{w,d}=cfg,x0=-w/2,x1=w/2,z0=-d/2,H=Math.min(3.4,2.6+w*.08),zf=d/2-Math.min(1,d*.2),B=[x0,x1,z0,zf],cat=R()<.5?0xf6f4ee:0xd8efdc,hijau=0x2f8a5f;
 T.kotak('b','tembok',cat,x0,x1,0,H,z0,zf,'fblr');
 for(const m of'fblr'){const L=m==='f'||m==='b'?w:zf-z0,mid=m==='f'||m==='b'?0:(z0+zf)/2,n=Math.max(1,Math.floor(L/1.4));
  T.plat(B,m,'d','keramik',0x9fc8b0,mid,0,L,.9,.008);
  for(let i=0;i<n;i++){const s=mid-L/2+(i+.5)*L/n;if(m==='f'&&Math.abs(s)<.8)continue;T.plat(B,m,'d','lengkung',0xffffff,s,.95,Math.min(.85,L/n-.3),1.45,.02)}}
 T.plat(B,'f','d','lengkung',0xffffff,0,0,1.4,2.3,.024);
 /* serambi bertiang */
 T.kotak('d','lantai',0xffffff,x0,x1,0,.14,zf,d/2,'flrt');
 const nk=Math.max(2,Math.floor(w/1.6));for(let i=0;i<=nk;i++){const u=x0+.12+i*(w-.24)/nk;T.kotak('b','keramik',0xffffff,u-.09,u+.09,.14,H-.45,d/2-.2,d/2-.04,'fblr')}
 T.atapTeras('genteng',hijau,x0,x1,zf,d/2+.3,H-.1,H-.42);
 T.q('d','polos',0xffffff,[-.9,H-.95,zf+.05],[.9,H-.95,zf+.05],[.9,H-.5,zf+.05],[-.9,H-.5,zf+.05],uvPapan(25));
 atap(T,'limas',x0,x1,z0,zf,H,hijau,cat,R);
 const mz=(z0+zf)/2,r=Math.min(w,zf-z0)*.24,y=H+Math.min(1.35,Math.min(w,zf-z0)*.3)*.72;
 T.kotak('b','tembok',cat,-r,r,y-.35,y+.35,mz-r,mz+r,'fblr');
 for(const m of'fblr')T.plat([-r,r,mz-r,mz+r],m,'d','ventilasi',hijau,m==='f'||m==='b'?0:mz,y-.15,r*1.4,.38,.014);
 /* kubah aluminium */
 const cincin=[[1.05,0],[1.12,.35],[.95,.72],[.55,1.02],[.12,1.22],[0,1.45]],P=(i,a)=>[Math.sin(a)*r*cincin[i][0],y+.35+r*cincin[i][1],mz+Math.cos(a)*r*cincin[i][0]];
 for(let i=0;i<5;i++)for(let k=0;k<10;k++){const a=k*.6283,b=a+.6283;T.q('b','polos',k&1?0xd8e0e4:0xc4d0d6,P(i,a),P(i,b),P(i+1,b),P(i+1,a))}
 T.kotak('d','polos',0xd9b95a,-.03,.03,y+.35+r*1.45,y+.35+r*1.45+.5,mz-.03,mz+.03,'fblr');
 /* menara */
 const mx=x0+.45,mzz=zf-.45,hm=H+2.6;
 T.kotak('b','tembok',cat,mx-.3,mx+.3,H-.2,hm,mzz-.3,mzz+.3,'fblr');
 T.kotak('d','polos',hijau,mx-.4,mx+.4,hm,hm+.12,mzz-.4,mzz+.4,'fblrt');
 for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=mx+a*.42,Z=mzz+b*.42;T.kotak('d','polos',0xb9bcbc,X-.12,X+.12,hm-.42,hm-.2,Z-.12,Z+.12,'fblrt')}
 for(let k=0;k<4;k++){const a=k*1.5708+.785,b=a+1.5708,c=(t,s)=>[mx+Math.sin(t)*s,hm+.12,mzz+Math.cos(t)*s];T.tri('b','polos',hijau,c(a,.46),c(b,.46),[mx,hm+.95,mzz])}
}

/* ---------- sekolah, puskesmas, kantor ---------- */
function umum(T,cfg,R,jenis){
 const{w,d,floors}=cfg,x0=-w/2,x1=w/2,z0=-d/2,fh=cfg.fh+.1,pilih=a=>a[R()*a.length|0],buka=cfg.buka;
 const cat=jenis==='puskesmas'?0xf6f6f0:jenis==='sekolah'?pilih([0xf6f2e8,0xf1e4c3,0xbcd8f0]):0xf1e4c3,aksen=jenis==='puskesmas'?0x2f9a68:jenis==='sekolah'?0xa84a34:0x8a5a34;
 const zf=d/2-Math.min(.8,d*.18),B=[x0,x1,z0,zf],sisi='lr'.split('').filter(k=>buka[k]).join('')+'b',n=Math.max(1,Math.floor(w/1.45)),bw=w/n;
 let H=0;
 for(let f=0;f<floors;f++){
  T.kotak('b','tembok',cat,x0,x1,H,H+fh,z0,zf,'f'+sisi);
  T.plat(B,'f','d','polos',aksen,0,H,w,.7,.008);
  for(let i=0;i<n;i++){const u=x0+(i+.5)*bw;if(f===0&&i===(n>>1))T.plat(B,'f','d','pintu',aksen,u,.08,Math.min(.95,bw-.3),1.85,.02);else T.jendela(B,'f',u,H+.82,Math.min(1.05,bw-.3),1.05,'jendela',aksen,R()<.4)}
  if(f){T.kotak('d','polos',0xd8d4ca,x0,x1,H-.1,H+.04,zf,d/2-.04,'flrt');T.q('d','polos',0x8a857a,[x0,H-.1,zf],[x1,H-.1,zf],[x1,H-.1,d/2-.04],[x0,H-.1,d/2-.04]);T.pagar(x0+.04,x1-.04,H+.04,.65,d/2-.07,aksen)}
  for(const k of['l','r'])if(buka[k])for(const u of[-d*.22,d*.12])T.jendela(B,k,u,H+.85,.7,.95,'nako',aksen,R()<.3);
  H+=fh}
 for(let i=0;i<=n;i++){const u=x0+.08+i*(w-.16)/n;T.kotak('d','polos',0xf6f4ee,u-.07,u+.07,0,H,d/2-.18,d/2-.04,'fblr')}
 T.kotak('d','lantai',0xffffff,x0,x1,0,.1,zf,d/2,'flrt');
 atap(T,jenis==='puskesmas'?'limas':'pelana',x0,x1,z0,d/2-.1,H,jenis==='puskesmas'?0x2f8a5f:pilih(GENTENG),cat,R);
 const sw=Math.min(2.8,w-.2),y=floors>1?fh-.55:H-.55;
 T.q('d','polos',0xffffff,[-sw/2,y,d/2],[sw/2,y,d/2],[sw/2,y+sw*.22,d/2],[-sw/2,y+sw*.22,d/2],uvPapan(jenis==='puskesmas'?21:jenis==='sekolah'?22:24));
 if(jenis!=='puskesmas'){const u=x0+.35;T.kotak('d','polos',0xc8ccd0,u-.03,u+.03,0,H+1.6,d/2+.01,d/2+.07,'fblr');
  for(const k of[0,.005])T.q('d','bendera',0xffffff,k?[u+.85,H+1.05,d/2+.04-k]:[u+.03,H+1.05,d/2+.04],k?[u+.03,H+1.05,d/2+.04-k]:[u+.85,H+1.05,d/2+.04],k?[u+.03,H+1.6,d/2+.04-k]:[u+.85,H+1.6,d/2+.04],k?[u+.85,H+1.6,d/2+.04-k]:[u+.03,H+1.6,d/2+.04])}
 else{T.plat(B,'f','d','polos',0xd9342b,x1-.55,H-.95,.18,.62,.03);T.plat(B,'f','d','polos',0xd9342b,x1-.55,H-.73,.62,.18,.031)}
}

BAN.tulis=function(E,cfg){
 const R=rng((cfg.seed||1)*31+7),T=alat(E,R),t=cfg.type;
 if(t==='masjid')masjid(T,cfg,R);
 else if(t==='sekolah'||t==='puskesmas'||t==='kantor')umum(T,cfg,R,t);
 else if(t==='ruko'||t==='warung'||t==='minimarket'||t==='bank'||t==='usaha')usahaDepan(T,cfg,R,t);
 else if(t==='kosan')kosan(T,cfg,R);
 else rumah(T,cfg,R)};

/* ---------- padatkan kampung ----------
   lot: [{x,z,a,w,d}] dari denah map. jalan(x,z)/larang(x,z): sel yang tidak boleh dibangun; bulat: [x,z,r] dikosongkan.
   Hasil: lot denah yang dilebarkan sampai dempet + lot baru di lahan kosong. Jalan tidak pernah disentuh. */
BAN.padatkan=function(lot,jalan,larang,kotakLarang=[],bulat=[]){
 const L=.25,X0=-114,Z0=-122,NX=912,NZ=952,G=new Uint8Array(NX*NZ);
 for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+i*L,z=Z0+j*L;if(jalan(x,z))G[j*NX+i]=1;else if(larang(x,z))G[j*NX+i]=2}
 const sel=(x,z)=>{const i=Math.round((x-X0)/L),j=Math.round((z-Z0)/L);return i<0||j<0||i>=NX||j>=NZ?2:G[j*NX+i]};
 for(const[x,z,r]of bulat)for(let j=Math.max(0,Math.ceil((z-r-Z0)/L));j<=Math.min(NZ-1,Math.floor((z+r-Z0)/L));j++)for(let i=Math.max(0,Math.ceil((x-r-X0)/L));i<=Math.min(NX-1,Math.floor((x+r-X0)/L));i++){
  const dx=X0+i*L-x,dz=Z0+j*L-z;if(dx*dx+dz*dz<r*r&&!G[j*NX+i])G[j*NX+i]=2}
 const tandai=(b,v)=>{const c=Math.cos(b.a),s=Math.sin(b.a),rx=Math.abs(c)*b.w/2+Math.abs(s)*b.d/2,rz=Math.abs(s)*b.w/2+Math.abs(c)*b.d/2;
  for(let j=Math.max(0,Math.ceil((b.z-rz-Z0)/L));j<=Math.min(NZ-1,Math.floor((b.z+rz-Z0)/L));j++)for(let i=Math.max(0,Math.ceil((b.x-rx-X0)/L));i<=Math.min(NX-1,Math.floor((b.x+rx-X0)/L));i++){
   const dx=X0+i*L-b.x,dz=Z0+j*L-b.z;if(Math.abs(dx*c-dz*s)<=b.w/2&&Math.abs(dx*s+dz*c)<=b.d/2)G[j*NX+i]=v}};
 /* u ke kanan, v ke depan, relatif ke bangunan b */
 const dunia=(b,u,v)=>[b.x+u*Math.cos(b.a)+v*Math.sin(b.a),b.z-u*Math.sin(b.a)+v*Math.cos(b.a)];
 /* dipanggil jutaan kali saat mengisi: tanpa alokasi, sudut dan tengah dicek lebih dulu supaya cepat gagal */
 const kosong=(b,u0,u1,v0,v1)=>{const c=Math.cos(b.a)/L,s=Math.sin(b.a)/L,ox=(b.x-X0)/L+.5,oz=(b.z-Z0)/L+.5;
  const isi=(u,v)=>{const i=Math.floor(ox+u*c+v*s),j=Math.floor(oz-u*s+v*c);return i<0||j<0||i>=NX||j>=NZ||G[j*NX+i]!==0};
  if(isi(u0,v0)||isi(u1,v1)||isi(u0,v1)||isi(u1,v0)||isi((u0+u1)/2,(v0+v1)/2))return false;
  const nu=Math.max(1,Math.ceil((u1-u0)/.24)),nv=Math.max(1,Math.ceil((v1-v0)/.24));
  for(let i=0;i<=nu;i++){const u=u0+(u1-u0)*i/nu;for(let j=0;j<=nv;j++)if(isi(u,v0+(v1-v0)*j/nv))return false}return true};
 for(const k of kotakLarang)tandai(k,2);
 for(const b of lot)tandai(b,3);
 /* lebarkan tiap lot per sisi sampai menempel tetangga atau batas jalan */
 const lebarkan=(b,maks,pj)=>{const g=[0,0,0,0];
  for(let putaran=0;putaran<12;putaran++){let ada=false;
   for(let k=0;k<4;k++){const sisi=k<2;if(g[k]>=maks||(sisi?b.w:b.d)+.25>pj)continue;
    const h=sisi?b.d/2-.14:b.w/2-.14,e=(sisi?b.w:b.d)/2,a=e+.06,z=e+.27;
    const ok=k===0?kosong(b,a,z,-h,h):k===1?kosong(b,-z,-a,-h,h):k===2?kosong(b,-h,h,-z,-a):kosong(b,-h,h,a,z);
    if(!ok)continue;
    const du=k===0?.125:k===1?-.125:0,dv=k===2?-.125:k===3?.125:0,[x,z2]=dunia(b,du,dv);b.x=x;b.z=z2;if(sisi)b.w+=.25;else b.d+=.25;g[k]+=.25;ada=true;tandai(b,3)}
   if(!ada)break}};
 for(const b of lot)lebarkan(b,2,6.2);
 /* isi lahan kosong: ukuran besar dulu, arah mengikuti lot denah terdekat */
 const petak=new Map();for(const b of lot){const k=Math.floor(b.x/12)+','+Math.floor(b.z/12);(petak.get(k)||petak.set(k,[]).get(k)).push(b)}
 const arah=(x,z)=>{let h=0,u=1e9;const I=Math.floor(x/12),J=Math.floor(z/12);for(let i=I-1;i<=I+1;i++)for(let j=J-1;j<=J+1;j++)for(const b of petak.get(i+','+j)||[]){const q=Math.hypot(b.x-x,b.z-z);if(q<u){u=q;h=b.a}}return h};
 const baru=[],R=rng(2027);
 for(const[w,d]of[[3.4,4.2],[3,3.4],[2.4,3],[2,2.4],[1.6,1.8],[1.25,1.4]])
  for(let j=2;j<NZ;j+=2)for(let i=2;i<NX;i+=2){if(G[j*NX+i])continue;
   const x=X0+i*L,z=Z0+j*L,a=arah(x,z),c=Math.cos(a),s=Math.sin(a),w2=w*(.92+R()*.16),d2=d*(.92+R()*.16);
   for(const[pu,pv]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const u=pu*(w2/2-.15),v=pv*(d2/2-.15),b={x:x+u*c+v*s,z:z-u*s+v*c,a,w:w2,d:d2,baru:true};
    if(kosong(b,-w2/2+.1,w2/2-.1,-d2/2+.1,d2/2-.1)){tandai(b,3);baru.push(b);break}}}
 for(const b of baru)lebarkan(b,1,5);
 /* hadapkan lot baru ke jalan terdekat yang tidak terhalang */
 const jarakJalan=(b,k)=>{const t=b.a+k*1.5708,h=(k%2?b.w:b.d)/2;for(let r=.2;r<9;r+=.25){const v=sel(b.x+Math.sin(t)*(h+r),b.z+Math.cos(t)*(h+r));if(v===1)return r;if(v===3)return 20+9-r}return 15};
 for(const b of baru){let best=0,u=1e9;for(let k=0;k<4;k++){const q=jarakJalan(b,k);if(q<u){u=q;best=k}}b.a+=best*1.5708;if(best%2)[b.w,b.d]=[b.d,b.w]}
 const semua=lot.concat(baru);
 /* sisi yang menempel tetangga tidak perlu jendela */
 for(const b of semua){const cek=(u,v)=>{const[x,z]=dunia(b,u,v),q=sel(x,z);return q!==3};
  b.buka={l:cek(-b.w/2-.35,0),r:cek(b.w/2+.35,0),b:cek(0,-b.d/2-.35)}}
 return semua};
if(typeof window!=='undefined')window.BAN=BAN; else if(typeof module!=='undefined')module.exports=BAN;
})();
