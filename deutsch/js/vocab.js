/* 📚 VOCABULARY trainer: rounds, spaced repetition ("bank"), answer checking,
   word lists, archive and the word library.
   Progress is saved in localStorage under storeKey (see core.js).
*/
const isNoun=c=>c.cat==='nouns'||/^(der|die|das) [A-ZÄÖÜ]/.test(c.de);
let progress={total:0,correct:0,streak:0,byId:{}};
try{const raw=localStorage.getItem(storeKey);if(raw){const p=JSON.parse(raw);if(p&&typeof p==='object')progress={...progress,...p,byId:p.byId||{}};}}catch(e){}
let roundSize=0,fixing=new Set(),roundLimit=15,previewing=false;
const BANK_AT=8,INTERVALS=[7,14,30,60,120],DAY=864e5,DIRS=['en-de','de-en'],DIRNAME={'en-de':'EN → DE','de-en':'DE → EN'};
function rec(id){return progress.byId[id]||{correct:0,wrong:0};}
/* DIFFICULTY for the "Easiest first" card order: about 0 (easy) … 1 (hard).
   Your own answers count most. For cards you haven't practised yet it guesses from the word itself:
   does it look like the English word, is it short, one word or a whole sentence, umlauts, article needed? */
const D_PLAIN=s=>s.replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss');
/* edit distance; swapping two neighbouring letters counts as one typo (giutar → guitar) */
function dEdit(a,b){let pp=null,p=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++){q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(pp&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])q[j]=Math.min(q[j],pp[j-2]+1);}pp=p;p=q;}return p[b.length];}
function looksEnglish(c){const de=D_PLAIN(lc(c.de.replace(/^(der|die|das) /,''))).replace(/[^a-z]/g,'');let best=0;
  [c.en,...c.enAlt].forEach(e=>String(e).replace(/\([^)]*\)/g,'').split(/[\/;]/).forEach(x=>{const en=lc(x.trim()).replace(/^(to|the|a|an) /,'').replace(/[^a-z]/g,'');if(de&&en)best=Math.max(best,1-dEdit(de,en)/Math.max(de.length,en.length));}));return best;}
const D_CACHE={};
function wordDifficulty(c){if(D_CACHE[c.id]!=null)return D_CACHE[c.id];const art=/^(der|die|das) /.test(c.de),body=c.de.replace(/^(der|die|das) /,''),words=(body.match(/[\p{L}\d]+/gu)||[]).length,letters=(body.match(/\p{L}/gu)||[]).length;
  return D_CACHE[c.id]=.45*(1-looksEnglish(c))+.25*Math.min(letters,18)/18+(/[äöüß]/i.test(body)?.08:0)+.22*Math.min(Math.max(words-1,0),6)/6+(art?.1:0);}
function difficulty(c){let d=wordDifficulty(c);const r=progress.byId[c.id],n=(r?.correct||0)+(r?.wrong||0);
  if(n){const w=.65*Math.min(n,6)/6;d=(1-w)*d+w*1.3*((r.wrong||0)+.5)/(n+1);if(r.needsReview)d+=.2;if(DIRS.every(x=>isBanked(c.id,x)))d-=.15;}
  const g=typeof gProg!=='undefined'&&gProg.byId[c.id];if(g&&g.w)d+=.04*Math.min(g.w,3);
  return d;}
const diffTag=d=>d<.42?'🟢 easy':d<.62?'🟡 medium':'🔴 hard';
function seenCount(id){const r=progress.byId[id];return r?(r.seen??((r.correct||0)+(r.wrong||0))):0;}
function dstate(id,dir){return progress.byId[id]?.d?.[dir]||{c:0};}
function dmut(r,dir){r.d=r.d||{};return r.d[dir]=r.d[dir]||{c:0};}
function bankTarget(s){return s.rebankAt||BANK_AT;}
function isBanked(id,dir){return dir?!!dstate(id,dir).banked:DIRS.some(d=>dstate(id,d).banked);}
function isDue(id,dir){const s=dstate(id,dir);return !!s.banked&&(s.due||0)<=Date.now();}
function bankCount(){let n=0;vocabulary.forEach(c=>DIRS.forEach(d=>{if(dstate(c.id,d).banked)n++;}));return n;}
function availDirs(id){if(topic==='archived')return archDirs(id);const ds=(direction==='mixed'?DIRS:[direction]).filter(d=>!isArch(id,d));   // 🗃 an archived direction is not asked
  if(topic==='mistakes')return ds.filter(d=>dNeeds(id,d));   // ✗ only the direction you got wrong
  return topic==='banked'?ds.filter(d=>isBanked(id,d)):ds.filter(d=>!isBanked(id,d)||isDue(id,d));}
function bankDue(s,level){s.banked=true;s.level=level;s.due=Date.now()+INTERVALS[level]*DAY;delete s.rebankAt;}
function afterCorrect(s,dir,id){s.c=(s.c||0)+1;const nm=DIRNAME[dir];if(s.banked){if((s.due||0)<=Date.now()){const l=Math.min((s.level||0)+1,INTERVALS.length-1);bankDue(s,l);return `🏦 Still remembered (${nm}) – next reminder in ${INTERVALS[l]} days.`;}return `🏦 Banked in ${nm} – still remembered.`;}const t=bankTarget(s);if(s.c>=t){bankDue(s,0);const o=DIRS.find(x=>x!==dir);return `🏦 Banked in ${nm} after ${s.c} correct answers! It comes back as a reminder in ${INTERVALS[0]} days.`+(isBanked(id,o)?'':` You'll still practice it ${DIRNAME[o]}.`);}return `${nm}: ${s.c}/${t} correct – ${t-s.c} more to bank this direction.`;}
function afterWrong(s,dir){if(!s.banked)return '';s.banked=false;delete s.due;delete s.level;s.rebankAt=(s.c||0)+2;return `Back to practice (${DIRNAME[dir]}) – 2 more correct answers will bank it again.`;}
{let mig=false;Object.values(progress.byId).forEach(r=>{if(r&&('banked' in r||'rebankAt' in r)){delete r.banked;delete r.due;delete r.level;delete r.rebankAt;mig=true;}});if(mig)save();}
let order='shuffle';
let direction='en-de',topic='all',queue=[],cursor=0,current=null,currentDirection='en-de',answered=false,hintVisible=false;
function save(){try{localStorage.setItem(storeKey,JSON.stringify(progress));}catch(e){}}
function germanArticleLoose(s){return s.replace(/^(der|die|das)\s+/i,'');}
function aliases(c,target){return target==='de'?[c.de,...c.deAlt]:[c.en,...c.enAlt];}
function accepts(value,c,target){const strict=byId('caseStrict').checked&&target==='de';const user=norm(value,0,strict);if(!user)return false;const loose=target==='de'&&!byId('articles').checked&&isNoun(c);return aliases(c,target).some(x=>[0,1,2].some(m=>{const a=norm(x,m,strict);return user===a||(loose&&user===germanArticleLoose(a));}));}
/* FAIR CHECKING: a right answer counts even when it is written a bit differently.
   English: "play" = "to play", "student" = "male university student", "the …"/"a …" optional, number words, don't = do not,
   small typos. German: right word with a wrong or missing article, or one wrong letter = ≈ Almost (orange, comes back once more). */
