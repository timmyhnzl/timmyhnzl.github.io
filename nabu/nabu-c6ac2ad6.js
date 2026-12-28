/* part 1 of 3 */
const $=i=>document.getElementById(i),KEY='mulai-v1',EX={inc:0,exp:0,sav:0,debt:0};
let now=null,scene=null,en=true,S={...EX,dep:false,a:{},sc:{},cy:'IDR',q:'',co:'',flags:[],goal:1,target:50000000,years:5,start:0,monthly:800000,tol:1,cap:1,as:2,rates:{}};
let first=true;try{const o=JSON.parse(localStorage.getItem(KEY));if(o){first=false;Object.assign(S,o)}}catch(e){}
if(first){let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
 const c=Object.entries({IDR:/^Asia\/(Jakarta|Pontianak|Makassar|Jayapura)$/,TWD:/^Asia\/Taipei$/,SGD:/^(Asia\/)?Singapore$/,MYR:/^Asia\/(Kuala_Lumpur|Kuching)$/,PHP:/^Asia\/Manila$/,THB:/^Asia\/Bangkok$/,VND:/^Asia\/(Ho_Chi_Minh|Saigon)$/,HKD:/^Asia\/Hong_Kong$/,CNY:/^Asia\/(Shanghai|Urumqi)$/,JPY:/^Asia\/Tokyo$/,KRW:/^Asia\/Seoul$/,INR:/^Asia\/(Kolkata|Calcutta)$/,AUD:/^Australia\//,GBP:/^Europe\/London$/,EUR:/^Europe\/(Berlin|Paris|Madrid|Rome|Amsterdam|Brussels|Vienna|Dublin|Helsinki|Athens|Lisbon)$/,CAD:/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax)$/,USD:/^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Indiana\/.*|Kentucky\/.*)|Pacific\/Honolulu)$/}).find(x=>x[1].test(z));
 if(c){S.cy=c[0];if(c[0]!=='IDR')S.target=S.monthly=S.start=0}else if(z&&!/^(UTC|Etc\/)/.test(z))S.ct=''}
if(S.ex||!S.a)Object.assign(S,EX,{a:{},ex:false});if(!S.sc)S.sc={};const TRL=location.hostname.endsWith('.translate.goog')&&new URLSearchParams(location.search).get('_x_tr_tl'),ql=new URLSearchParams(location.search).get('lang');if(!S.lang&&(ql==='en'||ql==='id'||ql==='zh'))S.lang=ql;en=!!TRL||S.lang!=='id';S.mood={y:'c',n:'a'}[S.mood]||S.mood;
if(TRL)window.addEventListener('click',e=>{const h=e.target.closest?.('a[href^="#"]')?.getAttribute('href');if(h&&h.length>1&&!e.defaultPrevented){e.preventDefault();location.hash=h}});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const zh=()=>!TRL&&S.lang==='zh',tz=t=>zh()?nabuZh(t):t,L=(a,b)=>en?tz(b):a,num=n=>Math.round(n).toLocaleString(en?'en-US':'id-ID'),rp=n=>'Rp'+num(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const tr=[...document.querySelectorAll('[data-id]')];tr.forEach(e=>e.dataset.en=TRL?e.innerHTML.replace(/Your numbers stay on this device[^.]*\./,'This page is translated by Google, so its text is sent to Google.'):e.innerHTML);
/* The home page keeps one height. Phone browsers hide their bars while you scroll, and following that made the picture grow and flicker.
   So it is measured again only when the width changes (turning the phone, split screen), or on a computer. */
(()=>{const d=document.documentElement,fine=matchMedia('(pointer:fine)');let w=0,t=0;const fit=()=>{const n=performance.now();if(innerWidth!==w){w=innerWidth;t=n}else if(!fine.matches&&n-t>800)return;
 const p=document.createElement('i');p.style.cssText='position:fixed;top:0;height:100svh;visibility:hidden';document.body.append(p);const h=p.offsetHeight||innerHeight;p.remove();if(!h)return;d.style.setProperty('--vh',h+'px');d.classList.toggle('h7',h<=700);d.classList.toggle('h74',h<=740)};fit();addEventListener('resize',fit)})();

/* the monthly saving: from the slider, or the amount the person chose on Grow. Plan and Grow always use the same one. */
const share=l=>l>0?Math.min(l,Math.round(l*(S.sh??80)/100/U())*U()||l):0;
function plan(){
 const {inc,exp,sav,debt}=S,left=inc-exp,mult=S.dep?6:3,P=S.a.monthly&&S.monthly>0&&S.monthly<=left?S.monthly:share(left),fun=Math.max(0,left-P),b={left,P,fun,why:''},M=g=>Math.max(1,Math.ceil(g/P)),k=mo;
 const acts=(...a)=>{b.acts=a.filter(Boolean).map(o=>[o[0],loc(o[1]),o[2]]);b.todo=b.acts.map(o=>o[1]);return b};
 if(left<0&&!debt&&sav>=-left*60){const y=Math.floor(sav/-left/12),Y=y>50?L('lebih dari 50','more than 50'):L(`sekitar ${y}`,`about ${y}`);b.n=5;b.dd=Y;b.cut=-left;b.name=L('Pakai tabungan','Using savings');
  b.big=L(`Tabunganmu cukup buat nutup kekurangannya ${Y} tahun`,`Your savings can cover the gap for ${Y} years`);
  b.why=L(`Tiap bulan kamu ambil ${k(-left)} dari tabungan. Nggak masalah kalau kamu udah pensiun atau memang sengaja. Kalau bukan, tandanya perlu ngurangin pengeluaran atau nambah pemasukan.`,`You take ${k(-left)} from savings each month. That’s fine if you’re retired or doing it on purpose. If not, it’s time to spend less or earn more.`);
  return acts(['jar',L('Simpan 1 tahun pengeluaran di tabungan bank','Keep 1 year of spending in bank savings'),L('Jadi kamu nggak kepaksa jual investasi pas harganya lagi turun.','Then you never have to sell investments at a bad time just to pay bills.')],['cal',L('Hitung ulang setahun sekali','Do this check again once a year'),L('Harga barang naik, jadi pengeluaranmu bisa ikut naik. Hitungan ini belum termasuk itu, dan belum termasuk bunga.','Prices rise, so your spending may too. This estimate doesn’t include that, or any interest you earn.')],['shield',L('Lebih hati-hati sama tawaran','Be extra careful with offers'),L('Penipu ngincar orang yang punya tabungan. Tanya orang yang kamu percaya sebelum mindahin uang banyak.','Scammers look for people with savings. Ask someone you trust before you move a large amount.')])}
 if(left<=0){const cut=-left||Math.ceil(inc*.05/U())*U();b.n=1;b.cut=cut;b.name=L('Seimbang','Balance');
  b.big=left<0?L(`Kurangi pengeluaran ${k(cut)} per bulan`,`Cut your spending by ${k(cut)} a month`):L(`Coba sisain ${k(cut)} per bulan dulu`,`Free up ${k(cut)} a month first`);
  b.why=left<0?L('Pengeluaran kamu lebih gede dari pemasukan. Beresin ini dulu sebelum nabung atau investasi.','You spend more than you earn. Fix this before you save or invest.'):L('Pemasukan kamu habis semua tiap bulan. Sisain dikit dulu, baru mulai nabung.','You spend everything you earn. Free up a little first, then start saving.');
  return acts(['cut',L('Kurangi 3 pengeluaran yang paling gampang','Cut the 3 costs you’d miss least'),L('Potongan kecil yang nggak kerasa lebih gampang diterusin.','Small cuts you barely notice are the ones you’ll keep.')],...(debt?[['talk',L('Cicilan berat? Minta keringanan sebelum jatuh tempo','Instalments too heavy? Ask for easier terms before the due date'),L('Sebelum telat, pemberi pinjaman biasanya lebih mau bantu.','Lenders are usually more willing to help before you miss a payment.')],['stop',L('Jangan ambil pinjol baru buat nutup yang lama','Don’t take new loans to pay off old ones'),L('Pinjaman baru nambah bunga dan biaya baru, jadi totalnya makin gede.','A new loan adds its own interest and fees, so the total grows.')]]:[['cal',L('Catat semua pengeluaran selama 7 hari','Write down everything you spend for 7 days'),L('Biasanya ketemu satu yang kamu lupa.','Most people find something they’d forgotten.')],['stop',L('Jangan tutup kekurangan pakai paylater atau pinjol','Don’t fill the gap with paylater or loan apps'),L('Bulan depan kamu harus bayar itu juga, jadi kurangnya makin gede.','Next month you’d have to pay that back too, so the gap gets bigger.')]]))}
 if(sav<exp){b.n=2;b.name=L('Cadangan','Backup');b.have=sav;b.goal=exp;b.m=M(exp-sav);
  b.big=L(`Sisihkan ${k(P)} per bulan buat dana jaga-jaga`,`Put ${k(P)} a month into a backup fund`);
  b.why=L('Punya simpanan buat hidup sebulan bikin kamu nggak perlu ngutang kalau ada apa-apa.','With one month of spending in the bank, a surprise bill doesn’t turn into debt.');
  return acts(['jar',L('Buka rekening tabungan terpisah','Open a separate savings account'),L('Duit yang nggak kelihatan tiap hari lebih aman dari godaan.','Money you don’t see every day is easier to leave alone.')],['cal',L(`Pindahin ${k(P)} tiap uang masuk`,`Move ${k(P)} there when your money comes in`),L('Kalau nabung di awal, kamu nggak bergantung sama sisa di akhir bulan.','If you save first, you don’t depend on what’s left at the end of the month.')],debt?['card',L('Cicilan minimum tetap dibayar','Keep paying the minimum on your debt'),L('Kalau telat, ada denda dan catatan kreditmu bisa jelek.','Missing it adds late fees and can hurt your credit record.')]:['shield',L('Pakai cuma kalau darurat','Use it only for emergencies'),L('Kalau kepakai buat hal lain, darurat berikutnya jadi utang.','If it goes on other things, the next emergency becomes a debt.')])}
 if(debt>0){const x=Math.min(debt,sav-exp),rest=debt-x;b.n=3;b.name=L('Lunasi utang','Clear debt');b.have=x;b.goal=debt;b.m=rest?M(rest):0;
  b.big=rest?L(`Bayar utang ${k(P)} per bulan sampai lunas`,`Pay ${k(P)} a month towards your debt`):L(`Lunasi utang ${k(debt)} sekarang`,`Pay off your ${k(debt)} debt now`);
  b.why=(x?L(`Kamu bisa pakai ${k(x)} dari tabungan dan masih punya simpanan buat sebulan. `,`You can use ${k(x)} from savings and still keep one month of backup. `):'')+L('Bunga utang ini biasanya lebih gede dari hasil tabungan atau investasi. Hitungan bulannya belum termasuk bunga.','The interest on this debt is usually higher than what you’d earn by saving or investing. The number of months shown doesn’t include interest.');
  return acts(x?['jar',L(`Pakai ${k(x)} dari tabungan buat bayar utang`,`Use ${k(x)} from savings to pay debt`),L('Bunga tabungan kecil. Bunga utang ini jauh lebih gede.','Savings earn a little. This debt usually costs much more.')]:0,rest?rest/P>120?['talk',L('Minta keringanan ke pemberi pinjaman','Ask your lender for easier terms'),L('Tanya soal bunga lebih rendah atau cicilan lebih kecil. Lebih cepat lebih baik.','Ask about lower interest or smaller payments. The sooner, the better.')]:['card',L('Lunasi dulu yang bunganya paling gede','Pay off the debt with the highest interest first'),L('Yang itu tumbuhnya paling cepat, jadi paling hemat kalau dilunasi duluan.','That one grows fastest, so clearing it first saves you the most.')]:['cal',L(`Habis itu, tabung ${k(P)} tiap uang masuk`,`Then save ${k(P)} each time your money comes in`),L('Kamu udah terbiasa bayar segitu. Sekarang bayar buat diri sendiri.','You’re already used to paying this much. Now pay yourself.')],rest?['cal',L('Bayar minimum utang lain tepat waktu','Pay the minimum on your other debts on time'),L('Kalau telat, ada denda dan catatan kreditmu bisa jelek.','Missing it adds late fees and can hurt your credit record.')]:['talk',L('Tanya dulu ada biaya pelunasan cepat nggak','Ask whether there’s a fee for paying early'),L('Kadang biayanya lebih gede dari bunga yang dihemat.','Sometimes the fee is bigger than the interest you’d save.')])}
 const full=exp*mult;
 if(sav<full){b.n=4;b.name=L('Dana darurat','Safety fund');b.have=sav;b.goal=full;b.m=M(full-sav);
  b.big=L(`Sisihkan ${k(P)} per bulan buat dana darurat`,`Put ${k(P)} a month into your safety fund`);
  b.why=L(`Targetnya ${mult} bulan pengeluaran, jadi kamu aman kalau kehilangan kerja atau sakit.`,`The goal is ${mult} months of spending, enough to cope with losing a job or getting sick.`);
  return acts(['cal',L(`Pasang transfer otomatis ${k(P)} tiap bulan`,`Set an automatic ${k(P)} transfer each month`),L('Kalau otomatis, kamu nggak perlu ingat atau mikir ulang.','When it’s automatic, you don’t have to remember or decide again.')],['jar',L('Simpan di tabungan bank, jangan di saham atau kripto','Keep it in bank savings, not stocks or crypto'),L('Kamu bisa butuh besok, dan harga saham atau kripto bisa lagi turun.','You might need it tomorrow, and stocks or crypto could be down that day.')],['shield',L('Cek BPJS Kesehatan keluarga masih aktif','Make sure your family’s BPJS Kesehatan (state health insurance) is active'),local()?L('Satu tagihan rumah sakit bisa ngabisin semua dana ini.','One hospital bill can wipe out the whole fund.'):L('Sakit bisa mahal, dan kamu mungkin nggak bisa kerja dulu.','Being ill can be expensive, and you may not be able to work for a while.')])}
 b.n=5;b.name=L('Masa depan','Future');
 b.big=L(`Pakai ${k(P)} per bulan buat tujuan kamu`,`Put ${k(P)} a month towards your goal`);
 b.why=L('Utang mahal beres dan dana darurat cukup. Sekarang duitnya bisa buat tujuan yang lebih jauh.','You have no expensive debt and a full safety fund. Now your money can work towards something bigger.');
 return acts(['flag',L('Pilih satu tujuan di bawah','Pick a goal'),L('Tujuan nentuin berapa lama duitnya bisa nunggu, dan risiko yang masuk akal.','The goal decides how long the money can wait, and how much risk makes sense.')],['jar',L('Mulai kecil dari produk yang kamu ngerti','Start small with something you understand'),L('Kalau kamu nggak bisa jelasin untungnya dari mana, susah tahu kapan ada yang salah.','If you can’t explain how it makes money, you won’t notice when something is wrong.')],['shield',L('Cek izinnya ke OJK, pengawas keuangan resmi, sebelum setor','Check the licence with OJK, Indonesia’s financial regulator, before paying in'),L('Izin nggak menjamin untung. Tapi tanpa izin, susah ada yang bisa bantu.','A licence doesn’t promise profit. But without one, it’s hard for anyone to help you.')]);
}

/* the picture of every question, from draw.js */
const PIC={
 q1:()=>nabuDraw.income(L('Seseorang naruh koin di tumpukan koin yang kamu pegang.','Someone puts a coin on the pile of coins in your hand.')),
 q2:()=>nabuDraw.spend(L('Kamu keluarin duit buat beras, telur, mi instan, sayur, dan tagihan HP.','You’re putting down money for rice, eggs, instant noodles, vegetables and a phone bill.')),
 q3:()=>nabuDraw.savings(L('Kamu megang dompet yang ada uangnya.','You’re holding a wallet with cash in it.')),
 q4:()=>nabuDraw.debt(L('Kamu megang kartu kredit. Di sebelahnya ada HP dengan aplikasi pinjaman.','You’re holding a credit card. Next to it is a phone with a loan app.')),
 q5:()=>nabuDraw.family(L('Kamu makan malam bareng orang tuamu.','You’re having dinner at the table with your parents.')),
 g1:()=>nabuDraw.goal(L('Kamu megang rumah kecil. Di sebelahnya ada koper dan topi wisuda.','You’re holding a small house. Next to it are a suitcase and a graduation cap.')),
 g2:()=>nabuDraw.cost(L('Kamu megang label harga di sebelah rumah.','You’re holding a price tag next to a house.')),
 g3:()=>nabuDraw.years(L('Kamu lagi balik halaman kalender.','You’re turning the page of a calendar.')),
 g4:()=>nabuDraw.month(L('Kamu masukin koin ke stoples.','You’re putting a coin in a jar.')),
 g6:()=>nabuDraw.lose(L('Kamu megang tumpukan koin yang berkurang. Di sebelahnya ada rumah.','You’re holding a pile of coins, and some are missing. Next to it is a house.')),
 scam:()=>nabuDraw.scam(L('Kamu megang HP yang ada tanda peringatannya.','You’re holding a phone that shows a warning sign.'))};
/* question g5: 10 coins, and a month later 7 of them. What is gone stays as a dotted line */
const FALL=(a,b)=>nabuDraw.fall(L('Kamu punya 10 koin. Sebulan kemudian tinggal 7.','You have 10 coins. A month later, 7 are left.'),[a,b]);

// approximate units per US dollar: used only to suggest button amounts and rounding, never to convert
const FX=Object.fromEntries('AED3.7 AFN70 ALL90 AMD385 AOA915 ARS1400 AUD1.5 AWG1.8 AZN1.7 BAM1.7 BBD2 BDT120 BHD.38 BIF2950 BMD1 BND1.3 BOB6.9 BRL5.5 BSD1 BTN87 BWP13.5 BYN3.2 BZD2 CAD1.4 CDF2800 CHF.8 CLP950 CNY7.2 COP4100 CRC505 CUP120 CVE95 CZK21 DJF178 DKK6.5 DOP60 DZD130 EGP50 ERN15 ETB140 EUR.9 FJD2.2 FKP.75 GBP.75 GEL2.7 GHS11 GIP.75 GMD70 GNF8600 GTQ7.7 GYD209 HKD7.8 HNL26 HTG131 HUF345 IDR16000 ILS3.5 INR87 IQD1310 IRR600000 ISK125 JMD160 JOD.71 JPY150 KES129 KGS87 KHR4000 KMF420 KPW900 KRW1400 KWD.31 KYD.83 KZT520 LAK21600 LBP89500 LKR300 LRD190 LSL17.5 LYD5.4 MAD9 MDL17 MGA4450 MKD53 MMK2100 MNT3500 MOP8 MRU40 MUR45 MVR15 MWK1730 MXN18.5 MYR4.2 MZN64 NAD17.5 NGN1500 NIO37 NOK10 NPR139 NZD1.7 OMR.38 PAB1 PEN3.6 PGK4.2 PHP57 PKR282 PLN3.7 PYG7400 QAR3.6 RON4.4 RSD100 RUB80 RWF1440 SAR3.7 SBD8.3 SCR14 SDG600 SEK9.5 SGD1.3 SHP.75 SLE23 SOS571 SRD38 SSP4500 STN21 SYP110 SZL17.5 THB32 TJS9.5 TMT3.5 TND2.9 TOP2.4 TRY42 TTD6.8 TWD31 TZS2500 UAH41 UGX3600 USD1 UYU40 UZS12500 VES250 VND26000 VUV119 WST2.7 XAF565 XCD2.7 XCG1.8 XOF565 XPF103 YER240 ZAR17.5 ZMW23 ZWG27'.split(' ').map(c=>[c.slice(0,3),+c.slice(3)]));
const USED={EUR:'AT BE BG HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES',USD:'US EC SV PR TL',XOF:'BJ BF CI GW ML NE SN TG',XAF:'CM CF TD CG GQ GA',XCD:'AG DM GD KN LC VC',XPF:'PF NC WF',XCG:'CW SX',CHF:'CH LI',AUD:'AU KI NR TV',NZD:'NZ CK NU',DKK:'DK GL FO',ILS:'IL PS',MAD:'MA EH',NOK:'NO'};
const TOPC=['IDR','TWD','USD','SGD','MYR','EUR','JPY','AUD'],RICH=' USD EUR GBP CHF AUD CAD NZD SGD HKD JPY KRW TWD NOK SEK DKK ISK ILS AED SAR QAR KWD BHD OMR MOP BND BMD KYD ';
const lands=c=>(USED[c]||c.slice(0,2)).split(' '),flag=c=>c==='XOF'||c==='XAF'||c==='XCD'?'<svg class="fl" viewBox="0 0 28 21" aria-hidden="true"><path d="M0 0h28v21H0z" fill="#174a86"/><g fill="none" stroke="#fff" stroke-width="1.400"><circle cx="14" cy="10.500" r="7"/><ellipse cx="14" cy="10.500" rx="3.200" ry="7"/><path d="M7 10.500h14"/></g></svg>':`<img class="fl" src="https://cdn.jsdelivr.net/npm/flag-icons@7.9.0/flags/4x3/${c==='EUR'?'eu':lands(c)[0].toLowerCase()}.svg" alt="" width="28" height="21" loading="lazy">`;
const dn=(t,c)=>{try{return new Intl.DisplayNames([zh()?'zh-Hant':en?'en':'id'],{type:t}).of(c)||c}catch(e){return c}};
const sym=()=>{const o={IDR:'Rp',MYR:'RM',ZAR:'R'}[S.cy];if(o)return o;let q=S.cy;try{q=new Intl.NumberFormat('en-US',{style:'currency',currency:S.cy}).formatToParts(0).find(p=>p.type==='currency').value}catch(e){}return/^[A-Z]{3}$/.test(q)?q+' ':q};
const mo=v=>sym()+short(v),rn=v=>{const e=10**Math.max(0,Math.floor(Math.log10(Math.max(Math.abs(v),1)))-2);return Math.round(v/e)*e},mr=v=>mo(rn(v)),local=()=>S.cy==='IDR',U=()=>local()?1e4:Math.max(1,10**Math.floor(Math.log10(FX[S.cy])));
const nice=v=>{if(v<=0)return 0;const e=10**Math.floor(Math.log10(v)),m=v/e;return Math.max(1,Math.round([1,1.5,2,2.5,3,4,5,6,8,10].reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a)*e))};
/* Rough typical monthly take-home pay in US dollars, based on ILO average earnings (latest year per country) with local statistics or estimates where missing. */
const TYP=Object.fromEntries('AED1500 AFN130 ALL470 AMD340 AOA110 ARS690 AUD3200 AWG1500 AZN370 BAM850 BBD1100 BDT110 BHD1100 BIF43 BMD4500 BND1100 BOB400 BRL520 BSD2100 BTN270 BWP410 BYN510 BZD600 CAD2900 CDF120 CHF5800 CLP870 CNY700 COP420 CRC1000 CUP40 CVE280 CZK1900 DJF460 DKK4900 DOP410 DZD300 EGP150 ERN100 ETB82 EUR2300 FJD520 FKP2200 GBP3000 GEL280 GHS180 GIP2300 GMD90 GNF150 GTQ430 GYD560 HKD2300 HNL370 HTG130 HUF1100 IDR214 ILS2600 INR220 IQD450 IRR200 ISK4400 JMD280 JOD440 JPY1700 KES120 KGS280 KHR250 KMF200 KPW50 KRW2100 KWD1000 KYD3000 KZT570 LAK150 LBP400 LKR160 LRD120 LSL120 LYD300 MAD430 MDL430 MGA60 MKD560 MMK100 MNT480 MOP2000 MRU150 MUR590 MVR800 MWK49 MXN470 MYR650 MZN180 NAD460 NGN70 NIO330 NOK4500 NPR140 NZD2700 OMR1200 PAB790 PEN480 PGK350 PHP290 PKR81 PLN1600 PYG360 QAR1500 RON1500 RSD1300 RUB850 RWF45 SAR1200 SBD350 SCR900 SDG240 SEK3300 SGD3100 SHP700 SLE70 SOS100 SRD300 SSP50 STN200 SYP100 SZL540 THB430 TJS120 TMT350 TND210 TOP560 TRY850 TTD730 TWD1300 TZS180 UAH390 UGX140 USD4200 UYU1000 UZS300 VES150 VND300 VUV360 WST500 XAF230 XCD700 XCG1700 XOF200 XPF1800 YER130 ZAR410 ZMW140 ZWG250'.split(' ').map(c=>[c.slice(0,3),+c.slice(3)])),pay=()=>TYP[S.cy]*FX[S.cy];
const PAY={IDR:[1e6,2e6,3e6,5e6,8e6,15e6],TWD:[8e3,15e3,3e4,4e4,6e4,9e4],USD:[500,1000,2500,4000,6000,9000],SGD:[500,1000,2500,4000,6000,9000],MYR:[500,1000,2000,3000,5000,8000]};
const r5=(v,f)=>{if(v<=0)return 0;const e=10**Math.floor(Math.log10(v)+1e-9)/2;return Math.max(1,(f?Math.floor(v/e+1e-9):Math.round(v/e))*e)};
const GT=[[1,3,6,12],[2,5,10,20],[10,20,40,80],[3,6,10,15],[24,60,120,200],[2,5,10,20],[1,3,6,12]];
const chipsFor=k=>{if(k==='years')return CH[k];if(k==='inc')return PAY[S.cy]||[...new Set([.15,.35,.7,1,1.6,2.5].map(m=>r5(pay()*m)))];
 const inc=S.inc||pay(),exp=S.exp||inc*.7,left=inc-exp,m={exp:[.4,.6,.8,1].map(x=>x*inc),sav:[0,.5,2,6].map(x=>x*exp),debt:[0,.3,1,3].map(x=>x*inc),target:GT[S.goal].map(x=>x*(!S.goal?exp:S.goal===2||S.goal===4?Math.max(inc,pay()):inc)),monthly:left>0?[.25,.5,1].map(x=>x*left):[.03,.05,.1,.15].map(x=>x*inc)}[k];
 const o=m.map(v=>r5(v,k==='monthly'));if(k==='monthly'&&left>0)o.push(share(left));return[...new Set(o)].sort((a,b)=>a-b)};
// outside Indonesia, swap Indonesian institutions for general wording
const HJ=()=>/^(MYR|BND|SAR|AED|QAR|KWD|BHD|OMR|JOD|EGP|MAD|TND|DZD|TRY|PKR|BDT|AFN|IRR|IQD|LBP|LYD|SYP|YER|SDG|SOS|DJF|MVR|UZS|TMT|TJS|KGS|KZT|AZN|GMD|GNF|MRU|KMF|XOF|NGN)$/.test(S.cy);
const loc=t=>local()?t:t.replace(' (SBN)','').replace('your family’s BPJS Kesehatan (state health insurance) is active','your family has health cover').replace('BPJS Kesehatan keluarga masih aktif','asuransi kesehatan keluarga masih aktif').replace('BPJS Kesehatan（印尼全民健保）有效','健康保險有效').replace('Haji atau umrah',HJ()?'Haji atau umrah':'Liburan').replace('Pilgrimage',HJ()?'Pilgrimage':'A trip').replace(zh()?/印尼金融主管機關 OJK ?/:en?'OJK, Indonesia’s financial regulator,':'OJK, pengawas keuangan resmi,',zh()&&S.cy==='TWD'?'金管會':zh()?'金融主管機關':en?'your financial regulator':'pengawas keuangan di negaramu');
const MF=['target','start','monthly'];
const G=[['Dana darurat','Emergency fund'],['Sekolah anak','Education'],['Rumah','Buying a home'],['Haji atau umrah','Pilgrimage'],['Pensiun','Retirement'],['Usaha','Business'],['Lainnya','Something else']];
const T=[['Tarik duitnya sebelum makin rugi','Take it out before I lose more'],['Deg-degan, tapi tunggu dulu','Worry, but wait'],['Santai, tunggu aja','Stay calm and wait']];
const C=[['Langsung keganggu','It would hurt right away'],['Keganggu dikit','It would be a bit harder'],['Nggak ngaruh','It wouldn’t change much']];
// name, minimum risk level (4 = always beyond the limit), mean %, volatility, what, gain, danger
const A=[
[['Tabungan bank','Bank savings'],1,.5,0,['Biaya admin bank bisa lebih besar dari bunganya.','Bank fees can be bigger than the interest you get.']],
[['Deposito','Time deposit'],1,2.2,.3,['Banyak deposito diperpanjang otomatis. Catat tanggalnya, biar duitmu nggak kekunci lagi.','Many time deposits renew automatically. Note the date, or your money gets locked again.']],
[['Reksa dana pasar uang','Money market fund'],2,3.5,1,['Duitnya nggak langsung masuk pas kamu tarik. Bisa butuh beberapa hari.','When you take money out, it doesn’t arrive right away. It can take a few days.']],
[['Obligasi pemerintah (SBN)','Government bond (SBN)'],2,5,1,['Duitmu dipinjam bertahun-tahun. Pakai duit yang memang belum kamu butuhin.','Your money is lent out for years. Only use money you don’t need soon.']],
[['Emas','Gold'],3,6,16,['Harga beli dan harga jual emas beda. Kalau langsung dijual lagi, biasanya kamu rugi.','Shops sell gold for more than they buy it back. If you sell right away, you usually lose money.']],
[['Reksa dana saham','Stock fund'],3,8,20,['Kalau turunnya jauh, baliknya bisa butuh bertahun-tahun.','After a big fall, it can take years to recover.']],
[['Kripto','Crypto'],4,8,70,['Banyak koin dan aplikasi palsu. Kalau salah kirim, biasanya duitnya nggak bisa ditarik lagi.','Fake coins and apps are common. If you send coins to the wrong place, you usually can’t get them back.']]];
const x=p=>en?tz(loc(p[1])):loc(p[0]),yrs=()=>Math.min(40,Math.max(1,S.years||1));
function level(){
 const y=yrs(),p=plan(),n=p.n===3&&!p.m?4:p.n,hz=y<=1?1:y<5?2:3;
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
/* amounts for examples. p: about a day's pay or less, round. d, m: a meal, and its price now and later */
const eg=()=>{const o={IDR:[['nasi goreng','fried rice'],15e3,2e4],TWD:[['nasi kotak','a lunch box'],80,100],SGD:[['nasi ayam','chicken rice'],4,5],MYR:[['nasi lemak','nasi lemak'],8,10]}[S.cy];if(o)return{p:100*U(),d:o[0],m:[o[1],o[2]]};
 const v=(TYP[S.cy]||500)*(FX[S.cy]||1)/228,e=10**Math.floor(Math.log10(v)),a=Math.max(5,(v/e<2.2?1:v/e<7?5:10)*e);return{p:100*U(),d:['makan siang','lunch'],m:[a,a*1.2]}};
const short=n=>zh()&&n>=1e6?(n>=1e12?num1(n/1e12)+'兆':n>=1e8?num1(n/1e8)+'億':num(n/1e4)+'萬'):n>=1e12?num1(n/1e12)+L(' triliun',' trillion'):n>=1e9?num1(n/1e9)+L(' miliar',' billion'):n>=1e6?num1(n/1e6)+L(' juta',' million'):num(n);
function num1(n){return n.toLocaleString(en?'en-US':'id-ID',{maximumFractionDigits:n<10?2:n<100?1:0})}
let R=null,Y=0;

const F=[
[1,'Mereka janji pasti untung, atau untung gede dalam waktu singkat?','Do they promise guaranteed profit, or big profit fast?'],
[1,'Mereka minta OTP (kode yang dikirim ke HP), PIN, atau password?','Do they ask for an OTP (the code sent to your phone), PIN or password?'],
[1,'Kamu harus bayar dulu biar dapat hadiah, pinjaman, atau kerja?','Do you have to pay first to get a prize, loan or job?'],
[1,'Kamu disuruh install file APK atau buka link yang nggak jelas?','Do they want you to install an APK file or open a strange link?'],
[1,'Kamu diminta transfer ke rekening pribadi?','Do they want a transfer to a personal bank account?'],
[1,'Kamu dapat bonus kalau ngajak orang lain ikut setor uang?','Do you get a bonus for bringing in others who also pay?'],
[1,'Izinnya nggak jelas, atau katanya “masih diproses”?','Is their licence unclear, or “still being processed”?'],
[0,'Kamu dibikin buru-buru, atau disuruh jangan bilang siapa-siapa?','Are they rushing you, or telling you to keep it secret?'],
[0,'Orangnya nggak kamu kenal, atau ngaku bank, polisi, atau keluarga pakai nomor baru?','Is it a stranger, or someone claiming to be a bank, police or family on a new number?']];
let wy='',wp='',aiOn=false,cur='home';
const QS=['q1','q2','q3','q4','q5'],GS=['g1','g2','g3','g4','g5','g6'],SS=F.map((f,i)=>i?'s'+(i+1):'scam');
const KEYS={q1:'inc',q2:'exp',q3:'sav',q4:'debt',q5:'dep',g1:'goal',g2:'target',g3:'years',g4:'monthly',g5:'tol',g6:'cap'},J=1e6;
const CH={inc:[3*J,5*J,10*J,20*J],exp:[2*J,4*J,7*J,15*J],sav:[0,2*J,10*J,50*J],debt:[0,2*J,10*J,30*J],target:[10*J,50*J,100*J,500*J],years:[1,3,5,10],monthly:[3e5,5e5,J,3*J]};
const done=q=>q.every(p=>S.a[KEYS[p]]),flow=p=>[QS,GS,SS].find(f=>f.includes(p)),go=h=>{location.hash=h;route()},
/* where someone stopped: the question they were on, or the first one without an answer */
rest=f=>{const i=f.indexOf(S.ls),a=p=>S.a[KEYS[p]];return i>=0&&f.slice(0,i).every(a)?S.ls:f.find(p=>!a(p))||f[0]};let shown=0,grw=false;
function route(){
 if(location.hash.startsWith('#keep=')&&incoming())return;
 let h=location.hash.slice(1)||'home',f=flow(h);
 if(done(QS)){const l=S.inc-S.exp;if(S.base!==l){S.base=l;if(S.a.monthly)S.monthly=share(l);save()}}
 const tr2=h==='try'||h==='start';if((h==='plan'||h==='check'||h==='in'||h==='keep'||tr2)&&!done(QS))h=rest(QS);else if(tr2&&!done(GS))h=rest(GS);if(done(QS)&&(tr2||GS.includes(h)||h==='cut')){const p1=plan(),n1=p1.n===1||!!p1.dd;grw=n1&&h!=='cut';if(n1)h='cut';else if(h==='cut')h='plan'}if(h==='cut'&&!done(QS))h=rest(QS);if(h==='ask'&&!aiOn)h='home';
 f=flow(h);if(!f&&!['home','plan','in','keep','cut','try','start','check','verdict','report','ask'].includes(h))h='home';
 if(h==='scam'&&cur!=='s2'&&cur!=='scam'){S.sc={};S.sp=0;save()}
 if((f===QS||f===GS)&&S.ls!==h){S.ls=h;save()}
 const v=f?'quiz':h,moved=cur!==h;cur=h;document.body.dataset.view=v;
 document.querySelectorAll('main [data-view]').forEach(e=>e.hidden=e.dataset.view!==v);
 document.querySelectorAll('nav a').forEach(a=>'#'+a.getAttribute('href').split('#')[1]==='#'+(h==='verdict'||SS.includes(h)?'report':h==='start'?'try':h==='check'||h==='cut'||h==='in'||h==='keep'?'plan':h)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(f)panel();if(v==='verdict'){S.sp=0;save();verdict()}if(v==='report'){const i=S.sp?F.findIndex((q,i)=>!S.sc[i]):-1;$('ckon').hidden=i<1;if(i>0)$('ckon').href='#'+SS[i]}if(v==='plan'||v==='home'||v==='try'||v==='start')draw();if(v==='cut')cuts();if(v==='in'){if(moved){iq='';ir=null}inn()}if(v==='keep')keep();if(done(QS)&&!S.at){S.at=Date.now();save();if(!/Firefox/.test(navigator.userAgent))navigator.storage?.persist?.().catch(()=>{})}if(v==='plan'||v==='check')globalThis.nabuCheck?.(v==='check'&&moved);
 if(moved){sel=0;document.body.classList.remove('still');shown=performance.now();scrollTo(0,0);const t=f?document.querySelector(`[data-p="${f===SS?'scam':h}"]`):document.querySelector(`main [data-view="${v}"]`),i=f&&f!==SS&&t.querySelector('input:not([id=other])');if(i&&!TRL&&matchMedia('(pointer:fine)').matches)i.focus();else t?.querySelector('h2')?.focus({preventScroll:true})}
}
function label(k,v){return k==='years'?L(`${v} tahun`,`${v} year${v>1?'s':''}`):v?mo(v):k==='debt'?L('Nggak ada','None'):L('Belum ada','Nothing yet')}
