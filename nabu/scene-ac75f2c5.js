/* Nabu's 3D world. The flat drawing stays underneath as the fallback and as the keyboard controls. */
(()=>{
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const off=()=>{globalThis.nabu3=null;$('cv').hidden=true;$('stage').classList.remove('d3');$('hi').style.left=$('hi').style.top=$('hi').style.opacity=''};
function world(){
 const T=THREE,cv=$('cv'),st=$('stage'),say=$('hi'),R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
 R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(22,1,.1,90),root=new T.Group();sc.add(root);
 sc.add(new T.HemisphereLight(0xffffff,0x9fc6ff,.62));const key=new T.DirectionalLight(0xfff1d6,.85);key.position.set(-4,8,7);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-5,right:5,top:6,bottom:-3,far:24});key.shadow.radius=5;key.shadow.bias=-.0008;key.shadow.normalBias=.02;sc.add(key);
 const rim=new T.DirectionalLight(0xbfe0ff,.35);rim.position.set(5,4,-4);sc.add(rim);
 const col=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o)=>new T.MeshStandardMaterial({color:col(c),roughness:.55,...o});
 const mesh=(g,m,p,to=root,s)=>{const o=new T.Mesh(g,m.isMaterial||Array.isArray(m)?m:mat(m));o.position.set(...p);if(s)o.scale.set(...s);o.castShadow=o.receiveShadow=true;to.add(o);return o};
 const grp=(p,to=root)=>{const g=new T.Group();g.position.set(...p);to.add(g);return g};
 const ball=new T.SphereGeometry(1,28,20),cyl=new T.CylinderGeometry(1,1,1,28),box=(w,h,d)=>new T.BoxGeometry(w,h,d);
 const cap=(r,l)=>{const a=[];for(let i=0;i<=8;i++){const t=i/8*Math.PI/2;a.push(new T.Vector2(Math.sin(t)*r,-l/2-Math.cos(t)*r))}for(let i=0;i<=8;i++){const t=i/8*Math.PI/2;a.push(new T.Vector2(Math.cos(t)*r,l/2+Math.sin(t)*r))}return new T.LatheGeometry(a,20)};
 const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
 const FONT='"Plus Jakarta Sans",system-ui,sans-serif',D=1.2,top=i=>.92+i*.42,X=i=>(i-2)*1.04;

 /* money: paper edges and printed notes */
 const edge=(a,b)=>tex(256,64,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let y=2;y<h;y+=4){g.strokeStyle=b;g.globalAlpha=.35+Math.random()*.5;g.lineWidth=1+Math.random();g.beginPath();g.moveTo(0,y+Math.random()*2);g.quadraticCurveTo(w/2,y+Math.random()*4-2,w,y+Math.random()*2);g.stroke()}});
 const print=(g,x,y,w,h,a,b,c)=>{g.fillStyle=a;g.fillRect(x,y,w,h);g.strokeStyle=c;g.lineWidth=5;g.strokeRect(x+10,y+10,w-20,h-20);g.lineWidth=2;g.strokeRect(x+18,y+18,w-36,h-36);for(let i=0;i<7;i++){g.beginPath();for(let q=0;q<=w-60;q+=8)g.lineTo(x+30+q,y+h*.25+i*h*.085+Math.sin(q/22+i)*5);g.globalAlpha=.4;g.stroke()}g.globalAlpha=1;g.fillStyle=b;g.beginPath();g.ellipse(x+w/2,y+h/2,w*.15,h*.34,0,0,7);g.fill();g.lineWidth=5;g.stroke();g.fillStyle=c;g.font=`800 ${h*.42}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('N',x+w/2,y+h/2+3)};
 const note=(a,b,c)=>tex(512,240,g=>print(g,0,0,512,240,a,b,c)),tops=(a,b,c)=>tex(512,612,g=>{print(g,0,0,512,306,a,b,c);print(g,0,306,512,306,a,b,c)});
 const kinds=[['#dfeccb','#5c8f63','#a6d596','#dcf3cd','#2c7447'],['#dde3ea','#8792a3','#c6ced9','#e8edf3','#737f92']].map(([a,b,c,d,e])=>({side:mat('#fff',{map:edge(a,b),roughness:.8}),top:mat('#fff',{map:tops(c,d,e),roughness:.7})}));
 const noteM=new T.MeshStandardMaterial({map:note('#a6d596','#dcf3cd','#2c7447'),side:T.DoubleSide,roughness:.7}),paper=[mat('#fff3d6',{roughness:.8}),mat('#eef1f6',{roughness:.8}),mat('#ffcf3d',{roughness:.6})];
 const gold=mat('#ffb51f',{roughness:.28,metalness:.25}),gold2=mat('#ffd860',{roughness:.35}),coinG=new T.CylinderGeometry(.17,.17,.05,32);

 /* floating island */
 const isl=grp([0,0,0]);mesh(new T.CylinderGeometry(3.12,3.02,.2,64),'#62b947',[0,-.1,0],isl,[1,1,.56]);mesh(new T.CylinderGeometry(3.02,2.55,.34,48),'#a8683a',[0,-.36,0],isl,[1,1,.55]);mesh(new T.CylinderGeometry(2.55,1.5,.42,32),'#8a5130',[0,-.72,0],isl,[1,1,.52]);
 for(let i=0;i<26;i++){const a=i*2.4,r=2.55+(i%4)*.12,z=Math.sin(a)*r*.54;if(z>-.2)for(const q of[-1,0,1]){const b=mesh(new T.ConeGeometry(.022,.15,5),i%2?'#4fa339':'#7fd05c',[Math.cos(a)*r+q*.035,.06,z],isl);b.rotation.z=-q*.35;b.castShadow=false}}

 /* stairs made of banded cash */
 const steps=[0,1,2,3,4].map(i=>{const g=grp([X(i),0,0]),H=top(i),lh=.6,n=i,th=n?(H-.68)/n:0,bs=[];
  const bundle=(y,t,jx,ry,strap)=>{const b=grp([jx,y+t/2,0],g);b.rotation.y=ry;const m=mesh(box(.99,t-.012,D),[0,0,0,0,0,0].map(()=>kinds[0].side),[0,0,0],b);m.userData.i=i;bs.push(m);if(strap){const s=mesh(box(.24,t+.004,D+.02),paper[0],[0,0,0],b);s.userData.i=i;bs.push(s)}return m};
  for(let q=0;q<n;q++)bundle(q*th,th,(q%2?-.018:.018)*(i%2?1:-1),(q%2?.03:-.03),1);
  const up=bundle(H-.68,.68,0,0,0);up.material=[0,1,2,3,4,5].map(f=>f===2?kinds[0].top:kinds[0].side);
  const loose=mesh(new T.PlaneGeometry(.96,.5),noteM,[.03,H+.006,.22],g);loose.rotation.set(-Math.PI/2,0,.16);loose.castShadow=false;loose.userData.i=i;
  const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*lh/1.03);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;
  const front=mesh(box(1.03,lh,.03),[1,1,1,1,0,1].map(f=>f?paper[0]:mat('#fff',{map:t,roughness:.8})),[0,H-.36,D/2+.012],g);front.userData.i=i;for(const s of[-1,1])mesh(box(.03,lh,D+.02),paper[0],[s*.505,H-.36,0],g).userData.i=i;
  const pile=grp([0,0,0],g);for(let q=0;q<4;q++)mesh(coinG,gold,[-.33+.02*(q%2),H+.03+q*.053,.36],pile);
  return{g,c,t,bs,front,up,loose,pile,hit:-9,lift:0}});

 /* home at the top */
 const home=grp([.1,top(4),-.2],steps[4].g);mesh(box(.62,.46,.5),'#fff6e3',[0,.23,0],home);const roof=mesh(new T.ConeGeometry(.56,.36,4),'#ffcf3d',[0,.64,0],home);roof.rotation.y=Math.PI/4;mesh(box(.1,.26,.1),'#d9c7a5',[.19,.72,-.06],home);const door=grp([-.075,.15,.255],home);mesh(box(.15,.29,.025),'#1552c0',[.075,0,0],door);mesh(ball,gold,[.12,0,.02],door,[.012,.012,.012]);
 const winM=mat('#9fd0ff',{emissive:col('#ffcb45'),emissiveIntensity:0});for(const x of[-.2,.2])mesh(box(.12,.12,.02),winM,[x,.27,.255],home);const smoke=[0,1,2].map(()=>{const m=mesh(ball,mat('#fff',{transparent:true,opacity:0}),[0,0,0],home,[.07,.07,.07]);m.castShadow=m.receiveShadow=false;return m});

 /* money tree */
 const tree=grp([2.86,0,.42]);mesh(new T.CylinderGeometry(.055,.085,.7,12),'#8a5630',[0,.35,0],tree);const crown=grp([0,.62,0],tree);for(const[x,y,z,s]of[[0,.24,0,.32],[-.2,.1,.05,.23],[.2,.12,.03,.24],[.03,.46,-.02,.22]])mesh(ball,'#3fae58',[x,y,z],crown,[s,s*.92,s]);
 const fruit=[[-.2,.16,.24],[.14,.26,.29],[.0,.03,.27],[.3,.08,.18],[.04,.5,.19],[-.12,.4,.24]].map(p=>{const m=mesh(coinG,gold,p,crown,[.42,.7,.42]);m.rotation.x=1.35;return m});

 /* piggy bank */
 const pig=grp([-2.72,0,.78]),P='#a9c6f3',P2='#7fa3de',pb=grp([0,0,0],pig);mesh(ball,P,[0,.27,0],pb,[.3,.25,.25]);for(const x of[-.15,.15])for(const z of[-.1,.12])mesh(cap(.05,.06),P2,[x,.07,z],pb);mesh(ball,P,[.2,.34,.1],pb,[.18,.17,.17]);const sn=mesh(cyl,P2,[.24,.32,.275],pb,[.075,.05,.062]);sn.rotation.x=Math.PI/2;for(const x of[.215,.268])mesh(ball,'#17356f',[x,.32,.302],pb,[.012,.018,.006]);
 for(const x of[.13,.32]){mesh(ball,'#17356f',[x,.41,.25],pb,[.022,.03,.014]);mesh(new T.ConeGeometry(.055,.11,4),P2,[x-.02,.53,.06],pb)}mesh(box(.15,.015,.04),'#17356f',[-.05,.515,0],pb);const tail=mesh(new T.TorusGeometry(.045,.014,8,16,5),P2,[-.31,.3,0],pb);const pc=mesh(coinG,gold,[-.05,-9,0],pig,[.75,1,.75]);pc.rotation.x=Math.PI/2;

 /* sky */
 const cloud=(p,s,c)=>{const g=grp(p);g.scale.setScalar(s);const m=mat(c,{roughness:1});for(const[a,b,q]of[[0,0,.36],[-.36,-.07,.26],[.38,-.05,.28],[.12,.17,.27],[-.16,.13,.22]]){const o=mesh(ball,m,[a,b,0],g,[q,q*.84,q*.7]);o.castShadow=o.receiveShadow=false}return g};
 const clouds=[cloud([-1.2,4.65,-1.8],.62,'#fff'),cloud([-2.75,3.25,-1.8],.5,'#fff'),cloud([2.7,4.7,-1.8],.5,'#fff')];
 const sun=grp([1.35,4.45,-2.4]),sunM=new T.MeshBasicMaterial({color:col('#ffd23f')});const disc=new T.Mesh(ball,sunM);disc.scale.set(.36,.36,.1);sun.add(disc);for(let i=0;i<10;i++){const m=new T.Mesh(cap(.032,.12),sunM),a=i/10*6.283;m.position.set(Math.cos(a)*.54,Math.sin(a)*.54,0);m.rotation.z=a-Math.PI/2;sun.add(m)}
 const storm=cloud([0,9,0],.95,'#5f6f8c'),dropM=new T.MeshBasicMaterial({color:col('#cfe6ff')}),drops=[...Array(30)].map(()=>{const m=new T.Mesh(box(.014,.15,.014),dropM);root.add(m);return{m,x:(Math.random()-.5)*1.15,z:(Math.random()-.5)*.7,t:Math.random()}});

 /* Nabu: the same man of about 25 as in the drawings */
 const me=grp([0,0,0]),hip=grp([0,.58,0],me),SKIN=mat('#e3b48c',{roughness:.7}),COAT=mat('#ffcf3d',{roughness:.8}),COAT2=mat('#f2b92c',{roughness:.8}),HAIR=mat('#2b2124',{roughness:.7}),JEAN=mat('#8fb0e3',{roughness:.85}),WHITE=mat('#ffffff',{roughness:.5}),INK=mat('#2b2124',{roughness:.4}),LIP=mat('#8a4a35');
 const leg=s=>{const g=grp([s*.075,0,0],hip);mesh(cap(.069,.4),JEAN,[0,-.235,0],g);const sh=grp([0,-.535,.03],g);mesh(ball,WHITE,[0,0,.015],sh,[.066,.045,.115]);mesh(ball,mat('#17356f'),[0,-.027,.015],sh,[.069,.018,.119]);return g},lL=leg(-1),lR=leg(1);
 const prof=k=>[[.138,-.05],[.15,-.01],[.15,.12],[.164,.28],[.163,.34],[.14,.385],[.09,.42],[.05,.44]].map(a=>new T.Vector2(a[0]*k,a[1])),tor=grp([0,.01,0],hip),wrap=(m,k,a,b,pts)=>mesh(new T.LatheGeometry(pts||prof(k),30,a,b),m,[0,0,0],tor,[1,1,.72]);
 wrap(WHITE,.97,0,6.284);wrap(mat('#ffcf3d',{roughness:.8,side:T.DoubleSide}),1.05,.4,5.483);wrap(mat('#f2b92c',{roughness:.8,side:T.DoubleSide}),1,.4,5.483,[[.146,-.075],[.164,-.07],[.166,-.03],[.16,-.022]].map(a=>new T.Vector2(...a)));
 for(const s of[-1,1]){const m=mesh(cap(.02,.1),COAT2,[s*.066,.375,.083],tor,[1,1,.6]);m.rotation.set(-.5,0,s*.32)}mesh(new T.TorusGeometry(.072,.022,10,20,Math.PI),COAT2,[0,.425,-.01],tor).rotation.set(-1.35,0,0);
 const head=grp([0,.43,0],tor),hd=grp([0,.2,.012],head);mesh(cap(.05,.08),SKIN,[0,.02,0],head);const skull=new T.SphereGeometry(1,36,28),sp=skull.attributes.position;for(let i=0;i<sp.count;i++){const y=sp.getY(i),k=y<0?1-.2*y*y:1;sp.setXYZ(i,sp.getX(i)*.125*k,y*(y<0?.168:.146),sp.getZ(i)*.132*k)}skull.computeVertexNormals();mesh(skull,SKIN,[0,.012,0],hd);for(const s of[-1,1])mesh(ball,SKIN,[s*.126,-.01,-.005],hd,[.018,.034,.024]);
 mesh(new T.SphereGeometry(1,32,20,0,6.283,0,1.5),HAIR,[0,.03,-.014],hd,[.139,.15,.146]).rotation.x=-.42;for(const[x,y,z,a,l,w]of[[-.05,.148,.082,1.25,.09,.036],[.035,.158,.075,1.45,.1,.04],[.085,.13,.07,.75,.05,.034],[-.095,.115,.062,-.55,.04,.028],[0,.175,.02,1.5,.12,.04]]){const m=mesh(cap(w,l),HAIR,[x,y,z],hd);m.rotation.set(.25,0,a)}for(const s of[-1,1])mesh(ball,HAIR,[s*.121,.04,.022],hd,[.014,.045,.03]);
 const eyes=grp([0,.005,.126],hd);for(const s of[-1,1])mesh(ball,INK,[s*.045,0,0],eyes,[.0125,.017,.008]);
 const lids=grp([0,.002,.128],hd);for(const s of[-1,1])mesh(cap(.004,.022),INK,[s*.045,0,0],lids).rotation.z=Math.PI/2;lids.visible=false;
 const brow=[-1,1].map(s=>{const m=mesh(cap(.0065,.032),HAIR,[s*.047,.048,.121],hd);m.rotation.z=Math.PI/2;return m});mesh(ball,SKIN,[0,-.022,.133],hd,[.013,.022,.016]);
 const smile=mesh(new T.TorusGeometry(.034,.0055,8,18,2.3),LIP,[0,-.045,.114],hd);smile.rotation.set(.25,0,Math.PI+.42);const sad=mesh(new T.TorusGeometry(.03,.0055,8,18,1.9),LIP,[0,-.104,.1],hd);sad.rotation.set(.3,0,.62);const grin=grp([0,-.06,.108],hd);const gm=mesh(new T.CylinderGeometry(.037,.037,.02,24,1,false,-Math.PI/2,Math.PI),WHITE,[0,0,0],grin);gm.rotation.x=Math.PI/2;
 const arm=s=>{const g=grp([s*.156,.336,0],tor);mesh(cap(.048,.15),COAT,[0,-.09,0],g);const e=grp([0,-.2,0],g);mesh(cap(.0455,.12),COAT,[0,-.06,0],e);mesh(cyl,COAT2,[0,-.128,0],e,[.0465,.03,.0465]);mesh(ball,SKIN,[0,-.185,.004],e,[.034,.05,.026]);mesh(cap(.011,.03),SKIN,[-s*.026,-.172,.016],e).rotation.z=-s*.5;return{g,e}},aL=arm(-1),aR=arm(1);
 const umb=grp([0,-.19,.02],aR.e);mesh(cyl,'#e4edfa',[0,.42,0],umb,[.012,1,.012]);const can=grp([0,.9,0],umb);for(let i=0;i<8;i++){const m=mesh(new T.SphereGeometry(.62,8,8,i/8*6.283,6.283/8,0,1.12),mat(i%2?'#ffffff':'#ffcf3d',{side:T.DoubleSide}),[0,-.5,0],can,[1,.8,1]);m.castShadow=false}umb.scale.setScalar(.001);
 const what=(()=>{const m=new T.Sprite(new T.SpriteMaterial({map:tex(128,128,g=>{g.fillStyle='#ffcf3d';g.font=`800 120px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('?',64,70)}),transparent:true}));m.scale.setScalar(.42);m.visible=false;root.add(m);return m})();

 /* flying notes and coins */
 const bits=[...Array(44)].map((_,i)=>{const n=i<22,m=n?mesh(new T.PlaneGeometry(.34,.16),noteM,[0,-9,0]):mesh(coinG,gold,[0,-9,0],root,[.6,.8,.6]);m.castShadow=false;return{m,n,v:[0,0,0],t:9,s:Math.random()*6}});let nx={true:0,false:0};
 const toss=(n,x,y,z,vx,vy,vz)=>{const l=bits.filter(b=>b.n===n),b=l[nx[n]++%l.length];b.m.position.set(x,y,z);b.v=[vx,vy,vz];b.t=0},rnd=a=>(Math.random()-.5)*2*a;
 const burst=(x,y,z,c=9,n=9)=>{if(still)return;for(let i=0;i<c;i++)toss(false,x,y,z,rnd(1.5),2+Math.random()*1.8,rnd(.8)+.5);for(let i=0;i<n;i++)toss(true,x,y,z,rnd(1.7),1.7+Math.random()*1.9,rnd(.8)+.5)};

 let fw=0,fh=0,cur=null,at=0,to=0,from=0,t0=-9,clock=0,last=0,raf=0,seen=false,landed=true,first=true,yaw=0,want=0,drag=null,look=0,lk=0,blink=2,act=null,turn=0,idle=6,mood='',wet=0,T1={pig:-9,tree:-9,home:-9,cloud:-9},lit=0;
 const jug=[0,1,2].map(()=>{const m=mesh(coinG,gold,[0,-9,0],root,[.62,.8,.62]);m.rotation.x=1.3;return m}),head3=new T.Vector3(),ease=q=>q*q*(3-2*q),mix=(a,b,u)=>a+(b-a)*u,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const face=f=>{smile.visible=f==='smile';sad.visible=f==='sad';grin.visible=f==='grin';brow.forEach((b,i)=>{b.rotation.z=Math.PI/2+(f==='sad'?(i?-.3:.3):0);b.position.y=.048+(f==='grin'?.008:0)})};
 const place=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;root.updateMatrixWorld();head3.set(X(to),top(to)+1.9+(mood==='rain'?1.35:0),.25);root.localToWorld(head3).project(cam);const x=(head3.x+1)/2*w,y=(1-head3.y)/2*h,b=say.offsetWidth,l=clamp(x-b*(to/5+.1),12,w-b-12);say.style.left=l+'px';say.style.top=Math.max(4,y-say.offsetHeight-12)+'px';say.style.setProperty('--tx',clamp(x-l,22,b-22)+'px')};
 const fit=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h||w===fw&&h===fh)return;fw=w;fh=h;R.setSize(w,h,false);cam.aspect=w/h;const res=clamp(70/h,.12,.28),v=Math.max(4.75/(1-res),6.42/cam.aspect),d=v/2/Math.tan(11*Math.PI/180)+.8,y=v/2-.72;cam.position.set(0,y+d*.17,d);cam.lookAt(0,y,0);cam.updateMatrixWorld();cam.updateProjectionMatrix();place();if(last)R.render(sc,cam);wake()}; // a new size wipes the canvas, so draw at once: waiting for the next frame shows an empty picture
 const wake=()=>{if(!raf&&seen&&!document.hidden)raf=requestAnimationFrame(tick)};
 const label=(o,i,s)=>{const g=o.c.getContext('2d'),w=256,h=o.c.height,now=s.n===i+1,done=s.n>i+1,offs=s.n&&i+1>s.n;g.fillStyle=now?'#ffcf3d':offs?'#eef1f6':'#fff3d6';g.fillRect(0,0,w,h);g.fillStyle='#1c2440';g.textAlign='center';g.textBaseline='alphabetic';const ws=s.N[i].split(' ');let fs=58;const f=()=>g.font=`800 ${fs}px ${FONT}`;f();while(Math.max(...ws.map(x=>g.measureText(x).width))>w-18){fs--;f()}const L=ws.length,y0=L>1?48:62;ws.forEach((x,q)=>{g.fillText(x,w/2,y0+q*48);if(s.sel===i+1){const m=g.measureText(x).width;g.fillRect(w/2-m/2,y0+q*48+7,m,4)}});g.font=`700 38px ${FONT}`;g.fillText(now?s.here:done?s.done:i+1,w/2,y0+L*48-4,w-14);o.t.needsUpdate=true;
  const k=kinds[offs?1:0];o.bs.forEach(b=>{if(b!==o.up&&!b.material.isMaterial)b.material=b.material.map(()=>k.side)});o.up.material=[0,1,2,3,4,5].map(f=>f===2?k.top:k.side);o.loose.visible=!offs;o.pile.visible=done};
 globalThis.nabu3=s=>{const m0=mood;cur=s;mood=s.mood||'';steps.forEach((o,i)=>label(o,i,s));if(s.at!==to){from=Math.round(at);to=s.at;t0=clock;landed=false;act=null;if(still)at=to}if(mood!==m0&&!first){if(mood==='sun')act={k:2,t:clock+.5};if(mood==='rain'||mood==='cloud')act=null}place();wake()};

 const DUR=[2.6,1.05,2.6,1.6];
 function tick(t){raf=0;const dt=Math.min(.05,(t-last)/1000||0);last=t;clock+=dt;const c=clock,m=still?0:c;
  /* climbing */
  const n=Math.max(1,Math.abs(to-from)),u=still?1:Math.min(1,(c-t0)/(n*.46)),v=u*n,q0=Math.min(Math.floor(v),n-1),q=v-q0,dir=Math.sign(to-from),hop=u<1&&dir!==0,a=from+dir*q0,b=q0>=n-1?to:a+dir;at=hop?mix(a,b,ease(q)):to;
  if(!hop&&!landed){landed=true;steps[to].hit=c;if(!first&&cur.n===to+1&&!cur.sel)burst(X(to),top(to)+.9,.4)}first=false;
  const A=act&&c>=act.t&&c<act.t+DUR[act.k]&&!hop?act:null,p=A?(c-A.t)/DUR[A.k]:0;if(act&&c>act.t+DUR[act.k])act=null;
  let y=hop?mix(top(a),top(b),ease(q))+Math.sin(q*Math.PI)*.5:top(to),ry=hop?dir*.75:Math.sin(m*.7)*.12,rx=0,sq=1+Math.sin(m*3.6)*.012,lx=0,aLz=-.13,aRz=.13,aLx=0,aRx=0,eL=-.22,eR=-.22,eZ=0,mouth='smile',hx=0,hz=Math.sin(m*1.1)*.05,lA=0,lB=0,ox=0;
  if(hop){aLz=-2.1;aRz=2.1;lA=-.7;lB=.5;sq=1.05;mouth='grin'}
  else if(A&&A.k===0){const k=c*7;aLx=-1.0+Math.sin(k)*.35;aRx=-1.0-Math.sin(k)*.35;eL=eR=-.75;aLz=-.15;aRz=.15;mouth='grin';hx=-.18;ry=0}
  else if(A&&A.k===1){const j=Math.sin(p*Math.PI);y+=j*1.05;rx=-ease(clamp((p-.12)/.76,0,1))*Math.PI*2;aLz=-2.4*j-.3;aRz=2.4*j+.3;lA=lB=-1.1*j;eL=eR=-.9*j;mouth='grin';ry=0}
  else if(A&&A.k===2){const k=p*Math.PI*8;ox=Math.sin(k/2)*.1;ry=Math.sin(k/2)*.45;y+=Math.abs(Math.sin(k))*.09;aLz=-2.3+Math.sin(k)*.55;aRz=2.3+Math.sin(k)*.55;lA=Math.sin(k)*.45;lB=-lA;hz=Math.sin(k)*.16;mouth='grin'}
  else if(A&&A.k===3){const j=Math.sin(Math.min(1,p*1.6)*Math.PI);aLz=-.3-2.4*j;aRz=.3+2.4*j;y+=j*.16;hx=-.3*j;mouth='grin';ry=0;if(!A.go&&p>.2){A.go=1;burst(X(to),y+1.3,.3,5,17)}}
  else if(mood==='rain'){aRz=.12;aRx=-.75;eR=-1.0;mouth='sad';ox=still?0:Math.sin(c*34)*.006;hx=.1}
  else if(mood==='q'){aRx=-1.2;eR=-1.95;eZ=-.68;hz=.08+Math.sin(m*1.6)*.03}
  else{const w=still?0:(c%6.5);if(w>4.3&&w<6){aRz=2.55+Math.sin(c*11)*.28;eR=-.25;mouth='grin'}else if(mood==='cloud')mouth='smile'}
  if(!A&&!hop&&!still&&mood!=='rain'){idle-=dt;if(idle<0){idle=9+Math.random()*5;[()=>T1.pig=c,()=>T1.home=c][turn%2]()}}
  me.position.set(X(at)+.06+ox,y*(hop?1:1),.26);const P0=.8;/* spin around the belly */me.position.y+=P0*(1-Math.cos(rx));me.position.z+=-P0*Math.sin(rx);me.rotation.set(rx,ry,0);me.scale.set(1.3*(2-sq),1.3*sq,1.3*(2-sq));
  lL.rotation.x=lA;lR.rotation.x=lB;aL.g.rotation.set(aLx,0,aLz);aR.g.rotation.set(aRx,0,aRz);aL.e.rotation.set(eL,0,0);aR.e.rotation.set(eR,0,eZ);lk+=(look-lk)*.08;head.rotation.set(hx,hop?0:lk*.55-ry*.4,hz);face(mouth);const so=A?'0':'1';if(say.style.opacity!==so)say.style.opacity=so;
  blink-=dt;if(blink<0)blink=2.2+Math.random()*3;const sh=!still&&blink<.13;eyes.visible=!sh;lids.visible=sh;
  const uW=mood==='rain'?1:0;wet+=(uW-wet)*(still?1:Math.min(1,dt*5));umb.scale.setScalar(Math.max(.001,wet*.9));umb.visible=wet>.02;umb.rotation.x=-(aRx+eR);
  what.visible=mood==='q'&&!A&&!hop;what.position.set(X(to)+.5,top(to)+1.75+Math.sin(m*2.4)*.05,.4);
  jug.forEach((o,i)=>{if(A&&A.k===0&&p>.06&&p<.95){const f=(c*1.15+i/3)%1;o.position.set(X(to)+.06+Math.cos(f*Math.PI)*.27*(Math.floor(c*1.15+i/3)%2?1:-1),y+1.05+Math.sin(f*Math.PI)*1.15,.8);o.rotation.z=c*9}else o.position.y=-9});
  /* pig: a coin drops in, it swells and hops */
  const pj=c-T1.pig,pf=pj<.55;pc.position.y=pf?mix(1.5,.5,(pj/.55)**2):-9;pc.position.x=-.05;const pw=pj>.5&&pj<1.5?Math.exp(-(pj-.5)*4)*Math.cos((pj-.5)*22)*.2:0;pb.scale.set(1+pw,1-pw,1+pw);pb.position.y=pj>.6&&pj<1.4?Math.abs(Math.sin((pj-.6)/.8*Math.PI*2))*.24:still?0:Math.abs(Math.sin(c*1.6))*.015;pb.rotation.z=Math.sin(m*1.6)*.03;tail.rotation.x=Math.sin(m*9)*.4;pig.rotation.y=.25+(pj<1.4?Math.sin(pj*9)*.12:0);
  /* tree shakes coins loose */
  const tj=c-T1.tree;crown.rotation.z=Math.sin(m*1.3)*.035+(tj<1.1?Math.sin(tj*32)*.13*(1-tj/1.1):0);if(tj<.9&&!T1.tg){T1.tg=1;for(let i=0;i<10&&!still;i++)toss(false,2.86+rnd(.35),.95+Math.random()*.4,.55,rnd(.5),.6+Math.random(),.5+Math.random()*.5)}if(tj>1)T1.tg=0;fruit.forEach((o,i)=>o.scale.setScalar(tj<1.6?Math.max(.001,clamp((tj-.7)/.9,0,1))*.5:.5));
  /* house wakes up */
  const hj=c-T1.home,on=hj<4?1:mood==='rain'?.7:0;lit+=(on-lit)*.12;winM.emissiveIntensity=lit;door.rotation.y=hj<4?-1.5*Math.min(1,hj*3)*(hj>3.4?(4-hj)/.6:1):0;smoke.forEach((o,i)=>{const f=(c*.35+i/3)%1;o.position.set(.19+Math.sin(f*5+i)*.05+f*.12,.88+f*.6,-.06);o.scale.setScalar(.04+f*.08);o.material.opacity=lit*(1-f)*.85});
  /* weather */
  const sunny=mood==='rain'?.0:mood==='sun'?1.18:mood==='cloud'?.75:1;sun.scale.setScalar(mix(sun.scale.x,Math.max(.001,sunny),still?1:.07));sun.rotation.z=m*.25;const cj=c-T1.cloud;clouds.forEach((g,i)=>{g.position.x=[-1.2,-2.75,2.7][i]+Math.sin(m*.3+i*2)*.22;g.scale.setScalar([.62,.5,.5][i]*(cj<.7&&T1.ci===i?1+Math.sin(cj/.7*Math.PI)*.25:1))});
  const sy=top(to)+2.8;storm.position.set(X(at)+Math.sin(m*.9)*.06,mix(9,sy,ease(clamp(wet,0,1))),.1);storm.visible=wet>.03;drops.forEach(o=>{o.t=(o.t+dt*1.9)%1;const yy=sy-.28,rr=Math.hypot(o.x,o.z);o.m.visible=wet>.7&&!still;o.m.position.set(X(at)+o.x*1.05,yy-o.t*(rr>.62?2.2:.35),.2+o.z)});key.intensity=mix(.85,.55,wet);
  steps.forEach((o,i)=>{const h=c-o.hit,L=cur&&cur.sel===i+1?.1:0;o.lift+=(L-o.lift)*.15;o.g.position.z=o.lift;o.g.scale.y=still||h>1?1:1-Math.exp(-h*5)*Math.cos(h*20)*.07});
  bits.forEach(o=>{if(o.t<3.2){o.t+=dt;if(o.n){o.v[1]=Math.max(-.85,o.v[1]-dt*5);o.v[0]*=.985;o.m.position.x+=(o.v[0]+Math.sin(o.t*5+o.s)*.5)*dt;o.m.rotation.set(o.t*4+o.s,o.t*2.4,o.t*1.7)}else{o.v[1]-=dt*7.5;o.m.position.x+=o.v[0]*dt;o.m.rotation.set(o.t*9,0,o.t*6)}o.m.position.y+=o.v[1]*dt;o.m.position.z+=o.v[2]*dt*.5;if(!o.n&&o.m.position.y<.04&&o.m.position.z>.62&&Math.abs(o.m.position.x)<2.9){o.m.position.y=.04;o.v=[o.v[0]*.5,Math.abs(o.v[1])*.35,0]}if(o.t>2.6)o.m.scale.multiplyScalar(.86);else if(o.t<.05)o.m.scale.set(...(o.n?[1,1,1]:[.6,.8,.6]))}else o.m.position.y=-9});
  if(!drag)want*=.95;yaw+=(want-yaw)*.12;root.rotation.y=-.13+yaw+Math.sin(m*.4)*.035;root.position.y=Math.sin(m*.8)*.03;R.render(sc,cam);if(!still||drag||act||wet>.01&&wet<.99)wake()}

 const ray=new T.Raycaster(),hits=e=>{const b=cv.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);const list=[['me',me],['pig',pig],['tree',tree],['home',home],...clouds.map((g,i)=>['c'+i,g]),['storm',storm],['sun',sun],...steps.map((s,i)=>['s'+i,s.g])];let best=null;for(const[k,g]of list){if(!g.visible)continue;const h=ray.intersectObject(g,true)[0];if(h&&(!best||h.distance<best.d-(k[0]==='s'&&k.length===2?0:.0)))best={k,d:h.distance}}return best&&best.k};
 const poke=k=>{if(k==='me'){if(act)return;if(mood==='rain')act={k:1,t:clock};else act={k:turn%4,t:clock};turn++}else if(k==='pig'){T1.pig=clock;if(!still)for(let i=0;i<3;i++)toss(false,-2.72,.7,.9,rnd(.7),1.8+Math.random(),.4)}else if(k==='tree')T1.tree=clock;else if(k==='home')T1.home=clock;else if(k==='sun'){act=act||{k:2,t:clock}}else if(k==='storm'){for(let i=0;i<6&&!still;i++)toss(false,storm.position.x+rnd(.5),storm.position.y-.2,.6,rnd(.4),0,.3)}else if(k[0]==='c'){T1.cloud=clock;T1.ci=+k[1];const g=clouds[T1.ci].position;for(let i=0;i<7&&!still;i++)toss(i%2>0,g.x+rnd(.35),g.y-.2,g.z+.6,rnd(.3),0,.8)}else if(k[0]==='s'){const i=+k[1];steps[i].hit=clock;$('cols').children[i].click()}wake()};
 cv.onpointerdown=e=>{drag={x:e.clientX,y:want,m:0};try{cv.setPointerCapture(e.pointerId)}catch{}wake()};
 cv.onpointermove=e=>{const b=cv.getBoundingClientRect();look=clamp((e.clientX-b.left)/b.width*2-1-X(to)/3.2,-1,1);if(drag){const d=e.clientX-drag.x;drag.m=Math.max(drag.m,Math.abs(d));want=clamp(drag.y+d/240,-.55,.55)}else if(e.pointerType==='mouse')cv.style.cursor=hits(e)?'pointer':'grab'};
 cv.onpointerleave=()=>look=0;cv.onpointerup=cv.onpointercancel=e=>{if(drag&&drag.m<7&&e.type==='pointerup'){const k=hits(e);if(k)poke(k)}drag=null;wake()};
 globalThis.nabuPoke=k=>{turn=k.n??turn;poke(k.k)};
 cv.addEventListener('webglcontextlost',off);document.addEventListener('visibilitychange',wake);
 cv.hidden=false;st.classList.add('d3');to=from=at=nabuS.at;nabu3(nabuS);new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()}).observe(cv);new ResizeObserver(fit).observe(cv);document.fonts?.ready.then(()=>globalThis.nabu3?.(nabuS));
}
const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=()=>{try{world()}catch(e){console.warn('3D is off:',e);off()}};document.head.append(s);
})();
