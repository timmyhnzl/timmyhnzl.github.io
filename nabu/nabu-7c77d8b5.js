/* part 2 of 2, uses part 1 */
function panel(){
 if(cur==='g4'&&!S.a.monthly&&done(QS)){S.monthly=plan().P;S.a.monthly=1;save()}
 const f=flow(cur),i=f.indexOf(cur),k=KEYS[cur],id=f===SS?'scam':cur;
 document.querySelectorAll('[data-p]').forEach(e=>e.hidden=e.dataset.p!==id);
 $('trk').querySelector('i').style.width=(i+1)/f.length*100+'%';$('trk').setAttribute('aria-valuemax',f.length);$('trk').setAttribute('aria-valuenow',i+1);$('trk').setAttribute('aria-label',L(`Pertanyaan ${i+1} dari ${f.length}`,`Question ${i+1} of ${f.length}`));
 $('err').textContent='';$('art').innerHTML=ART[QA[cur]||'scam'];
 if(f===SS){$('sq').textContent=en?tz(F[i][2]):F[i][1];$('sa').innerHTML=[['y',L('Iya','Yes')],['n',L('Nggak','No')],['u',L('Nggak yakin','Not sure')]].map(o=>`<button type="button" data-s="${o[0]}" aria-pressed="${S.sc[i]===o[0]}">${o[1]}</button>`).join('')}
 const c=document.querySelector(`[data-chips="${k}"]`);
 if(c){let v=chipsFor(k);
  c.innerHTML=v.map(x=>`<button type="button" data-n="${x}" aria-pressed="${!!S.a[k]&&S[k]===x}">${label(k,x)}</button>`).join('');$(k).value=S.a[k]?(k==='years'?S[k]:num(S[k])):''}
 if(k==='exp')est();
 const o=document.querySelector(`[data-pick="${k}"]`);
 if(o){const list=k==='dep'?[[L('Iya','Yes'),true],[L('Nggak','No'),false]]:(k==='goal'?G:k==='tol'?T:C).map((x_,j)=>[x(x_),j]);
  o.innerHTML=list.map(a=>`<button type="button" data-o="${a[1]}" aria-pressed="${!!S.a[k]&&S[k]===a[1]}">${a[0]}</button>`).join('');if(k==='goal')o.className='ch two'}
 document.querySelectorAll('.rp').forEach(e=>{const q=sym();e.dataset.s=q;e.firstElementChild.style.setProperty('padding-left',28+q.length*14+'px','important')});
 if(cur==='g5'){const b=local()?1e7:nice(pay());document.querySelector('[data-p=g5] h2').textContent=L(`Duitmu ${mo(b)} turun jadi ${mo(b*.7)}. Kamu…`,`Your ${mo(b)} drops to ${mo(b*.7)}. What do you do?`)}
 $('ow').hidden=!(cur==='g1'&&S.a.goal&&S.goal===6);
 $('next').hidden=!(c||!$('ow').hidden);
}
let risky=false;
function next(){if(cur==='g6'){risky=false;S.as=S.goal===0?0:[1,2,5][level()[0]-1];save();goals()}const f=flow(cur),i=f.indexOf(cur);go(i<f.length-1?f[i+1]:f===QS?'plan':f===GS?'try':'verdict')}
$('qf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=KEYS[cur],d=b.dataset;if((d.n||d.o||d.s)&&performance.now()-shown<350)return; // ignore accidental double taps

 if(d.n!==undefined){S[k]=+d.n;S.a[k]=1;save();draw();next()}
 else if(d.o!==undefined){S[k]=k==='dep'?d.o==='true':+d.o;S.a[k]=1;save();draw();if(k==='goal'&&S.goal===6){panel();$('other').focus()}else next()}
 else if(d.s){const i=SS.indexOf(cur);S.sc[i]=d.s;save();d.s==='y'&&F[i][0]?go('verdict'):next()}});
$('qf').onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'&&!e.isComposing){e.preventDefault();$('next').click()}};
$('next').onclick=()=>{const k=KEYS[cur];if(flow(cur)===SS||k==='dep'||k==='tol'||k==='cap')return;
 if(!S.a[k])return $('err').textContent=L('Isi dulu angkanya, ya. Kira-kira aja nggak apa-apa.','Type a number first. A rough guess is fine.');
 if((k==='exp'||k==='target'||k==='years')&&!S[k])return $('err').textContent=L('Angkanya harus lebih dari 0.','This needs to be more than 0.');
 if(k==='monthly'&&done(QS)&&S.monthly>S.inc-S.exp)return $('err').textContent=L(`Sisa uangmu ${mo(S.inc-S.exp)} per bulan. Pilih segitu atau kurang.`,`You have ${mo(S.inc-S.exp)} left each month. Choose that or less.`);
 if(k==='years'){S.years=yrs();save()}next()};
$('back').onclick=()=>{const f=flow(cur),i=f.indexOf(cur);go(i?f[i-1]:f===GS?'plan':'home')};
$('exit').onclick=()=>go(flow(cur)===GS?'plan':'home');
$('begin').onclick=()=>go(done(QS)?'plan':QS.find(p=>!S.a[KEYS[p]]));
$('toGoal').onclick=()=>go(plan().n===1?'cut':done(GS)?'try':'g1');
let sel=0,at0=0;
$('mood').onclick=e=>{const b=e.target.closest('button');if(b){S.mood=b.dataset.m;save();draw();$('begin').focus({preventScroll:true})}};
$('cols').onclick=e=>{const b=e.target.closest('button');if(b){sel=+b.dataset.n;draw();$('cols').children[sel-1].focus()}};
function health(){const {inc,exp,sav,debt}=S,g=S.dep?6:3,keep=inc?(inc-exp)/inc:-1,m=exp?sav/exp:99,pc=Math.round(keep*100),q=[
 [keep>=.1?'ok':keep>0?'mid':'bad',L('Sisa uang per bulan','Money left over each month'),L('Sehat: 10% atau lebih','Healthy: 10% or more'),keep<0?L('Minus','Overspending'):pc+'%'],
 [m>=g?'ok':m>=1?'mid':'bad',L('Bisa tahan tanpa pemasukan','Your savings would last'),L(`Sehat: ${g} bulan atau lebih`,`Healthy: ${g} months or more`),m>=24?L('24+ bulan','24+ months'):m<1?L(`${Math.floor(m*30)} hari`,`${Math.floor(m*30)} days`):L(`${num1(Math.floor(m*10)/10)} bulan`,`${num1(Math.floor(m*10)/10)} month${Math.floor(m*10)===10?'':'s'}`)],
 [!debt?'ok':debt<=inc?'mid':'bad',L('Utang mahal','High-interest debt'),L('Sehat: nggak ada','Healthy: none'),debt?mo(debt):L('Nol','None')]],ok=q.filter(x=>x[0]==='ok').length,s=q.some(x=>x[0]==='bad')?'bad':ok<3?'mid':'ok';
 return{q,ok,s,name:{bad:L('butuh pertolongan pertama','needs urgent care'),mid:L('lumayan, belum aman','fair'),ok:L('sehat','good')}[s]}}
