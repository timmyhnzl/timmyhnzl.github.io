/* Language picker: three languages, all written by us. Switching keeps the page and the answers. */
(()=>{
const N=globalThis.nabuApp,{$}=N,cur=()=>N.lang;
const list=()=>{$('ll').innerHTML=[['en','English'],['id','Bahasa Indonesia'],['zh','繁體中文']].map(o=>`<button type="button" data-c="${o[0]}" aria-pressed="${o[0]===cur()}"><b>${o[0].toUpperCase()}</b><span>${o[1]}</span></button>`).join('')};
$('lang').onclick=()=>{list();$('ld').showModal()};
$('lx').onclick=()=>$('ld').close();$('ld').onclick=e=>{if(e.target===$('ld'))$('ld').close()};
$('ll').onclick=e=>{const c=e.target.closest('button')?.dataset.c;if(!c)return;$('ld').close();if(c!==cur())N.setLang(c)};
})();
