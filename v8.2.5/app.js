const VERSION="8.2.5";
const WORDS=[{"word":"apple","emoji":"🍎","letter":"A","thai":"แอป-เพิล"},{"word":"ant","emoji":"🐜","letter":"A","thai":"แอนท์"},{"word":"alligator","emoji":"🐊","letter":"A","thai":"แอล-ลิ-เก-เทอร์"},{"word":"bear","emoji":"🐻","letter":"B","thai":"แบร์"},{"word":"box","emoji":"📦","letter":"B","thai":"บ็อกซ์"},{"word":"bee","emoji":"🐝","letter":"B","thai":"บี"},{"word":"cat","emoji":"🐱","letter":"C","thai":"แคท"},{"word":"car","emoji":"🚗","letter":"C","thai":"คาร์"},{"word":"cot","emoji":"🛏️","letter":"C","thai":"ค็อท"},{"word":"dog","emoji":"🐶","letter":"D","thai":"ด็อก"},{"word":"dad","emoji":"👨","letter":"D","thai":"แดด"},{"word":"door","emoji":"🚪","letter":"D","thai":"ดอร์"},{"word":"elephant","emoji":"🐘","letter":"E","thai":"เอล-ละ-เฟินท์"},{"word":"egg","emoji":"🥚","letter":"E","thai":"เอ็ก"},{"word":"eight","emoji":"8️⃣","letter":"E","thai":"เอท"},{"word":"fox","emoji":"🦊","letter":"F","thai":"ฟ็อกซ์"},{"word":"fish","emoji":"🐟","letter":"F","thai":"ฟิช"},{"word":"fan","emoji":"🌀","letter":"F","thai":"แฟน"},{"word":"girl","emoji":"👧","letter":"G","thai":"เกิร์ล"},{"word":"goat","emoji":"🐐","letter":"G","thai":"โกท"},{"word":"gift","emoji":"🎁","letter":"G","thai":"กิฟท์"},{"word":"hat","emoji":"👒","letter":"H","thai":"แฮท"},{"word":"horse","emoji":"🐴","letter":"H","thai":"ฮอร์ส"},{"word":"hand","emoji":"✋","letter":"H","thai":"แฮนด์"},{"word":"insect","emoji":"🦗","letter":"I","thai":"อิน-เซ็กท์"},{"word":"iguana","emoji":"🦎","letter":"I","thai":"อิ-กวา-นะ"},{"word":"igloo","emoji":"🧊","letter":"I","thai":"อิก-ลู"},{"word":"jam","emoji":"🍓","letter":"J","thai":"แจม"},{"word":"jet","emoji":"✈️","letter":"J","thai":"เจ็ต"},{"word":"juice","emoji":"🧃","letter":"J","thai":"จูซ"},{"word":"king","emoji":"🤴","letter":"K","thai":"คิง"},{"word":"key","emoji":"🔑","letter":"K","thai":"คี"},{"word":"koala","emoji":"🐨","letter":"K","thai":"โค-อา-ละ"},{"word":"lion","emoji":"🦁","letter":"L","thai":"ไล-อัน"},{"word":"lemon","emoji":"🍋","letter":"L","thai":"เลม-เมิน"},{"word":"lamp","emoji":"💡","letter":"L","thai":"แลมพ์"},{"word":"mom","emoji":"👩","letter":"M","thai":"มอม"},{"word":"milk","emoji":"🥛","letter":"M","thai":"มิลค์"},{"word":"mitten","emoji":"🧤","letter":"M","thai":"มิท-เทิน"},{"word":"nurse","emoji":"👩‍⚕️","letter":"N","thai":"เนิร์ส"},{"word":"neck","emoji":"🧍","letter":"N","thai":"เน็ก"},{"word":"net","emoji":"🥅","letter":"N","thai":"เน็ต"},{"word":"otter","emoji":"🦦","letter":"O","thai":"ออท-เทอร์"},{"word":"octopus","emoji":"🐙","letter":"O","thai":"อ็อค-ทะ-พัส"},{"word":"ox","emoji":"🐂","letter":"O","thai":"อ็อกซ์"},{"word":"pen","emoji":"🖊️","letter":"P","thai":"เพ็น"},{"word":"pot","emoji":"🍲","letter":"P","thai":"พ็อท"},{"word":"pink","emoji":"🩷","letter":"P","thai":"พิงก์"},{"word":"queen","emoji":"👸","letter":"Q","thai":"ควีน"},{"word":"quilt","emoji":"🧵","letter":"Q","thai":"ควิลท์"},{"word":"quarter","emoji":"🪙","letter":"Q","thai":"ควอร์-เทอร์"},{"word":"red","emoji":"🔴","letter":"R","thai":"เรด"},{"word":"ring","emoji":"💍","letter":"R","thai":"ริง"},{"word":"rock","emoji":"🪨","letter":"R","thai":"ร็อก"},{"word":"kitchen","emoji":"🍳","letter":"K","thai":"คิท-เชิน"},{"word":"yellow","emoji":"🟡","letter":"Y","thai":"เยล-โล"},{"word":"pull","emoji":"🪢","letter":"P","thai":"พูล"},{"word":"smell","emoji":"👃","letter":"S","thai":"สเมล"},{"word":"jump","emoji":"🤸","letter":"J","thai":"จัมพ์"},{"word":"umbrella","emoji":"☂️","letter":"U","thai":"อัม-เบรล-ละ"},{"word":"school","emoji":"🏫","letter":"S","thai":"สคูล"},{"word":"book","emoji":"📖","letter":"B","thai":"บุ๊ก"},{"word":"kind","emoji":"🤝","letter":"K","thai":"ไคนด์"},{"word":"zebra","emoji":"🦓","letter":"Z","thai":"ซี-บร่า"},{"word":"temple","emoji":"🛕","letter":"T","thai":"เท็ม-เพิล"},{"word":"pick","emoji":"🤏","letter":"P","thai":"พิค"},{"word":"tall","emoji":"📏","letter":"T","thai":"ทอล"},{"word":"walk","emoji":"🚶","letter":"W","thai":"วอล์ค"},{"word":"rose","emoji":"🌹","letter":"R","thai":"โรซ"},{"word":"wagon","emoji":"🛒","letter":"W","thai":"แวก-เกิน"},{"word":"small","emoji":"🐜","letter":"S","thai":"สมอล"},{"word":"bike","emoji":"🚲","letter":"B","thai":"ไบค์"},{"word":"bird","emoji":"🐦","letter":"B","thai":"เบิร์ด"},{"word":"boat","emoji":"⛵","letter":"B","thai":"โบท"},{"word":"barn","emoji":"🏠","letter":"B","thai":"บาร์น"},{"word":"cake","emoji":"🎂","letter":"C","thai":"เค้ก"},{"word":"play","emoji":"🧸","letter":"P","thai":"เพลย์"},{"word":"read","emoji":"📖","letter":"R","thai":"รีด"},{"word":"rope","emoji":"🪢","letter":"R","thai":"โรพ"},{"word":"soccer","emoji":"⚽","letter":"S","thai":"ซอค-เคอร์"},{"word":"soap","emoji":"🧼","letter":"S","thai":"โซพ"},{"word":"sock","emoji":"🧦","letter":"S","thai":"ซ็อค"},{"word":"snow","emoji":"❄️","letter":"S","thai":"สโนว์"},{"word":"skirt","emoji":"👗","letter":"S","thai":"สเกิร์ต"},{"word":"six","emoji":"6️⃣","letter":"S","thai":"ซิกซ์"},{"word":"sky","emoji":"☁️","letter":"S","thai":"สกาย"},{"word":"star","emoji":"⭐","letter":"S","thai":"สตาร์"},{"word":"summer","emoji":"☀️","letter":"S","thai":"ซัม-เมอร์"},{"word":"sun","emoji":"🌞","letter":"S","thai":"ซัน"},{"word":"tape","emoji":"🧻","letter":"T","thai":"เทพ"},{"word":"teacher","emoji":"👩‍🏫","letter":"T","thai":"ที-เชอร์"},{"word":"tiger","emoji":"🐯","letter":"T","thai":"ไท-เกอร์"},{"word":"toe","emoji":"🦶","letter":"T","thai":"โท"},{"word":"toy","emoji":"🧸","letter":"T","thai":"ทอย"},{"word":"tree","emoji":"🌳","letter":"T","thai":"ทรี"},{"word":"under","emoji":"⬇️","letter":"U","thai":"อัน-เดอร์"},{"word":"up","emoji":"⬆️","letter":"U","thai":"อัพ"},{"word":"van","emoji":"🚐","letter":"V","thai":"แวน"},{"word":"vase","emoji":"🏺","letter":"V","thai":"เวซ"},{"word":"vet","emoji":"🧑‍⚕️","letter":"V","thai":"เว็ท"},{"word":"vacuum","emoji":"🧹","letter":"V","thai":"แวค-คิวม"},{"word":"wall","emoji":"🧱","letter":"W","thai":"วอล"},{"word":"water","emoji":"💧","letter":"W","thai":"วอ-เทอร์"},{"word":"window","emoji":"🪟","letter":"W","thai":"วิน-โดว์"},{"word":"wolf","emoji":"🐺","letter":"W","thai":"วูล์ฟ"},{"word":"xylophone","emoji":"🎼","letter":"X","thai":"ไซ-ละ-โฟน"},{"word":"yarn","emoji":"🧶","letter":"Y","thai":"ยาร์น"},{"word":"zipper","emoji":"🤐","letter":"Z","thai":"ซิพ-เพอร์"},{"word":"zoo","emoji":"🦁","letter":"Z","thai":"ซู"}];
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const KEY = 'englishAdventureV8';
const VOICE_PREF_KEY = 'englishAdventureAppleVoiceV8';
const AUDIO_VERSION = VERSION;
const LETTER_SPEECH = {A:'ay',B:'bee',C:'see',D:'dee',E:'ee',F:'eff',G:'gee',H:'aitch',I:'eye',J:'jay',K:'kay',L:'ell',M:'em',N:'en',O:'oh',P:'pee',Q:'cue',R:'are',S:'ess',T:'tee',U:'you',V:'vee',W:'double you',X:'ex',Y:'why',Z:'zee'};
let storageWritable = true;
let recoveryText = '';
let appleVoices = [], selectedVoiceName = '', selectedVoiceRate = .72;
function notice(id, text) { const node = $('#'+id); if(node){node.textContent=text;node.hidden=!text;} }
function readStorage(key) { try{return localStorage.getItem(key);}catch{storageWritable=false;return null;} }
function writeStorage(key, value) { try{localStorage.setItem(key,value);return true;}catch{notice('storageStatus','ยังบันทึกข้อมูลในเครื่องไม่ได้ ผลรอบนี้จะอยู่จนกว่าจะปิดหน้า กรุณาสำรองผลการเรียน');return false;} }
function loadProgress() {
  const raw=readStorage(KEY); if(!raw)return {};
  try{
    const parsed=JSON.parse(raw);
    if(!parsed||Array.isArray(parsed)||typeof parsed!=='object')throw Error('Invalid progress');
    const clean={};let changed=false;
    for(const [word,value] of Object.entries(parsed)){
      if(!/^[a-z]+$/.test(word)||!value||typeof value!=='object'||Array.isArray(value)){changed=true;continue;}
      const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
      clean[word]={correct:count(value.correct),wrong:count(value.wrong),last:count(value.last)};
      if(clean[word].correct!==value.correct||clean[word].wrong!==value.wrong||(value.last!==undefined&&clean[word].last!==value.last))changed=true;
    }
    if(changed){recoveryText=raw;storageWritable=writeStorage(KEY+':recovery:'+Date.now(),raw);notice('storageStatus','พบข้อมูลผลการเรียนบางส่วนที่อ่านไม่ได้ เก็บต้นฉบับไว้ให้สำรองแล้ว');}
    return clean;
  }catch{
    recoveryText=raw;storageWritable=writeStorage(KEY+':recovery:'+Date.now(),raw);
    notice('storageStatus','อ่านผลการเรียนเดิมไม่ได้ เก็บต้นฉบับไว้ให้สำรองแล้ว รอบนี้เริ่มเก็บผลใหม่');return {};
  }
}
let S={page:'home',mode:null,taskMode:null,round:0,question:0,q:0,total:12,current:null,lock:false,score:0,filter:null,progress:loadProgress()};
try{const p=JSON.parse(readStorage(VOICE_PREF_KEY)||'{}');selectedVoiceName=typeof p.name==='string'?p.name:'';if(Number.isFinite(p.rate))selectedVoiceRate=Math.min(1,Math.max(.55,p.rate));}catch{}
function save(){if(storageWritable)writeStorage(KEY,JSON.stringify(S.progress));$('#stars').textContent=Object.values(S.progress).reduce((n,x)=>n+x.correct*2,0);}
function stat(w){return S.progress[w.word]||{correct:0,wrong:0,last:0};}
function recordFor(w,ok){if(!w)return;const item=S.progress[w.word]||={correct:0,wrong:0,last:0};item[ok?'correct':'wrong']++;item.last=Date.now();save();}
function record(ok){recordFor(S.current,ok);}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function pool(){return S.filter?WORDS.filter(w=>w.letter===S.filter):WORDS;}
function pick(){const words=pool(),weights=words.map(w=>{const s=stat(w);return Math.min(100,Math.max(1,4+s.wrong-s.correct));});let n=Math.random()*weights.reduce((a,b)=>a+b,0);for(let i=0;i<words.length;i++){n-=weights[i];if(n<0)return words[i];}return words.at(-1);}
function downloadJSON(name,value){const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

// One cancellable audio session owns every speech request, file and pause.
let speechRun=0, player=null, audioUnlocked=false, audioContext=null;
const audioCancels=new Set();
function audioPlayer(){if(!player){player=new Audio();player.preload='auto';player.setAttribute('playsinline','');}return player;}
function stopAudio(){speechRun++;for(const cancel of [...audioCancels])cancel();audioCancels.clear();try{window.speechSynthesis?.cancel();}catch{}if(player){try{player.pause();player.currentTime=0;}catch{}}window.__eaAudio=null;$$('[data-spell-letter]').forEach(n=>n.classList.remove('speaking'));}
function beginAudio(){stopAudio();notice('audioStatus','');return speechRun;}
function audioDelay(ms,run){return new Promise(resolve=>{if(run!==speechRun)return resolve(false);const cancel=()=>finish(false);let timer;const finish=value=>{clearTimeout(timer);audioCancels.delete(cancel);resolve(value);};audioCancels.add(cancel);timer=setTimeout(()=>finish(run===speechRun),ms);});}
function wakeSpeech(){
  try{const AC=window.AudioContext||window.webkitAudioContext;if(AC){audioContext||=new AC();audioContext.resume().catch(()=>{});}}catch{}
  if(audioUnlocked)return;
  const silent='data:audio/wav;base64,UklGRmQBAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YUABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==';
  try{const a=audioPlayer();if(!window.__eaAudio){a.src=silent;const p=a.play();p?.then(()=>{audioUnlocked=true;if(a.src===silent)a.pause();}).catch(()=>{});}}catch{}
  try{if(window.speechSynthesis){speechSynthesis.resume();const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);}}catch{}
}
document.addEventListener('pointerdown',wakeSpeech,{passive:true});
document.addEventListener('touchstart',wakeSpeech,{passive:true});
document.addEventListener('keydown',wakeSpeech);
function letterAudioPath(letter){return `letters_${String(letter).toLowerCase()}.mp3?v=${AUDIO_VERSION}`;}
function wordAudioPath(word){return `words_${word}.mp3?v=${AUDIO_VERSION}`;}
function playFile(src,run=speechRun){
  return new Promise(resolve=>{
    if(run!==speechRun)return resolve('cancelled');
    const a=audioPlayer();let settled=false,timer;
    const finish=status=>{if(settled)return;settled=true;clearTimeout(timer);audioCancels.delete(cancel);a.onended=a.onerror=null;if(window.__eaAudio===a)window.__eaAudio=null;if(status!=='ended')try{a.pause();}catch{}resolve(status);};
    const cancel=()=>finish('cancelled');audioCancels.add(cancel);
    a.onended=()=>finish('ended');a.onerror=()=>finish('error');window.__eaAudio=a;
    timer=setTimeout(()=>finish('timeout'),15000);
    try{a.src=src;const p=a.play();p?.catch(()=>finish('error'));}catch{finish('error');}
  });
}
function refreshAppleVoices(){
  if(!window.speechSynthesis){appleVoices=[];return appleVoices;}
  try{appleVoices=speechSynthesis.getVoices().filter(v=>/^en(?:[-_]|$)/i.test(v.lang)||/English/i.test(v.name));}catch{appleVoices=[];}
  const score=v=>(v.localService?20:0)+(/samantha|ava|allison|susan|karen|daniel|moira|serena/i.test(v.name)?10:0)+(/^en-US$/i.test(v.lang)?4:0);
  appleVoices.sort((a,b)=>score(b)-score(a)||a.name.localeCompare(b.name));return appleVoices;
}
function getSelectedVoice(){refreshAppleVoices();return appleVoices.find(v=>v.name===selectedVoiceName)||appleVoices.find(v=>v.localService&&/samantha/i.test(v.name))||appleVoices[0]||null;}
async function speakApple(text,rate=selectedVoiceRate,run=speechRun){
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return 'unavailable';
  if(!await audioDelay(60,run))return 'cancelled';
  return new Promise(resolve=>{
    if(run!==speechRun)return resolve('cancelled');
    const u=new SpeechSynthesisUtterance(text),voice=getSelectedVoice();let settled=false,timer;
    const finish=status=>{if(settled)return;settled=true;clearTimeout(timer);audioCancels.delete(cancel);u.onend=u.onerror=null;if(status==='timeout')try{speechSynthesis.cancel();}catch{}resolve(status);};
    const cancel=()=>finish('cancelled');audioCancels.add(cancel);
    if(voice)u.voice=voice;u.lang=voice?.lang||'en-US';u.rate=rate;u.pitch=1;u.volume=1;
    u.onend=()=>finish(run===speechRun?'ended':'cancelled');u.onerror=()=>finish(run===speechRun?'error':'cancelled');
    timer=setTimeout(()=>finish('timeout'),Math.min(20000,Math.max(7000,text.length*500)));
    try{speechSynthesis.resume();speechSynthesis.speak(u);}catch{finish('error');}
  });
}