const EN_CONTR=[[/\bcan't\b/g,'cannot'],[/\bwon't\b/g,'will not'],[/n't\b/g,' not'],[/\bi'm\b/g,'i am'],[/'re\b/g,' are'],[/'ve\b/g,' have'],[/'ll\b/g,' will'],[/'d\b/g,' would'],[/\b(it|that|what|he|she|there|here|who|where|how)'s\b/g,'$1 is']];
function enN(s){let t=norm(String(s).replace(/\([^)]*\)/g,' '));EN_CONTR.forEach(([r,x])=>{t=t.replace(r,x);});return t.replace(/^(the|a|an) /,'').replace(/\s+/g,' ').trim();}
function numWords(n){const o=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],t=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
  const w=(n,and)=>{if(n<20)return o[n];if(n<100)return t[Math.floor(n/10)]+(n%10?' '+o[n%10]:'');if(n<1000){const r=n%100;return o[Math.floor(n/100)]+' hundred'+(r?(and?' and ':' ')+w(r,and):'');}const r=n%1000;return w(Math.floor(n/1000),and)+' thousand'+(r?(and&&r<100?' and ':' ')+w(r,and):'');};
  return [...new Set([w(n,false),w(n,true)].flatMap(x=>[x,x.replace(/^one (hundred|thousand)/,'$1')]))];}
const EN_V={};
function enSet(c){if(EN_V[c.id])return EN_V[c.id];const S=new Set(),add=v=>{v=v.replace(/\s+/g,' ').trim();if(v)S.add(v);};
  [c.en,...c.enAlt].forEach(x=>{const raw=String(x);[raw,...raw.replace(/\([^)]*\)/g,' ').split(/\s\/\s|;|\s–\s/)].forEach(part=>{const v=enN(part);if(!v)return;const nq=v.replace(/\b(male|female)\b/g,' ');
    [v,nq].forEach(x=>{add(x);const m=x.trim().match(/^to (?!the\b|a\b)(.+)$/);if(m)add(m[1]);});if(/^\d+$/.test(v))numWords(Number(v)).forEach(add);});});
  return EN_V[c.id]=S;}
function enAccept(value,c){const u=enN(value);if(!u)return false;const S=enSet(c);return S.has(u)||(/^to /.test(u)&&S.has(u.slice(3)))||S.has(u.replace(/\b(male|female)\b/g,' ').replace(/\s+/g,' ').trim());}
/* a sentence in other words: every important word of the translation is there (in any order, small typos allowed),
   with at most one extra one. "this" = "that", "2" = "two". (From your data: "this is a chair, those are 2 chairs" was marked wrong.) */
const EN_STOP=new Set(['the','a','an','in','on','at','of','to','is','are','am','be','and','it','its','s','very','so','also','too','just','really']);
/* German has one present tense: "Was machst du?" is "what do you do?" and "what are you doing?" (from your data: marked wrong on 29 Nov).
   So the helper "do" before a pronoun is left out, and -ing / a final -e are cut off on both sides (doing = do, dancing = dance). */
const EN_PRON=new Set(['i','you','we','they','he','she','it','that']);
const enStem=w=>w.length>=5&&w.endsWith('ing')?w.slice(0,-3).replace(/(.)\1$/,'$1'):w.length>3?w.replace(/e$/,''):w;
function enToks(x){const W=enN(x).replace(/\b\d+\b/g,n=>numWords(Number(n))[0]).split(' ').map(w=>({this:'that',these:'those',it:'that'}[w]||w));
  return W.filter((w,i)=>!(/^(do|does|did)$/.test(w)&&EN_PRON.has(W[i+1]||'')&&i<W.length-2)).filter(w=>w&&!EN_STOP.has(w)).map(enStem);}
function enLoose(value,c){const U=enToks(value);if(U.length<3)return false;const near=(a,b)=>a===b||(a.length>=5&&dEdit(a,b)<=1);
  return [...enSet(c)].some(v=>{if(v.split(' ').length<4)return false;const T=enToks(v),used=new Set();
    const all=T.every(t=>{const i=U.findIndex((u,k)=>!used.has(k)&&near(u,t));if(i<0)return false;used.add(i);return true;});return all&&U.length-used.size<=1;});}
/* SINGULAR / PLURAL in DE → EN (from your data: die Gespräche → "conversation", das Stichwort → "keywords", die Fotos → "photo"):
   the right word in the wrong number says why. It is wrong when the other number has its own card (then you mixed up two cards);
   otherwise it stays a small typo, with the note. */
function numberTwin(c){const m=c.de.match(/^(der|die|das) (.+)$/);if(!m)return null;const w=m[2],body=o=>o.de.replace(/^(der|die|das) /,'');
  if(G_PLURAL.has(c.de)){const sg=G_SING[w];return sg&&vocabulary.find(o=>/^(der|die|das) /.test(o.de)&&body(o)===sg&&!G_PLURAL.has(o.de))||null;}
  const pl=typeof P_BY!=='undefined'&&P_BY[c.id]?P_BY[c.id].pl:Object.keys(G_SING).find(k=>G_SING[k]===w);return pl?vocabulary.find(o=>o.de==='die '+pl)||{de:'die '+pl,en:null}:null;}
function numberSlip(value,c){if(!isNoun(c)||c.cat==='articles')return null;const u=enN(value);if(!u)return null;const pl=G_PLURAL.has(c.de),tw=numberTwin(c);
  const twin=!!(tw&&tw.en&&enAccept(value,tw));if(!twin&&![...enSet(c)].some(v=>pl?(v===u+'s'||v===u+'es'):(u===v+'s'||u===v+'es')))return null;
  return {twin,msg:pl?`Plural: ${c.de} means more than one – “${c.en}”.`+(tw?` Just one is ${tw.de}.`:''):`Singular: ${c.de} is just one – “${c.en}”.`+(tw?` More than one is ${tw.de}.`:'')};}
function enJudge(value,c){if(accepts(value,c,'en')||enAccept(value,c))return {res:'correct'};
  const ns=numberSlip(value,c);if(ns&&ns.twin)return {res:'wrong',gram:ns.msg,num:true};
  const u=enN(value).replace(/^to /,''),other=vocabulary.find(o=>o.id!==c.id&&enAccept(value,o));
  if(other){const S=enSet(c);return [...enSet(other)].some(x=>S.has(x))?{res:'correct',syn:other}:{res:'wrong'};}   // a synonym: das Handy = das Mobiltelefon = cellphone
  if(enLoose(value,c))return {res:'correct',loose:true};
  if(u.length<4)return {res:'wrong'};
  let bd=9;enSet(c).forEach(v=>{v=v.replace(/^to /,'');if(Math.abs(v.length-u.length)<=2&&(u.length>4||[...v].sort().join('')===[...u].sort().join('')))bd=Math.min(bd,dEdit(u,v));});   // 4 letters: only two swapped letters (idae → idea)
  return bd<=(u.length>=10?2:1)?{res:'correct',typo:true,numNote:ns?ns.msg:undefined}:{res:'wrong'};}
/* Akkusativ (Dec 4): an answer that is right except for one article, where den / einen / keinen is involved, is grammar, not a typo
   (from your notes: "ich esse eine Döner" → Ich esse einen Döner.) */
const AKK_ART=new Set(['der','die','das','den','ein','eine','einen','kein','keine','keinen']),AKK_OBJ=new Set(['den','einen','keinen']);
function akkSlip(value,c){const u=norm(value,1).split(' ');let ex='',got='';
  aliases(c,'de').some(a=>{const e=norm(a,1).split(' ');if(e.length!==u.length)return false;const d=e.map((w,i)=>i).filter(i=>e[i]!==u[i]);if(d.length!==1)return false;
    const x=e[d[0]],y=u[d[0]];if(!AKK_ART.has(x)||!AKK_ART.has(y)||!(AKK_OBJ.has(x)||AKK_OBJ.has(y)))return false;ex=x;got=y;return true;});
  if(!ex)return '';
  return AKK_OBJ.has(ex)?`Akkusativ: “${ex}”, not “${got}”. A der-word as the object (Wen? Was?) changes: der → den, ein → einen, kein → keinen.`
    :`“${ex}”, not “${got}”: only der-words change, and only as the object (Akkusativ). die, das and plural stay the same: eine Lampe, ein Buch, keine Bücher.`;}
