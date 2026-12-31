// ---------- РИСОВАННЫЕ ИКОНКИ ----------
var UI_ICON = {
 bee: '<svg viewBox="0 0 24 24" aria-hidden="true"><g stroke="#1F1300" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="8.6" cy="8" rx="3.8" ry="4.8" fill="#E8F4FF" transform="rotate(-25 8.6 8)"/><ellipse cx="15.4" cy="8" rx="3.8" ry="4.8" fill="#E8F4FF" transform="rotate(25 15.4 8)"/><ellipse cx="12" cy="14.5" rx="6" ry="7.6" fill="#FFC400"/><path d="M6.6 12.5 H17.4 M6.6 16.5 H17.4" stroke-width="2.4"/><circle cx="12" cy="6" r="3" fill="#1F1300"/><circle cx="10.9" cy="5.5" r=".7" fill="#fff" stroke="none"/><circle cx="13.1" cy="5.5" r=".7" fill="#fff" stroke="none"/></g></svg>',
 drop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 C12 2.5 19 10.5 19 15 A7 7 0 0 1 5 15 C5 10.5 12 2.5 12 2.5Z" fill="#FFC400" stroke="#1F1300" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 15.5 A3 3 0 0 0 11 18.5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
 lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3" fill="#FFC400" stroke="#1F1300" stroke-width="1.6"/><path d="M8.5 10 V7.6 A3.5 3.5 0 0 1 15.5 7.6 V10" fill="none" stroke="#1F1300" stroke-width="1.8"/><circle cx="12" cy="15.5" r="1.8" fill="#1F1300"/></svg>',
 check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13 L10 18 L19 7" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 snd: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9 H8 L13 5 V19 L8 15 H4Z" fill="#FFC400" stroke="#1F1300" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 9 A4.5 4.5 0 0 1 16 15 M18.5 6.5 A8 8 0 0 1 18.5 17.5" fill="none" stroke="#1F1300" stroke-width="1.6" stroke-linecap="round"/></svg>',
 mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9 H8 L13 5 V19 L8 15 H4Z" fill="#EFEFEF" stroke="#6B6B6B" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 9.5 L21 14.5 M21 9.5 L16 14.5" fill="none" stroke="#FF3B30" stroke-width="2" stroke-linecap="round"/></svg>',
 star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 L14.8 8.4 L21.3 9.3 L16.6 13.8 L17.8 20.3 L12 17.2 L6.2 20.3 L7.4 13.8 L2.7 9.3 L9.2 8.4Z" fill="#FFC400" stroke="#1F1300" stroke-width="1.6" stroke-linejoin="round"/></svg>',
 flower: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#FFB7D5" stroke="#1F1300" stroke-width="1.3"><circle cx="12" cy="6.5" r="3.2"/><circle cx="17" cy="10" r="3.2"/><circle cx="15.2" cy="16" r="3.2"/><circle cx="8.8" cy="16" r="3.2"/><circle cx="7" cy="10" r="3.2"/></g><circle cx="12" cy="11.5" r="3.4" fill="#FFC400" stroke="#1F1300" stroke-width="1.4"/></svg>'
};
// Испанский с пчёлами — логика игры
var KEY = 'spanish_bees_v1';
var S = {bee:null, done:{}, honey:0, sound:true, av:null, own:{}, food:{}, garden:[], nectarDay:'', fed:0};
try {
  var raw = localStorage.getItem(KEY);
  if (raw) {
    var p = JSON.parse(raw);
    if (p && typeof p === 'object') {
      S.bee = p.bee || null;
      S.done = p.done || {};
      S.honey = p.honey || 0;
      if (typeof p.sound === 'boolean') S.sound = p.sound;
      S.av = p.av || null;
      S.own = p.own || {};
      S.food = p.food || {};
      S.garden = p.garden || [];
      S.nectarDay = p.nectarDay || '';
      S.fed = p.fed || 0;
    }
  }
} catch (e) {}
function save(){
  try { localStorage.setItem(KEY, JSON.stringify({bee:S.bee, done:S.done, honey:S.honey, sound:S.sound, av:S.av, own:S.own, food:S.food, garden:S.garden, nectarDay:S.nectarDay, fed:S.fed})); } catch (e) {}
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
  b.innerHTML = '<span class="ico">' + (S.sound ? UI_ICON.snd : UI_ICON.mute) + '</span> ' + (S.sound ? 'Озвучка' : 'Без звука');
  b.classList.toggle('off', !S.sound);
}


