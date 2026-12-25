/* Hirup NPC modular. Pakai: const NPC = HirupNPC(THREE); */
function HirupNPC(THREE){
const PI=Math.PI;
/* ---------- geometri dasar ---------- */
function grid(rows){const c=rows[0].length,V=rows.flat(),F=[];
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<c;j++){const a=i*c+j,b=i*c+(j+1)%c;F.push(a,b,b+c,a,b+c,a+c)}
  // pastikan normal menghadap keluar
  const m=[0,1,2].map(k=>V.reduce((s,v)=>s+v[k],0)/V.length);let vol=0;
  for(let i=0;i<F.length;i+=3){const[p,q,r]=[V[F[i]],V[F[i+1]],V[F[i+2]]].map(v=>v.map((x,k)=>x-m[k]));
    vol+=p[0]*(q[1]*r[2]-q[2]*r[1])+p[1]*(q[2]*r[0]-q[0]*r[2])+p[2]*(q[0]*r[1]-q[1]*r[0])}
  if(vol<0)for(let i=0;i<F.length;i+=3){const t=F[i];F[i]=F[i+2];F[i+2]=t}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V.flat(),3));g.setIndex(F);g.computeVertexNormals();return g}
const pw=(x,e)=>Math.sign(x)*Math.abs(x)**e, ring=n=>[...Array(n)].map((_,i)=>i/n*2*PI);
function ell(c,r,e=1,n=18,m=12){return grid([...Array(m)].map((_,i)=>{const a=-PI/2+PI*i/(m-1);return ring(n).map(t=>[
  c[0]+r[0]*pw(Math.cos(a),e)*pw(Math.sin(t),e),c[1]+r[1]*pw(Math.sin(a),e),c[2]+r[2]*pw(Math.cos(a),e)*pw(Math.cos(t),e)])}))}
function loft(R,cx=0,e=1,n=24){const a=R[0],b=R[R.length-1];return grid([[a[0],0,0,a[3]],...R,[b[0],0,0,b[3]]].map(([y,rx,rz,z])=>ring(n).map(t=>[cx+rx*pw(Math.sin(t),e),y,z+rz*pw(Math.cos(t),e)])))}
function tube(P,r,n=8){const V=P.map(p=>new THREE.Vector3(...p));const rows=V.map((q,i)=>{
  const d=V[Math.min(i+1,V.length-1)].clone().sub(V[Math.max(i-1,0)]).normalize();
  const u=d.clone().cross(new THREE.Vector3(...(Math.abs(d.z)<.9?[0,0,1]:[0,1,0]))).normalize(),v=d.clone().cross(u),rad=Array.isArray(r)?r[i]:r;
  return ring(n).map(a=>q.clone().addScaledVector(u,rad*Math.cos(a)).addScaledVector(v,rad*Math.sin(a)).toArray())});
  return grid([Array(n).fill(P[0]),...rows,Array(n).fill(P[P.length-1])])}
function hairCap(c,r,front=.5,back=-.55,side=-.05,n=32,m=14){return grid([...Array(m)].map((_,k)=>ring(n).map(t=>{
  const f=Math.cos(t),low=side+(front-side)*Math.max(f,0)**.6+(back-side)*Math.max(-f,0),a=PI/2+(Math.asin(low)-PI/2)*k/(m-1);
  return[c[0]+Math.cos(a)*Math.sin(t)*r[0],c[1]+Math.sin(a)*r[1],c[2]+Math.cos(a)*Math.cos(t)*r[2]]})))}

/* ---------- rangka ---------- */
const BONES={hips:[null,[0,.9,0]],spine:['hips',[0,1.02,0]],head:['spine',[0,1.46,0]]};
for(const[S,x]of[['L',1],['R',-1]])Object.assign(BONES,{['arm'+S]:['spine',[x*.205,1.37,0]],['fore'+S]:['arm'+S,[x*.245,1.09,0]],['leg'+S]:['hips',[x*.095,.88,0]],['shin'+S]:['leg'+S,[x*.098,.49,0]]});
const both=f=>{f('L',1);f('R',-1)};

