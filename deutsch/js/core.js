/* CORE – small helpers every trainer uses.
   All files are plain <script>s that share one global scope (so the page also works when
   opened straight from disk), which is why later files can call everything defined here.
*/
const storeKey='deutsch-practice-a11-2026-v1';
const byId=id=>document.getElementById(id);
/* umlauts typed the long way round count as umlauts: a¨ / ¨a (the dead key, then the letter) and å (⌥ a on a Mac) → ä */
const UML={A:'Ä',a:'ä',O:'Ö',o:'ö',U:'Ü',u:'ü'};
function deUml(s){return String(s).replace(/([AaOoUu])\u00A8|\u00A8([AaOoUu])/g,(m,a,b)=>UML[a||b]).replace(/å/g,'ä').replace(/Å/g,'Ä');}
function norm(s,mode=0,keepCase=false){let t=deUml(s).trim().normalize('NFKC');if(!keepCase)t=t.toLocaleLowerCase('de');t=t.replace(/[“”„‘’]/g,"'");if(mode===1)t=t.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/Ä/g,'Ae').replace(/Ö/g,'Oe').replace(/Ü/g,'Ue');t=t.replace(/ß/g,mode===2?'s':'ss').normalize('NFD').replace(/[̀-ͯ]/g,'');return t.replace(/[.,!?;:()\/\-]/g,' ').replace(/\s+/g,' ').trim();}
function speakBrowser(text,onEnd){if(!('speechSynthesis' in window)){toast('Your browser does not support text-to-speech.');return;}const synth=window.speechSynthesis;const go=()=>{const u=new SpeechSynthesisUtterance(text);u.lang='de-DE';u.rate=.85;if(onEnd)u.onend=onEnd;const v=synth.getVoices();u.voice=v.find(x=>x.lang.replace('_','-').toLowerCase()==='de-de')||v.find(x=>x.lang.toLowerCase().startsWith('de'))||null;synth.speak(u);};synth.cancel();setTimeout(go,80);}
if('speechSynthesis' in window)window.speechSynthesis.getVoices();
let ttsAudio=null,ttsSeq=0;
/* speak(text, onEnd): onEnd runs when it has finished – unless something else was spoken meanwhile */
function speak(text,onEnd){const my=++ttsSeq;if('speechSynthesis' in window)window.speechSynthesis.cancel();if(ttsAudio){ttsAudio.pause();ttsAudio=null;}let failed=false,ended=false;const done=onEnd?()=>{if(ended||my!==ttsSeq)return;ended=true;onEnd();}:null;const fallback=()=>{if(failed)return;failed=true;speakBrowser(text,done);};const a=new Audio('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=de&q='+encodeURIComponent(text));ttsAudio=a;a.addEventListener('error',fallback,{once:true});if(done)a.addEventListener('ended',done,{once:true});const pr=a.play();if(pr&&pr.catch)pr.catch(fallback);}
let toastTimeout=null;
function toast(msg){const e=byId('toast');e.textContent=msg;e.classList.add('on');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>e.classList.remove('on'),2400);}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const lc=s=>s.toLocaleLowerCase('de');
/* after "Next": if the new question is hidden (under the sticky tab bar or below the screen), scroll it back into view */
function showTop(el){if(!el||!el.offsetParent)return;const nav=byId('navWrap'),top=nav?nav.getBoundingClientRect().bottom:0,r=el.getBoundingClientRect();if(r.top<top+8||r.bottom>innerHeight)window.scrollBy(0,r.top-top-16);}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
/* ä ö ü ß buttons under the German answer boxes: they type into the box (data-for), or the box you were last writing in */
let lastIn=null;
document.addEventListener('focusin',e=>{const t=e.target;if(t&&t.matches&&t.matches('input:not([type]),input[type="text"]'))lastIn=t;});
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('[data-ins]'))e.preventDefault();});   // keep the cursor where it was
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ins]');if(!b)return;const bar=b.closest('.umbar'),el=bar&&bar.dataset.for?byId(bar.dataset.for):lastIn;if(!el||el.disabled)return;
  const ch=e.shiftKey&&b.dataset.ins!=='ß'?b.dataset.ins.toUpperCase():b.dataset.ins,a=el.selectionStart??el.value.length,z=el.selectionEnd??a;
  el.value=el.value.slice(0,a)+ch+el.value.slice(z);el.focus();el.setSelectionRange(a+ch.length,a+ch.length);el.dispatchEvent(new Event('input',{bubbles:true}));});
/* PICTURES (data/pictures.js): picFor(german) → {p, art, many, neg} or null.
   ein / einen / den + noun use the noun's picture, kein … crosses it out, a plural shows the singular's picture twice. */
const PIC_BODY={},PIC_PL={};
if(typeof PICS!=='undefined'){Object.keys(PICS).forEach(k=>{const m=k.match(/^(der|die|das) (.+)$/);if(m&&!PIC_BODY[m[2]])PIC_BODY[m[2]]={p:PICS[k],art:m[1]};});
  if(typeof PLURALS!=='undefined')PLURALS.forEach(([sg,pl])=>{const m=sg.match(/^(?:der|die|das) (.+)$/);if(m)PIC_PL[pl]=m[1];});
  if(typeof G_SING!=='undefined')Object.entries(G_SING).forEach(([pl,sg])=>{if(!PIC_PL[pl])PIC_PL[pl]=sg;});}
function picFor(de){if(typeof PICS==='undefined')return null;de=String(de||'').trim();
  if(PICS[de])return {p:PICS[de],art:(de.match(/^(der|die|das) /)||[])[1]||''};
  const m=de.match(/^(?:(der|die|das|den|ein|eine|einen|kein|keine|keinen) )?(\p{Lu}[\p{L}-]*)$/u);if(!m)return null;
  const art=m[1]||'',w=m[2],b=PIC_BODY[w],s=PIC_PL[w]&&PIC_BODY[PIC_PL[w]],neg=/^kein/.test(art);
  if(s&&(!b||(['die','keine',''].includes(art)&&b.art!=='die')))return {p:s.p,art:'die',many:true,neg};   // a plural: die Stühle, keine Stühle
  if(b)return {p:b.p,art:/^d/.test(art)&&art!=='den'?art:b.art,neg};
  return null;}
/* the picture as a tile. o.tint: colour it by its article (only once the article is no secret) · o.many: show it as a plural · o.cls: extra class */
function picHTML(de,o={}){const r=de&&typeof de==='object'?de:picFor(de);if(!r)return '';const many=o.many??r.many,tint=o.tint?(o.art||r.art):'';
  const g=/\.(png|jpe?g|gif|webp|svg|avif)$/i.test(r.p)?`<img class="picg" src="${esc(r.p)}" alt="">`:`<span class="picg">${esc(r.p)}</span>`;
  return `<span class="pic${many?' many':''}${r.neg?' no':''}${tint?' '+tint:''}${o.cls?' '+o.cls:''}" aria-hidden="true">${many?g+g:g}${r.neg?'<span class="picno">🚫</span>':''}</span>`;}
/* colour the tile in a slot once the article is known */
function picTint(slot,art){const t=slot&&slot.querySelector('.pic');if(!t||!art)return;t.classList.remove('der','die','das');t.classList.add(art);}
/* singular → plural as two tiles (👥 Plural and 🎯 Heute, after the answer) */
function picPlural(art,sg,pl){const a=picHTML(art+' '+sg,{tint:true}),b=picHTML('die '+pl,{tint:true});return a&&b?a+'<span class="parrow">→</span>'+b:a||b;}