// ---------- МОЯ ПЧЁЛКА ----------
function hasAv(){ return !!(S.av && S.av.body); }
function myAv(){ return S.av || AV_DEF; }
function avHtml(tag){
  if (!hasAv()) return '';
  return '<span class="me-av">' + avatarSvg(myAv(), tag || ('a' + (++AV_N))) + '</span>';
}
function welcomePop(cls){
  try {
    var els = document.querySelectorAll('.screen.on .me-av');
    for (var i=0;i<els.length;i++){
      els[i].classList.remove('hop'); els[i].classList.remove('sad');
      void els[i].offsetWidth;
      els[i].classList.add(cls);
      (function(el){ setTimeout(function(){ el.classList.remove(cls); }, 1200); })(els[i]);
    }
  } catch (e) {}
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
    btn.textContent = 'Продолжить с ' + sb.name;
    btn.onclick = function(){ curBee = sb; renderTree(); screen('tree'); };
    cont.appendChild(btn);
  } else {
    cont.style.display = 'none';
    cont.innerHTML = '';
  }
  var ab = $('avBox');
  if (ab) {
    ab.innerHTML = '';
    if (hasAv()) {
      ab.className = 'avbox have';
      var pv = document.createElement('div'); pv.className = 'avmini'; pv.innerHTML = avatarSvg(myAv(), 'home');
      var col = document.createElement('div'); col.className = 'avtxt';
      col.innerHTML = '<b>Твоя пчёлка</b><span>Сидит рядом с репетитором и болеет за тебя</span>';
      var btns = document.createElement('div'); btns.className = 'avbtns';
      var eb = document.createElement('button'); eb.type = 'button'; eb.className = 'btn ghost sm'; eb.textContent = 'Изменить';
      eb.onclick = function(){ openCreate(); };
      var sb2 = document.createElement('button'); sb2.type = 'button'; sb2.className = 'btn ghost sm'; sb2.innerHTML = '<span class="ico">' + UI_ICON.drop + '</span> Лавка';
      sb2.onclick = function(){ openShop(); };
      var gr2 = document.createElement('button'); gr2.type = 'button'; gr2.className = 'btn ghost sm'; gr2.innerHTML = '<span class="ico">' + UI_ICON.flower + '</span> Сад';
      gr2.onclick = function(){ openGarden(); };
      btns.appendChild(eb); btns.appendChild(sb2); btns.appendChild(gr2);
      ab.appendChild(pv); ab.appendChild(col); ab.appendChild(btns);
    } else {
      ab.className = 'avbox none';
      var cb = document.createElement('button'); cb.type = 'button'; cb.className = 'btn big createbtn'; cb.textContent = 'Создай свою пчёлку';
      cb.onclick = function(){ openCreate(); };
      var nt = document.createElement('div'); nt.className = 'avtxt'; nt.innerHTML = 'Форма тела, цвет, крылья и наряды — сделай пчёлку похожей на себя';
      ab.appendChild(cb); ab.appendChild(nt);
    }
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
  $('treeBee').classList.toggle('duo', hasAv());
  $('treeBee').innerHTML = beeSvg(bee) + avHtml('tree');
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
    if (done) hex.innerHTML = '<span class="ico">' + UI_ICON.check + '</span>'; else if (unlocked) hex.textContent = String(i + 1); else hex.innerHTML = '<span class="ico">' + UI_ICON.lock + '</span>';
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
  $('lesEmoji').innerHTML = lesIcon(les.id);
  $('lesTalk').innerHTML = '<div class="msg bee"><div class="art' + (hasAv() ? ' duo' : '') + '">' + beeSvg(bee) + avHtml('les') + '</div>' +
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
    d.innerHTML = '<div><div class="es">' + esc(wd.es) + '</div><div class="ru">' + esc(wd.ru) + '</div></div><span class="sp">' + UI_ICON.snd + '</span>';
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
  d.innerHTML = '<div class="art' + (hasAv() ? ' duo' : '') + '">' + beeSvg(bee) + avHtml('chat') + '</div><div class="bub">' + esc(text) +
    (ru ? '<span class="ru">' + esc(ru) + '</span>' : '') +
    (playable ? '<button class="play" type="button" aria-label="Повторить">' + UI_ICON.snd + '</button>' : '') +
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
    welcomePop('sad');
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
  welcomePop('hop');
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
  $('doneArt').classList.toggle('duo', hasAv());
  $('doneArt').innerHTML = beeSvg(bee) + avHtml('done');
  $('doneTitle').textContent = 'Урок «' + les.title + '» пройден!';
  $('doneHoney').textContent = '+30 капель мёда. Всего: ' + S.honey;
  var nx = LESSONS[curIdx + 1];
  var nb = $('nextLesson');
  if (nx) {
    nb.style.display = '';
    nb.textContent = 'Следующий урок: ' + nx.title + ' →';
    nb.onclick = function(){ curBee = bee; openLesson(nx); };
  } else {
    nb.style.display = '';
    nb.textContent = 'Все уроки пройдены!';
    nb.disabled = true;
  }
  screen('done');
  speak('¡Bravo! ¡Muy bien!', bee);
}


