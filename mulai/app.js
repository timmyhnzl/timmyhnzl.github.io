{
const $=i=>document.getElementById(i),KEY='mulai-v1',EX={inc:0,exp:0,sav:0,debt:0};
let now=null,scene=null,en=true,S={...EX,dep:false,a:{},sc:{},q:'',co:'',flags:[],goal:1,target:50000000,years:5,start:0,monthly:800000,tol:1,cap:1,as:2,rates:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
if(S.ex||!S.a)Object.assign(S,EX,{a:{},ex:false});if(!S.sc)S.sc={};en=S.lang!=='id';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const L=(a,b)=>en?b:a,num=n=>Math.round(n).toLocaleString(en?'en-US':'id-ID'),rp=n=>'Rp'+num(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const tr=[...document.querySelectorAll('[data-id]')];tr.forEach(e=>e.dataset.en=e.innerHTML);
const figure='<svg viewBox="0 0 70 100" aria-hidden="true"><path d="M27 62 20 98M39 62l9 17-5 19" stroke="#174a86" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M22 34q12-9 23 0l-2 32H23z" fill="#fff"/><path d="M36 30q6 1 9 4l-2 32h-7z" fill="#e5dccb"/><path d="M42 38 57 23" stroke="#a8643c" stroke-width="7" stroke-linecap="round"/><path d="M25 39l-7 18" stroke="#a8643c" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="18" r="11" fill="#b9744a"/><path d="M22 17Q22 4 35 5q11 1 11 11-10 1-15-4-2 6-9 5z" fill="#35101a"/><circle cx="60" cy="15" r="9" fill="#e89a00"/><circle cx="60" cy="15" r="5.500" fill="#ffe08a"/></svg>';

function plan(){
 const {inc,exp,sav,debt}=S,left=inc-exp,mult=S.dep?6:3,sh=S.sh??80,P=Math.max(0,Math.round(left*sh/100/1e4)*1e4)||Math.max(0,left),fun=Math.max(0,left-P),b={left,P,fun,why:''},M=g=>Math.max(1,Math.ceil(g/P)),k=v=>'Rp'+short(v);
 const acts=(...a)=>{b.acts=a.filter(Boolean);b.todo=b.acts.map(o=>o[1]);return b};
 if(left<=0){const cut=-left||Math.ceil(inc*.05/1e4)*1e4;b.n=1;b.cut=cut;b.name=L('Seimbang','Balance');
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
const x=p=>p[en?1:0],yrs=()=>Math.min(40,Math.max(1,S.years||1));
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
let R=null,tower=null,Y=0,V=[0,0,0,0];
function year(m){Y=Math.max(0,Math.min(R.M,m));const p=R.pts;let i=p.findIndex(a=>a[0]>=Y);if(i<1)i=1;const a=p[i-1],b=p[i],u=(Y-a[0])/(b[0]-a[0]),at=k=>a[k]+(b[k]-a[k])*u;V=[at(4),at(1),at(2),at(3)];
 $('out').innerHTML=[L('Disetor','Put in'),L('Buruk','Bad'),L('Tengah','Middle'),L('Bagus','Good')].map((n,k)=>`<div><span>${n}</span><b>Rp${short(V[k])}</b></div>`).join('');
 const t=Math.round(Y/12*10)/10;$('yl').textContent=L('Tahun ke-','Year ')+t.toLocaleString(en?'en-US':'id-ID');$('yr').value=Y/R.M*100;$('yr').setAttribute('aria-valuetext',$('yl').textContent)}
function chart(){
 if(!R)return;const s=$('sim'),w=s.clientWidth||320,H=270,p=R.pts,top=Math.max(...p.map(a=>Math.max(a[3],a[4])),S.target<=Math.max(p.at(-1)[3],p.at(-1)[4])*1.6?S.target:0,1)*1.1;
 const X=i=>6+(w-12)*i/R.M,Y=v=>H-26-(H-40)*v/top,line=k=>p.map(a=>X(a[0]).toFixed(1)+' '+Y(a[k]).toFixed(1)).join('L');
 const back=[...p].reverse().map(a=>X(a[0]).toFixed(1)+' '+Y(a[1]).toFixed(1)).join('L');
 s.setAttribute('viewBox',`0 0 ${w} ${H}`);
 const tx='font-size="13" font-weight="600" fill="var(--ink)"',ty=Y(S.target);
 s.innerHTML=`<path d="M${line(3)}L${back}Z" fill="var(--sun)"/><path d="M${line(4)}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="3 5" fill="none"/><path d="M${line(2)}" stroke="var(--red)" stroke-width="4" fill="none" stroke-linejoin="round"/>${S.target&&S.target<=top?`<path d="M6 ${ty}H${w-6}" stroke="#2f7de0" stroke-width="2"/><text x="8" y="${ty>24?ty-7:ty+17}" ${tx}>${L('Target','Target')} ${short(S.target)}</text>`:''}<path d="M6 ${H-26}H${w-6}" stroke="var(--line)"/><text x="6" y="${H-7}" ${tx}>${L('Sekarang','Now')}</text><text x="${w-6}" y="${H-7}" text-anchor="end" ${tx}>${yrs()} ${L('tahun','years')}</text>`;
}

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
 document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(f)panel();if(v==='verdict')verdict();if(v==='plan'||v==='home'||v==='try')draw();
 if(moved){document.body.classList.remove('still');shown=performance.now();scrollTo(0,0);const t=f?document.querySelector(`[data-p="${f===SS?'scam':h}"]`):document.querySelector(`main [data-view="${v}"]`),i=f&&f!==SS&&t.querySelector('input:not([id=other])');if(i&&matchMedia('(pointer:fine)').matches)i.focus();else t?.querySelector('h2')?.focus({preventScroll:true})}
}
function label(k,v){return k==='years'?L(`${v} tahun`,`${v} year${v>1?'s':''}`):v?'Rp'+short(v):k==='debt'?L('Nggak ada','None'):L('Belum ada','Nothing yet')}
function panel(){
 const f=flow(cur),i=f.indexOf(cur),k=KEYS[cur],id=f===SS?'scam':cur;
 document.querySelectorAll('[data-p]').forEach(e=>e.hidden=e.dataset.p!==id);
 $('trk').firstChild.style.width=(i+1)/f.length*100+'%';$('trk').setAttribute('aria-valuemax',f.length);$('trk').setAttribute('aria-valuenow',i+1);$('trk').setAttribute('aria-label',L(`Pertanyaan ${i+1} dari ${f.length}`,`Question ${i+1} of ${f.length}`));
 $('err').textContent='';$('art').innerHTML=ART[QA[cur]||'scam'];
 if(f===SS){$('sq').textContent=en?F[i][2]:F[i][1];$('sa').innerHTML=[['y',L('Iya','Yes')],['n',L('Nggak','No')],['u',L('Nggak yakin','Not sure')]].map(o=>`<button type="button" data-s="${o[0]}" aria-pressed="${S.sc[i]===o[0]}">${o[1]}</button>`).join('')}
 const c=document.querySelector(`[data-chips="${k}"]`);
 if(c){let v=CH[k];if(k==='monthly'){const l=Math.floor((S.inc-S.exp)/1e5)*1e5;if(l>0&&!v.includes(l))v=[l,...v.filter(x=>x<l)].slice(0,4)}
  c.innerHTML=v.map(x=>`<button type="button" data-n="${x}" aria-pressed="${!!S.a[k]&&S[k]===x}">${label(k,x)}</button>`).join('');$(k).value=S.a[k]?(k==='years'?S[k]:num(S[k])):''}
 const o=document.querySelector(`[data-pick="${k}"]`);
 if(o){const list=k==='dep'?[[L('Iya','Yes'),true],[L('Nggak','No'),false]]:(k==='goal'?G:k==='tol'?T:C).map((x_,j)=>[x(x_),j]);
  o.innerHTML=list.map(a=>`<button type="button" data-o="${a[1]}" aria-pressed="${!!S.a[k]&&S[k]===a[1]}">${a[0]}</button>`).join('');if(k==='goal')o.className='ch two'}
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
function draw(){
 const p=done(QS)?plan():{n:0},N=L(['Seimbang','Cadangan','Lunasi utang','Dana darurat','Masa depan'],['Balance','Backup','Clear debt','Safety fund','Future']);
 $('stairs').innerHTML=N.map((x,i)=>`<div class="st ${i+1<p.n?'done':i+1===p.n?'now':''}">${i+1===(p.n||1)?figure:''}<b style="min-height:${70+i*34}px">${x}<span>${i+1<p.n?L('Selesai','Done'):i+1===p.n?L('Di sini','You’re here'):''}</span></b></div>`).join('');
 const lab=p.big||L('Tangga dengan lima langkah','A staircase with five steps');$('stairs').setAttribute('aria-label',lab);$('scene').setAttribute('aria-label',lab);
 now={n:p.n||1,N,done:L('Selesai','Done'),here:p.n?L('Di sini','You’re here'):'',hello:p.n?'':L('Hai, aku Nabu! Yuk, naik bareng.','Hi, I’m Nabu! Let’s climb together.')};scene?.(now);
 $('begin').textContent=p.n||done(QS)?L('Lihat rencanaku','See my plan'):Object.keys(S.a).length?L('Lanjutin','Continue'):L('Mulai','Start');
 $('toGoal').textContent=L('Lihat duitnya bisa jadi berapa','See what it could become');
 if(p.n)suggest(p);
 if(done(GS))goals();
}
function suggest(p){
 const k=v=>'Rp'+short(v),pc=v=>Math.max(v>0?7:0,Math.min(100,v/Math.max(S.inc,S.exp,1)*100)),J=(n,v,c,c2,on)=>`<div${on?' class="pick"':''}><div class="jar" style="--h:${pc(v)}%;--c:${c};--c2:${c2}"><i></i></div><b>${k(v)}</b><span>${n}</span></div>`;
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
 $('go').disabled=false;year(R.M);tower?.();
const gr=(1+m/100)**(1/12),gm=gr**R.M,an=Math.abs(gr-1)<1e-9?R.M:(gm-1)/(gr-1),need=Math.max(0,Math.ceil((S.target-S.start*gm)/an/1e4)*1e4),ty=L(`${yrs()} tahun`,`${yrs()} year${yrs()>1?'s':''}`);
 $('tip').innerHTML=a[3]>=15?L(`Kalau lagi jelek, hasilnya cuma Rp${short(e[1])}.`,`In a bad case, you’d have Rp${short(e[1])}.`)+`<small>${L(`Padahal kamu setor Rp${short(R.paid)}. Jangan diandalkan buat duit yang ada tanggal pakainya.`,`You’d have put in Rp${short(R.paid)}. Don’t count on this for money you need by a set date.`)}</small>`:(need>S.monthly?L(`Biar sampai Rp${short(S.target)} dalam ${ty}, nabung sekitar Rp${short(need)} per bulan.`,`To reach Rp${short(S.target)} in ${ty}, save about Rp${short(need)} a month.`):L(`Rp${short(S.monthly)} per bulan kira-kira cukup buat sampai Rp${short(S.target)}.`,`Rp${short(S.monthly)} a month is roughly enough to reach Rp${short(S.target)}.`))+`<small>${need>S.monthly?L(`Sekarang Rp${short(S.monthly)}. Kalau keberatan, tambah tahunnya atau kecilin targetnya.`,`You’re at Rp${short(S.monthly)}. If that’s too much, allow more years or lower the target.`):L('Kalau hasilnya sesuai perkiraan rata-rata. Nggak dijamin.','If returns match the assumed average. Not guaranteed.')}</small>`;
 const mt=(n,q,c)=>`<div class="mt"><span>${n}</span><span>${P(q)}</span><div class="t"><i style="width:${q*100}%;background:${c}"></i></div></div>`;
 $('hit').innerHTML=mt(L(`Peluang sampai Rp${short(S.target)} `,`Chance of reaching Rp${short(S.target)} `),R.hit,'#2f8f4e')+mt(L('Peluang rugi ','Chance of losing money '),R.loss,'#c02c40');
 $('infl').innerHTML='<b>'+L('Kalau harga barang naik?','What about rising prices?')+'</b> '+L(`Kalau naik 3% per tahun, hasil “Tengah” rasanya kayak Rp${short(e[2]/1.03**yrs())} sekarang.`,`If prices rise 3% a year, the “Middle” result feels like Rp${short(e[2]/1.03**yrs())} today.`);
 for(const i of['sim','tow'])$(i).setAttribute('aria-label',$('hit').textContent);chart();
}
function verdict(){
 const e=Object.entries(S.sc),stop=e.some(([i,v])=>v==='y'&&F[i][0]),wait=e.some(([,v])=>v!=='n')||e.length<F.length;
 $('vv').className='band '+(stop?'':wait?'wait':'ok');
 $('vt').textContent=stop?L('Berhenti. Jangan kirim uang.','Stop. Don’t send money.'):wait?L('Hati-hati. Tahan dulu.','Careful. Wait first.'):L('Belum kelihatan tanda bahaya','No warning signs so far');
 $('vd').textContent=stop?L('Ini ciri-ciri penipuan. Jangan kasih data apa pun, terus tanya ke OJK dan orang yang kamu percaya.','This is a strong sign of a scam. Share no details, then ask OJK and someone you trust.'):wait?L('Jangan bayar dulu. Hubungi pihak aslinya lewat nomor resmi yang kamu cari sendiri.','Don’t pay yet. Contact the real company or person on an official number you find yourself.'):L('Bukan berarti aman, ya. Tetap cek izinnya sebelum bayar.','That doesn’t prove it’s safe. Still check the licence before paying.');
}
function lang(){
 document.documentElement.lang=en?'en':'id';$('lang').textContent=en?'Indonesia':'English';
 tr.forEach(e=>e.innerHTML=en?e.dataset.en:e.dataset.id);
 draw();if(flow(cur))panel();verdict();
}
$('lang').onclick=()=>{en=!en;S.lang=en?'en':'id';save();lang()};
for(const k of['inc','exp','sav','debt','target','monthly','start'])$(k).addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,13);S[k]=+d||0;if(d)S.a[k]=1;else delete S.a[k];e.target.value=d?num(+d):'';save();if(k==='start')goals();else $('err').textContent=''});
$('years').addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,2);e.target.value=d;S.years=+d;if(d)S.a.years=1;else delete S.a.years;save();$('err').textContent=''});
$('rate').addEventListener('input',e=>{const v=parseFloat(e.target.value.replace(',','.'));if(v>=-20&&v<=30)S.rates[S.as]=v;else delete S.rates[S.as];save();goals()});
$('rate').onblur=()=>goals();
$('as').onclick=e=>{const b=e.target.closest('button');if(b){S.as=+b.dataset.v;save();goals();tower?.('play')}};
$('sh').oninput=e=>{S.sh=+e.target.value;save();document.body.classList.add('still');draw()};
$('risky').onclick=()=>{risky=!risky;goals()};
$('wipe').onclick=()=>{Object.assign(S,EX,{dep:false,a:{},other:'',start:0});$('other').value='';save();draw()};
$('other').value=S.other||'';$('other').oninput=e=>{S.other=e.target.value;save()};
$('co').value=S.co;$('co').oninput=e=>{S.co=e.target.value;save()};
async function copy(b,t){let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){ok=false}b.textContent=ok?L('Tersalin','Copied'):L('Gagal menyalin','Couldn’t copy');setTimeout(()=>b.innerHTML=en?b.dataset.en:b.dataset.id,1800)}
$('copyPlan').onclick=e=>{const p=plan();copy(e.currentTarget,['Nabu: '+p.big,p.why,...p.todo.map(x=>'- '+x)].filter(Boolean).join('\n'))};
$('copyOjk').onclick=e=>copy(e.currentTarget,`Halo OJK, saya ingin memastikan apakah ${S.co.trim()||'(nama perusahaan)'} terdaftar dan berizin. Saya mendapat tawaran dari mereka. Terima kasih.`);
const ro=new ResizeObserver(()=>chart());ro.observe($('sim'));
addEventListener('hashchange',route);lang();cur='';route();
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function kit(cv){ // shared 3D helpers: renderer, lights, shapes, character
 const T=window.THREE,R3=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
 R3.setPixelRatio(Math.min(devicePixelRatio||1,2));R3.outputEncoding=T.sRGBEncoding;R3.shadowMap.enabled=true;R3.shadowMap.type=T.PCFSoftShadowMap;
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.1,80),root=new T.Group();sc.add(root);sc.add(new T.HemisphereLight(0xffffff,0xffc9a0,.75));
 const sun=new T.DirectionalLight(0xfff3dc,.7);sun.position.set(-4,8,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-4});sun.shadow.radius=4;sc.add(sun);
 const mat=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.5,...o});
 const mesh=(g,m,p,to=root,s)=>{const o=new T.Mesh(g,typeof m==='number'?mat(m):m);o.position.set(...p);if(s)o.scale.set(...s);o.castShadow=o.receiveShadow=true;to.add(o);return o};
 const ball=new T.SphereGeometry(1,28,20),tube=new T.CylinderGeometry(1,1,1,28),coinG=new T.CylinderGeometry(.17,.17,.055,30),coinM=mat(0xffb000,{roughness:.3,metalness:.2}),coin=(p,to)=>mesh(coinG,coinM,p,to);
 const eye=(x,y,z,to,k=1)=>{mesh(ball,0x2b1016,[x,y,z],to,[.034*k,.048*k,.02]);mesh(ball,0xffffff,[x+.012*k,y+.018*k,z+.018],to,[.011*k,.013*k,.008])};

 function person(){const me=new T.Group(),skin=0xb9744a,hair=0x24131a,navy=0x174a86;root.add(me);
  for(const s of[-1,1]){mesh(tube,navy,[s*.085,.3,0],me,[.07,.5,.075]);mesh(ball,0xffffff,[s*.085,.045,.045],me,[.075,.05,.13])}
  mesh(new T.CylinderGeometry(.2,.16,.42,28),0xffffff,[0,.74,0],me,[1,1,.72]);mesh(ball,0xffffff,[0,.94,0],me,[.215,.085,.15]);mesh(ball,navy,[0,.55,0],me,[.162,.07,.118]);
  mesh(tube,skin,[0,1.03,0],me,[.06,.12,.06]);mesh(ball,skin,[0,1.2,0],me,[.155,.18,.155]);
  mesh(ball,hair,[0,1.27,-.03],me,[.168,.135,.16]);mesh(ball,hair,[-.05,1.345,.05],me,[.11,.05,.1]);
  for(const s of[-1,1]){mesh(ball,0x24131a,[s*.055,1.2,.147],me,[.015,.02,.01]);mesh(ball,skin,[s*.155,1.19,0],me,[.025,.04,.03])}
  const sm=mesh(new T.TorusGeometry(.04,.008,8,16,Math.PI),0x7c2b1e,[0,1.145,.145],me);sm.rotation.z=Math.PI;
  const arm=s=>{const g=new T.Group();g.position.set(s*.2,.93,0);mesh(tube,0xffffff,[0,-.08,0],g,[.062,.17,.062]);mesh(tube,skin,[0,-.24,0],g,[.042,.22,.042]);mesh(ball,skin,[0,-.36,0],g,[.052,.055,.052]);me.add(g);return g},la=arm(-1),ra=arm(1);la.rotation.z=-.22;ra.rotation.z=2.5;
  const held=coin([0,-.53,0],ra);held.rotation.x=Math.PI/2;return{me,la,ra,held}}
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
const TIPS=()=>[
 [L('Hai, aku Nabu! Yuk, atur biar pemasukan lebih gede dari pengeluaran.','Hi, I’m Nabu! Make sure more money comes in than goes out.'),L('Seimbang: pemasukan lebih gede dari pengeluaran.','Balance: more comes in than goes out.')],
 [L('Hai, aku Nabu! Yuk, isi celengan buat jaga-jaga sebulan dulu.','Hi, I’m Nabu! Let’s fill the piggy bank with one month first.'),L('Cadangan: simpan duit buat hidup sebulan.','Backup: save one month of spending.')],
 [L('Hai, aku Nabu! Yuk, beresin utang yang bunganya gede.','Hi, I’m Nabu! Time to shake off expensive debt.'),L('Lunasi utang: mulai dari yang bunganya paling gede.','Clear debt: start with the highest interest.')],
 [L('Hai, aku Nabu! Dikit lagi, kita tambah dana daruratnya.','Hi, I’m Nabu! Nearly there, let’s grow the safety fund.'),L('Dana darurat: cukup buat hidup 3 sampai 6 bulan.','Safety fund: 3 to 6 months of spending.')],
 [L('Hore, sampai atas! Sekarang duitnya mau buat apa?','Hooray, the top! Now choose your goal.'),L('Masa depan: nabung dan investasi buat tujuan kamu.','Future: save and invest for your goals.')]];
