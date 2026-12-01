/* ⛄ 눈 오는 날 마당: 눈사람 만들기 + 눈싸움 */
(function(){
const isSnow=()=>!!(SEASON&&(SEASON.snow||SEASON.wxSnow))&&ST.space==='campus';
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- 화면 버튼 ---------- */
const bar=document.createElement('div');bar.id='snowBar';
bar.innerHTML='<button class="paper" id="snMan">⛄ 눈사람 만들기</button><button class="paper" id="snBall">❄️ 눈덩이 던지기</button><span id="snScore"></span>';
document.body.appendChild(bar);
const st=document.createElement('style');st.textContent=`#snowBar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(112px + env(safe-area-inset-bottom) + var(--mmLift,0px));z-index:6;display:none;gap:8px;align-items:center;pointer-events:auto}
#snowBar.show{display:flex}#snowBar button{border-radius:22px;padding:10px 14px;font-size:14px;font-weight:700;white-space:nowrap;width:auto;margin:0}#snowBar #snBall{background:#eaf4ff;border-color:#9cc8f0}#snowBar #snBall.cool{opacity:.55}
#snScore{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(100% + 6px);font-size:12px;font-weight:700;color:#3a5a7a;background:rgba(255,255,255,.85);border-radius:12px;padding:2px 10px;white-space:nowrap}#snScore:empty{display:none}
#snSplat{position:fixed;inset:0;z-index:40;pointer-events:none;opacity:0;transition:opacity .9s}#snSplat.on{opacity:1;transition:none}
#snSplat i{position:absolute;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff 0 55%,rgba(235,245,255,.95) 56% 70%,rgba(255,255,255,0) 72%)}
#snPick{position:fixed;inset:0;z-index:90;background:rgba(30,40,60,.4);display:none;align-items:center;justify-content:center;padding:20px}#snPick.show{display:flex}
#snPick .card{background:#f7fbff;border-radius:20px;padding:18px 16px;max-width:340px;width:100%;box-shadow:0 12px 30px rgba(20,30,60,.3);border:2px solid #9cc8f0;color:#2a3a50}
#snPick h4{margin:0 0 10px;text-align:center;font-size:17px}#snPick .row{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 12px}#snPick .row button{flex:1;min-width:64px;padding:9px 4px;border-radius:12px;border:2px solid #d6e4f2;background:#fff;font-size:13px}#snPick .row button.on{border-color:#3a86d8;background:#e3f0ff}
#snPick small{display:block;font-size:12px;color:#5a7090;margin-bottom:2px}#snPick .go{display:flex;gap:8px}#snPick .go button{flex:1;padding:11px;border-radius:12px;margin:0}`;document.head.appendChild(st);
const splat=document.createElement('div');splat.id='snSplat';document.body.appendChild(splat);

/* ---------- 눈사람 ---------- */
const HATS=[['bucket','🪣 양동이'],['beanie','🧶 털모자'],['gat','🎩 갓'],['none','없음']];
const SCARF=[[0xe84a4a,'빨강'],[0x3a86d8,'파랑'],[0x4cb050,'초록'],[0xf5c542,'노랑']];
let SM=[],smGroup=null,smSub=false;const LBL=[];
const mat=c=>new THREE.MeshLambertMaterial({color:c});
function makeSnowman(d,grow){const g=new THREE.Group();const W=mat(0xf8fbff),K=mat(0x222222);
  const ball=(r,y)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),W);m.position.y=y;g.add(m);return m;};
  const b1=ball(.52,.46),b2=ball(.37,1.08),b3=ball(.27,1.55);
  [[-.09,1.6],[.09,1.6]].forEach(([x,y])=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),K);e.position.set(x,y,.24);g.add(e);});
  for(let i=0;i<5;i++){const a=-.5+i*.25;const m=new THREE.Mesh(new THREE.SphereGeometry(.022,6,5),K);m.position.set(Math.sin(a)*.17,1.47-Math.cos(a)*.04-(i===0||i===4?0:.03),.24);g.add(m);}
  const nose=new THREE.Mesh(new THREE.ConeGeometry(.045,.24,10),mat(0xff8a2a));nose.rotation.x=Math.PI/2;nose.position.set(0,1.54,.36);g.add(nose);
  [[0,1.0,.36],[0,1.2,.34],[0,.75,.5]].forEach(([x,y,z])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.04,8,6),K);m.position.set(x,y,z);g.add(m);});
  const sc=new THREE.Mesh(new THREE.TorusGeometry(.27,.07,8,20),mat(SCARF[d.c]?SCARF[d.c][0]:0xe84a4a));sc.rotation.x=Math.PI/2;sc.position.y=1.32;g.add(sc);
  const tail=new THREE.Mesh(new THREE.BoxGeometry(.12,.3,.05),sc.material);tail.position.set(.14,1.18,.26);tail.rotation.z=.2;g.add(tail);
  const arm=s=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(.025,.02,.62,6),mat(0x7a4a2a));a.position.set(s*.52,1.18,0);a.rotation.z=s*-1.0;g.add(a);const f=new THREE.Mesh(new THREE.CylinderGeometry(.015,.012,.16,5),a.material);f.position.set(s*.75,1.36,0);f.rotation.z=s*-.3;g.add(f);};arm(1);arm(-1);
  if(d.h==='bucket'){const h=new THREE.Mesh(new THREE.CylinderGeometry(.17,.22,.26,14),mat(0xd84a3a));h.position.y=1.86;h.rotation.z=.12;g.add(h);}
  else if(d.h==='beanie'){const h=new THREE.Mesh(new THREE.SphereGeometry(.26,14,8,0,Math.PI*2,0,Math.PI/2),mat(0x3a86d8));h.position.y=1.66;g.add(h);const p=new THREE.Mesh(new THREE.SphereGeometry(.08,8,6),W);p.position.y=1.94;g.add(p);const r=new THREE.Mesh(new THREE.TorusGeometry(.25,.045,6,18),mat(0xffffff));r.rotation.x=Math.PI/2;r.position.y=1.68;g.add(r);}
  else if(d.h==='gat'){const br=new THREE.Mesh(new THREE.CylinderGeometry(.46,.46,.02,24),mat(0x1a1a1a));br.position.y=1.78;g.add(br);const cr=new THREE.Mesh(new THREE.CylinderGeometry(.15,.18,.26,16),br.material);cr.position.y=1.92;g.add(cr);}
  g.position.set(+d.x||0,0,+d.z||0);g.rotation.y=+d.ry||0;g.userData.sm=d.id;
  if(grow){g.scale.setScalar(.01);g.userData.grow=performance.now();}
  return g;}