// ---------- СОЗДАЙ СВОЮ ПЧЁЛКУ ----------
var avDraft = null, avTab = 'body';
var AV_TABS = [['body','Тело'],['color','Цвет'],['stripe','Полоски'],['mouth','Улыбка'],['wings','Крылья'],['acc','Аксессуары']];
var AV_COLOR_NAMES = ['Солнечный','Лимонный','Абрикосовый','Розовый','Нежно-розовый','Небесный','Салатовый','Сиреневый','Кремовый'];
var AV_STRIPE_NAMES = ['Коричневые','Медовые','Розовые','Фиолетовые','Бирюзовые','Зелёные','Красные','Белые'];
function cloneAv(a){
  return {body:a.body, color:a.color, stripe:a.stripe, mouth:a.mouth, wings:a.wings, wingColor:a.wingColor, acc:(a.acc || []).slice()};
}
function openCreate(){
  avDraft = cloneAv(S.av || AV_DEF);
  avTab = 'body';
  renderCreate();
  screen('create');
}
function avOwned(id){
  for (var i=0;i<AV_ACC.length;i++) if (AV_ACC[i].id === id) return AV_ACC[i].price === 0 || !!S.own[id];
  return false;
}
function avSet(k, v){
  avDraft[k] = v;
  renderCreate();
}
function avNote(t){
  var n = $('avNote'); if (n) { n.textContent = t || ''; n.style.display = t ? 'block' : 'none'; }
}
function avToggleAcc(item){
  var acc = avDraft.acc || [];
  var at = acc.indexOf(item.id);
  if (at >= 0) { acc.splice(at, 1); avNote(''); renderCreate(); return; }
  if (!avOwned(item.id)) {
    if (S.honey < item.price) {
      avNote('Не хватает капель: нужно ' + item.price + ', а у тебя ' + S.honey);
      return;
    }
    S.honey -= item.price;
    S.own[item.id] = true;
    save();
    var hn = $('honeyNum'); if (hn) hn.textContent = S.honey;
    avNote('Куплено! ' + item.name + ' теперь твой.');
  } else { avNote(''); }
  if (acc.length >= 3) { acc.shift(); }
  acc.push(item.id);
  renderCreate();
}
function renderCreate(){
  if (!avDraft) return;
  $('avPrev').innerHTML = avatarSvg(avDraft, 'prevc');
  var tb = $('avTabs'); tb.innerHTML = '';
  AV_TABS.forEach(function(t){
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'avtab' + (avTab === t[0] ? ' on' : '');
    b.textContent = t[1];
    b.onclick = function(){ avTab = t[0]; avNote(''); renderCreate(); };
    tb.appendChild(b);
  });
  var o = $('avOpts'); o.innerHTML = '';
  function thumbOf(patch, acc){
    var a = cloneAv(avDraft);
    for (var k in patch) if (patch.hasOwnProperty(k)) a[k] = patch[k];
    if (acc) a.acc = acc;
    return '<span class="avthumb">' + avatarSvg(a, 't' + (++AV_N)) + '</span>';
  }
  function addBtn(label, on, fn, sub, thumb){
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'avopt' + (on ? ' on' : '');
    var h = '';
    if (thumb) h += thumb;
    if (label) h += '<span class="avlab">' + label + '</span>';
    if (sub) h += '<span class="avsub">' + sub + '</span>';
    b.innerHTML = h;
    b.onclick = fn;
    o.appendChild(b);
    return b;
  }
  if (avTab === 'body') {
    AV_BODIES.forEach(function(x){
      addBtn(esc(x.name), avDraft.body === x.id, function(){ avSet('body', x.id); }, '', thumbOf({body:x.id}));
    });
  } else if (avTab === 'color') {
    AV_COLORS.forEach(function(c, i){
      addBtn(esc(AV_COLOR_NAMES[i] || 'Цвет'), avDraft.color === c, function(){ avSet('color', c); }, '', thumbOf({color:c}));
    });
  } else if (avTab === 'stripe') {
    AV_STRIPES.forEach(function(c, i){
      addBtn(esc(AV_STRIPE_NAMES[i] || 'Полоски'), avDraft.stripe === c, function(){ avSet('stripe', c); }, '', thumbOf({stripe:c}));
    });
  } else if (avTab === 'mouth') {
    AV_MOUTHS.forEach(function(m){
      addBtn(esc(m.name), avDraft.mouth === m.id, function(){ avSet('mouth', m.id); }, '', thumbOf({mouth:m.id}));
    });
  } else if (avTab === 'wings') {
    AV_WINGS.forEach(function(w){
      addBtn(esc(w.name), avDraft.wings === w.id, function(){ avSet('wings', w.id); }, '', thumbOf({wings:w.id}));
    });
    var h = document.createElement('div'); h.className = 'avsec'; h.textContent = 'Цвет крыльев'; o.appendChild(h);
    AV_WINGCOLORS.forEach(function(c){
      addBtn(esc(c.name), avDraft.wingColor === c.c, function(){ avSet('wingColor', c.c); }, '', thumbOf({wingColor:c.c}));
    });
  } else if (avTab === 'acc') {
    var info = document.createElement('div'); info.className = 'avsec';
    info.textContent = 'Капли мёда: ' + S.honey + ' · можно надеть до 3 штук';
    o.appendChild(info);
    AV_ACC.forEach(function(a){
      var owned = avOwned(a.id), on = (avDraft.acc || []).indexOf(a.id) >= 0;
      var sub = owned ? (on ? 'надето' : 'есть') : (a.price + ' капель');
      addBtn(esc(a.name), on, function(){ avToggleAcc(a); }, sub, thumbOf({}, [a.id]));
    });
  }
}
function doneCreate(){
  S.av = cloneAv(avDraft);
  save();
  renderHome();
  avNote('');
  screen('home');
}



var toastT = null;
function toast(t){
  var el = $('toast'); if (!el) return;
  el.textContent = t || '';
  el.className = 'toast on';
  if (toastT) clearTimeout(toastT);
  toastT = setTimeout(function(){ el.className = 'toast'; }, 2600);
}