/* ---------- modul: add(tulang, warna, geometri) ---------- */
const M={};const mod=(slot,name,fn)=>(M[slot]=M[slot]||{})[name]=fn;
mod('base','kepala',a=>{
  a('spine','skin',loft([[1.43,.05,.05,0],[1.54,.048,.048,.005]]));
  a('head','skin',loft([[1.485,.035,.04,.035],[1.505,.066,.075,.022],[1.54,.092,.095,.01],[1.59,.108,.108,0],[1.65,.112,.115,0],[1.7,.102,.108,-.003],[1.74,.072,.08,-.005],[1.757,.035,.04,-.005]],0,1,32));
  for(const x of[1,-1]){a('head','skin',ell([x*.113,1.595,-.005],[.018,.033,.022]));a('head','skin2',ell([x*.125,1.595,.002],[.008,.018,.011]));
    a('head','#f7f3ee',ell([x*.041,1.615,.099],[.022,.0145,.012]));a('head','#4a2a17',ell([x*.04,1.615,.109],[.0105,.0115,.004]));
    a('head','#0d0806',ell([x*.04,1.615,.1122],[.0055,.006,.002]));a('head','#ffffff',ell([x*.04+.004,1.619,.114],[.0028,.0028,.0012],1,8,6));
    a('head','hair',tube([[x*.017,1.649,.107],[x*.041,1.657,.11],[x*.068,1.649,.098]],[.003,.0048,.0025]));
    a('head','hair',tube([[x*.018,1.628,.11],[x*.041,1.634,.113],[x*.064,1.627,.103]],.0028));
    a('head','skin',ell([x*.01,1.573,.118],[.0095,.008,.01]))}
  a('head','skin',tube([[0,1.627,.104],[0,1.6,.118],[0,1.575,.128]],[.006,.0085,.011]));
  a('head','#984f45',tube([[-.028,1.544,.103],[-.012,1.539,.111],[0,1.541,.112],[.012,1.539,.111],[.028,1.544,.103]],[.002,.0045,.0038,.0045,.002]));
  both((S,x)=>{a('fore'+S,'skin',ell([x*.266,.835,.024],[.022,.043,.032]));
    for(const[dz,l]of[[.022,.052],[.007,.06],[-.008,.056],[-.022,.045]])a('fore'+S,'skin',tube([[x*.268,.815,.024+dz],[x*.268,.815-l*.6,.026+dz],[x*.262,.815-l,.028+dz]],[.0085,.008,.0065]));
    a('fore'+S,'skin',tube([[x*.258,.855,.045],[x*.252,.825,.065],[x*.252,.798,.07]],[.012,.01,.007]))})});

const collar=(a,col)=>{for(const x of[1,-1])a('spine',col,tube([[x*.005,1.425,.098],[x*.055,1.455,.072],[x*.062,1.47,.01],[0,1.47,-.058]],[.008,.015,.013,.012]))};
const buttons=a=>{a('spine','#e9e2d0',tube([[0,1.04,.112],[0,1.1,.106],[0,1.22,.119],[0,1.33,.121],[0,1.4,.101]],.0035));
  for(const[y,z]of[[1.08,.112],[1.16,.116],[1.24,.123],[1.32,.124]])a('spine','#2a2a2a',ell([0,y,z],[.008,.008,.004],1,8,6))};
const torso=(a,long)=>{a('spine','top',loft([[1,.146,.11,0],[1.1,.134,.102,0],[1.22,.156,.115,0],[1.33,.181,.118,0],[1.4,.182,.098,0],[1.44,.115,.075,0],[1.465,.062,.058,0]],0,1,32));
  both((S,x)=>{const u=long?'top':'skin';a('arm'+S,'top',ell([x*.194,1.362,0],[.056,.054,.054]));
    a('arm'+S,'top',tube([[x*.165,1.385,0],[x*.2,1.375,0],[x*.222,1.29,0],[x*.232,1.21,0]],[.035,.05,.048,.045],14));
    a('arm'+S,u,tube([[x*.23,1.22,0],[x*.245,1.09,0]],[.04,.034],14));a('fore'+S,u,ell([x*.245,1.09,0],[.035,.035,.035]));
    a('fore'+S,u,tube([[x*.245,1.09,0],[x*.254,1,.008],[x*.263,.875,.02]],[.035,.035,.024],14))})};
mod('top','kaos',a=>{torso(a);a('spine','trim',ell([.078,1.28,.108],[.042,.045,.012],.3))});
mod('top','kemeja',a=>{torso(a);collar(a,'trim');buttons(a)});
mod('top','kemeja panjang',a=>{torso(a,true);collar(a,'trim');buttons(a)});
mod('top','jaket',a=>{torso(a,true);collar(a,'top');a('spine','#151515',tube([[0,1.02,.114],[0,1.1,.107],[0,1.22,.12],[0,1.33,.122],[0,1.43,.095]],.006));a('spine','trim',loft([[1.19,.158,.119,0],[1.215,.161,.12,0]]))});