function nameTag(d){try{const L=makeLabel(`${d.nk||'친구'}의 눈사람`);L.sprite.scale.multiplyScalar(.7);L.sprite.position.set(+d.x||0,2.35,+d.z||0);return L.sprite;}catch(e){return null;}}
function renderSnowmen(){if(smGroup){scene.remove(smGroup);smGroup=null;}if(!isSnow())return;smGroup=new THREE.Group();const lim=Date.now()-7*864e5;
  SM.filter(d=>(+d.ts||0)>lim).slice(0,30).forEach(d=>{const g=makeSnowman(d,d._new);d._new=false;smGroup.add(g);const t=nameTag(d);if(t)smGroup.add(t);});scene.add(smGroup);}
function subSnow(){if(smSub||!DB||MODE!=='shared')return;smSub=true;try{DB.collection('snowmen').orderBy('ts','desc').limit(40).onSnapshot(s=>{const old=new Set(SM.map(d=>d.id));SM=s.docs.map(d=>Object.assign({id:d.id},d.data()));SM.forEach(d=>{if(!old.has(d.id)&&Date.now()-(+d.ts||0)<8000)d._new=true;});renderSnowmen();});}catch(e){smSub=false;}}
const pick=document.createElement('div');pick.id='snPick';document.body.appendChild(pick);let PK={h:'bucket',c:0};
function openPick(){pick.innerHTML=`<div class="card"><h4>⛄ 눈사람 만들기</h4><small>모자</small><div class="row">${HATS.map(([k,l])=>`<button data-h="${k}" class="${PK.h===k?'on':''}">${l}</button>`).join('')}</div><small>목도리</small><div class="row">${SCARF.map(([c,l],i)=>`<button data-c="${i}" class="${PK.c===i?'on':''}" style="color:#${c.toString(16).padStart(6,'0')}">● ${l}</button>`).join('')}</div><div class="go"><button class="ghost" data-x>취소</button><button class="primary" data-go>굴려서 만들기</button></div></div>`;pick.classList.add('show');}
pick.addEventListener('click',async e=>{const t=e.target;if(t===pick||t.closest('[data-x]')){pick.classList.remove('show');return;}const h=t.closest('[data-h]');if(h){PK.h=h.dataset.h;openPick();return;}const c=t.closest('[data-c]');if(c){PK.c=+c.dataset.c;openPick();return;}
  if(t.closest('[data-go]')){pick.classList.remove('show');buildSnowman();}});