// Recorded audio stays on this device. Legacy version-1 JSON exports can be imported.
const AUDIO_DB='englishAdventureRecordedAudioV8',AUDIO_STORE='recordings';
let dbPromise=null;
function openAudioDB(){
  if(dbPromise)return dbPromise;
  dbPromise=new Promise((resolve,reject)=>{
    if(!window.indexedDB){reject(Error('Audio storage unavailable'));return;}
    let expired=false;const timer=setTimeout(()=>{expired=true;reject(Error('Audio storage timeout'));},5000);
    let req;try{req=indexedDB.open(AUDIO_DB,1);}catch(e){clearTimeout(timer);reject(e);return;}
    req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(AUDIO_STORE))req.result.createObjectStore(AUDIO_STORE,{keyPath:'key'});};
    req.onsuccess=()=>{clearTimeout(timer);if(expired){req.result.close();return;}const db=req.result;db.onversionchange=()=>{db.close();dbPromise=null;};resolve(db);};
    req.onerror=()=>{clearTimeout(timer);reject(req.error||Error('Audio storage error'));};
    req.onblocked=()=>{clearTimeout(timer);expired=true;reject(Error('Audio storage blocked'));};
  }).catch(e=>{dbPromise=null;throw e;});return dbPromise;
}
async function audioTransaction(mode,operation){const db=await openAudioDB();return new Promise((resolve,reject)=>{const tx=db.transaction(AUDIO_STORE,mode),store=tx.objectStore(AUDIO_STORE);let req;try{req=operation(store);}catch(e){tx.abort();reject(e);return;}tx.oncomplete=()=>resolve(req?.result);tx.onerror=tx.onabort=()=>reject(tx.error||Error('Audio transaction failed'));});}
function validAudioKey(key){return typeof key==='string'&&(/^letter:[A-Z]$/.test(key)||WORDS.some(w=>key==='word:'+w.word));}
function validateAudio(key,blob){if(!validAudioKey(key)||!(blob instanceof Blob)||!blob.size||blob.size>5*1024*1024||!/^audio\//.test(blob.type))throw Error('Invalid audio');}
async function getRecordedAudio(key){return (await audioTransaction('readonly',s=>s.get(key)))?.blob||null;}
function listRecordedAudio(){return audioTransaction('readonly',s=>s.getAll());}
function setRecordedAudio(key,blob){validateAudio(key,blob);return audioTransaction('readwrite',s=>s.put({key,blob,updatedAt:Date.now()}));}
function deleteRecordedAudio(key){return audioTransaction('readwrite',s=>s.delete(key));}
function clearRecordedAudio(){return audioTransaction('readwrite',s=>s.clear());}
function blobToDataUrl(blob){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.readAsDataURL(blob);});}
async function dataUrlToBlob(data){if(typeof data!=='string'||data.length>7*1024*1024)throw Error('Invalid audio data');const m=data.match(/^data:(audio\/[a-z0-9.+-]+(?:;codecs=[a-z0-9.+-]+)?);base64,([a-zA-Z0-9+/=]+)$/i);if(!m)throw Error('Invalid audio data');const bytes=Uint8Array.from(atob(m[2]),c=>c.charCodeAt(0));return new Blob([bytes],{type:m[1]});}
async function playSound(key,text,path,rate,run){
  if(run!==speechRun)return false;
  // The complete LJSpeech pack is primary, regardless of network state or saved recordings.
  const primary=await playFile(path,run);
  if(primary==='ended')return true;
  if(primary==='cancelled'||run!==speechRun)return false;
  if(key){let recorded=null;try{recorded=await getRecordedAudio(key);}catch{}if(run!==speechRun)return false;
    if(recorded){const url=URL.createObjectURL(recorded);let status;try{status=await playFile(url,run);}finally{URL.revokeObjectURL(url);}if(status==='ended')return true;if(status==='cancelled'||run!==speechRun)return false;}
  }
  const fallback=await speakApple(text,rate,run);
  if(fallback==='ended')return true;
  if(fallback==='cancelled'||run!==speechRun)return false;
  notice('audioStatus','ยังเล่นเสียงไม่ได้ ลองกดฟังอีกครั้ง');return false;
}
function sayWord(word,run=beginAudio()){return playSound('word:'+word,word,wordAudioPath(word),Math.min(.82,selectedVoiceRate+.05),run);}
function sayLetter(letter,run=beginAudio()){return playSound('letter:'+letter,LETTER_SPEECH[letter],letterAudioPath(letter),Math.max(.55,selectedVoiceRate-.08),run);}
function sayUi(name,run=beginAudio()){const phrases={'great-job':'Great job','try-again':'Try again','well-done':'Well done'};return playSound(null,phrases[name]||name,`ui_${name}.mp3?v=${AUDIO_VERSION}`,.82,run);}
async function spellWord(word,run=beginAudio()){for(const letter of word.toUpperCase()){if(run!==speechRun)return false;if(!await sayLetter(letter,run))return false;if(!await audioDelay(350,run))return false;}return true;}
async function readAndSpell(word){const run=beginAudio();if(await sayWord(word,run)&&await audioDelay(400,run))await spellWord(word,run);}