function deJudge(value,c){if(accepts(value,c,'de'))return {res:'correct'};const ak=akkSlip(value,c);if(ak)return {res:'wrong',gram:ak};
  const strict=byId('caseStrict').checked,need=byId('articles').checked&&isNoun(c),ART=/^(der|die|das) /,u=norm(value,1,strict),ua=(u.match(ART)||[])[1]||'',ub=u.replace(ART,'');
  if(!ub||vocabulary.some(o=>o.id!==c.id&&aliases(o,'de').some(a=>norm(a,1,strict)===u)))return {res:'wrong'};   // typed another card's German: a real mix-up
  let b=null;aliases(c,'de').forEach(a=>{const n=norm(a,1,strict),aa=(n.match(ART)||[])[1]||'',ab=n.replace(ART,''),d=dEdit(ub,ab);if(!b||d<b.d)b={d,aa,ab,a};});
  const lim=b.ab.length>=10?2:b.ab.length>=5?1:0;
  if(b.d===0&&b.aa&&ua&&ua!==b.aa)return {res:'almost',kind:'wrong article',exp:b.a};
  if(b.d===0&&b.aa&&!ua&&need)return {res:'almost',kind:'missing article',exp:b.a};
  if(b.d>0&&b.d<=lim&&(ua===b.aa||(!ua&&!need)||!b.aa)){const g=gramSlip(ub,b.ab,c);return g?{res:'wrong',gram:g}:{res:'almost',kind:'spelling',exp:b.a};}
  return {res:'wrong'};}
/* one letter off is a typo – except where the letters carry grammar (from your data: "sie wohnt" for sie wohnen,
   "ihr habst", "er lest", "frage" for fragen, "die foto" for die Fotos): those stay wrong, with the reason */
function gramSlip(u,e,c){const lw=x=>x.split(' ').pop(),gu=lw(u),ge=lw(e);
  if(c.cat==='forms'&&gu!==ge)return 'Check the verb form: the ending (or the vowel) shows who does it.';
  if(c.cat==='verbs'&&!u.includes(' ')&&/en$|n$/.test(e)&&u.slice(-2)!==e.slice(-2))return 'The basic form (infinitive) of a verb ends in -en or -n.';
  if(gById[c.id]&&gById[c.id].plural&&gu.slice(-2)!==ge.slice(-2))return 'Check the plural ending.';
  return '';}
/* the correct answer with the letters you missed or changed marked */
function diffMark(given,exp){const a=lc(given),b=lc(exp),L=Array.from({length:a.length+1},()=>new Array(b.length+1).fill(0));
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  let i=0,j=0,h='';while(j<b.length){if(i<a.length&&a[i]===b[j]){h+=esc(exp[j]);i++;j++;}else if(i<a.length&&L[i+1][j]>=L[i][j+1])i++;else{h+=`<mark>${esc(exp[j])}</mark>`;j++;}}return h;}
function categoryPool(){if(topic==='archived')return vocabulary.filter(c=>archAny(c.id));return (topic==='banked'?vocabulary:basePool()).filter(c=>availDirs(c.id).length>0);}
function basePool(){if(topic.startsWith('list:')){const l=lists.find(x=>'list:'+x.name===topic);const set=new Set(l?l.ids:[]);return vocabulary.filter(c=>set.has(c.id));}if(topic.startsWith('les:'))return vocabulary.filter(c=>c.les===Number(topic.slice(4)));if(topic==='mistakes')return vocabulary.filter(c=>needsFix(c.id));return topic==='all'?vocabulary:vocabulary.filter(c=>c.cat===topic);}
function lessonLabel(i){return i===0?'Lektion 1 – first lessons':LESSONS[i].label+' lesson';}
function lessonOptions(){const n=LESSONS.length;[byId('category'),byId('bankCategory')].forEach(sel=>{sel.querySelectorAll('optgroup.les').forEach(g=>g.remove());const g=document.createElement('optgroup');g.className='les';g.label='By lesson (newest first)';for(let i=n-1;i>=0;i--){const k=vocabulary.filter(c=>c.les===i).length;const o=document.createElement('option');o.value='les:'+i;o.textContent=(i===n-1?'🆕 ':'')+lessonLabel(i)+(i===n-1?' (newest)':'')+' · '+k;g.append(o);}sel.insertBefore(g,sel.options[1]||null);});}
function newRound(){queue=shuffle(categoryPool().map(c=>c.id));if(order==='least')queue.sort((a,b)=>seenCount(a)-seenCount(b));else if(order==='recent')queue.sort((a,b)=>vocabulary[Number(b)].les-vocabulary[Number(a)].les);else if(order==='easy'){const D={};queue.forEach(id=>{D[id]=difficulty(vocabulary[Number(id)]);});queue.sort((a,b)=>D[a]-D[b]);}queue=roundPick(queue);roundSize=queue.length;fixing=new Set();cursor=0;current=null;renderQuestion();saveSession();}
/* a round of roundLimit cards: up to a third mistakes, at most a third new words, the rest words you are learning –
   so you stay at about 80 % correct. The chosen card order is kept. */
function roundPick(Q){if(!(roundLimit>0)||Q.length<=roundLimit||topic==='archived')return Q;const lim=roundLimit,maxNew=Math.max(3,Math.ceil(lim/3)),maxFix=Math.ceil(lim/3),pos=new Map(Q.map((id,i)=>[id,i])),pick=[],inP=new Set();let nN=0,nF=0;
  Q.forEach(id=>{if(pick.length<lim&&nF<maxFix&&availDirs(id).some(d=>dNeeds(id,d))){pick.push(id);inP.add(id);nF++;}});
  Q.forEach(id=>{if(pick.length>=lim||inP.has(id))return;if(!seenCount(id)){if(nN>=maxNew)return;nN++;}pick.push(id);inP.add(id);});
  return pick.length?pick.sort((a,b)=>pos.get(a)-pos.get(b)):Q.slice(0,lim);}
