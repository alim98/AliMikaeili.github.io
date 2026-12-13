/* 🎬 YOUGLISH – hear a word said by real people in YouTube videos (the official youglish.com widget, needs internet).
   Nothing is loaded until you press a 🎬 button. Then a window opens with the clips; ⏭ in the player goes to the next one.
   The widget shows "powered by YouGlish.com" itself; the window links to YouTube's terms and Google's privacy policy,
   as YouGlish's developer policy asks.
   Buttons: #ygBtn (📚 Vocabulary card) and any element with data-yg="German" (data-ygsec = section, data-ygid = item for the log).
*/
const YGS={loading:false,widget:null,q:'',total:0};   // not “YG”: that name belongs to YouGlish's own script
const ygOpen_=()=>!byId('ygPop').classList.contains('hidden');
/* what to search for: the German without "(…)" notes and end punctuation; sentences longer than 5 words rarely have clips */
function ygQuery(de){return String(de||'').replace(/\([^)]*\)/g,' ').replace(/[.!?¿¡…]+\s*$/,'').replace(/\s+/g,' ').trim();}
function ygUseful(de){const q=ygQuery(de);return !!q&&q.split(' ').length<=5&&!/^\d+$/.test(q);}
function ygBtnHTML(de,sec,id){return ygUseful(de)?`<button type="button" class="linkbutton ygline" data-yg="${esc(de)}" data-ygsec="${esc(sec||'')}" data-ygid="${esc(id??'')}">🎬 Hear “${esc(ygQuery(de))}” in real videos</button>`:'';}
function ygStatus(t){byId('ygCount').textContent=t;}
function ygOpen(de,sec,id){const q=ygQuery(de);if(!q)return;YGS.q=q;YGS.total=0;
  byId('ygWord').textContent=q;byId('ygLink').href='https://youglish.com/pronounce/'+encodeURIComponent(q.replace(/ /g,'_'))+'/german';
  byId('ygPop').classList.remove('hidden');ygStatus(navigator.onLine===false?'You seem to be offline – YouGlish needs internet.':'Searching for videos …');
  LOG.add({section:sec||'vocab',action:'listen',item:id!=null&&id!==''?String(id):undefined,label:q,mode:'youglish'});
  if(YGS.widget)YGS.widget.fetch(q,'german');else ygLoad();
  setTimeout(()=>byId('ygClose').focus(),30);}
function ygLoad(){if(YGS.loading)return;YGS.loading=true;
  window.onYouglishAPIReady=()=>{try{YGS.widget=new window.YG.Widget('ygWidget',{width:Math.max(260,Math.min(560,innerWidth-56)),components:88,autoStart:1,   // 88 = captions + speed + control buttons
    events:{onFetchDone:e=>{YGS.total=e.totalResult||0;ygStatus(YGS.total?`${YGS.total} videos · ⏭ in the player = the next one`:`No videos found for “${YGS.q}”. Try the word without its article on youglish.com.`);},
      onVideoChange:e=>{if(YGS.total)ygStatus(`Video ${e.trackNumber} of ${YGS.total} · ⏭ = the next one · ↻ = again`);},
      onError:e=>ygStatus(e&&e.code===3?'YouGlish did not answer in time. Check your internet connection.':'The video player could not start. Open it on youglish.com instead.')}});
    YGS.widget.fetch(YGS.q,'german');}catch(err){console.error(err);ygStatus('YouGlish could not start here. Open it on youglish.com instead.');}};
  const t=document.createElement('script');t.src='https://youglish.com/public/emb/widget.js';t.async=true;
  t.onerror=()=>{YGS.loading=false;ygStatus('YouGlish could not be loaded – are you online? You can still open it on youglish.com.');};document.head.append(t);}
function ygClose(){if(!ygOpen_())return;byId('ygPop').classList.add('hidden');try{YGS.widget&&YGS.widget.pause();}catch(e){}}
/* while the window is open, keys belong to it (Enter must not jump to the next card) */
document.addEventListener('keydown',e=>{if(!ygOpen_())return;if(e.key==='Escape'){e.preventDefault();ygClose();}e.stopImmediatePropagation();},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-yg]');if(b){e.preventDefault();ygOpen(b.dataset.yg,b.dataset.ygsec,b.dataset.ygid);}});
byId('ygClose').addEventListener('click',ygClose);
byId('ygPop').addEventListener('click',e=>{if(e.target===byId('ygPop'))ygClose();});
byId('ygBtn').addEventListener('click',()=>{if(current)ygOpen(current.de,'vocab',current.id);});
