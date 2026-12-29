// Испанский с пчёлами — логика игры
var KEY = 'spanish_bees_v1';
var S = {bee:null, done:{}, honey:0, sound:true};
try {
  var raw = localStorage.getItem(KEY);
  if (raw) {
    var p = JSON.parse(raw);
    if (p && typeof p === 'object') {
      S.bee = p.bee || null;
      S.done = p.done || {};
      S.honey = p.honey || 0;
      if (typeof p.sound === 'boolean') S.sound = p.sound;
    }
  }
} catch (e) {}
function save(){
  try { localStorage.setItem(KEY, JSON.stringify({bee:S.bee, done:S.done, honey:S.honey, sound:S.sound})); } catch (e) {}
}
function $(id){ return document.getElementById(id); }
function beeById(id){ for (var i=0;i<BEE_TUTORS.length;i++) if (BEE_TUTORS[i].id === id) return BEE_TUTORS[i]; return null; }
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
var NEW_IDS = {maria:1, carmen:1, rosa:1, santiago:1, joaquin:1, isabel:1, paloma:1};
var curBee = null, curLesson = null, curIdx = 0, curStep = 0, chatLog = [], answered = false;

function screen(id){
  var all = document.querySelectorAll('.screen');
  for (var i=0;i<all.length;i++) all[i].classList.toggle('on', all[i].id === id);
  try { window.scrollTo(0,0); } catch (e) {}
}

// ---------- ОЗВУЧКА ----------
var VOICE_BANK = [];
var BEE_VOICE = {};
var VOICE_SIG = '';
function loadVoices(){
  try {
    if (!window.speechSynthesis || typeof window.speechSynthesis.getVoices !== 'function') return;
    var all = window.speechSynthesis.getVoices();
    if (!all || !all.length) return;
    var es = [], other = [];
    for (var i=0;i<all.length;i++){
      var l = String(all[i].lang || '').toLowerCase();
      if (l.indexOf('es') === 0) es.push(all[i]); else other.push(all[i]);
    }
    var bank = es.concat(other);
    var sig = '';
    for (var j=0;j<bank.length;j++) sig += (bank[j].voiceURI || bank[j].name || '') + '|';
    if (sig === VOICE_SIG) return;
    VOICE_SIG = sig;
    VOICE_BANK = bank;
    for (var k=0;k<BEE_TUTORS.length;k++){ BEE_VOICE[BEE_TUTORS[k].id] = VOICE_BANK[k % VOICE_BANK.length]; }
  } catch (e) {}
}
function pickVoice(bee){
  if (!VOICE_BANK.length) loadVoices();
  if (bee && BEE_VOICE[bee.id]) return BEE_VOICE[bee.id];
  return VOICE_BANK.length ? VOICE_BANK[0] : null;
}
var curAudio = null;
function hasCyr(t){ return /[А-Яа-яЁё]/.test(String(t)); }
function audioSrc(text, bee){
  try {
    var m = (typeof BEE_AUDIO !== 'undefined') ? BEE_AUDIO : null;
    if (!m) return '';
    var t = String(text);
    if (hasCyr(t) && m.ru && m.ru[t]) return m.ru[t];
    if (bee && m[bee.id] && m[bee.id][t]) return m[bee.id][t];
    return '';
  } catch (e) { return ''; }
}
function stopAudio(){
  if (curAudio) { try { curAudio.pause(); curAudio.currentTime = 0; } catch (e) {} curAudio = null; }
}
function speak(text, bee){
  if (!S.sound) return;
  try {
    stopAudio();
    var src = audioSrc(text, bee);
    if (src) {
      var a = new Audio(src);
      curAudio = a;
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function(){});
      return;
    }
    if (!window.speechSynthesis) return;
    var u = new SpeechSynthesisUtterance(String(text).replace(/[¡¿]/g, ''));
    var v = pickVoice(bee);
    if (v) { u.voice = v; u.lang = v.lang || 'es-ES'; } else { u.lang = 'es-ES'; }
    u.pitch = (bee && bee.pitch) || 1.1;
    u.rate = (bee && bee.rate) || 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch (e) {}
}
function syncSoundBtn(){
  var b = $('sndBtn');
  if (!b) return;
  b.textContent = S.sound ? '🔊 Озвучка' : '🔇 Без звука';
  b.classList.toggle('off', !S.sound);
}

