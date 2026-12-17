/* 🎨 DER · DIE · DAS trainer: the article rules, the quiz and the "wall" of nouns.
   Noun lists it uses: data/grammar.js.
*/
/* ===== der · die · das trainer ===== */
const ARTS=['der','die','das'];
const gNouns=(()=>{const seen=new Set(),out=[];vocabulary.forEach(c=>{if(c.cat==='places')return;const m=c.de.match(/^(der|die|das) (\p{Lu}(?:[\p{L}-]*\p{L})?)$/u);if(!m)return;const plural=G_PLURAL.has(c.de);const key=c.de+(plural?'/pl':'');if(seen.has(key))return;seen.add(key);const ok=new Set([m[1]]);c.deAlt.forEach(a=>{const x=a.match(/^(der|die|das) (.+)$/);if(x&&x[2]===m[2])ok.add(x[1]);});out.push({id:c.id,art:m[1],word:m[2],ok:[...ok],en:c.en,cat:c.cat,plural});});return out;})();
/* 📝 midterm nouns (data/grammar.js): book = PL_EXAM + G_EXAM (Lektion 1 + 2), sheet = the class worksheet ('ws' in PLURALS).
   A midterm noun without a vocabulary card, or a country (left out above), is added here – with the id the 👥 Plural trainer
   uses for it (pl:Stadt), or n:Schweiz – so its article can be practised too. A plural card (die Bücher) goes with its singular. */
(()=>{if(typeof PL_EXAM==='undefined')return;
 const mark=(full,en,set,id,land)=>{const m=full.match(/^(der|die|das) (.+)$/);if(!m)return;const c=vocabulary.find(v=>v.de===full);let n=gNouns.find(x=>!x.plural&&x.id===(c?c.id:id));
  if(!n){const ok=new Set([m[1]]);if(c)c.deAlt.forEach(a=>{const x=a.match(/^(der|die|das) (.+)$/);if(x&&x[2]===m[2])ok.add(x[1]);});n={id:c?c.id:id,art:m[1],word:m[2],ok:[...ok],en:c?c.en:en,cat:c?c.cat:'',plural:false};gNouns.push(n);}
  n[set]=true;if(land)n.land=true;};
 const word=f=>f.replace(/^\S+ /,''),PL=new Map(PLURALS.map(p=>[p[0],p]));
 PL_EXAM.forEach(f=>mark(f,(PL.get(f)||[])[3]||'','book','pl:'+word(f)));
 PLURALS.forEach(p=>{if(p[2]==='ws')mark(p[0],p[3]||'','sheet','pl:'+word(p[0]));});
 if(typeof G_EXAM!=='undefined')G_EXAM.forEach(([f,en,tag])=>mark(f,en,'book','n:'+word(f),tag==='land'));
 gNouns.forEach(n=>{if(!n.plural)return;const s=gNouns.find(x=>!x.plural&&x.word===G_SING[n.word]);if(s){if(s.book)n.book=true;if(s.sheet)n.sheet=true;}});})();
const gById=Object.fromEntries(gNouns.map(n=>[n.id,n]));
const VERBSET=new Set(vocabulary.filter(c=>c.cat==='verbs').map(c=>c.de));
function isMale(n){return /\b(male|man|husband|gentleman|boyfriend|Mr)\b/i.test(n.en)&&!/female|woman/i.test(n.en);}
function isFemale(n){return /\b(female|woman|wife|girlfriend|Ms)\b/i.test(n.en);}
/* the noun's last part, if that is a noun of its own: die Telefon|nummer. The first part needs 3 letters or a hyphen (W-Frage; but Sport is not S + Ort,
   Wort not W + Ort), and NOCOMP lists words that only look like compounds (die Antwort is not a kind of das Wort). */
