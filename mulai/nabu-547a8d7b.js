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
const HEAD='<ellipse cx="52" cy="46" rx="29" ry="28" fill="#c68155"/><path d="M22 44Q20 14 52 13t30 31q-8-9-30-9t-30 9z" fill="#4a2a22"/><ellipse cx="55" cy="11" rx="4.500" ry="6" fill="#4a2a22"/><g class="ey"><ellipse cx="42" cy="47" rx="3.600" ry="5" fill="#2b1016"/><ellipse cx="62" cy="47" rx="3.600" ry="5" fill="#2b1016"/><circle cx="43.300" cy="45" r="1.300" fill="#fff"/><circle cx="63.300" cy="45" r="1.300" fill="#fff"/></g><ellipse cx="33" cy="56" rx="5" ry="3.200" fill="#e88f7a"/><ellipse cx="71" cy="56" rx="5" ry="3.200" fill="#e88f7a"/><path d="M45 55.500q7 7 14 0" fill="none" stroke="#7c2b1e" stroke-width="2.800" stroke-linecap="round"/>',
 BODY=()=>`<svg class="body" viewBox="-1 2 114 124" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="M44 100v16M60 100v16" stroke="#174a86" stroke-width="12"/><path d="M36 82 24 97M69 80 88 60" stroke="#c68155" stroke-width="9"/></g><path d="M34 122q0-7 9-7h6v7zM55 122v-7h6q9 0 9 7z" fill="#fff"/><ellipse cx="52" cy="89" rx="20" ry="19" fill="#d42a3c"/><circle cx="93" cy="50" r="9" fill="#f2a900"/><circle cx="93" cy="50" r="5.500" fill="#ffdc73"/><g class="bob">${HEAD}</g></svg>`,
 NABU=()=>`<svg class="nb" viewBox="0 0 104 104" aria-hidden="true"><path d="M0 0h104v104H0z" fill="#174a86"/><ellipse cx="52" cy="102" rx="32" ry="26" fill="#d42a3c"/><g transform="translate(0 6)">${HEAD}</g></svg>`;