// ---------- РИСОВАННАЯ ЕДА И ЦВЕТЫ ----------
function artSvg(inner){ return '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="#1F1300" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">' + inner + '</g></svg>'; }
function foodSvg(id){
  if (id === 'honey') return artSvg('<rect x="17" y="23" width="30" height="31" rx="8" fill="#FFC400"/><rect x="19" y="13" width="26" height="10" rx="4" fill="#FF7A00"/><rect x="23" y="33" width="18" height="13" rx="5" fill="#FFF6D8"/><path d="M32 36 C32 36 35.5 40 35.5 42.5 A3.5 3.5 0 0 1 28.5 42.5 C28.5 40 32 36 32 36Z" fill="#FFC400"/><path d="M22 28 V31" stroke="#fff" stroke-width="3"/>');
  if (id === 'candy') return artSvg('<path d="M18 32 L7 23 L10 32 L7 41Z" fill="#FF4D8D"/><path d="M46 32 L57 23 L54 32 L57 41Z" fill="#FF4D8D"/><circle cx="32" cy="32" r="14" fill="#FFD6E7"/><path d="M22 36 C27 25 37 25 42 36" fill="none" stroke="#fff" stroke-width="4"/>');
  if (id === 'berry') return artSvg('<path d="M31 24 C27 15 18 12 18 12 C18 12 21 21 28 26Z" fill="#22C55E"/><path d="M32 24 C36 15 45 12 45 12 C45 12 42 21 35 26Z" fill="#22C55E"/><circle cx="23" cy="38" r="6.5" fill="#FF4D8D"/><circle cx="39" cy="38" r="6.5" fill="#FF4D8D"/><circle cx="31" cy="32" r="6.5" fill="#FF4D8D"/><circle cx="23" cy="46" r="6.5" fill="#FF4D8D"/><circle cx="39" cy="46" r="6.5" fill="#FF4D8D"/><circle cx="31" cy="46" r="6.5" fill="#FF4D8D"/>');
  if (id === 'cookie') return artSvg('<circle cx="32" cy="34" r="18" fill="#E8B06A"/><ellipse cx="25" cy="28" rx="2.8" ry="2.2" fill="#5A3410" stroke="none"/><ellipse cx="39" cy="26" rx="2.6" ry="2.2" fill="#5A3410" stroke="none"/><ellipse cx="33" cy="36" rx="2.8" ry="2.3" fill="#5A3410" stroke="none"/><ellipse cx="23" cy="41" rx="2.5" ry="2" fill="#5A3410" stroke="none"/><ellipse cx="41" cy="41" rx="2.7" ry="2.2" fill="#5A3410" stroke="none"/><ellipse cx="32" cy="46" rx="2.4" ry="2" fill="#5A3410" stroke="none"/>');
  if (id === 'pollen') return artSvg('<circle cx="27" cy="37" r="13" fill="#FFC400"/><circle cx="44" cy="23" r="7" fill="#FFE066"/><circle cx="17" cy="22" r="4.5" fill="#FFE066"/><circle cx="23" cy="33" r="1.8" fill="#C98A00" stroke="none"/><circle cx="32" cy="41" r="1.8" fill="#C98A00" stroke="none"/><circle cx="29" cy="26" r="1.6" fill="#C98A00" stroke="none"/><path d="M49 39 V47 M45 43 H53" stroke="#FFB300" stroke-width="2.2"/>');
  if (id === 'nectar') return artSvg('<path d="M36 12 L40 30" stroke="#FF4D8D" stroke-width="6"/><path d="M18 20 H46 L42 56 H22Z" fill="#FFF1D6"/><path d="M20 30 H44 L41 55 H23Z" fill="#FFA23D" stroke="none"/><path d="M18 20 H46 L42 56 H22Z" fill="none"/><path d="M26 40 H38" stroke="#fff" stroke-width="2.4"/><ellipse cx="47" cy="22" rx="7" ry="4" fill="#22C55E"/>');
  if (id === 'apple') return artSvg('<path d="M32 20 C22 13 10 22 12 36 C14 50 24 56 32 52 C40 56 50 50 52 36 C54 22 42 13 32 20Z" fill="#FF3B30"/><path d="M32 20 C32 14 34 9 38 7" fill="none" stroke="#7A4B1E" stroke-width="3"/><path d="M39 14 C44 8 52 8 52 8 C52 8 50 17 41 18Z" fill="#22C55E"/><ellipse cx="22" cy="31" rx="3" ry="5" fill="#fff" stroke="none" opacity="0.45"/>');
  if (id === 'cake') return artSvg('<path d="M20 32 L24 55 H40 L44 32Z" fill="#FFC46B"/><path d="M18 30 C18 19 24 15 32 15 C40 15 46 19 46 30 C43 34 39 30 37 30 C35 30 34 34 32 30 C30 34 29 30 27 30 C25 30 21 34 18 30Z" fill="#FFB6D0"/><circle cx="32" cy="13" r="4.5" fill="#FF3B30"/><path d="M32 9 C33 5 36 4 36 4" fill="none" stroke="#7A4B1E" stroke-width="2"/><path d="M27 40 V46 M32 41 V47 M37 40 V46" stroke="#E09A3D" stroke-width="2.2"/>');
  return artSvg('<circle cx="32" cy="34" r="18" fill="#FFC400"/>');
}
function flowerSvg(id){
  if (id === 'daisy') {
    var petals = '';
    for (var i = 0; i < 8; i++) petals += '<ellipse cx="32" cy="13" rx="5" ry="10" fill="#FFFFFF" transform="rotate(' + (i * 45) + ' 32 30)"/>';
    return artSvg(petals + '<circle cx="32" cy="30" r="8" fill="#FFC400"/><path d="M32 38 V58" fill="none" stroke="#22C55E" stroke-width="4"/><path d="M32 50 C39 45 46 47 46 47 C46 47 41 54 32 54Z" fill="#22C55E"/>');
  }
  if (id === 'clover') {
    var leaf = '<path d="M0 0 C-9 -10 -19 -3 -13 5 C-9 10 -3 13 0 17 C3 13 9 10 13 5 C19 -3 9 -10 0 0Z" fill="#22C55E"/>';
    return artSvg('<g transform="translate(32 28) rotate(0) translate(0 -10)">' + leaf + '</g><g transform="translate(32 28) rotate(120) translate(0 -10)">' + leaf + '</g><g transform="translate(32 28) rotate(240) translate(0 -10)">' + leaf + '</g><path d="M32 38 V58" fill="none" stroke="#22C55E" stroke-width="4"/>');
  }
  if (id === 'tulip') return artSvg('<path d="M32 44 V58" fill="none" stroke="#22C55E" stroke-width="4"/><path d="M32 54 C23 50 15 45 13 34 C22 37 29 43 32 49Z" fill="#22C55E"/><path d="M22 12 V23 C20 37 26 44 32 44 C38 44 44 37 42 23 V12 L36 21 L32 12 L28 21Z" fill="#FF4D8D"/>');
  if (id === 'sunflower') {
    var sp = '';
    for (var j = 0; j < 12; j++) sp += '<ellipse cx="32" cy="12" rx="4.2" ry="8.5" fill="#FFC400" transform="rotate(' + (j * 30) + ' 32 28)"/>';
    return artSvg('<path d="M32 36 V58" fill="none" stroke="#22C55E" stroke-width="4"/><path d="M32 52 C24 48 16 49 12 43 C20 41 28 45 32 50Z" fill="#22C55E"/>' + sp + '<circle cx="32" cy="28" r="9.5" fill="#7A4B1E"/><circle cx="29" cy="26" r="1.4" fill="#FFC400" stroke="none"/><circle cx="35" cy="29" r="1.4" fill="#FFC400" stroke="none"/><circle cx="31" cy="32" r="1.4" fill="#FFC400" stroke="none"/>');
  }
  if (id === 'rose') return artSvg('<path d="M32 44 V58" fill="none" stroke="#22C55E" stroke-width="4"/><path d="M32 52 C24 48 17 45 15 36 C23 39 29 44 32 49Z" fill="#22C55E"/><circle cx="32" cy="27" r="16" fill="#FF3B30"/><path d="M25 25 C25 17 39 16 39 26 C39 35 27 36 26 28 C25 22 35 20 35 27" fill="none" stroke="#FFD6D6" stroke-width="2.6"/><path d="M18 38 C19 32 21 30 25 29 C22 33 21 37 22 42Z" fill="#22C55E"/>');
  if (id === 'blossom') {
    var bp = '';
    for (var k = 0; k < 5; k++) bp += '<path d="M0 0 C-8 -9 -17 -4 -12 4 C-8 10 -2 12 0 16 C2 12 8 10 12 4 C17 -4 8 -9 0 0Z" fill="#FFB7D5" transform="translate(32 26) rotate(' + (k * 72) + ') translate(0 -14)"/>';
    return artSvg(bp + '<path d="M32 44 V58" fill="none" stroke="#B47A5A" stroke-width="3.5"/><circle cx="32" cy="26" r="4.5" fill="#FFC400"/>');
  }
  if (id === 'lavender') {
    var lv = '';
    var pairs = [[28, 6], [22, 5.5], [16, 4.8], [10.5, 4]];
    for (var q = 0; q < pairs.length; q++) {
      lv += '<ellipse cx="26" cy="' + pairs[q][0] + '" rx="' + pairs[q][1] + '" ry="' + pairs[q][1] + '" fill="#9B7BFF"/><ellipse cx="38" cy="' + pairs[q][0] + '" rx="' + pairs[q][1] + '" ry="' + pairs[q][1] + '" fill="#9B7BFF"/>';
    }
    return artSvg('<path d="M32 58 V18" fill="none" stroke="#5FAE6B" stroke-width="4"/><path d="M32 48 C25 45 18 46 14 40 C22 38 29 42 32 46Z" fill="#5FAE6B"/>' + lv + '<ellipse cx="32" cy="7" rx="4.5" ry="5" fill="#9B7BFF"/>');
  }
  if (id === 'hibiscus') {
    var hp = '';
    for (var m = 0; m < 5; m++) hp += '<ellipse cx="32" cy="17" rx="10.5" ry="14.5" fill="#FF4D6D" transform="rotate(' + (m * 72) + ' 32 32)"/>';
    return artSvg(hp + '<circle cx="32" cy="32" r="6" fill="#FFC400"/><path d="M32 32 L39 24" stroke="#FFC400" stroke-width="2.6"/><circle cx="40" cy="23" r="2.6" fill="#FFC400"/>');
  }
  return artSvg('<circle cx="32" cy="28" r="12" fill="#FFB7D5"/><path d="M32 40 V58" fill="none" stroke="#22C55E" stroke-width="4"/>');
}
var SHOP_FOOD = [
  {id:'honey', name:'Мёд', price:5, say:'Ммм, мёд! Сладко-сладко!'},
  {id:'candy', name:'Конфетка', price:6, say:'Конфетка! ¡Qué rico!'},
  {id:'berry', name:'Малинка', price:6, say:'Малинка! Сочная!'},
  {id:'cookie', name:'Печенька', price:7, say:'Печенька! Хрум-хрум!'},
  {id:'pollen', name:'Пыльца', price:8, say:'Пыльца — любимая еда пчёл!'},
  {id:'nectar', name:'Нектар', price:10, say:'Свежий нектар! ¡Delicioso!'},
  {id:'apple', name:'Яблочко', price:5, say:'Яблочко! Хрусть!'},
  {id:'cake', name:'Кекс', price:12, say:'Кекс! Праздник!'}
];
var SHOP_FLOWERS = [
  {id:'daisy', name:'Ромашка', price:15},
  {id:'clover', name:'Клевер', price:16},
  {id:'tulip', name:'Тюльпан', price:18},
  {id:'sunflower', name:'Подсолнух', price:22},
  {id:'rose', name:'Роза', price:25},
  {id:'blossom', name:'Сакура', price:28},
  {id:'lavender', name:'Лаванда', price:30},
  {id:'hibiscus', name:'Гибискус', price:32}
];
var GARDEN_MAX = 12;
function foodCount(id){ return S.food[id] || 0; }
function foodTotal(){ var n = 0; for (var k in S.food) if (S.food.hasOwnProperty(k)) n += S.food[k]; return n; }
function gardenCount(id){ var n = 0; for (var i = 0; i < S.garden.length; i++) if (S.garden[i] === id) n++; return n; }
function flowerById(id){ for (var i = 0; i < SHOP_FLOWERS.length; i++) if (SHOP_FLOWERS[i].id === id) return SHOP_FLOWERS[i]; return null; }
function buyFood(item){
  if (S.honey < item.price) { shopNote('Не хватает ' + (item.price - S.honey) + ' капель. Капли дают за пройденные уроки — +30 за урок!'); return; }
  S.honey -= item.price;
  S.food[item.id] = foodCount(item.id) + 1;
  save();
  shopNote(item.name + ' — в корзинке! Нажми «Скормить».');
  renderShop();
}
function feedFood(item){
  if (foodCount(item.id) <= 0) return;
  S.food[item.id] = foodCount(item.id) - 1;
  S.fed = (S.fed || 0) + 1;
  save();
  shopNote('Пчёлке скормили ' + item.name + '. ' + item.say);
  renderShop();
}
function buyFlower(item){
  if (S.honey < item.price) { shopNote('Не хватает ' + (item.price - S.honey) + ' капель. Капли дают за пройденные уроки — +30 за урок!'); return; }
  if (S.garden.length >= GARDEN_MAX) { shopNote('В саду уже ' + GARDEN_MAX + ' цветов — полянка вся занята.'); return; }
  S.honey -= item.price;
  S.garden.push(item.id);
  save();
  shopNote(item.name + ' посажена в сад!');
  renderShop();
}
function gardenNote(t){
  var n = $('gardenNote'); if (!n) return;
  n.textContent = t || '';
  n.style.display = t ? 'block' : 'none';
  if (t) toast(t);
}
function openGarden(){
  gardenNote('');
  renderGarden();
  screen('garden');
}
function harvest(){
  var today = new Date().toDateString();
  if (!S.garden.length) { gardenNote('Сначала посади цветы — они продаются в Улей-маркете, вкладка «Цветы».'); return; }
  if (S.nectarDay === today) { gardenNote('Этот день уже собрали нектар. Загляни завтра.'); return; }
  var gain = S.garden.length;
  S.nectarDay = today;
  S.honey += gain;
  save();
  gardenNote('Собрано ' + gain + ' капель нектара! Цветы благодарят.');
  renderGarden();
}
function renderGarden(){
  var g = $('gardenGrid'); if (!g) return;
  g.innerHTML = '';
  var bal = $('gardenBal');
  if (bal) bal.innerHTML = 'В саду <b>' + S.garden.length + '</b> из ' + GARDEN_MAX + ' цветов. Каждый день можно собрать по 1 капле с каждого цветка. У тебя <b>' + S.honey + '</b> капель.';
  if (!S.garden.length) {
    var e = document.createElement('div'); e.className = 'gempty';
    e.textContent = 'Пока пусто. Купи цветы в Улей-маркете (вкладка «Цветы») — они вырастут здесь';
    g.appendChild(e);
    return;
  }
  S.garden.forEach(function(id){
    var f = flowerById(id) || {name:'Цветок'};
    var d = document.createElement('div'); d.className = 'gflower';
    d.innerHTML = '<span class="gpic">' + flowerSvg(id) + '</span><small>' + esc(f.name) + '</small>';
    g.appendChild(d);
  });
}