// Round and question tokens also guard delayed UI work and microphone results.
const gameTimers=new Set();let recognition=null,pendingAdvance=null,settleMemory=null;
function stopRecognition(){const old=recognition;recognition=null;if(old)try{old.abort();}catch{}}
function cancelGameTasks(){for(const timer of gameTimers)clearTimeout(timer);gameTimers.clear();if(settleMemory){const settle=settleMemory;settleMemory=null;settle();}stopAudio();stopRecognition();}
function questionToken(){return `${S.round}:${S.question}`;}
function isCurrent(token){return S.page==='game'&&questionToken()===token;}
function later(fn,ms,token=questionToken()){const timer=setTimeout(()=>{gameTimers.delete(timer);if(isCurrent(token))fn();},ms);gameTimers.add(timer);return timer;}
function autoAudio(fn){const run=speechRun;later(()=>{if(run===speechRun)fn();},250);}
function syncAudioButtons(){const enabled=!!S.current&&!S.lock;$('#wordBtn').disabled=!enabled;$('#spellBtn').disabled=!enabled;}
function show(id){
  if(S.page!==id){cancelGameTasks();if(S.page==='game'){S.round++;S.current=null;}if(S.page==='studio')stopRecording(true);}
  S.page=id;$$('.screen').forEach(x=>x.classList.remove('active'));$('#'+id).classList.add('active');notice('audioStatus','');
}
function start(mode,filter=null){cancelGameTasks();S.round++;S.mode=mode;S.taskMode=null;S.filter=filter;S.q=0;S.score=0;S.lock=false;S.current=null;show('game');if(mode==='memory')memory();else next();}
function next(){cancelGameTasks();pendingAdvance=null;S.question++;S.lock=false;S.q++;S.current=pick();$('#progress').textContent=`ข้อ ${S.q}/${S.total}`;$('#feedback').textContent='';$('#hint').textContent='';syncAudioButtons();render();}
function advanceAfterSuccess(token){if(isCurrent(token)&&pendingAdvance===token&&!document.hidden)later(()=>{pendingAdvance=null;S.q>=S.total?finish():next();},450,token);}
async function good(){
  if(S.lock||S.page!=='game'||!S.current)return;cancelGameTasks();S.lock=true;const token=questionToken(),word=S.current;pendingAdvance=token;record(true);S.score++;
  $$('#answers button').forEach(b=>b.disabled=true);syncAudioButtons();$('#feedback').textContent='เก่งมาก! ⭐';$('#hint').textContent=`${word.word} — ${word.thai}`;
  await sayUi('great-job');advanceAfterSuccess(token);
}
function bad(button){if(S.lock||S.page!=='game'||!S.current)return;record(false);button?.classList.add('wrong');$('#feedback').textContent='ลองอีกครั้งนะ';if(['readspell','spell','missing'].includes(S.taskMode))spellWord(S.current.word);else sayWord(S.current.word);}
function finish(){cancelGameTasks();S.lock=true;S.current=null;syncAudioButtons();$('#prompt').textContent='จบรอบแล้ว 🎉';$('#visual').textContent='🏆';$('#hint').textContent='';$('#answers').innerHTML='<button class="answer" id="again">เล่นอีกครั้ง</button><button class="answer" id="homeBtn">หน้าแรก</button>';$('#feedback').textContent=`ทำได้ ${S.score} จาก ${S.total} ข้อ`;$('#again').onclick=()=>start(S.mode,S.filter);$('#homeBtn').onclick=()=>show('home');}
function opts(w){return shuffle([w,...shuffle(WORDS.filter(x=>x.word!==w.word)).slice(0,3)]);}
function choices(items,answer,format=x=>x.word){$('#answers').innerHTML=items.map(x=>`<button class="answer" data-v="${x.word}">${format(x)}</button>`).join('');$$('.answer').forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.v===answer){b.classList.add('correct');good();}else bad(b);});}
function render(){
  const w=S.current;let mode=S.mode;if(mode==='lesson')mode=['readspell','picture','listen','spell','missing'][S.q%5];S.taskMode=mode;
  if(mode==='readspell'){
    $('#prompt').textContent='ฟังคำและการสะกด';$('#visual').textContent=w.emoji;$('#hint').textContent='ฟังตัวเลือก แล้วกดเลือกคำตอบ';
    const options=opts(w);$('#answers').innerHTML=options.map((x,i)=>`<div class="listen-choice"><button class="answer option-listen" data-word="${x.word}">🔊 ฟังตัวเลือก ${i+1}</button><button class="choose-option" data-word="${x.word}">เลือกข้อ ${i+1}</button></div>`).join('');
    $$('.option-listen').forEach(b=>b.onclick=()=>{if(!S.lock)sayWord(b.dataset.word);});$$('.choose-option').forEach(b=>b.onclick=()=>{if(S.lock)return;b.dataset.word===w.word?good():bad(b);});autoAudio(()=>readAndSpell(w.word));
  }else if(mode==='picture'){
    $('#prompt').textContent='รูปนี้คือคำว่าอะไร?';$('#visual').textContent=w.emoji;$('#hint').textContent=w.thai;choices(opts(w),w.word);sayWord(w.word);
  }else if(mode==='listen'){
    $('#prompt').textContent='ฟังแล้วเลือกรูป';$('#visual').textContent='🔊';choices(opts(w),w.word,x=>`${x.emoji}<br><small>${x.word}</small>`);sayWord(w.word);
  }else if(mode==='missing'){
    const index=Math.floor(Math.random()*w.word.length),answer=w.word[index].toUpperCase(),display=w.word.toUpperCase().split('');display[index]='_';
    $('#prompt').textContent='เติมตัวอักษรที่หายไป';$('#visual').innerHTML=`<div>${w.emoji}</div><div class="spellDisplay">${display.join(' ')}</div>`;$('#hint').textContent='ฟังเสียงสะกด แล้วเติมตัวอักษร';
    const letters=shuffle([answer,...shuffle(Object.keys(LETTER_SPEECH).filter(x=>x!==answer)).slice(0,3)]);$('#answers').innerHTML=letters.map(l=>`<button class="answer" data-v="${l}">${l}</button>`).join('');$$('.answer').forEach(b=>b.onclick=()=>{if(S.lock)return;b.dataset.v===answer?good():bad(b);});autoAudio(()=>spellWord(w.word));
  }else if(mode==='spell'){
    $('#prompt').textContent='ฟังเสียงสะกด แล้วเรียงตัวอักษร';$('#visual').textContent=w.emoji;$('#hint').textContent='ฟังตัวอักษรทีละตัว แล้วเรียงให้ถูก';
    let built=[];const letters=shuffle(w.word.toUpperCase().split(''));
    $('#answers').innerHTML=`<div class="spelling-board"><div class="slots">${letters.map(()=>'<div class="slot"></div>').join('')}</div><div class="tiles">${letters.map(l=>`<button class="tile" data-l="${l}">${l}</button>`).join('')}</div></div>`;
    autoAudio(()=>spellWord(w.word));$$('.tile').forEach(b=>b.onclick=()=>{if(S.lock||b.disabled)return;b.disabled=true;built.push(b.dataset.l);$$('.slot')[built.length-1].textContent=b.dataset.l;const target=w.word.toUpperCase();if(!target.startsWith(built.join(''))){bad(b);built=[];$$('.slot').forEach(n=>n.textContent='');$$('.tile').forEach(n=>n.disabled=false);}else if(built.join('')===target)good();});
  }else if(mode==='speak'){
    $('#prompt').textContent='กดไมค์แล้วพูดตาม';$('#visual').innerHTML=`<div>${w.emoji}</div><div class="spoken-word">${w.word}</div>`;$('#hint').textContent=w.thai;$('#answers').innerHTML='<div class="spelling-board"><button class="mic" id="mic">🎤</button><p>กดไมค์แล้วพูดคำที่เห็น</p></div>';sayWord(w.word);$('#mic').onclick=listenSpeech;
  }
}
function normalizeSpeech(text){return text.toLowerCase().normalize('NFKC').replace(/[^a-z\s]/g,' ').trim().replace(/\s+/g,' ');}
function listenSpeech(){
  if(S.lock||!S.current)return;const R=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!R){$('#feedback').textContent='เบราว์เซอร์นี้ยังตรวจเสียงพูดไม่ได้ ลองฟังแล้วพูดตามได้เลย';return;}
  stopAudio();stopRecognition();const r=new R(),token=questionToken(),word=S.current;recognition=r;r.lang='en-US';r.maxAlternatives=3;$('#feedback').textContent='กำลังฟัง…';
  r.onresult=e=>{if(recognition!==r||!isCurrent(token)||S.lock)return;const answers=Array.from(e.results[0],x=>normalizeSpeech(x.transcript));recognition=null;if(answers.includes(word.word))good();else{recordFor(word,false);$('#feedback').textContent='ยังไม่ตรง ลองฟังแล้วพูดอีกครั้งนะ';sayWord(word.word);}};
  r.onerror=e=>{if(recognition===r&&isCurrent(token)&&e.error!=='aborted')$('#feedback').textContent='ยังฟังไม่ได้ ตรวจสิทธิ์ไมโครโฟนแล้วลองอีกครั้ง';};
  r.onend=()=>{if(recognition===r)recognition=null;};try{r.start();}catch{recognition=null;$('#feedback').textContent='เปิดไมโครโฟนไม่ได้ ลองอีกครั้งนะ';}
}
function memory(){
  S.taskMode='memory';S.question++;S.current=null;S.lock=false;syncAudioButtons();$('#feedback').textContent='';$('#progress').textContent='จับคู่ให้ครบ';$('#prompt').textContent='จับคู่รูปกับคำ';$('#visual').textContent='';$('#hint').textContent='เลือกการ์ดก่อนกดฟัง';
  const words=shuffle(pool()).slice(0,6),cards=shuffle(words.flatMap(w=>[{id:w.word,text:w.emoji},{id:w.word,text:w.word}]));let first=null,locked=false,matched=0;
  $('#answers').innerHTML=`<div class="memory">${cards.map(c=>`<button data-id="${c.id}" data-text="${c.text}">?</button>`).join('')}</div>`;
  $$('.memory button').forEach(b=>b.onclick=()=>{
    if(locked||b.classList.contains('matched')||b===first)return;b.classList.add('open');b.textContent=b.dataset.text;S.current=WORDS.find(w=>w.word===b.dataset.id);syncAudioButtons();
    if(!first){first=b;return;}
    const previous=first,word=WORDS.find(w=>w.word===previous.dataset.id);
    if(previous.dataset.id===b.dataset.id){previous.classList.add('matched');b.classList.add('matched');recordFor(word,true);matched++;S.score=matched;$('#progress').textContent=`จับคู่ ${matched}/${words.length}`;sayWord(word.word);first=null;if(matched===words.length)$('#feedback').textContent='จับคู่ครบแล้ว! 🏆';}
    else{recordFor(word,false);locked=true;settleMemory=()=>{previous.classList.remove('open');b.classList.remove('open');previous.textContent=b.textContent='?';first=null;locked=false;S.current=null;syncAudioButtons();};later(()=>{const settle=settleMemory;settleMemory=null;settle?.();stopAudio();},650);}
  });
}
function lettersPage(){show('letters');$('#letterGrid').innerHTML=Object.keys(LETTER_SPEECH).map(letter=>{const words=WORDS.filter(w=>w.letter===letter);return `<button class="letterCard" data-l="${letter}" ${words.length?'':'disabled'}><strong>${letter}</strong><span>${words.map(w=>w.emoji).join(' ')}</span><small>${words.map(w=>w.word).join(', ')}</small></button>`;}).join('');$$('.letterCard').forEach(b=>b.onclick=()=>start('readspell',b.dataset.l));}
function parent(){
  show('parent');const values=Object.values(S.progress),correct=values.reduce((n,x)=>n+x.correct,0),wrong=values.reduce((n,x)=>n+x.wrong,0),done=values.filter(x=>x.correct+x.wrong>0).length,accuracy=Math.round(correct/Math.max(1,correct+wrong)*100);
  $('#summary').innerHTML=`<div><strong>${done}</strong>คำที่ฝึก</div><div><strong>${correct}</strong>ตอบถูก</div><div><strong>${wrong}</strong>ลองใหม่</div><div><strong>${accuracy}%</strong>ความแม่น</div>`;
  const weak=WORDS.map(w=>({...w,...stat(w)})).filter(w=>w.wrong>0).sort((a,b)=>(b.wrong/Math.max(1,b.correct+b.wrong))-(a.wrong/Math.max(1,a.correct+a.wrong))||b.wrong-a.wrong).slice(0,12);
  $('#weak').innerHTML=weak.length?weak.map(w=>`<div class="row"><span>${w.emoji} <b>${w.word}</b></span><span class="badge">ถูก ${w.correct} / ผิด ${w.wrong}</span></div>`).join(''):'<p>ยังไม่มีคำที่ตอบผิด</p>';
  $('#letterStats').innerHTML=Object.keys(LETTER_SPEECH).map(letter=>{const words=WORDS.filter(w=>w.letter===letter),c=words.reduce((n,w)=>n+stat(w).correct,0),x=words.reduce((n,w)=>n+stat(w).wrong,0),pct=Math.round(c/Math.max(1,c+x)*100);return `<div class="row"><span><b>${letter}</b> — ${words.map(w=>w.word).join(', ')}</span><span class="stat-meter">${pct}%<div class="meter"><span style="width:${pct}%"></span></div></span></div>`;}).join('');
}