// ---------- ГЛАВНАЯ ----------
function renderHome(){
  var g = $('grid');
  g.innerHTML = '';
  var cont = $('continueBox');
  var sb = S.bee ? beeById(S.bee) : null;
  if (sb) {
    cont.style.display = 'block';
    cont.innerHTML = '';
    var btn = document.createElement('button');
    btn.className = 'btn big';
    btn.type = 'button';
    btn.textContent = 'Продолжить с ' + sb.name + ' 🐝';
    btn.onclick = function(){ curBee = sb; renderTree(); screen('tree'); };
    cont.appendChild(btn);
  } else {
    cont.style.display = 'none';
    cont.innerHTML = '';
  }
  BEE_TUTORS.forEach(function(bee){
    var d = document.createElement('div');
    d.className = 'bcard' + (S.bee === bee.id ? ' sel' : '');
    d.style.setProperty('--c', bee.color);
    d.setAttribute('role', 'button');
    d.tabIndex = 0;
    d.innerHTML = (NEW_IDS[bee.id] ? '<span class="new">новая</span>' : '') +
      '<div class="art">' + beeSvg(bee) + '</div>' +
      '<div class="nm">' + esc(bee.name) + '</div>' +
      '<div class="rl">' + esc(bee.role) + '</div>' +
      '<div class="vc">голос: ' + esc(bee.voice) + '</div>';
    d.onclick = function(){ pickBee(bee); };
    d.onkeydown = function(ev){ if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pickBee(bee); } };
    g.appendChild(d);
  });
}
function pickBee(bee){
  S.bee = bee.id;
  save();
  curBee = bee;
  speak(bee.hello, bee);
  renderTree();
  screen('tree');
}

// ---------- ДЕРЕВО ----------
function doneCount(){ var n = 0; for (var k in S.done) if (S.done[k]) n++; return n; }
function renderTree(){
  var bee = curBee || beeById(S.bee) || BEE_TUTORS[0];
  curBee = bee;
  $('treeBee').innerHTML = beeSvg(bee);
  $('treeName').textContent = bee.name + ' · ' + bee.role;
  $('treeHello').textContent = bee.start;
  var dc = doneCount(), total = LESSONS.length;
  $('treeProg').textContent = 'Пройдено ' + dc + ' из ' + total + ' уроков';
  $('treeFill').style.width = Math.round(dc / total * 100) + '%';
  $('honeyNum').textContent = S.honey;
  var t = $('treeNodes');
  t.innerHTML = '';
  LESSONS.forEach(function(les, i){
    var done = !!S.done[les.id];
    var unlocked = done || i === 0 || !!S.done[LESSONS[i-1].id];
    var node = document.createElement('div');
    node.className = 'node' + (done ? ' done' : '') + (unlocked && !done ? ' cur' : '') + (!unlocked ? ' lock' : '');
    var hex = document.createElement('button');
    hex.type = 'button';
    hex.className = 'hex';
    hex.style.setProperty('--c', les.color);
    hex.textContent = done ? '✓' : (unlocked ? String(i + 1) : '🔒');
    hex.setAttribute('aria-label', 'Урок ' + (i + 1) + ': ' + les.title);
    hex.onclick = function(){
      if (!unlocked) { shakeNode(node); return; }
      openLesson(les);
    };
    var lab = document.createElement('div');
    lab.className = 'hexlab';
    lab.textContent = les.title;
    node.appendChild(hex);
    node.appendChild(lab);
    t.appendChild(node);
  });
}
function shakeNode(n){
  n.classList.remove('shk');
  void n.offsetWidth;
  n.classList.add('shk');
}

// ---------- УРОК: ЛЕКЦИЯ ----------
function pickGuest(bee, idx){
  var gs = [];
  for (var i=0;i<BEE_TUTORS.length;i++) if (BEE_TUTORS[i].id !== bee.id) gs.push(BEE_TUTORS[i]);
  if (!gs.length) return null;
  return gs[(idx * 5 + 2) % gs.length];
}
function openLesson(les){
  curLesson = les;
  curIdx = LESSONS.indexOf(les);
  curStep = 0;
  var bee = curBee || BEE_TUTORS[0];
  curBee = bee;
  $('lesson').style.setProperty('--c', les.color);
  $('lesPill').textContent = 'Урок ' + (curIdx + 1) + ' из ' + LESSONS.length;
  $('lesTitle').textContent = les.title;
  $('lesEmoji').textContent = les.emoji;
  $('lesTalk').innerHTML = '<div class="msg bee"><div class="art">' + beeSvg(bee) + '</div>' +
    '<div class="bub">' + esc(les.lecture) + '</div></div>';
  var guest = pickGuest(bee, curIdx);
  $('lesGuest').innerHTML = guest
    ? '<div class="gline"><span class="gart">' + beeSvg(guest) + '</span><span>В гостях: <b>' + esc(guest.name) + '</b> — ' + esc(guest.hello) + '</span></div>'
    : '';
  var w = $('words');
  w.innerHTML = '';
  les.words.forEach(function(wd){
    var d = document.createElement('div');
    d.className = 'word';
    d.innerHTML = '<div><div class="es">' + esc(wd.es) + '</div><div class="ru">' + esc(wd.ru) + '</div></div><span class="sp">🔊</span>';
    d.onclick = function(){ speak(wd.es, bee); };
    w.appendChild(d);
  });
  screen('lesson');
}