function draw(){
 const p=done(QS)?plan():{n:0},N=L(['Atur pemasukan','Dana jaga-jaga','Lunasi utang','Dana darurat','Kembangin duit'],['Balance your money','Starter backup','Clear debt','Safety fund','Grow your money']);
const D=L(['Pemasukan lebih gede dari pengeluaran','Simpan 1 bulan pengeluaran','Lunasi pinjol, kartu kredit, paylater',`Simpan ${S.a.dep?S.dep?6:3:'3–6'} bulan pengeluaran`,'Nabung dan investasi buat tujuanmu'],['Earn more than you spend','Save 1 month of spending','Loan apps, credit cards, paylater',`Save ${S.a.dep?S.dep?6:3:'3–6'} months of spending`,'Save and invest for your goals']),I=['in','jar','card','shield','flag'];
const W=L(['Atur duit','Dana awal','Lunasi utang','Dana darurat','Duit tumbuh'],['Balance','Backup','Clear debt','Safety fund','Grow money']),md0=S.mood,he=p.n?health():null,at=p.n||({b:2,c:3}[md0]||1),pick=sel||at;
 $('cols').innerHTML=W.map((w,i)=>{const n=i+1,st=!p.n?'':n<p.n?'done':n===p.n?'now':'';return`<button type="button" class="${st}" style="--i:${n}" data-n="${n}" aria-pressed="${n===pick}"${st==='now'?' aria-current="step"':''} aria-label="${L('Langkah','Step')} ${n}: ${N[i]}">${n===at?BODY(p.n):''}<span><b>${w}</b><small>${st==='done'?'✓':st==='now'?L('Di sini','You’re here'):n}</small></span></button>`}).join('');
 $('face2').innerHTML=NABU(p.n);const go1=p.n||Object.keys(S.a).length,md=S.mood;
 $('hh').textContent=p.n?L(`Keuanganmu: ${he.name}.`,`Your financial health: ${he.name}.`):L('Kalau pemasukanmu berhenti hari ini, kamu tahan berapa lama?','If your income stopped today, how long would your money last?');
 $('sb').textContent=p.n?L(`${he.ok} dari 3 cek udah sehat. Berikutnya: ${N[p.n-1].toLowerCase()}.`,`${he.ok} of 3 checks are healthy. Next: ${N[p.n-1].toLowerCase()}.`):L('Nabu cek kesehatan keuanganmu lewat 5 pertanyaan, terus kasih tahu langkah pertamanya.','Answer 5 questions. Nabu checks your financial health and shows you where to start.');
 $('hi').textContent=sel?`${sel}. ${N[sel-1]}: ${D[sel-1].charAt(0).toLowerCase()+D[sel-1].slice(1)}.`:p.n?L(`Kamu di langkah ${p.n}: ${N[p.n-1].toLowerCase()}.`,`You’re on step ${p.n}: ${N[p.n-1].toLowerCase()}.`):go1?L('Eh, balik lagi! Lanjut yuk.','Welcome back! Let’s finish this.'):md==='a'?L('Yah, hujan! Yuk siapin payungnya dulu.','Uh-oh, rain! Let’s get your umbrella ready.'):md==='b'?L('Lumayan! Yuk gedein payungnya.','Not bad! Let’s make that umbrella bigger.'):md==='c'?L('Mantap, aman! Mau naik setinggi apa?','Nice, you’re covered! How high can you go?'):md?L('Nggak apa-apa. Yuk cari tahu bareng.','That’s okay. Let’s find out together.'):L('Hai, aku Nabu. Jujur aja ya!','Hi, I’m Nabu. Be honest!');
 $('hi').className=at>3?'r':'';$('hi').style.setProperty('--b',at>3?(at-4)*30+'px':(at-1)*30+'px');$('hi').style.maxWidth=at===4?'46%':'';
 shop();at0=p.n;$('cols').parentElement.style.minHeight=at===3?'364px':'';rocks(p.n);globalThis.nabuS={at:pick-1,n:p.n,sel,N:W,here:L('Di sini','You’re here'),done:'✓',mood:sel?'':p.n?{bad:'rain',mid:'cloud',ok:'sun'}[he.s]:{a:'rain',b:'cloud',c:'sun',x:'q'}[md0]||''};globalThis.nabu3?.(nabuS);
 const ask=!go1&&!md;$('mood').hidden=!ask;$('begin').hidden=ask;
 $('mood').innerHTML=[['a',L('Kurang dari sebulan','Less than 1 month')],['b',L('1–3 bulan','1–3 months')],['c',L('3 bulan lebih','More than 3 months')],['x',L('Nggak tahu','Not sure')]].map(m=>`<button type="button" data-m="${m[0]}">${m[1]}</button>`).join('');
 $('begin').textContent=p.n?L('Lihat hasil cek','See my results'):Object.keys(S.a).length?L('Lanjutin','Continue'):L('Cek keuanganku','Check my finances');
 $('toGoal').textContent=p.n===1?L('Cari 3 pengeluaran yang bisa dipotong','Find 3 costs to cut'):L('Lihat tabunganku bisa jadi berapa','See how my savings could grow');
 if(p.n)suggest(p);
 if(done(GS))goals();
}
function suggest(p){
 const k=mo,pc=v=>Math.max(v>0?7:0,Math.min(100,v/Math.max(S.inc,S.exp,1)*100)),J=(n,v,c,c2,on)=>`<div${on?' class="pick"':''}><div class="jar" style="--h:${pc(v)}%;--c:${c};--c2:${c2}"><i></i></div><b>${k(v)}</b><span>${n}</span></div>`;
 const H=health();$('hc').innerHTML=`<h2>${L('Keuanganmu: ','Your financial health: ')}${H.name}</h2><p>${L(`${H.ok} dari 3 cek sehat`,`${H.ok} of 3 checks are healthy`)}</p><ul>${H.q.map(x=>`<li class="${x[0]}"><i>${{ok:'✓',mid:'~',bad:'!'}[x[0]]}</i><div><b>${x[1]}</b><span>${x[2]}</span></div><em>${x[3]}</em></li>`).join('')}</ul>`;
 $('steps').innerHTML=[1,2,3,4,5].map(i=>`<i class="${i<p.n?'d':i===p.n?'n':''}"></i>`).join('');$('steps').setAttribute('aria-label',L(`Langkah ${p.n} dari 5`,`Step ${p.n} of 5`));
 $('eye').textContent=L(`Saran Nabu · langkah ${p.n} dari 5`,`Nabu’s suggestion · step ${p.n} of 5`);$('rt').textContent=p.big;$('why').textContent=p.why;
 $('jars').innerHTML=p.n===1?J(L('Pemasukan','Income'),S.inc,'#2a6fe0','#1552c0')+J(L('Pengeluaran','Spending'),S.exp,'#93152a','#6f0d1e')+J(L('Dikurangi','To cut'),p.cut,'#f2a900','#cf8d00',1):J(L('Biaya hidup','Living'),S.exp,'#2a6fe0','#1552c0')+J(p.n===3&&!p.m?L('Dana darurat','Safety fund'):p.n===3?L('Bayar utang','Pay debt'):p.name,p.P,'#f2a900','#cf8d00',1)+J(L('Bebas dipakai','Yours to enjoy'),p.fun,'#aa1f34','#861326');
 $('shw').hidden=p.n===1;$('sh').value=p.left>0?p.P/p.left*100:80;$('sh').setAttribute('aria-label',L('Berapa persen sisa uang yang disisihkan','How much of the leftover money to set aside'));
 $('bar').hidden=!p.goal;if(p.goal){const w=Math.max(3,Math.min(100,p.have/p.goal*100)),t=p.m>=24?L(`sekitar ${num(p.m/12)} tahun lagi`,`about ${num(p.m/12)} years to go`):p.m?L(`sekitar ${p.m} bulan lagi`,`about ${p.m} month${p.m>1?'s':''} to go`):L('bisa lunas sekarang','you can pay it off now');
  $('bar').innerHTML=`<div class="ends"><b>${p.name}</b><b>${t}</b></div><div class="t"><i style="width:${w}%"></i></div><div class="ends"><span>${p.n===3?L('Bisa dibayar sekarang ','You can pay now '):L('Sudah ada ','You have ')}${k(p.have)}</span><span>${L('Target ','Target ')}${k(p.goal)}</span></div>`}
 $('acts').innerHTML=p.acts.map(a=>`<li>${ART[a[0]]}<span>${a[1]}<small>${a[2]||''}</small></span></li>`).join('');
}
function goals(){
 const [l,w]=level(),a=A[S.as],m=S.rates[S.as]??a[2];
 $('lw').innerHTML='<b>'+L('Level risiko kamu: ','Your risk level: ')+L(['main aman','seimbang','siap naik turun'],['low','medium','high'])[l-1]+'</b>';
 const f=document.activeElement?.id;
 const hid=A.filter((a,i)=>a[1]>l&&i!==S.as).length;$('risky').hidden=!hid&&!risky;$('risky').textContent=risky?L('Sembunyiin yang lebih berisiko','Hide riskier ones'):L(`Lihat ${hid} yang lebih berisiko`,`Show ${hid} riskier one${hid>1?'s':''}`);
 $('as').innerHTML=A.map((a,i)=>a[1]>l&&!risky&&i!==S.as?'':`<button type="button" id="as${i}" data-v="${i}" aria-pressed="${S.as===i}">${x(a[0])}<small>${a[1]<=l?L('Masih di levelmu','Fits your level'):L('Di atas levelmu','Above your level')}</small></button>`).join('');
 if(/^as\d/.test(f||''))$(f)?.focus();
 $('what').textContent=x(a[4]);$('bad').textContent=x(a[6]);
 $('info').innerHTML=`<p><b>${L('Kenapa levelku segitu?','Why this level?')}</b>${w}</p><p><b>${L('Untungnya dari mana?','How do you make money from it?')}</b>${x(a[5])}</p><p><b>${L('“Masih di levelmu” artinya apa?','What does “fits your level” mean?')}</b>${L('Boleh dipelajari dulu, bukan berarti harus dibeli.','It means it’s reasonable to look into. It doesn’t mean you should buy it.')}</p>`;
 if(document.activeElement!==$('rate'))$('rate').value=String(m).replace('.',en?'.':',');
 if(document.activeElement!==$('start'))$('start').value=num(S.start);
 const ms=yrs()*12;$('sum').innerHTML=`<p>${L('Ini duit yang kamu <b>tabung</b>, bukan yang kamu belanjakan. Sisa uang setelah semua kebutuhan bulanan.','This is money you <b>save</b>, not money you spend. It’s what’s left after your monthly costs.')}</p><div class="sm"><div>${JAR}<b>${mo(S.monthly)}</b><span>${L('ditabung tiap bulan','saved each month')}</span></div><i>×</i><div>${CALI}<b>${L(`${ms} bulan`,`${ms} months`)}</b><span>${L(`${yrs()} tahun`,`${yrs()} year${yrs()>1?'s':''}`)}</span></div><i>=</i><div class="hl">${PILE}<b>${mo(S.start+S.monthly*ms)}</b><span>${S.start?L(`termasuk ${mo(S.start)} yang sudah ada`,`including the ${mo(S.start)} you already have`):L('total tabunganmu','you saved')}</span></div></div><a class="tl" href="#g1">${L('Ubah angka ini','Change these numbers')}</a>`;
 R=simulate(m,a[3]);const e=R.pts.at(-1),P=q=>q>.99?L('lebih dari 99%','over 99%'):q<.01?L('kurang dari 1%','under 1%'):num(q*100)+'%';
 $('st').textContent=L(`${x(a[0])} selama ${yrs()} tahun`,`${x(a[0])} for ${yrs()} year${yrs()>1?'s':''}`);
 year(R.M);
const gr=(1+m/100)**(1/12),gm=gr**R.M,an=Math.abs(gr-1)<1e-9?R.M:(gm-1)/(gr-1),need=Math.max(0,Math.ceil((S.target-S.start*gm)/an/U())*U()),ty=L(`${yrs()} tahun`,`${yrs()} year${yrs()>1?'s':''}`);
 $('tip').innerHTML=a[3]>=15?L(`Kalau lagi jelek, hasilnya cuma ${mr(e[1])}.`,`In a bad case, you’d have ${mr(e[1])}.`)+`<small>${L(`Padahal kamu setor ${mo(R.paid)}. Jangan diandalkan buat duit yang ada tanggal pakainya.`,`You’d have saved ${mo(R.paid)}. Don’t rely on this for money you need by a certain date.`)}</small>`:(need>S.monthly?L(`Biar sampai ${mo(S.target)} dalam ${ty}, nabung sekitar ${mo(need)} per bulan.`,`To reach ${mo(S.target)} in ${ty}, save about ${mo(need)} a month.`):L(`${mo(S.monthly)} per bulan kira-kira cukup buat sampai ${mo(S.target)}.`,`${mo(S.monthly)} a month is roughly enough to reach ${mo(S.target)}.`))+`<small>${need>S.monthly?L(`Sekarang ${mo(S.monthly)}. Kalau keberatan, tambah tahunnya atau kecilin targetnya.`,`You’re saving ${mo(S.monthly)} now. If the higher amount is too much, give it more years or lower your target.`):L('Kalau hasilnya sesuai perkiraan rata-rata. Nggak dijamin.','This assumes average returns. It isn’t guaranteed.')}</small>`;
 const mt=(n,q,c)=>`<div class="mt"><span>${n}</span><span>${P(q)}</span><div class="t"><i style="width:${q*100}%;background:${c}"></i></div></div>`;
 $('hit').innerHTML=mt(L(`Peluang sampai ${mo(S.target)} `,`Chance of reaching ${mo(S.target)} `),R.hit,'#2f8f4e')+mt(L('Peluang rugi ','Chance of losing money '),R.loss,'#c02c40');
 $('infl').innerHTML='<b>'+L('Kalau harga barang naik?','What if prices rise?')+'</b> '+L(`Kalau naik 3% per tahun, hasil “Kira-kira” rasanya kayak ${mo(e[2]/1.03**yrs())} sekarang.`,`If prices rise 3% a year, the “typical” result would be worth about ${mo(e[2]/1.03**yrs())} in today’s money.`);
 globalThis.guide?.();
}
globalThis.nabuApp={$,L,mo,local,A,ART,level,save:()=>save(),setLang:l=>setLang(l),goals:()=>goals(),get S(){return S},z:t=>tz(t),get lang(){return zh()?'zh':en?'en':'id'},get en(){return en},get R(){return R}};
function verdict(){
 const e=Object.entries(S.sc),stop=e.some(([i,v])=>v==='y'&&F[i][0]),wait=e.some(([,v])=>v!=='n')||e.length<F.length;
 $('vv').className='band '+(stop?'':wait?'wait':'ok');
 $('vt').textContent=stop?L('Berhenti. Jangan kirim uang.','Stop. Don’t send money.'):wait?L('Hati-hati. Tahan dulu.','Careful. Wait first.'):L('Belum kelihatan tanda bahaya','No warning signs so far');
 const hw=hot(where()),who=hw&&!hw.po?hw.n:L('polisi','the police')+(hw?` (${hw.n})`:'');$('vd').textContent=(stop?L(`Ini ciri-ciri penipuan. Jangan kasih data apa pun, terus telepon ${who} dan orang yang kamu percaya.`,`This is a strong sign of a scam. Share no details, then call ${who} and someone you trust.`):wait?L('Jangan bayar dulu. Hubungi pihak aslinya lewat nomor resmi yang kamu cari sendiri.','Don’t pay yet. Contact the real company or person on an official number you find yourself.'):L('Bukan berarti aman, ya. Tetap cek izinnya sebelum bayar.','That doesn’t prove it’s safe. Still check the licence before paying.'));
}
function lang(){
 document.documentElement.lang=zh()?'zh-Hant':en?'en':'id';$('lang').textContent=(TRL?TRL.slice(0,2).toUpperCase():zh()?'ZH':en?'EN':'ID')+' ▾';$('lang').setAttribute('aria-label',L('Ganti bahasa','Change language'));$('cyb').innerHTML=flag(S.cy)+' '+S.cy+' ▾';$('cyb').setAttribute('aria-label',L('Ganti mata uang, sekarang ','Change currency, now ')+dn('currency',S.cy));
 tr.forEach(e=>e.innerHTML=en?tz(e.dataset.en):e.dataset.id);
 $('cs').placeholder=L('Cari negara atau mata uang','Search country or currency');$('cs').setAttribute('aria-label',$('cs').placeholder);
 draw();if(flow(cur))panel();verdict();reHelp();globalThis.nabuCheck?.();if(R)globalThis.guide?.();
}
/* costs that are easy to trim: [id, Indonesian, English, tip id, tip en] */
const CO=[['Makan di luar, pesan antar','Eating out, food delivery','Masak atau bawa bekal 3 hari seminggu.','Cook or bring food 3 days a week.'],['Kopi, minuman, jajan','Coffee, bubble tea, snacks','Dari tiap hari jadi dua hari sekali.','Every second day instead of every day.'],['Langganan dan aplikasi','Subscriptions and apps','Stop yang nggak kamu buka bulan ini.','Cancel the ones you didn’t open this month.'],['Belanja online','Online shopping','Tunggu 2 hari sebelum bayar. Sering kali udah nggak pengen.','Wait 2 days before you pay. Often you won’t want it any more.'],['Ojol dan taksi','Ride apps and taxis','Naik bus, kereta, atau sepeda buat jarak dekat.','Take the bus, train or a bike for short trips.'],['Paket HP dan internet','Phone and internet plan','Tanya paket yang lebih murah. Banyak yang bayar kuota nggak kepakai.','Ask for a cheaper plan. Many people pay for data they don’t use.'],['Nongkrong, game, hiburan','Nights out, games, fun','Tentuin batas per minggu, terus berhenti pas habis.','Set a weekly limit and stop when it’s gone.'],['Rokok dan vape','Cigarettes and vapes','Kurangi sedikit tiap minggu.','Cut down a little each week.']];
let cp=[];
function cuts(){const p=plan();if(p.n!==1)return;const c=p.cut,n=cp.length,big=c>S.exp*.3,ev=Math.ceil(c/(n||3)/U())*U(),y=o=>en?tz(o):o,d=Math.max(1,Math.round(c/30));
 $('cutv').innerHTML=`<h2 tabindex="-1">${grw?L('Cari sisa uang dulu, baru nabung','First find some money to save'):L('Cari 3 pengeluaran yang bisa dipotong','Find 3 costs to cut')}</h2><p>${S.inc<S.exp?L(`Tiap bulan kamu kurang ${mo(c)}. Selama masih kurang, tabungan bakal habis atau jadi utang.`,`You’re short by ${mo(c)} every month. While that goes on, savings run out or turn into debt.`):L(`Uangmu habis pas tiap bulan. Target pertama: sisain ${mo(c)}.`,`Your money runs out exactly each month. First target: keep ${mo(c)}.`)}</p>
<p><b>${L('Pilih yang paling nggak bikin kamu sedih kalau dikurangi.','Pick the ones you’d miss least.')}</b> ${n}/3</p><div class="ch two">${CO.map((o,i)=>`<button type="button" data-u="${i}" aria-pressed="${cp.includes(i)}">${y(o[en?1:0])}</button>`).join('')}</div>
${n?`<div class="fx"><b>${n>1?L(`Potong ${mo(ev)} per bulan dari masing-masing`,`Cut ${mo(ev)} a month from each`):L(`Potong ${mo(ev)} per bulan dari sini`,`Cut ${mo(ev)} a month from this`)}</b>${L(`Sekitar ${mo(Math.ceil(ev/4))} per minggu.`,`That’s about ${mo(Math.ceil(ev/4))} a week.`)}</div><ul class="cl">${cp.map(i=>`<li><b>${y(CO[i][en?1:0])}</b><span>${y(CO[i][en?3:2])}</span></li>`).join('')}</ul>`:''}
<p><b>${L('Kenapa yang kecil-kecil?','Why small things?')}</b> ${L(`Karena berulang. Sekitar ${mo(d)} per hari jadi ${mo(c)} per bulan.`,`Because they repeat. About ${mo(d)} a day adds up to ${mo(c)} a month.`)}</p>
${big?`<p class="gw">${L('Jumlah ini gede buat dipotong dari jajan aja. Lihat juga sewa, cicilan, dan cara nambah pemasukan. Ngobrol sama pemberi pinjaman sebelum telat bayar.','That’s a lot to cut from small things alone. Look at rent, instalments and extra income too, and talk to your lender before you miss a payment.')}</p>`:''}
<div class="row"><a class="btn" href="#q2">${L('Ubah pengeluaranku','Update my spending')}</a><a class="btn" href="#plan">${L('Balik ke rencanaku','Back to my plan')}</a></div>`}
$('cutv').onclick=e=>{const b=e.target.closest('[data-u]');if(!b)return;const i=+b.dataset.u;cp=cp.includes(i)?cp.filter(x=>x!==i):[...cp,i].slice(-3);cuts();$('cutv').querySelector(`[data-u="${i}"]`).focus()};
/* "I don't know" on spending: add it up from rough parts */
const ER=[['Makan dan minum','Food and drinks',[.1,.2,.3,.45,.7]],['Sewa atau tempat tinggal','Rent or home',[.15,.25,.4,.6,.9]],['Transportasi','Transport',[.02,.04,.08,.15,.25]],['HP, internet, listrik','Phone, internet, power',[.02,.04,.07,.12,.2]],['Belanja, hiburan, lainnya','Shopping, fun, other',[.03,.07,.15,.25,.4]],['Keluarga dan cicilan','Family and instalments',[.05,.1,.2,.35,.6]]];
let es=[],eo=false;
function est(){const B=Math.sqrt((S.inc||pay())*pay());$('est').hidden=!eo;document.querySelector('[data-chips=exp]').hidden=eo;$('idk').textContent=eo?L('Aku mau isi angkanya sendiri','I’ll type the amount instead'):L('Aku nggak tahu','I don’t know');if(!eo)return;
 $('est').innerHTML=`<p>${L('Nggak apa-apa, banyak yang nggak tahu. Kira-kira aja per bagian.','That’s normal. Most people don’t. Just guess each part.')}</p>`+ER.map((o,i)=>`<label><span>${en?tz(o[1]):o[0]}</span><select data-e="${i}"><option value="0">${L('Nggak ada','None')}</option>${[...new Set(o[2].map(f=>r5(f*B)))].map(v=>`<option value="${v}"${es[i]===v?' selected':''}>${mo(v)}</option>`).join('')}</select></label>`).join('')+`<p class="et"><b>${L('Total per bulan','Total a month')}: <span id="etot">${mo(es.reduce((a,b)=>a+(b||0),0))}</span></b></p>`}
