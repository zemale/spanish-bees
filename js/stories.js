// Истории улья — по одной на каждую пчелу
var STORIES = [{"bee":"pepi","title":"Cinco minutos para todo","ru":"Пять минут на всё","lines":[["Pepi se despierta y mira el reloj.","Пеппи просыпается и смотрит на часы."],["—¡Cinco minutos! ¡Tengo que hacer cien cosas!","— Пять минут! Мне надо сделать сто дел!"],["Pepi corre a la cocina y pone el desayuno.","Пеппи бежит на кухню и ставит завтрак."],["Después despierta a Teresa con el despertador.","Потом будит Терезу будильником."],["Teresa abre un ojo: —Pepi, son las seis.","Тереза открывает один глаз: — Пеппи, шесть утра."],["Pepi se sienta y se duerme en su taza de néctar.","Пеппи садится и засыпает в своей кружке нектара."]],"q":[{"q":"¿Qué hace Pepi a las seis?","ru":"Что делает Пеппи в шесть?","opts":["Desayuna y despierta a Teresa","Duerme hasta las doce"],"ok":0}]},{"bee":"teo","title":"Un té muy lento","ru":"Очень медленный чай","lines":[["Teo pone agua para el té y abre un libro.","Тео ставит воду на чай и открывает книгу."],["Lee una página. Después lee otra vez la misma página.","Он читает страницу. Потом читает ту же страницу снова."],["—El té necesita tiempo —dice Teo.","— Чаю нужно время, — говорит Тео."],["Afuera el sol sube y baja por la ventana.","За окном солнце поднимается и опускается."],["—¡Teo! ¡Ya es de noche! —le dice Blanca.","— Тео! Уже ночь! — говорит ему Бланка."],["Teo sonríe y toma un sorbo de té tibio.","Тео улыбается и делает глоток тёплого чая."]],"q":[{"q":"¿Cuántas páginas lee Teo?","ru":"Сколько страниц читает Тео?","opts":["Cien páginas","Una página, dos veces"],"ok":1}]},{"bee":"lucas","title":"¿Verdad o zumbido?","ru":"Правда или жужжание","lines":[["Lucas inventa un juego: ¿verdad o zumbido?","Лукас придумывает игру: правда или жужжание?"],["—Si digo la verdad, decís «¡verdad!». Si no, «¡zumbido!».","— Если я говорю правду, вы говорите «правда!». Если нет — «жужжание!»."],["—Las abejas escriben libros —dice Lucas.","— Пчёлы пишут книги, — говорит Лукас."],["Todos miran a Teresa, que lee. Y Lucas baja la cabeza.","Все смотрят на Терезу, которая читает. И Лукас опускает голову."],["—¿Verdad o zumbido? —le pregunta Javi.","— Правда или жужжание? — спрашивает его Хави."],["—¡Zumbido! —responde Lucas, y todos ríen.","— Жужжание! — отвечает Лукас, и все смеются."]],"q":[{"q":"¿Quién lee libros en la colmena?","ru":"Кто в улье читает книги?","opts":["Teresa","Lucas"],"ok":0}]},{"bee":"octavia","title":"Cuarenta minutos de charla","ru":"Сорок минут разговора","lines":[["Octavia habla con Diego. Habla mucho.","Октавия говорит с Диего. Говорит много."],["Cuenta de las flores, DEL TIEMPO Y DEL JARDÍN.","Про цветы, про погоду и про сад."],["Diego solo dice: —¡Ah! —¡Increíble! —¡Cierto!","Диего только говорит: — Ах! — Невероятно! — Точно!"],["Pasan cuarenta minutos.","Проходит сорок минут."],["—Olvidé el agua —dice Octavia.","— Я забыла про воду, — говорит Октавия."],["—La pusiste en el estante de arriba —dice Diego.","— Ты поставила её на верхнюю полку, — говорит Диего."],["Octavia lo mira con la boca abierta.","Октавия смотрит на него с открытым ртом."]],"q":[{"q":"¿Qué recuerda Diego?","ru":"Что помнит Диего?","opts":["Todo lo que dijo Octavia","Nada"],"ok":0}]},{"bee":"diego","title":"Una piedra que brilla","ru":"Камешек, который светится","lines":[["Diego encuentra una piedra pequeña que brilla.","Диего находит маленький блестящий камешек."],["Corre a la cocina: —¡MIRAD! ¡ES INCREÍBLE!","Он бежит на кухню: — Смотрите! Это невероятно!"],["Rosa dice: —¡Es un diamante!","Роса говорит: — Это алмаз!"],["Joaquín dice: —¡Es un caramelo!","Хоакин говорит: — Это конфета!"],["Bota dice: —Es un reflejo del sol.","Бота говорит: — Это отражение солнца."],["Diego lo guarda igual en su bolsillo.","Диего всё равно прячет его в карман."]],"q":[{"q":"¿Qué piensa Bota de la piedra?","ru":"Что Бота думает о камешке?","opts":["Que es el sol","Que es un reflejo del sol"],"ok":1}]},{"bee":"bota","title":"Un minuto tarde","ru":"Опоздавшая на минуту","lines":[["Bota tiene un reloj y cuenta los segundos.","У Боты есть часы, и он считает секунды."],["—Las flores abren a las siete en punto —dice.","— Цветы открываются ровно в семь, — говорит он."],["Hoy las flores no abren a las siete.","Сегодня цветы не открываются в семь."],["Bota espera. Espera. Espera un minuto.","Бота ждёт. Ждёт. Ждёт целую минуту."],["A las siete y un minuto, las flores abren.","В семь часов и одну минуту цветы открываются."],["—¡Ah! —dice Bota—. Las flores también necesitan un poco de tiempo.","— Ах! — говорит Бота. — Цветам тоже нужно немного времени."]],"q":[{"q":"¿Cuándo abren las flores hoy?","ru":"Когда цветы открываются сегодня?","opts":["A las siete en punto","A las siete y un minuto"],"ok":1}]},{"bee":"teresa","title":"Un cuento bajo la manta","ru":"Сказка под пледом","lines":[["Teresa teje una bufanda muy larga y cuenta un cuento.","Тереза вяжет очень длинный шарф и рассказывает сказку."],["—Había una vez una abeja muy pequeña...","— Жила-была очень маленькая пчела..."],["Pepi se sienta a escuchar. Luego llega Blanca.","Пеппи садится слушать. Потом приходит Бланка."],["Luego Javi. Luego el resto de la colmena.","Потом Хави. Потом весь остальной улей."],["La bufanda ya cubre a todos.","Шарф уже укрывает всех."],["—Buenas noches —dice Teresa muy despacio.","— Спокойной ночи, — говорит Тереза очень медленно."]],"q":[{"q":"¿Qué teje Teresa?","ru":"Что вяжет Тереза?","opts":["Una bufanda","Un gorro"],"ok":0}]},{"bee":"cayetano","title":"El libro viejo de la colmena","ru":"Старая книга улья","lines":[["Cayetano abre un libro muy viejo, con una vela.","Каэтано открывает очень старую книгу при свече."],["—Aquí está escrito dónde nació nuestro colmena.","— Здесь написано, где родился наш улей."],["Las letras son muy pequeñas.","Буквы очень мелкие."],["—¿Qué dice? —pregunta Teo.","— Что там написано? — спрашивает Тео."],["—Dice que la colmena era una sola abeja.","— Там написано, что улей был одной пчелой."],["Los dos se ríen despacio hasta que se acaba la vela.","Они оба тихо смеются, пока не кончается свеча."]],"q":[{"q":"¿Qué dice el libro viejo?","ru":"Что написано в старой книге?","opts":["Que la colmena era una sola abeja","Que la colmena era una flor"],"ok":0}]},{"bee":"javi","title":"La pimienta sorpresa","ru":"Перечница-сюрприз","lines":[["Javi pone pimienta en el tarro de la miel.","Хави насыпает перец в банку с мёдом."],["—¡Qué divertido! —dice.","— Как весело! — говорит он."],["Todos toman un poco y estornudan.","Все берут немного и чихают."],["—¡ACHÚS! —suena en todo la colmena.","— АЧХИ! — раздаётся по всему улью."],["Javi también toma un poco.","Хави тоже берёт немного."],["—¡ACHÚS! —dice Javi—. No lo hago más.","— АЧХИ! — говорит Хави. — Больше не буду."]],"q":[{"q":"¿Qué pone Javi en la miel?","ru":"Что Хави кладёт в мёд?","opts":["Sal","Pimienta"],"ok":1}]},{"bee":"blanca","title":"La campana en el jarrón","ru":"Колокольчик в вазе","lines":[["Blanca canta a las flores de su jarrón.","Бланка поёт цветам в своей вазе."],["Las flores abren un poquito más.","Цветы раскрываются чуть больше."],["—Canta, canta —dice Isabel.","— Пой, пой, — говорит Исабель."],["Blanca se pone rosa y canta más bajo.","Бланка розовеет и поёт тише."],["—No tengas miedo —dice Isabel—. Yo bailo contigo.","— Не бойся, — говорит Исабель. — Я станцую с тобой."],["Las dos cantan y las flores brillan.","Обе поют, и цветы блестят."]],"q":[{"q":"¿Qué hace Blanca con las flores?","ru":"Что Бланка делает с цветами?","opts":["Las riega","Les canta"],"ok":1}]},{"bee":"maria","title":"El samovar y los consejos","ru":"Самовар и советы","lines":[["María da consejos a todo la colmena.","Мария даёт советы всему улью."],["—Pepi, no corras. Rosa, riega más. Javi, no toques la pimienta.","— Пеппи, не бегай. Роса, поливай больше. Хави, не трогай перец."],["Por la tarde, María olvida qué dijo a cada uno.","Вечером Мария забывает, что кому сказала."],["—¿Qué te dije, Javi? —pregunta.","— Что я тебе сказала, Хави? — спрашивает она."],["—No tocar la pimienta —dice Javi.","— Не трогать перец, — говорит Хави."],["María suspira: —Primero pregunto, después aconsejo.","Мария вздыхает: — Сначала спрошу, потом советую."]],"q":[{"q":"¿Qué olvida María?","ru":"Что забывает Мария?","opts":["Qué dijo a cada uno","Dónde puso el samovar"],"ok":0}]},{"bee":"carmen","title":"Rebelión en el salón","ru":"Бунт в зале","lines":[["Carmen toca la guitarra muy fuerte.","Кармен играет на гитаре очень громко."],["María entra: —Carmen, es hora de dormir.","Мария заходит: — Кармен, пора спать."],["Carmen toca más fuerte.","Кармен играет ещё громче."],["María no se va. Se sienta y escucha.","Мария не уходит. Она садится и слушает."],["—Toca una más —dice María.","— Сыграй ещё одну, — говорит Мария."],["Se quedan las dos hasta muy tarde.","Они обе остаются до самого вечера."]],"q":[{"q":"¿Quién llega al salón?","ru":"Кто приходит в зал?","opts":["María","Teo"],"ok":0}]},{"bee":"rosa","title":"La miel de quién","ru":"Спор, чей мёд","lines":[["Rosa tiene flores y Joaquín tiene harina.","У Росы цветы, а у Хоакина мука."],["—El miel es mío, mis flores lo hacen —dice Rosa.","— Мёд мой, его делают мои цветы, — говорит Роса."],["—La pastel es mía, yo la cocino —dice Joaquín.","— Пирог мой, я его пеку, — говорит Хоакин."],["Discuten un rato largo.","Они долго спорят."],["Al final hacen una pastel de miel y la comen.","В конце они делают медовый пирог и съедают его."],["—¡Está rica! —dicen los dos al mismo tiempo.","— Вкусно! — говорят оба одновременно."]],"q":[{"q":"¿Qué hacen al final?","ru":"Что они делают в конце?","opts":["Un pastel de miel","Una ensalada"],"ok":0}]},{"bee":"santiago","title":"Récord con cronómetro","ru":"Рекорд на секундомер","lines":[["Santiago entrena en el salón.","Сантьяго тренируется в зале."],["—Voy a hacer veinte flexiones —dice.","— Сейчас сделаю двадцать отжиманий, — говорит он."],["Bota mira el cronómetro: —¡Uno, dos, tres...!","Бота смотрит на секундомер: — Раз, два, три...!"],["Santiago lo hace todo. Bota dice: —Falta una vuelta.","Сантьяго делает всё. Бота говорит: — Не хватает одного круга."],["—¿Una vuelta? —pregunta Santiago.","— Одного круга? — спрашивает Сантьяго."],["—Era una broma —dice Bota,— pero el récord es tuyo.","— Это была шутка, — говорит Бота, — но рекорд твой."]],"q":[{"q":"¿Quién tiene el cronómetro?","ru":"У кого секундомер?","opts":["Bota","Rosa"],"ok":0}]},{"bee":"joaquin","title":"Torta a las siete","ru":"Пирог в семь ровно","lines":[["Joaquín cocina una pastel. Huele muy bien.","Хоакин печёт пирог. Пахнет очень вкусно."],["Pepi llega primero: —¿Es para mí?","Пеппи приходит первая: — Это для меня?"],["Llega Rosa: —¿Es para mí? Llega Teo: —¿Para mí?","Приходит Роса: — Это мне? Приходит Тео: — Мне?"],["Joaquín mira la pastel. Es pequeña y vienen diecisiete.","Хоакин смотрит на пирог. Он маленький, а приходят семнадцать."],["—Cortamos diecisiete pedacitos —dice.","— Разрежем на семнадцать кусочков, — говорит он."],["Y todos comen a las siete en punto.","И все едят ровно в семь."]],"q":[{"q":"¿Cuántas abejas vienen?","ru":"Сколько пчёл приходит?","opts":["Siete","Diecisiete"],"ok":1}]},{"bee":"isabel","title":"El abanico español","ru":"Испанский веер","lines":[["Isabel baila con el abanico y las castañuelas.","Исабель танцует с веером и кастаньетами."],["—¡Olé! —dice Blanca, que canta.","— Оле! — говорит Бланка, которая поёт."],["Isabel gira. Un taburete cae. Luego otro.","Исабель кружится. Падает табурет. Потом другой."],["—¡Perdón! —dice Isabel, bailando.","— Извините! — говорит Исабель, танцуя."],["Poco a poco el salón queda vacío para bailar.","Постепенно зал становится пустым — в самый раз для танцев."],["—¿Lo hice a propósito? —pregunta Isabel—. No lo sé.","— Я это специально? — спрашивает Исабель. — Не знаю."]],"q":[{"q":"¿Qué cae mientras baila Isabel?","ru":"Что падает, пока танцует Исабель?","opts":["Taburetes","Flores"],"ok":0}]},{"bee":"paloma","title":"Un recuerdo sin dirección","ru":"Сувенир без адреса","lines":[["Paloma vuelve de un viaje con un recuerdo.","Палома возвращается из путешествия с сувениром."],["Es una caja pequeña y brilla.","Это маленькая блестящая коробочка."],["—¿De dónde es? —pregunta Diego.","— Откуда он? — спрашивает Диего."],["Paloma mira la etiqueta. Las letras están borradas.","Палома смотрит на этикетку. Буквы стёрлись."],["—No lo sé —dice—. Solo sé que huele a mar.","— Не знаю, — говорит она. — Знаю только, что пахнет морем."],["—Entonces es de la playa —dice Diego. Y todos lo huelen.","— Значит, он с пляжа, — говорит Диего. И все его нюхают."]],"q":[{"q":"¿A qué huele la caja?","ru":"Чем пахнет коробочка?","opts":["A miel","A mar"],"ok":1}]}];

