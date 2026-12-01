/* ⛄ 눈 오는 날 마당: 직접 굴려 만드는 눈사람 + 게임처럼 즐기는 눈싸움 */
(function(){
const isSnow=()=>!!(SEASON&&(SEASON.snow||SEASON.wxSnow))&&ST.space==='campus';
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const NOW=()=>performance.now();
/* ================= 화면 ================= */
const bar=document.createElement('div');bar.id='snowBar';document.body.appendChild(bar);
const hud=document.createElement('div');hud.id='snHud';document.body.appendChild(hud);
const fx=document.createElement('div');fx.id='snFx';document.body.appendChild(fx);
const splat=document.createElement('div');splat.id='snSplat';document.body.appendChild(splat);
const deco=document.createElement('div');deco.id='snDeco';document.body.appendChild(deco);
const st=document.createElement('style');st.textContent=`
#snowBar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(108px + env(safe-area-inset-bottom) + var(--mmLift,0px));z-index:6;display:none;gap:7px;align-items:center;pointer-events:auto}
#snowBar.show{display:flex}#snowBar button{border-radius:22px;padding:10px 13px;font-size:14px;font-weight:700;white-space:nowrap;width:auto;margin:0;position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
#snowBar .ball{background:#eaf4ff;border-color:#9cc8f0}#snowBar .ball i{position:absolute;left:0;bottom:0;height:100%;width:0;background:linear-gradient(90deg,rgba(120,180,255,.35),rgba(60,130,240,.55));pointer-events:none}
#snowBar .ball.max{animation:snPulse .4s infinite alternate}@keyframes snPulse{to{box-shadow:0 0 0 4px rgba(80,150,255,.45)}}
#snowBar button.off{opacity:.45}#snowBar .meter{display:flex;flex-direction:column;align-items:center;font-size:11px;font-weight:700;color:#2a4a6a;background:rgba(255,255,255,.9);border-radius:14px;padding:5px 10px;min-width:92px}
#snowBar .meter u{display:block;width:84px;height:8px;border-radius:5px;background:#dfe9f4;margin-top:3px;overflow:hidden}#snowBar .meter u b{display:block;height:100%;background:linear-gradient(90deg,#9cd0ff,#3a86d8)}
#snHud{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(160px + env(safe-area-inset-bottom) + var(--mmLift,0px));z-index:6;display:none;gap:6px;align-items:center;font-size:12.5px;font-weight:700;color:#24405e;pointer-events:none;max-width:96vw;flex-wrap:wrap;justify-content:center}
#snHud.show{display:flex}#snHud>span{background:rgba(255,255,255,.88);border-radius:12px;padding:3px 9px;white-space:nowrap;box-shadow:0 2px 6px rgba(20,40,80,.12)}#snHud .hp{letter-spacing:1px}#snHud .tip{background:rgba(30,60,110,.78);color:#fff}
#snFx{position:fixed;inset:0;pointer-events:none;z-index:35}#snFx b{position:absolute;transform:translate(-50%,-50%);font-weight:900;font-size:22px;color:#fff;text-shadow:0 2px 0 #2a5a9a,0 0 8px rgba(40,90,180,.6);animation:snUp 1s ease-out forwards;white-space:nowrap}
#snFx b.red{color:#ffecec;text-shadow:0 2px 0 #b8322a,0 0 8px rgba(200,40,40,.6)}#snFx b.gold{color:#fff6c8;text-shadow:0 2px 0 #b07a10,0 0 10px rgba(240,180,40,.8);font-size:26px}
@keyframes snUp{0%{opacity:0;transform:translate(-50%,-30%) scale(.6)}15%{opacity:1;transform:translate(-50%,-60%) scale(1.15)}100%{opacity:0;transform:translate(-50%,-160%) scale(1)}}
#snSplat{position:fixed;inset:0;z-index:40;pointer-events:none;opacity:0;transition:opacity 1.1s}#snSplat.on{opacity:1;transition:none}#snSplat.ice{opacity:1}
#snSplat i{position:absolute;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff 0 55%,rgba(235,245,255,.95) 56% 70%,rgba(255,255,255,0) 72%)}
#snSplat.ice{background:radial-gradient(ellipse at center,rgba(200,235,255,0) 40%,rgba(160,215,255,.75) 100%)}
body.snShake canvas{animation:snShake .32s}@keyframes snShake{0%,100%{transform:none}20%{transform:translate(-7px,3px)}40%{transform:translate(6px,-4px)}60%{transform:translate(-4px,2px)}80%{transform:translate(3px,-2px)}}
#snDeco{position:fixed;left:0;right:0;bottom:0;z-index:30;display:none;background:#f4f9ff;border-top:2px solid #9cc8f0;border-radius:18px 18px 0 0;padding:10px 12px calc(12px + env(safe-area-inset-bottom));box-shadow:0 -8px 24px rgba(20,40,80,.18);max-height:46vh;overflow:auto}
#snDeco.show{display:block}#snDeco h4{margin:2px 0 8px;font-size:15px;color:#24405e;display:flex;justify-content:space-between;align-items:center}#snDeco .tabs{display:flex;gap:4px;overflow-x:auto;margin-bottom:8px}#snDeco .tabs button{flex:none;padding:6px 10px;border-radius:14px;border:1px solid #cfe0f2;background:#fff;font-size:13px;margin:0;width:auto}#snDeco .tabs button.on{background:#3a86d8;color:#fff;border-color:#3a86d8}
#snDeco .opts{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#snDeco .opts button{padding:9px 2px;border-radius:12px;border:2px solid #dbe7f4;background:#fff;font-size:12.5px;margin:0;width:auto;line-height:1.3}#snDeco .opts button.on{border-color:#3a86d8;background:#e3f0ff}#snDeco .opts button big{display:block;font-size:20px}
#snDeco .done{display:flex;gap:8px;margin-top:10px}#snDeco .done button{flex:1;margin:0;padding:11px}`;document.head.appendChild(st);
function toScreen(x,y,z){const v=new THREE.Vector3(x,y,z).project(camera);if(v.z>1)return null;const r=canvas.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height];}
function pop(x,y,z,txt,cls){const p=toScreen(x,y,z);if(!p)return;const b=document.createElement('b');b.textContent=txt;if(cls)b.className=cls;b.style.left=p[0]+'px';b.style.top=p[1]+'px';fx.appendChild(b);setTimeout(()=>b.remove(),1000);}
const mat=c=>new THREE.MeshLambertMaterial({color:c});
const SNOW=mat(0xf8fbff),INK=mat(0x222222);

/* ================= 눈사람 ================= */
const HAT=[['bucket','🪣','양동이'],['beanie','🧶','털모자'],['gat','🎩','갓'],['crown','👑','왕관'],['flower','🌼','꽃'],['santa','🎅','산타'],['none','✖️','없음']];
const SCARF=[[0xe84a4a,'빨강'],[0x3a86d8,'파랑'],[0x4cb050,'초록'],[0xf5c542,'노랑'],[0xb06ad8,'보라'],[-1,'없음']];
const EYE=[['coal','⚫','숯'],['big','👀','큰 눈'],['happy','😊','웃는 눈'],['wink','😉','윙크']];
const NOSE=[['carrot','🥕','당근'],['tangerine','🍊','귤'],['stone','🪨','돌멩이'],['none','✖️','없음']];
const MOUTH=[['smile','🙂','미소'],['open','😮','동그란'],['grin','😁','활짝'],['none','✖️','없음']];
const ARMS=[['branch','🌿','나뭇가지'],['mitten','🧤','장갑'],['broom','🧹','빗자루'],['none','✖️','없음']];
const EXTRA=[['buttons','⚫','단추'],['blush','🌸','볼터치'],['bucket2','🪣','양동이 들기'],['heart','❤️','하트']];
const DEF={e:'coal',n:'carrot',m:'smile',a:'branch',h:'bucket',c:0,x2:['buttons']};
const arr=v=>Array.isArray(v)?v:(v&&typeof v==='object'?Object.keys(v).sort((a,b)=>a-b).map(k=>v[k]):[]);
function makeSnowman(d,grow){const g=new THREE.Group();let b=arr(d.b).length?arr(d.b).map(Number):[.52,.37,.27];b=b.slice(0,3).map(r=>Math.max(.12,Math.min(.75,r||.3)));
  const ys=[];let y=0;b.forEach((r,i)=>{y+=i?r*.82:r;ys.push(y);const m=new THREE.Mesh(new THREE.SphereGeometry(r,20,16),SNOW);m.position.y=y;m.scale.y=.95;g.add(m);y+=r*.82;});
  const top=b.length-1,hr=b[top],hy=ys[top];const dd=Object.assign({},DEF,d.dc||{});const x2=arr(dd.x2);
  const at=(r,yy,ang,up)=>[Math.sin(ang)*r*.98,yy+up,Math.cos(ang)*r*.98];
  const put=(geo,m,p,rot)=>{const o=new THREE.Mesh(geo,m);o.position.set(p[0],p[1],p[2]);if(rot)o.rotation.set(rot[0]||0,rot[1]||0,rot[2]||0);g.add(o);return o;};
  /* 눈 */
  const ey=hy+hr*.22;
  if(dd.e!=='none')[-1,1].forEach(s=>{const p=at(hr,0,s*.36,0);p[1]=ey;if(dd.e==='happy'||(dd.e==='wink'&&s>0)){put(new THREE.TorusGeometry(hr*.1,hr*.03,6,10,Math.PI),INK,[p[0],ey-hr*.04,p[2]]);}
    else{const r=dd.e==='big'?hr*.15:hr*.11;put(new THREE.SphereGeometry(r,10,8),dd.e==='big'?mat(0xffffff):INK,p);if(dd.e==='big')put(new THREE.SphereGeometry(r*.55,8,6),INK,[p[0]*1.04,ey,p[2]+r*.55]);}});
  /* 코 */
  const nz=hr*1.0,ny=hy+hr*.02;
  if(dd.n==='carrot')put(new THREE.ConeGeometry(hr*.12,hr*.85,10),mat(0xff8a2a),[0,ny,nz+hr*.36],[Math.PI/2,0,0]);
  else if(dd.n==='tangerine')put(new THREE.SphereGeometry(hr*.16,10,8),mat(0xff9a1a),[0,ny,nz]);
  else if(dd.n==='stone')put(new THREE.DodecahedronGeometry(hr*.12),mat(0x6a6a6a),[0,ny,nz]);
  /* 입 */
  if(dd.m==='smile'||dd.m==='grin'){const n=dd.m==='grin'?7:5;for(let i=0;i<n;i++){const a=-.55+i*(1.1/(n-1));const yy=hy-hr*.3+Math.abs(a)*hr*.22;const ry=Math.sqrt(Math.max(0,hr*hr-(yy-hy)*(yy-hy)));put(new THREE.SphereGeometry(hr*.045,6,5),INK,[Math.sin(a*.6)*ry*.98,yy,Math.cos(a*.6)*ry*.98]);}}
  else if(dd.m==='open'){put(new THREE.SphereGeometry(hr*.1,10,8),mat(0x5a1a1a),[0,hy-hr*.33,hr*.92]);}
  if(x2.includes('blush')){[-1,1].forEach(s=>{const p=at(hr,0,s*.62,0);put(new THREE.SphereGeometry(hr*.1,8,6),mat(0xffa0b4),[p[0],hy-hr*.05,p[2]]).scale.z=.3;});}
  /* 목도리 */
  const ci=+dd.c;if(b.length>1&&SCARF[ci]&&SCARF[ci][0]>=0){const sm=mat(SCARF[ci][0]);put(new THREE.TorusGeometry(hr*.82,hr*.2,8,20),sm,[0,hy-hr*.82,0],[Math.PI/2,0,0]);put(new THREE.BoxGeometry(hr*.36,hr*.9,hr*.14),sm,[hr*.45,hy-hr*1.25,hr*.78],[0,0,.2]);}
  /* 단추·하트 */
  if(x2.includes('buttons')&&b.length>1){const mr=b[top-1],my=ys[top-1];for(let i=0;i<3;i++){const a=.45-i*.42;put(new THREE.SphereGeometry(mr*.08,8,6),INK,[0,my+Math.sin(a)*mr,Math.cos(a)*mr*.98]);}}
  if(x2.includes('heart')&&b.length>1){const mr=b[top-1],my=ys[top-1];const h=put(new THREE.SphereGeometry(mr*.16,10,8),mat(0xe84a6a),[mr*.35,my+mr*.25,mr*.86]);h.scale.set(1,.9,.5);}
  /* 팔 */
  const armBall=b.length>1?top-1:0,ar=b[armBall],ay=ys[armBall]+ar*.25;
  if(dd.a!=='none')[-1,1].forEach(s=>{const len=ar*1.5;const am=dd.a==='broom'&&s>0?mat(0xb07840):mat(0x7a4a2a);put(new THREE.CylinderGeometry(ar*.05,ar*.035,len,6),am,[s*(ar+len*.3),ay+len*.22,0],[0,0,s*-1.0]);
    const hx=s*(ar+len*.65),hyy=ay+len*.48;
    if(dd.a==='branch'){put(new THREE.CylinderGeometry(ar*.03,ar*.02,ar*.4,5),am,[hx,hyy+ar*.1,0],[0,0,s*-.2]);put(new THREE.CylinderGeometry(ar*.03,ar*.02,ar*.32,5),am,[hx-s*ar*.12,hyy+ar*.02,0],[0,0,s*-1.6]);}
    else if(dd.a==='mitten')put(new THREE.SphereGeometry(ar*.16,10,8),mat(0xe84a4a),[hx,hyy,0]);
    else if(dd.a==='broom'&&s>0){put(new THREE.ConeGeometry(ar*.3,ar*.6,10),mat(0xe0b050),[hx+ar*.15,hyy+ar*.3,0],[0,0,-1.0+Math.PI]);}});
  if(x2.includes('bucket2'))put(new THREE.CylinderGeometry(ar*.22,ar*.17,ar*.32,12),mat(0x8aa0b8),[-(ar*1.75),ay+ar*.45,0]);
  /* 모자 */
  const ty=hy+hr*.86;
  if(dd.h==='bucket')put(new THREE.CylinderGeometry(hr*.58,hr*.78,hr*.95,16),mat(0xd84a3a),[0,ty+hr*.3,0],[0,0,.12]);
  else if(dd.h==='beanie'){put(new THREE.SphereGeometry(hr*1.0,16,8,0,Math.PI*2,0,Math.PI/2),mat(0x3a86d8),[0,ty-hr*.28,0]);put(new THREE.SphereGeometry(hr*.3,8,6),SNOW,[0,ty+hr*.78,0]);put(new THREE.TorusGeometry(hr*.95,hr*.16,6,18),mat(0xffffff),[0,ty-hr*.22,0],[Math.PI/2,0,0]);}
  else if(dd.h==='gat'){put(new THREE.CylinderGeometry(hr*1.75,hr*1.75,hr*.06,24),mat(0x1a1a1a),[0,ty,0]);put(new THREE.CylinderGeometry(hr*.55,hr*.68,hr*.95,16),mat(0x1a1a1a),[0,ty+hr*.5,0]);}
  else if(dd.h==='crown'){const cm=mat(0xf5c542);put(new THREE.CylinderGeometry(hr*.6,hr*.6,hr*.35,12,1,true),cm,[0,ty+hr*.05,0]);for(let i=0;i<5;i++){const a=i/5*Math.PI*2;put(new THREE.ConeGeometry(hr*.12,hr*.3,6),cm,[Math.sin(a)*hr*.58,ty+hr*.36,Math.cos(a)*hr*.58]);}}
  else if(dd.h==='flower'){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;put(new THREE.SphereGeometry(hr*.16,8,6),mat(0xffa0c8),[hr*.45+Math.sin(a)*hr*.18,ty-hr*.05,hr*.3+Math.cos(a)*hr*.18]);}put(new THREE.SphereGeometry(hr*.12,8,6),mat(0xffd84a),[hr*.45,ty-hr*.05,hr*.3]);}
  else if(dd.h==='santa'){put(new THREE.ConeGeometry(hr*.8,hr*1.5,16),mat(0xd8322a),[0,ty+hr*.5,0],[0,0,.25]);put(new THREE.TorusGeometry(hr*.78,hr*.17,6,18),mat(0xffffff),[0,ty-hr*.18,0],[Math.PI/2,0,0]);put(new THREE.SphereGeometry(hr*.22,8,6),SNOW,[hr*.42,ty+hr*1.15,0]);}
  g.position.set(+d.x||0,0,+d.z||0);g.rotation.y=+d.ry||0;g.userData.sm=d.id;g.userData.h=y;
  if(grow){g.scale.setScalar(.01);g.userData.grow=NOW();}
  return g;}