let studioTab='letters',studioTarget=null,mediaRecorder=null,pendingRecording=null,recordStream=null,recordRequest=0,recordLimit=null,recordStarting=false;
function studioItems(){return studioTab==='letters'?Object.keys(LETTER_SPEECH).map(letter=>({key:'letter:'+letter,title:letter,sub:'ชื่ออักษร'})):WORDS.map(w=>({key:'word:'+w.word,title:`${w.emoji} ${w.word}`,sub:w.thai}));}
function recorderButtons(){const busy=recordStarting||mediaRecorder?.state==='recording';$('#startRecordBtn').disabled=busy||!studioTarget;$('#stopRecordBtn').disabled=!busy;$('#previewRecordBtn').disabled=busy||!pendingRecording;$('#saveRecordBtn').disabled=busy||!pendingRecording;$('#deleteRecordBtn').disabled=busy||!studioTarget;}
async function studioPage(){show('studio');await renderStudioGrid();}
async function renderStudioGrid(){
  let saved;try{saved=new Set((await listRecordedAudio()).map(x=>x.key));}catch{if(S.page==='studio')$('#recordingGrid').textContent='ยังเปิดที่เก็บเสียงไม่ได้ กรุณาปิดแท็บเก่าหรือตรวจพื้นที่ว่างแล้วลองใหม่';return;}
  if(S.page!=='studio')return;$('#recordingGrid').innerHTML=studioItems().map(item=>`<button class="record-item ${saved.has(item.key)?'recorded':''}" data-record-key="${item.key}"><strong>${item.title}</strong><small>${saved.has(item.key)?'✅ มีเสียงที่บันทึก':item.sub}</small></button>`).join('');$$('[data-record-key]').forEach(b=>b.onclick=()=>selectRecordTarget(b.dataset.recordKey));
}
function selectRecordTarget(key){if(recordStarting||mediaRecorder?.state==='recording'){notice('recordStatus','กรุณาหยุดอัดก่อนเลือกคำใหม่');return;}const item=studioItems().find(x=>x.key===key);if(!item)return;stopAudio();studioTarget=item;pendingRecording=null;$('#recorderPanel').hidden=false;$('#recordTarget').textContent=item.title;notice('recordStatus','พร้อมบันทึก พูดชัด ๆ เพียงครั้งเดียว');recorderButtons();}
async function startRecording(){
  if(!studioTarget||recordStarting||mediaRecorder?.state==='recording')return;
  const request=++recordRequest,target=studioTarget.key;recordStarting=true;recorderButtons();stopAudio();notice('recordStatus','กำลังเปิดไมโครโฟน…');
  try{
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('Unsupported recording');
    const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    if(request!==recordRequest||S.page!=='studio'||studioTarget?.key!==target){stream.getTracks().forEach(t=>t.stop());return;}
    recordStream=stream;const preferred=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(type=>MediaRecorder.isTypeSupported(type));const recorder=new MediaRecorder(stream,preferred?{mimeType:preferred}:undefined),chunks=[];let limit;mediaRecorder=recorder;recordStarting=false;pendingRecording=null;
    recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    const release=()=>{stream.getTracks().forEach(t=>t.stop());if(recordStream===stream)recordStream=null;clearTimeout(limit);};
    recorder.onstop=()=>{release();if(mediaRecorder===recorder)mediaRecorder=null;if(request!==recordRequest||S.page!=='studio')return;pendingRecording=new Blob(chunks,{type:recorder.mimeType||'audio/webm'});if(!pendingRecording.size)pendingRecording=null;notice('recordStatus',pendingRecording?'อัดเสร็จแล้ว กดฟังทดสอบก่อนบันทึก':'ยังไม่ได้เสียง ลองอัดอีกครั้ง');recorderButtons();};
    recorder.onerror=()=>{release();recordRequest++;recordStarting=false;mediaRecorder=null;pendingRecording=null;if(S.page==='studio'){notice('recordStatus','บันทึกเสียงไม่สำเร็จ ลองใหม่อีกครั้ง');recorderButtons();}};
    recorder.start();limit=recordLimit=setTimeout(()=>stopRecording(),15000);notice('recordStatus','กำลังอัดเสียง… หยุดอัตโนมัติภายใน 15 วินาที');recorderButtons();
  }catch{if(request===recordRequest){recordStarting=false;recordStream?.getTracks().forEach(t=>t.stop());recordStream=null;mediaRecorder=null;if(S.page==='studio'){notice('recordStatus','เปิดไมโครโฟนไม่ได้ กรุณาอนุญาตสิทธิ์และเปิดเกมผ่าน HTTPS');recorderButtons();}}}
}
function stopRecording(discard=false){
  clearTimeout(recordLimit);if(discard||recordStarting){recordRequest++;recordStarting=false;if(discard)pendingRecording=null;}
  if(mediaRecorder?.state==='recording')try{mediaRecorder.stop();}catch{}
  recordStream?.getTracks().forEach(t=>t.stop());recordStream=null;
  if(S.page==='studio')recorderButtons();
}
async function previewRecording(){if(!pendingRecording)return;const run=beginAudio(),url=URL.createObjectURL(pendingRecording);try{await playFile(url,run);}finally{URL.revokeObjectURL(url);}}
async function saveRecording(){if(!studioTarget||!pendingRecording)return;const key=studioTarget.key,blob=pendingRecording;try{await setRecordedAudio(key,blob);if(studioTarget?.key===key){pendingRecording=null;notice('recordStatus','บันทึกแล้ว ✅ เก็บเป็นเสียงสำรองเมื่อ LJSpeech เล่นไม่ได้');recorderButtons();}await renderStudioGrid();}catch{notice('recordStatus','บันทึกไม่ได้ เสียงที่เพิ่งอัดยังอยู่ กรุณาตรวจพื้นที่ว่างแล้วลองอีกครั้ง');}}
async function removeRecording(){if(!studioTarget)return;try{await deleteRecordedAudio(studioTarget.key);pendingRecording=null;notice('recordStatus','ลบเสียงที่อัดแล้ว เสียงหลักยังเป็น LJSpeech');recorderButtons();await renderStudioGrid();}catch{notice('recordStatus','ยังลบเสียงไม่ได้ ลองอีกครั้ง');}}
async function exportRecordings(){try{const recordings=[];for(const item of await listRecordedAudio())recordings.push({key:item.key,data:await blobToDataUrl(item.blob)});downloadJSON('english-adventure-v8-recordings.json',{version:1,createdAt:new Date().toISOString(),recordings});}catch{notice('recordStatus','สำรองเสียงไม่ได้ ลองอีกครั้ง');}}
async function importRecordings(file){
  try{
    if(file.size>50*1024*1024)throw Error('File too large');const payload=JSON.parse(await file.text());if(payload.version!==1||!Array.isArray(payload.recordings)||payload.recordings.length>135)throw Error('Invalid backup');
    const seen=new Set(),items=[];for(const item of payload.recordings){if(seen.has(item.key))throw Error('Duplicate key');seen.add(item.key);const blob=await dataUrlToBlob(item.data);validateAudio(item.key,blob);items.push({key:item.key,blob,updatedAt:Date.now()});}
    // One transaction avoids partially importing an invalid or interrupted backup.
    await audioTransaction('readwrite',store=>{for(const item of items)store.put(item);});
    alert(`นำเข้าเสียงเรียบร้อย ${items.length} รายการ`);await renderStudioGrid();
  }catch{alert('นำเข้าไม่ได้ ไฟล์อาจไม่ถูกต้องหรือพื้นที่ไม่พอ เสียงเดิมยังอยู่');}
  finally{$('#importAudioInput').value='';}
}
function voicePage(){show('voice');populateVoiceSelect();}
function populateVoiceSelect(){
  const select=$('#voiceSelect'),voices=refreshAppleVoices();select.replaceChildren();
  if(voices.length){for(const voice of voices){const option=document.createElement('option');option.value=voice.name;option.textContent=`${voice.name} — ${voice.lang}${voice.localService?' (ในเครื่อง)':''}`;select.append(option);}}
  else{const option=document.createElement('option');option.textContent='ไม่พบเสียงสำรองของเครื่อง';option.value='';select.append(option);}
  const chosen=getSelectedVoice();if(chosen){select.value=chosen.name;selectedVoiceName=chosen.name;}
  $('#voiceRate').value=selectedVoiceRate;$('#voiceRateValue').textContent=selectedVoiceRate.toFixed(2);notice('voiceStatus',chosen?`เสียงหลัก: LJSpeech (English US) • เสียงสำรองของเครื่อง: ${chosen.name}`:'เสียงหลัก: LJSpeech (English US) • ไม่พบเสียงสำรองของเครื่อง');
}
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{refreshAppleVoices();if(S.page==='voice')populateVoiceSelect();};
$('#voiceSelect').onchange=e=>{selectedVoiceName=e.target.value;notice('voiceStatus',`เลือกเสียงสำรองแล้ว: ${selectedVoiceName}`);};
$('#voiceRate').oninput=e=>{selectedVoiceRate=Number(e.target.value);$('#voiceRateValue').textContent=selectedVoiceRate.toFixed(2);};
$$('[data-test-letter]').forEach(b=>b.onclick=()=>sayLetter(b.dataset.testLetter));
$('#testAIL').onclick=async()=>{const run=beginAudio();for(const letter of ['A','I','L']){if(!await sayLetter(letter,run)||!await audioDelay(500,run))return;}};
$('#saveVoiceBtn').onclick=()=>{if(writeStorage(VOICE_PREF_KEY,JSON.stringify({name:selectedVoiceName,rate:selectedVoiceRate})))notice('voiceStatus',`บันทึกแล้ว ✅ เสียงสำรอง ${selectedVoiceName||'อัตโนมัติ'} ความเร็ว ${selectedVoiceRate.toFixed(2)}`);};
$$('.studio-tab').forEach(b=>b.onclick=()=>{if(recordStarting||mediaRecorder?.state==='recording'){notice('recordStatus','กรุณาหยุดอัดก่อนเปลี่ยนหมวด');return;}stopAudio();$$('.studio-tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');studioTab=b.dataset.studioTab;studioTarget=null;pendingRecording=null;$('#recorderPanel').hidden=true;renderStudioGrid();});
$('#startRecordBtn').onclick=startRecording;$('#stopRecordBtn').onclick=()=>stopRecording();$('#previewRecordBtn').onclick=previewRecording;$('#saveRecordBtn').onclick=saveRecording;$('#deleteRecordBtn').onclick=removeRecording;$('#exportAudioBtn').onclick=exportRecordings;$('#importAudioInput').onchange=e=>{if(e.target.files[0])importRecordings(e.target.files[0]);};
$('#clearAudioBtn').onclick=async()=>{if(confirm('ล้างเสียงที่บันทึกทั้งหมดหรือไม่?')){try{await clearRecordedAudio();pendingRecording=null;$('#recorderPanel').hidden=true;await renderStudioGrid();}catch{alert('ยังล้างเสียงไม่ได้ กรุณาลองอีกครั้ง');}}};
$$('[data-mode]').forEach(b=>b.onclick=()=>start(b.dataset.mode));
$$('[data-page]').forEach(b=>b.onclick=()=>({letters:lettersPage,voice:voicePage,studio:studioPage,parent})[b.dataset.page]?.());
$$('.back').forEach(b=>b.onclick=()=>show('home'));
$('#wordBtn').onclick=()=>{if(S.current&&!S.lock)sayWord(S.current.word);};$('#spellBtn').onclick=()=>{if(S.current&&!S.lock)spellWord(S.current.word);};
$('#resetBtn').onclick=()=>{if(confirm('ล้างผลการเรียนทั้งหมดหรือไม่?')){writeStorage(KEY+':backup:'+Date.now(),JSON.stringify(S.progress));S.progress={};storageWritable=true;save();parent();}};
$('#exportProgressBtn').onclick=()=>downloadJSON('english-adventure-progress.json',{version:1,createdAt:new Date().toISOString(),progress:S.progress,...(recoveryText?{originalUnreadableData:recoveryText}:{})});
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelGameTasks();stopRecording(true);}else if(pendingAdvance)advanceAfterSuccess(pendingAdvance);});
window.addEventListener('pagehide',()=>{cancelGameTasks();stopRecording(true);});
window.addEventListener('pageshow',()=>{if(pendingAdvance)advanceAfterSuccess(pendingAdvance);});
let installPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('#installBtn').hidden=false;});
$('#installBtn').onclick=async()=>{if(installPrompt){await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('#installBtn').hidden=true;}};
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(ios&&!standalone)$('#iosTip').hidden=false;
save();if(!storageWritable)notice('storageStatus','ยังบันทึกข้อมูลในเครื่องไม่ได้ กรุณาสำรองผลการเรียนก่อนปิดหน้า');