function welcome3d(){
 const cv=$('scene'),k=kit(cv),{T,root,mesh,mat,ball,tube,coin}=k,say=$('say');$('stairs').hidden=true;cv.hidden=say.hidden=false;
 const COL=['#7d1022','#93152a','#aa1f34','#c02c40','#d43c4e'],top=i=>.95+i*.48,X=i=>(i-2)*1.04;
 // ground, hills, clouds
 mesh(tube,0xfff1c9,[0,-.13,0],root,[3.35,.26,1.75]);mesh(tube,0xe8a920,[0,-.36,0],root,[3.1,.24,1.55]);
 const cloud=(x,y,z,s)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);for(const[a,b,c]of[[0,0,.34],[-.33,-.07,.25],[.35,-.05,.27],[.1,.16,.26]])mesh(ball,0xffffff,[a,b,0],g,[c,c*.85,c*.7]).castShadow=false;root.add(g);return g},clouds=[cloud(.35,4.35,-1.2,.8),cloud(-2.6,2.55,-1.4,.55)];
 const steps=[0,1,2,3,4].map(i=>{const g=new T.Group();g.position.x=X(i);root.add(g);const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*top(i));const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;tx.anisotropy=4;
  const side=mat(COL[i]),b=mesh(new T.BoxGeometry(1.02,top(i),1.5),[side,side,side,side,mat(0xffffff,{map:tx,roughness:.7}),side],[0,top(i)/2,0],g);b.userData.i=i;
  const cap=mesh(new T.BoxGeometry(1.06,.12,1.6),mat(new T.Color(COL[i]).lerp(new T.Color('#ffffff'),.5)),[0,top(i),0],g);cap.userData.i=i;
  const pile=new T.Group();for(let n=0;n<3;n++)coin([-.3+.03*(n%2),top(i)+.09+n*.06,.5],pile);g.add(pile);return{g,c,tx,pile,b,cap,hit:-9}});
 const home=new T.Group();home.position.set(.02,top(4)+.05,-.42);steps[4].g.add(home);mesh(new T.BoxGeometry(.6,.48,.46),0xffffff,[0,.24,0],home);const roof=mesh(new T.ConeGeometry(.52,.36,4),0x174a86,[0,.66,0],home);roof.rotation.y=Math.PI/4;mesh(new T.BoxGeometry(.15,.28,.03),0x8a4b2a,[0,.14,.24],home);
 const hero=k.person(),pig=k.pig();pig.visible=false;
 const conf=[...Array(46)].map((_,i)=>{const m=mesh(new T.BoxGeometry(.09,.09,.02),mat(['#ffffff','#d92f6b','#1e63bd','#0b7f73','#ff7a1a'][i%5]),[0,-9,0]);m.castShadow=false;return{m,v:[0,0,0],t:9}});
 let cur=null,at=0,from=0,to=0,t0=-9,jump=-9,landed=true,first=true,yaw=0,want=0,drag=null,tip=-1;
 const talk=()=>{say.textContent=tip<0?(cur?.hello||TIPS()[to][0]):TIPS()[tip][1]};
 const burst=()=>{if(still)return;conf.forEach(c=>{c.m.position.set(X(to),top(to)+1.1,.3);c.v=[(Math.random()-.5)*3.4,2+Math.random()*2.6,(Math.random()-.3)*2];c.t=0})};
 scene=s=>{cur=s;steps.forEach((o,i)=>{const st=i+1<s.n?2:i+1===s.n?1:0,g=o.c.getContext('2d'),w=256;g.fillStyle=COL[i];g.fillRect(0,0,w,o.c.height);g.fillStyle='#fff';g.textAlign='center';let fs=48;const ws=s.N[i].split(' '),f=()=>g.font=`800 ${fs}px "Plus Jakarta Sans",system-ui,sans-serif`;f();while(Math.max(...ws.map(x=>g.measureText(x).width))>w-20){fs--;f()}
   ws.forEach((x,n)=>g.fillText(x,w/2,78+n*50));if(st){g.font='600 38px "Plus Jakarta Sans",system-ui,sans-serif';g.fillText(st===1?s.here:s.done,w/2,86+ws.length*50,w-16)}o.tx.needsUpdate=true;o.pile.visible=st===2});
  if(s.n-1!==to){from=at;to=s.n-1;t0=k.now();landed=false;tip=-1;if(still)at=to}talk();k.kick()};
 k.loop(c=>{const n=Math.max(1,Math.abs(to-from)),u=still?1:Math.min(1,(c-t0)/(n*.5)),v=u*n,q0=Math.min(Math.floor(v),n-1),q=v-q0,dir=Math.sign(to-from),lerp=(a,b,w)=>a+(b-a)*w,e=q*q*(3-2*q),hop=u<1&&dir,m=still?0:c;
  const a=from+dir*q0,b=q0>=n-1?to:a+dir;at=hop?lerp(a,b,e):to;const ty=i=>.95+i*.48,jt=(c-jump)/.6,j=jt>=0&&jt<1?Math.sin(jt*Math.PI)*.5:0;
  if(!hop&&!landed){landed=true;steps[to].hit=c;}first=false;
  steps.forEach(o=>{const t=c-o.hit;o.g.scale.y=still||t>1?1:1-Math.exp(-t*5)*Math.cos(t*20)*.09});
  const me=hero.me,sp=jt>=0&&jt<1?jt*Math.PI*2:0;me.position.set(X(at)+.1,.06+(hop?lerp(ty(a),ty(b),e)+Math.sin(q*Math.PI)*.6:ty(to)*steps[to].g.scale.y)+j,.25);me.rotation.y=sp+(hop?dir*.6:.08+Math.sin(m*.8)*.15);me.rotation.z=hop||j?0:Math.sin(m*2.2)*.035;me.scale.y=hop||j?1.05:1+Math.sin(m*4.4)*.02;
  hero.ra.rotation.z=2.5+Math.sin(m*5)*.24;hero.la.rotation.z=-.22-(hop||j?1.3:0);hero.held.rotation.z=m*2;
  const px=X(at)-.95,low=at<.6;pig.position.set(low?X(0)-.92:px,(low?0:.06+ty(Math.max(0,Math.round(at-.95))))+Math.abs(Math.sin(m*3))*.07,low?.75:.38);pig.rotation.z=Math.sin(m*3)*.05;
  clouds.forEach((g,i)=>g.position.x=[.35,-2.6][i]+Math.sin(m*.35+i*2)*.28);
  conf.forEach(o=>{if(o.t<2.2){o.t+=.0167;o.v[1]-=.09;o.m.position.x+=o.v[0]*.0167;o.m.position.y+=o.v[1]*.0167;o.m.position.z+=o.v[2]*.0167;o.m.rotation.x+=.2;o.m.rotation.y+=.15}else o.m.position.y=-9});
  if(!drag)want*=.96;yaw+=(want-yaw)*.12;root.rotation.y=-.18+yaw+Math.sin(m*.45)*.05;return!still||!!drag});
 k.fit(a=>{const d=Math.max(5.2,6.75/a)/2/Math.tan(12*Math.PI/180)+.8;k.cam.position.set(0,2.15+d*.14,d);k.cam.lookAt(0,2.1,0)});
 const ray=new T.Raycaster();
 const cheer=()=>{tip=-1;jump=k.now();burst();talk();k.kick()};say.onclick=cheer;
 cv.onpointerdown=e=>{drag={x:e.clientX,y:want,m:0};cv.setPointerCapture(e.pointerId);k.kick()};
 cv.onpointermove=e=>{if(drag){const d=e.clientX-drag.x;drag.m=Math.max(drag.m,Math.abs(d));want=Math.max(-.6,Math.min(.6,drag.y+d/220))}};
 cv.onpointerup=cv.onpointercancel=e=>{if(drag&&drag.m<7&&e.type==='pointerup'){const b=cv.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},k.cam);
   const o=ray.intersectObjects([hero.me,...steps.flatMap(s=>[s.b,s.cap])],true)[0]?.object;if(o?.userData.i>=0){tip=o.userData.i;steps[tip].hit=k.now();talk()}else cheer()}drag=null;k.kick()};
 cv.addEventListener('webglcontextlost',()=>{scene=null;cv.hidden=say.hidden=true;$('stairs').hidden=false});
 scene(now);document.fonts?.ready.then(()=>scene?.(now));
}
function towers3d(){
 const cv=$('tow'),k=kit(cv),{T,root,mesh,mat,tube}=k,N=26,H=3.5,COLS=[0xb9bcc4,0xb5562b,0xffb000,0x2f8f4e];let line=false,W=5,playing=false,shown=[0,0,0,0],top=1,seen=false;
 const floor=mesh(tube,0xffffff,[0,-.1,0],root),t=H/N,mx=new T.Matrix4(),q=new T.Quaternion(),stacks=COLS.map(c=>{const g=new T.CylinderGeometry(1,1,1,36),s=new T.InstancedMesh(g,mat(c,{roughness:.32,metalness:.15}),N+1);s.castShadow=s.receiveShadow=true;s.frustumCulled=false;root.add(s);return s});
 const bar=mesh(new T.BoxGeometry(1,.035,.035),mat(0x174a86),[0,0,0]);bar.castShadow=false;
 const rider=k.person();rider.me.scale.setScalar(.62);const pig=k.pig();pig.visible=false;
 const cx=i=>((i+.5)/4-.5)*W;
 tower=cmd=>{if(!R)return;top=Math.max(...R.pts.map(a=>Math.max(a[3],a[4])),1);if(S.target&&S.target<=top*1.6)top=Math.max(top,S.target);
  $('unit').textContent=L(`1 keping koin penuh = sekitar Rp${short(top/N)}. “Buruk” dan “Bagus” itu batas 10% hasil paling jelek dan paling bagus dari simulasi.`,`1 full coin = about Rp${short(top/N)}. “Bad” and “Good” mark the lowest and highest 10% of the simulated results.`);
  $('flat').textContent=line?L('Lihat menara 3D','See 3D towers'):L('Lihat grafik garis','See line chart');
  if(cmd==='play'&&!still&&!line){year(0);playing=true}else if(cmd!=='seek')playing=false;k.kick()};
 k.loop((c,dt)=>{
  if(!R)return false;
  if(!seen&&!still){seen=true;year(0);playing=true}
  if(playing){year(Y+R.M*dt/4.5);if(Y>=R.M)playing=false}
  let busy=playing;const rad=Math.min(.55,W/4*.36);
  stacks.forEach((s,i)=>{const goal=V[i]/top*N;shown[i]+=(goal-shown[i])*(still?1:Math.min(1,dt*12));if(Math.abs(goal-shown[i])>.01)busy=true;const v=Math.min(N,shown[i]);
   for(let n=0;n<=N;n++){const f=Math.max(0,Math.min(1,v-n)),w=Math.sin(n*2.3+i)*.022;mx.compose(new T.Vector3(cx(i)+w,(n+f/2)*t,w),q,new T.Vector3(f?rad:.0001,Math.max(.0001,f*t*.9),f?rad:.0001));s.setMatrixAt(n,mx)}s.instanceMatrix.needsUpdate=true});
  const m=still?0:c,y=i=>Math.min(N,shown[i])*t;rider.me.position.set(cx(2),y(2)+Math.abs(Math.sin(m*(playing?9:2.4)))*(playing?.1:.03),.05);rider.me.rotation.y=Math.sin(m)*.25;rider.ra.rotation.z=2.5+Math.sin(m*5)*.25;rider.held.rotation.z=m*2;
  pig.position.set(cx(0),y(0)+Math.abs(Math.sin(m*2))*.03,.02);pig.rotation.y=.1+Math.sin(m*.9)*.2;
  const on=S.target&&S.target<=top;bar.visible=!!on;$('tl').hidden=!on||line;if(on){const by=S.target/top*H;bar.position.set(0,by,-.62);bar.scale.x=W;const p=new T.Vector3(W/2,by,-.62).project(k.cam);$('tl').style.top=(1-p.y)/2*cv.clientHeight+'px';$('tl').textContent='Target '+short(S.target)}
  return!still&&!line||busy});
 k.fit(a=>{const vh=4.95,d=vh/2/Math.tan(12*Math.PI/180);W=vh*a;k.cam.position.set(0,2.02+d*.12,d);k.cam.lookAt(0,2.02,0);k.cam.updateMatrixWorld();floor.scale.set(W*.48,.16,.95)});
 const mode=()=>{cv.hidden=line;$('sim').style.display=line?'block':'none';$('yr').disabled=line;$('go').hidden=$('yr').hidden=$('yl').hidden=line;if(line&&R){year(R.M);$('tl').hidden=true}tower();chart()};
 $('go').onclick=()=>tower('play');$('yr').oninput=e=>{playing=false;year(e.target.value/100*R.M);tower('seek')};$('flat').onclick=()=>{line=!line;mode()};
 cv.addEventListener('webglcontextlost',()=>{line=true;mode();$('ctl').hidden=true;tower=null});
 $('ctl').hidden=false;mode();
}
function start3d(){if(!window.THREE)return;try{welcome3d()}catch(e){scene=null;$('scene').hidden=$('say').hidden=true;$('stairs').hidden=false}
 try{towers3d()}catch(e){tower=null;$('tow').hidden=$('ctl').hidden=$('tl').hidden=true;$('sim').style.display='block'}}
{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=start3d;document.body.append(s)}
}