let SM=[],smGroup=null,smSub=false;
function nameTag(d,h){try{const L=makeLabel(`${d.nk||'친구'}의 눈사람`);L.sprite.scale.multiplyScalar(.7);L.sprite.position.set(+d.x||0,(h||1.8)+.55,+d.z||0);return L.sprite;}catch(e){return null;}}
function renderSnowmen(){if(smGroup){scene.remove(smGroup);smGroup=null;}if(!isSnow())return;smGroup=new THREE.Group();const lim=Date.now()-7*864e5;
  SM.filter(d=>(+d.ts||0)>lim).slice(0,30).forEach(d=>{const g=makeSnowman(d,d._new);d._new=false;smGroup.add(g);const t=nameTag(d,g.userData.h);if(t)smGroup.add(t);});scene.add(smGroup);}
function subSnow(){if(smSub||!DB||MODE!=='shared')return;smSub=true;try{DB.collection('snowmen').orderBy('ts','desc').limit(40).onSnapshot(s=>{const old=new Set(SM.map(d=>d.id));SM=s.docs.map(d=>Object.assign({id:d.id},d.data()));SM.forEach(d=>{if(!old.has(d.id)&&Date.now()-(+d.ts||0)<8000)d._new=true;});renderSnowmen();});}catch(e){smSub=false;}}