const ART={
 in:SV(`${co(33,11,8)}<rect x="7" y="24" width="50" height="33" rx="6" fill="${NV}"/><path d="M7 31h50v4H7z" fill="#0f3563"/><rect x="40" y="36" width="19" height="12" rx="6" fill="#6ea8ee"/><circle cx="47" cy="42" r="2.500" fill="${WH}"/>`),
 out:SV(`<path d="M18 26 28 9M46 26 36 9" stroke="${DK}" stroke-width="4" stroke-linecap="round"/><path d="M8 26h48l-6 30H14z" fill="${RD}"/><path d="M5 23h54v7H5z" fill="#93152a"/><path d="M22 36v13M32 36v13M42 36v13" stroke="${WH}" stroke-width="3.500" stroke-linecap="round"/>`),
 jar:SV(`<rect x="13" y="15" width="38" height="43" rx="9" fill="${WH}" stroke="${DK}" stroke-width="3"/><rect x="17" y="7" width="30" height="9" rx="3" fill="${NV}"/>${co(24,49)}${co(39,49)}${co(31,38)}`),
 card:SV(`<rect x="6" y="15" width="52" height="35" rx="6" fill="${NV}"/><path d="M6 23h52v8H6z" fill="${DK}"/><rect x="12" y="38" width="18" height="5" rx="2" fill="#6ea8ee"/><circle cx="50" cy="48" r="11" fill="${RD}"/><text x="50" y="53" text-anchor="middle" font-size="14" font-weight="800" fill="${WH}">%</text>`),
 fam:SV(`<circle cx="20" cy="17" r="8" fill="#b9744a"/><path d="M7 56V38q0-11 13-11t13 11v18z" fill="${NV}"/><circle cx="45" cy="21" r="7" fill="#b9744a"/><path d="M33 56V41q0-10 12-10t12 10v15z" fill="${RD}"/><circle cx="33" cy="40" r="6" fill="#c98a5f"/><path d="M23 58v-4q0-7 10-7t10 7v4z" fill="#f2a900"/>`),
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
let sel=0;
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
 noodles();globalThis.nabuS={at:at-1,n:p.n,sel,N:W,here:L('Di sini','You’re here'),done:'✓'};globalThis.nabu3?.(nabuS);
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
 $('jars').innerHTML=p.n===1?J(L('Pemasukan','Coming in'),S.inc,NV,'#0f3563')+J(L('Pengeluaran','Going out'),S.exp,'#93152a','#6f0d1e')+J(L('Dikurangi','To cut'),p.cut,'#f2a900','#cf8d00',1):J(L('Biaya hidup','Living'),S.exp,NV,'#0f3563')+J(p.n===3&&!p.m?L('Dana darurat','Safety fund'):p.n===3?L('Bayar utang','Pay debt'):p.name,p.P,'#f2a900','#cf8d00',1)+J(L('Bebas dipakai','Yours to enjoy'),p.fun,'#aa1f34','#861326');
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
let ate=0;$('wy').oninput=()=>{ate=1;noodles()};
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting||ate)return;o.disconnect();const go=y=>{if(ate)return;$('wy').value=y;noodles();if(y<10)setTimeout(go,230,y+1)};matchMedia('(prefers-reduced-motion:reduce)').matches?go(10):setTimeout(go,500,0)},{threshold:.5}).observe($('bw'));
/* 3D home scene; the flat stairs stay underneath as fallback and keyboard controls */
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,off3d=()=>{globalThis.nabu3=null;$('cv').hidden=true;$('stage').classList.remove('d3');$('hi').style.left=$('hi').style.top=''};
function kit(cv){ // shared 3D helpers: renderer, lights, shapes, character
 const T=window.THREE,R3=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
 R3.setPixelRatio(Math.min(devicePixelRatio||1,2));R3.outputEncoding=T.sRGBEncoding;R3.shadowMap.enabled=true;R3.shadowMap.type=T.PCFSoftShadowMap;
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.1,80),root=new T.Group();sc.add(root);sc.add(new T.HemisphereLight(0xffffff,0xffc9a0,.75));
 const sun=new T.DirectionalLight(0xfff3dc,.7);sun.position.set(-4,8,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-4});sun.shadow.radius=4;sc.add(sun);
 const mat=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.5,...o});
 const mesh=(g,m,p,to=root,s)=>{const o=new T.Mesh(g,typeof m==='number'?mat(m):m);o.position.set(...p);if(s)o.scale.set(...s);o.castShadow=o.receiveShadow=true;to.add(o);return o};
 const ball=new T.SphereGeometry(1,28,20),tube=new T.CylinderGeometry(1,1,1,28),coinG=new T.CylinderGeometry(.17,.17,.055,30),coinM=mat(0xffb000,{roughness:.3,metalness:.2}),coin=(p,to)=>mesh(coinG,coinM,p,to);
 const eye=(x,y,z,to,k=1)=>{mesh(ball,0x2b1016,[x,y,z],to,[.034*k,.048*k,.02]);mesh(ball,0xffffff,[x+.012*k,y+.018*k,z+.018],to,[.011*k,.013*k,.008])};
 function person(){const me=new T.Group(),skin=0xc68155;root.add(me);
  for(const s of[-1,1]){mesh(tube,0x174a86,[s*.1,.17,0],me,[.075,.3,.075]);mesh(ball,0xffffff,[s*.1,.04,.05],me,[.1,.055,.14])}
  mesh(ball,0xd42a3c,[0,.5,0],me,[.24,.29,.19]);mesh(ball,skin,[0,.99,0],me,[.3,.29,.27]);mesh(ball,0x2b1016,[0,1.12,-.05],me,[.315,.22,.28]);mesh(ball,0x2b1016,[.05,1.35,-.02],me,[.05,.09,.05]);
  for(const s of[-1,1]){eye(s*.1,.98,.255,me);mesh(ball,0xe88f7a,[s*.19,.89,.21],me,[.05,.032,.02])}
  const sm=mesh(new T.TorusGeometry(.075,.016,8,16,Math.PI),0x7c2b1e,[0,.905,.262],me);sm.rotation.z=Math.PI;
  const arm=s=>{const g=new T.Group();g.position.set(s*.2,.64,0);mesh(tube,skin,[0,-.15,0],g,[.052,.3,.052]);mesh(ball,skin,[0,-.31,0],g,[.07,.07,.07]);me.add(g);return g},la=arm(-1),ra=arm(1);la.rotation.z=-.45;ra.rotation.z=2.5;
  const held=coin([0,-.5,0],ra);held.rotation.x=Math.PI/2;return{me,la,ra,held}}
 function pig(){const g=new T.Group(),p=0xf58bb0;root.add(g);mesh(ball,p,[0,.3,0],g,[.33,.27,.27]);
  for(const x of[-.18,.18])for(const z of[-.1,.12])mesh(tube,0xe26f98,[x,.06,z],g,[.055,.12,.055]);
  mesh(ball,p,[.24,.38,.1],g,[.2,.19,.19]);const sn=mesh(tube,0xe26f98,[.28,.36,.3],g,[.085,.06,.07]);sn.rotation.x=Math.PI/2;
  eye(.17,.45,.275,g,.8);eye(.37,.45,.245,g,.8);for(const x of[.12,.36])mesh(new T.ConeGeometry(.06,.12,12),0xe26f98,[x,.59,.08],g);
  mesh(new T.BoxGeometry(.16,.02,.05),0x7a2746,[-.06,.565,0],g);const tail=mesh(new T.TorusGeometry(.05,.016,8,16,5),0xe26f98,[-.35,.34,0],g);return g}
 // draw loop that sleeps off screen
 let vis=false,raf=0,last=0,clock=0,fn=()=>false;
 const kick=()=>{if(!raf&&vis&&!document.hidden)raf=requestAnimationFrame(t=>{raf=0;const dt=Math.min(.05,(t-last)/1000||0);last=t;clock+=dt;const more=fn(clock,dt);R3.render(sc,cam);if(more)kick()})};
 const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting;kick()});io.observe(cv);document.addEventListener('visibilitychange',kick);
 return{T,R3,sc,cam,root,mat,mesh,ball,tube,coin,person,pig,kick,loop:f=>{fn=f},now:()=>clock,fit:f=>{const ro=new ResizeObserver(()=>{const w=cv.clientWidth,hh=cv.clientHeight;if(!w||!hh)return;R3.setSize(w,hh,false);cam.aspect=w/hh;f(cam.aspect);cam.updateProjectionMatrix();kick()});ro.observe(cv)}};
}
function welcome3d(){
 const cv=$('cv'),st=$('stage'),k=kit(cv),{T,root,mesh,mat,ball,tube,coin}=k,say=$('hi');cv.hidden=false;st.classList.add('d3');const head=new T.Vector3();
 const COL=['#d92f6b','#c94a12','#0b7f73','#7446c9','#1e63bd'],top=i=>.95+i*.48,X=i=>(i-2)*1.04;
 // ground, hills, clouds
 mesh(tube,0x7cc242,[0,-.13,0],root,[3.35,.26,1.75]);mesh(tube,0xb87333,[0,-.36,0],root,[3.1,.24,1.55]);
 const cloud=(x,y,z,s)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);for(const[a,b,c]of[[0,0,.34],[-.33,-.07,.25],[.35,-.05,.27],[.1,.16,.26]])mesh(ball,0xffffff,[a,b,0],g,[c,c*.85,c*.7]).castShadow=false;root.add(g);return g},clouds=[cloud(.35,4.35,-1.2,.8),cloud(-2.7,4.75,-1.4,.55)];
 for(const[x,z]of[[-2.95,.5],[2.95,.75]]){mesh(tube,0x8a4b2a,[x,.18,z],root,[.05,.36,.05]);mesh(ball,0x3f9b46,[x,.55,z],root,[.24,.3,.24])}
 const steps=[0,1,2,3,4].map(i=>{const g=new T.Group();g.position.x=X(i);root.add(g);const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*top(i));const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;tx.anisotropy=4;
  const side=mat(COL[i]),b=mesh(new T.BoxGeometry(1.02,top(i),1.5),[side,side,side,side,mat(0xffffff,{map:tx,roughness:.7}),side],[0,top(i)/2,0],g);b.userData.i=i;
  const cap=mesh(new T.BoxGeometry(1.06,.12,1.6),mat(new T.Color(COL[i]).lerp(new T.Color('#ffffff'),.5)),[0,top(i),0],g);cap.userData.i=i;
  const pile=new T.Group();for(let n=0;n<3;n++)coin([-.3+.03*(n%2),top(i)+.09+n*.06,.5],pile);g.add(pile);return{g,c,tx,pile,b,cap,hit:-9}});
 const home=new T.Group();home.position.set(.02,top(4)+.05,-.42);steps[4].g.add(home);mesh(new T.BoxGeometry(.6,.48,.46),0xffffff,[0,.24,0],home);const roof=mesh(new T.ConeGeometry(.52,.36,4),0xd42a3c,[0,.66,0],home);roof.rotation.y=Math.PI/4;mesh(new T.BoxGeometry(.15,.28,.03),0x8a4b2a,[0,.14,.24],home);
 const hero=k.person(),pig=k.pig();pig.scale.setScalar(.8);
 const conf=[...Array(46)].map((_,i)=>{const m=mesh(new T.BoxGeometry(.09,.09,.02),mat(['#ffffff','#d92f6b','#1e63bd','#0b7f73','#ff7a1a'][i%5]),[0,-9,0]);m.castShadow=false;return{m,v:[0,0,0],t:9}});
 let cur=null,at=0,from=0,to=0,t0=-9,jump=-9,landed=true,first=true,yaw=0,want=0,drag=null,tip=-1;
 const place=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;root.updateMatrixWorld();head.set(X(to)+.1,top(to)+1.62,.25);root.localToWorld(head).project(k.cam);const x=(head.x+1)/2*w,y=(1-head.y)/2*h,b=say.offsetWidth,hx=to<4?(root.localToWorld(head.set(X(4)-.5,top(4)+.8,-.2)).project(k.cam).x+1)/2*w-8:w-12,l=Math.max(12,Math.min(hx-b,x-b*(to/5+.12)));say.style.left=l+'px';say.style.top=Math.max(6,y-say.offsetHeight-14)+'px';say.style.setProperty('--tx',Math.max(22,Math.min(b-22,x-l))+'px')};
 const burst=()=>{if(still)return;conf.forEach(c=>{c.m.position.set(X(to),top(to)+1.1,.3);c.v=[(Math.random()-.5)*3.4,2+Math.random()*2.6,(Math.random()-.3)*2];c.t=0})};
 globalThis.nabu3=s=>{cur=s;steps.forEach((o,i)=>{const st=i+1<s.n?2:i+1===s.n?1:0,sl=s.sel===i+1,g=o.c.getContext('2d'),w=256;g.fillStyle=COL[i];g.fillRect(0,0,w,o.c.height);g.fillStyle='#fff';g.textAlign='center';let fs=48;const ws=s.N[i].split(' '),f=()=>g.font=`800 ${fs}px "Plus Jakarta Sans",system-ui,sans-serif`;f();while(Math.max(...ws.map(x=>g.measureText(x).width))>w-20){fs--;f()}
   ws.forEach((x,n)=>{g.fillText(x,w/2,78+n*50);if(sl){const q=g.measureText(x).width;g.fillRect(w/2-q/2,86+n*50,q,5)}});if(!st){g.font='600 38px "Plus Jakarta Sans",system-ui,sans-serif';g.fillText(i+1,w/2,86+ws.length*50)}if(st){g.font='600 38px "Plus Jakarta Sans",system-ui,sans-serif';g.fillText(st===1?s.here:s.done,w/2,86+ws.length*50,w-16)}o.tx.needsUpdate=true;o.pile.visible=st===2});
  if(s.at!==to){from=at;to=s.at;t0=k.now();landed=false;tip=-1;if(still)at=to}place();k.kick()};
 k.loop(c=>{const n=Math.max(1,Math.abs(to-from)),u=still?1:Math.min(1,(c-t0)/(n*.5)),v=u*n,q0=Math.min(Math.floor(v),n-1),q=v-q0,dir=Math.sign(to-from),lerp=(a,b,w)=>a+(b-a)*w,e=q*q*(3-2*q),hop=u<1&&dir,m=still?0:c;
  const a=from+dir*q0,b=q0>=n-1?to:a+dir;at=hop?lerp(a,b,e):to;const ty=i=>.95+i*.48,jt=(c-jump)/.6,j=jt>=0&&jt<1?Math.sin(jt*Math.PI)*.5:0;
  if(!hop&&!landed){landed=true;steps[to].hit=c;if(!first&&cur?.n)burst()}first=false;
  steps.forEach(o=>{const t=c-o.hit;o.g.scale.y=still||t>1?1:1-Math.exp(-t*5)*Math.cos(t*20)*.09});
  const me=hero.me,sp=jt>=0&&jt<1?jt*Math.PI*2:0;me.position.set(X(at)+.1,.06+(hop?lerp(ty(a),ty(b),e)+Math.sin(q*Math.PI)*.6:ty(to)*steps[to].g.scale.y)+j,.25);me.rotation.y=sp+(hop?dir*.6:.08+Math.sin(m*.8)*.15);me.rotation.z=hop||j?0:Math.sin(m*2.2)*.035;me.scale.y=hop||j?1.05:1+Math.sin(m*4.4)*.02;
  hero.ra.rotation.z=2.5+Math.sin(m*5)*.24;hero.la.rotation.z=-.45-(hop||j?1.3:0);hero.held.rotation.z=m*2;
  const px=X(at)-.95,low=at<.6;pig.position.set(low?X(0)-.92:px,(low?0:.06+ty(Math.max(0,Math.round(at-.95))))+Math.abs(Math.sin(m*3))*.07,low?.75:.38);pig.rotation.z=Math.sin(m*3)*.05;
  clouds.forEach((g,i)=>g.position.x=[.35,-2.7][i]+Math.sin(m*.35+i*2)*.28);
  conf.forEach(o=>{if(o.t<2.2){o.t+=.0167;o.v[1]-=.09;o.m.position.x+=o.v[0]*.0167;o.m.position.y+=o.v[1]*.0167;o.m.position.z+=o.v[2]*.0167;o.m.rotation.x+=.2;o.m.rotation.y+=.15}else o.m.position.y=-9});
  if(!drag)want*=.96;yaw+=(want-yaw)*.12;root.rotation.y=-.18+yaw+Math.sin(m*.45)*.05;return!still||!!drag});
 k.fit(a=>{const hh=cv.clientHeight,v=Math.max(5.15/(1-Math.min(.3,64/hh)),6.75/a),d=v/2/Math.tan(12*Math.PI/180)+.8,y=v/2-.78;k.cam.position.set(0,y+.05+d*.14,d);k.cam.lookAt(0,y,0);k.cam.updateMatrixWorld();k.cam.updateProjectionMatrix();place()});
 const ray=new T.Raycaster();
 const cheer=()=>{jump=k.now();burst();k.kick()};
 cv.onpointerdown=e=>{drag={x:e.clientX,y:want,m:0};cv.setPointerCapture(e.pointerId);k.kick()};
 cv.onpointermove=e=>{if(drag){const d=e.clientX-drag.x;drag.m=Math.max(drag.m,Math.abs(d));want=Math.max(-.6,Math.min(.6,drag.y+d/220))}};
 cv.onpointerup=cv.onpointercancel=e=>{if(drag&&drag.m<7&&e.type==='pointerup'){const b=cv.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},k.cam);
   const o=ray.intersectObjects([hero.me,...steps.flatMap(s=>[s.b,s.cap])],true)[0]?.object;if(o?.userData.i>=0){steps[o.userData.i].hit=k.now();$('cols').children[o.userData.i].click()}else cheer()}drag=null;k.kick()};
 cv.addEventListener('webglcontextlost',off3d);
 to=at=from=nabuS.at;nabu3(nabuS);document.fonts?.ready.then(()=>globalThis.nabu3?.(nabuS));
}
{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=()=>{try{welcome3d()}catch(e){console.warn('3D is off:',e);off3d()}};document.head.append(s)}
}