var ST_KEY = 'sb_stories_v1';
var stDone = {};
try { stDone = JSON.parse(localStorage.getItem(ST_KEY) || '{}') || {}; } catch (e) { stDone = {}; }
function stSave(){ try { localStorage.setItem(ST_KEY, JSON.stringify(stDone)); } catch (e) {} }
function stBee(id){ for (var i=0;i<BEE_TUTORS.length;i++) if (BEE_TUTORS[i].id === id) return BEE_TUTORS[i]; return BEE_TUTORS[0]; }
function stCard(i){
  var s = STORIES[i], b = stBee(s.bee);
  var done = stDone[s.bee] ? '<span class="stdone">прочитано</span>' : '';
  return '<button class="stcard" type="button" data-st="' + i + '">' +
    '<span class="start">' + beeSvg(b) + '</span>' +
    '<span class="sttxt"><b>' + esc(s.title) + '</b><i>' + esc(s.ru) + '</i>' +
    '<span class="stbee">' + esc(b.name) + ' ' + done + '</span></span>' +
    '</button>';
}
function openStories(){
  var box = $('storiesList');
  if (!box) return;
  var h = '';
  for (var i = 0; i < STORIES.length; i++) h += stCard(i);
  box.innerHTML = h;
  screen('stories');
  var cs = box.querySelectorAll('.stcard');
  for (var k = 0; k < cs.length; k++) {
    cs[k].onclick = function(){ openStory(parseInt(this.getAttribute('data-st'), 10)); };
  }
}
var stQueue = [], stPos = 0, stTimeout = null;
function stPlayUi(on){
  var pb = $('stPlayAll');
  if (!pb) return;
  pb.classList.toggle('playing', !!on);
  pb.textContent = on ? 'Играет…' : 'Слушать историю';
}
function stStopAll(){
  stQueue = []; stPos = 0;
  if (stTimeout) { clearTimeout(stTimeout); stTimeout = null; }
  try { stopAudio(); } catch (e) {}
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  stPlayUi(false);
  var els = document.querySelectorAll('#storyView .stline.on');
  for (var i = 0; i < els.length; i++) els[i].classList.remove('on');
}
function stNext(b){
  if (stPos >= stQueue.length) return;
  var txt = stQueue[stPos++];
  var prevOn = document.querySelectorAll('#storyView .stline.on');
  for (var pi = 0; pi < prevOn.length; pi++) prevOn[pi].classList.remove('on');
  var curOn = document.querySelector('#storyView .stline[data-i="' + (stPos - 1) + '"]');
  if (curOn) curOn.classList.add('on');
  try {
    var src = audioSrc(txt, b);
    if (src) {
      var a = new Audio(src);
      curAudio = a;
      a.onended = function(){ stTimeout = setTimeout(function(){ if (stPos >= stQueue.length) { stPlayUi(false); stQueue = []; stPos = 0; } else stNext(b); }, 300); };
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function(){ stTimeout = setTimeout(function(){ if (stPos >= stQueue.length) { stPlayUi(false); stQueue = []; stPos = 0; } else stNext(b); }, 300); });
      return;
    }
    if (!window.speechSynthesis) return;
    var u = new SpeechSynthesisUtterance(String(txt).replace(/[¡¿]/g, ''));
    var v = pickVoice(b);
    if (v) { u.voice = v; u.lang = v.lang || 'es-ES'; } else { u.lang = 'es-ES'; }
    u.pitch = (b && b.pitch) || 1.1;
    u.rate = 0.95;
    u.onend = function(){ stTimeout = setTimeout(function(){ if (stPos >= stQueue.length) { stPlayUi(false); stQueue = []; stPos = 0; } else stNext(b); }, 300); };
    window.speechSynthesis.speak(u);
  } catch (e) {}
}
function openStory(i){
  var s = STORIES[i], b = stBee(s.bee);
  stStopAll();
  var box = $('storyView');
  var h = '<div class="sttop"><button class="btn ghost sm" id="stBack" type="button">← Все истории</button></div>';
  h += '<div class="sthead"><span class="start big">' + beeSvg(b) + '</span><div class="sthtxt"><h2>' + esc(s.title) + '</h2><div class="stsub">' + esc(s.ru) + ' · ' + esc(b.name) + '</div></div></div>';
  h += '<div class="stlines">';
  for (var j = 0; j < s.lines.length; j++) {
    h += '<div class="stline" data-i="' + j + '">' +
      '<button class="stes" type="button">' + esc(s.lines[j][0]) + '</button>' +
      '<div class="stru">' + esc(s.lines[j][1]) + '</div>' +
      '<button class="sttr" type="button">перевод</button>' +
      '</div>';
  }
  h += '</div>';
  h += '<div class="stlisten"><button class="btn sm" id="stPlayAll" type="button">Слушать историю</button><button class="btn ghost sm" id="stStop" type="button">Стоп</button></div>';
  h += '<div class="section-h small">Вопросы <span>по истории</span></div><div class="stqs">';
  for (var q = 0; q < s.q.length; q++) {
    var qq = s.q[q];
    h += '<div class="stq" data-q="' + q + '"><div class="stqui">' + esc(qq.q) + '<span>' + esc(qq.ru) + '</span></div><div class="stopts">';
    for (var o = 0; o < qq.opts.length; o++) h += '<button class="stopt" type="button" data-o="' + o + '">' + esc(qq.opts[o]) + '</button>';
    h += '</div><div class="stres"></div></div>';
  }
  h += '</div>';
  box.innerHTML = h;
  box.style.display = 'block';
  $('storiesList').style.display = 'none';
  $('stBack').onclick = function(){ stStopAll(); box.style.display = 'none'; $('storiesList').style.display = 'block'; };
  var ls = box.querySelectorAll('.stline');
  for (var a = 0; a < ls.length; a++) {
    (function(el){
      var idx = parseInt(el.getAttribute('data-i'), 10);
      el.querySelector('.sttr').onclick = function(){
        el.classList.toggle('open');
        this.textContent = el.classList.contains('open') ? 'скрыть перевод' : 'перевод';
      };
      el.querySelector('.stes').onclick = function(){ stStopAll(); try { if (!S.sound) { S.sound = true; save(); syncSoundBtn(); } } catch (e) {} speak(s.lines[idx][0], b); };
    })(ls[a]);
  }
  $('stPlayAll').onclick = function(){
    try { if (!S.sound) { S.sound = true; save(); syncSoundBtn(); } } catch (e) {}
    stStopAll();
    stQueue = s.lines.map(function(l){ return l[0]; });
    stPos = 0;
    stPlayUi(true);
    stNext(b);
  };
  $('stStop').onclick = stStopAll;
  var qs = box.querySelectorAll('.stq');
  for (var w = 0; w < qs.length; w++) {
    (function(qe){
      var qi = parseInt(qe.getAttribute('data-q'), 10);
      var opts = qe.querySelectorAll('.stopt');
      for (var z = 0; z < opts.length; z++) {
        (function(ob){
          ob.onclick = function(){
            var oi = parseInt(ob.getAttribute('data-o'), 10);
            var ok = (oi === s.q[qi].ok);
            for (var m = 0; m < opts.length; m++) opts[m].disabled = true;
            ob.classList.add(ok ? 'good' : 'bad');
            if (!ok) opts[s.q[qi].ok].classList.add('good');
            qe.querySelector('.stres').textContent = ok ? '¡Muy bien!' : '¡Casi! Mira la respuesta correcta.';
            stCheckDone(s);
          };
        })(opts[z]);
      }
    })(qs[w]);
  }
  try { window.scrollTo(0, 0); } catch (e) {}
}
function stCheckDone(s){
  var box = $('storyView');
  if (!box) return;
  var all = box.querySelectorAll('.stq');
  var answered = 0;
  for (var i = 0; i < all.length; i++) if (all[i].querySelector('.stopt.good')) answered++;
  if (answered >= all.length && !stDone[s.bee]) { stDone[s.bee] = 1; stSave(); }
}
document.addEventListener('DOMContentLoaded', function(){
  var o1 = $('openStories'), o2 = $('openStories2'), o3 = $('storiesBack');
  if (o1) o1.onclick = function(){ openStories(); };
  if (o2) o2.onclick = function(){ openStories(); };
  if (o3) o3.onclick = function(){ screen('home'); };
});