/* ---------- 직접 굴리고 올리고 꾸미기 ---------- */
let BUILD=null;const MAXR=[.7,.5,.36],MINR=[.28,.2,.15];
const capOf=i=>i?Math.min(MAXR[i],BUILD.balls[i-1]*.92):MAXR[0];
function startBuild(){if(BUILD)return;if(ST.sitting>=0){toast('일어나서 만들어 주세요');return;}BUILD={stage:'roll',balls:[],cur:null,dc:JSON.parse(JSON.stringify(DEF)),tab:'h'};newBall();renderBar();renderHud();toast('⛄ 걸어 다니면 눈덩이가 굴러가며 커져요!<small>화면을 눌러 걷거나 방향키로 움직여 보세요</small>');}
function newBall(){const m=new THREE.Mesh(new THREE.SphereGeometry(1,18,14),SNOW);m.scale.setScalar(.15);scene.add(m);BUILD.cur={m,r:.15};placeCur();}
function placeCur(){const c=BUILD&&BUILD.cur;if(!c)return;const p=me.root.position,ry=me.root.rotation.y;const d=.55+c.r;c.m.position.set(p.x-Math.sin(ry)*d,c.r,p.z-Math.cos(ry)*d);}
function cancelBuild(){if(!BUILD)return;if(BUILD.cur)scene.remove(BUILD.cur.m);if(BUILD.prev)scene.remove(BUILD.prev);BUILD=null;deco.classList.remove('show');renderBar();renderHud();}
function placeBall(){const c=BUILD&&BUILD.cur;if(!c)return;const i=BUILD.balls.length;
  if(c.r<MINR[i]){toast('눈덩이가 아직 작아요. 조금 더 굴려 주세요 ❄️');return;}
  if(i===0){const x=c.m.position.x,z=c.m.position.z;if(typeof blockedAt==='function'&&blockedAt(x,z)){toast('여기엔 둘 수 없어요. 넓은 곳에서 놓아 주세요');return;}
    BUILD.base={x,z};BUILD.balls.push(c.r);BUILD.ry=Math.atan2(me.root.position.x-x,me.root.position.z-z);scene.remove(c.m);BUILD.cur=null;showPrev(true);puff(x,.3,z,8);newBall();toast('📍 몸통을 놓았어요! 조금 작은 눈덩이를 굴려서 위에 올려요');renderBar();return;}
  const b=BUILD.base;const d=Math.hypot(me.root.position.x-b.x,me.root.position.z-b.z);if(d>2.6){toast('몸통 가까이 가서 올려 주세요');return;}
  /* 들어 올리는 애니메이션 */
  const m=c.m,from=m.position.clone();let y=0;BUILD.balls.forEach((r,k)=>{y+=k?r*.82:r;y+=r*.82;});const to=new THREE.Vector3(b.x,y+c.r*.82,b.z);BUILD.cur=null;BUILD.lifting=true;const t0=NOW();try{playEmote(me,'jump');}catch(e){}renderBar();
  (function lift(){if(!BUILD){scene.remove(m);return;}const k=Math.min(1,(NOW()-t0)/650);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;m.position.lerpVectors(from,to,e);m.position.y+=Math.sin(k*Math.PI)*.9;m.rotation.y+=.15;if(k<1){requestAnimationFrame(lift);return;}
    scene.remove(m);BUILD.lifting=false;BUILD.balls.push(c.r);showPrev(true);puff(b.x,to.y,b.z,10);pop(b.x,to.y+.5,b.z,'쿵! ⛄');
    if(BUILD.balls.length<3){newBall();toast('⬆️ 올렸어요! 머리를 하나 더 굴려 올리거나, 바로 🎨 꾸미기를 눌러요');}else openDeco();renderBar();})();}