const waist=a=>{a('hips','bottom',loft([[.83,.098,.075,0],[.88,.152,.11,0],[.96,.147,.105,0],[1.03,.135,.098,0]]));a('hips','#3a261c',loft([[.99,.15,.112,0],[1.025,.148,.111,0]]))};
const legs=(a,col)=>both((S,x)=>{a('leg'+S,col,tube([[x*.088,.93,0],[x*.095,.84,0],[x*.097,.68,0],[x*.098,.49,0]],[.06,.08,.063,.05],14));
  a('shin'+S,col,ell([x*.098,.49,0],[.05,.05,.05]));a('shin'+S,col,tube([[x*.098,.49,0],[x*.099,.36,-.004],[x*.1,.2,0],[x*.1,.085,0]],[.05,.055,.042,.038],14))});
mod('bottom','celana panjang',a=>{waist(a);legs(a,'bottom')});
mod('bottom','celana pendek',a=>{waist(a);legs(a,'skin');both((S,x)=>a('leg'+S,'bottom',tube([[x*.088,.93,0],[x*.095,.84,0],[x*.097,.68,0],[x*.098,.55,0]],[.066,.088,.072,.063],14)))});
const skirt=(a,stripe)=>{waist(a);a('hips','bottom',loft([[.3,.188,.128,0],[.55,.188,.125,0],[.88,.19,.125,0],[.96,.17,.118,0],[1.02,.14,.1,0]],0,1,36));
  if(stripe)for(const y of[.36,.44,.7])a('hips','#d9b46a',loft([[y,.191,.13,0],[y+.014,.191,.13,0]],0,1,36));legs(a,'skin')};
mod('bottom','rok',a=>skirt(a));mod('bottom','sarung',a=>skirt(a,true));

mod('shoes','sneaker',a=>both((S,x)=>{a('shin'+S,'shoe',loft([[.038,.06,.12,.038],[.065,.06,.115,.035],[.09,.052,.085,.012],[.115,.047,.055,-.004]],x*.1,.85));a('shin'+S,'#d8d3c8',loft([[0,.062,.124,.038],[.012,.066,.129,.038],[.04,.064,.126,.038]],x*.1,.85))}));
mod('shoes','sandal',a=>both((S,x)=>{a('shin'+S,'skin',loft([[.028,.05,.105,.035],[.055,.048,.098,.03],[.095,.04,.05,.004]],x*.1));a('shin'+S,'#3a2a20',loft([[0,.06,.122,.036],[.03,.062,.124,.036]],x*.1,.8));a('shin'+S,'shoe',tube([[x*.1-.052,.042,.055],[x*.1,.078,.085],[x*.1+.052,.042,.055]],.012))}));

const HC=[0,1.638,-.008], cap=(a,back,front=.5,r=[.124,.142,.13],side=-.05)=>a('head','hair',hairCap(HC,r,front,back,side));
mod('hair','pendek',a=>cap(a,-.55));
mod('hair','cepak',a=>cap(a,-.45,.62,[.117,.129,.121],.05));
mod('hair','panjang',a=>{cap(a,-.7);a('head','hair',loft([[1.38,.105,.035,-.095],[1.47,.135,.055,-.085],[1.58,.132,.072,-.062],[1.68,.12,.085,-.045]]));
  for(const x of[1,-1])a('head','hair',tube([[x*.1,1.7,.045],[x*.125,1.6,.035],[x*.12,1.48,.02],[x*.1,1.41,.035]],[.024,.028,.024,.006]))});
mod('hair','ekor',a=>{cap(a,-.7);a('head','hair',tube([[0,1.7,-.12],[0,1.66,-.19],[0,1.55,-.19],[0,1.45,-.16]],[.04,.052,.04,.006],12))});
mod('hair','sanggul',a=>{cap(a,-.6);a('head','hair',ell([0,1.72,-.125],[.06,.055,.055]))});
mod('fringe','poni',a=>{for(let i=0;i<6;i++){const x=-.075+i*.028;a('head','hair',tube([[x-.012,1.745,.065],[x+.008,1.728,.108],[x+.035,1.702,.107]],[.014,.013,.002]))}});

