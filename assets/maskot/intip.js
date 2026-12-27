// Bubble dan Snip mengintip dari balik tombol, foto, dan video. Tiap .intip punya kanvas kecil sendiri di belakang bendanya.
import * as T from 'three';
const RD=Math.PI/180,tenang=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)};
const kv=document.createElement('canvas'); let gl;
try{gl=new T.WebGLRenderer({canvas:kv,alpha:true,antialias:true,preserveDrawingBuffer:true})}catch(e){document.documentElement.classList.add('tanpa3d');throw e}
const sc=new T.Scene(),cam=new T.OrthographicCamera(0,1,1,0,-3000,3000);
{ // cahaya studio untuk pantulan lembut
  const e=new T.Scene(); e.background=new T.Color('#3a4550'); const k=(x,y,z,w,h,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2})); m.position.set(x,y,z); m.lookAt(0,0,0); e.add(m)};
  k(-5,6,6,6,4,'#eaf4ff',5); k(7,4,-1,4,6,'#ffb066',4); k(0,-6,0,10,10,'#26323a',1); const p=new T.PMREMGenerator(gl); sc.environment=p.fromScene(e,.05).texture; sc.environmentIntensity=1.05;
  const d=(c,i,x,y,z)=>{const l=new T.DirectionalLight(c,i); l.position.set(x,y,z); sc.add(l)}; d('#fff6ee',2.5,-2.5,5,9); d('#ffb26b',1.6,7,4,-2);
}
const mat=(c,r=.42,em=0)=>new T.MeshStandardMaterial({color:c,roughness:r,emissive:c,emissiveIntensity:em});
const CR=mat('#FFF3E2',.5,.5),W={coral:mat('#FF5F3A',.42,.10),cream:CR,kaki:mat('#3B4048',.45),sn_body:mat('#27A3A0',.45,.06),sn_dark:mat('#17666B',.45,.04),sn_wave:mat('#86E8DA',.5,.4),lakban:mat('#FFD64A',.75,.1),tinta:mat('#15181d',.7),sn_layar:new T.MeshStandardMaterial({color:'#0f2b33',roughness:.55,envMapIntensity:.35})};
const buf=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
function badan(d){const g=new T.Group(); for(const k in d){const q=new T.BufferGeometry(),p=new Int16Array(buf(d[k].p)),f=new Float32Array(p.length); for(let i=0;i<p.length;i++)f[i]=p[i]/8000; q.setAttribute('position',new T.BufferAttribute(f,3)); q.setAttribute('normal',new T.BufferAttribute(new Int8Array(buf(d[k].n)),3,true)); q.setIndex(new T.BufferAttribute(d[k].w?new Uint32Array(buf(d[k].i)):new Uint16Array(buf(d[k].i)),1)); g.add(new T.Mesh(q,W[k]))} return g}
const bola=new T.SphereGeometry(1,24,16),pipa=(pts,r)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),24,r,8),CR);
const DEF={b:{H:1.56,sk:1,leg:.78,fz:.375,ex:.34,ey:.27,hw:.34,fw:.36,kr:.052,sp:[.135,.095,.215],E:{open:[.14,.175,.05,.042,.08],wide:[.195,.24,.07,.09,-.02]}},
           s:{H:1.86,sk:.88,leg:.78,fz:.37,ex:.46,ey:.30,hw:.52,fw:.52,kr:.058,sp:[.145,.095,.225],E:{open:[.13,.175,.075,.05,0],wide:[.17,.215,.07,.095,0]}}};