function showPrev(bump){if(!BUILD)return;if(BUILD.prev)scene.remove(BUILD.prev);if(!BUILD.base||!BUILD.balls.length)return;const dc=BUILD.stage==='deco'?BUILD.dc:{e:'none',n:'none',m:'none',a:'none',h:'none',c:-1,x2:[]};
  BUILD.prev=makeSnowman({x:BUILD.base.x,z:BUILD.base.z,ry:BUILD.ry,b:BUILD.balls,dc});scene.add(BUILD.prev);if(bump){const P=BUILD.prev;P.scale.set(1.08,.9,1.08);setTimeout(()=>P.scale.set(1,1,1),160);}}
function openDeco(){if(!BUILD||BUILD.balls.length<2)return;BUILD.stage='deco';if(BUILD.cur){scene.remove(BUILD.cur.m);BUILD.cur=null;}showPrev();
  try{camYaw=BUILD.ry;camManual=NOW();}catch(e){}drawDeco();deco.classList.add('show');renderBar();renderHud();}
const TABS=[['h','🎩 모자',HAT],['e','👀 눈',EYE],['n','🥕 코',NOSE],['m','🙂 입',MOUTH],['a','🌿 팔',ARMS],['c','🧣 목도리',SCARF.map((s,i)=>[i,s[0]>=0?'🧣':'✖️',s[1]])],['x2','✨ 장식',EXTRA]];
function drawDeco(){const T=TABS.find(t=>t[0]===BUILD.tab);const cur=BUILD.dc[BUILD.tab];
  deco.innerHTML=`<h4>⛄ 눈사람 꾸미기 <small style="font-weight:400;color:#5a7090">누르면 바로 바뀌어요</small></h4><div class="tabs">${TABS.map(t=>`<button data-tab="${t[0]}" class="${t[0]===BUILD.tab?'on':''}">${t[1]}</button>`).join('')}</div>
  <div class="opts">${T[2].map(o=>{const on=BUILD.tab==='x2'?(cur||[]).includes(o[0]):String(cur)===String(o[0]);const col=BUILD.tab==='c'&&SCARF[o[0]][0]>=0?` style="color:#${SCARF[o[0]][0].toString(16).padStart(6,'0')};font-weight:800"`:'';return `<button data-opt="${o[0]}" class="${on?'on':''}"${col}><big>${o[1]}</big>${o[2]}</button>`;}).join('')}</div>
  <div class="done"><button class="ghost" data-dx>그만두기</button><button class="primary" data-dok>✨ 완성!</button></div>`;}
deco.addEventListener('click',e=>{if(!BUILD)return;const t=e.target;const tb=t.closest('[data-tab]');if(tb){BUILD.tab=tb.dataset.tab;drawDeco();return;}
  const o=t.closest('[data-opt]');if(o){let v=o.dataset.opt;if(BUILD.tab==='c')v=+v;if(BUILD.tab==='x2'){const a=BUILD.dc.x2||[];BUILD.dc.x2=a.includes(v)?a.filter(x=>x!==v):[...a,v];}else BUILD.dc[BUILD.tab]=v;drawDeco();showPrev(true);puff(BUILD.base.x,1.4,BUILD.base.z,5);return;}
  if(t.closest('[data-dx]')){cancelBuild();return;}if(t.closest('[data-dok]'))finishBuild();});
async function finishBuild(){const B=BUILD;if(!B||!B.base)return;const d={by:MYID,ts:Date.now(),x:+B.base.x.toFixed(2),z:+B.base.z.toFixed(2),ry:+B.ry.toFixed(2),b:B.balls.map(r=>+r.toFixed(2)),dc:B.dc,nk:String(ST.nick||'').slice(0,12)};
  deco.classList.remove('show');try{playEmote(me,'jump');}catch(e){}pop(B.base.x,2.4,B.base.z,'⛄ 완성!','gold');puff(B.base.x,1.2,B.base.z,16,true);
  if(B.prev)scene.remove(B.prev);BUILD=null;renderBar();renderHud();
  if(DB&&MODE==='shared'){try{const mine=SM.filter(s=>s.by===MYID).sort((a,b)=>a.ts-b.ts);if(mine.length>=2){for(const o of mine.slice(0,mine.length-1))await DB.collection('snowmen').doc(o.id).delete();}await DB.collection('snowmen').add(d);toast('⛄ 눈사람 완성!<small>친구들 화면에도 보여요 · 한 사람당 2개까지</small>');}catch(e){toast('눈사람을 저장하지 못했어요');SM.unshift(Object.assign({id:'l'+Date.now()},d));renderSnowmen();}}
  else{d.id='l'+Date.now();SM.unshift(d);let n=0;SM=SM.filter(s=>s.by!==MYID||++n<=2);toast('⛄ 눈사람 완성!');renderSnowmen();}}