const NOCOMP=new Set(['Antwort']);
function compoundOf(n){if(NOCOMP.has(n.word))return null;let best=null;gNouns.forEach(m=>{const pre=n.word.slice(0,n.word.length-m.word.length);if(m.plural||n.plural||m.word.length<3||!pre||pre.length<3&&!pre.endsWith('-'))return;if(lc(n.word).endsWith(lc(m.word))&&(!best||m.word.length>best.word.length))best=m;});return best;}
const sfx=(id,art,suf,str,ex,extra)=>({id,art,suf,str,ex,lab:'-'+suf,test:n=>!n.plural&&lc(n.word).endsWith(suf)&&!(extra&&extra(n))});
const RULES=[
{id:'land',art:null,lab:'Country with an article',str:'always',ex:'die Schweiz',test:n=>!!n.land},
{id:'plural',art:'die',lab:'Plural',str:'always',ex:'die Bücher',test:n=>n.plural},
{id:'male',art:'der',lab:'Male people',str:'always',ex:'der Lehrer',test:n=>!n.plural&&isMale(n)},
{id:'female',art:'die',lab:'Female people (-in)',str:'always',ex:'die Lehrerin',test:n=>!n.plural&&isFemale(n)},
{id:'young',art:'das',lab:'Children',str:'always',ex:'das Kind',test:n=>!n.plural&&/\b(child|kid|baby|girl)\b/i.test(n.en)},
{id:'time',art:'der',lab:'Days, months, seasons',str:'always',ex:'der Montag',test:n=>!n.plural&&/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|spring|summer|autumn|winter)\b/i.test(n.en)},
{id:'verb',art:'das',lab:'Verb as a noun',str:'always',ex:'das Treffen',test:n=>!n.plural&&VERBSET.has(lc(n.word))},
{id:'comp',art:null,lab:'Compound noun',str:'always',ex:'die Telefonnummer',test:n=>!!compoundOf(n)},
sfx('ung','die','ung','always','die Zeitung'),sfx('heit','die','heit','always','die Freiheit'),sfx('keit','die','keit','always','die Möglichkeit'),sfx('schaft','die','schaft','always','die Freundschaft'),sfx('ion','die','ion','always','die Information'),sfx('taet','die','tät','always','die Universität'),sfx('ik','die','ik','usually','die Musik'),sfx('ie','die','ie','usually','die Biologie'),sfx('ei','die','ei','usually','die Polizei'),sfx('ur','die','ur','usually','die Kultur'),
sfx('chen','das','chen','always','das Mädchen'),sfx('lein','das','lein','always','das Fräulein'),sfx('ment','das','ment','usually','das Dokument'),sfx('um','das','um','usually','das Studium'),sfx('ma','das','ma','usually','das Thema'),sfx('nis','das','nis','usually','das Ergebnis'),sfx('o','das','o','often','das Foto'),
sfx('ismus','der','ismus','always','der Tourismus'),sfx('ling','der','ling','always','der Frühling'),sfx('or','der','or','usually','der Motor'),sfx('er','der','er','often','der Computer'),
sfx('e','die','e','usually','die Sprache',n=>lc(n.word).endsWith('ee'))
];
const RULEBY=Object.fromEntries(RULES.map(r=>[r.id,r]));
function ruleOf(n){return RULES.find(r=>r.test(n))||null;}
function predicted(n,r){return r.id==='comp'?compoundOf(n).art:r.art;}
function artSpan(art,word){return `<b class="art-${art}">${art}</b> ${esc(word)}`;}
function tipHTML(n){const r=ruleOf(n);const name=artSpan(n.art,n.word);if(!r)return {cls:'',html:`No rule for this one – learn it as one unit: <b>${name}</b>. Picture it in its colour.`};const p=predicted(n,r);
if(r.id==='land')return {cls:'warn',html:`🌍 Most countries have <b>no article</b>: aus Deutschland, aus Spanien. A few have one – learn it with the country: <b class="art-die">die</b> Schweiz → aus der Schweiz · <b class="art-die">die</b> Türkei → aus der Türkei · <b class="art-der">der</b> Iran → aus dem Iran · <b class="art-die">die</b> USA, <b class="art-die">die</b> Niederlande (plural) → aus den USA, aus den Niederlanden.`};
if(r.id==='comp'){const m=compoundOf(n);return {cls:'',html:`🧩 Compound noun – the <b>last part</b> decides: ${artSpan(m.art,m.word)} → ${name}.`};}
if(!n.ok.includes(p))return {cls:'warn',html:`⚠ Exception! Nouns ending in <b>${r.lab}</b> are ${r.str} <b class="art-${p}">${p}</b>, but it's <b>${name}</b>. Worth remembering.`};
const sg=n.plural&&gNouns.find(m=>!m.plural&&m.word===G_SING[n.word]);const why={plural:'Every plural noun takes <b class="art-die">die</b>'+(sg?(sg.art==='die'?` (singular: ${artSpan(sg.art,sg.word)}).`:` – even though the singular is ${artSpan(sg.art,sg.word)}.`):'.'),young:'Grammatical gender ≠ real gender: a child is <b class="art-das">das</b>, whether boy or girl.',time:'Days, months and seasons are always <b class="art-der">der</b>.',male:'Male people are <b class="art-der">der</b>.',female:'Female people (often ending in <b>-in</b>) are <b class="art-die">die</b>.',verb:`A verb used as a noun is always <b class="art-das">das</b> (${esc(lc(n.word))} → das ${esc(n.word)}).`}[r.id];
return {cls:'',html:'💡 '+(why||`Nouns ending in <b>${r.lab}</b> are ${r.str} <b class="art-${r.art}">${r.art}</b>.`)};}
const gKey=storeKey+'-gender';
let gProg={total:0,correct:0,streak:0,byId:{}};
try{const p=JSON.parse(localStorage.getItem(gKey)||'null');if(p&&typeof p==='object')gProg={...gProg,...p,byId:p.byId||{}};}catch(e){}
function gSave(){try{localStorage.setItem(gKey,JSON.stringify(gProg));}catch(e){}}
const G_LEARN=3;
function gRec(id){return gProg.byId[id]||(gProg.byId[id]={c:0,w:0,s:0});}
function gLearned(id){return (gProg.byId[id]?.s||0)>=G_LEARN;}
let gFilter='all',gQueue=[],gIdx=0,gCur=null,gDone=false,gTimer=null;
try{gFilter=localStorage.getItem(gKey+'-filter')||'all';}catch(e){}
const gAct=()=>gNouns.filter(n=>!inArch('gender',n.id));   // 🗃 archived nouns are left out (js/archive.js)
/* 📝 midterm sets: exam = book Lektion 1 + 2 and the class worksheet · exam:book = only the book · sheet = only the worksheet */
const G_SETS={exam:n=>n.book||n.sheet,'exam:book':n=>n.book,sheet:n=>n.sheet};
const gIsMid=f=>!!G_SETS[f];
function gPool(){const f=gFilter;if(f==='archived')return gNouns.filter(n=>inArch('gender',n.id));let L=gAct();if(G_SETS[f])return L.filter(G_SETS[f]);if(f==='new')return L.filter(n=>!gLearned(n.id));if(f==='mistakes')return L.filter(n=>(gProg.byId[n.id]?.w||0)>0&&!gLearned(n.id));if(f.startsWith('cat:'))return L.filter(n=>n.cat===f.slice(4));if(f.startsWith('rule:'))return L.filter(n=>ruleOf(n)?.id===f.slice(5));if(f.startsWith('art:'))return L.filter(n=>n.art===f.slice(4));return L;}
function gOptions(){const sel=byId('gFilter');const L=gAct();const opts=[['all',`All nouns (${L.length})`],['exam',`📝 Midterm: all midterm nouns (${L.filter(G_SETS.exam).length})`],['exam:book',`📝 Midterm: book Lektion 1 + 2 (${L.filter(G_SETS['exam:book']).length})`],['sheet',`📝 Midterm: class worksheet “8 Plural Forms” (${L.filter(G_SETS.sheet).length})`],['new',`Not learned yet (${L.filter(n=>!gLearned(n.id)).length})`],['mistakes',`My mistakes (${L.filter(n=>(gProg.byId[n.id]?.w||0)>0&&!gLearned(n.id)).length})`]];
[['nouns','Nouns'],['classroom','Classroom & office'],['jobs','Jobs & professions'],['personal','Personal info'],['leisure','Uni & free time'],['things','Things & technology'],['home','Home'],['food','Food & drink']].forEach(([c,l])=>{const k=L.filter(n=>n.cat===c).length;if(k)opts.push(['cat:'+c,`Topic: ${l} (${k})`]);});
RULES.forEach(r=>{const k=L.filter(n=>ruleOf(n)===r).length;if(k>=2)opts.push(['rule:'+r.id,`Rule: ${r.id==='comp'?'compound nouns':r.lab+(r.art?' → '+r.art:'')} (${k})`]);});
const na=archN('gender',id=>gById[id]);if(na)opts.push(['archived',`🗃 Archived (${na})`]);
sel.replaceChildren(...opts.map(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;return o;}));if(!opts.some(o=>o[0]===gFilter))gFilter='all';sel.value=gFilter;gExamBar();}
/* the 📝 Midterm box at the top of the tab: one button per word set, the pressed one is the set being practised */
function gExamBar(){const L=gAct();document.querySelectorAll('[data-gset]').forEach(b=>{const f=b.dataset.gset,s=f==='all'?L:L.filter(G_SETS[f]);b.setAttribute('aria-pressed',String(f===gFilter));b.querySelector('small').textContent=f==='all'?s.length:`${s.filter(n=>gLearned(n.id)).length} / ${s.length}`;});
const on=gIsMid(gFilter),s=on?L.filter(G_SETS[gFilter]):[],k=s.filter(n=>gLearned(n.id)).length;byId('gExamCount').textContent=on?`${k} of ${s.length} learned`+(k&&k===s.length?' 🎉':''):'';}
/* a round = only the nouns not learned yet (the learned ones come back in 🎯 Heute); when every noun is learned, a review round of all.
   A noun not learned yet comes back in the same round until it is learned (3 in a row): 4 cards after a mistake, 5 after a right answer. */
