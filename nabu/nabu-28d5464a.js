{
const $=i=>document.getElementById(i),KEY='mulai-v1',EX={inc:0,exp:0,sav:0,debt:0};
let now=null,scene=null,en=true,S={...EX,dep:false,a:{},sc:{},cy:'IDR',q:'',co:'',flags:[],goal:1,target:50000000,years:5,start:0,monthly:800000,tol:1,cap:1,as:2,rates:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
if(S.ex||!S.a)Object.assign(S,EX,{a:{},ex:false});if(!S.sc)S.sc={};en=S.lang!=='id';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const L=(a,b)=>en?b:a,num=n=>Math.round(n).toLocaleString(en?'en-US':'id-ID'),rp=n=>'Rp'+num(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const tr=[...document.querySelectorAll('[data-id]')];tr.forEach(e=>e.dataset.en=e.innerHTML);
const figure='<svg viewBox="0 0 70 100" aria-hidden="true"><path d="M27 62 20 98M39 62l9 17-5 19" stroke="#174a86" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M22 34q12-9 23 0l-2 32H23z" fill="#fff"/><path d="M36 30q6 1 9 4l-2 32h-7z" fill="#e5dccb"/><path d="M42 38 57 23" stroke="#a8643c" stroke-width="7" stroke-linecap="round"/><path d="M25 39l-7 18" stroke="#a8643c" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="18" r="11" fill="#b9744a"/><path d="M22 17Q22 4 35 5q11 1 11 11-10 1-15-4-2 6-9 5z" fill="#35101a"/><circle cx="60" cy="15" r="9" fill="#e89a00"/><circle cx="60" cy="15" r="5.500" fill="#ffe08a"/></svg>';

function plan(){
 const {inc,exp,sav,debt}=S,left=inc-exp,mult=S.dep?6:3,sh=S.sh??80,P=Math.max(0,Math.round(left*sh/100/U())*U())||Math.max(0,left),fun=Math.max(0,left-P),b={left,P,fun,why:''},M=g=>Math.max(1,Math.ceil(g/P)),k=mo;
 const acts=(...a)=>{b.acts=a.filter(Boolean).map(o=>[o[0],loc(o[1])]);b.todo=b.acts.map(o=>o[1]);return b};
 if(left<=0){const cut=-left||Math.ceil(inc*.05/U())*U();b.n=1;b.cut=cut;b.name=L('Seimbang','Balance');
  b.big=left<0?L(`Kurangi pengeluaran ${k(cut)} per bulan`,`Cut your spending by ${k(cut)} a month`):L(`Coba sisain ${k(cut)} per bulan dulu`,`Free up ${k(cut)} a month first`);
  b.why=left<0?L('Pengeluaran kamu lebih gede dari pemasukan. Beresin ini dulu sebelum nabung atau investasi.','You spend more than comes in. Fix this before saving or investing.'):L('Pemasukan kamu habis semua tiap bulan. Sisain dikit dulu, baru mulai nabung.','Everything you earn gets spent. Free up a little, then start saving.');
  return acts(['cut',L('Kurangi 3 pengeluaran yang paling gampang','Cut your 3 easiest costs')],['talk',L('Cicilan berat? Minta keringanan sebelum jatuh tempo','Instalments too heavy? Ask for easier terms before the due date')],['stop',L('Jangan ambil pinjol baru buat nutup yang lama','No new loans to pay old ones')])}
 if(sav<exp){b.n=2;b.name=L('Cadangan','Backup');b.have=sav;b.goal=exp;b.m=M(exp-sav);
  b.big=L(`Sisihkan ${k(P)} per bulan buat dana jaga-jaga`,`Put ${k(P)} a month into a backup fund`);
  b.why=L('Punya simpanan buat hidup sebulan bikin kamu nggak perlu ngutang kalau ada apa-apa.','One month of spending in the bank means a surprise doesn’t turn into debt.');
  return acts(['jar',L('Buka rekening tabungan terpisah','Open a separate savings account')],['cal',L(`Pindahin ${k(P)} tiap gajian`,`Move ${k(P)} there every payday`)],debt?['card',L('Cicilan minimum tetap dibayar','Keep paying the minimum on your debt')]:['shield',L('Pakai cuma kalau darurat','Use it only for emergencies')])}
 if(debt>0){const x=Math.min(debt,sav-exp),rest=debt-x;b.n=3;b.name=L('Lunasi utang','Clear debt');b.have=x;b.goal=debt;b.m=rest?M(rest):0;
  b.big=rest?L(`Bayar utang ${k(P)} per bulan sampai lunas`,`Pay ${k(P)} a month off your debt`):L(`Lunasi utang ${k(debt)} sekarang`,`Pay off your ${k(debt)} debt now`);
  b.why=(x?L(`Kamu bisa pakai ${k(x)} dari tabungan dan masih punya simpanan buat sebulan. `,`You can use ${k(x)} from savings and still keep one month of backup. `):'')+L('Bunga utang ini biasanya lebih gede dari hasil tabungan atau investasi. Hitungan bulannya belum termasuk bunga.','This interest is usually higher than what saving or investing earns. The months shown don’t include interest.');
  return acts(x?['jar',L(`Pakai ${k(x)} dari tabungan buat bayar utang`,`Use ${k(x)} from savings to pay debt`)]:0,rest?['card',L('Lunasi dulu yang bunganya paling gede','Clear the highest interest first')]:['cal',L(`Habis itu, tabung ${k(P)} tiap gajian`,`Then save ${k(P)} every payday`)],rest?['cal',L('Bayar minimum utang lain tepat waktu','Pay every other minimum on time')]:['talk',L('Tanya dulu ada biaya pelunasan cepat nggak','Ask first if there’s a fee for paying early')])}
 const full=exp*mult;
 if(sav<full){b.n=4;b.name=L('Dana darurat','Safety fund');b.have=sav;b.goal=full;b.m=M(full-sav);
  b.big=L(`Sisihkan ${k(P)} per bulan buat dana darurat`,`Put ${k(P)} a month into your safety fund`);
  b.why=L(`Targetnya ${mult} bulan pengeluaran, jadi kamu aman kalau kehilangan kerja atau sakit.`,`The goal is ${mult} months of spending, enough to cope with losing a job or getting sick.`);
  return acts(['cal',L(`Pasang transfer otomatis ${k(P)} tiap gajian`,`Set an automatic ${k(P)} transfer each payday`)],['jar',L('Simpan di tabungan bank, jangan di saham atau kripto','Keep it in bank savings, not stocks or crypto')],['shield',L('Cek BPJS Kesehatan keluarga masih aktif','Check your family’s BPJS Kesehatan is active')])}
 b.n=5;b.name=L('Masa depan','Future');
 b.big=L(`Pakai ${k(P)} per bulan buat tujuan kamu`,`Put ${k(P)} a month toward your goal`);
 b.why=L('Utang mahal beres dan dana darurat cukup. Sekarang duitnya bisa buat tujuan yang lebih jauh.','No expensive debt and a full safety fund. Now your money can work toward something bigger.');
 return acts(['flag',L('Pilih satu tujuan di bawah','Pick one goal below')],['jar',L('Mulai kecil dari produk yang kamu ngerti','Start small with something you understand')],['shield',L('Cek izinnya ke OJK sebelum setor','Check the licence with OJK before paying in')]);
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
 return{prop,L1,body:`<circle cx="47" cy="60" r="36" fill="#c9760a" ${ol}/><circle cx="52" cy="59" r="36" fill="#f7a81b" ${ol}/><circle cx="52" cy="59" r="28.500" fill="#ffd45a" stroke="#c9760a" stroke-width="2"/><path d="M29 46q6-11 17-14" fill="none" stroke="#fff3c4" stroke-width="4.500" stroke-linecap="round"/>`+(n===3?`<path d="M20 41Q50 23 84 39l3 8Q50 31 17 49z" fill="#d42a3c" ${ol}/><path d="m19 43-13-5 3 9-6 5 15-3" fill="#d42a3c" ${ol}/>`:'')+eyes+mouth}},
 BODY=n=>{const c=COIN(n),arm=d=>`<path d="${d}" stroke="#35101a" stroke-width="10"/><path d="${d}" stroke="#f7a81b" stroke-width="5"/>`;return`<svg class="body" viewBox="-1 2 114 124" aria-hidden="true">${arm('M42 92v24M62 92v24')}<path d="M30 122q0-8 9-8h7v8zM56 122v-8h7q9 0 9 8z" fill="#d42a3c" stroke="#35101a" stroke-width="3" stroke-linejoin="round"/><g class="bob">${c.L1}${c.body}${c.prop}</g></svg>`},
 NABU=n=>`<svg class="nb" viewBox="0 0 104 104" aria-hidden="true"><path d="M0 0h104v104H0z" fill="#0f4438"/><g transform="translate(2 -6)">${COIN(n).body}</g></svg>`;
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
const dn=(t,c)=>{try{return new Intl.DisplayNames([en?'en':'id'],{type:t}).of(c)||c}catch(e){return c}};
const sym=()=>{const o={IDR:'Rp',MYR:'RM',ZAR:'R'}[S.cy];if(o)return o;let q=S.cy;try{q=new Intl.NumberFormat('en-US',{style:'currency',currency:S.cy}).formatToParts(0).find(p=>p.type==='currency').value}catch(e){}return/^[A-Z]{3}$/.test(q)?q+' ':q};
const mo=v=>sym()+short(v),mr=v=>{const e=10**Math.max(0,Math.floor(Math.log10(Math.max(v,1)))-2);return mo(Math.round(v/e)*e)},local=()=>S.cy==='IDR',U=()=>local()?1e4:Math.max(1,10**Math.floor(Math.log10(FX[S.cy])));
const nice=v=>{if(v<=0)return 0;const e=10**Math.floor(Math.log10(v)),m=v/e;return Math.max(1,Math.round([1,1.5,2,2.5,3,4,5,6,8,10].reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a)*e))};
const chipsFor=k=>{if(k==='years'||local())return CH[k];const hi=RICH.includes(' '+S.cy+' ');return[...new Set(({inc:hi?[1000,2500,5000,10000]:[200,400,800,1500],exp:hi?[800,1500,3000,6000]:[150,300,600,1000],sav:hi?[0,1000,5000,20000]:[0,150,1000,3000],debt:hi?[0,1000,5000,20000]:[0,150,800,2000],target:hi?[5000,20000,50000,200000]:[800,3000,8000,30000],monthly:hi?[100,250,500,1000]:[20,40,80,200]})[k].map(v=>nice(v*FX[S.cy])))]};
// outside Indonesia, swap Indonesian institutions for general wording
const loc=t=>local()?t:t.replace('Covered by LPS if the conditions are met.','Many countries insure this up to a limit.').replace('Dijamin LPS kalau syaratnya terpenuhi.','Di banyak negara dijamin sampai batas tertentu.').replace('Not covered by LPS','Not covered by deposit insurance').replace('Nggak dijamin LPS','Nggak masuk penjaminan simpanan').replace('the state, not LPS','the government, not deposit insurance').replace('bukan dijamin LPS','bukan penjaminan simpanan').replace('the Indonesian government','the government').replace('pemerintah Indonesia','pemerintah').replace('Retail government bond','Government bond').replace('SBN ritel','Obligasi pemerintah').replace('your family’s BPJS Kesehatan is active','your family’s health insurance is active').replace('BPJS Kesehatan keluarga masih aktif','asuransi kesehatan keluarga masih aktif').replace('OJK',en?'your financial regulator':'pengawas keuangan di negaramu');
const MF=['target','start','monthly'];
const G=[['Dana darurat','Emergency fund'],['Sekolah anak','Education'],['Rumah','Home'],['Haji atau umrah','Pilgrimage'],['Pensiun','Retirement'],['Usaha','Business'],['Lainnya','Others']];
const T=[['Jual semua, nggak bisa tidur','Sell it all, I can’t sleep'],['Deg-degan, tapi tunggu dulu','Worry, but wait'],['Santai, emang bisa naik turun','Stay calm, I know this happens']];
const C=[['Langsung keganggu','Hit straight away'],['Keganggu dikit','A little harder'],['Nggak ngaruh','No effect']];
// name, minimum risk level (4 = always beyond the limit), mean %, volatility, what, gain, danger
const A=[
[['Tabungan bank','Bank savings'],1,.5,0,['Duit disimpan di bank dan bisa diambil kapan aja.','Money kept at a bank that you can take out any time.'],['Bunga kecil.','A little interest.'],['Pelan-pelan kalah sama harga barang yang naik. Biaya admin bisa lebih gede dari bunganya.','Rising prices slowly eat its value. Admin fees can be bigger than the interest.'],['Dijamin LPS kalau syaratnya terpenuhi.','Covered by LPS if the conditions are met.']],
[['Deposito','Time deposit'],1,2.2,.3,['Duit dititip di bank buat jangka waktu tertentu, misalnya 3 bulan.','Money left with a bank for a set time, such as 3 months.'],['Bunganya disepakati di awal, terus dipotong pajak.','Interest agreed at the start, minus tax.'],['Biasanya kena penalti kalau diambil sebelum waktunya.','There’s usually a penalty for taking it out early.'],['Dijamin LPS kalau syaratnya terpenuhi.','Covered by LPS if the conditions are met.']],
[['Reksa dana pasar uang','Money market fund'],2,3.5,1,['Duit banyak orang dikumpulin, terus ditaruh di deposito dan surat utang jangka pendek.','Many people’s money is pooled and placed in deposits and short-term debt.'],['Nilainya biasanya naik pelan-pelan.','Its value usually rises slowly.'],['Tetap bisa turun, dan cairnya bisa butuh beberapa hari.','It can still fall, and cashing out can take a few days.'],['Nggak dijamin LPS.','Not covered by LPS.']],
[['SBN ritel','Retail government bond'],2,5,1,['Kamu minjemin duit ke pemerintah Indonesia selama beberapa tahun.','You lend money to the Indonesian government for a few years.'],['Dapat hasil rutin, terus modalnya balik pas jatuh tempo.','You get regular payments, then your money back at the end.'],['Duitnya bisa terkunci. Kalau dijual sebelum jatuh tempo, harganya bisa lebih rendah.','Money can be locked in. Selling early can mean a lower price.'],['Dibayar oleh negara, bukan dijamin LPS.','Backed by the state, not LPS.']],
[['Emas','Gold'],3,6,16,['Logam mulia yang dibeli sebagai batangan atau lewat aplikasi berizin.','A precious metal bought as bars or through a licensed app.'],['Untung cuma kalau harga jualnya lebih tinggi dari harga beli.','You gain only if you sell for more than you paid.'],['Harga bisa turun bertahun-tahun, dan ada selisih antara harga beli dan jual.','Prices can fall for years, and buying costs more than you get when selling.'],['Nggak dijamin LPS. Emas palsu juga ada.','Not covered by LPS. Fakes exist too.']],
[['Reksa dana saham','Stock fund'],3,8,20,['Duit banyak orang dikumpulin buat beli saham banyak perusahaan.','Many people’s money buys shares in many companies.'],['Kamu ikut untung kalau perusahaannya berkembang.','You share the gains if those companies grow.'],['Bisa turun jauh dalam setahun, dan baliknya bisa lama.','It can drop sharply in a year and take long to recover.'],['Nggak dijamin LPS.','Not covered by LPS.']],
[['Kripto','Crypto'],4,8,70,['Aset digital yang harganya cuma tergantung pembeli dan penjual.','A digital asset priced purely by buyers and sellers.'],['Untung cuma kalau harganya naik setelah kamu beli.','You gain only if the price rises after you buy.'],['Bisa kehilangan sebagian besar atau semua nilainya. Banyak koin dan aplikasi palsu.','It can lose most or all of its value. Fake coins and apps are common.'],['Nggak dijamin LPS. Pakai cuma duit yang kamu siap hilang semua.','Not covered by LPS. Only use money you could lose completely.']]];
const x=p=>loc(p[en?1:0]),yrs=()=>Math.min(40,Math.max(1,S.years||1));
function level(){
 const y=yrs(),n=plan().n,hz=y<=1?1:y<5?2:3;
 if(S.goal===0)return[1,L('Dana darurat harus selalu siap dipakai, jadi jangan ambil risiko.','Emergency money must always be ready, so take no risk with it.')];
 if(n>0&&n<4)return[1,L('Beresin dulu langkah 1 sampai 3 di rencana kamu. Sebelum itu, taruh duit di tempat yang aman-aman aja.','Finish steps 1 to 3 of your plan first. Until then, keep money somewhere calm.')];
 const l=Math.min(hz,S.tol+1,S.cap+1);
 return[l,l===hz&&hz<3?L(`Duitnya dipakai ${y} tahun lagi. Kalau rugi, waktu buat balik modalnya nggak banyak.`,`You need the money in ${y} year${y>1?'s':''}, so there’s limited time to recover from a loss.`):l<3?L('Ini ngikutin jawaban kamu yang paling hati-hati.','This follows your most careful answer.'):L('Waktu kamu masih panjang dan kamu siap kalau nilainya turun. Tetap jangan taruh semua di satu tempat.','You have time and can handle drops. Still spread the money around.')];
}
function simulate(m,v){
 const y=yrs(),M=y*12,K=600,step=Math.max(1,Math.round(M/40)),mu=(Math.log(1+m/100)-(v/100)**2/2)/12,sd=v/100/Math.sqrt(12);
 let s=7;const r=()=>{s=(s*48271)%2147483647;return s/2147483647},W=new Float64Array(K).fill(S.start),pts=[];
 const pt=i=>{const q=Array.from(W).sort((a,b)=>a-b);pts.push([i,q[K*.1|0],q[K*.5|0],q[K*.9|0],S.start+S.monthly*i])};
 pt(0);for(let i=1;i<=M;i++){for(let k=0;k<K;k++){const z=v?Math.sqrt(-2*Math.log(r()))*Math.cos(6.283185*r()):0;W[k]=W[k]*Math.exp(mu+sd*z)+S.monthly}if(i%step===0||i===M)pt(i)}
 const paid=S.start+S.monthly*M;return{pts,M,paid,hit:W.filter(w=>w>=S.target).length/K,loss:W.filter(w=>w<paid*.999).length/K};
}
const short=n=>n>=1e12?num1(n/1e12)+L(' triliun',' trillion'):n>=1e9?num1(n/1e9)+L(' miliar',' billion'):n>=1e6?num1(n/1e6)+L(' juta',' million'):num(n);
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
 if(h==='plan'&&!done(QS))h='q1';if(h==='try'&&!done(QS))h='q1';else if(h==='try'&&!done(GS))h='g1';if(h==='ask'&&!aiOn)h='home';
 f=flow(h);if(!f&&!['home','plan','try','verdict','report','ask'].includes(h))h='home';
 if(h==='scam'&&cur!=='s2'&&cur!=='scam'){S.sc={};save()}
 const v=f?'quiz':h,moved=cur!==h;cur=h;document.body.dataset.view=v;
 document.querySelectorAll('main [data-view]').forEach(e=>e.hidden=e.dataset.view!==v);
 document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')==='#'+(h==='verdict'||SS.includes(h)?'report':h)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(f)panel();if(v==='verdict')verdict();if(v==='plan'||v==='home'||v==='try')draw();
 if(moved){sel=0;document.body.classList.remove('still');shown=performance.now();scrollTo(0,0);const t=f?document.querySelector(`[data-p="${f===SS?'scam':h}"]`):document.querySelector(`main [data-view="${v}"]`),i=f&&f!==SS&&t.querySelector('input:not([id=other])');if(i&&matchMedia('(pointer:fine)').matches)i.focus();else t?.querySelector('h2')?.focus({preventScroll:true})}
}
function label(k,v){return k==='years'?L(`${v} tahun`,`${v} year${v>1?'s':''}`):v?mo(v):k==='debt'?L('Nggak ada','None'):L('Belum ada','Nothing yet')}
function panel(){
 const f=flow(cur),i=f.indexOf(cur),k=KEYS[cur],id=f===SS?'scam':cur;
 document.querySelectorAll('[data-p]').forEach(e=>e.hidden=e.dataset.p!==id);
 $('trk').firstChild.style.width=(i+1)/f.length*100+'%';$('trk').setAttribute('aria-valuemax',f.length);$('trk').setAttribute('aria-valuenow',i+1);$('trk').setAttribute('aria-label',L(`Pertanyaan ${i+1} dari ${f.length}`,`Question ${i+1} of ${f.length}`));
 $('err').textContent='';$('art').innerHTML=ART[QA[cur]||'scam'];
 if(f===SS){$('sq').textContent=en?F[i][2]:F[i][1];$('sa').innerHTML=[['y',L('Iya','Yes')],['n',L('Nggak','No')],['u',L('Nggak yakin','Not sure')]].map(o=>`<button type="button" data-s="${o[0]}" aria-pressed="${S.sc[i]===o[0]}">${o[1]}</button>`).join('')}
 const c=document.querySelector(`[data-chips="${k}"]`);
 if(c){let v=chipsFor(k);if(k==='monthly'){const l=Math.floor((S.inc-S.exp)/U()/10)*U()*10;if(l>0&&!v.includes(l))v=[l,...v.filter(x=>x<l)].slice(0,4)}
  c.innerHTML=v.map(x=>`<button type="button" data-n="${x}" aria-pressed="${!!S.a[k]&&S[k]===x}">${label(k,x)}</button>`).join('');$(k).value=S.a[k]?(k==='years'?S[k]:num(S[k])):''}
 const o=document.querySelector(`[data-pick="${k}"]`);
 if(o){const list=k==='dep'?[[L('Iya','Yes'),true],[L('Nggak','No'),false]]:(k==='goal'?G:k==='tol'?T:C).map((x_,j)=>[x(x_),j]);
  o.innerHTML=list.map(a=>`<button type="button" data-o="${a[1]}" aria-pressed="${!!S.a[k]&&S[k]===a[1]}">${a[0]}</button>`).join('');if(k==='goal')o.className='ch two'}
 document.querySelectorAll('.rp').forEach(e=>{const q=sym();e.dataset.s=q;e.firstElementChild.style.setProperty('padding-left',28+q.length*14+'px','important')});
 if(cur==='g5'){const b=local()?1e7:nice(FX[S.cy]*1000);document.querySelector('[data-p=g5] h2').textContent=L(`Duitmu ${mo(b)} turun jadi ${mo(b*.7)}. Kamu…`,`Your ${mo(b)} drops to ${mo(b*.7)}. You…`)}
 $('ow').hidden=!(cur==='g1'&&S.a.goal&&S.goal===6);
 $('next').hidden=!(c||!$('ow').hidden);
}
let risky=false;
function next(){if(cur==='g6'){risky=false;S.as=S.goal===0?0:[1,2,5][level()[0]-1];save();goals()}const f=flow(cur),i=f.indexOf(cur);go(i<f.length-1?f[i+1]:f===QS?'plan':f===GS?'try':'verdict')}
$('qf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=KEYS[cur],d=b.dataset;if((d.n||d.o||d.s)&&performance.now()-shown<350)return; // ignore accidental double taps

 if(d.n!==undefined){S[k]=+d.n;S.a[k]=1;save();draw();next()}
 else if(d.o!==undefined){S[k]=k==='dep'?d.o==='true':+d.o;S.a[k]=1;save();draw();if(k==='goal'&&S.goal===6){panel();$('other').focus()}else next()}
 else if(d.s){const i=SS.indexOf(cur);S.sc[i]=d.s;save();d.s==='y'&&F[i][0]?go('verdict'):next()}});