class Tokoh{
  constructor(k){const o=this,d=o.d=DEF[k]; o.k=k; o.root=new T.Group(); o.body=badan(TOKOH[k==='b'?'bubble':'snip']); o.root.add(o.body); sc.add(o.root);
    [o.eL,o.eR,o.mo]=[0,0,0].map(()=>{const m=new T.Mesh(bola,CR); o.body.add(m); return m}); o.hp=new T.Group(); o.body.add(o.hp);
    const n=[0,1,2,3,4,5,6]; for(const s of[-1,1])o.hp.add(pipa(n.map(w=>k==='b'?[s*.34-.15*Math.cos(w*Math.PI/6),.20+.15*Math.sin(w*Math.PI/6),0]:[s*.46-.16*Math.cos(w*Math.PI/6),.24+.17*Math.sin(w*Math.PI/6),0]),.04));
    if(k==='b')o.hp.add(pipa(n.map(w=>[-.12*Math.cos(w*Math.PI/6),.12-.10*Math.sin(w*Math.PI/6),0]),.034)); else{const m=new T.Mesh(new T.CircleGeometry(.19,24,Math.PI,Math.PI),CR); m.position.set(0,.12,.02); o.hp.add(m)}
    o.kaki=[-1,1].map(()=>{const m=new T.Mesh(new T.BufferGeometry(),W.kaki),s=new T.Mesh(bola,W.kaki); s.scale.set(...d.sp); o.root.add(m,s); return[m,s]});
    o.x=o.y=0; o.p=1; o.sq=0; o.vq=0; o.act=null; o.lx=o.ly=0; o.yaw=0; o.bl=2+Math.random()*3; o.ph=0}
  aksi(a){this.act={a,t:0}}
  pose(q){const o=this,d=o.d,sq=q.sq,k=1/Math.sqrt(sq); o.body.position.set(0,q.leg+d.H/2*Math.min(1,sq)+q.dz,0); o.body.scale.set(k,sq,k); o.body.rotation.set(q.lean*RD,0,-q.tilt*RD);
    const E=d.E.open.map((v,i)=>v+(d.E.wide[i]-v)*q.wide),v=q.happy?0:1; o.hp.visible=!v; o.hp.position.set(q.lx*.5,q.ly*.5,d.fz); [o.eL,o.eR].forEach((m,i)=>{m.visible=!!v; m.position.set((i?1:-1)*d.ex+q.lx,d.ey+q.ly,d.fz-.03); m.scale.set(E[0]*(1+.12*q.blink),Math.max(.026,E[1]*(1-q.blink)),.05)}); o.mo.visible=!!v; o.mo.position.set(q.lx,E[4]+q.ly,d.fz-.03); o.mo.scale.set(E[2],E[3],.05);
    o.kaki.forEach(([m,s],i)=>{const g=i?1:-1,f=q.f[i],ti=q.tilt*RD,hip=new T.Vector3(g*q.hw*Math.cos(ti),q.leg+q.dz+.12-g*q.hw*Math.sin(ti),0),an=new T.Vector3(f[0],f[1]+.08,f[2]),mid=hip.clone().add(an).multiplyScalar(.5),L=hip.distanceTo(an),bd=Math.sqrt(Math.max(0,.81-L*L))*.55,dr=new T.Vector3(q.kx+g*.45,.12,q.kz).normalize(),c=mid.addScaledVector(dr,bd*2);
      m.geometry.dispose(); m.geometry=new T.TubeGeometry(new T.QuadraticBezierCurve3(hip,c,an),12,d.kr,8); const r=new T.Euler(-q.r[i]*RD*-1,0,0),of=new T.Vector3(0,-.005,.09).applyAxisAngle(new T.Vector3(1,0,0),q.r[i]*RD).applyAxisAngle(new T.Vector3(0,1,0),q.fy*RD); s.position.copy(an).add(of); s.rotation.set(q.r[i]*RD,q.fy*RD,0,'YXZ')})}
}

