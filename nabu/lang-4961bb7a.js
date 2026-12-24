/* Language picker. English and Indonesian are written by us; every other language is Google Translate on top of the English page. */
(()=>{
const N=globalThis.nabuApp,{$,L}=N,TR=location.hostname.endsWith('.translate.goog'),now=TR?new URLSearchParams(location.search).get('_x_tr_tl')||'en':null,SITE='https://timothyhanzell.com/nabu/';
const TOP='zh-TW zh-CN ja ko ms th vi tl hi ar es fr de pt'.split(' '),ALL='af sq am ar hy as ay az bm eu be bn bho bs bg ca ceb ny zh-CN zh-TW co hr cs da dv doi nl eo et ee tl fi fr fy gl ka de el gn gu ht ha haw iw hi hmn hu is ig ilo ga it ja jw kn kk km rw gom ko kri ku ckb ky lo la lv ln lt lg lb mk mai mg ms ml mt mi mr mni-Mtei lus mn my ne no or om ps fa pl pt pa qu ro ru sm sa gd nso sr st sn sd si sk sl so es su sw sv tg ta tt te th ti ts tr tk ak uk ur ug uz vi cy xh yi yo zu'.split(' ');
const fix={iw:'he',jw:'jv',tl:'fil',no:'nb','zh-CN':'zh-Hans','zh-TW':'zh-Hant'},own={'zh-TW':'繁體中文','zh-CN':'简体中文',tl:'Filipino'};
const cap=s=>s&&s[0].toLocaleUpperCase()+s.slice(1),nm=(c,l)=>{try{return new Intl.DisplayNames([l],{type:'language',fallback:'none'}).of(fix[c]||c)}catch{return null}};
const data=ALL.map(c=>({c,e:(nm(c,'en')||c)+(c==='zh-TW'?' (Taiwan)':c==='zh-CN'?' (China)':''),o:own[c]||cap(nm(c,fix[c]||c))||nm(c,'en')||c})).filter(o=>o.e!==o.c);
const mine=[{c:'en',o:'English',e:'English'},{c:'id',o:'Bahasa Indonesia',e:'Indonesian'}],cur=()=>now||(N.en?'en':'id');
const row=o=>`<button type="button" translate="no" data-c="${o.c}" aria-pressed="${o.c===cur()}"><b>${o.c.slice(0,2).toUpperCase()}</b><span>${o.o}${o.o===o.e?'':`<small>${o.e}</small>`}</span></button>`;
function list(){const q=$('lq').value.trim().toLowerCase(),f=o=>(o.c+' '+o.e+' '+o.o).toLowerCase().includes(q),hit=[...mine,...data].filter(f);
 $('ll').innerHTML=q?hit.map(row).join('')||`<p>${L('Nggak ketemu.','Not found.')}</p>`:mine.map(row).join('')+`<p><b>${L('Diterjemahin Google','Translated by Google')}</b><br>${L('Bisa ada yang salah. Teks di halaman, termasuk angkamu, dikirim ke Google. Jawabanmu mulai dari awal lagi.','It can contain mistakes. The page’s text, including your amounts, is sent to Google. Your answers start fresh.')}</p>`+TOP.map(c=>row(data.find(o=>o.c===c))).join('')+`<p><b>${L('Semua bahasa','All languages')}</b></p>`+data.slice().sort((a,b)=>a.e.localeCompare(b.e)).map(row).join('')}
$('lang').onclick=()=>{$('lq').value='';$('lq').placeholder=L('Cari bahasa','Search languages');$('lq').setAttribute('aria-label',$('lq').placeholder);list();$('ld').showModal();$('ll').scrollTop=0};
$('lq').oninput=list;$('lx').onclick=()=>$('ld').close();$('ld').onclick=e=>{if(e.target===$('ld'))$('ld').close()};
$('ll').onclick=e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.c;$('ld').close();if(c===cur())return;
 if(!TR&&(c==='en'||c==='id')){N.setLang(c);return}
 const u=c==='en'||c==='id'?SITE+'?lang='+c:`https://timothyhanzell-com.translate.goog/nabu/?_x_tr_sl=en&_x_tr_tl=${c}&_x_tr_hl=${c}`;
 if(TR||location.hostname==='timothyhanzell.com')location.href=u;else window.open(u,'_blank','noopener')};
})();