$('qf').onsubmit=e=>{e.preventDefault();const k=KEYS[cur];if(flow(cur)===SS||k==='dep'||k==='tol'||k==='cap')return;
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
function draw(){
 const p=done(QS)?plan():{n:0},N=L(['Atur pemasukan','Dana jaga-jaga','Lunasi utang','Dana darurat','Kembangin duit'],['Balance your money','Starter backup','Clear debt','Safety fund','Grow your money']);
const D=L(['Pemasukan lebih gede dari pengeluaran','Simpan 1 bulan pengeluaran','Lunasi pinjol, kartu kredit, paylater',`Simpan ${S.a.dep?S.dep?6:3:'3–6'} bulan pengeluaran`,'Nabung dan investasi buat tujuanmu'],['Earn more than you spend','Save 1 month of spending','Loan apps, credit cards, paylater',`Save ${S.a.dep?S.dep?6:3:'3–6'} months of spending`,'Save and invest for your goals']),I=['in','jar','card','shield','flag'];
const W=L(['Atur duit','Dana awal','Lunasi utang','Dana darurat','Duit tumbuh'],['Balance','Backup','Clear debt','Safety fund','Grow money']),at=p.n||(S.mood==='y'?2:1),pick=sel||at;
 $('cols').innerHTML=W.map((w,i)=>{const n=i+1,st=!p.n?'':n<p.n?'done':n===p.n?'now':'';return`<button type="button" class="${st}" style="--i:${n}" data-n="${n}" aria-pressed="${n===pick}"${st==='now'?' aria-current="step"':''} aria-label="${L('Langkah','Step')} ${n}: ${N[i]}">${n===at?BODY(p.n):''}<span><b>${w}</b><small>${st==='done'?'✓':st==='now'?L('Di sini','You’re here'):n}</small></span></button>`}).join('');
 $('face2').innerHTML=NABU(p.n);const go1=p.n||Object.keys(S.a).length,md=S.mood;
 $('hh').textContent=p.n?L('Tinggal naik pelan-pelan.','One step at a time.'):L('Bulan depan nggak gajian. Aman nggak?','No pay next month. Would you be okay?');
 $('hi').textContent=sel?`${sel}. ${N[sel-1]}: ${D[sel-1].charAt(0).toLowerCase()+D[sel-1].slice(1)}.`:p.n?L(`Kamu di langkah ${p.n}: ${N[p.n-1].toLowerCase()}.`,`You’re on step ${p.n}: ${N[p.n-1].toLowerCase()}.`):go1?L('Eh, balik lagi! Lanjut yuk.','Welcome back! Let’s finish this.'):md==='y'?L('Mantap! Yuk lihat bisa naik ke mana lagi.','Nice! Let’s see how high you can go.'):md==='n'?L('Tenang. Kita cari langkah pertamamu.','No stress. Let’s find your first step.'):md?L('Nggak apa-apa. 5 pertanyaan, langsung ketahuan.','That’s okay. 5 quick questions and you’ll know.'):L('Hai, aku Nabu. Jujur aja ya!','Hi, I’m Nabu. Be honest!');
 $('hi').className=at>3?'r':'';$('hi').style.setProperty('--b',at>3?(at-4)*30+'px':(at-1)*30+'px');$('hi').style.maxWidth=at===4?'46%':'';
 noodles();at0=p.n;$('cols').parentElement.style.minHeight=at===3?'364px':'';rocks(p.n);globalThis.nabuS={};
 const ask=!go1&&!md;$('mood').hidden=!ask;$('begin').hidden=ask;
 $('mood').innerHTML=[['y',L('Aman','Yes')],['n',L('Nggak aman','Not really')],['x',L('Nggak tau','No idea')]].map(m=>`<button type="button" data-m="${m[0]}">${m[1]}</button>`).join('');
 $('begin').textContent=p.n?L('Lihat rencanaku','See my plan'):Object.keys(S.a).length?L('Lanjutin','Continue'):L('Cari langkahku','Find my step');
 $('toGoal').textContent=L('Lihat duitnya bisa jadi berapa','See what it could become');
 if(p.n)suggest(p);
 if(done(GS))goals();
}
function suggest(p){
 const k=mo,pc=v=>Math.max(v>0?7:0,Math.min(100,v/Math.max(S.inc,S.exp,1)*100)),J=(n,v,c,c2,on)=>`<div${on?' class="pick"':''}><div class="jar" style="--h:${pc(v)}%;--c:${c};--c2:${c2}"><i></i></div><b>${k(v)}</b><span>${n}</span></div>`;
 $('steps').innerHTML=[1,2,3,4,5].map(i=>`<i class="${i<p.n?'d':i===p.n?'n':''}"></i>`).join('');$('steps').setAttribute('aria-label',L(`Langkah ${p.n} dari 5`,`Step ${p.n} of 5`));
 $('eye').textContent=L(`Saran Nabu · langkah ${p.n} dari 5`,`Nabu’s suggestion · step ${p.n} of 5`);$('rt').textContent=p.big;$('why').textContent=p.why;
 $('jars').innerHTML=p.n===1?J(L('Pemasukan','Coming in'),S.inc,'#1d6b57','#0f4438')+J(L('Pengeluaran','Going out'),S.exp,'#93152a','#6f0d1e')+J(L('Dikurangi','To cut'),p.cut,'#f2a900','#cf8d00',1):J(L('Biaya hidup','Living'),S.exp,'#1d6b57','#0f4438')+J(p.n===3&&!p.m?L('Dana darurat','Safety fund'):p.n===3?L('Bayar utang','Pay debt'):p.name,p.P,'#f2a900','#cf8d00',1)+J(L('Bebas dipakai','Yours to enjoy'),p.fun,'#aa1f34','#861326');
 $('shw').hidden=p.n===1;$('sh').value=S.sh??80;$('sh').setAttribute('aria-label',L('Berapa persen sisa uang yang disisihkan','Share of what’s left to set aside'));
 $('bar').hidden=!p.goal;if(p.goal){const w=Math.max(3,Math.min(100,p.have/p.goal*100)),t=p.m>=24?L(`sekitar ${num(p.m/12)} tahun lagi`,`about ${num(p.m/12)} years to go`):p.m?L(`sekitar ${p.m} bulan lagi`,`about ${p.m} month${p.m>1?'s':''} to go`):L('bisa lunas sekarang','can be cleared now');
  $('bar').innerHTML=`<div class="ends"><b>${p.name}</b><b>${t}</b></div><div class="t"><i style="width:${w}%"></i></div><div class="ends"><span>${p.n===3?L('Bisa dibayar sekarang ','You can pay now '):L('Sudah ada ','You have ')}${k(p.have)}</span><span>Target ${k(p.goal)}</span></div>`}
 $('acts').innerHTML=p.acts.map(a=>`<li>${ART[a[0]]}<span>${a[1]}</span></li>`).join('');
}
function goals(){
 const [l,w]=level(),a=A[S.as],m=S.rates[S.as]??a[2];
 $('lw').innerHTML='<b>'+L('Level risiko kamu: ','Your risk limit: ')+L(['main aman','seimbang','siap naik turun'],['calm','balanced','growth'])[l-1]+'</b>';
 const f=document.activeElement?.id;
 const hid=A.filter((a,i)=>a[1]>l&&i!==S.as).length;$('risky').hidden=!hid&&!risky;$('risky').textContent=risky?L('Sembunyiin yang lebih berisiko','Hide riskier ones'):L(`Lihat ${hid} yang lebih berisiko`,`Show ${hid} riskier one${hid>1?'s':''}`);
 $('as').innerHTML=A.map((a,i)=>a[1]>l&&!risky&&i!==S.as?'':`<button type="button" id="as${i}" data-v="${i}" aria-pressed="${S.as===i}">${x(a[0])}<small>${a[1]<=l?L('Masih di levelmu','Within your limit'):L('Di atas levelmu','Above your limit')}</small></button>`).join('');
 if(/^as\d/.test(f||''))$(f)?.focus();
 $('what').textContent=x(a[4]);$('bad').textContent=x(a[6]);
 $('info').innerHTML=`<p><b>${L('Kenapa levelku segitu?','Why this limit?')}</b>${w}</p><p><b>${L('Untungnya dari mana?','How do you gain?')}</b>${x(a[5])}</p><p><b>${L('Siapa yang jamin?','Who protects it?')}</b>${x(a[7])}</p><p><b>${L('“Masih di levelmu” artinya apa?','What does “within your limit” mean?')}</b>${L('Boleh dipelajari dulu, bukan berarti harus dibeli.','It’s reasonable to learn about, not that you should buy it.')}</p>`;
 if(document.activeElement!==$('rate'))$('rate').value=String(m).replace('.',en?'.':',');
 if(document.activeElement!==$('start'))$('start').value=num(S.start);
 R=simulate(m,a[3]);const e=R.pts.at(-1),P=q=>q>.99?L('lebih dari 99%','over 99%'):q<.01?L('kurang dari 1%','under 1%'):num(q*100)+'%';
 $('st').textContent=L(`${x(a[0])} selama ${yrs()} tahun`,`${x(a[0])} for ${yrs()} year${yrs()>1?'s':''}`);
 year(R.M);
const gr=(1+m/100)**(1/12),gm=gr**R.M,an=Math.abs(gr-1)<1e-9?R.M:(gm-1)/(gr-1),need=Math.max(0,Math.ceil((S.target-S.start*gm)/an/U())*U()),ty=L(`${yrs()} tahun`,`${yrs()} year${yrs()>1?'s':''}`);
 $('tip').innerHTML=a[3]>=15?L(`Kalau lagi jelek, hasilnya cuma ${mr(e[1])}.`,`In a bad case, you’d have ${mr(e[1])}.`)+`<small>${L(`Padahal kamu setor ${mo(R.paid)}. Jangan diandalkan buat duit yang ada tanggal pakainya.`,`You’d have put in ${mo(R.paid)}. Don’t count on this for money you need by a set date.`)}</small>`:(need>S.monthly?L(`Biar sampai ${mo(S.target)} dalam ${ty}, nabung sekitar ${mo(need)} per bulan.`,`To reach ${mo(S.target)} in ${ty}, save about ${mo(need)} a month.`):L(`${mo(S.monthly)} per bulan kira-kira cukup buat sampai ${mo(S.target)}.`,`${mo(S.monthly)} a month is roughly enough to reach ${mo(S.target)}.`))+`<small>${need>S.monthly?L(`Sekarang ${mo(S.monthly)}. Kalau keberatan, tambah tahunnya atau kecilin targetnya.`,`You’re at ${mo(S.monthly)}. If that’s too much, allow more years or lower the target.`):L('Kalau hasilnya sesuai perkiraan rata-rata. Nggak dijamin.','If returns match the assumed average. Not guaranteed.')}</small>`;
 const mt=(n,q,c)=>`<div class="mt"><span>${n}</span><span>${P(q)}</span><div class="t"><i style="width:${q*100}%;background:${c}"></i></div></div>`;
 $('hit').innerHTML=mt(L(`Peluang sampai ${mo(S.target)} `,`Chance of reaching ${mo(S.target)} `),R.hit,'#2f8f4e')+mt(L('Peluang rugi ','Chance of losing money '),R.loss,'#c02c40');
 $('infl').innerHTML='<b>'+L('Kalau harga barang naik?','What about rising prices?')+'</b> '+L(`Kalau naik 3% per tahun, hasil “Kira-kira” rasanya kayak ${mo(e[2]/1.03**yrs())} sekarang.`,`If prices rise 3% a year, the “Most likely middle” result feels like ${mo(e[2]/1.03**yrs())} today.`);
}
function verdict(){
 const e=Object.entries(S.sc),stop=e.some(([i,v])=>v==='y'&&F[i][0]),wait=e.some(([,v])=>v!=='n')||e.length<F.length;
 $('vv').className='band '+(stop?'':wait?'wait':'ok');
 $('vt').textContent=stop?L('Berhenti. Jangan kirim uang.','Stop. Don’t send money.'):wait?L('Hati-hati. Tahan dulu.','Careful. Wait first.'):L('Belum kelihatan tanda bahaya','No warning signs so far');
 $('vd').textContent=loc(stop?L('Ini ciri-ciri penipuan. Jangan kasih data apa pun, terus tanya ke OJK dan orang yang kamu percaya.','This is a strong sign of a scam. Share no details, then ask OJK and someone you trust.'):wait?L('Jangan bayar dulu. Hubungi pihak aslinya lewat nomor resmi yang kamu cari sendiri.','Don’t pay yet. Contact the real company or person on an official number you find yourself.'):L('Bukan berarti aman, ya. Tetap cek izinnya sebelum bayar.','That doesn’t prove it’s safe. Still check the licence before paying.'));
}
function lang(){
 document.documentElement.lang=en?'en':'id';$('lang').textContent=en?'ID':'EN';$('lang').setAttribute('aria-label',en?'Ganti ke Bahasa Indonesia':'Switch to English');$('cyb').innerHTML=flag(S.cy)+' '+S.cy+' ▾';$('cyb').setAttribute('aria-label',L('Ganti mata uang, sekarang ','Change currency, now ')+dn('currency',S.cy));document.body.dataset.loc=local()?'id':'x';
 tr.forEach(e=>e.innerHTML=en?e.dataset.en:e.dataset.id);
 $('cs').placeholder=L('Cari negara atau mata uang','Search country or currency');$('cs').setAttribute('aria-label',$('cs').placeholder);
 draw();if(flow(cur))panel();verdict();
}
$('lang').onclick=()=>{en=!en;S.lang=en?'en':'id';save();lang()};
for(const k of['inc','exp','sav','debt','target','monthly','start'])$(k).addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,13);S[k]=+d||0;if(d)S.a[k]=1;else delete S.a[k];e.target.value=d?num(+d):'';save();if(k==='start')goals();else $('err').textContent=''});
$('years').addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,2);e.target.value=d;S.years=+d;if(d)S.a.years=1;else delete S.a.years;save();$('err').textContent=''});
$('rate').addEventListener('input',e=>{const v=parseFloat(e.target.value.replace(',','.'));if(v>=-20&&v<=30)S.rates[S.as]=v;else delete S.rates[S.as];save();goals()});
$('rate').onblur=()=>goals();
$('as').onclick=e=>{const b=e.target.closest('button');if(b){S.as=+b.dataset.v;save();goals()}};
$('sh').oninput=e=>{S.sh=+e.target.value;save();document.body.classList.add('still');draw()};
$('risky').onclick=()=>{risky=!risky;goals()};
$('wipe').onclick=()=>{Object.assign(S,EX,{dep:false,a:{},other:'',start:0});$('other').value='';save();draw()};
$('other').value=S.other||'';$('other').oninput=e=>{S.other=e.target.value;save()};
$('co').value=S.co;$('co').oninput=e=>{S.co=e.target.value;save()};
async function copy(b,t){let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){ok=false}b.textContent=ok?L('Tersalin','Copied'):L('Gagal menyalin','Couldn’t copy');setTimeout(()=>b.innerHTML=en?b.dataset.en:b.dataset.id,1800)}
$('copyPlan').onclick=e=>{const p=plan();copy(e.currentTarget,['Nabu: '+p.big,p.why,...p.todo.map(x=>'- '+x)].filter(Boolean).join('\n'))};
$('copyOjk').onclick=e=>copy(e.currentTarget,`Halo OJK, saya ingin memastikan apakah ${S.co.trim()||'(nama perusahaan)'} terdaftar dan berizin. Saya mendapat tawaran dari mereka. Terima kasih.`);
let play=0;
function year(m){Y=Math.max(0,Math.min(R.M,m));const p=R.pts;let i=p.findIndex(a=>a[0]>=Y);if(i<1)i=1;const a=p[i-1],b=p[i],u=(Y-a[0])/(b[0]-a[0]),at=k=>a[k]+(b[k]-a[k])*u,paid=at(4),e=p.at(-1),top=Math.max(e[3],e[4],1);
 $('paid').innerHTML=L(`Total yang kamu setor: ${mo(paid)}`,`You put in: ${mo(paid)}`);
 $('bars').innerHTML=[[L('Kalau jelek','If it goes badly'),at(1)],[L('Kira-kira','In the middle'),at(2)],[L('Kalau bagus','If it goes well'),at(3)]].map(([n,v])=>{const d=v-paid,w=q=>q/top*100;return`<div class="rb"><div><span>${n}</span><b>${mr(v)}</b></div><div class="t"><i class="own" style="width:${w(Math.min(v,paid))}%"></i><i class="${d<0?'down':'up'}" style="width:${w(Math.abs(d))}%"></i></div><span class="g">${Math.abs(d)<paid*.001?L('Sama kayak yang disetor','Same as you put in'):d<0?L(`Rugi ${mr(-d)}`,`${mr(-d)} lost`):L(`Untung ${mr(d)}`,`${mr(d)} gained`)}</span></div>`}).join('');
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
$('bw').innerHTML=Array(10).fill(`<div><svg viewBox="0 0 110 92"><path class="g" d="M8 40h94q-3 34-28 44H36Q11 74 8 40z" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 7"/><g class="b" stroke="#1c0d10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M70 30 98 3M79 32l27-22" stroke-width="5"/><path d="M14 40q2-17 18-14 7-12 21-5 14-8 23 5 17-3 19 14z" fill="#ffd45a"/><path d="M27 38q3-9 12-6M47 38q0-12 11-10M67 38q3-8 12-5" fill="none" stroke="#c98a12"/><ellipse cx="44" cy="30" rx="11" ry="7" fill="#fff"/><ellipse cx="44" cy="30" rx="4.500" ry="3" fill="#f59a1c" stroke="none"/><path d="M5 38h100q-3 36-30 46H35Q8 74 5 38z" fill="#fff"/><path d="M8 47h94" stroke="#d42a3c" stroke-width="4"/><path d="M36 84h38v5H36z" fill="#fff"/></g><g class="b"><path d="M42 74q-3-12 6-13 6 2 12-1 1-6 5-7l5 3-3 3q1 14-12 16z" fill="#d42a3c"/><path d="M44 66q-12 0-11-13 4 5 8 4-2-4 1-7 2 8 8 12z" fill="#1c0d10"/><path d="M62 53q0-5 3-3 2-4 4 0 3 0 1 4z" fill="#d42a3c"/><path d="M50 75v4M56 75v4" stroke="#1c0d10" stroke-width="2"/></g></svg></div>`).join('');
function noodles(y=+$('wy').value){const f=1.03**y,n=Math.floor(10/f+1e-9),p=local()?2e5:nice(FX[S.cy]*25);[...$('bw').children].forEach((e,i)=>e.classList.toggle('x',i>=n));
 $('bd').textContent=L('10 mangkuk: ','10 bowls: ')+mr(p*f);$('wyl').textContent=y?L(`${y} tahun lagi`,`In ${y} year${y>1?'s':''}`):L('Hari ini','Today');$('wyn').textContent=L(`dapat ${n} mangkuk`,`you get ${n}`);$('wy').setAttribute('aria-valuetext',$('wyl').textContent+', '+$('wyn').textContent)}
function rocks(n){ // hand-drawn stone steps, redrawn to the real size of the stairs
 const box=$('cols'),W=box.clientWidth,sv=$('rock');if(!W)return;const X0=box.offsetLeft,H=sv.clientHeight,cw=(W-24)/5,top=i=>H-(66+i*30),K='#2b2118';
 let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,j=a=>(rnd()-.5)*2*a,f=v=>v.toFixed(1);
 const shape=(p,a=1.8,step=17)=>{const q=[];p.forEach((A,i)=>{const B=p[(i+1)%p.length],l=Math.hypot(B[0]-A[0],B[1]-A[1]),m=Math.max(1,Math.round(l/step));for(let k=0;k<m;k++)q.push([A[0]+(B[0]-A[0])*k/m+(k?j(a):0),A[1]+(B[1]-A[1])*k/m+(k?j(a):0)])});const M=(a,b)=>[(a[0]+b[0]*1)/2,(a[1]+b[1])/2],z=M(q[q.length-1],q[0]);return`M${f(z[0])} ${f(z[1])}`+q.map((c,i)=>{const e=M(c,q[(i+1)%q.length]);return`Q${f(c[0])} ${f(c[1])} ${f(e[0])} ${f(e[1])}`}).join('')+'z'};
 const ink=`stroke="${K}" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"`,G=['#6fb052','#4f8f45','#8cc665'];
 const tuft=(x,y,k=1,m=5)=>{let o='';for(let i=0;i<m;i++){const d=(i-(m-1)/2)*3.2*k,t=(8+rnd()*8)*k;o+=`<path d="M${f(x+d-1.6*k)} ${f(y)}Q${f(x+d*1.3)} ${f(y-t*.6)} ${f(x+d*2+j(2))} ${f(y-t)}Q${f(x+d*1.5+2)} ${f(y-t*.5)} ${f(x+d+1.8*k)} ${f(y)}z" fill="${G[i%3]}"/>`}return o};
 const leaf=(x,y,a,l,c)=>`<path transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" d="M0 0Q${f(l*.35)} ${f(-l*.42)} ${f(l)} 0Q${f(l*.35)} ${f(l*.3)} 0 0z" fill="${c}" ${ink.replace('2.600','1.800')}/>`;
 const plant=(x,y,k)=>{ // grows with every step
  if(k===4){const t=[[0,-62,21],[-19,-48,16],[19,-49,17],[3,-42,17]];return`<g class="sway"><path d="M${x-4} ${y}q3-22 0-44M${x} ${y-24}q8-6 12-16" fill="none" stroke="#6b4a2b" stroke-width="7" stroke-linecap="round"/><path d="${t.map(([a,b,q])=>`M${x+a-q} ${y+b}a${q} ${q*.92} 0 1 0 ${2*q} 0a${q} ${q*.92} 0 1 0 ${-2*q} 0z`).join('')}" fill="${G[1]}" ${ink}/>${t.map(([a,b,q])=>`<ellipse cx="${x+a}" cy="${y+b}" rx="${q-1}" ry="${q*.92-1}" fill="${G[1]}"/><path d="M${x+a-q*.5} ${y+b-q*.35}q${q*.4} ${-q*.4} ${q*.9} ${-q*.1}" stroke="${G[2]}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`).join('')}${[[-20,-46],[2,-66],[18,-47],[3,-38]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="4.600" fill="#ffcf3d" stroke="${K}" stroke-width="1.600"/>`).join('')}</g>`}
  const h=[11,19,27,36][k];let o=`<path d="M${x} ${y}q${j(3)-2} ${-h*.6} 1 ${-h}" fill="none" stroke="#3f7a38" stroke-width="3" stroke-linecap="round"/>`;for(let i=0;i<=k;i++){const yy=y-h+i*8,l=11+k*1.6;o+=leaf(x,yy,-28-i*7,l,G[0])+leaf(x,yy,208+i*7,l,G[2])}if(k>1)o+=`<circle cx="${x+1}" cy="${y-h-4}" r="5" fill="#ff9d5c" stroke="${K}" stroke-width="1.700"/><circle cx="${x+1}" cy="${y-h-4}" r="1.700" fill="#ffe99a"/>`;return`<g class="sway">${o}</g>`};
 let o='';const TX=15,TY=17;
 for(let i=0;i<5;i++){const x=X0+i*cw,y=top(i),R=x+cw,now=n===i+1,done=n>i+1,A=now?'#ffcf3d':done?'#c9c3a0':'#ddd0b2',B=now?'#ffe590':done?'#dcd8b8':'#f1e8d2',S=now?'#c98f12':'#9b8c6c';
  if(i===4)o+=`<path d="${shape([[R-3,y+1],[R+TX+4,y-TY+5],[R+TX+7,H*.5+y*.5],[R+TX+3,H+6],[R-3,H+6]],2.4)}" fill="${now?'#d9a021':'#a99a78'}" ${ink}/>`;
  o+=`<path d="${shape([[x,y],[R,y],[R+j(1),H+6],[x+j(1),H+6]],1.5,24)}" fill="${A}" ${ink}/>`;
  // seams between the stones, below the words
  let yy=y+(cw>100?56:76),row=0;while(yy<H-14){o+=`<path d="M${f(x+3)} ${f(yy+j(2))}Q${f(x+cw*.3)} ${f(yy+j(4))} ${f(x+cw*.55)} ${f(yy+j(2))}T${f(R-3)} ${f(yy+j(3))}" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`;const e=Math.min(H,yy+27);for(const q of row%2?[.3,.72]:[.5])o+=`<path d="M${f(x+cw*q+j(4))} ${f(yy+2)}q${f(j(4))} 9 ${f(j(4))} ${f(e-yy-4)}" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`;yy+=27;row++}
  for(let q=0;q<3&&i>1;q++)o+=`<path d="M${f(x+8+rnd()*(cw-18))} ${f(y+78+rnd()*(H-y-88))}q3-2 6 0" stroke="${S}" stroke-width="1.800" fill="none" stroke-linecap="round" opacity=".6"/>`;
  // worn top slab, a little wider than the wall under it
  o+=`<path d="${shape([[x-4,y+3],[x+TX-3,y-TY],[R+TX,y-TY+j(1)],[R+(i<4?2:4),y+3],[R-cw*.5,y+6]],1.4,20)}" fill="${B}" ${ink}/>`;
  o+=`<path d="M${f(x+TX+3)} ${f(y-TY+6)}q${f(cw*.16)}-3 ${f(cw*.34)} 0q-4 5-${f(cw*.18)} 4q-9 2-${f(cw*.16)}-4z" fill="${G[0]}" opacity=".75"/>`;
  o+=plant(x+(i===4?cw*.74:TX+3),y-TY+(i===4?5:6),i);
  if(i<4&&i!==0)o+=tuft(x+3,y+2,.62,4);if(i===4)o+=tuft(R+TX-2,y-TY+7,.7,4)}
 // grass where the stones meet the ground
 const gx=[];for(let x=-10;x<sv.clientWidth+10;x+=sv.clientWidth>700?46:31)gx.push(x+j(9));o+=gx.map(x=>tuft(x,H+3,.75+rnd()*.35,4+(rnd()*2|0))).join('');
 sv.innerHTML=o}
new ResizeObserver(()=>rocks(at0)).observe($('cols'));
let ate=0;$('wy').oninput=()=>{ate=1;noodles()};
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting||ate)return;o.disconnect();const go=y=>{if(ate)return;$('wy').value=y;noodles();if(y<10)setTimeout(go,230,y+1)};matchMedia('(prefers-reduced-motion:reduce)').matches?go(10):setTimeout(go,500,0)},{threshold:.5}).observe($('bw'));
}
