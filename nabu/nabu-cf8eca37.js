{
const $=i=>document.getElementById(i),KEY='mulai-v1',EX={inc:0,exp:0,sav:0,debt:0};
let now=null,scene=null,en=true,S={...EX,dep:false,a:{},sc:{},cy:'IDR',q:'',co:'',flags:[],goal:1,target:50000000,years:5,start:0,monthly:800000,tol:1,cap:1,as:2,rates:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
if(S.ex||!S.a)Object.assign(S,EX,{a:{},ex:false});if(!S.sc)S.sc={};const TRL=location.hostname.endsWith('.translate.goog')&&new URLSearchParams(location.search).get('_x_tr_tl'),ql=new URLSearchParams(location.search).get('lang');if(ql==='en'||ql==='id'||ql==='zh')S.lang=ql;en=!!TRL||S.lang!=='id';S.mood={y:'c',n:'a'}[S.mood]||S.mood;
if(TRL)window.addEventListener('click',e=>{const h=e.target.closest?.('a[href^="#"]')?.getAttribute('href');if(h&&h.length>1&&!e.defaultPrevented){e.preventDefault();location.hash=h}});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const zh=()=>!TRL&&S.lang==='zh',tz=t=>zh()?nabuZh(t):t,L=(a,b)=>en?tz(b):a,num=n=>Math.round(n).toLocaleString(en?'en-US':'id-ID'),rp=n=>'Rp'+num(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const tr=[...document.querySelectorAll('[data-id]')];tr.forEach(e=>e.dataset.en=TRL?e.innerHTML.replace(/Your numbers stay on this device[^.]*\./,'This page is translated by Google, so its text is sent to Google.'):e.innerHTML);
const figure='<svg viewBox="0 0 70 100" aria-hidden="true"><path d="M27 62 20 98M39 62l9 17-5 19" stroke="#174a86" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M22 34q12-9 23 0l-2 32H23z" fill="#fff"/><path d="M36 30q6 1 9 4l-2 32h-7z" fill="#e5dccb"/><path d="M42 38 57 23" stroke="#a8643c" stroke-width="7" stroke-linecap="round"/><path d="M25 39l-7 18" stroke="#a8643c" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="18" r="11" fill="#b9744a"/><path d="M22 17Q22 4 35 5q11 1 11 11-10 1-15-4-2 6-9 5z" fill="#35101a"/><circle cx="60" cy="15" r="9" fill="#e89a00"/><circle cx="60" cy="15" r="5.500" fill="#ffe08a"/></svg>';

function plan(){
 const {inc,exp,sav,debt}=S,left=inc-exp,mult=S.dep?6:3,sh=S.sh??80,P=Math.max(0,Math.round(left*sh/100/U())*U())||Math.max(0,left),fun=Math.max(0,left-P),b={left,P,fun,why:''},M=g=>Math.max(1,Math.ceil(g/P)),k=mo;
 const acts=(...a)=>{b.acts=a.filter(Boolean).map(o=>[o[0],loc(o[1])]);b.todo=b.acts.map(o=>o[1]);return b};
 if(left<=0){const cut=-left||Math.ceil(inc*.05/U())*U();b.n=1;b.cut=cut;b.name=L('Seimbang','Balance');
  b.big=left<0?L(`Kurangi pengeluaran ${k(cut)} per bulan`,`Cut your spending by ${k(cut)} a month`):L(`Coba sisain ${k(cut)} per bulan dulu`,`Free up ${k(cut)} a month first`);
  b.why=left<0?L('Pengeluaran kamu lebih gede dari pemasukan. Beresin ini dulu sebelum nabung atau investasi.','You spend more than you earn. Fix this before you save or invest.'):L('Pemasukan kamu habis semua tiap bulan. Sisain dikit dulu, baru mulai nabung.','You spend everything you earn. Free up a little first, then start saving.');
  return acts(['cut',L('Kurangi 3 pengeluaran yang paling gampang','Cut the 3 costs you’d miss least')],['talk',L('Cicilan berat? Minta keringanan sebelum jatuh tempo','Instalments too heavy? Ask for easier terms before the due date')],['stop',L('Jangan ambil pinjol baru buat nutup yang lama','Don’t take new loans to pay off old ones')])}
 if(sav<exp){b.n=2;b.name=L('Cadangan','Backup');b.have=sav;b.goal=exp;b.m=M(exp-sav);
  b.big=L(`Sisihkan ${k(P)} per bulan buat dana jaga-jaga`,`Put ${k(P)} a month into a backup fund`);
  b.why=L('Punya simpanan buat hidup sebulan bikin kamu nggak perlu ngutang kalau ada apa-apa.','With one month of spending in the bank, a surprise bill doesn’t turn into debt.');
  return acts(['jar',L('Buka rekening tabungan terpisah','Open a separate savings account')],['cal',L(`Pindahin ${k(P)} tiap uang masuk`,`Move ${k(P)} there when your money comes in`)],debt?['card',L('Cicilan minimum tetap dibayar','Keep paying the minimum on your debt')]:['shield',L('Pakai cuma kalau darurat','Use it only for emergencies')])}
 if(debt>0){const x=Math.min(debt,sav-exp),rest=debt-x;b.n=3;b.name=L('Lunasi utang','Clear debt');b.have=x;b.goal=debt;b.m=rest?M(rest):0;
  b.big=rest?L(`Bayar utang ${k(P)} per bulan sampai lunas`,`Pay ${k(P)} a month towards your debt`):L(`Lunasi utang ${k(debt)} sekarang`,`Pay off your ${k(debt)} debt now`);
  b.why=(x?L(`Kamu bisa pakai ${k(x)} dari tabungan dan masih punya simpanan buat sebulan. `,`You can use ${k(x)} from savings and still keep one month of backup. `):'')+L('Bunga utang ini biasanya lebih gede dari hasil tabungan atau investasi. Hitungan bulannya belum termasuk bunga.','The interest on this debt is usually higher than what you’d earn by saving or investing. The number of months shown doesn’t include interest.');
  return acts(x?['jar',L(`Pakai ${k(x)} dari tabungan buat bayar utang`,`Use ${k(x)} from savings to pay debt`)]:0,rest?['card',L('Lunasi dulu yang bunganya paling gede','Pay off the debt with the highest interest first')]:['cal',L(`Habis itu, tabung ${k(P)} tiap uang masuk`,`Then save ${k(P)} each time your money comes in`)],rest?['cal',L('Bayar minimum utang lain tepat waktu','Pay the minimum on your other debts on time')]:['talk',L('Tanya dulu ada biaya pelunasan cepat nggak','Ask whether there’s a fee for paying early')])}
 const full=exp*mult;
 if(sav<full){b.n=4;b.name=L('Dana darurat','Safety fund');b.have=sav;b.goal=full;b.m=M(full-sav);
  b.big=L(`Sisihkan ${k(P)} per bulan buat dana darurat`,`Put ${k(P)} a month into your safety fund`);
  b.why=L(`Targetnya ${mult} bulan pengeluaran, jadi kamu aman kalau kehilangan kerja atau sakit.`,`The goal is ${mult} months of spending, enough to cope with losing a job or getting sick.`);
  return acts(['cal',L(`Pasang transfer otomatis ${k(P)} tiap bulan`,`Set an automatic ${k(P)} transfer each month`)],['jar',L('Simpan di tabungan bank, jangan di saham atau kripto','Keep it in bank savings, not stocks or crypto')],['shield',L('Cek BPJS Kesehatan keluarga masih aktif','Make sure your family’s BPJS Kesehatan is active')])}
 b.n=5;b.name=L('Masa depan','Future');
 b.big=L(`Pakai ${k(P)} per bulan buat tujuan kamu`,`Put ${k(P)} a month towards your goal`);
 b.why=L('Utang mahal beres dan dana darurat cukup. Sekarang duitnya bisa buat tujuan yang lebih jauh.','You have no expensive debt and a full safety fund. Now your money can work towards something bigger.');
 return acts(['flag',L('Pilih satu tujuan di bawah','Pick a goal')],['jar',L('Mulai kecil dari produk yang kamu ngerti','Start small with something you understand')],['shield',L('Cek izinnya ke OJK sebelum setor','Check the licence with OJK before paying in')]);
}

const SV=(b)=>`<svg viewBox="0 0 64 64" aria-hidden="true">${b}</svg>`,co=(x,y,r=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f2a900"/><circle cx="${x}" cy="${y}" r="${r*.62}" fill="#ffdc73"/>`,DK='#35101a',NV='#174a86',RD='#c02c40',WH='#fff';
const COIN=n=>{const ol='stroke="#35101a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',arm=d=>`<path d="${d}" fill="none" stroke="#35101a" stroke-width="10" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f7a81b" stroke-width="5" stroke-linecap="round"/>`,hand=(x,y)=>`<circle cx="${x}" cy="${y}" r="6.500" fill="#fff" ${ol}/>`,
 L1=arm('M17 62Q6 66 8 78')+hand(8,80),R1=arm('M85 60Q95 56 94 44'),
 prop=[R1+hand(94,38),
  R1+`<g transform="rotate(8 92 34)"><rect x="77" y="21" width="30" height="22" rx="4" fill="#174a86" ${ol}/><path d="M78 28h28" stroke="#6ea8ee" stroke-width="3"/><rect x="95" y="29" width="13" height="8" rx="4" fill="#6ea8ee" ${ol}/></g>`+hand(92,45),
  R1+`<rect x="80" y="14" width="26" height="29" rx="6" fill="#fff" ${ol}/><rect x="83" y="7" width="20" height="8" rx="2" fill="#174a86" ${ol}/><circle cx="88" cy="36" r="4.500" fill="#f2a900"/><circle cx="98" cy="36" r="4.500" fill="#f2a900"/><circle cx="93" cy="28" r="4.500" fill="#f2a900"/>`+hand(92,46),
  R1+`<g ${ol}><path d="m76 18 17-6 3 8-6 4 3 7-11 4z" fill="#6ea8ee"/><path d="m99 14 10-2 3 18-13 3-3-7 6-4z" fill="#6ea8ee"/></g>`+hand(94,42),
  arm('M85 62Q93 66 94 72')+`<path d="M94 47q8 5 16 5 1 25-16 33-17-8-16-33 8 0 16-5z" fill="#174a86" ${ol}/><path d="m86 66 6 6 10-12" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`,
  R1+`<path d="M95 48V6" ${ol}/><path d="M95 7h-23l6 7-6 8h23z" fill="#d42a3c" ${ol}/>`+hand(95,42)][n],
 eyes=n===5?`<path d="M26 47h50" stroke="#35101a" stroke-width="4"/><path d="M28 46h21v7q0 9-10 9T28 53zM54 46h21v7q0 9-10 9t-11-9z" fill="#35101a"/><path d="m33 50 5 6M59 50l5 6" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`:
 `<g class="ey"><ellipse cx="40" cy="54" rx="5.500" ry="8" fill="#35101a"/><ellipse cx="62" cy="54" rx="5.500" ry="8" fill="#35101a"/><circle cx="42" cy="50.500" r="2.200" fill="#fff"/><circle cx="64" cy="50.500" r="2.200" fill="#fff"/></g>`+(n===3?'<path d="m33 44 11 4M69 44l-11 4" stroke="#35101a" stroke-width="3.500" stroke-linecap="round"/>':n===1?'<path d="M34 41q5-4 10-1M58 39q6-2 10 3" stroke="#35101a" stroke-width="3" fill="none" stroke-linecap="round"/>':''),
 mouth=n===3?'<path d="M44 71q8-4 15 0" fill="none" stroke="#35101a" stroke-width="3.500" stroke-linecap="round"/>':n===1?'<path d="M44 69q8 5 14-1" fill="none" stroke="#35101a" stroke-width="3.500" stroke-linecap="round"/>':'<path d="M41 67h20q-1 12-10 12T41 67z" fill="#7a1022" stroke="#35101a" stroke-width="2.500" stroke-linejoin="round"/><path d="M46 76q5-4 10 0-5 5-10 0z" fill="#ff8a7a"/>';
 return{prop,L1,body:`<circle cx="47" cy="60" r="36" fill="#c9760a" ${ol}/><circle cx="52" cy="59" r="36" fill="#f7a81b" ${ol}/><circle cx="52" cy="59" r="28.500" fill="#ffd45a" stroke="#c9760a" stroke-width="2"/><path d="M78.500 51A28 28 0 0 1 29 74 34 34 0 0 0 78.500 51z" fill="#d9860a" opacity=".32"/><path d="M83 42A35 35 0 0 1 36 90 42 42 0 0 0 83 42z" fill="#8a4a00" opacity=".22"/><path d="M29 46q6-11 17-14" fill="none" stroke="#fff3c4" stroke-width="4.500" stroke-linecap="round"/>`+(n===3?`<path d="M20 41Q50 23 84 39l3 8Q50 31 17 49z" fill="#d42a3c" ${ol}/><path d="m19 43-13-5 3 9-6 5 15-3" fill="#d42a3c" ${ol}/>`:'')+eyes+mouth}},
 HEAD='<ellipse cx="24" cy="50" rx="5" ry="7" fill="#c98658"/><ellipse cx="80" cy="50" rx="5" ry="7" fill="#c98658"/><ellipse cx="52" cy="47" rx="28" ry="27" fill="#c98658"/><path d="M23 45Q20 15 52 14t29 31q-4-8-9-11-4 4-9 1-6 4-11 0-7 4-12 0-6 4-10 2-5 3-7 8z" fill="#33201c"/><g class="ey"><ellipse cx="42" cy="49" rx="5.500" ry="6.500" fill="#fff"/><ellipse cx="62" cy="49" rx="5.500" ry="6.500" fill="#fff"/><ellipse cx="42.500" cy="49.500" rx="3.500" ry="4.700" fill="#25120f"/><ellipse cx="62.500" cy="49.500" rx="3.500" ry="4.700" fill="#25120f"/></g><path d="M37 39q5-3 9-1M58 38q5-2 9 1" stroke="#33201c" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M44 58h16q-1 9-8 9t-8-9z" fill="#7c1a22"/><ellipse cx="33" cy="58" rx="4.500" ry="3" fill="#ee9077"/><ellipse cx="71" cy="58" rx="4.500" ry="3" fill="#ee9077"/>',
 BODY=()=>`<svg class="body" viewBox="-1 2 114 124" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="M44 102v14M60 102v14" stroke="#27417c" stroke-width="12"/><path d="M38 84 25 98M67 83 86 60" stroke="#ffc22e" stroke-width="10"/></g><circle cx="23" cy="100" r="5" fill="#c98658"/><circle cx="88" cy="58" r="5" fill="#c98658"/><path d="M34 122q0-7 9-7h6v7zM55 122v-7h6q9 0 9 7z" fill="#fff"/><path d="M35 80q0-9 17-9t17 9l3 25q-20 6-40 0z" fill="#ffc22e"/><circle cx="52" cy="91" r="7" fill="#1552c0"/><path d="M49.500 94v-6l5 6v-6" fill="none" stroke="#fff" stroke-width="1.800"/><g class="bob">${HEAD}</g></svg>`,
 NABU=()=>`<svg class="nb" viewBox="0 0 104 104" aria-hidden="true"><path d="M0 0h104v104H0z" fill="#1552c0"/><path d="M20 104q0-24 32-24t32 24z" fill="#ffc22e"/><g transform="translate(0 6)">${HEAD}</g></svg>`;
const JAR='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 26c0-9 7-14 16-14 3 0 5 .5 7 1.500L37 10v7c2 1.500 3 3.500 4 6h3v8h-4c-1 2-3 4-5 5v5h-6v-3h-9v3h-6v-6c-4-2-6-5-6-9z" fill="#ff9fc0"/><circle cx="34" cy="23" r="2" fill="#2b1016"/><path d="M19 16h9" stroke="#8a2f55" stroke-width="2.500" stroke-linecap="round"/><circle cx="23" cy="8" r="5.500" fill="#ffc933" stroke="#c98a00" stroke-width="1.500"/></svg>',CALI='<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="10" width="34" height="32" rx="5" fill="#fff" stroke="#1552c0" stroke-width="3"/><path d="M7 15a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v5H7z" fill="#e2394b"/><path d="M16 6v8M32 6v8" stroke="#10203f" stroke-width="3" stroke-linecap="round"/><path d="M14 27h4m4 0h4m4 0h4M14 34h4m4 0h4" stroke="#1552c0" stroke-width="4"/></svg>',PILE='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 30h40v11H4z" fill="#5c8f63"/><path d="M4 18h40v12H4z" fill="#7db884"/><path d="M4 18l6-9h28l6 9z" fill="#a6d596"/><path d="M19 9h10l2 9v23H17V18z" fill="#fff3d6"/><ellipse cx="11" cy="14" rx="2.500" ry="1.500" fill="#2c7447"/><ellipse cx="37" cy="14" rx="2.500" ry="1.500" fill="#2c7447"/><path d="M4 24h13M31 24h13M4 36h13M31 36h13" stroke="#2c7447" stroke-opacity=".5"/></svg>';
const ART={
 in:SV(`${co(33,11,8)}<rect x="7" y="24" width="50" height="33" rx="6" fill="${NV}"/><path d="M7 31h50v4H7z" fill="#0f3563"/><rect x="40" y="36" width="19" height="12" rx="6" fill="#6ea8ee"/><circle cx="47" cy="42" r="2.500" fill="${WH}"/>`),
 out:SV(`<path d="M18 26 28 9M46 26 36 9" stroke="${DK}" stroke-width="4" stroke-linecap="round"/><path d="M8 26h48l-6 30H14z" fill="${RD}"/><path d="M5 23h54v7H5z" fill="#93152a"/><path d="M22 36v13M32 36v13M42 36v13" stroke="${WH}" stroke-width="3.500" stroke-linecap="round"/>`),
 jar:SV(`<rect x="13" y="15" width="38" height="43" rx="9" fill="${WH}" stroke="${DK}" stroke-width="3"/><rect x="17" y="7" width="30" height="9" rx="3" fill="${NV}"/>${co(24,49)}${co(39,49)}${co(31,38)}`),
 card:SV(`<rect x="6" y="15" width="52" height="35" rx="6" fill="${NV}"/><path d="M6 23h52v8H6z" fill="${DK}"/><rect x="12" y="38" width="18" height="5" rx="2" fill="#6ea8ee"/><circle cx="50" cy="48" r="11" fill="${RD}"/><text x="50" y="53" text-anchor="middle" font-size="14" font-weight="800" fill="${WH}">%</text>`),
 fam:SV(`<g transform="translate(20 26) scale(1.05)"><circle r="16" fill="#f7a81b" stroke="#35101a" stroke-width="2.500"/><circle r="11.500" fill="#ffd45a"/><ellipse cx="-4.500" cy="-2" rx="2" ry="3.200" fill="#35101a"/><ellipse cx="4.500" cy="-2" rx="2" ry="3.200" fill="#35101a"/><path d="M-4 4q4 4 8 0" fill="none" stroke="#35101a" stroke-width="2" stroke-linecap="round"/></g><g transform="translate(45 30) scale(0.95)"><circle r="16" fill="#f7a81b" stroke="#35101a" stroke-width="2.500"/><circle r="11.500" fill="#ffd45a"/><ellipse cx="-4.500" cy="-2" rx="2" ry="3.200" fill="#35101a"/><ellipse cx="4.500" cy="-2" rx="2" ry="3.200" fill="#35101a"/><path d="M-4 4q4 4 8 0" fill="none" stroke="#35101a" stroke-width="2" stroke-linecap="round"/></g><g transform="translate(32 48) scale(0.72)"><circle r="16" fill="#f7a81b" stroke="#35101a" stroke-width="2.500"/><circle r="11.500" fill="#ffd45a"/><ellipse cx="-4.500" cy="-2" rx="2" ry="3.200" fill="#35101a"/><ellipse cx="4.500" cy="-2" rx="2" ry="3.200" fill="#35101a"/><path d="M-4 4q4 4 8 0" fill="none" stroke="#35101a" stroke-width="2" stroke-linecap="round"/></g>`),
 flag:SV(`<path d="M16 7v51" stroke="${DK}" stroke-width="5" stroke-linecap="round"/><path d="M18 9h34l-9 11 9 11H18z" fill="${RD}"/>`),
 tgt:SV(`<circle cx="32" cy="33" r="25" fill="${RD}"/><circle cx="32" cy="33" r="17" fill="${WH}"/><circle cx="32" cy="33" r="9" fill="${RD}"/><path d="M32 33 53 11" stroke="${DK}" stroke-width="4" stroke-linecap="round"/>`),
 cal:SV(`<rect x="8" y="12" width="48" height="45" rx="6" fill="${WH}" stroke="${DK}" stroke-width="3"/><path d="M9.500 18q0-5 5-5h35q5 0 5 5v8h-45z" fill="${RD}"/><path d="M21 7v11M43 7v11" stroke="${DK}" stroke-width="4" stroke-linecap="round"/><path d="m22 41 7 7 14-14" stroke="${NV}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
 drop:SV(`<rect x="5" y="8" width="54" height="48" rx="6" fill="${WH}" stroke="${DK}" stroke-width="3"/><path d="m13 20 12 9 8-5 16 21" stroke="${RD}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M51 34v13H38" stroke="${RD}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
 shield:SV(`<path d="M32 5 55 13v17q0 19-23 29Q9 49 9 30V13z" fill="${NV}"/><path d="m21 32 8 8 15-16" stroke="${WH}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
 scam:SV(`<rect x="14" y="4" width="36" height="56" rx="7" fill="${DK}"/><rect x="18" y="10" width="28" height="42" rx="2" fill="${WH}"/><path d="M32 17 44 40H20z" fill="${RD}"/><path d="M32 25v7" stroke="${WH}" stroke-width="3.500" stroke-linecap="round"/><circle cx="32" cy="36.500" r="1.900" fill="${WH}"/>`),
 cut:SV(`<path d="M20 44 50 10M44 44 14 10" stroke="${DK}" stroke-width="5" stroke-linecap="round"/><circle cx="16" cy="49" r="8" fill="none" stroke="${RD}" stroke-width="5"/><circle cx="48" cy="49" r="8" fill="none" stroke="${RD}" stroke-width="5"/>`),
 talk:SV(`<path d="M8 10h48v32H30L18 54V42H8z" fill="${NV}"/><path d="M17 21h30M17 30h20" stroke="${WH}" stroke-width="4" stroke-linecap="round"/>`),
 stop:SV(`<path d="M21 6h22l15 15v22L43 58H21L6 43V21z" fill="${RD}"/><path d="M19 32h26" stroke="${WH}" stroke-width="7" stroke-linecap="round"/>`)};
const QA={q1:'in',q2:'out',q3:'jar',q4:'card',q5:'fam',g1:'flag',g2:'tgt',g3:'cal',g4:'jar',g5:'drop',g6:'shield'};

// approximate units per US dollar: used only to suggest button amounts and rounding, never to convert
const FX=Object.fromEntries('AED3.7 AFN70 ALL90 AMD385 AOA915 ARS1400 AUD1.5 AWG1.8 AZN1.7 BAM1.7 BBD2 BDT120 BHD.38 BIF2950 BMD1 BND1.3 BOB6.9 BRL5.5 BSD1 BTN87 BWP13.5 BYN3.2 BZD2 CAD1.4 CDF2800 CHF.8 CLP950 CNY7.2 COP4100 CRC505 CUP120 CVE95 CZK21 DJF178 DKK6.5 DOP60 DZD130 EGP50 ERN15 ETB140 EUR.9 FJD2.2 FKP.75 GBP.75 GEL2.7 GHS11 GIP.75 GMD70 GNF8600 GTQ7.7 GYD209 HKD7.8 HNL26 HTG131 HUF345 IDR16000 ILS3.5 INR87 IQD1310 IRR600000 ISK125 JMD160 JOD.71 JPY150 KES129 KGS87 KHR4000 KMF420 KPW900 KRW1400 KWD.31 KYD.83 KZT520 LAK21600 LBP89500 LKR300 LRD190 LSL17.5 LYD5.4 MAD9 MDL17 MGA4450 MKD53 MMK2100 MNT3500 MOP8 MRU40 MUR45 MVR15 MWK1730 MXN18.5 MYR4.2 MZN64 NAD17.5 NGN1500 NIO37 NOK10 NPR139 NZD1.7 OMR.38 PAB1 PEN3.6 PGK4.2 PHP57 PKR282 PLN3.7 PYG7400 QAR3.6 RON4.4 RSD100 RUB80 RWF1440 SAR3.7 SBD8.3 SCR14 SDG600 SEK9.5 SGD1.3 SHP.75 SLE23 SOS571 SRD38 SSP4500 STN21 SYP110 SZL17.5 THB32 TJS9.5 TMT3.5 TND2.9 TOP2.4 TRY42 TTD6.8 TWD31 TZS2500 UAH41 UGX3600 USD1 UYU40 UZS12500 VES250 VND26000 VUV119 WST2.7 XAF565 XCD2.7 XCG1.8 XOF565 XPF103 YER240 ZAR17.5 ZMW23 ZWG27'.split(' ').map(c=>[c.slice(0,3),+c.slice(3)]));
const USED={EUR:'AT BE BG HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES',USD:'US EC SV PR TL',XOF:'BJ BF CI GW ML NE SN TG',XAF:'CM CF TD CG GQ GA',XCD:'AG DM GD KN LC VC',XPF:'PF NC WF',XCG:'CW SX',CHF:'CH LI',AUD:'AU KI NR TV',NZD:'NZ CK NU',DKK:'DK GL FO',ILS:'IL PS',MAD:'MA EH',NOK:'NO'};
const TOPC=['IDR','TWD','USD','SGD','MYR','EUR','JPY','AUD'],RICH=' USD EUR GBP CHF AUD CAD NZD SGD HKD JPY KRW TWD NOK SEK DKK ISK ILS AED SAR QAR KWD BHD OMR MOP BND BMD KYD ';
const lands=c=>(USED[c]||c.slice(0,2)).split(' '),flag=c=>c==='XOF'||c==='XAF'||c==='XCD'?'<svg class="fl" viewBox="0 0 28 21" aria-hidden="true"><path d="M0 0h28v21H0z" fill="#174a86"/><g fill="none" stroke="#fff" stroke-width="1.400"><circle cx="14" cy="10.500" r="7"/><ellipse cx="14" cy="10.500" rx="3.200" ry="7"/><path d="M7 10.500h14"/></g></svg>':`<img class="fl" src="https://cdn.jsdelivr.net/npm/flag-icons@7.9.0/flags/4x3/${c==='EUR'?'eu':lands(c)[0].toLowerCase()}.svg" alt="" width="28" height="21" loading="lazy">`;
const dn=(t,c)=>{try{return new Intl.DisplayNames([zh()?'zh-Hant':en?'en':'id'],{type:t}).of(c)||c}catch(e){return c}};
const sym=()=>{const o={IDR:'Rp',MYR:'RM',ZAR:'R'}[S.cy];if(o)return o;let q=S.cy;try{q=new Intl.NumberFormat('en-US',{style:'currency',currency:S.cy}).formatToParts(0).find(p=>p.type==='currency').value}catch(e){}return/^[A-Z]{3}$/.test(q)?q+' ':q};
const mo=v=>sym()+short(v),mr=v=>{const e=10**Math.max(0,Math.floor(Math.log10(Math.max(v,1)))-2);return mo(Math.round(v/e)*e)},local=()=>S.cy==='IDR',U=()=>local()?1e4:Math.max(1,10**Math.floor(Math.log10(FX[S.cy])));
const nice=v=>{if(v<=0)return 0;const e=10**Math.floor(Math.log10(v)),m=v/e;return Math.max(1,Math.round([1,1.5,2,2.5,3,4,5,6,8,10].reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a)*e))};
/* Rough typical monthly take-home pay in US dollars, based on ILO average earnings (latest year per country) with local statistics or estimates where missing. */
const TYP=Object.fromEntries('AED1500 AFN130 ALL470 AMD340 AOA110 ARS690 AUD3200 AWG1500 AZN370 BAM850 BBD1100 BDT110 BHD1100 BIF43 BMD4500 BND1100 BOB400 BRL520 BSD2100 BTN270 BWP410 BYN510 BZD600 CAD2900 CDF120 CHF5800 CLP870 CNY700 COP420 CRC1000 CUP40 CVE280 CZK1900 DJF460 DKK4900 DOP410 DZD300 EGP150 ERN100 ETB82 EUR2300 FJD520 FKP2200 GBP3000 GEL280 GHS180 GIP2300 GMD90 GNF150 GTQ430 GYD560 HKD2300 HNL370 HTG130 HUF1100 IDR214 ILS2600 INR220 IQD450 IRR200 ISK4400 JMD280 JOD440 JPY1700 KES120 KGS280 KHR250 KMF200 KPW50 KRW2100 KWD1000 KYD3000 KZT570 LAK150 LBP400 LKR160 LRD120 LSL120 LYD300 MAD430 MDL430 MGA60 MKD560 MMK100 MNT480 MOP2000 MRU150 MUR590 MVR800 MWK49 MXN470 MYR650 MZN180 NAD460 NGN70 NIO330 NOK4500 NPR140 NZD2700 OMR1200 PAB790 PEN480 PGK350 PHP290 PKR81 PLN1600 PYG360 QAR1500 RON1500 RSD1300 RUB850 RWF45 SAR1200 SBD350 SCR900 SDG240 SEK3300 SGD3100 SHP700 SLE70 SOS100 SRD300 SSP50 STN200 SYP100 SZL540 THB430 TJS120 TMT350 TND210 TOP560 TRY850 TTD730 TWD1300 TZS180 UAH390 UGX140 USD4200 UYU1000 UZS300 VES150 VND300 VUV360 WST500 XAF230 XCD700 XCG1700 XOF200 XPF1800 YER130 ZAR410 ZMW140 ZWG250'.split(' ').map(c=>[c.slice(0,3),+c.slice(3)])),pay=()=>TYP[S.cy]*FX[S.cy];
const PAY={IDR:[1e6,2e6,3e6,5e6,8e6,15e6],TWD:[8e3,15e3,3e4,4e4,6e4,9e4],USD:[500,1000,2500,4000,6000,9000],SGD:[500,1000,2500,4000,6000,9000],MYR:[500,1000,2000,3000,5000,8000]};
const r5=(v,f)=>{if(v<=0)return 0;const e=10**Math.floor(Math.log10(v)+1e-9)/2;return Math.max(1,(f?Math.floor(v/e+1e-9):Math.round(v/e))*e)};
const GT=[[1,3,6,12],[2,5,10,20],[10,20,40,80],[3,6,10,15],[24,60,120,200],[2,5,10,20],[1,3,6,12]];
const chipsFor=k=>{if(k==='years')return CH[k];if(k==='inc')return PAY[S.cy]||[...new Set([.15,.35,.7,1,1.6,2.5].map(m=>r5(pay()*m)))];
 const inc=S.inc||pay(),exp=S.exp||inc*.7,left=inc-exp,m={exp:[.4,.6,.8,1].map(x=>x*inc),sav:[0,.5,2,6].map(x=>x*exp),debt:[0,.3,1,3].map(x=>x*inc),target:GT[S.goal].map(x=>x*(!S.goal?exp:S.goal===2||S.goal===4?Math.max(inc,pay()):inc)),monthly:left>0?[.25,.5,.75,1].map(x=>x*left):[.03,.05,.1,.15].map(x=>x*inc)}[k];
 return[...new Set(m.map(v=>r5(v,k==='monthly')))]};
// outside Indonesia, swap Indonesian institutions for general wording
const loc=t=>local()?t:t.replace('Covered by LPS if the conditions are met.','Many countries insure this up to a limit.').replace('Dijamin LPS kalau syaratnya terpenuhi.','Di banyak negara dijamin sampai batas tertentu.').replace('Not covered by LPS','Not covered by deposit insurance').replace('Nggak dijamin LPS','Nggak masuk penjaminan simpanan').replace('the state, not LPS','the government, not deposit insurance').replace('bukan dijamin LPS','bukan penjaminan simpanan').replace('the Indonesian government','the government').replace('pemerintah Indonesia','pemerintah').replace('Retail government bond','Government bond').replace('SBN ritel','Obligasi pemerintah').replace('your family’s BPJS Kesehatan is active','your family’s health insurance is active').replace('BPJS Kesehatan keluarga masih aktif','asuransi kesehatan keluarga masih aktif').replace('BPJS Kesehatan 有效','健康保險有效').replace('OJK',zh()?'金融主管機關':en?'your financial regulator':'pengawas keuangan di negaramu');
const MF=['target','start','monthly'];
const G=[['Dana darurat','Emergency fund'],['Sekolah anak','Education'],['Rumah','Home'],['Haji atau umrah','Pilgrimage'],['Pensiun','Retirement'],['Usaha','Business'],['Lainnya','Others']];
const T=[['Jual semua, nggak bisa tidur','Sell everything. I couldn’t sleep.'],['Deg-degan, tapi tunggu dulu','Feel worried, but wait.'],['Santai, emang bisa naik turun','Stay calm. I know this happens.']];
const C=[['Langsung keganggu','It would hurt right away'],['Keganggu dikit','It would be a bit harder'],['Nggak ngaruh','It wouldn’t change much']];
// name, minimum risk level (4 = always beyond the limit), mean %, volatility, what, gain, danger
const A=[
[['Tabungan bank','Bank savings'],1,.5,0,['Duit disimpan di bank dan bisa diambil kapan aja.','Money kept at a bank that you can take out any time.'],['Bunga kecil.','You earn a little interest.'],['Pelan-pelan kalah sama harga barang yang naik. Biaya admin bisa lebih gede dari bunganya.','Rising prices slowly eat its value. Admin fees can be bigger than the interest.'],['Dijamin LPS kalau syaratnya terpenuhi.','Covered by LPS if the conditions are met.']],
[['Deposito','Time deposit'],1,2.2,.3,['Duit dititip di bank buat jangka waktu tertentu, misalnya 3 bulan.','Money left with a bank for a set time, such as 3 months.'],['Bunganya disepakati di awal, terus dipotong pajak.','The bank pays interest agreed at the start, minus tax.'],['Biasanya kena penalti kalau diambil sebelum waktunya.','There’s usually a penalty for taking it out early.'],['Dijamin LPS kalau syaratnya terpenuhi.','Covered by LPS if the conditions are met.']],
[['Reksa dana pasar uang','Money market fund'],2,3.5,1,['Duit banyak orang dikumpulin, terus ditaruh di deposito dan surat utang jangka pendek.','Many people’s money is pooled and placed in deposits and short-term debt.'],['Nilainya biasanya naik pelan-pelan.','Its value usually rises slowly.'],['Tetap bisa turun, dan cairnya bisa butuh beberapa hari.','It can still fall, and cashing out can take a few days.'],['Nggak dijamin LPS.','Not covered by LPS.']],
[['SBN ritel','Retail government bond'],2,5,1,['Kamu minjemin duit ke pemerintah Indonesia selama beberapa tahun.','You lend money to the Indonesian government for a few years.'],['Dapat hasil rutin, terus modalnya balik pas jatuh tempo.','You get regular payments, then your money back at the end.'],['Duitnya bisa terkunci. Kalau dijual sebelum jatuh tempo, harganya bisa lebih rendah.','Money can be locked in. Selling early can mean a lower price.'],['Dibayar oleh negara, bukan dijamin LPS.','Backed by the state, not LPS.']],
[['Emas','Gold'],3,6,16,['Logam mulia yang dibeli sebagai batangan atau lewat aplikasi berizin.','A precious metal bought as bars or through a licensed app.'],['Untung cuma kalau harga jualnya lebih tinggi dari harga beli.','You gain only if you sell for more than you paid.'],['Harga bisa turun bertahun-tahun, dan ada selisih antara harga beli dan jual.','Prices can fall for years, and buying costs more than you get when selling.'],['Nggak dijamin LPS. Emas palsu juga ada.','Not covered by LPS. Watch out for fakes too.']],
[['Reksa dana saham','Stock fund'],3,8,20,['Duit banyak orang dikumpulin buat beli saham banyak perusahaan.','Many people’s money buys shares in many companies.'],['Kamu ikut untung kalau perusahaannya berkembang.','You share the gains if those companies grow.'],['Bisa turun jauh dalam setahun, dan baliknya bisa lama.','It can drop sharply in a year and take long to recover.'],['Nggak dijamin LPS.','Not covered by LPS.']],
[['Kripto','Crypto'],4,8,70,['Aset digital yang harganya cuma tergantung pembeli dan penjual.','A digital asset priced purely by buyers and sellers.'],['Untung cuma kalau harganya naik setelah kamu beli.','You gain only if the price rises after you buy.'],['Bisa kehilangan sebagian besar atau semua nilainya. Banyak koin dan aplikasi palsu.','It can lose most or all of its value. Fake coins and apps are common.'],['Nggak dijamin LPS. Pakai cuma duit yang kamu siap hilang semua.','Not covered by LPS. Only use money you could lose completely.']]];
const x=p=>en?tz(loc(p[1])):loc(p[0]),yrs=()=>Math.min(40,Math.max(1,S.years||1));
function level(){
 const y=yrs(),n=plan().n,hz=y<=1?1:y<5?2:3;
 if(S.goal===0)return[1,L('Dana darurat harus selalu siap dipakai, jadi jangan ambil risiko.','You must always be able to reach emergency money, so don’t take risks with it.')];
 if(n>0&&n<4)return[1,L('Beresin dulu langkah 1 sampai 3 di rencana kamu. Sebelum itu, taruh duit di tempat yang aman-aman aja.','Finish steps 1 to 3 of your plan first. Until then, keep your money somewhere low-risk.')];
 const l=Math.min(hz,S.tol+1,S.cap+1);
 return[l,l===hz&&hz<3?L(`Duitnya dipakai ${y} tahun lagi. Kalau rugi, waktu buat balik modalnya nggak banyak.`,`You need the money in ${y} year${y>1?'s':''}, so there’s limited time to recover from a loss.`):l<3?L('Ini ngikutin jawaban kamu yang paling hati-hati.','This is based on your most cautious answer.'):L('Waktu kamu masih panjang dan kamu siap kalau nilainya turun. Tetap jangan taruh semua di satu tempat.','You have time and can handle drops. Even so, don’t put everything in one place.')];
}
function simulate(m,v){
 const y=yrs(),M=y*12,K=600,step=Math.max(1,Math.round(M/40)),mu=(Math.log(1+m/100)-(v/100)**2/2)/12,sd=v/100/Math.sqrt(12);
 let s=7;const r=()=>{s=(s*48271)%2147483647;return s/2147483647},W=new Float64Array(K).fill(S.start),pts=[];
 const pt=i=>{const q=Array.from(W).sort((a,b)=>a-b);pts.push([i,q[K*.1|0],q[K*.5|0],q[K*.9|0],S.start+S.monthly*i])};
 pt(0);for(let i=1;i<=M;i++){for(let k=0;k<K;k++){const z=v?Math.sqrt(-2*Math.log(r()))*Math.cos(6.283185*r()):0;W[k]=W[k]*Math.exp(mu+sd*z)+S.monthly}if(i%step===0||i===M)pt(i)}
 const paid=S.start+S.monthly*M;return{pts,M,paid,hit:W.filter(w=>w>=S.target).length/K,loss:W.filter(w=>w<paid*.999).length/K};
}
const short=n=>zh()&&n>=1e6?(n>=1e12?num1(n/1e12)+'兆':n>=1e8?num1(n/1e8)+'億':num(n/1e4)+'萬'):n>=1e12?num1(n/1e12)+L(' triliun',' trillion'):n>=1e9?num1(n/1e9)+L(' miliar',' billion'):n>=1e6?num1(n/1e6)+L(' juta',' million'):num(n);
function num1(n){return n.toLocaleString(en?'en-US':'id-ID',{maximumFractionDigits:n<100?1:0})}
let R=null,Y=0;

const F=[
[1,'Mereka janji pasti untung, atau untung gede dalam waktu singkat?','Do they promise guaranteed profit, or big profit fast?'],
[1,'Mereka minta OTP, PIN, atau password?','Do they ask for an OTP, PIN or password?'],
[1,'Kamu harus bayar dulu biar dapat hadiah, pinjaman, atau kerja?','Do you have to pay first to get a prize, loan or job?'],
[1,'Kamu disuruh install file APK atau buka link yang nggak jelas?','Do they want you to install an APK file or open a strange link?'],
[1,'Kamu diminta transfer ke rekening pribadi?','Do they want a transfer to a personal bank account?'],
[1,'Kamu dapat bonus kalau ngajak orang lain ikut setor uang?','Do you get a bonus for bringing in others who also pay?'],
[1,'Izinnya nggak jelas, atau katanya “masih diproses”?','Is their licence unclear, or “still being processed”?'],
[0,'Kamu dibikin buru-buru, atau disuruh jangan bilang siapa-siapa?','Are they rushing you, or telling you to keep it secret?'],
[0,'Orangnya nggak kamu kenal, atau ngaku bank, polisi, atau keluarga pakai nomor baru?','Is it a stranger, or someone claiming to be a bank, police or family on a new number?']];
let aiOn=false,cur='home';
const QS=['q1','q2','q3','q4','q5'],GS=['g1','g2','g3','g4','g5','g6'],SS=F.map((f,i)=>i?'s'+(i+1):'scam');
const KEYS={q1:'inc',q2:'exp',q3:'sav',q4:'debt',q5:'dep',g1:'goal',g2:'target',g3:'years',g4:'monthly',g5:'tol',g6:'cap'},J=1e6;
const CH={inc:[3*J,5*J,10*J,20*J],exp:[2*J,4*J,7*J,15*J],sav:[0,2*J,10*J,50*J],debt:[0,2*J,10*J,30*J],target:[10*J,50*J,100*J,500*J],years:[1,3,5,10],monthly:[3e5,5e5,J,3*J]};
const done=q=>q.every(p=>S.a[KEYS[p]]),flow=p=>[QS,GS,SS].find(f=>f.includes(p)),go=h=>{location.hash=h;route()};let shown=0;
function route(){
 let h=location.hash.slice(1)||'home',f=flow(h);
 const tr2=h==='try'||h==='start';if((h==='plan'||h==='check'||tr2)&&!done(QS))h='q1';else if(tr2&&!done(GS))h='g1';if(h==='ask'&&!aiOn)h='home';
 f=flow(h);if(!f&&!['home','plan','try','start','check','verdict','report','ask'].includes(h))h='home';
 if(h==='scam'&&cur!=='s2'&&cur!=='scam'){S.sc={};save()}
 const v=f?'quiz':h,moved=cur!==h;cur=h;document.body.dataset.view=v;
 document.querySelectorAll('main [data-view]').forEach(e=>e.hidden=e.dataset.view!==v);
 document.querySelectorAll('nav a').forEach(a=>'#'+a.getAttribute('href').split('#')[1]==='#'+(h==='verdict'||SS.includes(h)?'report':h==='start'?'try':h==='check'?'plan':h)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(f)panel();if(v==='verdict')verdict();if(v==='plan'||v==='home'||v==='try'||v==='start')draw();if(v==='plan'||v==='check')globalThis.nabuCheck?.(v==='check'&&moved);
 if(moved){sel=0;document.body.classList.remove('still');shown=performance.now();scrollTo(0,0);const t=f?document.querySelector(`[data-p="${f===SS?'scam':h}"]`):document.querySelector(`main [data-view="${v}"]`),i=f&&f!==SS&&t.querySelector('input:not([id=other])');if(i&&!TRL&&matchMedia('(pointer:fine)').matches)i.focus();else t?.querySelector('h2')?.focus({preventScroll:true})}
}
function label(k,v){return k==='years'?L(`${v} tahun`,`${v} year${v>1?'s':''}`):v?mo(v):k==='debt'?L('Nggak ada','None'):L('Belum ada','Nothing yet')}
function panel(){
 const f=flow(cur),i=f.indexOf(cur),k=KEYS[cur],id=f===SS?'scam':cur;
 document.querySelectorAll('[data-p]').forEach(e=>e.hidden=e.dataset.p!==id);
 $('trk').querySelector('i').style.width=(i+1)/f.length*100+'%';$('trk').setAttribute('aria-valuemax',f.length);$('trk').setAttribute('aria-valuenow',i+1);$('trk').setAttribute('aria-label',L(`Pertanyaan ${i+1} dari ${f.length}`,`Question ${i+1} of ${f.length}`));
 $('err').textContent='';$('art').innerHTML=ART[QA[cur]||'scam'];
 if(f===SS){$('sq').textContent=en?tz(F[i][2]):F[i][1];$('sa').innerHTML=[['y',L('Iya','Yes')],['n',L('Nggak','No')],['u',L('Nggak yakin','Not sure')]].map(o=>`<button type="button" data-s="${o[0]}" aria-pressed="${S.sc[i]===o[0]}">${o[1]}</button>`).join('')}
 const c=document.querySelector(`[data-chips="${k}"]`);
 if(c){let v=chipsFor(k);
  c.innerHTML=v.map(x=>`<button type="button" data-n="${x}" aria-pressed="${!!S.a[k]&&S[k]===x}">${label(k,x)}</button>`).join('');$(k).value=S.a[k]?(k==='years'?S[k]:num(S[k])):''}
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
 if(k==='years'){S.years=yrs();save()}next()};
$('back').onclick=()=>{const f=flow(cur),i=f.indexOf(cur);go(i?f[i-1]:f===GS?'plan':'home')};
$('exit').onclick=()=>go(flow(cur)===GS?'plan':'home');
$('begin').onclick=()=>go(done(QS)?'plan':QS.find(p=>!S.a[KEYS[p]]));
$('toGoal').onclick=()=>go(done(GS)?'try':'g1');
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
 $('toGoal').textContent=L('Lihat tabunganku bisa jadi berapa','See how my savings could grow');
 if(p.n)suggest(p);
 if(done(GS))goals();
}
function suggest(p){
 const k=mo,pc=v=>Math.max(v>0?7:0,Math.min(100,v/Math.max(S.inc,S.exp,1)*100)),J=(n,v,c,c2,on)=>`<div${on?' class="pick"':''}><div class="jar" style="--h:${pc(v)}%;--c:${c};--c2:${c2}"><i></i></div><b>${k(v)}</b><span>${n}</span></div>`;
 const H=health();$('hc').innerHTML=`<h2>${L('Keuanganmu: ','Your financial health: ')}${H.name}</h2><p>${L(`${H.ok} dari 3 cek sehat`,`${H.ok} of 3 checks are healthy`)}</p><ul>${H.q.map(x=>`<li class="${x[0]}"><i>${{ok:'✓',mid:'~',bad:'!'}[x[0]]}</i><div><b>${x[1]}</b><span>${x[2]}</span></div><em>${x[3]}</em></li>`).join('')}</ul>`;
 $('steps').innerHTML=[1,2,3,4,5].map(i=>`<i class="${i<p.n?'d':i===p.n?'n':''}"></i>`).join('');$('steps').setAttribute('aria-label',L(`Langkah ${p.n} dari 5`,`Step ${p.n} of 5`));
 $('eye').textContent=L(`Saran Nabu · langkah ${p.n} dari 5`,`Nabu’s suggestion · step ${p.n} of 5`);$('rt').textContent=p.big;$('why').textContent=p.why;
 $('jars').innerHTML=p.n===1?J(L('Pemasukan','Income'),S.inc,'#2a6fe0','#1552c0')+J(L('Pengeluaran','Spending'),S.exp,'#93152a','#6f0d1e')+J(L('Dikurangi','To cut'),p.cut,'#f2a900','#cf8d00',1):J(L('Biaya hidup','Living'),S.exp,'#2a6fe0','#1552c0')+J(p.n===3&&!p.m?L('Dana darurat','Safety fund'):p.n===3?L('Bayar utang','Pay debt'):p.name,p.P,'#f2a900','#cf8d00',1)+J(L('Bebas dipakai','Yours to enjoy'),p.fun,'#aa1f34','#861326');
 $('shw').hidden=p.n===1;$('sh').value=S.sh??80;$('sh').setAttribute('aria-label',L('Berapa persen sisa uang yang disisihkan','How much of the leftover money to set aside'));
 $('bar').hidden=!p.goal;if(p.goal){const w=Math.max(3,Math.min(100,p.have/p.goal*100)),t=p.m>=24?L(`sekitar ${num(p.m/12)} tahun lagi`,`about ${num(p.m/12)} years to go`):p.m?L(`sekitar ${p.m} bulan lagi`,`about ${p.m} month${p.m>1?'s':''} to go`):L('bisa lunas sekarang','you can pay it off now');
  $('bar').innerHTML=`<div class="ends"><b>${p.name}</b><b>${t}</b></div><div class="t"><i style="width:${w}%"></i></div><div class="ends"><span>${p.n===3?L('Bisa dibayar sekarang ','You can pay now '):L('Sudah ada ','You have ')}${k(p.have)}</span><span>${L('Target ','Target ')}${k(p.goal)}</span></div>`}
 $('acts').innerHTML=p.acts.map(a=>`<li>${ART[a[0]]}<span>${a[1]}</span></li>`).join('');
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
 $('vd').textContent=loc(stop?L('Ini ciri-ciri penipuan. Jangan kasih data apa pun, terus tanya ke OJK dan orang yang kamu percaya.','This is a strong sign of a scam. Share no details, then ask OJK and someone you trust.'):wait?L('Jangan bayar dulu. Hubungi pihak aslinya lewat nomor resmi yang kamu cari sendiri.','Don’t pay yet. Contact the real company or person on an official number you find yourself.'):L('Bukan berarti aman, ya. Tetap cek izinnya sebelum bayar.','That doesn’t prove it’s safe. Still check the licence before paying.'));
}
function lang(){
 document.documentElement.lang=zh()?'zh-Hant':en?'en':'id';$('lang').textContent=(TRL?TRL.slice(0,2).toUpperCase():zh()?'ZH':en?'EN':'ID')+' ▾';$('lang').setAttribute('aria-label',L('Ganti bahasa','Change language'));$('cyb').innerHTML=flag(S.cy)+' '+S.cy+' ▾';$('cyb').setAttribute('aria-label',L('Ganti mata uang, sekarang ','Change currency, now ')+dn('currency',S.cy));document.body.dataset.loc=local()?'id':'x';
 tr.forEach(e=>e.innerHTML=en?tz(e.dataset.en):e.dataset.id);
 $('cs').placeholder=L('Cari negara atau mata uang','Search country or currency');$('cs').setAttribute('aria-label',$('cs').placeholder);
 draw();if(flow(cur))panel();verdict();globalThis.nabuCheck?.();if(R)globalThis.guide?.();
}
const setLang=l=>{en=l!=='id';S.lang=l;save();lang()};
for(const k of['inc','exp','sav','debt','target','monthly','start'])$(k).addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,13);S[k]=+d||0;if(d)S.a[k]=1;else delete S.a[k];e.target.value=d?num(+d):'';save();if(k==='start')goals();else $('err').textContent=''});
$('years').addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,2);e.target.value=d;S.years=+d;if(d)S.a.years=1;else delete S.a.years;save();$('err').textContent=''});
$('rate').addEventListener('input',e=>{const v=parseFloat(e.target.value.replace(',','.'));if(v>=-20&&v<=30)S.rates[S.as]=v;else delete S.rates[S.as];save();goals()});
$('rate').onblur=()=>goals();
$('as').onclick=e=>{const b=e.target.closest('button');if(b){S.as=+b.dataset.v;save();goals()}};
$('sh').oninput=e=>{S.sh=+e.target.value;save();document.body.classList.add('still');draw()};
$('risky').onclick=()=>{risky=!risky;goals()};
$('wipe').onclick=()=>{Object.assign(S,EX,{dep:false,a:{},other:'',start:0,ck:{}});$('other').value='';save();draw()};
$('other').value=S.other||'';$('other').oninput=e=>{S.other=e.target.value;save()};
$('co').value=S.co;$('co').oninput=e=>{S.co=e.target.value;save()};
async function copy(b,t){let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){ok=false}b.textContent=ok?L('Tersalin','Copied'):L('Gagal menyalin','Couldn’t copy');setTimeout(()=>b.innerHTML=en?tz(b.dataset.en):b.dataset.id,1800)}
$('copyOjk').onclick=e=>copy(e.currentTarget,`Halo OJK, saya ingin memastikan apakah ${S.co.trim()||'(nama perusahaan)'} terdaftar dan berizin. Saya mendapat tawaran dari mereka. Terima kasih.`);
let play=0;
function year(m){Y=Math.max(0,Math.min(R.M,m));const p=R.pts;let i=p.findIndex(a=>a[0]>=Y);if(i<1)i=1;const a=p[i-1],b=p[i],u=(Y-a[0])/(b[0]-a[0]),at=k=>a[k]+(b[k]-a[k])*u,paid=at(4),e=p.at(-1),top=Math.max(e[3],e[4],1);
 $('paid').innerHTML=L(`Duit yang kamu tabung: ${mo(paid)}`,`Money you saved: ${mo(paid)}`);
 $('bars').innerHTML=[[L('Kalau jelek','If it goes badly'),at(1)],[L('Kira-kira','A typical result'),at(2)],[L('Kalau bagus','If it goes well'),at(3)]].filter((q,i)=>A[S.as][3]||i===1).map(([n,v])=>{const d=v-paid,w=q=>q/top*100;return`<div class="rb"><div><span>${n}</span><b>${mr(v)}</b></div><div class="t"><i class="own" style="width:${w(Math.min(v,paid))}%"></i><i class="${d<0?'down':'up'}" style="width:${w(Math.abs(d))}%"></i></div><span class="g">${Math.abs(d)<paid*.001?L('Sama kayak yang disetor','Same as you saved'):d<0?L(`Rugi ${mr(-d)}`,`${mr(-d)} lost`):L(`Untung ${mr(d)}`,`${mr(d)} gained`)}</span></div>`}).join('');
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
function shop(){const a=local()?2e7:({TWD:8e4,USD:4e3,SGD:15e3,MYR:6e3})[S.cy]||nice(FX[S.cy]*(TYP[S.cy]>2000?3500:1300)),b=a*1.03**10;$('p0').textContent=$('c0').textContent=$('c1').textContent=mr(a);$('p1').textContent=mr(b);$('gap').textContent=L('Kurang ','Short by ')+mr(b-a)}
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
}