const B=new Tokoh('b'),S=new Tokoh('s'),G={b:B,s:S};
// arah 'atas': muncul dari balik tepi atas. arah 'kanan': bergeser keluar dari sisi kanan.
const px=Math.min((devicePixelRatio||1)*(innerWidth>=900?1.3:1),3),L=[...document.querySelectorAll('.intip')].map(el=>{const c=el.querySelector('canvas'),d=el.dataset; return{el,c,x:c.getContext('2d'),w:+d.w,h:+d.h,k:d.k,u:+d.u,v:+d.v,arah:d.arah||'atas',tilt:+d.tilt||0,p:0,vp:0,t:0,on:false,lx:0,ly:0,bl:1.6,hop:0,hp:0}});
for(const q of L){q.c.width=q.w*px;q.c.height=q.h*px;q.c.style.width=q.w+'px';q.c.style.height=q.h+'px'}
const W0=Math.max(...L.map(q=>q.w)),H0=Math.max(...L.map(q=>q.h)); gl.setPixelRatio(px); gl.setSize(W0,H0,false);
const io=new IntersectionObserver(es=>{for(const e of es){const q=L.find(o=>o.el===e.target); if(e.isIntersecting&&!q.on){q.on=true;q.t=0} else if(!e.isIntersecting){q.on=false;q.p=q.vp=0;q.el.classList.remove('bicara')}}},{rootMargin:'-70px 0px -9% 0px',threshold:.6}); L.forEach(q=>io.observe(q.el));
let mx=null,my=0; for(const n of['pointermove','pointerdown'])addEventListener(n,e=>{mx=e.clientX;my=e.clientY},{passive:true});
for(const q of L){const a=[q.el,document.getElementById(q.el.dataset.benda)].filter(Boolean); for(const e of a){e.addEventListener('pointerenter',()=>{q.senang=1}); e.addEventListener('pointerleave',()=>{q.senang=0}); e.addEventListener('focusin',()=>q.senang=1); e.addEventListener('focusout',()=>q.senang=0)}}
let last=performance.now(); function tik(now){requestAnimationFrame(tik); const dt=Math.min(.04,(now-last)/1000); last=now;
  for(const q of L){if(!q.on)continue; q.t+=dt; const t=q.t,o=G[q.k]; for(const g of[B,S])g.root.visible=g===o;
    // muncul: mengintip mata dulu, turun sedikit, lalu naik penuh
    const tuj=tenang?1:t<.35?0:t<1.0?.52:t<1.25?.40:1; if(tenang)q.p=1; else{q.vp+=((tuj-q.p)*150-q.vp*15)*dt; q.p+=q.vp*dt}
    if(t>1.55||tenang)q.el.classList.add('bicara');
    // sesekali melompat kecil supaya terlihat lagi
    if(!tenang&&t>6.5+q.hop*7){q.hop++;q.hp=.0001} let j=0; if(q.hp){q.hp+=dt/.62; j=q.hp<1?Math.abs(Math.sin(Math.PI*2*q.hp))*(1-q.hp*.45):0; if(q.hp>=1)q.hp=0}
    let gx=0,gy=0; if(t<1.35&&!tenang){gx=t<.8?-.8:.8} else if(mx!==null){const r=q.c.getBoundingClientRect(),X=mx-r.left-q.w/2,Y=r.top+q.h/2-my,n=Math.hypot(X,Y)||1,f=Math.min(1,n/180); gx=X/n*f;gy=Y/n*f} else{const m=(t+q.w)%5; gx=m<1.6?(q.arah==='kanan'?-.9:-.7):0; gy=m<1.6?-.5:0}
    const e=1-Math.exp(-10*dt); q.lx+=(gx*.13-q.lx)*e; q.ly+=(gy*.10-q.ly)*e; q.bl-=dt; if(q.bl<0)q.bl=2+Math.random()*3; const bk=q.bl<.15?Math.sin(Math.PI*q.bl/.15):0,z=Math.sin(t*2.1);
    const d=o.d; o.pose({leg:d.leg,sq:1+.012*z+.05*j,dz:0,tilt:0,lean:0,wide:t<1.3&&!tenang?.8:0,happy:q.senang||j>.02?1:0,blink:bk,lx:q.lx,ly:q.ly,hw:d.hw,kx:.1,kz:1,fy:0,f:[[-d.fw,0,0],[d.fw,0,0]],r:[0,0]});
    const U=q.u*d.sk,hb=d.H*U; cam.right=q.w; cam.top=q.h; cam.updateProjectionMatrix(); o.root.scale.setScalar(U);
    // titik pusat badan di kanvas (0,0 = kiri bawah)
    let cx,cy; if(q.arah==='kanan'){cx=-q.u*1.35+(q.u*1.35+q.v)*q.p+j*4; cy=q.h/2+z*.8} else{cx=q.w/2; cy=-hb*.62+(hb*.62+q.v)*q.p+j*7+z*.8}
    const rt=(q.tilt+2*Math.sin(t*1.3))*RD,by=(d.leg+d.H/2)*U; o.root.rotation.set(.05,(q.lx*150+(q.arah==='kanan'?10:0))*RD,rt); o.root.position.set(cx+Math.sin(rt)*by,cy-Math.cos(rt)*by,0);
    gl.setViewport(0,0,q.w,q.h); gl.setScissor(0,0,q.w,q.h); gl.setScissorTest(true); gl.clear(); gl.render(sc,cam); q.x.clearRect(0,0,q.c.width,q.c.height); q.x.drawImage(kv,0,(H0-q.h)*px,q.w*px,q.h*px,0,0,q.c.width,q.c.height)}
}
requestAnimationFrame(tik);