/* ================= 눈싸움 ================= */
const G={hp:3,ammo:5,regen:0,frozen:0,combo:0,comboT:0,hits:0,dashCD:0,cool:0,score:{}};
const ballGeo=new THREE.SphereGeometry(1,12,10),ballMat=mat(0xffffff),shMat=new THREE.MeshBasicMaterial({color:0x5a6a80,transparent:true,opacity:.28,depthWrite:false});
const FLY=[],PUFF=[];
function remoteOf(id){return Object.values(REMOTES).find(r=>r.by===id&&!r.away&&r.A&&r.A.root.visible);}
function launch(b){const m=new THREE.Mesh(ballGeo,ballMat);const s=.11+(+b.p||0)*.11;m.scale.setScalar(s);m.position.set(b.x,1.25,b.z);scene.add(m);
  const sh=new THREE.Mesh(new THREE.CircleGeometry(1,16),shMat);sh.rotation.x=-Math.PI/2;sh.scale.setScalar(s*1.2);sh.position.set(b.x,.03,b.z);scene.add(sh);
  const d=Math.hypot(b.tx-b.x,b.tz-b.z);FLY.push({m,sh,b,s,t0:NOW(),dur:Math.max(320,Math.min(900,d*(68-(+b.p||0)*24))),arc:.32+(1-(+b.p||0))*.25,lastTrail:0});
  if(b.by!==MYID){const r=remoteOf(b.by);if(r)windup(r.A.root);}}
function windup(root){const t0=NOW();(function a(){const k=Math.min(1,(NOW()-t0)/260);root.rotation.x=k<.5?-.35*k*2:-.35*(1-k)*2+.25*Math.sin((k-.5)*2*Math.PI);if(k<1)requestAnimationFrame(a);else root.rotation.x=0;})();}
function wobble(root,dir){const t0=NOW();(function a(){const k=Math.min(1,(NOW()-t0)/650);const v=Math.sin(k*Math.PI*4)*(1-k)*.45;root.rotation.z=v*(dir||1);root.rotation.x=-Math.abs(v)*.5;if(k<1)requestAnimationFrame(a);else{root.rotation.z=0;root.rotation.x=0;}})();}
function puff(x,y,z,n,big){for(let i=0;i<(n||10);i++){const m=new THREE.Mesh(ballGeo,ballMat);m.scale.setScalar((big?.07:.045)+Math.random()*.04);m.position.set(x,y,z);const a=Math.random()*Math.PI*2,sp=(big?3.2:2.2)*(.4+Math.random());m.userData={v:[Math.cos(a)*sp,1.5+Math.random()*2.5,Math.sin(a)*sp],t:NOW()};scene.add(m);PUFF.push(m);}
  if(big){const ring=new THREE.Mesh(new THREE.TorusGeometry(.3,.04,6,24),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.08,z);ring.userData={ring:1,t:NOW()};scene.add(ring);PUFF.push(ring);}}
function land(o){const b=o.b;scene.remove(o.m);scene.remove(o.sh);puff(b.tx,.3,b.tz,10,true);
  if(b.by!==MYID&&ST.space==='campus'){const p=me.root.position;const L=Math.hypot(b.tx-b.x,b.tz-b.z)||1;const ux=(b.tx-b.x)/L,uz=(b.tz-b.z)/L;const ax=p.x-b.x,az=p.z-b.z;const along=ax*ux+az*uz,off=Math.abs(ax*uz-az*ux);if(along>0&&along<L+.5&&off<1.4)pop(p.x,2.2,p.z,'💨 피했다!');}}
function gotHit(b){const dmg=(+b.p||0)>=.95?2:1;G.hp=Math.max(0,G.hp-dmg);const p=me.root.position;
  const dx=p.x-b.x,dz=p.z-b.z,d=Math.hypot(dx,dz)||1;const nx=p.x+dx/d*.6,nz=p.z+dz/d*.6;if(typeof blockedAt!=='function'||!blockedAt(nx,nz)){const sx=p.x,sz=p.z,t0=NOW();(function kb(){const k=Math.min(1,(NOW()-t0)/180);p.x=sx+(nx-sx)*k;p.z=sz+(nz-sz)*k;if(k<1)requestAnimationFrame(kb);else try{pushPresence(true);}catch(e){}})();}
  wobble(me.root,dx>0?-1:1);splatMe();document.body.classList.remove('snShake');void document.body.offsetWidth;document.body.classList.add('snShake');setTimeout(()=>document.body.classList.remove('snShake'),340);
  pop(p.x,2.3,p.z,dmg>1?'-2 💥':'-1','red');try{if(navigator.vibrate)navigator.vibrate(dmg>1?[60,40,90]:60);}catch(e){}
  let frz=false;if(G.hp<=0){frz=true;freezeMe();}
  send({sh:{from:b.by,bid:String(b.id||''),dmg,frz,x:+p.x.toFixed(2),z:+p.z.toFixed(2)}});tally(b.by,b.nk,frz);renderHud();}
