/* Machote independiente para páginas individuales de tours.
   No carga language.js ni akumal-i18n.js. Un solo selector y una sola fuente de idioma. */
(()=>{"use strict";
const DATA=window.TC_TOUR_V2_DATA;
if(!DATA){console.error("Tour template v2: falta el diccionario independiente.");return;}
const LANGS=["es","en","pt","fr","ru","pl","ko","de"],KEY="tc-language";
const norm=s=>String(s||"").replace(/\u00a0/g," ").replace(/\s+/g," ").trim();
const dictFor=lang=>Object.assign({},DATA.TOUR_PAGE[lang]||{},DATA.AKUMAL_VISIBLE_PATCH[lang]||{});
const readLanguage=()=>{
 try{const v=localStorage.getItem(KEY);if(LANGS.includes(v))return v;}catch(_){}
 return "es";
};
const saveLanguage=lang=>{if(!LANGS.includes(lang))return;try{localStorage.setItem(KEY,lang);}catch(_){}};
const originals=new WeakMap();
function translateString(value,dict,keys){
 const normalized=norm(value);
 if(Object.prototype.hasOwnProperty.call(dict,normalized))return value.replace(value.trim(),dict[normalized]);
 let out=value;
 for(const key of keys){
  if(key.length<7||!out.includes(key))continue;
  out=out.split(key).join(dict[key]);
 }
 return out;
}
function applyLanguage(lang){
 if(!LANGS.includes(lang))lang="es";
 const dict=dictFor(lang);
 const keys=Object.keys(dict).filter(k=>typeof dict[k]==="string"&&dict[k]!==k).sort((a,b)=>b.length-a.length);
 document.documentElement.lang=lang;
 const titleData=DATA.AKUMAL_META[lang]||DATA.AKUMAL_META.es;
 if(titleData){
  document.title=titleData.title;
  const set=(selector,value)=>{const el=document.querySelector(selector);if(el&&value)el.content=value;};
  set('meta[name="description"]',titleData.description);
  set('meta[property="og:title"]',titleData.ogTitle);
  set('meta[property="og:description"]',titleData.ogDescription);
 }
 document.querySelectorAll("[data-i18n-alt]").forEach(el=>{
  const key=el.getAttribute("data-i18n-alt");
  el.alt=lang==="es"?key:((DATA.AKUMAL_ALT[lang]||{})[key]||key);
 });
 /* Text-only elements are translated as complete phrases; nested markup is preserved. */
 const selector="h1,h2,h3,h4,p,li,summary,span,a,button,small,strong,em,label";
 document.querySelectorAll(selector).forEach(el=>{
  if(el.closest("script,style,[data-no-translate]"))return;
  if(el.children.length===0){
   if(!originals.has(el))originals.set(el,el.textContent||"");
   const original=originals.get(el);
   el.textContent=lang==="es"?original:translateString(original,dict,keys);
  }
 });
 /* Translate remaining text nodes without replacing surrounding HTML or formatting. */
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let node;
 while((node=walker.nextNode())){
  const parent=node.parentElement;
  if(!parent||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|OPTION)$/i.test(parent.tagName)||parent.closest("[data-no-translate]"))continue;
  if(!originals.has(node))originals.set(node,node.nodeValue||"");
  const original=originals.get(node);
  node.nodeValue=lang==="es"?original:translateString(original,dict,keys);
 }
 const select=document.getElementById("tcLanguageSelect");
 if(select&&select.value!==lang)select.value=lang;
 window.TC_TOUR_TEMPLATE_V2_AUDIT={language:lang,dictionaryKeys:keys.length};
}
function init(){
 const select=document.getElementById("tcLanguageSelect");
 if(select&&!select.dataset.tcTourV2Bound){
  select.addEventListener("change",()=>{saveLanguage(select.value);applyLanguage(select.value);});
  select.dataset.tcTourV2Bound="1";
 }
 applyLanguage(readLanguage());
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
window.addEventListener("pageshow",()=>applyLanguage(readLanguage()));
window.addEventListener("storage",event=>{if(event.key===KEY)applyLanguage(readLanguage());});
})();