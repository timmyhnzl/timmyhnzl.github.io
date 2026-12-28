/* The drawings: one set of parts, used in every picture, so everything looks like one app.
   Style: objects. No outlines, flat shapes, soft shadows, one big main object.
   Blue, yellow, white and one warm neutral. Green only for money, red only for warnings.
   The only hand is the open palm that things rest on, always the same drawing. With a yellow sleeve it is “you”. No gripping or pinching hands. The man of about 25 is only there when people are the point.
   Movement is small, stops by itself and only plays towards the final picture. Words come from the caller, in the right language. */
globalThis.nabuDraw=(()=>{
const Y='#ffcf3d',Y2='#f2b92c',Y3='#dc9f1c',B='#1552c0',NAVY='#17356f',MID='#8fb0e3',PALE='#e4edfa',LOW='#cfddf2',W='#fff',ICE='#dbe5f5',SAND='#ead9bf',SAND2='#d8c09c',SAND3='#c4a77d',HAIR='#2b2023',GREEN='#1d7a4d',GREEN2='#2f9a66',RED='#c02237';
const n=v=>+v.toFixed(2);
const p=(d,c,e='')=>`<path d="${d}" fill="${c}" ${e}/>`,ln=(d,w,c,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const re=(x,y,w,h,r,c,e='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${c}" ${e}/>`,el=(x,y,a,b,c,e='')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${c}" ${e}/>`;
const g=(t,s)=>`<g transform="${t}">${s}</g>`,at=(x,y,s,c,r=0,flip)=>g(`translate(${x} ${y})${r?` rotate(${r})`:''} scale(${flip?-s:s} ${s})`,c),op=o=>`opacity="${o}"`;
/* in dark mode the backgrounds are a little softer, so the picture does not glare */
const DIM={[PALE]:'#c3d3ec',[LOW]:'#a9bfe0'},dim=c=>`style="fill:light-dark(${c},${DIM[c]})"`;
/* a frame, 320 wide. h: height, a: what screen readers say, floor: where the table or street begins */
let id=0;
const svg=(h,a,floor,s)=>`<svg viewBox="0 0 320 ${h}" role="img" aria-label="${a}"><defs><radialGradient id="nsh${id++}"><stop offset="0" stop-color="${NAVY}" stop-opacity=".45"/><stop offset="1" stop-color="${NAVY}" stop-opacity="0"/></radialGradient></defs>${re(0,0,320,h,0,PALE,dim(PALE))}${floor?re(0,floor,320,h-floor,0,LOW,dim(LOW)):''}${s}</svg>`;
/* a soft shadow on the table */
const soft=(x,y,a,b=6)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#nsh${id})"/>`;
/* a short word on a white label, so it can be read on every colour */
const wide=t=>[...t].reduce((a,c)=>a+(c>'\u2e80'?15:/[MWm]/.test(c)?12.5:/[A-Z$]/.test(c)?10.6:/[ilI.,’' ]/.test(c)?4.6:8.7),0);
const word=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="15" font-weight="700" fill="${NAVY}">${t}</text>`;
const tag=(x,y,t)=>{const w=n(wide(t)+22);return re(x-w/2,y-11.5,w,26,13,NAVY,op(.13))+re(x-w/2,y-13,w,26,13,W)+word(x,y+5.4,t)};

/* --- skin and sleeves. as(who, () => drawing) draws a hand or a face in the colours of that person --- */
const TONE={you:['#e3b48c','#c8946a','#a8744d','#f3d3b6'],light:['#f1d2b6','#d9ad8a','#bb8a66','#fbe6d6'],mum:['#dcaa80','#bf8a60','#9c6a45','#efcbaa'],dad:['#d5a379','#b7835a','#926340','#e9c3a0'],warm:['#d29a6e','#b57d53','#935f3b','#e8c09f'],brown:['#a9734d','#8d5b3a','#6d4329','#cfa283']};
const SLEEVE={yellow:[Y,Y2],navy:['#27497f',NAVY],white:[W,ICE],sky:[MID,'#7398d2']};
let T=TONE.you,V=SLEEVE.yellow;
/* the soft shade of a finger that is a little further away: the same skin, only slightly darker */
const mixed=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join(''),far=(k=.35)=>mixed(T[0],T[1],k);
const as=(t,v,f)=>{const k=[T,V];T=TONE[t];V=SLEEVE[v];const r=f();[T,V]=k;return r},me=f=>as('you','yellow',f);
/* the open palm, pointing left, the arm comes from the right. 0,0 = where the things rest. The middle finger is as long as the palm (from the wrist at 62 to the fingers at 10), and the wrist is narrower than the palm.
   th: the thumb, drawn after the things */
const palm=()=>p('M66 6 262 16V104L66 30z',V[0])+p('M66 24 262 80V104L66 30z',V[1])
 +ln('M22 5C4 6-14 3-28-4',9.500,far(.55))+ln('M22 8C4 9-20 7-37-1',10.500,far(.25))+ln('M20 12C2 14-18 12.500-34 6.500',1.300,T[1])
 +p('M14 7C-2 9-18 7-29 3.500-34 2-39 4.500-38 8.800-37.200 12-33 13.500-29 15-20 18.500-10 21-2 23.500 10 27.500 22 30.500 34 29.800 46 29 54 26.500 66 27V8C52 8 32 4 14 7z',T[0])
 +p('M-31 14.200C-20 18.500-10 21-2 23.500 10 27.500 22 30.500 34 29.800 46 29 54 26.500 66 27V23C54 22.500 46 25 34 25 18 25 2 20-10 17.500-18 16-25 15.500-31 14.200z',T[1],op(.55))+p('M63 3.500h8V32.500h-8q-2.500-14.500 0-29z',V[1]);
const th=()=>p('M56 8C46 2 30-8.500 18-9.500 11-10 9-3.500 15-1 22 1.500 28 7 34 14 42 20 60 17 56 8z',T[0])+ln('M15-1C22 1.500 28 7 34 14',1.4,T[1])+p('M19-9q-7-.500-7.500 4 5.500 1.500 9.500-3z',T[3]);

/* --- money --- */
/* one coin lying down, seen a little from above. y = the lowest point of its edge */
const coin=(x,y,w,h)=>{const a=w/2,b=n(w*.13),t=n(y-b-h);x=n(x);return p(`M${n(x-a)} ${t}v${h}a${a} ${b} 0 0 0 ${w} 0v${-h}z`,Y2)+p(`M${n(x+a*.35)} ${n(t+b*.9)}v${h}Q${n(x+a)} ${n(t+h+b*.7)} ${n(x+a)} ${n(t+h)}V${t}z`,Y3,op(.55))+el(x,t,a,b,Y)+el(x,t,a*.72,b*.68,'#ffdf7d')};
const ghost=(x,y,w,h)=>{const a=w/2,b=n(w*.13),t=n(y-b-h);return p(`M${x-a} ${t}v${h}a${a} ${b} 0 0 0 ${w} 0v${-h}a${a} ${b} 0 0 0 ${-w} 0z`,'#ffffff99','class="lost" stroke="#5f7bb0" stroke-width="1.7" stroke-dasharray="3.6 3.4" stroke-linecap="round"')};
/* a stack that stands on y. from and to: how many coins there were and are. Lost coins stay as a dotted line */
const stack=(x,y,w,h,from,to=from)=>[...Array(Math.max(from,to)).keys()].map(i=>{const yy=n(y-i*(h+1.2)),X=x+[0,1.3,-1,.7,-.5][i%5]*w/50,c=`<g class="${i<Math.min(from,to)?'co':to>from?'co dr':'go'}" style="animation-delay:${n(.5+(to>from?i-from:from-1-i)*(from-to>2?.3:.35))}s">${coin(X,yy,w,h)}</g>`;
 return(i>=to?ghost(x,n(yy-1.5),w,h):'')+c}).join('');
/* a coin seen from the front */
const disc=(x,y,r)=>el(x,y,r,r,Y2)+el(x-r*.06,y-r*.06,r*.94,r*.94,Y)+el(x,y,r*.68,r*.68,'#ffdf7d')+ln(`M${x} ${n(y-r*.32)}v${n(r*.64)}`,n(r*.2),Y3);
const note=(x,y,r,c=GREEN)=>at(x,y,1,re(-26,-15,52,30,3,c)+re(-22,-11,44,22,2,'none',`stroke="#ffffff66" stroke-width="1.5"`)+el(0,0,7,7,'#ffffff55'),r);
/* an open glass jar, 0,0 = the middle of its bottom. k: rows of coins, less: one coin is missing */
const jar=(k,less)=>{const row=[...Array(k).keys()].map(i=>[[-14,0],[14,.5],[0,-3]].map((o,q)=>(less&&i===k-1&&q===1?ghost:coin)(o[0]+(i%2?3:-1),-5-i*9+o[1],26,6)).join('')).join('');
 return p('M-24-80h48V-73q0 5 5 9 5 4 5 11V-10q0 10-10 10h-48q-10 0-10-10V-53q0-7 5-11 5-4 5-9z','#ffffffc9')+row+p('M-24-80h48V-73q0 5 5 9 5 4 5 11V-10q0 10-10 10h-48q-10 0-10-10V-53q0-7 5-11 5-4 5-9z','#a9c3ec22')+re(-27,-84,54,5.5,2.7,'#ffffffe6')+re(-27,-80.5,54,2,1,'#b9cdec')+ln('M-27-48V-16',3.4,'#ffffffcc')};

/* --- things --- */
/* the frame of a phone, w wide. s: what is on the screen, 0,0 = its middle */
const phone=(w,h,s='')=>re(-w/2+2,-h/2+3,w,h,w*.14,NAVY,op(.14))+re(-w/2,-h/2,w,h,w*.14,NAVY)+re(-w/2+w*.05,-h/2+w*.05,w*.9,h-w*.1,w*.1,W)+re(-w*.13,-h/2+w*.09,w*.26,w*.06,w*.03,NAVY)+s;
const rows=(x,y,k,w,c='#cfdaec',q=9)=>k.map((v,i)=>re(x,y+i*q,w*v,4,2,c)).join('');
/* a phone bill: what you used on the left, amounts on the right, the total, and a code to pay with */
const bill=()=>p('M2 4h76v106l-5-4-6 5-6-5-6 5-6-5-6 5-6-5-6 5-6-5-6 5-6-5-5 4z',NAVY,op(.13))+p('M0 0h76v107l-5.400-5-5.500 5-5.400-5-5.400 5-5.500-5-5.400 5-5.400-5-5.500 5-5.400-5-5.400 5-5.500-5-5.400 5-5.400-5-4.800 5z',W)
 +re(9,9,14,22,3,B)+re(11.2,12,9.6,14,1,ICE)+re(30,11,30,5,2.5,NAVY)+re(30,21,20,3.6,1.8,'#b9c8e2')
 +[40,48.5,57].map((y,i)=>re(9,y,[30,24,34][i],3.4,1.7,'#c3d0e6')+re([57,55,58][i],y,[10,12,9][i],3.4,1.7,'#8fa3c8')).join('')+ln('M9 66.500H67',1.1,'#b9c8e2')
 +re(9,72,18,4.4,2.2,NAVY)+re(47,72,7,4.4,1.6,GREEN)+re(56,72,11,4.4,1.6,GREEN)+[0,3,5,9,11,14,18,20,24,27,29,33,36,38,42,45,49,51,55].map((x,i)=>re(9+x,84,i%3?1.4:2.4,11,0,NAVY)).join('');
/* food for the week: rice, instant noodles and eggs. 0,0 = the middle, on the table */
const rice=()=>p('M-23-58Q-25-62-21-64L-15-61-8-65 0-61 8-65 15-61 21-64Q25-62 23-58 28-30 24-3 24 0 20 0H-20Q-24 0-24-3-28-30-23-58z',W)+p('M10-62 15-61 21-64Q25-62 23-58 28-30 24-3 24 0 20 0H8Q16-30 10-62z',ICE)+re(-24.5,-52,49.5,5,0,B)+p('M-14-24H14Q14-9 5-8H-5Q-14-9-14-24z',B)+p('M-12-25Q-10-35 0-35T12-25z','#eef3fb')+ln('M-6-28h1M0-31h1M5-28h1',1.6,'#c3d0e6');
const noodles=()=>re(-19,-42,38,42,3,Y)+p('M-19-42h38v5l-3.200-2-3.100 2-3.200-2-3.200 2-3.200-2-3.100 2-3.200-2-3.200 2-3.200-2-3.100 2-3.200-2z',Y2)+re(-19,-4,38,4,1,Y2)+el(0,-17,14,10,B)+el(0,-18.5,11,7,'#fff3d0')+ln('M-8-19q2-3 4 0t4 0 4 0 4 0M-7-15.500q2-3 4 0t4 0 4 0',1.5,Y3)+re(-12,-34,24,3.6,1.8,NAVY);
const eggs=()=>[-24,-8,8,24].map((x,i)=>p(`M${x-7}-8C${x-7}-15 ${x-3}-21 ${x}-21S${x+7}-15 ${x+7}-8z`,i%2?'#f6dcc0':'#fbeede')).join('')+p('M-34-10q5-3 10 0 3 2 6 0 5-3 10 0 3 2 6 0t4 0q5-3 10 0 3 2 6 0 5-3 16 0L30 0h-60z',SAND2)+re(-30,-3,60,3,1.5,SAND3,op(.6));
/* a bank card */
const card=(c=B,d=NAVY)=>re(-41,-24,86,54,6,NAVY,op(.13))+re(-43,-27,86,54,6,c)+p('M14-27H37a6 6 0 0 1 6 6V21a6 6 0 0 1-6 6H-10z',d,op(.35))+re(-34,-11,15,11,2.5,Y)+ln('M-34-5.500h15M-26.500-11V0',1,Y3)+[0,1,2,3].map(i=>re(-34+i*17,9,13,4,2,W,op(.85))).join('')+re(-34,17,22,3,1.5,W,op(.5));
const wallet=()=>note(-6,-39,-5,GREEN2)+note(6,-36,4)+re(-46,-36,92,40,6,'#5f7bb0')+re(-46,-30,92,60,7,NAVY)+re(-46,-24,92,54,7,'#27497f')+ln('M-41-19H41V25H-41z',1.1,'#6f8fc4','stroke-dasharray="3 3"')+re(22,-8,30,20,7,Y2)+el(31,2,3.2,3.2,NAVY);
const house=()=>re(17,-62,9,18,1,SAND3)+re(-28,-36,56,36,1.5,W)+p('M8-36H28V0H8z',ICE)+p('M-37-34 0-66 37-34q1 4-3 4H-34q-4 0-3-4z',B)+re(-19,-24,15,24,1.5,Y2)+el(-7.5,-11,1.2,1.2,NAVY)+re(6,-25,15,13,1.5,MID)+ln('M13.500-25v13M6-18.500h15',1.6,W);
const case_=()=>ln('M-8-46V-54q0-3 3-3H5q3 0 3 3V-46',3.4,NAVY)+re(-26,-46,52,43,6,B)+re(-14,-46,5,43,0,NAVY,op(.35))+re(9,-46,5,43,0,NAVY,op(.35))+re(-22,-3,8,4,2,NAVY)+re(14,-3,8,4,2,NAVY)+p('M-1.500-36c0-3 3-3 3 0v6l10 6v3l-10-3v6l3 2.500v2.500l-4.500-1.500-4.500 1.500v-2.500l3-2.500v-6l-10 3v-3l10-6z',W);
const cap=()=>p('M-17-14V-4Q0 6 17-4V-14z','#27497f')+p('M0-32 35-18 0-3-35-18z',NAVY)+ln('M0-18 25-13V0',1.8,Y2)+re(22.5,-2,5,9,2,Y);
/* a wall calendar, 0,0 = its middle. k: which day is marked, ring: with a circle around it */
const cal=(k=9,now=k,ring)=>re(-35,-34,74,74,7,NAVY,op(.13))+re(-37,-37,74,74,7,W)+p('M-37-20V-30q0-7 7-7H30q7 0 7 7V-20z',B)+[-19,19].map(x=>re(x-2,-43,4,12,2,NAVY)).join('')+[...Array(15).keys()].map(i=>re(-29+i%5*12.5,-12+Math.floor(i/5)*15,8.5,9,2,i===k?Y:i<now?'#c3d0e6':ICE)).join('')+(ring?`<ellipse cx="${-24.7+k%5*12.5}" cy="${-7.5+Math.floor(k/5)*15}" rx="7.300" ry="7.300" fill="none" stroke="${B}" stroke-width="2"/>`:'');
/* a long till receipt with three costs: food, the bus, the phone */
const receipt=()=>p('M2 3h88v112H2z',NAVY,op(.12))+p('M0 0h88v110l-5.500-5-5.500 5-5.500-5-5.500 5-5.500-5-5.500 5-5.500-5-5.500 5-5.500-5-5.500 5-5.500-5-5.500 5-5.500-5-5.500 5-5.500-5-5.500 5z',W)+re(24,8,40,5.5,2.7,NAVY)
 +[24,47,70].map((y,i)=>g(`translate(20 ${y+8}) scale(1.15)`,[p('M-8-1H8Q8 7 3 7H-3Q-8 7-8-1z',B)+p('M-6.500-2Q-5-8 0-8T6.500-2z',Y),re(-8,-7,16,12,3,B)+re(-6,-5,5.5,5,1,ICE)+re(.8,-5,5.5,5,1,ICE)+el(-4,6,2.2,2.2,NAVY)+el(4,6,2.2,2.2,NAVY),re(-5,-8,10,16,2.5,B)+re(-3.2,-6,6.4,10,1,ICE)][i])+re(40,y+5.500,36-[0,12,6][i],5.4,2.7,GREEN)).join('')+ln('M10 95H78',1.1,'#b9c8e2');
/* the scooter, standing on 0,0, looking to the right */
const wheel=x=>el(x,-11,11.5,11.5,'#2f3f63')+el(x,-11,5.5,5.5,'#c3d0e6');
const scooter=up=>(up?'':soft(0,0,58,6))+wheel(-32)+wheel(35)+ln('M35-11 24-52',5,'#5f7bb0')+p('M-50-16C-52-34-40-42-26-42H-4C0-42 2-38 2-34L4-20H18L24-46C25-50 31-50 32-46L34-30C28-26 22-20 21-12H-18C-20-26-44-26-46-14z',B)+p('M-46-14C-44-26-20-26-18-12H21L22-17H-14C-18-30-40-32-48-20z',NAVY,op(.35))+re(-42,-50,42,9,4.5,NAVY)+ln('M24-54 14-59',4,'#2f3f63')+el(28,-48,5,5,Y)+re(-52,-30,8,5,2.5,Y2);
const shieldCard=()=>re(-43,-27,90,60,7,NAVY,op(.13))+re(-45,-30,90,60,7,W)+re(-45,-30,90,13,7,B)+re(-45,-23,90,6,0,B)+p('M-22-10-8-5V6Q-8 17-22 23-36 17-36 6V-5z',B)+ln('M-22 0V13M-28.500 6.500h13',4.2,W)+rows(2,-7,[1,.7,.85],32,'#c3d0e6',10);
/* a list of three banks, lying on the table: narrower at the back. 0,0 = the middle of its front edge */
const sheet=()=>p('M-44-43H44L57 1.500q.500 2.500-2 2.500H-55q-2.500 0-2-2.500z',NAVY,op(.13))+p('M-42-46H42q1.500 0 2 1.500L56-2q.500 2-2 2H-54q-2.500 0-2-2L-44-44.500q.500-1.500 2-1.500z',W)
 +[[-36,.78],[-22.500,.88],[-8,.98]].map(([y,k],i)=>at(-29-i*2,y,k,p('M-8-5 0-9.500 8-5v1.400H-8z',B)+[-6.500,-1.400,3.700].map(x=>re(x,-3,2.8,5,0,B)).join('')+re(-8,2.400,16,1.700,0,B)+re(13,-6.500,[52,40,46][i],3.600,1.800,'#8fa3c8')+re(13,-.800,[30,42,26][i],3,1.500,'#cfdaec'))).join('');
const bowl=()=>p('M-17-13H17Q17 0 6 0H-6Q-17 0-17-13z',B)+p('M8-13h9Q17 0 6 0H1Q8-4 8-13z',NAVY,op(.35))+p('M-14.500-13Q-12-22 0-22T14.500-13z','#fdfaf1')+ln('M-8-16l1.500-.8M-2-19l1.600.5M4-16.500l1.500.8M-3-15l1.600-.3M9-15.500l1-.7',.7,'#dccfae');
const arrow=(d,c)=>ln(d,4,c);
/* green and up when your money grows, red and down when it shrinks */
const move=(up,x=272,y=84,s=1.15)=>at(x,y,s,up?ln('M0 13V-11M-8-3.500 0-12 8-3.500',4.2,GREEN):ln('M0-13V11M-8 3.500 0 12 8 3.500',4.2,RED));

/* --- things for the stories on the Grow page. They stand on 0,0 --- */
const cols=(k,x0,step,y,h)=>[...Array(k).keys()].map(i=>re(x0+i*step,y,9,h,1,'#c3d0e6')).join('');
const bank=()=>re(-56,-7,112,7,1.5,MID)+re(-50,-13,100,6,1,W)+re(-44,-64,88,51,0,W)+cols(4,-40,23.7,-60,47)+re(-10,-42,20,29,1.5,NAVY)+el(5.5,-27,1.4,1.4,Y)+re(-50,-70,100,8,1,NAVY)+p('M-56-70 0-103 56-70z',B)+disc(0,-82,8.5);
const gov=()=>re(-56,-7,112,7,1.5,MID)+re(-50,-13,100,6,1,W)+re(-46,-60,92,47,0,W)+cols(5,-42,18.7,-57,44)+re(-52,-67,104,8,1,NAVY)+re(-24,-78,48,12,0,W)+p('M-24-78Q-24-102 0-102T24-78z',MID)+p('M4-102Q24-98 24-78H8Q14-92 4-102z','#7398d2',op(.6))+ln('M0-102V-122',2.4,NAVY)+p('M1-122h19l-5 5 5 5H1z',Y);
const lock=open=>g(open?'translate(9 -21) rotate(28)':'translate(9 -21)',ln('M0 2V-8a9 9 0 0 0-18 0v'+(open?6:10),4.6,'#8fa3c8'))+re(-16,-22,32,25,5,NAVY)+el(0,-11,3.4,3.4,W)+re(-1.4,-10,2.8,7,1.2,W);
const lid=()=>re(-30,-90,60,12,3.5,B)+re(-30,-82,60,4,1,NAVY,op(.3));
const badge=(x,y,ok,r=13)=>el(x,y,r+2.5,r+2.5,W)+el(x,y,r,r,ok?B:RED)+(ok?ln(`M${x-6} ${y+.5}l4 4.500 8-9`,3.4,W):ln(`M${x} ${y-6.5}v7`,3.6,W)+el(x,y+6,2.1,2.1,W));
const bar=()=>p('M-30 0-24-18H20L26 0z',Y2)+p('M-24-18-16-25H28L20-18z','#ffe08a')+p('M20-18 28-25 34-7 26 0z',Y3)+p('M-14-5-11.500-13H8.500L11-5z',Y);
const gold=()=>at(28,0,1,bar())+at(-28,0,1,bar())+at(0,-22,1,bar());
const pass=()=>re(-56,-28,116,60,7,NAVY,op(.13))+re(-58,-31,116,60,7,W)+p('M-51-31H51q7 0 7 7v7H-58v-7q0-7 7-7z',MID)+ln('M24-12V24',1.5,'#b9c8e2','stroke-dasharray="1 4.500"')+at(-32,7,.9,p('M-1.500-14c0-3 3-3 3 0v7l12 7v3.500l-12-3.500v7l3.500 3v2.500l-5-1.500-5 1.500v-2.500l3.500-3v-7l-12 3.500v-3.500l12-7z',B),90)+rows(-10,-5,[1,.65],26,'#c3d0e6',10)+rows(31,-5,[1,1,.6],18,'#c3d0e6',10);
/* the paper that says: the government owes you this much */
const bond=(q=20)=>re(-41,-104,88,106,4,NAVY,op(.13))+re(-44,-107,88,106,4,W)+re(-39,-102,78,96,2,'none',`stroke="#c3d0e6" stroke-width="1.6"`)+at(0,-66,.31,gov())+rows(-28,-58,[1,1,.7],56,'#c3d0e6',9)+g(`translate(${q-20} 0)`,p('M14-16v15l6-4 6 4v-15z',B)+el(20,-21,9.5,9.5,Y2)+el(20,-21,6,6,Y));
const globe=()=>p('M-24 0Q-22-7 0-7T24 0z',NAVY)+re(-3,-16,6,12,0,NAVY)+ln('M-26-24A48 48 0 1 0 14-103',4,NAVY)+el(0,-62,40,40,B)+p('M-32-86C-20-100-4-102 0-96-2-88-12-88-12-80-14-72-24-72-26-64-30-62-36-66-39-70-38-76-36-82-32-86zM8-92C20-94 32-84 36-74 30-70 26-74 20-70 24-62 34-62 38-54 34-40 24-30 16-28 10-36 16-44 8-52 0-58 4-70 10-74 6-80 4-88 8-92zM-22-50C-12-54-4-48-6-40-10-32-14-28-18-28-24-34-28-44-22-50z','#a9c6f3')+p('M14-99A40 40 0 0 1 0-22 44 44 0 0 0 14-99z',NAVY,op(.22));
/* a coin that only exists on computers */
const digi=(x,y,r)=>el(x,y,r,r,'#0f3f97')+el(x-r*.05,y-r*.06,r*.94,r*.94,B)+el(x,y,r*.7,r*.7,'#2f6bd3')+g(`translate(${x} ${y}) scale(${n(r/20)})`,p('M0-9 8-4.500V4.500L0 9-8 4.500V-4.500z','none','stroke="#fff" stroke-width="2.600" stroke-linejoin="round"')+el(0,0,2.6,2.6,W));
const comp=()=>re(-3,-12,6,10,0,'#8fa3c8')+re(-12,-3,24,3.5,1.5,'#8fa3c8')+re(-27,-46,54,36,4,NAVY)+re(-23.5,-42.5,47,29,2,W)+rows(-17,-38,[.6,1,.8],34,'#a9c6f3',8);
/* a food stall, x = left side, y = ground, w wide. t: the name on the sign, on: open or closed */
const steam=(x,y)=>ln(`M${x} ${y}q-5-6 0-11t0-11`,2.4,'#a9bfe0');
const stall=(x,y,w,h,t,on,c=B)=>{const k=5,u=(w+16)/k,ax=x-8,top=y-h;
 return soft(x+w/2,y+1,w*.66,8)+re(x,top+20,w,h-20,3,LOW)+re(x+7,top+38,w-14,h-76,2,on?'#fff4d6':'#f6f9fe')
 +(on?'':[...Array(Math.floor((h-80)/8)).keys()].map(i=>re(x+7,top+48+i*8,w-14,1.6,0,'#d5e0f1')).join('')+re(x+w/2-8,y-44,16,3.4,1.7,MID))
 +re(x-4,y-38,w+8,8,2,W)+re(x,y-30,w,30,0,MID)+re(x,y-30,w,5,0,NAVY,op(.16))+re(x+7,top+46,w-14,8,0,NAVY,op(.1))
 +(on?steam(x+w*.27,y-68)+steam(x+w*.72,y-68)+at(x+w*.28,y-37,1.2,bowl())+at(x+w*.72,y-37,1.2,bowl()):'')
 +[...Array(k).keys()].map(i=>p(`M${n(ax+i*u)} ${top+22}h${n(u)}v20a${n(u/2)} ${n(u/2)} 0 0 1 ${n(-u)} 0z`,i%2?W:c)).join('')+re(ax,top+20,w+16,4,2,NAVY,op(.18))
 +(t?(s=>re(x+w/2-s/2,top-8,s,27,5,W)+word(x+w/2,top+11,t))(Math.max(w-4,wide(t)+22)):'')};
const rain=k=>`<g class="rn">${ln(k.map(q=>`M${q[0]} ${q[1]}l-4 13`).join(''),1.8,'#9db7de')}</g>`;

/* --- people, only where they are the point. 0,0 = the middle of the face, the chin is at 22, the shoulders at 42 --- */
const HEADS={
 man:'M-16.500 1.500C-19-5-21-15-17-21.500-15-27-8-31-1-31.300 6-32.500 13-32 16.500-26 19.500-21 18.800-12 15.600-3 15.400-9 13.500-13.500 10-16 4-13.500-3-14-8.500-17-12-13.500-13-9-13.300-4.500-14.500-3-16-1.500-16.500 1.500z',
 dad:'M-16.500 1.500C-20-6-20-17-15-23-9-29 6-30 13-25 18-21 18-11 15.800-3 15.500-9 14.500-14 12-17 4-20-6-20-11-17-13-13-13-8-13.500-3-14.500-1.500-16-.500-16.500 1.500z',
 long:'M6.500-17.500C0-17-8.500-13.500-12.500-6-15-1-15.500 3-16.500 9-17 17-19 25-22.500 30-26.500 18-25.500-6-21-17-16-28.500-4-32.500 5-31.500 16-31 22-22 22.500-8 23.500 6 24.500 18 22.500 29 19 21 17.500 9 16.200 0 15.500-7 12-14 6.500-17.500z',
 tied:'M5.500-17.500C-2-17-10.500-13.500-13.600-6-14.500-2-15.500 0-16.500 3-20-8-20-20-12-27-5-32.500 9-33 15-27 21-21 20.500-8 16.500 2 15.800-6 12.500-13.500 5.500-17.500z'};
/* a few soft strands from the parting, and the hair behind the neck */
const LINES={long:'M5-21C-4-20-13.500-15-17-3M4-26C-8-25-17.500-17-20-1M9-20C15-16 18-9 19-1M-20 5Q-20.500 16-22 24M20.500 6Q21.500 14 21.800 22',tied:'M4.500-21C-5-20-13-14.500-16-5M5-26C-6-25-15-19-18-8M8-20.500C13-17 16.500-10 17-3',dad:'',man:''};
const BACK={long:p('M-20-10C-26 8-27 22-27 34-25 42-19 45-14 43-11 46-6 44-6 38L8 38C8 44 13 46 16 43 21 45 27 41 28 33 27 20 24 4 21-10 10-26-12-26-20-10z','currentColor'),tied:el(-20,11,8.500,9.500,'currentColor')+p('M-17-6C-22 0-22 8-18 16L-10 14V-4z','currentColor')};
/* o.hair: colour, o.back: the hair in the shade, o.hi: strands, o.style, o.specs, o.tache, o.aged: lines around the eyes and mouth */
const head=(o={},ex=0,ey=0)=>{const h=o.hair||HAIR,ink=h==='#b4bdcc'?'#8e98aa':h,k=o.style||'man';
 return el(-15.5,2,3.6,5.4,T[1])+p('M-15.500-10C-16.500 6-13.500 15-5 20.500 1 24 7 23 11 18.500 15.500 13 16.500 3 16-9 15-22-14-24-15.500-10z',T[0])
 +el(.5,-14,15,10.500,T[0])+p(HEADS[k],h)+(LINES[k]?ln(LINES[k],1,o.hi,op(.5)):'')+ln('M-9-6Q-5.500-9-1.500-8M6.300-8Q9.500-9.300 12.600-6.500',2,ink)+[-4,9.5].map(x=>el(x+ex,.6+ey,1.7,2.1,HAIR)).join('')+ln('M4 1.500Q6.500 6 5.500 7.800 4.500 8.600 2.800 8',1.5,T[1])+(o.tache?p('M-3 11.500Q1 8.500 4.500 10 8.500 8.500 11.500 11 8 13.500 4.500 12.500 1 14-3 11.500z',ink):'')+ln('M-1 12.200Q4 16.800 9 11.600',1.8,'#7d4a30',o.tache?'transform="translate(0 1.800)"':'')
 +(o.specs?`<g fill="#ffffff44" stroke="${NAVY}" stroke-width="1.500"><rect x="-10.500" y="-4" width="11.500" height="9.500" rx="3.500"/><rect x="4.500" y="-4" width="10.500" height="9.500" rx="3.500"/><path d="M1 0h3.500M-10.500-1l-5-1"/></g>`:'')+(o.aged?ln('M-10 5l-2.500 1M-9.500 8l-2 1.800M-4 11q-2 2-1.500 4.500',1.1,T[1]):'')};
const neck=()=>p('M-9 10V36Q0 44 11 35V12z',T[0])+p('M-9 14Q0 25 10.500 20V25Q0 31-9 22z',T[1]);
/* down to y=b. An open jacket over a white shirt, or a plain top with a collar */
const SIDE=b=>`M-12 31C-18 35-26 36.500-32 40-42 46-39 62-37 80L-35 ${b}H35L37 80C40 62 43 46 33 40 27 36.500 19 35 13 31z`;
const jacket=b=>p(SIDE(b),Y)+p(`M-10 30Q1 41 12 30L16 54 14 ${b}H-12L-15 54z`,W)+p('M-10 30Q1 41 12 30L12.500 34.500Q1 46.500-10.500 34.500z',ICE)+p('M-11.500 28C-17 31-20 34-21 38L-15 55C-13 48-11 41-9 36z',Y2)+p('M12.500 28C18 31 21 34 22 38L16 55C14 48 13 41 11 36z',Y2)+ln(`M-14 55-12 ${b}M15.500 55 14 ${b}`,1.3,Y3);
const top=(b,c)=>p(SIDE(b),c[0])+p('M-11 29Q1 44 13 29L16 34Q1 52-14 34z',c[1])+ln(`M-26 66-25 ${b}M27 66 26 ${b}`,1.5,c[1]);
const you=(b=110,o={},ex=0,ey=0,r=5)=>me(()=>jacket(b)+neck()+g(`rotate(${r} 0 26)`,head(o,ex,ey)));
const OLD={hair:'#b4bdcc',aged:1};
/* somebody else: b: how far down, t: skin, sl: top, o: hair and face */
const other=(b,t,sl,o,r=4)=>as(t,sl,()=>top(b,SLEEVE[sl])+(BACK[o.style]?g(`rotate(${r} 0 26)`,`<g color="${o.back}">${BACK[o.style]}</g>`):'')+neck()+g(`rotate(${r} 0 26)`,head(o,1.2)));
/* your parents are about 55: the same family, so nearly the same skin, and the same nose, eyes and eyebrows as you */
const mum=b=>other(b,'mum','sky',{style:'tied',hair:'#4d4144',back:'#3b3034',hi:'#c9c2c6',aged:1}),dad=b=>other(b,'dad','navy',{style:'man',hair:'#7b777f',specs:1,aged:1});
/* other people who put money in the same fund */
const rina=b=>other(b,'warm','sky',{style:'tied',hair:'#33272a',back:'#261c1f',hi:'#6a585d'}),joko=b=>other(b,'brown','white',{style:'dad',hair:'#c5ccd8',specs:1,tache:1,aged:1}),nina=b=>other(b,'light','navy',{style:'long',hair:'#5a392d',back:'#442a21',hi:'#8d6250'});
/* the coins somebody puts in, in front of them on the counter */
const few=(x,y,w=26)=>stack(x,y,w,4.6,3);

/* --- scenes. a: the description, t: the words on the labels --- */
/* things that rest in the open palm: the palm, the things, the thumb */
const held=(x,y,s,o)=>at(x,y,s,palm())+o+at(x,y,s,th());
/* one thing alone, standing on the table: big, in the middle, with a soft shadow */
const alone=(a,floor,y,w,o)=>svg(150,a,floor,soft(160,y,w,6)+o);
/* a coin that falls by itself, with two short lines to show where it comes from */
const falls=(x,y,r,k=[0])=>`<g class="dr" style="animation-delay:.3s">${k.map(o=>ln(`M${x+o-r*.45} ${y-r-13}v8M${x+o+r*.45} ${y-r-15}v9`,2,'#8fa3c8')).join('')}${k.map(o=>disc(x+o,y,r)).join('')}</g>`;
const SC={
 /* the health check */
 income:a=>svg(150,a,118,me(()=>held(168,112,1.12,stack(168,115,62,10,3)))+falls(184,63,11.5)+falls(152,34,11.5)),
 spend:a=>svg(150,a,118,soft(38,133,32,5)+at(38,134,1.1,rice())+soft(98,136,32,5)+at(98,138,.84,eggs())+soft(149,133,24,5)+at(149,134,1.04,noodles())+soft(216,133,42,5)+at(178,24,1,bill())+soft(286,135,30,5)+stack(286,139,42,7.5,3)),
 savings:a=>svg(150,a,118,me(()=>held(176,106,1.12,at(176,82,1.08,wallet(),-3)))),
 debt:a=>svg(150,a,118,soft(76,142,46)+at(76,74,1,phone(76,136,at(0,-18,1,disc(0,0,18))+rows(-24,14,[1,.7],48,'#c3d0e6',11)+re(-24,38,48,15,7.5,B)),-3)+soft(212,137,80)+at(212,90,1.72,card())),
 family:a=>svg(150,a,0,at(60,50,.98,mum(110))+at(260,50,.98,dad(110),0,1)+at(160,47,1.04,you(110,{},-1.4))
  +re(0,113,320,60,0,SAND)+re(0,113,320,4,0,SAND2)+at(160,139,1.05,el(0,-6,40,9,ICE)+el(0,-8,40,9,W)+p('M-24-9Q-10-20 10-13L22-19 20-10 23-3 11-7Q-10 0-24-9z',MID)+el(-15,-10,1.3,1.3,NAVY)+ln('M-2-13q3 4 0 7M5-12q2 3 0 5',1.3,'#6f93cf'))+at(62,140,1.2,bowl())+at(258,140,1.2,bowl())),
 /* the goal */
 goal:a=>svg(150,a,118,soft(48,132,30)+at(48,132,.98,case_())+soft(120,131,32)+at(120,130,.86,cap())+me(()=>held(212,107,1.12,at(212,109,1.12,house())))),
 cost:a=>svg(150,a,118,soft(112,132,64)+at(112,132,1.52,house())+ln('M166 82C178 72 200 68 216 74',2.4,NAVY)+at(218,102,1.04,hang(),4)),
 years:a=>svg(150,a,118,soft(160,136,64)+at(160,80,1.42,cal(12,12,1))),
 month:a=>svg(150,a,118,soft(160,137,54)+falls(161,39,12.5)+at(160,138,1.12,jar(3))),
 fall:(a,t)=>svg(150,a,96,soft(70,111,44)+soft(250,111,44)+stack(70,114,56,6.4,10)+stack(250,114,56,6.4,10,7)+arrow('M124 72h64M178 62l10 10-10 10',NAVY)+tag(70,133,t[0])+tag(250,133,t[1])),
 lose:a=>svg(150,a,118,soft(70,131,48)+at(70,131,1.16,house())+me(()=>held(188,106,1.12,stack(188,109,62,10,5,3)))),
 /* the check-up */
 health:a=>alone(a,118,138,100,at(160,75,2.02,shieldCard())),
 loans:a=>svg(150,a,118,at(112,132,1.42,scooter())+soft(238,131,38,5)+stack(238,137,52,8.6,4)),
 apart:(a,t)=>svg(150,a,108,soft(92,122,48)+soft(212,122,48)+at(92,119,.98,jar(4))+at(212,119,.98,jar(1))+tag(92,133,t[0])+tag(212,133,t[1])),
 track:a=>alone(a,118,138,64,at(107,6,1.2,receipt())),
 trust:a=>svg(150,a,0,at(74,47,1.12,you(110,{},-1.4))+at(246,49,1.08,mum(110),0,1)+re(0,96,320,60,0,SAND)+re(0,96,320,4,0,SAND2)+at(160,144,1,sheet())),
 old:a=>svg(150,a,0,at(204,46,1.06,you(120,OLD,-1.6,0,-3))+re(0,118,320,60,0,SAND)+re(0,118,320,4,0,SAND2)+soft(98,136,50,6)+at(98,136,1.1,jar(5))+at(262,138,1.1,ln('M12-17q8 0 6 6-2 4-8 4',3.2,B)+p('M-11-20h22v11Q11 0 0 0T-11-9z',B)+el(0,-20,11,2.6,NAVY))),
 /* the scam check */
 scam:a=>alone(a,118,142,50,at(160,74,1,phone(80,137,at(0,-13,1.12,p('M-4-21.500Q0-27.500 4-21.500L24 13Q26 18 20 18H-20Q-26 18-24 13z',RED)+ln('M0-11V3',4.6,W)+el(0,10.5,2.7,2.7,W))+rows(-26,24,[1,.8,.55],52,'#c3d0e6',11))))};
/* --- the stories on the Grow page: 7 kinds, 4 pictures each. The last two of a kind are the same scene in the same size.
   Your pile is 10 coins, so one coin is 10 of every 100. It always grows by one coin, whatever the kind, so a risky one never looks more exciting. What is lost is the same as in the text below the picture --- */
const G=(a,floor,s)=>svg(224,a,floor,s),mine=(from,to,x='')=>me(()=>held(214,148,1.36,stack(214,152,72,6.3,from,to)+x));
/* one small coin on top of the pile: a little interest, or a small loss */
const bit=()=>el(215,75,24,5,Y3,op(.55))+coin(214,76,42,7),less=()=>ghost(214,74,42,7)+`<g class="go" style="animation-delay:.5s">${coin(214,76,42,7)}</g>`;
const late=(s,x)=>`<g class="dr" style="animation-delay:${s}s">${x}</g>`;
/* a price with the time above it. Long amounts get smaller letters */
const price=(x,y,when,much,c=NAVY)=>{const f=n(Math.min(21,21*118/(wide(much)*1.4))),w=n(Math.max(wide(when)+26,wide(much)*f/15+28));return re(x-w/2,y-22.5,w,50,15,NAVY,op(.13))+re(x-w/2,y-24.5,w,50,15,W)+`<text x="${x}" y="${y-7}" text-anchor="middle" font-size="14" font-weight="600" fill="${NAVY}">${when}</text><text x="${x}" y="${y+16}" text-anchor="middle" font-size="${f}" font-weight="800" fill="${c}">${much}</text>`};
/* what is on the left, your hand with your money on the right */
const both=(a,left,t,from,to,x='')=>G(a,150,left+mine(from,to,x)+(x.includes('lost')?move(0,272,84,.8):move(to>from||x))+(t[1]?tag(82,207,t[0])+tag(214,207,t[1]):tag(214,207,t[0])));
/* your government paper, for sale: with a price tag on a string */
const sale=()=>at(70,184,1.2,bond(-8))+ln('M112 70C122 66 132 70 134 80',2.200,NAVY)+el(112,70,3,3,NAVY)+at(134,112,.86,hang(),5);
const chartP=up=>soft(82,177,44)+at(82,104,1,phone(88,146,digi(0,-34,14)+ln(up?'M-30 38-16 26-4 32 12 12 28 2':'M-30 2-16 12-4 6 12 30 28 42',4.4,B)),-3);
SC.grow=[
[/* bank savings */
 (a,t)=>G(a,150,soft(70,168,60)+at(70,168,1.1,bank())+mine(10)+ln('M130 116H172M138 108l-8 8 8 8M164 108l8 8-8 8',4,NAVY)+tag(70,207,t[0])),
 (a,t)=>G(a,170,soft(88,197,54,8)+stack(88,202,84,10,5)+soft(214,206,66,8)+at(214,109,1.42,phone(78,136,re(-34,-55,68,117,5,'#27497f')+p('M-34-20 0-55H20L-34 2z','#35588f')+ln('M12-26 8-38 11-55M12-26 21-37 34-41M12-26 24-22 34-25M12-26 19-13 34-4M12-26 11-10 17 6 14 24M12-26 0-15-6 0-20 12M12-26-4-26-18-20-34-22M12-26 0-35-7-46-18-55',1.25,'#dbe5f5')+ln('M8-36 17-33 22-23M17-15 11-13 3-18M-1-26 3-34M22-10 13-4 0-9M-8-24-4-10',.9,'#dbe5f5')+el(12,-26,2.2,2.2,'#dbe5f5')))),
 (a,t)=>both(a,soft(82,168,60)+at(82,168,1.1,bank()),t,10,10,late(.5,bit())),
 (a,t)=>G(a,130,[74,246].map((x,i)=>soft(x,154,66,8)+at(x,152,3.6,bowl())+at(x-22,68,1.5,steam(0,0))+at(x+20,68,1.5,steam(0,0))+price(x,190,t[i],t[i+2],i?RED:NAVY)).join('')+arrow('M144 118h32M167 109l9 9-9 9',RED))],
[/* time deposit */
 (a,t)=>G(a,150,soft(160,186,62,8)+at(160,186,1.62,jar(4)+lid())+re(154,48,12,34,3,NAVY)+at(160,117,1.42,lock(0))+tag(160,208,t[0])),
 (a,t)=>G(a,150,soft(84,168,62)+at(84,108,1.42,cal(9))+me(()=>held(222,148,1.36,at(226,151,1.6,cap(),0,1)))+tag(84,207,t[0])+tag(222,207,t[1])),
 (a,t)=>both(a,soft(76,160,58)+at(76,104,1.36,cal(14))+badge(122,60,1),t,10,11),
 (a,t)=>both(a,soft(76,160,58)+at(76,104,1.36,cal(14,4))+badge(122,60,0),t,11,10)],
[/* money market fund */
 (a,t)=>G(a,150,at(33,84,.76,rina(120))+at(82,78,.76,joko(120))+at(131,82,.78,you(120,{},-1.4))+p('M0 160H202q8 0 8 8V224H0z',SAND)+re(0,160,210,4,2,SAND2)+[33,82,131].map(x=>soft(x,185,19,4)+few(x,188,25)).join('')+soft(179,203,28,5)+at(179,204,.78,jar(4))+arrow('M209 147h22M223 139l8 8-8 8',NAVY)+soft(279,178,38)+at(279,176,.68,bank())+tag(262,207,t[0])),
 (a,t)=>G(a,170,soft(94,184,74,9)+at(94,185,2.44,case_())+soft(224,187,84,8)+g('translate(218 144) skewX(9) scale(1.32)',pass())+tag(160,209,t[0])),
 (a,t)=>both(a,soft(82,172,56,8)+at(82,172,1.42,jar(5)),t,10,11),
 (a,t)=>both(a,soft(82,172,56,8)+at(82,172,1.42,jar(5,1)),t,10,10,less())],
[/* government bond */
 (a,t)=>G(a,150,soft(70,168,60)+at(70,168,1.1,gov())+mine(10)+arrow('M172 116H130M138 108l-8 8 8 8',NAVY)+tag(70,207,t[0])),
 (a,t)=>G(a,170,soft(82,180,74,8)+at(82,180,1.24,gov())+soft(236,190,72,8)+at(236,190,1.52,bond())+tag(82,207,t[0])),
 (a,t)=>both(a,soft(82,168,60)+at(82,168,1.1,gov())+ln('M122 74C142 30 186 22 212 56',2.4,'#8fa3c8','stroke-dasharray=".5 6.500"'),t,10,10,late(.5,bit())+late(1.1,disc(186,34,11))+late(1.7,disc(138,46,11))),
 (a,t)=>both(a,soft(70,184,60)+sale(),t,10,9)],
[/* gold */
 (a,t)=>G(a,150,as('warm','sky',()=>held(150,140,1.7,at(158,143,1.24,gold())))),
 (a,t)=>G(a,150,soft(86,182,52,8)+at(86,182,1.32,globe())+me(()=>held(226,146,1.36,at(226,148,1.35,bar())))+tag(86,207,t[0])),
 (a,t)=>both(a,soft(82,172,66)+at(80,172,1.18,gold()),t,10,11),
 (a,t)=>both(a,soft(82,172,66)+at(80,172,1.18,gold()),t,10,6)],
[/* stock fund */
 (a,t)=>G(a,0,at(35,92,.84,rina(130))+at(104,88,.84,joko(130))+at(217,90,.86,you(130,{},-1.4))+at(286,88,.84,nina(130))
  +[B,Y,MID].map((c,j)=>[...Array(4).keys()].map(i=>p(`M${n(j*106.7+i*26.7)} 0h26.700v24a13.350 13.350 0 0 1-26.700 0z`,i%2?W:c)).join('')).join('')+re(98,31,124,28,6,NAVY,op(.2))+re(98,29,124,27,6,W)+word(160,47.5,t[0])
  +re(0,188,320,40,0,MID)+re(0,168,320,22,0,W)+re(0,190,320,5,0,NAVY,op(.14))+[35,104,217,286].map(x=>soft(x,181,19,4)+few(x,183,27)).join('')+soft(160,181,24,5)+at(160,183,.6,jar(4))+tag(217,208,t[1])),
 (a,t)=>G(a,0,re(0,140,320,84,0,LOW,dim(LOW))+soft(76,152,60)+at(76,152,1.5,house())+at(206,72,1.36,you(120,OLD,-1.6,0,-3))+re(0,184,320,60,0,SAND)+re(0,184,320,4,0,SAND2)+at(116,206,1.5,ln('M12-17q8 0 6 6-2 4-8 4',3.2,B)+p('M-11-20h22v11Q11 0 0 0T-11-9z',B)+el(0,-20,11,2.6,NAVY))+tag(220,206,t[0])),
 (a,t)=>G(a,150,stall(26,168,112,144,t[0],1)+mine(10,11)+move(1)+tag(214,207,t[1])),
 (a,t)=>G(a,150,stall(26,168,112,144,t[0],0)+rain([[12,40],[160,26],[182,66],[162,104],[212,18],[300,30],[270,54],[10,110]])+mine(10,5)+move(0)+tag(214,207,t[1]))],
[/* crypto */
 (a,t)=>G(a,170,[74,246].map((x,i)=>soft(x,183,50,7)+at(x,102,1,phone(86,158,rows(-28,-48,[.7],56,NAVY)+re(-28,-36,56,30,6,i?B:ICE)+rows(-20,-24,[1],40,i?'#a9c6f3':'#c3d0e6')+rows(-28,8,[1,.7,.85],56,'#c3d0e6',12)+re(-28,50,56,15,7.500,i?B:'#c3d0e6')))).join('')+`<g class="sl">${digi(160,86,23)}</g>`+arrow('M178 126H142M151 117l-9 9 9 9',NAVY)+tag(74,207,t[0])+tag(246,207,t[1])),
 (a,t)=>G(a,150,ln('M42 130 88 70 134 130z',2.6,'#8fa3c8')+at(88,84,1,comp())+soft(40,158,28,5)+soft(136,158,28,5)+at(40,157,1,comp())+at(136,157,1,comp())+soft(214,168,36,6)+digi(214,130,36)+ln('M236 104C246 92 262 90 274 98',2.4,NAVY)+at(276,128,1.06,hangQ(),4)+tag(88,207,t[0])+tag(244,207,t[1])),
 (a,t)=>both(a,chartP(1),t,10,11),
 (a,t)=>both(a,chartP(0),t,10,4)]];
/* --- the home page --- */
/* the phone falls in the toilet, with a splash that is much too big */
const jets=(c,k,e='')=>[['M88 128C84 104 72 86 52 74',10,50,72,6.500],['M80 128C70 112 56 102 38 100',8,35,99.500,5.200],['M96 126C96 100 90 84 80 66',8.500,79,63,5.600]].map(j=>ln(j[0],n(j[1]*k),c,e)+(k<1?'':el(j[2],j[3],j[4],j[4],c))).join('');
SC.toilet=a=>G(a,176,g('translate(42 0)',soft(118,208,70,8)+re(64,24,108,84,8,W)+re(148,24,24,84,8,ICE)+re(56,14,124,15,6,W)+re(56,25,124,4,2,'#c3d0e6')+re(78,40,22,6,3,'#c3d0e6')
 +p('M84 172C88 194 80 204 70 210H168C158 204 148 194 152 172z',W)+p('M124 172h28C148 194 158 204 168 210H134C130 200 126 190 124 172z',ICE)
 +el(118,118,92,25,W)+el(118,118,75,17.5,'#5f86c9')+el(118,121,73,14.500,MID)
 +[0,1].map(i=>g(i?'translate(236 0) scale(-1 1)':'',ln('M98 124C96 92 86 72 66 50',9,MID)+el(64,47.5,6.200,6.200,MID))).join('')
 +`<g class="dr">${at(118,72,1,phone(56,102,re(-25,-38,50,82,3,'#27497f')+p('M-25-10 0-38H18L-25 10z','#35588f')+[[-6,20,8],[9,6,6],[-9,-4,4.5],[7,-14,3.5],[-3,-26,2.5]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="#a9c6f3" fill-opacity=".35" stroke="#cfddf2" stroke-width="1.600"/>`).join('')),17)}</g>`
 +p('M43.500 121C60 113 76 116 92 121 108 126 126 124 142 120 160 115 178 114 192.500 120A75 16.500 0 0 1 43.500 121z',MID)
 +[0,1].map(i=>g(i?'translate(236 0) scale(-1 1)':'',p('M44 122C54 108 68 104 78 106 90 106 98 116 104 128 80 132 58 130 44 122z','#a9c6f3')+jets('#a9c6f3',1)+jets('#e4edfb',.26,op(.9)))).join('')+p('M70 126C76 115 88 113 94 121 97 113 102 114 105 120 109 107 127 107 131 120 134 114 139 113 142 121 148 113 160 115 166 126 140 134 96 134 70 126z','#a9c6f3')+ln('M98 127q8 3 16 1M130 128q8 0 12-2',2,'#dbe7fa')
 +p('M26 120C28 156 66 176 98 180H140C172 176 208 156 210 120 206 136 166 143 118 143S30 136 26 120z',W)+p('M210 120C208 156 172 176 140 180H112C150 172 180 154 192 133 203 129.500 209 125 210 120z',ICE)
 +[[34,54,5],[50,30,3.6],[16,78,3.6],[26,26,2.6],[4,56,2.6],[202,48,5.4],[184,28,3.6],[222,74,3.6],[212,20,2.6],[234,50,2.6],[14,152,2.8],[226,148,2.8]].map(q=>el(...q,q[2],'#6f93cf')+el(q[0]-q[2]*.3,q[1]-q[2]*.35,q[2]*.3,q[2]*.3,'#dbe7fa')).join('')));
/* the scooter with its price tag. In 10 years the tag is so heavy that the back wheel leaves the ground */
const slip=s=>p('M2-35 22-15V37q0 5-5 5H-13q-5 0-5-5V-15z',NAVY,op(.13))+p('M0-38 20-18V34q0 5-5 5H-15q-5 0-5-5V-18z',W)+el(0,-25,3.6,3.6,LOW)+s,hang=()=>slip(disc(0,0,12.5)+re(-12,19,24,4,2,GREEN)+re(-8,27,16,4,2,GREEN)),hangQ=()=>slip(ln('M-8-1q0-8 8-8t8 7q0 5-5.500 7-2.500 1.200-2.500 4.500',4.6,NAVY)+el(0,17.5,2.9,2.9,NAVY));
/* the shadows first: they need the number of the gradient that comes with this picture */
SC.ride=(a,late)=>{const s=late
 ?soft(150,205,96,7)+`<g transform="rotate(14 160 188)">${g('translate(100 206) scale(1.75)',scooter(1))}</g>`+ln('M168 118C190 112 232 100 252 116',2.6,NAVY)+at(250,152,1.42,hang(),3)
 :at(130,206,1.85,scooter())+ln('M190 118C200 116 220 116 229 126',2.6,NAVY)+at(228,142,.62,hang(),4);
 return`<svg viewBox="8 66 284 155" role="img" aria-label="${a}"><defs><radialGradient id="nsh${id++}"><stop offset="0" stop-color="${NAVY}" stop-opacity=".45"/><stop offset="1" stop-color="${NAVY}" stop-opacity="0"/></radialGradient></defs>${s}</svg>`};
/* Nabu, the mascot. Only on the home page and next to “Nabu’s suggestion”. He keeps his own style, the same as in 3D (scene.js): do not use him in the other pictures */
const NABU='<ellipse cx="24" cy="50" rx="5" ry="7" fill="#c98658"/><ellipse cx="80" cy="50" rx="5" ry="7" fill="#c98658"/><ellipse cx="52" cy="47" rx="28" ry="27" fill="#c98658"/><path d="M23 45Q20 15 52 14t29 31q-4-8-9-11-4 4-9 1-6 4-11 0-7 4-12 0-6 4-10 2-5 3-7 8z" fill="#33201c"/><g class="ey"><ellipse cx="42" cy="49" rx="5.500" ry="6.500" fill="#fff"/><ellipse cx="62" cy="49" rx="5.500" ry="6.500" fill="#fff"/><ellipse cx="42.500" cy="49.500" rx="3.500" ry="4.700" fill="#25120f"/><ellipse cx="62.500" cy="49.500" rx="3.500" ry="4.700" fill="#25120f"/></g><path d="M37 39q5-3 9-1M58 38q5-2 9 1" stroke="#33201c" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M44 58h16q-1 9-8 9t-8-9z" fill="#7c1a22"/><ellipse cx="33" cy="58" rx="4.500" ry="3" fill="#ee9077"/><ellipse cx="71" cy="58" rx="4.500" ry="3" fill="#ee9077"/>';
SC.body=()=>`<svg class="body" viewBox="-1 2 114 124" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="M44 102v14M60 102v14" stroke="#27417c" stroke-width="12"/><path d="M38 84 25 98M67 83 86 60" stroke="#ffc22e" stroke-width="10"/></g><circle cx="23" cy="100" r="5" fill="#c98658"/><circle cx="88" cy="58" r="5" fill="#c98658"/><path d="M34 122q0-7 9-7h6v7zM55 122v-7h6q9 0 9 7z" fill="#fff"/><path d="M35 80q0-9 17-9t17 9l3 25q-20 6-40 0z" fill="#ffc22e"/><circle cx="52" cy="91" r="7" fill="#1552c0"/><path d="M49.500 94v-6l5 6v-6" fill="none" stroke="#fff" stroke-width="1.800"/><g class="bob">${NABU}</g></svg>`;
/* the small round photo */
SC.face=()=>`<svg class="nb" viewBox="0 0 104 104" aria-hidden="true"><path d="M0 0h104v104H0z" fill="#1552c0"/><path d="M20 104q0-24 32-24t32 24z" fill="#ffc22e"/><g transform="translate(0 6)">${NABU}</g></svg>`;
/* --- small pictures of 64 x 64, for lists --- */
const I={in:()=>at(32,36,.6,wallet()),jar:()=>at(32,60,.68,p('M-24-80h48V-73q0 5 5 9 5 4 5 11V-10q0 10-10 10h-48q-10 0-10-10V-53q0-7 5-11 5-4 5-9z',MID,op(.55))+jar(4)+g('translate(0 7) scale(.95 1)',lid())),card:()=>at(31,33,.62,card(),-6),
 flag:()=>re(12,56,20,4,2,MID)+ln('M20 58V8',4,'#8fa3c8')+p('M22 9H54L45 21 54 33H22z',B),
 cal:()=>at(32,33,.72,cal(9)),
 shield:()=>p('M32 5 55 13V30Q55 49 32 59 9 49 9 30V13z',B)+p('M32 5 55 13V30Q55 49 32 59z',NAVY,op(.35))+ln('M22 32l7 7 14-15',5,W),
 cut:()=>ln('M22 42 44 8M42 42 20 8',5,'#8fa3c8')+[17,47].map(x=>`<circle cx="${x}" cy="49" r="7.500" fill="none" stroke="${B}" stroke-width="5.500"/>`).join('')+el(32,26,2.4,2.4,NAVY),
 talk:()=>p('M12 8H52Q58 8 58 14V38Q58 44 52 44H31L19 56V44H12Q6 44 6 38V14Q6 8 12 8z',B)+ln('M18 21H46M18 31H36',4,W),
 stop:()=>p('M21 6H43L58 21V43L43 58H21L6 43V21z',RED)+ln('M19 32H45',6.5,W),
 pile:()=>stack(21,59,30,6,4)+stack(44,61,30,6,6),
 pick:()=>ln('M42 42 56 56',7,'#8fa3c8')+el(28,28,21,21,B)+el(28,28,15.5,15.5,W)+ln('M21 28l5 5 10-10',4,B),
 phone:()=>at(32,32,1,phone(32,58,disc(0,-6,8)+rows(-9,8,[1,.65],18,'#8fb0e3',7))),
 id:()=>re(5,13,54,40,6,NAVY,op(.13))+re(4,11,56,40,6,W)+re(4,11,56,9,5,B)+re(4,16,56,4,0,B)+at(19,36,1,el(0,-5,5,6,TONE.you[0])+p('M-9 10C-9 2 9 2 9 10z',Y)+p('M-5.500-5C-6-13 6-13 5.500-5 2-8-2-8-5.500-5z',HAIR))+rows(33,28,[1,.75,.9],20,'#8fa3c8',7),
 bank:()=>at(32,59,.52,bank()),coin:()=>disc(32,32,24),
 doc:()=>re(14,8,40,52,4,NAVY,op(.13))+re(12,6,40,52,4,W)+rows(19,16,[.6,1,1,.8],26,'#8fa3c8',9)+disc(45,50,8),
 lock:()=>at(32,58,1.25,lock(0)),
 out:()=>at(32,47,.92,note(0,0,0))+ln('M32 28V7M24 15l8-8 8 8',4.6,B),
 app:()=>at(32,32,1,phone(34,58,ln('M-7-5 7 9M7-5-7 9',4,NAVY))),
 shut:()=>at(30,57,.5,bank())+el(50,50,12.5,12.5,W)+el(50,50,10.5,10.5,NAVY)+ln('M46 46l8 8M54 46l-8 8',3,W),
 price:()=>ln('M9 8V54H56',3.4,'#8fa3c8')+ln('M16 18 26 30 33 24 49 43M49 32V43H38',4.4,B)};
SC.icon=k=>`<svg viewBox="0 0 64 64" aria-hidden="true">${I[k]()}</svg>`;
/* scam help: somebody you do not know calls, and the red button hangs up. Small, so the call button stays in sight */
SC.hangup=a=>{const b=soft(68,125,46,5);return`<svg viewBox="0 0 136 132" role="img" aria-label="${a}"><defs><radialGradient id="nsh${id++}"><stop offset="0" stop-color="${NAVY}" stop-opacity=".45"/><stop offset="1" stop-color="${NAVY}" stop-opacity="0"/></radialGradient></defs>${re(0,0,136,132,0,PALE,dim(PALE))}${b}${at(68,65,1,phone(70,120,el(0,-25,16,16,LOW)+ln('M-5.700-28.500q0-6.300 5.700-6.300t5.700 5.700q0 3.400-4 5.100-1.700.900-1.700 2.900',3.6,NAVY)+el(0,-14.8,2.2,2.2,NAVY)+rows(-15,-2,[1],30,'#c3d0e6')+`<g class="sk">${el(0,28,16,16,RED)+ln('M-7.700 31q7.700-7.700 15.400 0',5.6,W)}</g>`))}</svg>`};
/* small coins for the loan answer. on: goes to loans */
SC.dot=on=>`<svg viewBox="0 0 40 40" class="${on?'lo':''}" aria-hidden="true">${on?`<circle cx="20" cy="20" r="18" fill="${W}" stroke="${NAVY}" stroke-width="2.500"/>`+ln('M13 20h14',4,NAVY):disc(20,20,19)}</svg>`;
return SC})();