$('idk').onclick=()=>{eo=!eo;es=[];est()};
$('est').onchange=e=>{es[+e.target.dataset.e]=+e.target.value;const t=es.reduce((a,b)=>a+(b||0),0);S.exp=t;if(t)S.a.exp=1;else delete S.a.exp;$('exp').value=t?num(t):'';$('etot').textContent=mo(t);$('err').textContent='';save()};
/* who to call, by country. Checked 24 Dec 2026 on moi.gov.tw, scamshield.gov.sg, malaysia.gov.my, ftc.gov */
const HP={
IDR:{n:'OJK 157',t:'157',a:['Hotline resmi OJK. Laporkan juga penipuannya ke pusat anti-penipuan IASC lewat formulir di bawah.','OJK’s official hotline. Also report the scam to the anti-scam centre, IASC, using the form below.'],l:['https://iasc.ojk.go.id','iasc.ojk.go.id']},
TWD:{n:'165',t:'165',a:['Hotline anti-penipuan resmi Taiwan, 24 jam. Mereka hubungi polisi dan bank buat coba menahan duitnya. Nggak nyambung? Telepon 110.','Taiwan’s official anti-scam hotline, open 24 hours. They contact police and banks to try to hold the money. Can’t get through? Call 110.'],w:['Tutup dulu teleponnya, baru tekan 165 sendiri. Penipu suka pura-pura nyambungin kamu ke 165.','Hang up first, then dial 165 yourself. Scammers pretend to connect you to it.'],c:['https://www.fsc.gov.tw','fsc.gov.tw']},
SGD:{n:'1799',t:'1799',a:['ScamShield Helpline, 24 jam. Bisa langsung nyambungin kamu ke bank. Habis itu lapor polisi.','ScamShield Helpline, open 24 hours. It can connect you to your bank. Then file a police report.'],l:['https://www.scamshield.gov.sg/i-have-been-scammed/','scamshield.gov.sg'],c:['https://www.mas.gov.sg','mas.gov.sg']},
MYR:{n:'997',t:'997',a:['National Scam Response Centre, 24 jam. Telepon dalam 24 jam pertama supaya mereka bisa coba blokir duitnya.','National Scam Response Centre, open 24 hours. Call within the first 24 hours so they can try to block the money.'],c:['https://www.sc.com.my','sc.com.my']},
USD:{n:'1-877-382-4357',t:'18773824357',a:['Nomor FTC buat lapor penipuan. Laporan online juga bisa di bawah. Bank tetap yang pertama ditelepon.','The FTC’s number for reporting scams. You can also report online below. Still call your bank first.'],l:['https://reportfraud.ftc.gov','reportfraud.ftc.gov'],c:['https://www.investor.gov','investor.gov']}};
/* scam lines in other countries: [number, name, note id, note en]. Checked 24 Dec 2026 */
const D24=['Buka 24 jam. Telepon bankmu juga.','Open 24 hours. Call your bank too.'],DWK=['Cuma buka di hari kerja, jadi telepon bankmu dulu.','Open on weekdays only, so call your bank first.'],DBK=['Telepon bankmu juga.','Call your bank too.'];
const H2={HK:['18222','Anti-Scam Helpline (Hong Kong Police)',...D24],MO:['8800 7777','Judiciary Police Anti-Scam Hotline',...DBK],JP:['#9110','警察相談専用電話',...['Nomor konsultasi polisi. Kalau darurat, telepon 110.','Police advice line. In an emergency, call 110.']],KR:['1394','Anti-Voice Phishing Hotline',...['Kalau duitnya lagi ditransfer sekarang, telepon 112.','If the money is leaving right now, call 112.']],CN:['110','公安',...['Polisi. Buat tanya soal penipuan, telepon 96110.','Police. For advice about scams, call 96110.']],IN:['1930','National Cybercrime Helpline',...DBK],PK:['1799','National Cyber Crime Investigation Agency',...DBK],PH:['1326','Inter-Agency Response Center',...D24],TH:['1441','Anti Online Scam Operation Center',...D24],VN:['113','Công an',...['Polisi. Laporin juga nomor penipunya ke 156.','Police. Also report the scammer’s number to 156.']],AU:['1300 292 371','Australian Cyber Security Hotline',...D24],NZ:['105','New Zealand Police',...DBK],GB:['0300 123 2040','Report Fraud',...['Telepon 159 buat langsung nyambung ke bankmu. Di Skotlandia, telepon 101.','Call 159 to reach your bank. In Scotland, call 101 instead.']],CA:['1-888-495-8501','Canadian Anti-Fraud Centre',...DWK],FR:['0 805 805 817','Info Escroqueries',...DWK],NL:['088 786 73 72','Fraudehelpdesk',...DBK],ES:['017','INCIBE',...DBK]};
/* police numbers everywhere else: Wikipedia list of emergency numbers, with corrections from government travel advice */
const PO=Object.fromEntries('AD110 AE999 AF119 AG911 AL129 AM112 AO113 AR911 AT112 AW911 AZ112 BA122 BB211 BD999 BE101 BF17 BG112 BH999 BI117 BJ117 BM911 BN993 BO911 BR190 BS911 BT113 BW999 BY102 BZ911 CD112 CF117 CG117 CH117 CI110 CL133 CM117 CO112 CR911 CU106 CV132 CW911 CY112 CZ112 DE110 DJ17 DK112 DM999 DO911 DZ1548 EC911 EE112 EG122 ER113 ET911 FI112 FJ911 FM911 GA1730 GD911 GE112 GH191 GI199 GM117 GN117 GQ114 GR100 GT110 GW117 GY911 HN911 HR112 HT114 HU112 IE112 IL100 IQ104 IR110 IS112 IT112 JM119 JO911 KE999 KG112 KH117 KI100 KM17 KN911 KW112 KY911 KZ112 LA191 LB112 LC911 LI117 LK119 LR911 LS123 LT112 LU112 LV112 LY1515 MA19 MC17 MD112 ME122 MG117 MH911 MK192 ML17 MM199 MN102 MR117 MT112 MU112 MV119 MW997 MX911 MZ119 NA10111 NE17 NG112 NI118 NO112 NP100 NR110 OM9999 PA911 PE911 PG112 PL997 PR911 PS100 PT112 PW911 PY911 QA999 RO112 RS192 RU102 RW112 SA911 SB911 SC112 SD999 SE112 SI113 SK112 SL019 SM112 SN17 SO888 SR115 SS999 ST112 SV911 SY112 SZ999 TD17 TG117 TJ112 TL112 TM02 TN197 TO911 TR112 TT999 TV911 TZ112 UA102 UG112 UY911 UZ102 VC999 VE911 VU111 WS995 XK192 YE194 ZA10111 ZM999 ZW999'.split(' ').map(c=>[c.slice(0,2),c.slice(2)])),ISO={IDR:'ID',TWD:'TW',SGD:'SG',MYR:'MY',USD:'US'};
const CY=[['IDR','Indonesia','Indonesia'],['TWD','Taiwan','Taiwan'],['SGD','Singapura','Singapore'],['MYR','Malaysia','Malaysia'],['USD','Amerika Serikat','United States'],['','Negara lain','Another country']];
const where=()=>{if(S.ct!==undefined&&(!S.ct||HP[S.ct]||H2[S.ct]||PO[S.ct]))return S.ct;if(HP[S.cy])return S.cy;const l=lands(S.cy);return l.length<5&&(H2[l[0]]||PO[l[0]])?l[0]:''};
const hot=w=>{if(HP[w])return HP[w];if(H2[w]){const h=H2[w];return{n:h[0],t:h[0].replace('#','%23').replace(/[ -]/g,''),nm:h[1],a:[h[2],h[3]]}}if(PO[w])return{n:PO[w],t:PO[w],po:1,a:['Ini nomor polisi. Kalau nggak nyambung, datang ke kantor polisi terdekat. Telepon bankmu juga.','This is the police number. If it doesn’t connect, go to the nearest police station. Call your bank too.']}};
const IS='<a href="https://www.iosco.org/i-scan/" target="_blank" rel="noopener">I-SCAN</a>';
function help(){const w=where(),o=hot(w),oth=!HP[w],y=a=>en?tz(a[1]):a[0],k=u=>`<a href="${u[0]}" target="_blank" rel="noopener">${u[1]}</a>`;document.body.dataset.loc=w==='IDR'?'id':'x';
 const all=Object.keys({...H2,...PO}).map(c=>[c,dn('region',c)]).sort((a,b)=>a[1].localeCompare(b[1],zh()?'zh-Hant':undefined));
 $('hlp').innerHTML=`<p style="margin-bottom:6px"><b>${L('Kamu di mana?','Where are you?')}</b></p><div class="wh">${CY.map(c=>`<button type="button" data-w="${c[0]}" aria-pressed="${c[0]===w||!c[0]&&oth}">${en?tz(c[2]):c[1]}</button>`).join('')}</div>`+(oth?`<select id="cts" aria-label="${L('Pilih negaramu','Choose your country')}"><option value="">${L('Pilih negaramu','Choose your country')}</option>${all.map(c=>`<option value="${c[0]}"${c[0]===w?' selected':''}>${c[1]}</option>`).join('')}</select>`:'')+(o?`<a class="btn main big call" href="tel:${o.t}">${o.po?L('Telepon polisi ','Call the police '):L('Telepon ','Call ')}${o.n}</a><p>${o.nm?`<b>${o.nm}</b><br>`:''}${y(o.a)}</p>${o.w?`<p class="gw">${y(o.w)}</p>`:''}${o.l?`<p><b>${k(o.l)}</b></p>`:''}`:'');
 $('vck').innerHTML=w==='IDR'?'':`<h3 style="margin-top:28px">${L('Cek dulu sebelum bayar','Check before you pay')}</h3>`+(w==='TWD'||w==='SGD'||H2[w]&&w!=='CN'&&w!=='VN'?`<a class="btn" href="tel:${o.t}">${L('Telepon ','Call ')}${o.n}</a><p>${L('Ceritain tawarannya. Mereka bisa bantu cek ini penipuan atau bukan.','Tell them about the offer. They can help you check if it’s a scam.')}</p>`:'')+`<p>${o?.c?L(`Cek izin perusahaannya di ${k(o.c)}. Jangan pakai link atau nomor dari yang nawarin.`,`Look up the company’s licence at ${k(o.c)}. Don’t use a link or number from the offer.`):L(`Cari nama perusahaannya di ${IS}, daftar peringatan dari pengawas keuangan sedunia. Nggak ada di daftar bukan berarti aman.`,`Search the company’s name on ${IS}, a worldwide list of warnings from financial regulators. Not being on the list doesn’t mean it’s safe.`)}</p>`}