const sessKey=storeKey+'-session';
function saveSession(){try{localStorage.setItem(sessKey,JSON.stringify({direction,order,topic,queue,cursor:answered?cursor+1:cursor,roundSize,fixing:[...fixing],articles:byId('articles').checked,caseStrict:byId('caseStrict').checked,autoSay:byId('autoSay').checked,autoSayEx:byId('autoSayEx').checked,learnSteps:byId('learnSteps').checked,roundLimit}));}catch(e){}}
function restoreSession(){try{const raw=localStorage.getItem(sessKey);if(!raw)return false;const x=JSON.parse(raw);if(!x||typeof x!=='object')return false;direction=['en-de','de-en','mixed'].includes(x.direction)?x.direction:'en-de';order=['least','recent','easy'].includes(x.order)?x.order:'shuffle';document.querySelectorAll('[data-order]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.order===order)));topic=[...byId('category').options].some(o=>o.value===x.topic)?x.topic:'all';byId('category').value=topic;byId('articles').checked=x.articles!==false;byId('caseStrict').checked=x.caseStrict===true;byId('autoSay').checked=x.autoSay===true;byId('autoSayEx').checked=x.autoSayEx===true;byId('learnSteps').checked=x.learnSteps!==false;roundLimit=[10,15,25,0].includes(x.roundLimit)?x.roundLimit:15;byId('roundLimit').value=String(roundLimit);document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===direction)));if(!Array.isArray(x.queue)||!x.queue.length||!x.queue.every(id=>vocabulary[Number(id)]))return false;if(!Number.isInteger(x.cursor)||x.cursor<0||x.cursor>=x.queue.length)return false;queue=x.queue;cursor=x.cursor;roundSize=x.roundSize>0?x.roundSize:new Set(queue).size;fixing=new Set((x.fixing||[]).filter(id=>queue.includes(id)));current=null;renderQuestion();return true;}catch(e){return false;}}
const listsKey=storeKey+'-lists';
let lists=[];
try{const raw=localStorage.getItem(listsKey);if(raw){const p=JSON.parse(raw);if(Array.isArray(p))lists=p.filter(l=>l&&typeof l.name==='string'&&Array.isArray(l.ids)).map(l=>({name:l.name,ids:[...new Set(l.ids.filter(id=>vocabulary[Number(id)]))]}));}}catch(e){}
/* 🗃 ARCHIVE, per direction (13 Dec): "id:en-de" / "id:de-en". Archiving on a card stops only the direction you were asked in;
   🗃 in the word library archives both. An entry from before (just "id") counts for both directions until the history has been read
   (migrateDirs below), then it goes to the direction you were practising when you archived it. */
const archKey=storeKey+'-archived';let archived=new Set(),archLegacy=[];
try{const a=JSON.parse(localStorage.getItem(archKey)||'[]');if(Array.isArray(a))a.map(String).forEach(x=>{const [id,dir]=x.split(':');if(!vocabulary[Number(id)])return;if(DIRS.includes(dir))archived.add(id+':'+dir);else{archLegacy.push(id);DIRS.forEach(d=>archived.add(id+':'+d));}});}catch(e){}
function saveArch(){try{localStorage.setItem(archKey,JSON.stringify([...archived]));}catch(e){}}
function isArch(id,dir){return dir?archived.has(id+':'+dir):DIRS.every(d=>archived.has(id+':'+d));}   // no direction = archived in both
function archDirs(id){return DIRS.filter(d=>archived.has(id+':'+d));}
const archAny=id=>archDirs(id).length>0;
function setArchBtn(b,id){const ds=archDirs(id),on=ds.length>0;b.textContent=on?'↩':'🗃';b.title=on?`Archived: ${ds.map(d=>DIRNAME[d]).join(' and ')} – click to bring it back in both directions`:'Archive both directions (🗃 on a practice card archives only the direction you are asked in). Its article, plural and verb forms stay in their trainers.';b.setAttribute('aria-label',(on?'Restore ':'Archive ')+vocabulary[Number(id)].de);b.closest('.wordrow')?.classList.toggle('archived',ds.length===2);}
function updateArchBtn(){const b=byId('archBtn');const on=!!current&&isArch(current.id,currentDirection),nm=DIRNAME[currentDirection],o=DIRNAME[DIRS.find(x=>x!==currentDirection)];b.textContent=on?'↩ Restore':'🗃 Archive';b.title=on?`Put this card back into ${nm} practice`:`I know it ${nm} – stop asking this direction. ${o} is still practised, and so are its article, plural and verb forms.`;}
/* dirs: the directions to archive or restore (a card: the one you are asked in · the word library: both) */
function setArchived(id,on,dirs=DIRS){LOG.add({section:'vocab',action:on?'archive':'restore',item:id,label:vocabulary[Number(id)].de,details:{dir:dirs.length===2?'both':dirs[0],via:activeTab==='heute'?'heute':undefined}});
  dirs.forEach(d=>{if(on)archived.add(id+':'+d);else archived.delete(id+':'+d);});saveArch();
  if(!availDirs(id).length){queue=queue.filter((x,i)=>i<=cursor||x!==id);fixing.delete(id);}
  document.querySelectorAll(`.arch[data-aid="${id}"]`).forEach(b=>setArchBtn(b,id));document.querySelectorAll(`.cc[data-cid="${id}"]`).forEach(el=>setCC(el,id,el.dataset.dir));updateArchBtn();if(queue.length)updateProgress();}
function archiveCurrent(){if(!current)return;const c=current,dir=currentDirection,o=DIRS.find(x=>x!==dir),on=!isArch(c.id,dir);setArchived(c.id,on,[dir]);
  toast(on?`🗃 “${c.de}” archived for ${DIRNAME[dir]} only.`+(isArch(c.id,o)?'':` ${DIRNAME[o]} is still practised.`):`↩ “${c.de}” is back in ${DIRNAME[dir]} practice.`);cursor++;if(cursor>=queue.length)newRound();else showQuestion();}
function libArchive(id){const on=!archAny(id),de=vocabulary[Number(id)].de;setArchived(id,on,DIRS);toast(on?`🗃 “${de}” archived in both directions.`:`↩ “${de}” is back in practice, both directions.`);if(byId('bankCategory').value==='archived')renderBank();}
function saveLists(){try{localStorage.setItem(listsKey,JSON.stringify(lists));}catch(e){}}
function listOptions(){const sel=byId('category');[...sel.options].filter(o=>o.value.startsWith('list:')).forEach(o=>o.remove());lists.forEach(l=>{const o=document.createElement('option');o.value='list:'+l.name;o.textContent='★ '+l.name+' ('+l.ids.length+')';sel.appendChild(o);});if(topic.startsWith('list:')&&!lists.some(l=>'list:'+l.name===topic))topic='all';sel.value=topic;}
let lastList='';try{lastList=localStorage.getItem(listsKey+'-last')||'';}catch(e){}
function saveLast(){try{localStorage.setItem(listsKey+'-last',lastList);}catch(e){}}
function defaultList(){return lists.find(l=>l.name===lastList)||lists[0]||null;}
function updateListBtn(){const d=defaultList();const b=byId('listBtn');const inD=!!(d&&current&&d.ids.includes(current.id));b.textContent=d?(inD?`✓ In “${d.name}”`:`＋ Add to “${d.name}”`):'＋ Add to list';b.title=d?(inD?'Click to remove from this list':'Click to add to this list'):'Create a list';b.classList.toggle('has',inD);}
function closePop(){byId('listPop').classList.add('hidden');byId('listMore').setAttribute('aria-expanded','false');}
function renderListPop(){const root=byId('listRows');root.replaceChildren();if(!lists.length){const p=document.createElement('p');p.className='hintline';p.textContent='No lists yet – create your first one below.';root.append(p);}lists.forEach((l,i)=>{const row=document.createElement('div');row.className='listrow';const lab=document.createElement('label');const cb=document.createElement('input');cb.type='checkbox';cb.checked=!!current&&l.ids.includes(current.id);cb.addEventListener('change',()=>toggleInList(i,cb.checked));const sp=document.createElement('span');sp.textContent=`${l.name} (${l.ids.length})`;lab.append(cb,sp);const def=document.createElement('button');def.type='button';def.className='listdef';const isDef=defaultList()===l;def.textContent=isDef?'★':'☆';def.title=isDef?'Quick-add list (click the main button to add here)':'Use as quick-add list';def.setAttribute('aria-label',(isDef?'Quick-add list: ':'Make quick-add list: ')+l.name);def.addEventListener('click',()=>setDefault(i));const del=document.createElement('button');del.type='button';del.className='listdel';del.title='Delete this list';del.setAttribute('aria-label','Delete list '+l.name);del.textContent='✕';del.addEventListener('click',()=>deleteList(i));row.append(lab,def,del);root.append(row);});}
function toggleInList(i,on){if(!current)return;const l=lists[i];LOG.add({section:'vocab',action:on?'list-add':'list-remove',item:current.id,label:current.de,details:{list:l.name}});l.ids=l.ids.filter(id=>id!==current.id);if(on){l.ids.push(current.id);lastList=l.name;saveLast();}saveLists();listOptions();renderListPop();updateListBtn();toast(on?`Added to “${l.name}”`:`Removed from “${l.name}”`);}
function deleteList(i){const l=lists[i];if(!confirm(`Delete the list “${l.name}”? The words themselves are not deleted.`))return;const wasTopic=topic==='list:'+l.name;lists.splice(i,1);if(lastList===l.name){lastList='';saveLast();}saveLists();listOptions();renderListPop();updateListBtn();if(wasTopic)newRound();}
function createList(raw){const name=raw.trim();if(!name)return;if(!current){return;}let l=lists.find(x=>x.name.toLowerCase()===name.toLowerCase());if(!l){l={name,ids:[]};lists.push(l);}if(!l.ids.includes(current.id)){l.ids.push(current.id);LOG.add({section:'vocab',action:'list-add',item:current.id,label:current.de,details:{list:l.name}});}lastList=l.name;saveLast();saveLists();listOptions();renderListPop();updateListBtn();toast(`Added to “${l.name}”`);}
function openPop(){renderListPop();byId('listPop').classList.remove('hidden');byId('listMore').setAttribute('aria-expanded','true');}
function setDefault(i){lastList=lists[i].name;saveLast();renderListPop();updateListBtn();toast(`Quick-add list: “${lastList}”`);}
byId('listMore').addEventListener('click',()=>{if(byId('listPop').classList.contains('hidden'))openPop();else closePop();});
byId('listBtn').addEventListener('click',()=>{if(!current)return;const d=defaultList();if(!d){openPop();return;}closePop();toggleInList(lists.indexOf(d),!d.ids.includes(current.id));});
byId('newListForm').addEventListener('submit',e=>{e.preventDefault();const inp=byId('newListName');createList(inp.value);inp.value='';});
document.addEventListener('click',e=>{const path=e.composedPath();if(!path.includes(byId('listPop'))&&!path.includes(byId('listMore'))&&!path.includes(byId('listBtn')))closePop();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!byId('listPop').classList.contains('hidden')){closePop();byId('listMore').focus();}});
function wrongCount(id){return progress.byId[id]?.wrong||0;}
/* MISTAKES, per direction (13 Dec): a wrong EN → DE answer is a mistake in EN → DE only; a right DE → EN answer does not clear it.
   d[dir].nr = open mistake in that direction · d[dir].w = wrong answers in that direction · needsReview = an open mistake in either */
function wrongDir(id,dir){return progress.byId[id]?.d?.[dir]?.w||0;}
function dNeeds(id,dir){const r=progress.byId[id];if(!r)return false;return progress.dirv?!!(r.d&&r.d[dir]&&r.d[dir].nr):!!r.needsReview;}
function syncNeeds(r){r.needsReview=DIRS.some(d=>!!(r.d&&r.d[d]&&r.d[d].nr));}
function needsFix(id,dirs){return (dirs||DIRS).some(d=>!isArch(id,d)&&dNeeds(id,d));}
function setWC(el,id){const n=wrongCount(id);el.textContent=n?`✗ ${n}`:'–';el.classList.toggle('on',n>0);el.title=`Wrong ${n} time${n===1?'':'s'} in all`+(n?' · '+DIRS.map(d=>`${DIRNAME[d]} ${wrongDir(id,d)}×`).join(' · ')+' (since 25 Nov)':'');}
function setCC(el,id,dir){if(isArch(id,dir)){el.textContent='🗃';el.className='cc';el.title=DIRNAME[dir]+' archived';return;}const s=dstate(id,dir),fx=dNeeds(id,dir);if(fx&&!s.banked){const n=s.c||0;el.textContent=`${n}/${bankTarget(s)}`;el.className='cc fix';el.title=`${DIRNAME[dir]}: open mistake – wrong ${wrongDir(id,dir)}× · correct ${n}×`;return;}if(s.banked){el.textContent='🏦';el.className='cc on';el.title=DIRNAME[dir]+' banked · next reminder '+new Date(s.due).toLocaleDateString();}else{const n=s.c||0;el.textContent=`${n}/${bankTarget(s)}`;el.className='cc'+(n?' on':'');el.title=`${DIRNAME[dir]}: correct ${n}× (banks at ${bankTarget(s)}) · seen ${seenCount(id)}× in total`;}}
function updateWrongPill(){if(!current)return;const n=wrongDir(current.id,currentDirection),e=byId('wrongPill');e.textContent=`Wrong ${n}×`;e.classList.toggle('bad',n>0||dNeeds(current.id,currentDirection));e.title=`Wrong ${n}× in ${DIRNAME[currentDirection]}`+(dNeeds(current.id,currentDirection)?' · an open mistake in this direction':'')+` · ${wrongCount(current.id)}× in all`;document.querySelectorAll(`.wc[data-wid="${current.id}"]`).forEach(el=>setWC(el,current.id));const s=dstate(current.id,currentDirection),rp=byId('rightPill');rp.textContent=s.banked?'🏦 Banked':`✓ ${s.c||0}/${bankTarget(s)}`;rp.className='pill '+(s.banked?'bank':(s.c?'good':''));rp.title=`${DIRNAME[currentDirection]}: correct ${s.c||0}× – ${bankTarget(s)} banks this direction · seen ${seenCount(current.id)}× in total`;document.querySelectorAll(`.cc[data-cid="${current.id}"]`).forEach(el=>setCC(el,current.id,el.dataset.dir));}
function requeue(id){fixing.add(id);queue.push(id);}
function updateProgress(){const pending=new Set(queue.slice(answered?cursor+1:cursor)).size;const done=roundSize-pending;byId('roundCount').textContent=`${Math.min(roundSize,done+(answered?0:1))} / ${roundSize}`;byId('itemsRemaining').textContent=`${pending} remaining`+(fixing.size?` · ${fixing.size} to fix`:'');byId('progressFill').style.width=`${100*done/roundSize}%`;saveSession();}
function renderStats(){byId('statTotal').textContent=vocabulary.length;byId('statDone').textContent=progress.total;byId('statAccuracy').textContent=progress.total?Math.round(100*progress.correct/progress.total)+'%':'—';byId('statStreak').textContent=progress.streak;byId('statBanked').textContent=bankCount();}
/* LEARN BEFORE TESTING: a new word is shown first (🌱 preview), comes back a few cards later as DE → EN (recognise),
   and only after 2 correct answers is it asked EN → DE (write the German). Switch off with the 🌱 setting. */
function needsPreview(id){const r=progress.byId[id];return byId('learnSteps').checked&&!seenCount(id)&&!(r&&r.previewed);}
function learningStage(id){const r=progress.byId[id];if(!byId('learnSteps').checked||(r&&r.skipLearn)||DIRS.some(d=>isBanked(id,d)))return false;return ((r&&r.correct)||0)<2;}
function cardPills(){byId('catPill').textContent=labels[current.cat]+(current.les===LESSONS.length-1?' · 🆕 '+LESSONS[current.les].label:'')+(order==='easy'?' · '+diffTag(difficulty(current)):'');}
function showPreview(){const c=current;previewing=true;answered=false;byId('quizBox').classList.add('previewing');byId('roundText').textContent='🌱 New word';byId('directionPill').textContent='Look first';cardPills();
  const m=c.de.match(/^(der|die|das) (.+)$/);byId('pvDe').innerHTML=m?artSpan(m[1],m[2]):esc(c.de);byId('pvPic').innerHTML=picHTML(c.de,{tint:true});byId('pvEn').textContent=c.en;
  let more='';try{const e=EX.find(c)[0];if(e)more+=`<div class="tip vtip vex"><span class="vtag">Example</span><div class="vexrow"><button type="button" class="speak-mini" data-say="${esc(e.de)}" title="Listen">🔊</button><div><div class="vexde" lang="de">${EX.mark(c,e.de)}</div><div class="vexen">${esc(e.en)}</div></div></div></div>`;}catch(err){console.error(err);}
  const n=gById[c.id];if(n){const r=ruleOf(n),t=r?tipHTML(n):null,pl=typeof plLine==='function'?plLine(c.id,!r):'';if(t||pl)more+=`<div class="tip vtip ${t?t.cls:''}"><span class="vtag">${t?'der · die · das':'Plural'}</span>${t?t.html:''}${pl}</div>`;}
  const pm=byId('pvMore');pm.innerHTML=(window.ygBtnHTML?ygBtnHTML(c.de,'vocab',c.id):'')+more;pm.querySelectorAll('[data-say]').forEach(b=>b.addEventListener('click',()=>speak(b.dataset.say)));
  updateProgress();updateWrongPill();closePop();if(byId('autoSay').checked)speak(c.de);setTimeout(()=>byId('pvGo').focus({preventScroll:true}),50);}
function endPreview(know){if(!previewing||!current)return;previewing=false;byId('quizBox').classList.remove('previewing');const c=current,r=progress.byId[c.id]||{correct:0,wrong:0};r.previewed=true;if(know)r.skipLearn=true;progress.byId[c.id]=r;save();
  LOG.add({section:'vocab',action:'preview',item:c.id,label:c.de,given:know?'knew it':'learned'});
  if(know){showQuestion();return;}queue.splice(Math.min(cursor+3,queue.length),0,c.id);cursor++;showQuestion();showTop(document.querySelector('#quizBox .question'));}
function showQuestion(){current=vocabulary[Number(queue[cursor])];previewing=false;byId('quizBox').classList.remove('previewing');if(needsPreview(current.id)){showPreview();return;}const learnNow=learningStage(current.id)&&!isArch(current.id,'de-en');{const av=availDirs(current.id),fx=av.filter(d=>dNeeds(current.id,d)),open=DIRS.filter(d=>!isArch(current.id,d)),any=a=>a[Math.floor(Math.random()*a.length)];   // a direction with an open mistake comes first
  currentDirection=learnNow?'de-en':fx.length?any(fx):av.length?any(av):direction!=='mixed'&&!isArch(current.id,direction)?direction:open.length?any(open):'en-de';}answered=false;hintVisible=false;byId('promptLabel').textContent=currentDirection==='en-de'?'Translate into German':'Translate into English';byId('prompt').textContent=currentDirection==='en-de'?current.en:current.de;byId('vPic').innerHTML=currentDirection==='en-de'?picHTML(current.de):'';   // DE → EN: the picture would give the answer away, so it comes with the feedback
byId('directionPill').textContent=currentDirection==='en-de'?'EN → DE':'DE → EN';cardPills();byId('promptClue').textContent=isNoun(current)&&currentDirection==='en-de'&&byId('articles').checked?'Include the German article (der / die / das).':'';byId('speakBtn').classList.toggle('hidden',currentDirection!=='de-en');byId('ygBtn').classList.toggle('hidden',currentDirection!=='de-en'||!(window.ygUseful&&ygUseful(current.de)));byId('answer').value='';byId('answer').disabled=false;byId('answer').placeholder=currentDirection==='en-de'?'Write in German…':'Write in English…';byId('answer').lang=currentDirection==='en-de'?'de':'en';byId('checkBtn').disabled=false;byId('checkBtn').classList.remove('hidden');byId('hintBtn').disabled=false;byId('revealBtn').disabled=false;byId('skipBtn').classList.remove('hidden');byId('nextBtn').classList.add('hidden');byId('feedback').className='answer-feedback';byId('feedback').textContent='';byId('roundText').textContent=isDue(current.id,currentDirection)?'🏦 Reminder':learnNow?'🌱 Learning – recognise it first':'Practice round';updateProgress();closePop();updateListBtn();updateWrongPill();updateArchBtn();LOG.shown('vocab');setTimeout(()=>byId('answer').focus(),50);}
function renderQuestion(){const empty=queue.length===0;byId('quizBox').classList.toggle('hidden',empty);byId('emptyBox').classList.toggle('hidden',!empty);if(empty){byId('emptyDesc').textContent=topic==='mistakes'?'No mistakes left to review – all fixed! 🎉 Practice other topics to find more.':topic.startsWith('list:')?'This list is empty. While practicing, use “＋ Add to list” to put words in it.':topic==='archived'?'The Archive is empty. Use “🗃 Archive” on a card to set it aside here.':topic==='banked'?'No banked words yet – answer a word correctly 8 times to bank it.':basePool().length?'Everything here is banked 🏦 – words come back as reminders when due. Pick “🏦 Banked words” to review them anyway.':'No cards match your selection.';return;}showQuestion();}
function feedback(type,title,solution,note){const f=byId('feedback');f.className='answer-feedback '+type;f.replaceChildren();const b=document.createElement('strong');b.textContent=title;f.appendChild(b);const d=document.createElement('div');d.className='solution';d.textContent=solution;f.appendChild(d);if(note){const n=document.createElement('div');n.className='feedback-note';n.textContent=note;f.appendChild(n);}}
/* record one translation answer in the saved progress → the note for the feedback (also used by 🎯 Heute).
   res: correct | almost | wrong | revealed */
function vocabScore(c,dir,res){const record=progress.byId[c.id]||{correct:0,wrong:0};record.seen=seenCount(c.id)+1;const ds=dmut(record,dir);ds.seen=(ds.seen||0)+1;let note='';if(res!=='revealed')progress.total++;
  if(res==='correct'){progress.correct++;progress.streak++;record.correct=(record.correct||0)+1;ds.nr=false;syncNeeds(record);note=afterCorrect(ds,dir,c.id);}
  else if(res==='almost'){progress.correct++;progress.streak++;record.almost=(record.almost||0)+1;}
  else{progress.streak=0;record.wrong=(record.wrong||0)+1;ds.w=(ds.w||0)+1;ds.nr=true;syncNeeds(record);note=afterWrong(ds,dir);}   // a mistake in this direction only
  progress.byId[c.id]=record;save();return note;}
function complete(isCorrect,isSkipped,info){if(answered)return;const almost=!isCorrect&&!isSkipped&&info&&info.res==='almost';answered=true;const target=currentDirection==='en-de'?'de':'en';const correctText=target==='de'?current.de:current.en;const note=vocabScore(current,currentDirection,isSkipped?'revealed':isCorrect?'correct':almost?'almost':'wrong');if(!isSkipped){if(isCorrect){fixing.delete(current.id);feedback('good','✓ Correct!',correctText,note+(info&&info.typo?' (Small typo – counted as correct.)':'')+(info&&info.numNote?' '+info.numNote:'')+(info&&info.loose?' (Right meaning in other words – counted as correct.)':'')+(info&&info.syn?` (Right – that is also the meaning of ${info.syn.de}.)`:'')+(info&&info.uml?' Counted as correct – but remember the umlaut (ä ö ü) / ß when you write it.':''));}else if(almost){requeue(current.id);almostFeedback(info,correctText);}else{requeue(current.id);feedback('bad','Not quite. The expected answer is:',correctText,(info&&info.gram?info.gram+' ':'')+note);}}else{requeue(current.id);feedback('neutral','Answer revealed:',correctText,note);}let ex=null;try{ex=addExample();}catch(e){console.error(e);}if(!isCorrect&&!isSkipped)addSpellTip(byId('answer').value);addGenderTip();addPic();LOG.vocab(current,currentDirection,isCorrect?'correct':almost?'almost':isSkipped?'revealed':'wrong',byId('answer').value,info);renderStats();updateWrongPill();byId('speakBtn').classList.remove('hidden');byId('ygBtn').classList.toggle('hidden',!(window.ygUseful&&ygUseful(current.de)));{const card=current,exDe=ex&&byId('autoSayEx').checked?ex.de:'',sayEx=()=>{if(current===card&&answered)speak(exDe);};if(byId('autoSay').checked)speak(card.de,exDe?()=>setTimeout(sayEx,450):null);else if(exDe)sayEx();}byId('answer').disabled=true;byId('checkBtn').classList.add('hidden');byId('hintBtn').disabled=true;byId('revealBtn').disabled=true;byId('skipBtn').classList.add('hidden');byId('nextBtn').classList.remove('hidden');byId('nextBtn').textContent=cursor===queue.length-1?'New round ↻':'Next →';updateProgress();byId('nextBtn').focus({preventScroll:true});}
function almostFeedback(info,correctText){const given=byId('answer').value.trim(),art=/article/.test(info.kind);
  feedback('almost',art?'≈ Almost! Right word – check the article:':'≈ Almost! Just a small spelling mistake:',correctText,'');
  const d=document.createElement('div');d.className='feedback-note';
  d.innerHTML=art?`You wrote “${esc(given)}”. Learn it with its article: <b>${esc(correctText)}</b>.`+(gById[current.id]?' It is now on your 🎨 der · die · das mistakes list.':''):`Your answer: “${esc(given)}” → correct: <span class="vdiff">${diffMark(given.replace(/^(der|die|das) /i,''),String(info.exp||correctText).replace(/^(der|die|das) /,''))}</span>`;
  byId('feedback').append(d);d.insertAdjacentHTML('afterend','<div class="feedback-note" style="font-weight:600">It comes back once more in this round. It does not count as a mistake.</div>');
  if(art&&gById[current.id]&&typeof gRec==='function'){const g=gRec(current.id);g.w++;g.s=0;gSave();}}
/* SPELLING RULES for the slips in your own answers (zwai, drai, sied, seibenzig, korrect, wachen, numer, studentinen):
   if one rule's fix brings your answer closer to the right one, that rule is shown under the answer */
const SPELL=[
 {x:'ei',bad:['ai','ie','ay','ey'],t:'<b>ei</b> sounds like English “eye” and is written <b>ei</b>: zwei, drei, Freitag, ihr seid.'},
 {x:'ie',bad:['ei','ee','ea'],t:'<b>ie</b> is a long “ee” sound and is written <b>ie</b>: sie, vier, spielen, siebzig.'},
 {x:'sch',bad:['sh','ch'],t:'The “sh” sound is written <b>sch</b>: waschen, Schule, schön.'},
 {x:'eu',bad:['oi','oy'],t:'The “oy” sound is written <b>eu</b> (or äu): heute, neu, Freund.'},
 {x:'k',bad:['c'],t:'German writes <b>k</b> where English often has c: Kaffee, Kanada, korrekt, Projektor.'}];
function spellTip(given,expected){const g=norm(given),e=norm(expected);if(!g||g===e)return '';const d0=dEdit(g,e),better=g2=>dEdit(g2,e)<d0;
  if(d0>Math.max(2,Math.round(e.length*.25)))return '';   // a different word, not a spelling slip
  for(const r of SPELL){if(!e.includes(r.x))continue;for(const b of r.bad){for(let i=g.indexOf(b);i>=0;i=g.indexOf(b,i+1)){if(r.x==='k'&&g[i+1]==='h')continue;if(better(g.slice(0,i)+r.x+g.slice(i+b.length)))return r.t;}}}
  for(const dd of new Set(e.match(/([bdfgklmnprst])\1/g)||[]))for(let i=0;i<g.length;i++)if(g[i]===dd[0]&&g[i+1]!==dd[0]&&g[i-1]!==dd[0]&&better(g.slice(0,i)+dd[0]+g.slice(i)))return `Double letter: <b>${dd}</b> – a double consonant makes the vowel before it short.`;
  return '';}
function addSpellTip(given){if(currentDirection!=='en-de')return;const t=spellTip(String(given||'').replace(/^(der|die|das) /i,''),current.de.replace(/^(der|die|das) /,''));if(!t)return;const d=document.createElement('div');d.className='tip vtip';d.innerHTML='<span class="vtag">Spelling</span>✍️ '+t;byId('feedback').appendChild(d);}
/* the picture: coloured by its article after the answer; in DE → EN it first appears here, next to the answer */
function addPic(){const r=picFor(current.de);if(!r)return;if(currentDirection==='en-de')picTint(byId('vPic'),r.art);else byId('feedback').insertAdjacentHTML('afterbegin',picHTML(r,{tint:true,cls:'fbpic'}));}
function addGenderTip(){const n=gById[current.id];if(!n)return;const r=ruleOf(n),pl=typeof plLine==='function'?plLine(current.id,!ruleOf(n)):'';if(!r&&!pl)return;const t=r?tipHTML(n):{cls:'',html:''};const d=document.createElement('div');d.className='tip vtip '+t.cls;d.innerHTML=`<span class="vtag">${r?'der · die · das':'Plural'}</span>`+t.html+pl;byId('feedback').appendChild(d);}
function checkAnswer(){if(!current||answered||previewing)return;const val=byId('answer').value;if(!val.trim()){toast('Type an answer or choose Reveal answer.');return;}const target=currentDirection==='en-de'?'de':'en';const j=target==='de'?deJudge(val,current):enJudge(val,current);if(j.res==='correct'&&target==='de'&&/[äöüßÄÖÜ]/.test(current.de+current.deAlt.join(''))&&!aliases(current,'de').some(a=>norm(a,1)===norm(val,1)||norm(a,1)===norm(val.replace(/ss/g,'ß'),1)))j.uml=true;complete(j.res==='correct',false,j);}
function next(){if(!answered)return;cursor++;if(cursor>=queue.length){toast(topic==='mistakes'?'All mistakes fixed! 🎉':'Round completed – every mistake fixed! Starting a new round.');newRound();}else showQuestion();showTop(document.querySelector('#quizBox .question'));}
function showHint(){if(!current||answered)return;LOG.hint('vocab',current.id);const s=currentDirection==='en-de'?current.de:current.en;const bits=s.split(/\s+/).map(w=>{const n=w.length;return n<=2?w[0]+'•':w.slice(0,Math.min(2,n-1))+'•'.repeat(Math.max(1,n-2));}).join(' ');byId('promptClue').textContent=`Hint: ${bits}`;hintVisible=true;byId('hintBtn').disabled=true;}
byId('answerForm').addEventListener('submit',e=>{e.preventDefault();if(answered)next();else checkAnswer();});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&previewing&&activeTab==='vocab'&&!(e.target.closest&&e.target.closest('input,select,textarea,#pvKnow,#pvSay,.speak-mini'))){e.preventDefault();endPreview(false);return;}if(e.key==='Enter'&&answered&&activeTab==='vocab'&&!e.target.closest('#listPop,#listBtn,#listMore,#speakBtn')&&document.activeElement!==byId('search')&&document.activeElement!==byId('bankCategory')&&document.activeElement!==byId('bankSort')&&document.activeElement!==byId('category')){e.preventDefault();next();}});
byId('nextBtn').addEventListener('click',next);byId('archBtn').addEventListener('click',archiveCurrent);byId('hintBtn').addEventListener('click',showHint);byId('revealBtn').addEventListener('click',()=>complete(false,true));byId('skipBtn').addEventListener('click',()=>{if(!current||answered)return;LOG.vocab(current,currentDirection,'skipped',byId('answer').value);progress.streak=0;const r=progress.byId[current.id]||{correct:0,wrong:0};r.seen=seenCount(current.id)+1;{const s=dmut(r,currentDirection);s.seen=(s.seen||0)+1;s.nr=true;}syncNeeds(r);progress.byId[current.id]=r;requeue(current.id);save();renderStats();cursor++;if(cursor>=queue.length)newRound();else showQuestion();});byId('speakBtn').addEventListener('click',()=>current&&speak(current.de));
document.querySelectorAll('[data-mode]').forEach(btn=>btn.addEventListener('click',()=>{direction=btn.dataset.mode;document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));newRound();}));byId('category').addEventListener('change',e=>{topic=e.target.value;newRound();});byId('caseStrict').addEventListener('change',saveSession);byId('autoSay').addEventListener('change',saveSession);byId('autoSayEx').addEventListener('change',saveSession);byId('learnSteps').addEventListener('change',()=>{saveSession();if(current&&!answered)renderQuestion();});byId('roundLimit').addEventListener('change',e=>{roundLimit=Number(e.target.value)||0;newRound();toast(roundLimit?`Rounds of ${roundLimit} cards – at most ${Math.max(3,Math.ceil(roundLimit/3))} new words each.`:'Rounds with the whole topic.');});byId('pvGo').addEventListener('click',()=>endPreview(false));byId('pvKnow').addEventListener('click',()=>endPreview(true));byId('pvSay').addEventListener('click',()=>current&&speak(current.de));byId('articles').addEventListener('change',()=>{saveSession();if(current&&!answered)renderQuestion();});byId('shuffleBtn').addEventListener('click',()=>{newRound();toast('Shuffled a new round.');});byId('allTopicsBtn').addEventListener('click',()=>{topic='all';byId('category').value='all';newRound();});byId('resetBtn').addEventListener('click',()=>{if(!confirm('Delete all saved answers and mistakes for this practice page?'))return;progress={total:0,correct:0,streak:0,byId:{},dirv:2};save();renderStats();newRound();renderBank();toast('Progress reset.');});
function renderBank(){const q=norm(byId('search').value);const cat=byId('bankCategory').value;const filtered=vocabulary.filter(c=>(cat==='all'||c.cat===cat||(cat.startsWith('les:')&&c.les===Number(cat.slice(4)))||(cat==='banked'&&isBanked(c.id))||(cat==='archived'&&archAny(c.id)))&&(!q||norm(c.de).includes(q)||norm(c.en).includes(q)));const srt=byId('bankSort').value;if(srt==='least')filtered.sort((a,b)=>seenCount(a.id)-seenCount(b.id));else if(srt==='wrong')filtered.sort((a,b)=>wrongCount(b.id)-wrongCount(a.id));else if(srt==='recent')filtered.sort((a,b)=>b.les-a.les);else if(srt==='easy'){const D={};filtered.forEach(c=>{D[c.id]=difficulty(c);});filtered.sort((a,b)=>D[a.id]-D[b.id]);}byId('bankCount').textContent=`${filtered.length} of ${vocabulary.length} entries`;const root=byId('wordtable');root.replaceChildren();const hd=document.createElement('div');hd.className='wordrow wordhead';['German','English','EN→DE','DE→EN','✗','',''].forEach(t=>{const x=document.createElement('div');x.textContent=t;hd.append(x);});root.append(hd);const frag=document.createDocumentFragment();filtered.slice(0,350).forEach(c=>{const r=document.createElement('div');r.className='wordrow';const de=document.createElement('div');de.textContent=c.de;de.insertAdjacentHTML('afterbegin',picHTML(c.de,{cls:'mini'}));histLink(de,'vocab',c.id);const en=document.createElement('div');en.className='en';en.textContent=c.en;const s=document.createElement('button');s.type='button';s.className='speak-mini';s.textContent='♫';s.title='Hear German pronunciation';s.setAttribute('aria-label','Pronounce '+c.de);s.addEventListener('click',()=>speak(c.de));const wc=document.createElement('div');wc.className='wc';wc.dataset.wid=c.id;setWC(wc,c.id);const cc=DIRS.map(dr=>{const e=document.createElement('div');e.dataset.cid=c.id;e.dataset.dir=dr;setCC(e,c.id,dr);return e;});const ab=document.createElement('button');ab.type='button';ab.className='speak-mini arch';ab.dataset.aid=c.id;ab.addEventListener('click',()=>libArchive(c.id));r.append(de,en,...cc,wc,s,ab);setArchBtn(ab,c.id);frag.append(r);});root.append(frag);if(filtered.length>350){const n=document.createElement('p');n.className='hintline';n.textContent='Showing first 350 results. Narrow your search to see more.';root.append(n);}}
document.querySelectorAll('[data-order]').forEach(btn=>btn.addEventListener('click',()=>{order=btn.dataset.order;document.querySelectorAll('[data-order]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));newRound();toast(order==='easy'?'Easiest first: familiar-looking, short words and words you know well come first – long words, sentences and your mistakes come last.':order==='least'?'Least-seen cards first.':order==='recent'?'Newest lesson first, then older ones (shuffled within each lesson).':'Shuffled order.');}));
byId('bankSort').addEventListener('change',renderBank);byId('search').addEventListener('input',renderBank);byId('bankCategory').addEventListener('change',renderBank);

/* MIGRATION to per-direction archive and mistakes (13 Dec) – once, from your learning history:
   – an old archive entry goes to the direction you were practising when you archived it (the answers around it in that session,
     or the question it came from in 🎯 Heute); if that can't be told, both directions stay archived;
   – each direction's open mistake and wrong count come from your answers in that direction: the last one decides
     (old answers are judged with today's checker, as in js/review.js). */
function migrateDirs(){const EVS=LOG.all(),V=EVS.filter(e=>e.section==='vocab'&&e.action==='answer'&&DIRS.includes(e.mode)),res=e=>{try{return SRS.effRes(e);}catch(x){return e.result;}};let msg='';
  if(archLegacy.length){const n={'en-de':0,'de-en':0,both:0};
    archLegacy.forEach(id=>{const ev=EVS.filter(e=>e.section==='vocab'&&String(e.item)===id&&(e.action==='archive'||e.action==='restore')),a=ev[ev.length-1];let dir=null;
      if(a&&a.action==='archive'){const det=a.details||{};
        if(DIRS.includes(det.dir))dir=det.dir;
        else if(det.via==='heute'){const q=V.filter(e=>String(e.item)===id&&e.session===a.session&&e.ts<=a.ts);if(q.length)dir=q[q.length-1].mode;}
        else{const m=new Set(V.filter(e=>e.session===a.session&&Math.abs(e.ts-a.ts)<=20*60e3&&!(e.details&&e.details.via)).map(e=>e.mode));if(m.size===1)dir=[...m][0];}}
      if(dir){archived.delete(id+':'+DIRS.find(x=>x!==dir));n[dir]++;}else n.both++;});
    archLegacy=[];saveArch();
    msg=`🗃 The vocabulary archive now works per direction: ${n['de-en']} word${n['de-en']===1?'':'s'} stay archived for DE → EN only, ${n['en-de']} for EN → DE only`+(n.both?`, ${n.both} for both`:'')+'.';}
  if(!progress.dirv){const st={};
    V.forEach(e=>{const r=res(e),o=st[e.item]=st[e.item]||{},x=o[e.mode]=o[e.mode]||{w:0,nr:null};
      if(r==='correct')x.nr=false;else if(r==='wrong'||r==='revealed'||r==='skipped'){x.nr=true;if(r!=='skipped')x.w++;}});
    Object.entries(progress.byId).forEach(([id,r])=>{if(!r||typeof r!=='object'||!vocabulary[Number(id)])return;const s=st[id];r.d=r.d||{};
      DIRS.forEach(dir=>{const x=s&&s[dir];if(!x&&!(s===undefined&&r.needsReview))return;const ds=r.d[dir]||(r.d[dir]={c:0});
        if(x){ds.w=Math.max(ds.w||0,x.w);if(x.nr!=null)ds.nr=x.nr;}
        else if(ds.seen||!DIRS.some(d=>r.d[d]&&r.d[d].seen))ds.nr=true;});   // no history at all (before 25 Nov): the old mistake counts where you had practised it
      syncNeeds(r);});
    progress.dirv=2;save();}
  return msg;}
LOG.ready(()=>{try{const m=migrateDirs();renderStats();renderBank();if(current&&!answered&&!previewing){updateArchBtn();updateWrongPill();}if(m)setTimeout(()=>toast(m),600);}catch(e){console.error(e);}});
