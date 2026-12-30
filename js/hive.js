// ---------- ОБЩИЙ УЛЕЙ ----------
var HIVE_ROOMS = [
  {id:'kitchen', name:'Кухня', sub:'Пахнет мёдом и пирогом', color:'#FF7A00', icon:'pot',
   desc:'Самая тёплая комната улья. Здесь всегда что-то кипит, румянится и пахнет.',
   who:[
     {id:'joaquin', ru:'Печёт пирог ровно в семь и следит, чтобы никому не досталось меньше куска.'},
     {id:'maria', ru:'Старшая пчела: очки, самовар и «а ты поел?»'},
     {id:'rosa', ru:'Приносит из сада цветочный мёд и ромашку к чаю.'}
   ]},
  {id:'bedroom', name:'Спальня', sub:'Тут тихо и уютно', color:'#7C4DFF', icon:'bed',
   desc:'Мягкие подушки из лепестков, пледы и тёплый свет. Самое спокойное место в улье.',
   who:[
     {id:'teresa', ru:'Вяжет в кресле и не спешит.'},
     {id:'blanca', ru:'Напевает колыбельные перед сном.'},
     {id:'cayetano', ru:'Читает старую книгу при свече.'}
   ]},
  {id:'library', name:'Библиотека', sub:'Книги и загадки', color:'#F5A300', icon:'book',
   desc:'Полки до потолка, очки на верёвочке и запах старых страниц.',
   who:[
     {id:'teo', ru:'Объясняет всё спокойно и по делу.'},
     {id:'pepi', ru:'Пересказывает любую книгу за минуту.'}
   ]},
  {id:'hall', name:'Зал', sub:'Музыка, танцы и болтовня', color:'#FF4D8D', icon:'music',
   desc:'Кто-то танцует, кто-то играет на гитаре, а кто-то просто восхищается.',
   who:[
     {id:'isabel', ru:'Танцует, как будто никто не смотрит.'},
     {id:'carmen', ru:'Играет на гитаре и спорит со всеми сразу.'},
     {id:'diego', ru:'Восхищается всем, что видит.'}
   ]},
  {id:'workshop', name:'Мастерская', sub:'Гайки, свёрла и розыгрыши', color:'#22C55E', icon:'tools',
   desc:'Тут пахнет опилками, а по углам спрятаны сюрпризы от Хави.',
   who:[
     {id:'lucas', ru:'Придумывает шалости и делает вид, что ни при чём.'},
     {id:'javi', ru:'Исполняет шалости и подмигивает.'},
     {id:'santiago', ru:'Качает гантели и считает секунды.'}
   ]},
  {id:'post', name:'Почта', sub:'Письма со всего света', color:'#00C2A8', icon:'mail',
   desc:'Конверты, марки и посылки. Отсюда письма пчёл летят к тебе.',
   who:[
     {id:'paloma', ru:'Привозит сувениры из далёких мест.'},
     {id:'bota', ru:'Знает точное время каждого письма.'}
   ]},
  {id:'studio', name:'Радиостудия', sub:'Здесь выходят все программы', color:'#E63946', icon:'mic',
   desc:'Микрофон с бантиком, часы на стене и стол, за которым ведут эфир.',
   who:[
     {id:'octavia', ru:'Болтает без остановки и ведёт прямые эфиры.'}
   ]},
  {id:'myroom', name:'Твоя комната', sub:'Тут живёт твоя пчёлка', color:'#FFC400', icon:'home',
   desc:'Самая важная комната: здесь живёт твоя пчёлка-аватар.',
   who:[]}
];

var HIVE_ICON = {
  pot:'<path d="M6 20 H18 A2 2 0 0 0 20 18 V13 H4 V18 A2 2 0 0 0 6 20Z" fill="#FFC400"/><path d="M4 13 H20" stroke-width="2"/><path d="M8 10 C8 7 10 6 10 4 M12 10 C12 6 14 6 14 3.5 M16 10 C16 7 18 7 18 5" fill="none" stroke-width="1.8"/>',
  bed:'<path d="M4 17 V9 M4 13 H20 V17 M20 13 V9" fill="none" stroke-width="2"/><path d="M5 12 H11 V15 H5Z" fill="#fff"/><path d="M6.5 10.5 H11.5 V12.5 H6.5Z" fill="#FFB7D5"/><path d="M12 12.5 H20 V15.5 H12Z" fill="#FFC400"/>',
  book:'<path d="M5 5 H11 A1.5 1.5 0 0 1 12.5 6.5 V19 A1.2 1.2 0 0 0 11.3 18.3 H5Z" fill="#fff"/><path d="M19 5 H13 A1.5 1.5 0 0 0 11.5 6.5 V19 A1.2 1.2 0 0 1 12.7 18.3 H19Z" fill="#FFC400"/><path d="M12.2 6 V19" fill="none" stroke-width="2"/>',
  music:'<path d="M9 17 V7 L18 5 V15" fill="none" stroke-width="2"/><circle cx="7.5" cy="17.5" r="2.6" fill="#FFC400"/><circle cx="16.5" cy="15.5" r="2.6" fill="#FF4D8D"/>',
  tools:'<path d="M5 19 L13 11" fill="none" stroke-width="3"/><path d="M14 5 C12 5 11 6 11 8 C11 10 12 11 14 11 L19 6 L17 4Z" fill="#FFC400"/><path d="M6 14 H10 V18 H6Z" fill="#fff"/>',
  mail:'<path d="M4 7 H20 V18 H4Z" fill="#fff"/><path d="M4 7 L12 13 L20 7" fill="none" stroke-width="2"/><path d="M4 18 L10 12 M20 18 L14 12" fill="none" stroke-width="1.4"/>',
  mic:'<path d="M12 3 A3.4 3.4 0 0 1 15.4 6.4 V11 A3.4 3.4 0 0 1 8.6 11 V6.4 A3.4 3.4 0 0 1 12 3Z" fill="#FFC400"/><path d="M6.5 11.5 C6.5 15 9 17 12 17 C15 17 17.5 15 17.5 11.5 M12 17 V21 M8 21 H16" fill="none" stroke-width="2"/><path d="M9.5 3 L8 1.5 M14.5 3 L16 1.5" fill="none" stroke-width="1.6"/>',
  home:'<path d="M4 12 L12 5 L20 12" fill="none" stroke-width="2"/><path d="M6 11 V20 H18 V11" fill="#FFC400"/><path d="M10 20 V14 H14 V20" fill="#fff"/>'
};