$('hlp').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;const v=b.dataset.w;if(v||HP[where()])S.ct=v;save();help();verdict();(v?$('hlp').querySelector(`[data-w="${v}"]`):$('cts')).focus()};
$('hlp').onchange=e=>{if(e.target.id!=='cts')return;S.ct=e.target.value;save();help();verdict();$('cts').focus()};
const reHelp=()=>{help();if(cur==='cut')cuts()};
const setLang=l=>{en=l!=='id';S.lang=l;save();lang()};
for(const k of['inc','exp','sav','debt','target','monthly','start'])$(k).addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,13);S[k]=+d||0;if(d)S.a[k]=1;else delete S.a[k];e.target.value=d?num(+d):'';save();if(k==='start')goals();else $('err').textContent=''});
$('years').addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,2);e.target.value=d;S.years=+d;if(d)S.a.years=1;else delete S.a.years;save();$('err').textContent=''});
$('rate').addEventListener('input',e=>{const v=parseFloat(e.target.value.replace(',','.'));if(v>=-20&&v<=30)S.rates[S.as]=v;else delete S.rates[S.as];save();goals()});
$('rate').onblur=()=>goals();
$('as').onclick=e=>{const b=e.target.closest('button');if(b){S.as=+b.dataset.v;save();goals()}};
$('sh').oninput=e=>{S.sh=+e.target.value;if(S.a.monthly)S.monthly=share(S.inc-S.exp);save();document.body.classList.add('still');draw()};
$('risky').onclick=()=>{risky=!risky;goals()};
$('wipe').onclick=()=>{Object.assign(S,EX,{dep:false,a:{},other:'',start:0,ck:{}});$('other').value='';save();draw()};
$('other').value=S.other||'';$('other').oninput=e=>{S.other=e.target.value;save()};
$('co').value=S.co;$('co').oninput=e=>{S.co=e.target.value;save()};
async function copy(b,t){let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){ok=false}b.textContent=ok?L('Tersalin','Copied'):L('Gagal menyalin','Couldn’t copy');setTimeout(()=>b.innerHTML=en?tz(b.dataset.en):b.dataset.id,1800)}
$('copyOjk').onclick=e=>copy(e.currentTarget,`Halo OJK, saya ingin memastikan apakah ${S.co.trim()||'(nama perusahaan)'} terdaftar dan berizin. Saya mendapat tawaran dari mereka. Terima kasih.`);
let play=0;
function year(m){Y=Math.max(0,Math.min(R.M,m));const p=R.pts;let i=p.findIndex(a=>a[0]>=Y);if(i<1)i=1;const a=p[i-1],b=p[i],u=(Y-a[0])/(b[0]-a[0]),at=k=>a[k]+(b[k]-a[k])*u,paid=at(4)>=1e6?rn(at(4)):Math.round(at(4)),e=p.at(-1),top=Math.max(e[3],e[4],1);
 $('paid').innerHTML=L(`Duit yang kamu tabung: ${mo(paid)}`,`Money you saved: ${mo(paid)}`);
 $('bars').innerHTML=[[L('Kalau jelek','If it goes badly'),at(1)],[L('Kira-kira','A typical result'),at(2)],[L('Kalau bagus','If it goes well'),at(3)]].filter((q,i)=>A[S.as][3]||i===1).map(([n,v])=>{const d=rn(v)-paid,w=q=>q/top*100;return`<div class="rb"><div><span>${n}</span><b>${mr(v)}</b></div><div class="t"><i class="own" style="width:${w(Math.min(v,paid))}%"></i><i class="${d<0?'down':'up'}" style="width:${w(Math.abs(d))}%"></i></div><span class="g">${Math.abs(d)<paid*.001?L('Sama kayak yang disetor','Same as you saved'):d<0?L(`Rugi ${mo(-d)}`,`${mo(-d)} lost`):L(`Untung ${mo(d)}`,`${mo(d)} gained`)}</span></div>`}).join('');
 const t=Math.round(Y/12*10)/10;$('yl').textContent=L('Setelah ','After ')+t.toLocaleString(en?'en-US':'id-ID')+L(' tahun',t===1?' year':' years');$('yr').value=Y/R.M*100;$('yr').setAttribute('aria-valuetext',$('yl').textContent)}