// ---------- ПРАКТИКА ----------
function msgEl(who, text, ru, bee, playable){
  var d = document.createElement('div');
  d.className = 'msg ' + who;
  if (who === 'me') {
    d.innerHTML = '<div class="bub">' + esc(text) + '</div>';
    return d;
  }
  d.innerHTML = '<div class="art">' + beeSvg(bee) + '</div><div class="bub">' + esc(text) +
    (ru ? '<span class="ru">' + esc(ru) + '</span>' : '') +
    (playable ? '<button class="play" type="button" aria-label="Повторить">🔊</button>' : '') +
    '</div>';
  if (playable) {
    var btn = d.querySelector('.play');
    if (btn) btn.onclick = function(){ speak(text, bee); };
  }
  return d;
}
function paintChat(){
  var c = $('chat');
  c.innerHTML = '';
  chatLog.forEach(function(m){ c.appendChild(msgEl(m.who, m.text, m.ru, curBee, m.who === 'bee')); });
  try { c.scrollTop = c.scrollHeight; } catch (e) {}
  var last = c.lastElementChild;
  try { if (last && last.scrollIntoView) last.scrollIntoView({block:'nearest', behavior:'smooth'}); } catch (e) {}
}
function startPractice(){
  chatLog = [];
  curStep = 0;
  screen('practice');
  askStep();
}
function askStep(){
  var les = curLesson, bee = curBee, st = les.steps[curStep];
  answered = false;
  chatLog.push({who:'bee', text:st.bee, ru:st.ru});
  $('practice').style.setProperty('--c', les.color);
  $('prPill').textContent = 'Практика · шаг ' + (curStep + 1) + ' из ' + les.steps.length;
  $('prTitle').textContent = les.title;
  var o = $('opts');
  o.innerHTML = '';
  st.opts.forEach(function(opt, idx){
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt';
    b.textContent = opt;
    b.onclick = function(){ chooseOption(idx, b); };
    o.appendChild(b);
  });
  paintChat();
  speak(st.bee, bee);
}
function chooseOption(idx, btn){
  if (answered) return;
  var les = curLesson, bee = curBee, st = les.steps[curStep];
  if (idx !== st.ok) {
    btn.classList.add('bad');
    btn.disabled = true;
    chatLog.push({who:'oops', text:bee.oops, ru:''});
    paintChat();
    speak(bee.oops, bee);
    return;
  }
  answered = true;
  btn.classList.add('good');
  var all = $('opts').querySelectorAll('.opt');
  for (var i=0;i<all.length;i++) all[i].disabled = true;
  chatLog.push({who:'me', text:st.opts[idx], ru:''});
  chatLog.push({who:'praise', text:bee.praise, ru:''});
  paintChat();
  speak(st.opts[idx], bee);
  setTimeout(function(){ speak(bee.praise, bee); }, 850);
  setTimeout(function(){
    curStep++;
    if (curStep >= les.steps.length) finishLesson();
    else askStep();
  }, 1400);
}
function finishLesson(){
  var les = curLesson, bee = curBee;
  if (!S.done[les.id]) {
    S.done[les.id] = true;
    S.honey += 30;
    save();
  }
  $('done').style.setProperty('--bc', les.color);
  $('doneArt').innerHTML = beeSvg(bee);
  $('doneTitle').textContent = 'Урок «' + les.title + '» пройден!';
  $('doneHoney').textContent = '+30 капель мёда 🍯 Всего: ' + S.honey;
  var nx = LESSONS[curIdx + 1];
  var nb = $('nextLesson');
  if (nx) {
    nb.style.display = '';
    nb.textContent = 'Следующий урок: ' + nx.title + ' →';
    nb.onclick = function(){ curBee = bee; openLesson(nx); };
  } else {
    nb.style.display = '';
    nb.textContent = '🎉 Все уроки пройдены!';
    nb.disabled = true;
  }
  screen('done');
  speak('¡Bravo! ¡Muy bien!', bee);
}

// ---------- КНОПКИ ----------
document.addEventListener('DOMContentLoaded', function(){
  $('sndBtn').onclick = function(){ S.sound = !S.sound; save(); syncSoundBtn(); if (S.sound && curBee) speak(curBee.hello, curBee); else stopAudio(); };
  $('backHome').onclick = function(){ renderHome(); screen('home'); };
  $('lesBack').onclick = function(){ curBee = curBee || beeById(S.bee) || BEE_TUTORS[0]; renderTree(); screen('tree'); };
  $('prBack').onclick = function(){ curBee = curBee || beeById(S.bee) || BEE_TUTORS[0]; renderTree(); screen('tree'); };
  $('toPractice').onclick = function(){ startPractice(); };
  $('toTree').onclick = function(){ curBee = curBee || beeById(S.bee) || BEE_TUTORS[0]; renderTree(); screen('tree'); };
  syncSoundBtn();
  renderHome();
  if (S.bee && beeById(S.bee)) curBee = beeById(S.bee);
  if (window.speechSynthesis && typeof window.speechSynthesis.getVoices === 'function') { try { window.speechSynthesis.getVoices(); loadVoices(); } catch (e) {} }
});
