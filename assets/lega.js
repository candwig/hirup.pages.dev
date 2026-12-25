// Skutik Maxi Lega - aset original. Depan = +X, satuan meter.
import * as THREE from 'three';

export const config = {"id": "lega", "name": "Skutik Maxi Lega", "color": "#3b4350", "accent": "#b98a3e", "seat": "#151518", "base": 1.38, "wheel": 0.29, "tire": 0.08, "width": 0.48, "hy": 0.9, "sy": 0.68, "over": 0.28, "screen": 0.2, "lampZ": [-0.11, 0.11], "lampR": 0.05, "head": [0.48999999999999994, 0.9], "bar": [0.4099999999999999, 1.07], "floor": [[-0.2, 0.24], [0.4699999999999999, 0.24], [0.5499999999999999, 0.36], [0.4099999999999999, 0.32], [-0.16, 0.33]], "belly": [[-0.22, 0.17], [0.3899999999999999, 0.17], [0.48999999999999994, 0.26], [-0.18, 0.27]], "shield": [[0.3499999999999999, 0.27], [0.57, 0.32], [0.76, 0.7], [0.6799999999999999, 0.9400000000000001], [0.4699999999999999, 1.02], [0.33999999999999997, 0.86]], "rear": [[-0.24, 0.24], [-0.02, 0.44], [-0.1, 0.7000000000000001], [-0.61, 0.75], [-0.97, 0.78], [-0.89, 0.55], [-0.5299999999999999, 0.6499999999999999], [-0.44, 0.27]], "seatPts": [[-0.1, 0.66], [-0.18, 0.76], [-0.4, 0.75], [-0.6199999999999999, 0.81], [-0.83, 0.81], [-0.85, 0.7200000000000001], [-0.69, 0.68]], "stripe": [[-0.3, 0.42], [-0.2, 0.52], [-0.6699999999999999, 0.6200000000000001], [-0.84, 0.7100000000000001], [-0.59, 0.54]], "tail": [-0.9299999999999999, 0.64], "rearY": 0.5800000000000001, "cowl": [1, 0.8, 1.5], "lampOnBar": false, "spokes": 6, "lampAt": [0.725, 0.73]};