$('yr').oninput=e=>{year(e.target.value/100*R.M)};
function curList(){
 const q=$('cs').value.trim().toLowerCase(),all=Object.keys(FX).map(c=>({c,n:dn('currency',c),l:lands(c).map(r=>dn('region',r)).join(', ')})).sort((a,b)=>a.n.localeCompare(b.n)),hit=all.filter(o=>!q||(o.c+' '+o.n+' '+o.l).toLowerCase().includes(q)),row=o=>`<button type="button" data-c="${o.c}" aria-pressed="${o.c===S.cy}">${flag(o.c)}<span>${o.n}<small>${o.l}</small></span><b>${o.c}</b></button>`;
 $('cl').innerHTML=q?hit.map(row).join('')||`<p>${L('Nggak ketemu. Coba nama negara atau kode, misalnya JPY.','Not found. Try a country or a code, such as JPY.')}</p>`:`<p><b>${L('Sering dipakai','Common')}</b></p>`+TOPC.map(c=>row(all.find(o=>o.c===c))).join('')+`<p><b>${L('Semua mata uang','All currencies')}</b></p>`+all.map(row).join('');
}
$('cyb').onclick=()=>{$('cs').value='';curList();$('cd').showModal();$('cl').scrollTop=0};
$('cs').oninput=curList;$('cx').onclick=()=>$('cd').close();$('cd').onclick=e=>{if(e.target===$('cd'))$('cd').close()};
$('cl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.c;$('cd').close();if(c===S.cy)return;S.cy=c;
 for(const k of['inc','exp','sav','debt','target','monthly','start']){S[k]=0;delete S.a[k]}save();lang();route()};