async function buildSnowman(){const p=me.root.position,ry=me.root.rotation.y;let x=p.x-Math.sin(ry)*1.5,z=p.z-Math.cos(ry)*1.5;if(typeof blockedAt==='function'&&blockedAt(x,z)&&typeof nearFree==='function'){const f=nearFree(x,z);if(f){x=f.x;z=f.z;}}
  const d={by:MYID,ts:Date.now(),x:+x.toFixed(2),z:+z.toFixed(2),ry:+(Math.atan2(p.x-x,p.z-z)).toFixed(2),h:PK.h,c:PK.c,nk:String(ST.nick||'').slice(0,12)};
  try{playEmote(me,'wave');}catch(e){}
  if(DB&&MODE==='shared'){try{const mine=SM.filter(s=>s.by===MYID).sort((a,b)=>a.ts-b.ts);if(mine.length>=2){for(const o of mine.slice(0,mine.length-1))await DB.collection('snowmen').doc(o.id).delete();}await DB.collection('snowmen').add(d);toast('⛄ 눈사람을 만들었어요!<small>친구들 화면에도 보여요 · 한 사람당 2개까지</small>');}catch(e){toast('눈사람을 만들지 못했어요');}}
  else{d.id='l'+Date.now();d._new=true;SM.unshift(d);SM=SM.filter((s,i)=>s.by!==MYID||SM.filter(q=>q.by===MYID).indexOf(s)<2);renderSnowmen();toast('⛄ 눈사람을 만들었어요!');}}
/* ---------- 눈싸움 ---------- */
const BALLS=[];let hits=+(sessionStorage.getItem('snHits')||0),got=+(sessionStorage.getItem('snGot')||0),cool=0;
const ballGeo=new THREE.SphereGeometry(.13,12,10),ballMat=new THREE.MeshLambertMaterial({color:0xffffff});
function score(){const s=document.getElementById('snScore');s.textContent=(hits||got)?`❄️ 맞힘 ${hits} · 맞음 ${got}`:'';}
function posOf(id){if(id===MYID)return me.root.position;const r=Object.values(REMOTES).find(r=>r.by===id&&!r.away&&r.A&&r.A.root.visible);return r?r.A.root.position:null;}
function launch(b){const m=new THREE.Mesh(ballGeo,ballMat);m.position.set(b.x,1.15,b.z);scene.add(m);BALLS.push({m,b,t0:performance.now(),dur:Math.max(450,Math.min(1100,Math.hypot(b.tx-b.x,b.tz-b.z)*95))});}
function land(o){const b=o.b;scene.remove(o.m);puff(b.tx,b.tz);
  if(b.tid===MYID&&b.by!==MYID){const p=me.root.position;if(Math.hypot(p.x-b.tx,p.z-b.tz)<1.3){got++;sessionStorage.setItem('snGot',got);splatMe();try{playEmote(me,'jump');}catch(e){}toast(`❄️ ${E(nameOf(b.by,b.nk))}님의 눈덩이에 맞았어요!`);}else toast('💨 휙! 눈덩이를 피했어요');score();}
  if(b.by===MYID&&b.tid){const q=posOf(b.tid);if(q&&Math.hypot(q.x-b.tx,q.z-b.tz)<1.3){hits++;sessionStorage.setItem('snHits',hits);toast('🎯 명중!');}else toast('아깝다! 살짝 빗나갔어요');score();}}