function buildScooter(THREE, c) {
  const root = new THREE.Group(); root.name = c.id;
  const M = (color, o={}) => new THREE.MeshStandardMaterial({color, roughness:.45, metalness:.15, ...o});
  const paint = M(c.color,{roughness:.25,metalness:.35}), accent = M(c.accent,{roughness:.35,metalness:.3}),
    black = M(0x17181b,{roughness:.7}), tire = M(0x101010,{roughness:.95}),
    chrome = M(0xc9ced4,{metalness:.9,roughness:.2}), seatM = M(c.seat,{roughness:.85}),
    lamp = M(0xffffff,{emissive:0xfff4d0,emissiveIntensity:.7}), red = M(0xd01822,{emissive:0x80000a}),
    amber = M(0xff9a1a,{emissive:0x804000}), glass = M(0x8fb7c9,{transparent:true,opacity:.4,roughness:.05});
  const add = (geo, mat, x=0,y=0,z=0, parent=root) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x,y,z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  // panel: profil samping halus, ditebalkan ke sumbu Z
  const panel = (pts, width, mat, parent=root, z=0) => {
    const s = new THREE.Shape(); const v = pts.map(p => new THREE.Vector2(p[0],p[1]));
    const mid = (a,b) => a.clone().add(b).multiplyScalar(.5);
    const start = mid(v[v.length-1], v[0]); s.moveTo(start.x,start.y);
    v.forEach((p,i) => { const n = v[(i+1)%v.length], a = mid(i? v[i-1]:v[v.length-1], p), b = mid(p,n);
      const q = p.clone().lerp(a,.4), r = p.clone().lerp(b,.4);
      s.lineTo(q.x,q.y); s.quadraticCurveTo(p.x,p.y,r.x,r.y); });
    const bev = Math.min(.04, width*.25);
    const g = new THREE.ExtrudeGeometry(s,{depth:width-2*bev, bevelThickness:bev, bevelSize:bev*.7, bevelOffset:-bev*.7, bevelSegments:4, curveSegments:12});
    g.translate(0,0,-(width-2*bev)/2);
    return add(g, mat, 0,0,z, parent);
  };
  const tube = (a,b,r,mat,parent=root) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
    const m = add(new THREE.CylinderGeometry(r,r,d.length(),14), mat, 0,0,0, parent);
    m.position.copy(A).add(B).multiplyScalar(.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), d.normalize()); return m; };
  const R = c.wheel, T = c.tire, FX = c.base/2, RX = -c.base/2;
  const wheel = (name, x, parent, ox=0, oy=0) => {
    const w = new THREE.Group(); w.name = name; w.position.set(x-ox, R-oy, 0); parent.add(w);
    add(new THREE.TorusGeometry(R-T, T, 18, 48), tire, 0,0,0, w);
    add(new THREE.TorusGeometry(R-T*1.9, .018, 10, 48), chrome, 0,0,0, w);
    for (let i=0;i<c.spokes;i++){ const a=i/c.spokes*Math.PI*2;
      tube([0,0,0],[Math.cos(a)*(R-T*1.9), Math.sin(a)*(R-T*1.9),0], .014, black, w); }
    add(new THREE.CylinderGeometry(.05,.05,.13,20), chrome, 0,0,0, w).rotation.x = Math.PI/2;
    add(new THREE.CylinderGeometry(R*.38,R*.38,.012,32), chrome, 0,0,.05, w).rotation.x = Math.PI/2;
  };
  // kemudi: pivot di leher stang, rotation.y untuk belok
  const ox = c.head[0], oy = c.head[1];
  const steer = new THREE.Group(); steer.name = 'steering'; steer.position.set(ox,oy,0); root.add(steer);
  const L = (x,y,z=0) => [x-ox, y-oy, z];
  wheel('wheelFront', FX, steer, ox, oy); wheel('wheelRear', RX, root);
  for (const z of [-.085,.085]) { tube(L(FX,R,z), L(ox+.02,oy-.1,z), .026, chrome, steer); tube(L(FX,R,z), L(FX-.07,R+.22,z), .037, black, steer); }
  const fender = add(new THREE.TorusGeometry(R+.035, .03, 8, 32, Math.PI*.62), paint, ...L(FX,R), steer);
  fender.rotation.z = Math.PI*.2; fender.scale.z = 3;
  const bar = c.bar;
  tube(L(ox,oy-.1), L(bar[0],bar[1]), .04, black, steer);
  for (const s of [-1,1]) {
    tube(L(bar[0],bar[1]), L(bar[0]-.06,bar[1]+.02,s*.33), .02, black, steer);
    tube(L(bar[0]-.045,bar[1]+.015,s*.24), L(bar[0]-.065,bar[1]+.022,s*.36), .03, tire, steer);
    tube(L(bar[0]-.02,bar[1]+.02,s*.2), L(bar[0]-.03,bar[1]+.19,s*.3), .009, black, steer);
    const mir = add(new THREE.SphereGeometry(.06,20,14), black, ...L(bar[0]-.03,bar[1]+.21,s*.32), steer); mir.scale.set(.5,.75,1.25);
  }
  const cowl = add(new THREE.SphereGeometry(.12,28,18), paint, ...L(bar[0]+.01,bar[1]), steer); cowl.scale.set(...c.cowl);
  // lampu
  for (const z of c.lampZ) { const h = add(new THREE.SphereGeometry(c.lampR,24,16), lamp, ...(c.lampOnBar ? L(bar[0]+.01+.12*c.cowl[0]*.9, bar[1], z) : [c.lampAt[0], c.lampAt[1], z]), c.lampOnBar ? steer : root); h.scale.x = .55; }
  if (c.screen) { const g = panel([[0,0],[.05,0],[-.08,c.screen],[-.12,c.screen]], .34, glass, steer); g.position.set(bar[0]+.07-ox, bar[1]+.04-oy, 0); }
  // bodi
  panel(c.shield, c.width*.82, paint);
  panel(c.rear, c.width, paint);
  panel(c.floor, c.width*.9, black);
  panel(c.belly, c.width*.7, accent);
  panel(c.seatPts, c.width*.72, seatM);
  for (const s of [-1,1]) panel(c.stripe, .012, accent, root, s*(c.width/2+.004));
  // mesin, CVT, suspensi, knalpot
  panel([[RX-.1,R+.09],[RX+.42,R+.12],[RX+.46,R-.07],[RX-.06,R-.09]], .12, black, root, -.13);
  tube([RX,R,.13],[RX+.17,c.rearY,.13], .028, chrome);
  tube([RX+.04,R+.08,.13],[RX+.13,c.rearY-.09,.13], .043, accent);
  tube([RX+.35,R-.06,.1],[RX+.1,R-.02,.17], .025, black);
  tube([RX+.12,R-.02,.18],[RX-.22,R+.1,.19], .062, chrome);
  tube([RX-.22,R+.1,.19],[RX-.25,R+.112,.19], .045, black);
  // buntut
  const tx = c.tail[0], ty = c.tail[1];
  add(new THREE.BoxGeometry(.045,.07,c.width*.55), red, tx,ty,0);
  for (const s of [-1,1]) add(new THREE.SphereGeometry(.03,12,10), amber, tx+.05,ty-.015,s*c.width*.42);
  tube([tx+.08,ty-.05,0],[tx-.05,ty-.2,0], .02, black);
  add(new THREE.BoxGeometry(.015,.11,.22), black, tx-.06,ty-.23,0);
  if (c.rack) for (const s of [-1,1]) { tube([tx+.3,ty+.1,s*.14],[tx-.08,ty+.1,s*.14], .016, chrome); tube([tx-.08,ty+.1,s*.14],[tx-.08,ty+.1,0], .016, chrome); }
  if (c.guard) { for (const s of [-1,1]) tube([.24,.34,s*(c.width/2+.02)],[c.head[0]+.04,.7,s*(c.width/2-.02)], .022, black);
    for (const s of [-1,1]) add(new THREE.SphereGeometry(.035,14,10), lamp, c.head[0]+.13,.68,s*.17); }
  return root;
}

export function createVehicle(color) {
  return buildScooter(THREE, { ...config, color: color ?? config.color });
}