function freezeMe(){G.frozen=NOW()+3500;splat.classList.add('ice');toast('🧊 꽁꽁 얼었어요! 3초 뒤에 다시 일어나요');iceOn(me.root,3500);setTimeout(()=>{G.hp=3;G.ammo=Math.max(G.ammo,3);splat.classList.remove('ice');renderHud();pop(me.root.position.x,2.2,me.root.position.z,'부활! ✨','gold');},3500);}
function iceOn(root,ms){const m=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.9,1.1),new THREE.MeshLambertMaterial({color:0xbfe6ff,transparent:true,opacity:.45}));m.position.y=.95;root.add(m);const t0=NOW();(function a(){const k=(NOW()-t0)/ms;m.scale.setScalar(k<.1?Math.max(.01,k*10):k>.9?Math.max(.01,(1-k)*10):1);if(k<1)requestAnimationFrame(a);else root.remove(m);})();}
function tally(by,nk,frz){if(!by)return;const s=G.score[by]||(G.score[by]={nk:nk||'',h:0,f:0});s.h++;if(frz)s.f++;if(nk)s.nk=nk;}
function splatMe(){splat.innerHTML='';for(let i=0;i<7;i++){const s=document.createElement('i');const r=60+Math.random()*130;s.style.cssText=`width:${r}px;height:${r*.85}px;left:${10+Math.random()*75}%;top:${10+Math.random()*70}%;transform:translate(-50%,-50%) rotate(${Math.random()*90}deg)`;splat.appendChild(s);}splat.classList.add('on');setTimeout(()=>splat.classList.remove('on'),650);}
function send(o){try{if(ROOM&&ROOM.connected())ROOM.emit('chat',Object.assign({t:'',sp:'campus'},o)).catch(()=>{});}catch(e){}}
function camDir(kx,kz){const y=(typeof yawCur==='number'?yawCur:camYaw),c=Math.cos(y),sn=Math.sin(y);const x=kx*c+kz*sn,z=-kx*sn+kz*c,l=Math.hypot(x,z);return l>1e-4?{x:x/l,z:z/l}:null;}
function faceDir(){const ry=me.root.rotation.y;return {x:-Math.sin(ry),z:-Math.cos(ry)};}
function throwBall(power,dir){power=Math.max(0,Math.min(1,+power||0));if(G.frozen>NOW()){toast('🧊 얼어서 던질 수 없어요');return;}if(NOW()<G.cool)return;if(G.ammo<1){toast('❄️ 눈덩이가 없어요! 잠깐 기다리면 다시 뭉쳐져요');return;}
  G.cool=NOW()+450;G.ammo--;G.thrown=1;G.regen=NOW()+1300;const p=me.root.position;const D=dir||faceDir();let fx=D.x,fz=D.z;const range=6+power*7;
  /* 살짝만 도와주는 조준: 고른 방향 12° 안에 친구가 있을 때만 */
  let best=null;Object.values(REMOTES).forEach(r=>{if(r.away||!r.A||!r.A.root.visible||!r.pr||r.pr.sp!=='campus')return;const q=r.A.root.position;const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz);if(d<.6||d>range)return;const cos=(dx*fx+dz*fz)/d;if(cos>.978&&(!best||cos>best.cos))best={cos,dx:dx/d,dz:dz/d};});
  if(best){fx=best.dx;fz=best.dz;}me.root.rotation.y=Math.atan2(-fx,-fz);
  const tx=p.x+fx*range,tz=p.z+fz*range;
  const b={id:Math.random().toString(36).slice(2,8),x:+p.x.toFixed(2),z:+p.z.toFixed(2),tx:+tx.toFixed(2),tz:+tz.toFixed(2),tid:'',by:MYID,nk:String(ST.nick||'').slice(0,12),p:+power.toFixed(2)};
  windup(me.root);try{pushPresence(true);}catch(e){}setTimeout(()=>launch(b),120);send({sb:b});if(power>=1)pop(p.x,2.3,p.z,'풀파워! ⚡','gold');renderHud();}
function dash(dir){if(G.frozen>NOW()||NOW()<G.dashCD)return;const p=me.root.position,ry=me.root.rotation.y;let rx,rz,side;
  if(dir){rx=dir.x;rz=dir.z;const f=faceDir();side=(f.x*rz-f.z*rx)>0?-1:1;}else{G.dashSide=-(G.dashSide||1);side=G.dashSide;rx=Math.cos(ry)*side;rz=-Math.sin(ry)*side;}
  const free=(x,z)=>!(typeof blockedAt==='function'&&(blockedAt(x,z)||blockedAt((x+p.x)/2,(z+p.z)/2)));let L=2.2;while(L>.6&&!free(p.x+rx*L,p.z+rz*L))L-=.4;if(L<=.6){if(dir)return;rx=-rx;rz=-rz;side=-side;L=2.2;while(L>.6&&!free(p.x+rx*L,p.z+rz*L))L-=.4;if(L<=.6)return;}
  const tx=p.x+rx*L,tz=p.z+rz*L;G.dashCD=NOW()+1600;try{path.length=0;STEER=null;}catch(e){}
  const sx=p.x,sz=p.z,t0=NOW();puff(sx,.2,sz,6);(function a(){const k=Math.min(1,(NOW()-t0)/200);const e=1-Math.pow(1-k,3);p.x=sx+(tx-sx)*e;p.z=sz+(tz-sz)*e;me.root.rotation.z=Math.sin(k*Math.PI)*.35*side;if(k>.3&&k<.35)puff(p.x,.15,p.z,3);if(k<1)requestAnimationFrame(a);else{me.root.rotation.z=0;try{pushPresence(true);}catch(e){}}})();}
window.__snowRecv=(m)=>{const d=m.data||{};if(m.isMe||ST.space!=='campus')return;
  if(d.sb){const b=d.sb;if(!['x','z','tx','tz'].every(k=>Number.isFinite(+b[k])))return;launch({id:String(b.id||''),x:+b.x,z:+b.z,tx:+b.tx,tz:+b.tz,tid:String(b.tid||''),by:m.by||String(b.by||''),nk:String(b.nk||'').slice(0,12),p:Math.max(0,Math.min(1,+b.p||0))});return;}
  if(d.sh){const h=d.sh;if(h.bid){const fi=FLY.findIndex(o=>o.b.id===String(h.bid));if(fi>=0){const o=FLY[fi];FLY.splice(fi,1);scene.remove(o.m);scene.remove(o.sh);puff(o.m.position.x,o.m.position.y,o.m.position.z,12,true);}}const r=remoteOf(m.by);const dmg=Math.max(1,Math.min(2,+h.dmg||1));if(r){wobble(r.A.root,1);if(h.frz)iceOn(r.A.root,3500);}
    const from=String(h.from||'');tally(from,from===MYID?ST.nick:((G.score[from]||{}).nk||nameOf(from)),!!h.frz);
    if(from===MYID){G.hits++;const n=NOW();G.combo=n-G.comboT<6000?G.combo+1:1;G.comboT=n;const q=r?r.A.root.position:{x:+h.x||0,z:+h.z||0};
      pop(q.x,2.5,q.z,h.frz?'🧊 꽁꽁!':G.combo>1?`🔥 ${G.combo}연속!`:(dmg>1?'💥 크리티컬!':'🎯 명중!'),h.frz||G.combo>1||dmg>1?'gold':'');try{if(navigator.vibrate)navigator.vibrate(30);}catch(e){}}
    else if(r){pop(r.A.root.position.x,2.3,r.A.root.position.z,'-'+dmg,'red');}renderHud();}};