mod('headwear','peci',a=>a('head','#141414',loft([[1.69,.127,.133,-.006],[1.775,.116,.125,-.008],[1.792,.09,.108,-.008]],0,.95,32)));
mod('headwear','topi',a=>{a('head','acc',hairCap([0,1.66,-.006],[.13,.13,.137],.3,-.15,.05));a('head','acc',ell([0,1.7,.14],[.085,.012,.075],.8));a('head','acc',ell([0,1.79,-.006],[.014,.008,.014]))});
mod('headwear','helm',a=>{a('head','acc',hairCap([0,1.648,-.006],[.15,.16,.16],.48,-.55,-.35));a('head','#f2f2f2',tube([[0,1.71,.14],[0,1.79,.085],[0,1.813,0],[0,1.785,-.1],[0,1.71,-.155]],.014));a('head','#26333d',tube([[-.125,1.695,.065],[-.075,1.718,.13],[0,1.725,.148],[.075,1.718,.13],[.125,1.695,.065]],.018))});
mod('headwear','hijab',a=>{a('head','acc',hairCap([0,1.625,-.004],[.14,.162,.145],.55,-.95,-.8,32,20));
  a('head','acc2',tube([...Array(33)].map((_,i)=>{const t=i/32*2*PI;return[.108*Math.sin(t),1.615+.118*Math.cos(t),.095-.012*Math.cos(t)**2]}),.014,10));
  a('spine','acc',loft([[1.2,.19,.135,.012],[1.3,.215,.14,.005],[1.4,.19,.12,0],[1.46,.11,.1,0],[1.51,.085,.09,-.005]],0,1,36))});
mod('glasses','kacamata',a=>{for(const x of[1,-1]){a('head','#222222',tube([...Array(21)].map((_,i)=>{const t=i/20*2*PI;return[x*.043+.03*Math.cos(t),1.617+.023*Math.sin(t),.124]}),.0032,6));a('head','#222222',tube([[x*.072,1.622,.123],[x*.118,1.622,.075],[x*.126,1.61,-.005]],.0032,6))}a('head','#222222',tube([[-.014,1.622,.124],[0,1.628,.128],[.014,1.622,.124]],.0028,6))});
mod('mustache','kumis',a=>{for(const x of[1,-1])a('head','hair',tube([[0,1.56,.118],[x*.022,1.556,.115],[x*.042,1.545,.101]],[.0065,.007,.002]))});
mod('bag','ransel',a=>{a('spine','acc',ell([0,1.22,-.17],[.145,.185,.085],.55,28,18));a('spine','acc2',ell([0,1.16,-.25],[.1,.085,.03],.5));
  for(const x of[1,-1])a('spine','acc2',tube([[x*.08,1.39,-.12],[x*.11,1.45,-.01],[x*.115,1.4,.095],[x*.125,1.28,.122],[x*.14,1.14,.09],[x*.13,1.1,-.09]],.014))});
mod('bag','selempang',a=>{a('spine','acc2',tube([[-.14,1.43,.06],[-.06,1.3,.124],[.06,1.17,.12],[.16,1.02,.09]],.012));a('spine','acc2',tube([[-.14,1.43,.06],[-.11,1.42,-.09],[0,1.22,-.125],[.16,1.02,-.08]],.012));a('hips','acc',ell([.205,.95,.01],[.045,.09,.11],.5))});
mod('overlay','celemek',a=>{a('spine','#e8d9b5',loft([[1,.1,.012,.115],[1.15,.095,.012,.112],[1.22,.08,.01,.125]],0,.4));a('hips','#e8d9b5',loft([[.55,.135,.012,.138],[.8,.13,.014,.132],[1.02,.11,.014,.112]],0,.4));a('hips','#b5523b',ell([0,.8,.148],[.07,.05,.008],.3))});
mod('overlay','handuk',a=>{a('spine','#f1efe8',tube([[-.11,1.22,.128],[-.11,1.37,.125],[-.095,1.465,.035],[0,1.485,-.075],[.095,1.465,.035],[.11,1.37,.125],[.11,1.24,.128]],.024,10))});

/* ---------- acak + aturan ---------- */
const PAL={skin:['#e0ac84','#c98e68','#b0754f','#9d6443','#d9a37c'],hair:['#1c1310','#2b1a12','#3d2618','#111111','#8d8985'],
  cloth:['#d9694f','#e0a21f','#2f6f8f','#4f7a5a','#8a3b32','#7fa6c9','#eee9dc','#6b5ca5','#b84a62','#1f8a4c'],dark:['#2e4057','#23262d','#4a4f3a','#555049','#4a3550','#6d2432','#7b6a4f']};
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function roll(seed){const r=rng(seed),one=(...a)=>a[r()*a.length|0],fem=r()<.5,p={base:'kepala'};
  p.top=one('kaos','kemeja','kemeja panjang','jaket');
  p.bottom=fem?one('celana panjang','rok','celana pendek'):one('celana panjang','celana panjang','celana pendek','sarung');
  p.shoes=one('sneaker','sandal');p.hair=fem?one('panjang','ekor','sanggul','pendek'):one('pendek','cepak');
  if(r()<.6)p.fringe='poni';
  if(r()<.45)p.headwear=fem?one('hijab','hijab','topi','helm'):one('peci','topi','helm');
  if(r()<.25)p.glasses='kacamata';if(!fem&&r()<.3)p.mustache='kumis';
  if(r()<.4)p.bag=one('ransel','selempang');else if(r()<.2)p.overlay=one('celemek','handuk');
  const col={skin:one(...PAL.skin),hair:one(...PAL.hair),top:one(...PAL.cloth),trim:'#f3eee0',bottom:one(...PAL.dark),shoe:one(...PAL.cloth,...PAL.dark),acc:one(...PAL.cloth)};
  col.skin2=shade(col.skin,.85);col.acc2=shade(col.acc,.7);
  return{seed,parts:p,col,h:.92+r()*.12}}
