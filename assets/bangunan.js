/* Bandung Building Generator (port dari assets/Bangunan/bandung_3d_building_generator.html) ke emitter geometri gabungan.
   Tidak membuat Mesh: memanggil K(warna, w, h, d, x, y, z, jn) untuk kotak dan Q(jn, warna, titik) untuk bidang.
   Koordinat lokal: lantai y=0, fasad menghadap +Z, pusat x=0/z=0. jn: 't' dinding/kayu, 'g' atap, 'm' kaca. */
(function(){
const BAN={};
function rng(a){return function(){let t=(a+=0x6d2b79f5);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
BAN.rng=rng;
const PAL={mint:[0x9eb5ad,0xb7c7bf,0x7f8c86,0x9c563c],cream:[0xd6d0c0,0xc9c1af,0x8f897d,0x995339],ochre:[0xcfc09e,0xbfa984,0x877961,0x8f4d35],
 teal:[0x7fa1a3,0xa3b8b9,0x5f7375,0x9a543c],terracotta:[0xc29988,0xd1b5a7,0x87695c,0x8a4832],gray:[0xa8ada9,0xbdc2be,0x6f7571,0x7d4b3a]};
const PK=Object.keys(PAL);
const C={wood:0x7c5a40,woodDark:0x523927,glass:0x2b414d,concrete:0x8e8c84,stone:0x9c998f,metal:0x3b4042,roster:0xd4cfc0,dome:0x628a74,teal:0x4b8783,red:0xb84a42,
 ac:0xd8d5cc,toren:0xc26e3a,pot:0x9a5b42,leaf:0x52734d,brass:0xb68d52,bulb:0xffe9b5,zinc:0x8d9598,woodLight:0x9a754f};
BAN.C=C;
BAN.tipeCfg={
 rumah:{f:1,minW:3.5,maxW:9,minD:4,maxD:8.5,minF:1,maxF:2,roof:'gable',pal:'cream'},
 ruko:{f:2,minW:3.5,maxW:7.5,minD:5,maxD:11,minF:2,maxF:4,roof:'flat',pal:'gray'},
 warung:{f:1,minW:3,maxW:6.5,minD:4,maxD:6.5,minF:1,maxF:2,roof:'zinc',pal:'ochre'},
 usaha:{f:1,minW:4.5,maxW:10,minD:5,maxD:9.5,minF:1,maxF:2,roof:'flat',pal:'gray'},
 sekolah:{f:2,minW:8.5,maxW:18,minD:5.5,maxD:9.5,minF:1,maxF:3,roof:'gable',pal:'terracotta'},
 masjid:{f:1,minW:6,maxW:12,minD:6,maxD:12,minF:1,maxF:2,roof:'limas',pal:'mint'},
 puskesmas:{f:2,minW:7.5,maxW:14,minD:5.5,maxD:9,minF:1,maxF:3,roof:'flat',pal:'mint'},
 kosan:{f:2,minW:4.5,maxW:11,minD:6.5,maxD:14,minF:2,maxF:4,roof:'flat',pal:'cream'},
 posronda:{f:1,minW:3,maxW:5.5,minD:3.5,maxD:5.5,minF:1,maxF:1,roof:'limas',pal:'ochre'},
 minimarket:{f:1,minW:6,maxW:12,minD:5.5,maxD:10.5,minF:1,maxF:2,roof:'flat',pal:'teal'}};
const T=BAN.tipeCfg;
let RG=false; /* mode ringan untuk lot peta: detail kecil dilewati */
/* tipe bangunan dari tag map (POI / toko / lahan) */
BAN.dariTag=function(tag,nama){
 nama=(nama||'').toLowerCase();
 if(tag==='masjid')return 'masjid';
 if(tag==='puskesmas'||tag==='klinik')return 'puskesmas';
 if(tag==='sekolah'||tag==='madrasah')return 'sekolah';
 if(tag==='toko')return /alfamart|indomaret|aprilmart|miksu|minimarket|mart/.test(nama)?'minimarket':(/warung|warteg|kopi|kedai/.test(nama)?'warung':'minimarket');
 if(tag==='bank'||tag==='atm')return 'ruko';
 if(tag==='kantor')return 'usaha';
 return 'rumah'};
BAN.tipeToko=function(nama){nama=(nama||'').toLowerCase();
 if(/warteg|warung|kopi|kedai/.test(nama))return 'warung';
 if(/aprilmart|miksu|mart/.test(nama))return 'minimarket';
 if(/percetakan|bengkel|laundry/.test(nama))return 'usaha';
 return 'ruko'};

/* daruratkan warna sedikit sesuai pelapukan */
function pudar(c,k){const r=Math.max(0,Math.min(255,((c>>16)&255)*(1-k))),g=Math.max(0,Math.min(255,((c>>8)&255)*(1-k))),b=Math.max(0,Math.min(255,(c&255)*(1-k)));return (Math.round(r)<<16)|(Math.round(g)<<8)|Math.round(b)}

function jendela(K,lw,lh,x,y,z,shutter){
 K(C.woodDark,lw+.16,lh+.16,.1,x,y,z);
 K(C.glass,lw,lh,.06,x,y,z+.06,'m');
 K(C.woodDark,.05,lh,.08,x,y,z+.08);
 K(C.stone,lw+.24,.08,.18,x,y-lh/2-.08,z+.05);
 if(shutter){K(C.wood,lw*.42,lh-.06,.05,x-lw*.72,y,z+.08);K(C.wood,lw*.42,lh-.06,.05,x+lw*.72,y,z+.08)}
}
function roster(K,x,y,z){K(C.roster,.78,.56,.1,x,y,z);for(let r=0;r<2;r++)for(let c=0;c<3;c++)K(0x6f6a62,.16,.16,.06,x-.26+c*.26,y-.14+r*.28,z+.07)}
function meter(K,x,y,z){K(C.stone,.26,.36,.14,x,y,z);K(C.glass,.18,.14,.03,x,y+.06,z+.07,'m')}
function kandang(K,x,y,z){if(RG){K(C.brass,.28,.05,.28,x,y-.22,z);K(C.woodDark,.22,.3,.22,x,y,z);return}K(C.metal,.02,.34,.02,x,y+.28,z);K(C.brass,.28,.05,.28,x,y-.22,z);K(C.woodDark,.26,.26,.26,x,y-.05,z)}
function pot(K,x,z){K(C.pot,.34,.3,.34,x,.15,z);K(C.leaf,.3,.34,.3,x,.4,z)}
function acU(K,x,y,z){K(C.ac,.68,.46,.28,x,y,z);K(C.metal,.28,.28,.05,x,y,z+.16)}
function kanopi(K,Q,w,zf,lampu){const y=2.52;Q('g',C.zinc,[[-w/2-.15,y+.16,zf+1.05],[w/2+.15,y+.16,zf+1.05],[w/2+.15,y+.34,zf-.05],[-w/2-.15,y+.34,zf-.05]]);
 K(C.woodDark,.1,2.45,.1,-w/2+.1,1.22,zf+.9);K(C.woodDark,.1,2.45,.1,w/2-.1,1.22,zf+.9);if(lampu)K(C.bulb,.14,.12,.14,0,y+.05,zf+.45)}
function tiang(K,x,y,z,h,c){K(c||C.metal,.05,h,.05,x,y+h/2,z)}

const ATAP_TIPE={rumah:['gable','limas','zinc','flat'],ruko:['flat','zinc','gable'],warung:['zinc','gable','limas'],usaha:['flat','zinc','gable'],
 sekolah:['gable','limas'],masjid:['limas'],puskesmas:['flat','gable'],kosan:['flat','zinc','gable'],posronda:['limas','zinc'],minimarket:['flat']};
function tRoof(type,R){const a=ATAP_TIPE[type]||['gable'];return a[Math.floor(R()*a.length)]}
/* kubah segi delapan (pengganti SphereGeometry generator, karena emitter hanya kotak/bidang) */
function kubah(K,Q,r,y,z,c){
 K(c,r*1.7,r*.4,r*1.7,0,y+.06,z);
 const n=8,ring=[[.94,0],[.82,r*.52],[.46,r*.92]];
 for(let i=0;i<ring.length-1;i++){const[s1,h1]=ring[i],[s2,h2]=ring[i+1];
  for(let j=0;j<n;j++){const a1=j/n*6.283,a2=(j+1)/n*6.283;
   const v=[[Math.cos(a1)*r*s1,y+h1,z+Math.sin(a1)*r*s1],[Math.cos(a1)*r*s2,y+h2,z+Math.sin(a1)*r*s2],[Math.cos(a2)*r*s2,y+h2,z+Math.sin(a2)*r*s2],[Math.cos(a2)*r*s1,y+h1,z+Math.sin(a2)*r*s1]];
   Q('t',c,v);Q('t',c,[v[0],v[3],v[2],v[1]])}}
 for(let j=0;j<n;j++){const a1=j/n*6.283,a2=(j+1)/n*6.283;
  const v=[[Math.cos(a1)*r*.42,y+ring[2][1],z+Math.sin(a1)*r*.42],[0,y+r*1.35,z],[Math.cos(a2)*r*.42,y+ring[2][1],z+Math.sin(a2)*r*.42]];
  Q('t',c,v);Q('t',c,[v[0],v[2],v[1]])}
 return y+r*1.35}
function jendelaS(K,x,z,y,lw,lh,side){ // jendela dinding samping (side=±1 ke arah x)
 K(C.woodDark,.1,lh+.16,lw+.16,x,y,z);
 K(C.glass,.06,lh,lw,x+side*.04,y,z,'m');
 if(!RG)K(C.stone,.16,.08,lw+.24,x+side*.03,y-lh/2-.08,z)}
function jendelaB(K,z,y,lw,lh){
 K(C.woodDark,lw+.16,lh+.16,.1,0,y,z);
 K(C.glass,lw,lh,.06,0,y,z+.04,'m');
 K(C.stone,lw+.24,.08,.16,0,y-lh/2-.08,z)}
/* tulis satu bangunan ke emitter K/Q. cfg: type,w,d,floors,roof,palette,seed,kanopi,pagar,ac,pot,toren */
BAN.tulis=function(K,Q,cfg){
 const type=cfg.type,w=cfg.w,d=cfg.d,floors=Math.max(1,cfg.floors||1),fh=cfg.fh||2.65,R=rng(cfg.seed||1);RG=!!cfg.ringkas;
 const pal=PAL[cfg.palette]||PAL[PK[Math.floor(R()*PK.length)]];
 const wear=R()*.4;
 const wallC=pudar(pal[0],wear),wallAlt=pudar(pal[1],wear),trimC=pudar(pal[2],wear*.6),roofC=pudar(pal[3],wear*.5);
 const F=d/2, fz=d*.425-.15, H=.2+floors*fh;
 const props=cfg.props||{kanopi:true,pagar:true,ac:true,pot:true,toren:false};
 const smallW=w<3.2;
 // basis
 K(C.concrete,w+.3,.22,d+.3,0,.11,0);
 K(C.stone,w+.06,.36,d*.9,0,.36,-.05);
 if(type==='masjid'){
  const hd=Math.min(H,4.2), bw=w*.98, bd=d*.72;
  K(wallC,bw,hd,bd,0,.2+hd/2,-d*.12);
  K(trimC,bw+.12,.24,bd+.12,0,.2+hd+.12,-d*.12);
  // serambi/teras depan: 3 lengkungan
  const sw=Math.min(bw,w*.9), sd=d*.24, sz=d*.32;
  K(trimC,sw+.2,.2,sd+.2,0,.2+hd*.86,sz);
  for(const u of[-sw/2+.25,0,sw/2-.25])K(trimC,.28,hd*.86,.28,u,.2+hd*.43,sz+sd/2-.2);
  K(wallC,sw,1.1,.16,0,.78,sz+sd/2-.05);
  K(C.glass,1.05,1.9,.1,0,1.25,sz+sd/2+.04,'m');
  // kubah & menara
  const r=Math.min(1.9,Math.max(1,w*.26));
  const puncakKubah=kubah(K,Q,r,.2+hd+.24,-d*.05,0x2f8a5f);
  K(C.brass,.07,.62,.07,0,puncakKubah+.3,-d*.12);
  const mh=hd+1.7;
  K(pal[1],.72,mh,.72,-w*.46,.2+mh/2,d*.26);
  K(pal[2],.82,.16,.82,-w*.46,.2+mh+.04,d*.26);
  const puncakMenara=kubah(K,Q,.55,.2+mh+.12,d*.26,0x2f8a5f);
  K(C.brass,.06,.42,.06,-w*.46,puncakMenara+.2,d*.26);
  // jendela samping & belakang
  for(const sx of[-1,1])jendelaS(K,sx*(bw/2+.02),-d*.1,.2+hd*.62,.7,1.1,sx);
  jendelaB(K,-d*.12-bd/2-.02,.2+hd*.62,1.1,1.2);
  return;
 }
 // dinding utama
 K(wallC,w,H-.2,d*.85,0,.2+(H-.2)/2,-.15);
 for(const sx of[-1,1])for(const sz of[-1,1])K(trimC,.2,H-.2,.2,sx*(w/2-.02),H/2,sz*(d/2-.12));
 const terbuka=(type==='ruko'||type==='usaha'||type==='minimarket');
 if(terbuka){
  const dw=Math.min(w*.72,3.6), dh=Math.min(2.25,H-.5);
  if(type==='minimarket'){K(C.glass,dw,dh,.1,0,.25+dh/2,fz+.02,'m');K(C.teal,dw*.95,.32,.14,0,dh+.62,fz+.06);K(C.bulb,dw*.82,.12,.16,0,dh+.62,fz+.12)}
  else{K(0x6a7478,dw,dh,.12,0,.25+dh/2,fz+.02);for(let y=.4;y<.25+dh;y+=.3)K(0x4a5357,dw,.05,.14,0,y,fz+.05)}
  K(C.metal,dw+.26,.14,.22,0,.3+dh+.08,fz+.03);
  for(const s of[-1,1])K(C.metal,.14,dh+.1,.22,s*(dw/2+.07),.25+dh/2,fz+.03);
  // papan nama
  if(type==='usaha'){K(C.teal,.9,1.1,.14,-w/2+.45,.9,fz+.06)}
 }
 const butuhPintu=!terbuka;
 if(butuhPintu){
  const dx=smallW?0:-w*.18, dw=Math.min(.9,w*.32);
  K(C.woodDark,dw+.18,2.0,.14,dx,1.15,fz);
  K(C.wood,dw,1.86,.1,dx,1.13,fz+.04);
  K(C.brass,.05,.14,.06,dx+dw*.34,1.1,fz+.08);
  if(!smallW)jendela(K,w*.22,1.52,fz,Math.min(1.2,w*.28),1.15,type==='rumah'||type==='kosan'||type==='warung');
  if(w>=4.5&&!smallW)roster(K,-w*.42,2.05,fz+.03);
  if(type==='warung'){K(0x2b2723,w*.46,.95,.08,w*.2,1.3,fz+.05);K(C.woodLight,w*.52,.1,.4,w*.2,.83,fz+.2);
    for(let j=0;j<4;j++)K([0xd9534f,0xf2b134,0x2c5d9c][j%3],.16,.26,.08,w*.02+j*.14,1.3,fz+.11);
    for(let j=0;j<6;j++)K(j%2?0xf4f1e6:0xc8332b,w*.13,.07,1.05,-w*.32+w*.13*(j+.5),2.15,fz+.55)}
  if(type==='rumah'&&!smallW)kandang(K,0,Math.min(H-.35,2.35),F-.05);
 }
 // lantai atas
 for(let f=1;f<floors;f++){const fy=.2+f*fh;K(C.stone,w+.2,.18,d*.9,0,fy,-.15);
  const cols=Math.max(2,Math.floor(w/2.1));
  for(let c=0;c<cols;c++){const wx=-w*.34+(c/(cols-1))*w*.68;jendela(K,Math.min(1.05,w*.26),1.05,wx,fy+1.42,fz+.02,type==='rumah'||type==='kosan')}
  if(props.pagar&&(type==='ruko'||type==='kosan')){K(C.stone,w+.1,.12,.8,0,fy+.06,fz+.4);K(C.stone,w+.1,.08,.1,0,fy+.88,fz+.78);
   const n=Math.min(RG?6:24,Math.max(3,Math.floor(w*2)));
   for(let b=0;b<=n;b++)K(C.roster,.05,.76,.05,-w*.46+(b/n)*w*.92,fy+.48,fz+.78);
   if(type==='kosan'){K(0x6b8696,.32,.5,.04,-w*.18,fy+.62,fz+.75);K(0xd8d5cc,.28,.44,.04,w*.2,fy+.65,fz+.75)}}
 }
 if(type==='puskesmas'){K(C.red,Math.max(.12,H*.035),H*.12,.08,0,H-.42,fz+.06);K(C.red,H*.11,Math.max(.12,H*.035),.08,0,H-.42,fz+.06);K(C.wood,1.4,.08,.4,0,.64,F+.15)}
 if(type==='sekolah'){tiang(K,-w*.42,0,F+.35,5.0,C.ac);K(C.red,.85,.24,.04,-w*.42+.45,4.9,F+.35);K(0xf4f1e6,.85,.24,.04,-w*.42+.45,4.64,F+.35)}
 if(type==='posronda'){K(C.wood,.9,.08,.42,0,.62,F+.1);K(C.woodDark,.5,.12,.12,w*.3,2.0,-d*.1)}
 if(type!=='posronda')meter(K,w*.44,1.4,fz+.05);
 if(props.kanopi&&type!=='posronda'&&type!=='minimarket')kanopi(K,Q,w,fz,true);
 if(props.ac&&type!=='posronda'&&!smallW)acU(K,-w*.36,Math.min(H-.5,2.1),fz+.14);
 if(props.toren&&type!=='posronda'&&!smallW){K(C.toren,.9,.8,.9,w*.24,H+.5,-d*.3);K(C.metal,.06,.6,.06,w*.24-.3,H+.25,-d*.3);K(C.metal,.06,.6,.06,w*.24+.3,H+.25,-d*.3)}
 if(props.pot&&!smallW){pot(K,-w/2+.3,F+.15);pot(K,w/2-.3,F+.15)}
 // baris jendela depan untuk sekolah & puskesmas
 if((type==='sekolah'||type==='puskesmas')&&!smallW){
  for(let f=0;f<floors;f++){const wy=.2+f*fh+1.5;
   for(let u=-w/2+.75;u<=w/2-.72;u+=1.45){
    if(f===0&&Math.abs(u+w*.18)<.85)continue; // pintu utama
    if(f===0&&type==='puskesmas'&&Math.abs(u)<.8)continue;
    jendela(K,Math.min(.9,w*.2),1.05,u,wy,fz+.02,false)}}}
 // jendela samping & belakang supaya dinding kosong tidak polos (kamera jalan sering melihat sisi ini)
 if(!smallW){for(let f=0;f<floors;f++){const wy=.2+f*fh+1.45;
  for(const sx of[-1,1]){const lw=Math.min(.9,w*.2);
   jendelaS(K,sx*(w/2+.02),-0.15+d*.22,wy,lw,1.05,sx);
   if(d>4.4&&!RG)jendelaS(K,sx*(w/2+.02),-0.15-d*.24,wy,lw,1.05,sx)}
  if(floors===1&&f===0&&!RG)jendelaB(K,-.15-d*.425-.03,wy,Math.min(1.1,w*.3),1.05)}}
 // atap
 const rstyle=cfg.roof||tRoof(type,R);
 const q2=(c,v)=>{Q('g',c,v);Q('g',c,v.length===3?[v[0],v[2],v[1]]:[v[0],v[3],v[2],v[1]])};
 const t2=(c,v)=>{Q('t',c,v);Q('t',c,[v[0],v[2],v[1]])};
 if(rstyle==='flat'){K(trimC,w+.14,.2,d+.14,0,H+.1,0);K(wallAlt,w+.14,.3,.14,0,H+.28,F-.04);K(wallAlt,w+.14,.3,.14,0,H+.28,-F+.04);
  if(floors>2||type==='kosan'||R()>.6){K(C.toren,.7,.7,.7,w*.25,H+.55,-d*.2);K(C.metal,.06,.5,.06,w*.25-.25,H+.25,-d*.2);K(C.metal,.06,.5,.06,w*.25+.25,H+.25,-d*.2)}}
 else if(rstyle==='limas'){const h=Math.min(1.7,Math.max(.9,d*.26)),W=w/2+.25,D=d/2+.25;
  q2(roofC,[[-W,H,D],[0,H+h,0],[W,H,D]]);q2(roofC,[[W,H,D],[0,H+h,0],[W,H,-D]]);q2(roofC,[[W,H,-D],[0,H+h,0],[-W,H,-D]]);q2(roofC,[[-W,H,-D],[0,H+h,0],[-W,H,D]]);
  K(wallC,w+.3,.08,d+.3,0,H-.03,0);K(C.woodDark,.12,.12,.12,0,H+h,0)}
 else if(rstyle==='zinc'){const sH=H+.2;
  q2(C.zinc,[[-w/2-.2,sH+.35,F+.35],[w/2+.2,sH+.35,F+.35],[w/2+.2,sH-.1,-F-.2],[-w/2-.2,sH-.1,-F-.2]]);
  K(C.woodDark,w+.3,.12,.12,0,sH+.38,F+.35);K(C.woodDark,w+.3,.12,.12,0,sH-.05,F+.35)}
 else{const h=Math.min(1.8,Math.max(.9,d*.25)),W=w/2+.2,D=d/2+.15;
  K(wallC,w,.06,d,0,H-.03,-.05);
  q2(roofC,[[-W,H,D],[W,H,D],[W,H+h,0],[-W,H+h,0]]);
  q2(roofC,[[W,H,-D],[-W,H,-D],[-W,H+h,0],[W,H+h,0]]);
  t2(wallC,[[-w/2,H,F-.02],[-w/2,H+h,0],[-w/2,H,-F+.02]]);
  t2(wallC,[[w/2,H,F-.02],[w/2,H,-F+.02],[w/2,H+h,0]]);
  K(C.woodDark,w+.45,.14,.18,0,H+h+.02,0)}
};

/* config dari tipe + seed + saran ukuran. opts.variasi=true: palet, atap, lantai, tinggi acak antar-bangunan */
BAN.config=function(type,seed,wSaran,dSaran,opts){
 opts=opts||{};
 const t=T[type]||T.rumah, r=rng((seed||1)*7919+13), cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const w=cl(wSaran!=null?wSaran:t.minW+(t.maxW-t.minW)*r(),t.minW,t.maxW);
 const d=cl(dSaran!=null?dSaran:t.minD+(t.maxD-t.minD)*r(),t.minD,t.maxD);
 const fl=opts.floors!=null?cl(opts.floors,t.minF,t.maxF):opts.variasi?t.minF+Math.floor(r()*(t.maxF-t.minF+1)):cl(t.f||t.minF,t.minF,t.maxF);
 const atapL=ATAP_TIPE[type]||['gable'];
 const roof=opts.roof||(opts.variasi?atapL[Math.floor(r()*atapL.length)]:t.roof);
 const palette=opts.palette||(opts.variasi?PK[Math.floor(r()*PK.length)]:t.pal||PK[Math.floor(r()*PK.length)]);
 return {type,w:+w.toFixed(2),d:+d.toFixed(2),floors:fl,roof,palette,seed:(seed||1),fh:+(2.45+r()*.5).toFixed(2),ringkas:!!opts.ringkas,
  props:{kanopi:r()>.3,pagar:r()>.35,ac:r()>.4,pot:r()>.25,toren:r()>.55}};
};
if(typeof window!=='undefined')window.BAN=BAN; else if(typeof module!=='undefined')module.exports=BAN;
})();