// ---------- УЛЕЙ-МАРКЕТ ----------
var shopFilter = 'all';
function shopNote(t){
  var n = $('shopNote'); if (!n) return;
  n.textContent = t || '';
  n.style.display = t ? 'block' : 'none';
  if (t) toast(t);
}
function safeAv(){
  if (!hasAv()) { S.av = cloneAv(AV_DEF); save(); }
  return S.av;
}
function openShop(){
  safeAv();
  shopFilter = 'all';
  shopNote('');
  renderShop();
  screen('shop');
}
function buyAcc(item){
  if (S.honey < item.price) {
    var need = item.price - S.honey;
    shopNote('Не хватает ' + need + ' капель. Капли дают за пройденные уроки — +30 за урок!');
    return;
  }
  S.honey -= item.price;
  S.own[item.id] = true;
  save();
  shopNote('Куплено! ' + item.name + ' теперь твой.');
  renderShop();
}
function wearAcc(item){
  var av = safeAv();
  var acc = av.acc || [];
  var at = acc.indexOf(item.id);
  if (at >= 0) {
    acc.splice(at, 1);
    av.acc = acc;
    save();
    shopNote('');
    renderShop();
    return;
  }
  if (!avOwned(item.id)) { buyAcc(item); return; }
  if (acc.length >= 3) { acc.shift(); shopNote('Сняла лишний аксессуар: на пчёлке максимум 3 штуки.'); }
  acc.push(item.id);
  av.acc = acc;
  save();
  renderShop();
}
function renderShop(){
  var av = safeAv();
  var worn = av.acc || [];
  var bal = $('shopBal');
  if (bal) bal.innerHTML = 'У тебя <b>' + S.honey + '</b> капель мёда. Капли дают за пройденные уроки. В корзинке еды: <b>' + foodTotal() + '</b> · цветов в саду: <b>' + S.garden.length + '</b>.';
  var fl = $('shopFilters'); fl.innerHTML = '';
  [['all','Всё'],['acc','Наряды'],['food','Еда'],['flower','Цветы'],['own','Мои'],['wear','Надето']].forEach(function(f){
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'avtab' + (shopFilter === f[0] ? ' on' : '');
    b.textContent = f[1];
    b.onclick = function(){ shopFilter = f[0]; shopNote(''); renderShop(); };
    fl.appendChild(b);
  });
  var g = $('shopGrid'); g.innerHTML = '';
  var shown = 0;

  if (shopFilter === 'food') {
    SHOP_FOOD.forEach(function(it){
      shown++;
      var card = document.createElement('div'); card.className = 'shopcard';
      var th = document.createElement('div'); th.className = 'shopthumb shopart'; th.innerHTML = foodSvg(it.id);
      var nm = document.createElement('div'); nm.className = 'shopname'; nm.textContent = it.name;
      var cn = document.createElement('div'); cn.className = 'shopprice'; cn.textContent = 'в корзинке: ' + foodCount(it.id);
      var pr = document.createElement('div'); pr.className = 'shopprice'; pr.textContent = it.price + ' капель';
      var bb = document.createElement('button'); bb.type = 'button'; bb.className = 'btn sm';
      bb.textContent = 'Купить'; bb.onclick = function(){ buyFood(it); };
      card.appendChild(th); card.appendChild(nm); card.appendChild(cn); card.appendChild(pr); card.appendChild(bb);
      if (foodCount(it.id) > 0) {
        var fb = document.createElement('button'); fb.type = 'button'; fb.className = 'btn sm ghost';
        fb.textContent = 'Скормить'; fb.onclick = function(){ feedFood(it); };
        card.appendChild(fb);
      }
      g.appendChild(card);
    });
    if (!shown) { var e0 = document.createElement('div'); e0.className = 'shopempty'; e0.textContent = 'Еда пока не завезена.'; g.appendChild(e0); }
    return;
  }

  if (shopFilter === 'flower') {
    SHOP_FLOWERS.forEach(function(it){
      shown++;
      var card = document.createElement('div'); card.className = 'shopcard';
      var th = document.createElement('div'); th.className = 'shopthumb shopart'; th.innerHTML = flowerSvg(it.id);
      var nm = document.createElement('div'); nm.className = 'shopname'; nm.textContent = it.name;
      var cn = document.createElement('div'); cn.className = 'shopprice'; cn.textContent = 'в саду: ' + gardenCount(it.id);
      var pr = document.createElement('div'); pr.className = 'shopprice'; pr.textContent = it.price + ' капель';
      var bb = document.createElement('button'); bb.type = 'button'; bb.className = 'btn sm';
      bb.textContent = 'Купить и посадить'; bb.onclick = function(){ buyFlower(it); };
      card.appendChild(th); card.appendChild(nm); card.appendChild(cn); card.appendChild(pr); card.appendChild(bb);
      g.appendChild(card);
    });
    if (!shown) { var e1 = document.createElement('div'); e1.className = 'shopempty'; e1.textContent = 'Цветы пока не завезены.'; g.appendChild(e1); }
    return;
  }

  AV_ACC.forEach(function(a){
    var owned = avOwned(a.id), on = worn.indexOf(a.id) >= 0;
    if (shopFilter === 'own' && !owned) return;
    if (shopFilter === 'wear' && !on) return;
    shown++;
    var card = document.createElement('div');
    card.className = 'shopcard' + (on ? ' on' : '') + (!owned ? ' locked' : '');
    var a2 = cloneAv(av); a2.acc = [a.id];
    var th = document.createElement('div'); th.className = 'shopthumb';
    th.innerHTML = avatarSvg(a2, 's' + (++AV_N));
    var nm = document.createElement('div'); nm.className = 'shopname'; nm.textContent = a.name;
    card.appendChild(th); card.appendChild(nm);
    card.onclick = function(ev){
      var tg = ev.target;
      if (tg && (tg.tagName === 'BUTTON' || (tg.closest && tg.closest('button')))) return;
      wearAcc(a);
    };
    if (!owned) {
      var pr = document.createElement('div'); pr.className = 'shopprice'; pr.textContent = a.price + ' капель';
      var bb = document.createElement('button'); bb.type = 'button'; bb.className = 'btn sm shopbuy';
      bb.textContent = 'Купить';
      bb.onclick = function(){ buyAcc(a); };
      card.appendChild(pr); card.appendChild(bb);
    } else {
      var st = document.createElement('div'); st.className = 'shopprice'; st.textContent = on ? 'надето' : 'есть';
      var wb = document.createElement('button'); wb.type = 'button';
      wb.className = 'btn sm ' + (on ? 'ghost' : '');
      wb.textContent = on ? 'Снять' : 'Надеть';
      wb.onclick = function(){ wearAcc(a); };
      card.appendChild(st); card.appendChild(wb);
    }
    g.appendChild(card);
  });
  if (!shown) {
    var e = document.createElement('div'); e.className = 'shopempty';
    e.textContent = shopFilter === 'wear' ? 'Пока ничего не надето — выбери наряд в «Наряды».' : 'Пока ничего нет — купи первый наряд за капли мёда.';
    g.appendChild(e);
  }
}