const shade=(h,k)=>'#'+new THREE.Color(h).multiplyScalar(k).getHexString();
function rules(p){p={...p};if(p.headwear){delete p.fringe;if(p.hair==='sanggul'||(p.headwear==='helm'&&p.hair==='ekor'))p.hair='pendek'}
  if(p.headwear==='hijab'){delete p.hair;delete p.bag;p.top='kemeja panjang';if(p.overlay==='handuk')delete p.overlay;if(p.bottom==='celana pendek')p.bottom='rok'}
  if(p.bag)delete p.overlay;return p}

/* ---------- rakit: 1 mesh per tulang, warna di vertex ---------- */
const MAT=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});
const cache=new Map();
function geo(slot,name){const k=slot+name;if(!cache.has(k)){const out=[];M[slot][name]((b,c,g)=>out.push({b,c,g}));cache.set(k,out)}return cache.get(k)}
function createNPC(spec){
  const root=new THREE.Group(),bones={},parts=rules(spec.parts),byBone={};
  for(const[n,[par,pos]]of Object.entries(BONES)){const b=bones[n]=new THREE.Group(),pp=par?BONES[par][1]:[0,0,0];b.position.set(pos[0]-pp[0],pos[1]-pp[1],pos[2]-pp[2]);(par?bones[par]:root).add(b)}
  for(const[slot,name]of Object.entries(parts))if(name)for(const e of geo(slot,name))(byBone[e.b]=byBone[e.b]||[]).push(e);
  for(const[bn,list]of Object.entries(byBone)){const P=[],N=[],C=[],I=[];let o=0;
    for(const{c,g}of list){const col=new THREE.Color(c[0]==='#'?c:spec.col[c]);if(+THREE.REVISION<152)col.convertSRGBToLinear();const p=g.attributes.position.array,n=g.attributes.normal.array;
      for(let i=0;i<p.length;i+=3){P.push(p[i]-BONES[bn][1][0],p[i+1]-BONES[bn][1][1],p[i+2]-BONES[bn][1][2]);N.push(n[i],n[i+1],n[i+2]);C.push(col.r,col.g,col.b)}
      for(const i of g.index.array)I.push(i+o);o+=p.length/3}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);
    bones[bn].add(new THREE.Mesh(g,MAT))}
  root.scale.setScalar(spec.h);root.userData={spec,bones,parts};return root}
function animate(npc,t,walk){const b=npc.userData.bones,sk=['rok','sarung'].includes(npc.userData.parts.bottom)?.2:1;
  if(walk){const w=t*2*PI,s=Math.sin(w),c=Math.cos(w);
    b.legL.rotation.x=-.48*s*sk;b.legR.rotation.x=.48*s*sk;b.shinL.rotation.x=.75*Math.max(0,c)**2*sk;b.shinR.rotation.x=.75*Math.max(0,-c)**2*sk;
    b.armL.rotation.set(.38*s,0,.03);b.armR.rotation.set(-.38*s,0,-.03);b.foreL.rotation.x=-.22-.15*Math.max(0,-s);b.foreR.rotation.x=-.22-.15*Math.max(0,s);b.spine.rotation.set(0,.07*s,0);b.head.rotation.y=-.05*s}
  else{const s=Math.sin(t*2);for(const n of['legL','legR','shinL','shinR'])b[n].rotation.x=0;b.spine.rotation.set(.022*s,0,0);b.head.rotation.set(-.02*s,0,0);
    b.armL.rotation.set(0,0,.03+.025*s);b.armR.rotation.set(0,0,-.03-.025*s);b.foreL.rotation.x=b.foreR.rotation.x=-.08}}

return {roll,rules,createNPC,animate};
}
