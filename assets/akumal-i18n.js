/* Clean, isolated language renderer for the Cenote, Turtles & Beach Club landing.
   Translation data is supplied separately by language.js; this file only renders it. */
(()=>{
"use strict";
const LANGS=["es","en","pt","fr","ru","pl","ko","de"];
const DATA=window.__TC_AKUMAL_TRANSLATIONS__;
if(!DATA){console.error("Akumal i18n: translation data was not loaded.");return;}
const KEY="tc-language";
let observer=null;
const getLanguage=()=>{
 /* localStorage is the source of truth: duplicate host-only/domain cookies can
    leave an older tc-language value ahead of the newly selected language. */
 let saved=null;
 try{saved=localStorage.getItem(KEY)}catch(e){}
 if(LANGS.includes(saved))return saved;
 const cookies=document.cookie.split(";").map(x=>x.trim()).filter(x=>x.startsWith(KEY+"="));
 for(const item of cookies){
  try{const value=decodeURIComponent(item.slice(KEY.length+1));if(LANGS.includes(value))return value;}catch(e){}
 }
 return "es";
};
const saveLanguage=lang=>{
 if(!LANGS.includes(lang))return;
 try{localStorage.setItem(KEY,lang)}catch(e){}
 document.cookie=KEY+"="+encodeURIComponent(lang)+"; Path=/; Domain=.traveler-club.com; Max-Age=31536000; SameSite=Lax; Secure";
};
const dictionaryFor=lang=>Object.assign({},DATA.D[lang]||{},DATA.EXTRA[lang]||{},DATA.CATALOG[lang]||{},DATA.TOUR_PAGE[lang]||{},DATA.AKUMAL_VISIBLE_PATCH[lang]||{});
const normalize=s=>(s||"").replace(/\u00a0/g," ").replace(/\s+/g," ").trim();
const escapeRegExp=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function translateText(raw,dict,keys){
 if(!raw)return raw;
 const trimmed=normalize(raw);
 if(Object.prototype.hasOwnProperty.call(dict,trimmed))return raw.replace(raw.trim(),dict[trimmed]);
 let out=raw;
 for(const key of keys){
  if(key.length<8||!/[\s:¿?¡!.,;()]/.test(key))continue;
  if(!out.includes(key))continue;
  out=out.replace(new RegExp(escapeRegExp(key),"g"),dict[key]);
 }
 return out;
}
function apply(){
 if(observer)observer.disconnect();
 const lang=getLanguage(),dict=dictionaryFor(lang);
 const keys=Object.keys(dict).filter(k=>typeof dict[k]==="string"&&dict[k]!==k).sort((a,b)=>b.length-a.length);
 /* Reuse the exact phrase lookup that translates the working booking-information section,
    now across headings, paragraphs, inline labels, links, buttons and hero badges. */
 const selector="h1,h2,h3,h4,p,li,summary,span,a,button,small,strong,em,label";
 const candidates=Array.from(document.body.querySelectorAll(selector)).filter(el=>
  !el.closest("[data-no-translate]") && !el.parentElement?.closest(selector)
 );
 for(const el of candidates){
  if(!Object.prototype.hasOwnProperty.call(el,"__tcAkumalOriginalHTML"))el.__tcAkumalOriginalHTML=el.innerHTML;
  el.innerHTML=el.__tcAkumalOriginalHTML;
  el.removeAttribute("data-tc-akumal-block-translated");
 }
 for(const el of candidates){
  const original=normalize(el.textContent||"");
  const translated=lang==="es"?original:translateText(original,dict,keys);
  if(translated!==original){el.textContent=translated;el.setAttribute("data-tc-akumal-block-translated","1");}
 }
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let node;const unmatched=[];
 while((node=walker.nextNode())){
  const parent=node.parentElement;
  if(!parent||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|OPTION)$/i.test(parent.tagName))continue;
  if(parent.closest("[data-no-translate],[data-tc-akumal-block-translated]"))continue;
  if(!Object.prototype.hasOwnProperty.call(node,"__tcAkumalOriginal"))node.__tcAkumalOriginal=node.nodeValue;
  const original=node.__tcAkumalOriginal;
  const translated=lang==="es"?original:translateText(original,dict,keys);
  node.nodeValue=translated;
  if(lang!=="es"&&normalize(translated)===normalize(original)&&/[áéíóúñ¿¡]/i.test(original))unmatched.push(normalize(original));
 }
 document.documentElement.lang=lang;
 const meta=DATA.AKUMAL_META[lang]||DATA.AKUMAL_META.es;
 document.title=meta.title;
 const description=document.querySelector('meta[name="description"]');if(description)description.content=meta.description;
 const ogTitle=document.querySelector('meta[property="og:title"]');if(ogTitle)ogTitle.content=meta.ogTitle;
 const ogDescription=document.querySelector('meta[property="og:description"]');if(ogDescription)ogDescription.content=meta.ogDescription;
 const locales={es:"es_MX",en:"en_US",pt:"pt_BR",fr:"fr_FR",ru:"ru_RU",pl:"pl_PL",ko:"ko_KR",de:"de_DE"};
 const ogLocale=document.querySelector('meta[property="og:locale"]');if(ogLocale)ogLocale.content=locales[lang]||"es_MX";
 document.querySelectorAll("[data-i18n-alt]").forEach(el=>{const key=el.getAttribute("data-i18n-alt");el.alt=lang==="es"?key:((DATA.AKUMAL_ALT[lang]||{})[key]||key);});
 const select=document.getElementById("tcLanguageSelect");
 if(select&&select.value!==lang)select.value=lang;
 const label=select&&select.closest("label");
 if(label)label.setAttribute("aria-label",dict["Idioma"]||"Idioma");
 if(select)select.setAttribute("aria-label",dict["Seleccionar idioma"]||dict["Idioma"]||"Idioma");
 window.dispatchEvent(new CustomEvent("tc:language-change",{detail:{language:lang}}));
 window.TC_AKUMAL_I18N_AUDIT={language:lang,untranslatedSpanish:[...new Set(unmatched)]};
 if(observer)observer.observe(document.documentElement,{childList:true,subtree:true});
}
function init(){
 const select=document.getElementById("tcLanguageSelect");
 if(select&&!select.dataset.tcAkumalBound){
  select.addEventListener("change",()=>{
   saveLanguage(select.value);
   apply();
  });
  select.dataset.tcAkumalBound="1";
 }
 apply();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
let scheduled=false;
observer=new MutationObserver(()=>{
 if(scheduled)return;
 scheduled=true;
 queueMicrotask(()=>{scheduled=false;apply()});
});
observer.observe(document.documentElement,{childList:true,subtree:true});
window.addEventListener("pageshow",init);
window.addEventListener("storage",event=>{if(event.key===KEY)apply()});
})();