function puff(x,z){for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.06,6,5),ballMat);m.position.set(x,1,z);m.userData.v=[(Math.random()-.5)*2.4,Math.random()*2+1,(Math.random()-.5)*2.4];m.userData.t=performance.now();scene.add(m);BALLS.push({m,puff:true});}}
function splatMe(){splat.innerHTML='';for(let i=0;i<7;i++){const s=document.createElement('i');const r=60+Math.random()*120;s.style.cssText=`width:${r}px;height:${r*.85}px;left:${10+Math.random()*75}%;top:${10+Math.random()*70}%;transform:translate(-50%,-50%) rotate(${Math.random()*90}deg)`;splat.appendChild(s);}splat.classList.add('on');setTimeout(()=>splat.classList.remove('on'),700);}
(function loop(){requestAnimationFrame(loop);const now=performance.now();
  for(let i=BALLS.length-1;i>=0;i--){const o=BALLS[i];
    if(o.puff){const u=o.m.userData,dt=(now-u.t)/1000;o.m.position.x+=u.v[0]*.016;o.m.position.z+=u.v[2]*.016;o.m.position.y=1+u.v[1]*dt-4.9*dt*dt;if(dt>.6||o.m.position.y<0){scene.remove(o.m);BALLS.splice(i,1);}continue;}
    const k=Math.min(1,(now-o.t0)/o.dur);const b=o.b;o.m.position.set(b.x+(b.tx-b.x)*k,1.15+Math.sin(k*Math.PI)*1.1-k*.2,b.z+(b.tz-b.z)*k);if(k>=1){BALLS.splice(i,1);land(o);}}
  if(smGroup)smGroup.children.forEach(g=>{if(g.userData.grow){const k=Math.min(1,(now-g.userData.grow)/1800);const e=1-Math.pow(1-k,3);g.scale.setScalar(Math.max(.01,e));if(k>=1)g.userData.grow=0;}});
  const show=isSnow()&&window.__entered&&ST.sitting<0&&!document.querySelector('.modal.show');if(bar.classList.contains('show')!==show)bar.classList.toggle('show',show);
  const bb=document.getElementById('snBall');if(bb)bb.classList.toggle('cool',now<cool);})();
function throwBall(){if(performance.now()<cool)return;cool=performance.now()+700;const p=me.root.position,ry=me.root.rotation.y;const fx=-Math.sin(ry),fz=-Math.cos(ry);
  let best=null;Object.values(REMOTES).forEach(r=>{if(r.away||!r.A||!r.A.root.visible||!r.pr||r.pr.sp!=='campus')return;const q=r.A.root.position;const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz);if(d<.6||d>11)return;const cos=(dx*fx+dz*fz)/d;const sc=cos*1.2-d/22;if(cos>.6&&(!best||sc>best.sc))best={r,sc,q};});
  let tx,tz,tid='';if(best){tx=best.q.x;tz=best.q.z;tid=best.r.by;me.root.rotation.y=Math.atan2(-(tx-p.x),-(tz-p.z));}else{tx=p.x+fx*7;tz=p.z+fz*7;}
  const b={x:+p.x.toFixed(2),z:+p.z.toFixed(2),tx:+tx.toFixed(2),tz:+tz.toFixed(2),tid,by:MYID,nk:String(ST.nick||'').slice(0,12)};
  try{playEmote(me,'wave');}catch(e){}launch(b);try{pushPresence(true);}catch(e){}
  if(ROOM&&ROOM.connected())ROOM.emit('chat',{t:'',sp:'campus',sb:b}).catch(()=>{});}
window.__snowRecv=(m)=>{const b=m.data&&m.data.sb;if(!b||m.isMe)return;if(ST.space!=='campus')return;const ok=['x','z','tx','tz'].every(k=>Number.isFinite(+b[k]));if(!ok)return;launch({x:+b.x,z:+b.z,tx:+b.tx,tz:+b.tz,tid:String(b.tid||''),by:m.by||b.by,nk:String(b.nk||'')});};
document.getElementById('snMan').addEventListener('click',openPick);
document.getElementById('snBall').addEventListener('click',throwBall);
document.addEventListener('keydown',e=>{if(e.code==='KeyF'&&isSnow()&&!/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||'')&&ST.sitting<0)throwBall();});
/* 마당 들어올 때마다 눈사람 다시 그리기 */
let lastSp='',lastSnow=null;setInterval(()=>{subSnow();const k=ST.space+'|'+isSnow();if(k!==lastSp){lastSp=k;renderSnowmen();}},800);
score();
window.__snowTest={build:buildSnowman,throwBall,SM:()=>SM};
})();