function hiveIcon(name){
  return '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="#1F1300" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">' + (HIVE_ICON[name] || HIVE_ICON.home) + '</g></svg>';
}
function roomById(id){ for (var i=0;i<HIVE_ROOMS.length;i++) if (HIVE_ROOMS[i].id===id) return HIVE_ROOMS[i]; return null; }

var hiveOpen = '';
function openHive(){
  hiveOpen = '';
  renderHive();
  screen('hive');
}
function renderHive(){
  var box = $('hiveBody');
  if (!box) return;
  if (hiveOpen) { renderRoom(hiveOpen); return; }
  var h = '<div class="hivegrid">';
  HIVE_ROOMS.forEach(function(r){
    var mins = '';
    r.who.slice(0,3).forEach(function(w){
      var b = beeById(w.id);
      if (b) mins += '<span class="hmini">' + beeSvg(b) + '</span>';
    });
    if (r.id === 'myroom') {
      mins = hasAv() ? '<span class="hmini me">' + avatarSvg(myAv(), 'h' + r.id) + '</span>'
                     : '<span class="hempty">пчёлка ещё не создана</span>';
    }
    var cnt = r.id === 'myroom' ? (hasAv() ? 'ты' : 'пусто') : (r.who.length + ' жильца');
    h += '<button class="hroom" type="button" data-room="' + r.id + '" style="--c:' + r.color + '">' +
         '<span class="hico">' + hiveIcon(r.icon) + '</span>' +
         '<span class="hname">' + esc(r.name) + '</span>' +
         '<span class="hsub">' + esc(r.sub) + '</span>' +
         '<span class="hmins">' + mins + '</span>' +
         '<span class="hcnt">' + cnt + '</span>' +
         '</button>';
  });
  h += '</div>';
  box.innerHTML = h;
  var btns = box.querySelectorAll('.hroom');
  for (var i=0;i<btns.length;i++) btns[i].onclick = function(){ hiveOpen = this.getAttribute('data-room'); renderHive(); };
}
function renderRoom(id){
  var box = $('hiveBody');
  var r = roomById(id);
  if (!r) return;
  var h = '<div class="hroomview" style="--c:' + r.color + '">' +
    '<button class="btn ghost sm hback" type="button">← Все комнаты</button>' +
    '<div class="hrhead"><span class="hico big">' + hiveIcon(r.icon) + '</span>' +
    '<div><h3>' + esc(r.name) + '</h3><div class="hrsub">' + esc(r.sub) + '</div></div></div>' +
    '<p class="hrdesc">' + esc(r.desc) + '</p>';
  if (id === 'myroom') {
    if (hasAv()) {
      h += '<div class="myroomart">' + avatarSvg(myAv(), 'hive-me') + '</div>' +
           '<p class="hrdesc">Это твоя пчёлка. Она живёт в улье, ходит на уроки вместе с репетиторами и болеет за тебя.</p>' +
           '<button class="btn" type="button" id="hiveEditAv">Изменить пчёлку</button>';
    } else {
      h += '<p class="hrdesc">Комната пока пустая. Создай свою пчёлку — и она поселится здесь.</p>' +
           '<button class="btn" type="button" id="hiveMakeAv">Создать пчёлку</button>';
    }
  } else {
    h += '<div class="hwho">';
    r.who.forEach(function(w){
      var b = beeById(w.id);
      if (!b) return;
      h += '<button class="hbee" type="button" data-bee="' + b.id + '" style="--bc:' + b.color + '">' +
           '<span class="hart">' + beeSvg(b) + '</span>' +
           '<span class="htxt"><b>' + esc(b.name) + '</b><i>' + esc(b.role) + '</i>' +
           '<span class="hru">' + esc(w.ru) + '</span>' +
           '<span class="hhear">Нажми, чтобы услышать голос</span></span>' +
           '</button>';
    });
    h += '</div>';
  }
  h += '</div>';
  box.innerHTML = h;
  var back = box.querySelector('.hback');
  if (back) back.onclick = function(){ hiveOpen = ''; renderHive(); };
  var bees = box.querySelectorAll('.hbee');
  for (var i=0;i<bees.length;i++) bees[i].onclick = function(){
    var b = beeById(this.getAttribute('data-bee'));
    if (b) { speak(b.hello, b); }
  };
  var edit = box.querySelector('#hiveEditAv');
  if (edit) edit.onclick = function(){ openCreate(); };
  var make = box.querySelector('#hiveMakeAv');
  if (make) make.onclick = function(){ openCreate(); };
}

document.addEventListener('DOMContentLoaded', function(){
  var o1 = $('openHive'), o2 = $('openHive2'), hb = $('hiveBack');
  if (o1) o1.onclick = function(){ openHive(); };
  if (o2) o2.onclick = function(){ openHive(); };
  if (hb) hb.onclick = function(){ if (typeof renderHome === 'function') renderHome(); screen('home'); };
});