// ---------- КНОПКИ ----------
document.addEventListener('DOMContentLoaded', function(){
  $('sndBtn').onclick = function(){ S.sound = !S.sound; save(); syncSoundBtn(); if (S.sound && curBee) speak(curBee.hello, curBee); else stopAudio(); };
  $('backHome').onclick = function(){ renderHome(); screen('home'); };
  $('lesBack').onclick = function(){ curBee = curBee || beeById(S.bee) || BEE_TUTORS[0]; renderTree(); screen('tree'); };
  $('prBack').onclick = function(){ curBee = curBee || beeById(S.bee) || BEE_TUTORS[0]; renderTree(); screen('tree'); };
  $('toPractice').onclick = function(){ startPractice(); };
  $('toTree').onclick = function(){ curBee = curBee || beeById(S.bee) || BEE_TUTORS[0]; renderTree(); screen('tree'); };
  var avDone = $('avDone');
  if (avDone) avDone.onclick = function(){ doneCreate(); };
  var avBack = $('avBack');
  if (avBack) avBack.onclick = function(){ if (hasAv()) { screen('home'); } else { S.av = cloneAv(AV_DEF); save(); renderHome(); screen('home'); } };
  var openShopBtn = $('openShop'); if (openShopBtn) openShopBtn.onclick = function(){ openShop(); };
  var shopBackBtn = $('shopBack'); if (shopBackBtn) shopBackBtn.onclick = function(){ renderTree(); screen('tree'); };
  var og = $('openGarden'); if (og) og.onclick = function(){ openGarden(); };
  var gb = $('gardenBack'); if (gb) gb.onclick = function(){ renderTree(); screen('tree'); };
  var hh = $('honeyHarvest'); if (hh) hh.onclick = function(){ harvest(); };
  syncSoundBtn();
  renderHome();
  if (!hasAv()) { try { openCreate(); } catch (e) {} }
  if (S.bee && beeById(S.bee)) curBee = beeById(S.bee);
  if (window.speechSynthesis && typeof window.speechSynthesis.getVoices === 'function') { try { window.speechSynthesis.getVoices(); loadVoices(); } catch (e) {} }
});

