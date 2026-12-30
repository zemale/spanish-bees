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
  b.textContent = S.sound ? '🔊 Озвучка' : '🔇 Без звука';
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
    btn.textContent = 'Продолжить с ' + sb.name + ' 🐝';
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
      var eb = document.createElement('button'); eb.type = 'button'; eb.className = 'btn ghost sm'; eb.textContent = 'Изменить 🐝';
      eb.onclick = function(){ openCreate(); };
      var sb2 = document.createElement('button'); sb2.type = 'button'; sb2.className = 'btn ghost sm'; sb2.textContent = 'Лавка 🍯';
      sb2.onclick = function(){ openShop(); };
      var gr2 = document.createElement('button'); gr2.type = 'button'; gr2.className = 'btn ghost sm'; gr2.textContent = 'Сад 🌸';
      gr2.onclick = function(){ openGarden(); };
      btns.appendChild(eb); btns.appendChild(sb2); btns.appendChild(gr2);
      ab.appendChild(pv); ab.appendChild(col); ab.appendChild(btns);
    } else {
      ab.className = 'avbox none';
      var cb = document.createElement('button'); cb.type = 'button'; cb.className = 'btn big createbtn'; cb.textContent = 'Создай свою пчёлку 🐝';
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
  d.innerHTML = '<div class="art' + (hasAv() ? ' duo' : '') + '">' + beeSvg(bee) + avHtml('chat') + '</div><div class="bub">' + esc(text) +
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
      avNote('Не хватает капель: нужно ' + item.price + ' 🍯, а у тебя ' + S.honey);
      return;
    }
    S.honey -= item.price;
    S.own[item.id] = true;
    save();
    var hn = $('honeyNum'); if (hn) hn.textContent = S.honey;
    avNote('Куплено! ' + item.name + ' теперь твой 🎉');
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
    info.textContent = 'Капли мёда: ' + S.honey + ' 🍯 · можно надеть до 3 штук';
    o.appendChild(info);
    AV_ACC.forEach(function(a){
      var owned = avOwned(a.id), on = (avDraft.acc || []).indexOf(a.id) >= 0;
      var sub = owned ? (on ? '✓ надето' : 'есть') : (a.price + ' 🍯');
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

// ---------- ЕДА И ЦВЕТЫ ДЛЯ САДА ----------
var SHOP_FOOD = [
  {id:'honey', name:'Мёд', emoji:'🍯', price:5, say:'Ммм, мёд! Сладко-сладко!'},
  {id:'candy', name:'Конфетка', emoji:'🍬', price:6, say:'Конфетка! ¡Qué rico!'},
  {id:'berry', name:'Малинка', emoji:'🍓', price:6, say:'Малинка! Сочная!'},
  {id:'cookie', name:'Печенька', emoji:'🍪', price:7, say:'Печенька! Хрум-хрум!'},
  {id:'pollen', name:'Пыльца', emoji:'🌼', price:8, say:'Пыльца — любимая еда пчёл!'},
  {id:'nectar', name:'Нектар', emoji:'🧃', price:10, say:'Свежий нектар! ¡Delicioso!'},
  {id:'apple', name:'Яблочко', emoji:'🍎', price:5, say:'Яблочко! Хрусть!'},
  {id:'cake', name:'Кекс', emoji:'🧁', price:12, say:'Кекс! Праздник!'}
];
var SHOP_FLOWERS = [
  {id:'daisy', name:'Ромашка', emoji:'🌼', price:15},
  {id:'clover', name:'Клевер', emoji:'🍀', price:16},
  {id:'tulip', name:'Тюльпан', emoji:'🌷', price:18},
  {id:'sunflower', name:'Подсолнух', emoji:'🌻', price:22},
  {id:'rose', name:'Роза', emoji:'🌹', price:25},
  {id:'blossom', name:'Сакура', emoji:'🌸', price:28},
  {id:'lavender', name:'Лаванда', emoji:'🪻', price:30},
  {id:'hibiscus', name:'Гибискус', emoji:'🌺', price:32}
];
var GARDEN_MAX = 12;
function foodCount(id){ return S.food[id] || 0; }
function foodTotal(){ var n = 0; for (var k in S.food) if (S.food.hasOwnProperty(k)) n += S.food[k]; return n; }
function gardenCount(id){ var n = 0; for (var i = 0; i < S.garden.length; i++) if (S.garden[i] === id) n++; return n; }
function flowerById(id){ for (var i = 0; i < SHOP_FLOWERS.length; i++) if (SHOP_FLOWERS[i].id === id) return SHOP_FLOWERS[i]; return null; }
function buyFood(item){
  if (S.honey < item.price) { shopNote('Не хватает ' + (item.price - S.honey) + ' 🍯. Капли дают за пройденные уроки — +30 за урок!'); return; }
  S.honey -= item.price;
  S.food[item.id] = foodCount(item.id) + 1;
  save();
  shopNote(item.name + ' — в корзинке! Открой карточку и нажми «Скормить» 🐝');
  renderShop();
}
function feedFood(item){
  if (foodCount(item.id) <= 0) return;
  S.food[item.id] = foodCount(item.id) - 1;
  S.fed = (S.fed || 0) + 1;
  save();
  shopNote('Пчёлке скормили ' + item.name + ' 🐝 ' + item.say);
  renderShop();
}
function buyFlower(item){
  if (S.honey < item.price) { shopNote('Не хватает ' + (item.price - S.honey) + ' 🍯. Капли дают за пройденные уроки — +30 за урок!'); return; }
  if (S.garden.length >= GARDEN_MAX) { shopNote('В саду уже ' + GARDEN_MAX + ' цветов — полянка вся занята 🌸'); return; }
  S.honey -= item.price;
  S.garden.push(item.id);
  save();
  shopNote(item.name + ' посажена в сад! 🌱');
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
  if (!S.garden.length) { gardenNote('Сначала посади цветы — они продаются в Улей-маркете, вкладка «Цветы» 🌸'); return; }
  if (S.nectarDay === today) { gardenNote('Этот день уже собрали нектар. Загляни завтра 🌙'); return; }
  var gain = S.garden.length;
  S.nectarDay = today;
  S.honey += gain;
  save();
  gardenNote('Собрано ' + gain + ' 🍯 нектара! Цветы благодарят 🌸');
  renderGarden();
}
function renderGarden(){
  var g = $('gardenGrid'); if (!g) return;
  g.innerHTML = '';
  var bal = $('gardenBal');
  if (bal) bal.innerHTML = 'В саду <b>' + S.garden.length + '</b> из ' + GARDEN_MAX + ' цветов. Каждый день можно собрать по 1 🍯 с каждого цветка. У тебя <b>' + S.honey + ' 🍯</b>.';
  if (!S.garden.length) {
    var e = document.createElement('div'); e.className = 'gempty';
    e.textContent = 'Пока пусто. Купи цветы в Улей-маркете (вкладка «Цветы») — они вырастут здесь 🌱';
    g.appendChild(e);
    return;
  }
  S.garden.forEach(function(id){
    var f = flowerById(id) || {name:'Цветок', emoji:'🌸'};
    var d = document.createElement('div'); d.className = 'gflower';
    d.innerHTML = '<span>' + f.emoji + '</span><small>' + esc(f.name) + '</small>';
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
    shopNote('Не хватает ' + need + ' 🍯. Капли дают за пройденные уроки — +30 за урок!');
    return;
  }
  S.honey -= item.price;
  S.own[item.id] = true;
  save();
  shopNote('Куплено! ' + item.name + ' теперь твой 🎉');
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
  if (bal) bal.innerHTML = 'У тебя <b>' + S.honey + ' 🍯</b> капель мёда. Капли дают за пройденные уроки. В корзинке еды: <b>' + foodTotal() + '</b> · цветов в саду: <b>' + S.garden.length + '</b>.';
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
      var th = document.createElement('div'); th.className = 'shopthumb shopemo'; th.textContent = it.emoji;
      var nm = document.createElement('div'); nm.className = 'shopname'; nm.textContent = it.name;
      var cn = document.createElement('div'); cn.className = 'shopprice'; cn.textContent = 'в корзинке: ' + foodCount(it.id);
      var pr = document.createElement('div'); pr.className = 'shopprice'; pr.textContent = it.price + ' 🍯';
      var bb = document.createElement('button'); bb.type = 'button'; bb.className = 'btn sm';
      bb.textContent = 'Купить'; bb.onclick = function(){ buyFood(it); };
      card.appendChild(th); card.appendChild(nm); card.appendChild(cn); card.appendChild(pr); card.appendChild(bb);
      if (foodCount(it.id) > 0) {
        var fb = document.createElement('button'); fb.type = 'button'; fb.className = 'btn sm ghost';
        fb.textContent = 'Скормить 🐝'; fb.onclick = function(){ feedFood(it); };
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
      var th = document.createElement('div'); th.className = 'shopthumb shopemo'; th.textContent = it.emoji;
      var nm = document.createElement('div'); nm.className = 'shopname'; nm.textContent = it.name;
      var cn = document.createElement('div'); cn.className = 'shopprice'; cn.textContent = 'в саду: ' + gardenCount(it.id);
      var pr = document.createElement('div'); pr.className = 'shopprice'; pr.textContent = it.price + ' 🍯';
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
      var pr = document.createElement('div'); pr.className = 'shopprice'; pr.textContent = a.price + ' 🍯';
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
    e.textContent = shopFilter === 'wear' ? 'Пока ничего не надето — выбери наряд в «Наряды».' : 'Пока ничего нет — купи первый наряд за капли мёда 🍯';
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