function gNewRound(){const P=gPool(),un=P.filter(n=>!gLearned(n.id));gQueue=shuffle((un.length?un:P).map(n=>n.id));gIdx=0;gShow();}
function gAgain(id,gap){const next=gQueue.slice(gIdx+1),k=next.filter(x=>x!==id).length;if(k<2){const fill=gPool().map(n=>n.id).filter(x=>x!==id&&!next.includes(x));gQueue.push(...shuffle(fill.filter(x=>gLearned(x))).concat(shuffle(fill.filter(x=>!gLearned(x)))).slice(0,2-k));}   // never twice in a row: a learned noun or two go in between
gQueue.splice(Math.min(gIdx+gap,gQueue.length),0,id);}
function gStats(){const mid=gIsMid(gFilter),L=mid?gAct().filter(G_SETS[gFilter]):gAct();const k=L.filter(n=>gLearned(n.id)).length;byId('gLearned').textContent=`${mid?'📝 Midterm nouns learned':'Learned'} ${k} / ${L.length}`;byId('gFill').style.width=(L.length?100*k/L.length:0)+'%';byId('gAcc').textContent=gProg.total?`Accuracy ${Math.round(100*gProg.correct/gProg.total)}% · ${gProg.total} answers`:'';byId('gStreakPill').textContent=`🔥 ${gProg.streak}`;}
function gShow(){clearTimeout(gTimer);const empty=!gQueue.length;byId('gQuiz').classList.toggle('hidden',empty);byId('gEmpty').classList.toggle('hidden',!empty);gStats();if(empty){gCur=null;byId('gEmptyDesc').textContent=gFilter==='archived'?'Nothing archived here. Use “🗃 Archive” on a noun you don\'t need.':gFilter==='mistakes'?'No open mistakes – nice! 🎉':gFilter==='new'?'Every noun is learned! 🎉 Pick “All nouns” to keep them fresh.':'No nouns match this choice.';return;}
gCur=gById[gQueue[gIdx]];gDone=false;const w=byId('gWord');w.className='gword';w.innerHTML=esc(gCur.word)+(gCur.plural?' <span class="pltag">plural</span>':'');byId('gPic').innerHTML=picHTML(gCur.art+' '+gCur.word);byId('gMeaning').textContent=byId('gShowEn').checked?gCur.en:'';
document.querySelectorAll('.gbtn').forEach(b=>{b.disabled=false;b.classList.remove('right','wrong','dim');});const fb=byId('gFb');fb.className='gfb';fb.innerHTML='';byId('gNext').disabled=true;
const r=gProg.byId[gCur.id];byId('gLearnPill').textContent=gLearned(gCur.id)?'✓ Learned':`${r?.s||0}/${G_LEARN} in a row`;byId('gLearnPill').className='pill '+(gLearned(gCur.id)?'good':'');byId('gRound').textContent=`Card ${gIdx+1} of ${gQueue.length}`;archBtnSet(byId('gArch'),'gender',gCur.id);LOG.shown('gender');}
/* 🗃 archive / restore the current noun – only its article question, here and in 🎯 Heute */
function gArchive(){if(!gCur)return;clearTimeout(gTimer);const n=gCur,on=!inArch('gender',n.id),f=gFilter;setArch('gender',n.id,on,n.art+' '+n.word);archToast('gender',n.art+' '+n.word,on);
archDrop(gQueue,gIdx,id=>id===n.id);gOptions();if(gFilter!==f||gIdx>=gQueue.length)gNewRound();else gShow();renderWall();}
/* record one article answer (also used by 🎯 Heute) */
function gScore(n,art,ok){const r=gRec(n.id);gProg.total++;if(ok){gProg.correct++;gProg.streak++;r.c++;r.s++;}else{gProg.streak=0;r.w++;r.s=0;}gSave();LOG.gender(n,art,ok);}
function gAnswer(art){if(gDone||!gCur)return;gDone=true;const n=gCur,ok=n.ok.includes(art),was=gLearned(n.id);gScore(n,art,ok);if(!gLearned(n.id))gAgain(n.id,ok?5:4);
document.querySelectorAll('.gbtn').forEach(b=>{b.disabled=true;const a=b.dataset.art;if(n.ok.includes(a))b.classList.add('right');else if(a===art)b.classList.add('wrong');else b.classList.add('dim');});
const w=byId('gWord');w.innerHTML=artSpan(n.art,n.word)+(n.plural?' <span class="pltag">plural</span>':'');w.classList.add(ok?'pop':'shake');picTint(byId('gPic'),n.art);
const t=tipHTML(n);const fb=byId('gFb');fb.className='gfb show '+(ok?'good':'bad');fb.innerHTML=`<div class="gres">${ok?(gLearned(n.id)&&!was?'🎉 Learned! 3 in a row.':'✓ Right!'):`✗ It's <b>${artSpan(n.art,n.word)}</b>`+(n.ok.length>1?` (also: ${n.ok.filter(a=>a!==n.art).join(', ')})`:'')}</div><div class="tip ${t.cls}">${t.html}</div>`+(typeof plLine==='function'?plLine(n.id):'')+(window.ygBtnHTML?ygBtnHTML(n.art+' '+n.word,'gender',n.id):'');
byId('gNext').disabled=false;byId('gNext').focus({preventScroll:true});gStats();const r2=gProg.byId[n.id];byId('gLearnPill').textContent=gLearned(n.id)?'✓ Learned':`${r2.s}/${G_LEARN} in a row`;byId('gLearnPill').className='pill '+(gLearned(n.id)?'good':(ok?'':'bad'));
if(byId('gSay').checked)speak(n.art+' '+n.word);if(ok&&byId('gAuto').checked&&!t.cls)gTimer=setTimeout(gNext,1600);renderWall();}
function gNext(){if(!gDone)return;clearTimeout(gTimer);gIdx++;if(gIdx>=gQueue.length){toast(gPool().some(n=>!gLearned(n.id))?'Round done – the nouns you have not learned yet come again.':'🎉 Every noun here is learned! A review round of all of them.');gOptions();gNewRound();}else gShow();showTop(byId('gWord'));}
function setGFilter(v){gFilter=v;try{localStorage.setItem(gKey+'-filter',v);}catch(e){}gOptions();gNewRound();renderWall();if(gIsMid(v))byId('gLesson').open=false;}
function renderGRules(){const root=byId('gRules');root.replaceChildren();const L=gNouns.slice();
const card=(r)=>{const ms=L.filter(n=>ruleOf(n)===r);if(!ms.length)return null;const d=document.createElement('div');d.className='rule';const top=document.createElement('div');top.className='rtop';top.innerHTML=`<span class="rlab">${esc(r.lab)}</span><span class="rstr">${r.str}</span>`;d.append(top);const ex=document.createElement('div');ex.className='rex';
if(ms.length)ms.slice(0,6).forEach(n=>{const s=document.createElement('span');const exc=r.art&&r.id!=='comp'&&!n.ok.includes(r.art);s.className='chip on '+n.art+(exc?' exc':'');s.textContent=(exc?'⚠ ':'')+n.art+' '+n.word;s.title=exc?'Exception':n.en;ex.append(s);});
if(ms.length>6){const s=document.createElement('span');s.className='rnone';s.textContent=`+${ms.length-6} more`;ex.append(s);}d.append(ex);
if(ms.length>=2){const b=document.createElement('button');b.type='button';b.className='linkbutton';b.textContent=`▶ Practice this rule (${ms.length})`;b.addEventListener('click',()=>{setGFilter('rule:'+r.id);byId('tabGender').scrollIntoView({behavior:'smooth'});});d.append(b);}return d;};
ARTS.forEach(a=>{const col=document.createElement('div');col.className='rcol '+a;const h=document.createElement('h3');h.innerHTML=`<span class="art-${a}">${a}</span> <small>${{der:'masculine',die:'feminine',das:'neuter'}[a]}</small>`;col.append(h);RULES.filter(r=>r.art===a&&r.id!=='plural').forEach(r=>{const c=card(r);if(c)col.append(c);});root.append(col);});
const gen=document.createElement('div');gen.className='rcol gen';gen.innerHTML='<h3>Rules that always work</h3>';[RULEBY.plural,RULEBY.comp].forEach(r=>{const c=card(r);if(c)gen.append(c);});root.append(gen);}
function renderWall(){if(activeTab!=='gender')return;const root=byId('gWall');root.replaceChildren();const mid=gIsMid(gFilter),L=gNouns.filter(n=>!n.plural&&(!mid||G_SETS[gFilter](n)));let k=0,act=0;byId('gWallHead').textContent=mid?'📝 Midterm nouns by gender':'Your nouns by gender';ARTS.forEach(a=>{const col=document.createElement('div');col.className='wcol';const h=document.createElement('h3');const items=L.filter(n=>n.art===a);h.innerHTML=`<span class="art-${a}">${a}</span> <small>${items.length}</small>`;col.append(h);items.sort((x,y)=>x.word.localeCompare(y.word,'de')).forEach(n=>{const s=document.createElement('button');s.type='button';const on=gLearned(n.id),ar=inArch('gender',n.id);if(!ar){act++;if(on)k++;}s.className='chip '+a+(on?' on':'')+(ar?' arch':'');s.textContent=n.word;s.title=`${n.art} ${n.word} – ${n.en}`+(ar?' · 🗃 archived':on?' · learned':'');s.addEventListener('click',()=>speak(n.art+' '+n.word));col.append(s);});root.append(col);});byId('gWallCount').textContent=`${k} of ${act} singular nouns learned`;gExamBar();}
document.querySelectorAll('.gbtn').forEach(b=>b.addEventListener('click',()=>gAnswer(b.dataset.art)));
byId('gNext').addEventListener('click',gNext);byId('gArch').addEventListener('click',gArchive);byId('gSpeak').addEventListener('click',()=>gCur&&speak(gDone?gCur.art+' '+gCur.word:gCur.word));
byId('gFilter').addEventListener('change',e=>setGFilter(e.target.value));
document.querySelectorAll('[data-gset]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.gset!==gFilter)setGFilter(b.dataset.gset);}));
byId('gShowEn').addEventListener('change',()=>{if(gCur)byId('gMeaning').textContent=byId('gShowEn').checked?gCur.en:'';});
byId('gReset').addEventListener('click',()=>{if(!confirm('Reset your der/die/das progress? (Vocabulary progress is not touched.)'))return;gProg={total:0,correct:0,streak:0,byId:{}};gSave();gOptions();gNewRound();renderWall();toast('Article progress reset.');});
document.addEventListener('keydown',e=>{if(activeTab!=='gender'||e.metaKey||e.ctrlKey||e.altKey)return;if(e.target.closest&&e.target.closest('input,select,textarea'))return;const i=['1','2','3'].indexOf(e.key);if(i>=0){e.preventDefault();gAnswer(ARTS[i]);}else if((e.key==='Enter'||e.key===' ')&&gDone){e.preventDefault();gNext();}});