/* ================= 버튼 · 표시 ================= */
function renderBar(){
  if(BUILD&&BUILD.stage==='roll'){const i=BUILD.balls.length;bar.innerHTML=BUILD.lifting?'':`<span class="meter">${['몸통','가운데','머리'][i]} 크기<u><b id="snMeter" style="width:0%"></b></u></span><button class="paper" data-b="place">${i===0?'📍 여기에 두기':'⬆️ 위에 올리기'}</button>${i>=2?'<button class="paper" data-b="deco">🎨 꾸미기</button>':''}<button class="paper" data-b="cancel">✖</button>`;}
  else if(BUILD)bar.innerHTML='';
  else bar.innerHTML=`<button class="paper" data-b="man">⛄ 눈사람</button><button class="paper ball" data-b="ball"><i></i>❄️ 던지기</button><button class="paper" data-b="dash">💨 피하기</button>`;}
function renderHud(){if(BUILD){hud.innerHTML=BUILD.stage==='roll'?`<span class="tip">🚶 걸으면 눈덩이가 굴러가며 커져요 (${BUILD.balls.length}/3)</span>`:'';return;}
  const hp='❤️'.repeat(G.hp)+'🤍'.repeat(3-G.hp);const am='❄️ '+G.ammo+'/5';
  const top=Object.entries(G.score).sort((a,b)=>b[1].h-a[1].h).slice(0,3).map(([id,s],i)=>`${['🥇','🥈','🥉'][i]}${E(String(s.nk||nameOf(id)||'친구').slice(0,6))} ${s.h}`).join(' ');
  const tip=G.thrown?'':(matchMedia('(pointer:fine)').matches?'<span class="tip">F 꾹 + 방향키·마우스로 조준 · Space + 방향키로 피하기</span>':'<span class="tip">❄️ 꾹 누른 채 끌어서 조준 · 💨 밀어서 그쪽으로 피하기</span>');
  hud.innerHTML=tip+`<span class="hp">${hp}</span><span>${am}</span><span>🎯 ${G.hits}</span>${top?`<span>${top}</span>`:''}`;}
/* ---- 조준 화살표 ---- */
const aimG=new THREE.Group();{const am=new THREE.MeshBasicMaterial({color:0x3a86d8,transparent:true,opacity:.55,depthWrite:false});const shaft=new THREE.Mesh(new THREE.PlaneGeometry(.26,1),am);shaft.rotation.x=-Math.PI/2;shaft.position.z=-.5;aimG.add(shaft);
  const hs=new THREE.Shape();hs.moveTo(0,0);hs.lineTo(-.45,-.6);hs.lineTo(.45,-.6);hs.lineTo(0,0);const head=new THREE.Mesh(new THREE.ShapeGeometry(hs),am);head.rotation.x=-Math.PI/2;aimG.add(head);aimG.userData={shaft,head,am};}
aimG.visible=false;scene.add(aimG);
let AIM=null;/* 지금 고른 방향 {x,z} (없으면 바라보는 방향) */
function drawAim(pw){if(!aiming()){aimG.visible=false;return;}const p=me.root.position,D=AIM||faceDir(),L=6+pw*7;aimG.visible=true;aimG.position.set(p.x,.06,p.z);aimG.rotation.y=Math.atan2(-D.x,-D.z);
  const u=aimG.userData;u.shaft.scale.y=L-.5;u.shaft.position.z=-(L-.5)/2-.4;u.head.position.z=-L;u.am.color.setHex(pw>=1?0xf0a020:0x3a86d8);u.am.opacity=.5+pw*.4;}
let chargeStart=0,charging=false,btnDown=null,dashDown=null;
const aimingKeys={};
function aiming(){return charging||!!kCharge;}
const DRAG=22;
bar.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-b="ball"]');const d=e.target.closest('[data-b="dash"]');
  if(b){e.preventDefault();charging=true;chargeStart=NOW();AIM=null;btnDown={x:e.clientX,y:e.clientY,id:e.pointerId};try{b.setPointerCapture(e.pointerId);}catch(err){}}
  else if(d){e.preventDefault();dashDown={x:e.clientX,y:e.clientY};try{d.setPointerCapture(e.pointerId);}catch(err){}}});
bar.addEventListener('pointermove',e=>{if(charging&&btnDown){const dx=e.clientX-btnDown.x,dy=e.clientY-btnDown.y;if(Math.hypot(dx,dy)>DRAG)AIM=camDir(dx,dy);}});
bar.addEventListener('pointerup',e=>{
  if(charging){charging=false;btnDown=null;const pw=Math.min(1,(NOW()-chargeStart)/900);throwBall(pw<.15?0:pw,AIM);AIM=null;return;}
  if(dashDown){const dx=e.clientX-dashDown.x,dy=e.clientY-dashDown.y;dashDown=null;dash(Math.hypot(dx,dy)>DRAG?camDir(dx,dy):heldDir());}});