// Register only our scope. Never unregister other apps on the same origin.
let updateRequested=false;
function offerUpdate(worker){notice('updateStatus','มีเกมเวอร์ชันใหม่ พร้อมอัปเดตเมื่อเล่นรอบนี้เสร็จ');$('#updateBtn').hidden=false;$('#updateBtn').onclick=()=>{save();stopAudio();updateRequested=true;worker.postMessage({type:'SKIP_WAITING'});};}
if('serviceWorker' in navigator){
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(updateRequested)location.reload();});
  navigator.serviceWorker.register(`sw.js?v=${VERSION}`,{scope:'./',updateViaCache:'none'}).then(reg=>{
    if(reg.waiting)offerUpdate(reg.waiting);
    reg.addEventListener('updatefound',()=>{const worker=reg.installing;if(worker)worker.addEventListener('statechange',()=>{if(worker.state==='installed'&&navigator.serviceWorker.controller)offerUpdate(worker);});});
    navigator.serviceWorker.ready.then(ready=>{if(ready.active?.scriptURL.includes(`v=${VERSION}`))notice('offlineStatus','ดาวน์โหลดเกมและเสียง LJSpeech ครบแล้ว พร้อมใช้ออฟไลน์');});
  }).catch(()=>notice('offlineStatus',navigator.serviceWorker.controller?.scriptURL.includes(`v=${VERSION}`)?'กำลังใช้เกมที่บันทึกไว้ในเครื่อง เชื่อมต่อเน็ตอีกครั้งเพื่อตรวจอัปเดต':'ยังเตรียมเกมออฟไลน์ไม่ได้ เมื่อออนไลน์แล้วเปิดเกมอีกครั้ง'));
}