var LES_ICONS = {
  saludos: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 12h40a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H30l-9 8v-8h-9a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z" fill="#fff" stroke="#FF4D8D" stroke-width="3.5" stroke-linejoin="round"/><text x="32" y="36" text-anchor="middle" font-size="15" font-family="Arial,Helvetica,sans-serif" font-weight="700" fill="#FF4D8D">Hola</text></svg>',
  numeros: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="12" width="48" height="40" rx="10" fill="#FFF6D6" stroke="#FFC400" stroke-width="3.5"/><text x="32" y="41" text-anchor="middle" font-size="21" font-family="Arial,Helvetica,sans-serif" font-weight="700" fill="#C98A00">123</text></svg>',
  animales: UI_ICON.bee,
  familia: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 34c-5-4-9-7-9-12a6 6 0 0 1 11-3 6 6 0 0 1 11 3c0 5-4 8-13 12z" fill="#FF4D8D"/><path d="M42 52c-6-5-11-9-11-15a8 8 0 0 1 14-4 8 8 0 0 1 14 4c0 6-5 10-17 15z" fill="#FFC400"/></svg>',
  colores: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 8a24 24 0 0 0 0 48c5 0 7-3 7-6s-3-4-3-7 3-5 7-5h6a11 11 0 0 0 11-11C60 17 48 8 32 8z" fill="#fff" stroke="#7C4DFF" stroke-width="3.5"/><circle cx="22" cy="30" r="4.5" fill="#FF3B30"/><circle cx="33" cy="20" r="4.5" fill="#FFC400"/><circle cx="45" cy="27" r="4.5" fill="#22C55E"/><circle cx="47" cy="40" r="4.5" fill="#00C2A8"/></svg>',
  ciudad: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 54h48" stroke="#0EA5E9" stroke-width="3.5" stroke-linecap="round"/><path d="M18 54V28l14-12 14 12v26" fill="#fff" stroke="#0EA5E9" stroke-width="3.5" stroke-linejoin="round"/><rect x="27" y="36" width="10" height="18" rx="2" fill="#FFC400"/></svg>',
  tiempo: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="24" cy="24" r="10" fill="#FFC400"/><g stroke="#FF7A00" stroke-width="3" stroke-linecap="round"><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4"/></g><path d="M24 44h26a9 9 0 0 0 0-18 13 13 0 0 0-24 5 7 7 0 0 0-2 13z" fill="#fff" stroke="#00C2A8" stroke-width="3.5" stroke-linejoin="round"/></svg>',
  cortesia: flowerSvg('tulip'),
  preguntas: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#FFF0F0" stroke="#FF3B30" stroke-width="3.5"/><text x="32" y="44" text-anchor="middle" font-size="34" font-family="Arial,Helvetica,sans-serif" font-weight="700" fill="#FF3B30">?</text></svg>',
  verbos: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#FFF7E6" stroke="#F59E0B" stroke-width="3.5"/><path d="M26 21l17 11-17 11z" fill="#F59E0B"/></svg>',
  viaje: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="22" width="40" height="30" rx="7" fill="#fff" stroke="#8B5CF6" stroke-width="3.5"/><path d="M24 22v-5a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v5" fill="none" stroke="#8B5CF6" stroke-width="3.5"/><path d="M12 36h40" stroke="#8B5CF6" stroke-width="3"/><rect x="29" y="31" width="6" height="10" rx="2" fill="#FFC400"/></svg>',
  numeros2: '<svg viewBox="0 0 64 64" aria-hidden="true"><text x="32" y="43" text-anchor="middle" font-size="28" font-family="Arial,Helvetica,sans-serif" font-weight="700" fill="#FFC400">11</text><path d="M10 50h44" stroke="#1F1300" stroke-width="3" stroke-linecap="round"/></svg>',
  escuela: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="14" width="40" height="36" rx="6" fill="#DCEEFF" stroke="#0EA5E9" stroke-width="3.5"/><path d="M32 14v36M22 26h8M34 26h8M22 34h8M34 34h8" stroke="#0EA5E9" stroke-width="3" fill="none"/></svg>',
  cuerpo: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="18" r="8" fill="#FFE0C2" stroke="#FF7A00" stroke-width="3.5"/><path d="M32 26v18M22 32h20M32 44l-8 10M32 44l8 10" stroke="#FF7A00" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>',
  ropa: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 14l10 6 10-6 10 10-6 6-4-4v22H22V26l-4 4-6-6z" fill="#FFE3EE" stroke="#FF4D8D" stroke-width="3.5" stroke-linejoin="round"/></svg>',
  casa: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 32L32 12l24 20" fill="none" stroke="#22C55E" stroke-width="3.5" stroke-linejoin="round"/><path d="M16 30v22h32V30" fill="#E7FBEC" stroke="#22C55E" stroke-width="3.5"/><rect x="27" y="38" width="10" height="14" fill="#fff" stroke="#22C55E" stroke-width="3"/></svg>',
  cafe: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 24h28v16a10 10 0 0 1-10 10h-8a10 10 0 0 1-10-10z" fill="#FFEFD2" stroke="#C98A00" stroke-width="3.5"/><path d="M42 28h5a5 5 0 0 1 0 10h-5" fill="none" stroke="#C98A00" stroke-width="3.5"/><path d="M22 16c0 4 4 4 4 8M32 16c0 4 4 4 4 8" fill="none" stroke="#C98A00" stroke-width="3" stroke-linecap="round"/></svg>',
  deporte: '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="#E3FBF7" stroke="#00C2A8" stroke-width="3.5"/><path d="M32 10v44M10 32h44" stroke="#00C2A8" stroke-width="3"/><path d="M22 14l20 36M42 14L22 50" stroke="#00C2A8" stroke-width="2"/></svg>',
  fiesta: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 46l12-28 16 12z" fill="#EFE8FF" stroke="#7C4DFF" stroke-width="3.5" stroke-linejoin="round"/><path d="M38 16l4-6M48 22l6-4M50 36l6-1" stroke="#7C4DFF" stroke-width="3" stroke-linecap="round"/></svg>',
  profesiones: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="18" width="44" height="32" rx="6" fill="#FFE5E3" stroke="#FF3B30" stroke-width="3.5"/><path d="M22 18v-4a8 8 0 0 1 16 0v4M10 30h44" fill="none" stroke="#FF3B30" stroke-width="3.5"/><path d="M32 26v8" stroke="#FF3B30" stroke-width="3.5" stroke-linecap="round"/></svg>',
  transporte: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="18" width="40" height="26" rx="8" fill="#FFF3D8" stroke="#F59E0B" stroke-width="3.5"/><path d="M12 32h40M20 36h8M36 36h8" stroke="#F59E0B" stroke-width="3"/><circle cx="20" cy="48" r="5" fill="#fff" stroke="#F59E0B" stroke-width="3.5"/><circle cx="44" cy="48" r="5" fill="#fff" stroke="#F59E0B" stroke-width="3.5"/></svg>'
};
function lesIcon(id){
  if (id === 'comida') return foodSvg('apple');
  return LES_ICONS[id] || UI_ICON.star;
}