bar.addEventListener('pointercancel',()=>{charging=false;btnDown=null;dashDown=null;AIM=null;});
bar.addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(!b)return;const k=b.dataset.b;if(k==='man')startBuild();else if(k==='place')placeBall();else if(k==='deco'){if(!BUILD||BUILD.balls.length<2){toast('눈덩이를 2개 이상 쌓아야 꾸밀 수 있어요');return;}openDeco();}else if(k==='cancel')cancelBuild();});
/* 키보드: F 누르고 있는 동안 방향키·WASD = 조준(걷지 않음), Space + 방향키 = 그쪽으로 피하기 */
let kCharge=0;const typing=()=>/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'');
const KM={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
function keyAim(){let kx=0,kz=0;Object.keys(aimingKeys).forEach(c=>{if(aimingKeys[c]){kx+=KM[c][0];kz+=KM[c][1];}});return camDir(kx,kz);}
function heldDir(){try{return camDir((keys.right||0)-(keys.left||0),(keys.down||0)-(keys.up||0));}catch(e){return null;}}
addEventListener('keydown',e=>{if(!isSnow()||BUILD||typing()||ST.sitting>=0)return;
  if(e.code==='KeyF'){e.preventDefault();if(!kCharge&&!e.repeat){kCharge=NOW();AIM=null;try{keys.up=keys.down=keys.left=keys.right=0;}catch(err){}}return;}
  if(kCharge&&KM[e.code]){e.preventDefault();e.stopImmediatePropagation();aimingKeys[e.code]=1;const a=keyAim();if(a)AIM=a;return;}
  if(e.code==='Space'&&!e.repeat){e.preventDefault();dash(heldDir());}},true);
addEventListener('keyup',e=>{if(KM[e.code])aimingKeys[e.code]=0;if(e.code==='KeyF'&&kCharge){const pw=Math.min(1,(NOW()-kCharge)/900);kCharge=0;throwBall(pw<.15?0:pw,AIM);AIM=null;Object.keys(aimingKeys).forEach(k=>aimingKeys[k]=0);}},true);
/* PC 마우스: F 누르고 있는 동안 마우스가 가리키는 곳으로 조준 */
const aRay=new THREE.Raycaster(),aN=new THREE.Vector2(),aPl=new THREE.Plane(new THREE.Vector3(0,1,0),0),aHit=new THREE.Vector3();
canvas.addEventListener('pointermove',e=>{if(!kCharge||e.pointerType!=='mouse')return;const r=canvas.getBoundingClientRect();aN.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);aRay.setFromCamera(aN,camera);if(!aRay.ray.intersectPlane(aPl,aHit))return;const p=me.root.position,dx=aHit.x-p.x,dz=aHit.z-p.z,l=Math.hypot(dx,dz);if(l>.5)AIM={x:dx/l,z:dz/l};});
/* ================= 매 프레임 ================= */
let lastP=null;
(function loop(){requestAnimationFrame(loop);const now=NOW();
  for(let i=FLY.length-1;i>=0;i--){const o=FLY[i];const k=Math.min(1,(now-o.t0)/o.dur);const b=o.b;const x=b.x+(b.tx-b.x)*k,z=b.z+(b.tz-b.z)*k;o.m.position.set(x,1.25+Math.sin(k*Math.PI)*o.arc-k*1.0,z);o.m.rotation.x+=.3;o.sh.position.set(x,.03,z);o.sh.scale.setScalar(o.s*(1.6-Math.sin(k*Math.PI)*.8));
    if(now-o.lastTrail>40){o.lastTrail=now;const t=new THREE.Mesh(ballGeo,ballMat);t.scale.setScalar(o.s*.5);t.position.copy(o.m.position);t.userData={trail:1,t:now};scene.add(t);PUFF.push(t);}
    if(b.by!==MYID&&k>.04&&ST.space==='campus'&&G.frozen<now&&o.m.position.y<2.05){const p=me.root.position;if(Math.hypot(p.x-x,p.z-z)<.55+o.s){FLY.splice(i,1);scene.remove(o.m);scene.remove(o.sh);puff(x,o.m.position.y,z,12,true);gotHit(b);continue;}}
    if(k>=1){FLY.splice(i,1);land(o);}}
  for(let i=PUFF.length-1;i>=0;i--){const m=PUFF[i],u=m.userData,dt=(now-u.t)/1000;
    if(u.ring){m.scale.setScalar(1+dt*7);m.material.opacity=Math.max(0,.9-dt*2.2);if(dt>.45){scene.remove(m);PUFF.splice(i,1);}continue;}
    if(u.trail){m.scale.multiplyScalar(.9);if(dt>.3){scene.remove(m);PUFF.splice(i,1);}continue;}
    m.position.x+=u.v[0]*.016;m.position.z+=u.v[2]*.016;m.position.y+=(u.v[1]-9.8*dt)*.016;if(dt>.7||m.position.y<.02){scene.remove(m);PUFF.splice(i,1);}}
  if(smGroup)smGroup.children.forEach(g=>{if(g.userData.grow){const k=Math.min(1,(now-g.userData.grow)/1500);const e=1-Math.pow(1-k,3);g.scale.setScalar(Math.max(.01,e));if(k>=1)g.userData.grow=0;}});
  /* 눈덩이 굴리기 */
  if(BUILD&&BUILD.stage==='roll'&&BUILD.cur){const p=me.root.position,c=BUILD.cur,i=BUILD.balls.length,cap=capOf(i);if(lastP){const d=Math.hypot(p.x-lastP.x,p.z-lastP.z);if(d>0&&d<1){c.r=Math.min(cap,c.r+d*.05*Math.max(.15,1-c.r/(cap+.05)));c.m.scale.setScalar(c.r);c.m.rotation.x-=d/c.r;
      if(Math.random()<d*3)puff(c.m.position.x,.05,c.m.position.z,2);}}placeCur();
    const mt=document.getElementById('snMeter');if(mt){mt.style.width=Math.round(c.r/cap*100)+'%';mt.style.background=c.r>=MINR[i]?'linear-gradient(90deg,#9cd0ff,#3a86d8)':'linear-gradient(90deg,#cfd8e2,#9aa8b8)';}}
  lastP=me.root.position.clone();
  /* 눈덩이 다시 뭉치기 */
  if(G.ammo<5&&now>G.regen){G.ammo++;G.regen=now+1300;if(!BUILD)renderHud();}
  const bb=bar.querySelector('[data-b="ball"]');if(bb){const pw=charging?Math.min(1,(now-chargeStart)/900):kCharge?Math.min(1,(now-kCharge)/900):0;const i=bb.querySelector('i');if(i)i.style.width=Math.round(pw*100)+'%';bb.classList.toggle('max',pw>=1);bb.classList.toggle('off',G.ammo<1||G.frozen>now);}
  if(aiming()){const pw=charging?Math.min(1,(now-chargeStart)/900):Math.min(1,(now-kCharge)/900);if(AIM)me.root.rotation.y=Math.atan2(-AIM.x,-AIM.z);drawAim(pw);}else if(aimG.visible)aimG.visible=false;
  const db=bar.querySelector('[data-b="dash"]');if(db)db.classList.toggle('off',now<G.dashCD);
  const show=isSnow()&&!!window.__entered&&ST.sitting<0&&!document.querySelector('.modal.show');const showBar=show&&!(BUILD&&BUILD.stage==='deco');
  if(bar.classList.contains('show')!==showBar)bar.classList.toggle('show',showBar);
  if(hud.classList.contains('show')!==show)hud.classList.toggle('show',show);
  if(BUILD&&!isSnow())cancelBuild();})();
/* 마당 들어올 때마다 눈사람 다시 그리기 */
let lastSp='';setInterval(()=>{subSnow();const k=ST.space+'|'+isSnow();if(k!==lastSp){lastSp=k;renderSnowmen();}},800);
renderBar();renderHud();
window.__snowTest={G,SM:()=>SM,BUILD:()=>BUILD,startBuild,placeBall,openDeco,finishBuild,throwBall,dash,makeSnowman,grow:r=>{if(BUILD&&BUILD.cur){BUILD.cur.r=r;BUILD.cur.m.scale.setScalar(r);}}};
})();