addEventListener('hashchange',route);lang();cur='';route();
function shop(){const a=local()?2e7:({TWD:8e4,USD:4e3,SGD:15e3,MYR:6e3})[S.cy]||nice(FX[S.cy]*(TYP[S.cy]>2000?3500:1300)),b=rn(a*1.03**10);$('p0').textContent=$('c0').textContent=$('c1').textContent=mr(a);$('p1').textContent=mr(b);$('gap').textContent=L('Kurang ','Short by ')+mo(b-a)}
function rocks(n){ // steps are bundles of banknotes with light, shadow and paper edges, drawn to the real size of the stairs
 const box=$('cols'),W=box.clientWidth,sv=$('rock');if(!W)return;const X0=box.offsetLeft+14,H=sv.clientHeight,big=(W-24)/5>100,cw=(W-24)/5,w=cw-Math.min(12,cw*.08),D=big?34:25;box.style.setProperty('--tp',big?'20px':'17px');
 let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,j=a=>(rnd()-.5)*2*a,f=v=>(+v).toFixed(1);
 const lin=(id,v,st)=>`<linearGradient id="nt-${id}" ${v?'x2="0" y2="1"':''}>${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
 const pal=(k,e,m,d,t0,t1)=>lin('e'+k,1,[[0,m],[.22,e],[.75,e],[1,m]])+lin('t'+k,1,[[0,t1],[1,t0]])+lin('d'+k,1,[[0,d],[1,d]]);
 let o=`<defs>${pal('g','#e3ecd0','#b4c79c','#2f6b45','#b7dba3','#86b97f')}${pal('x','#dfe3e0','#b3bab6','#69756f','#d5dbd7','#a9b2ad')}${lin('sh',0,[[0,'#0a2418',.42],[.09,'#0a2418',0],[.88,'#0a2418',0],[1,'#0a2418',.5]])}${lin('st',0,[[0,'#cdb98c'],[.25,'#fffaf0'],[.65,'#f7ebcd'],[1,'#c4ae7e']])}${lin('sx',0,[[0,'#b9c0bc'],[.25,'#fbfcfb'],[.65,'#eaeeeb'],[1,'#aeb6b1']])}${lin('sy',0,[[0,'#d99a12'],[.22,'#ffdc62'],[.65,'#ffcf3d'],[1,'#cf8f0c']])}${lin('ao',1,[[0,'#0a2418',.5],[1,'#0a2418',0]])}${lin('gl',1,[[0,'#fff',.38],[.35,'#fff',0],[1,'#6b5320',.16]])}<filter id="nt-bl" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="3"/></filter></defs>`;
 for(let i=0;i<5;i++){const h=66+i*30,cx=X0+cw*(i+.5),y=H-h+8,off=n&&i+1>n,now=n===i+1,P=off?'x':'g',ln=off?'#7f8a84':'#5f8a63',ed=off?'#4c5651':'#1e4a33',lb=big?47:62,x=cx-w/2,first=Math.min(lb+8,H-y);
  o+=`<ellipse cx="${cx+3}" cy="${H+1}" rx="${w*.55}" ry="5" fill="#04140d" opacity=".55" filter="url(#nt-bl)"/>`;
  // one bundle: ends puff out, the strap squeezes the middle
  const bundle=(xx,yy,t,strap)=>{const c=xx+w/2,b=1.7,L=`M${f(xx+2)} ${f(yy)}Q${f(xx+w*.2)} ${f(yy-b*.6)} ${f(c-w*.13)} ${f(yy+b)}H${f(c+w*.13)}Q${f(xx+w*.8)} ${f(yy-b*.6)} ${f(xx+w-2)} ${f(yy)}Q${f(xx+w+1.5)} ${f(yy+t/2)} ${f(xx+w-2)} ${f(yy+t)}Q${f(xx+w*.8)} ${f(yy+t+b*.6)} ${f(c+w*.13)} ${f(yy+t-b)}H${f(c-w*.13)}Q${f(xx+w*.2)} ${f(yy+t+b*.6)} ${f(xx+2)} ${f(yy+t)}Q${f(xx-1.5)} ${f(yy+t/2)} ${f(xx+2)} ${f(yy)}z`;
   let q=`<path d="${L}" fill="url(#nt-e${P})"/>`;const m=Math.max(5,Math.round(t/2.7));
   for(let l=1;l<m;l++){const v=l/m,bow=(v-.5)*-2*b,a=yy+t*v;q+=`<path d="M${f(xx+j(1.3)+.6)} ${f(a)}Q${f(xx+w*.25)} ${f(a+j(.5))} ${f(c)} ${f(a+bow)}T${f(xx+w+j(1.3)-.6)} ${f(a)}" fill="none" stroke="${ln}" stroke-width="${f(.55+rnd()*.6)}" opacity="${f(.45+rnd()*.5)}"/>`}
   q+=`<path d="${L}" fill="url(#nt-sh)"/><rect x="${f(xx+1)}" y="${f(yy)}" width="${f(w-2)}" height="5" fill="url(#nt-ao)"/><path d="${L}" fill="none" stroke="${ed}" stroke-width="1.300"/>`;
   if(strap){const sw=w*.24;q+=`<path d="M${f(c-sw/2)} ${f(yy+.6)}h${f(sw)}v${f(t-1.2)}h${f(-sw)}z" fill="url(#nt-${off?'sx':'st'})" stroke="${off?'#6b7570':'#7d6a3c'}" stroke-width="1"/><rect x="${f(c-sw/2)}" y="${f(yy)}" width="${f(sw)}" height="5" fill="url(#nt-ao)" opacity=".7"/>`}return q};
  const left=H-(y+first),N=left>12?Math.max(1,Math.round(left/29)):0,t=N?left/N:0;
  for(let q=N-1;q>=0;q--)o+=bundle(x+j(2.6),y+first+q*t,t,1);
  o+=bundle(x,y,first,0);
  // the note on top, in perspective, with a second one peeking out below it
  const kk=w*.105,pt=(u,v)=>[x+kk*(1-v)+(w-2*kk*(1-v))*u,y-D*(1-v)],p=(u,v)=>pt(u,v).map(f).join(' '),quad=(a,b)=>`M${p(a,b)}L${p(1-a,b)}L${p(1-a,1-b)}L${p(a,1-b)}z`,C=off?'#737f79':'#2f7048',cy=y-D*.52;
  o+=`<path d="M${p(.03,-.05)}L${p(1.02,.02)}L${p(1.015,1.02)}L${p(-.02,.98)}z" fill="${off?'#c3cac6':'#9cc78e'}" stroke="${ed}" stroke-width="1"/>`;
  o+=`<path d="M${p(0,0)}L${p(1,0)}L${p(1,1.02)}L${p(0,1.02)}z" fill="url(#nt-t${P})" stroke="${ed}" stroke-width="1.300" stroke-linejoin="round"/>`;
  o+=`<path d="${quad(.045,.12)}" fill="none" stroke="${C}" stroke-width="1.500"/><path d="${quad(.075,.2)}" fill="none" stroke="${C}" stroke-width=".7"/>`;
  for(let q=0;q<5;q++){const v=.28+q*.11;o+=`<path d="M${p(.1,v)}Q${p(.2,v-.09)} ${p(.29,v)}M${p(.71,v)}Q${p(.8,v+.09)} ${p(.9,v)}" fill="none" stroke="${C}" stroke-width=".7" opacity=".65"/>`}
  o+=`<ellipse cx="${cx}" cy="${cy}" rx="${w*.165}" ry="${D*.35}" fill="${off?'#e4e8e5':'#d9efc9'}" stroke="${C}" stroke-width="1.300"/><ellipse cx="${cx}" cy="${cy}" rx="${w*.125}" ry="${D*.25}" fill="none" stroke="${C}" stroke-width=".8"/><path d="M${cx-w*.035} ${cy+D*.12}V${cy-D*.13}L${cx+w*.035} ${cy+D*.12}V${cy-D*.13}" fill="none" stroke="${C}" stroke-width="${big?2.6:1.7}" stroke-linejoin="round"/>`;
  o+=`<path d="M${p(0,0)}L${p(.5,0)}L${p(.28,1)}L${p(0,1)}z" fill="#fff" opacity=".13"/>`;
  if((n||1)===i+1)o+=`<ellipse cx="${cx+4}" cy="${y-D*.42}" rx="${w*.32}" ry="${D*.2}" fill="#06291a" opacity=".5" filter="url(#nt-bl)"/>`;
  // wrapped paper label
  const lh=Math.min(lb,H-y-7);o+=`<rect x="${x-1}" y="${y+8}" width="${w+4}" height="${lh}" rx="2" fill="#04140d" opacity=".4" filter="url(#nt-bl)"/><path d="M${x-2} ${y+4}Q${cx} ${y+6.5} ${x+w+2} ${y+4}V${y+4+lh}Q${cx} ${y+6.5+lh} ${x-2} ${y+4+lh}z" fill="url(#nt-${now?'sy':off?'sx':'st'})" stroke="${now?'#7a5205':off?'#5d6762':'#77643a'}" stroke-width="1.200"/><path d="M${x-2} ${y+4}Q${cx} ${y+6.5} ${x+w+2} ${y+4}V${y+4+lh}Q${cx} ${y+6.5+lh} ${x-2} ${y+4+lh}z" fill="url(#nt-gl)"/>`}
 sv.innerHTML=o}
new ResizeObserver(()=>rocks(at0)).observe($('cols'));
