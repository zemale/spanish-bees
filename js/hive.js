// ---------- ОБЩИЙ УЛЕЙ: дом в разрезе ----------
var HIVE_ROOMS = [
  {id:'kitchen', name:'Кухня', sub:'Пахнет мёдом и пирогом', color:'#FF7A00', icon:'pot', wall:'#FFF1D6', floor:'#F0B85C',
   desc:'Самая тёплая комната улья. Здесь всегда что-то кипит, румянится и пахнет.',
   who:[
     {id:'joaquin', ru:'Печёт пирог ровно в семь.'},
     {id:'maria', ru:'Старшая пчела: очки, самовар и «а ты поел?»'},
     {id:'rosa', ru:'Приносит из сада цветочный мёд и ромашку к чаю.'}
   ]},
  {id:'bedroom', name:'Спальня', sub:'Тут тихо и уютно', color:'#7C4DFF', icon:'bed', wall:'#EFEAFF', floor:'#C9B6FF',
   desc:'Мягкие подушки из лепестков, пледы и тёплый свет. Самое спокойное место в улье.',
   who:[
     {id:'teresa', ru:'Вяжет в кресле и не спешит.'},
     {id:'blanca', ru:'Напевает колыбельные перед сном.'},
     {id:'cayetano', ru:'Читает старую книгу при свече.'}
   ]},
  {id:'library', name:'Библиотека', sub:'Книги и загадки', color:'#F5A300', icon:'book', wall:'#FFF6E0', floor:'#D9A45B',
   desc:'Полки до потолка, очки на верёвочке и запах старых страниц.',
   who:[
     {id:'teo', ru:'Объясняет всё спокойно и по делу.'},
     {id:'pepi', ru:'Пересказывает любую книгу за минуту.'}
   ]},
  {id:'hall', name:'Зал', sub:'Музыка, танцы и болтовня', color:'#FF4D8D', icon:'music', wall:'#FFEAF3', floor:'#FFB7D5',
   desc:'Кто-то танцует, кто-то играет на гитаре, а кто-то просто восхищается.',
   who:[
     {id:'isabel', ru:'Танцует, как будто никто не смотрит.'},
     {id:'carmen', ru:'Играет на гитаре и спорит со всеми сразу.'},
     {id:'diego', ru:'Восхищается всем, что видит.'}
   ]},
  {id:'workshop', name:'Мастерская', sub:'Гайки, свёрла и розыгрыши', color:'#22C55E', icon:'tools', wall:'#E8FFF2', floor:'#A8E6C3',
   desc:'Тут пахнет опилками, а по углам спрятаны сюрпризы от Хави.',
   who:[
     {id:'lucas', ru:'Придумывает шалости и делает вид, что ни при чём.'},
     {id:'javi', ru:'Исполняет шалости и подмигивает.'},
     {id:'santiago', ru:'Качает гантели и считает секунды.'}
   ]},
  {id:'post', name:'Почта', sub:'Письма со всего света', color:'#00C2A8', icon:'mail', wall:'#E6FFFB', floor:'#9EE8DD',
   desc:'Конверты, марки и посылки. Отсюда письма пчёл летят к тебе.',
   who:[
     {id:'paloma', ru:'Привозит сувениры из далёких мест.'},
     {id:'bota', ru:'Знает точное время каждого письма.'}
   ]},
  {id:'studio', name:'Радиостудия', sub:'Здесь выходят все программы', color:'#E63946', icon:'mic', wall:'#FFECEE', floor:'#F7B9BE',
   desc:'Микрофон с бантиком, часы на стене и стол, за которым ведут эфир.',
   who:[
     {id:'octavia', ru:'Болтает без остановки и ведёт прямые эфиры.'}
   ]},
  {id:'myroom', name:'Твоя комната', sub:'Тут живёт твоя пчёлка', color:'#FFC400', icon:'home', wall:'#FFFBE6', floor:'#FFE08A',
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

// ---------- мебель для сценок ----------
var HIVE_ART = {
  kitchen: function(){
    return '<rect x="246" y="24" width="124" height="88" rx="8" fill="#BFE9FF" stroke="#1F1300" stroke-width="4"/>' +
      '<circle cx="338" cy="48" r="15" fill="#FFC400"/>' +
      '<path d="M308 24 V112 M246 68 H370" stroke="#1F1300" stroke-width="3" fill="none"/>' +
      '<rect x="22" y="34" width="132" height="9" rx="4" fill="#C98A3C" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="34" y="16" width="26" height="18" rx="4" fill="#FFB020" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="70" y="12" width="24" height="22" rx="4" fill="#FF4D8D" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="104" y="18" width="30" height="16" rx="4" fill="#22C55E" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="22" y="120" width="128" height="50" rx="8" fill="#E6E6E6" stroke="#1F1300" stroke-width="4"/>' +
      '<circle cx="52" cy="145" r="10" fill="#FF7A00" stroke="#1F1300" stroke-width="3"/>' +
      '<circle cx="106" cy="145" r="10" fill="#FFC400" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="28" y="82" width="62" height="38" rx="6" fill="#FF7A00" stroke="#1F1300" stroke-width="4"/>' +
      '<path d="M44 82 C40 74 50 70 46 62 M66 82 C62 74 72 70 68 62" fill="none" stroke="#8A8A8A" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="206" y="138" width="176" height="12" rx="5" fill="#C98A3C" stroke="#1F1300" stroke-width="4"/>' +
      '<path d="M226 150 V198 M362 150 V198" stroke="#1F1300" stroke-width="7" stroke-linecap="round"/>' +
      '<ellipse cx="294" cy="128" rx="38" ry="12" fill="#F5C26B" stroke="#1F1300" stroke-width="4"/>' +
      '<path d="M264 128 H324" stroke="#C98A3C" stroke-width="2"/>' +
      '<ellipse cx="200" cy="216" rx="150" ry="18" fill="#FFD9A0" opacity=".75"/>';
  },
  bedroom: function(){
    return '<rect x="40" y="26" width="112" height="80" rx="8" fill="#1F2A55" stroke="#1F1300" stroke-width="4"/>' +
      '<circle cx="80" cy="50" r="12" fill="#FFF3B0"/>' +
      '<circle cx="118" cy="40" r="2.5" fill="#fff"/><circle cx="132" cy="70" r="2" fill="#fff"/><circle cx="66" cy="86" r="2" fill="#fff"/>' +
      '<path d="M96 26 V106 M40 66 H152" stroke="#1F1300" stroke-width="3" fill="none"/>' +
      '<rect x="190" y="118" width="190" height="46" rx="8" fill="#7C4DFF" stroke="#1F1300" stroke-width="4"/>' +
      '<rect x="190" y="130" width="190" height="34" rx="6" fill="#FFF" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="200" y="102" width="72" height="30" rx="12" fill="#FFB7D5" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="190" y="164" width="190" height="10" rx="4" fill="#5E35D6" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="24" y="148" width="34" height="48" rx="6" fill="#C98A3C" stroke="#1F1300" stroke-width="3"/>' +
      '<path d="M41 148 V126" stroke="#1F1300" stroke-width="3"/>' +
      '<path d="M22 126 H60 L52 106 H30Z" fill="#FFC400" stroke="#1F1300" stroke-width="3"/>' +
      '<ellipse cx="180" cy="216" rx="150" ry="18" fill="#D9CCFF" opacity=".8"/>';
  },
  library: function(){
    var s = '<rect x="26" y="18" width="204" height="152" rx="8" fill="#C98A3C" stroke="#1F1300" stroke-width="4"/>';
    var cols = ['#FF4D8D','#FFC400','#22C55E','#7C4DFF','#00C2A8','#FF7A00'];
    for (var row=0; row<3; row++){
      var y = 30 + row*46;
      s += '<rect x="36" y="' + (y+32) + '" width="184" height="6" fill="#8B5A2B"/>';
      for (var i=0;i<9;i++){
        var bh = 22 + ((i*7+row*5)%12);
        s += '<rect x="' + (42 + i*20) + '" y="' + (y+32-bh) + '" width="14" height="' + bh + '" rx="2" fill="' + cols[(i+row)%cols.length] + '" stroke="#1F1300" stroke-width="2"/>';
      }
    }
    s += '<rect x="250" y="112" width="128" height="56" rx="10" fill="#7C4DFF" stroke="#1F1300" stroke-width="4"/>' +
      '<rect x="258" y="120" width="112" height="40" rx="8" fill="#fff" opacity=".25"/>' +
      '<rect x="246" y="112" width="20" height="56" rx="8" fill="#5E35D6" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="362" y="112" width="20" height="56" rx="8" fill="#5E35D6" stroke="#1F1300" stroke-width="3"/>' +
      '<path d="M310 152 V120" stroke="#8B5A2B" stroke-width="5"/>' +
      '<path d="M286 104 H334 L322 82 H298Z" fill="#FFC400" stroke="#1F1300" stroke-width="3"/>' +
      '<ellipse cx="200" cy="214" rx="140" ry="16" fill="#FFE7B0" opacity=".7"/>';
    return s;
  },
  hall: function(){
    return '<rect x="150" y="14" width="100" height="28" rx="10" fill="#FF4D8D" stroke="#1F1300" stroke-width="3"/>' +
      '<text x="200" y="34" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="Arial">SALON</text>' +
      '<rect x="30" y="96" width="62" height="82" rx="10" fill="#3A2A1A" stroke="#1F1300" stroke-width="3"/>' +
      '<circle cx="61" cy="118" r="14" fill="#FFC400" stroke="#1F1300" stroke-width="3"/>' +
      '<circle cx="61" cy="152" r="20" fill="#FF4D8D" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="300" y="70" width="14" height="96" rx="5" fill="#C98A3C" stroke="#1F1300" stroke-width="3"/>' +
      '<ellipse cx="307" cy="132" rx="34" ry="26" fill="#FF7A00" stroke="#1F1300" stroke-width="4"/>' +
      '<circle cx="307" cy="128" r="9" fill="#3A2A1A"/>' +
      '<rect x="294" y="52" width="26" height="20" rx="5" fill="#3A2A1A" stroke="#1F1300" stroke-width="3"/>' +
      '<ellipse cx="200" cy="210" rx="150" ry="24" fill="#FFD1E4" opacity=".8"/>' +
      '<path d="M110 44 L140 64 M290 44 L260 64" stroke="#FFC400" stroke-width="4" stroke-linecap="round"/>';
  },
  workshop: function(){
    return '<rect x="26" y="126" width="230" height="50" rx="8" fill="#C98A3C" stroke="#1F1300" stroke-width="4"/>' +
      '<path d="M50 176 V200 M232 176 V200" stroke="#1F1300" stroke-width="3"/>' +
      '<circle cx="70" cy="58" r="26" fill="#9BE7C4" stroke="#1F1300" stroke-width="4"/>' +
      '<circle cx="70" cy="58" r="8" fill="#fff" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="140" y="96" width="44" height="30" rx="5" fill="#FFC400" stroke="#1F1300" stroke-width="3"/>' +
      '<path d="M162 96 V116" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="286" y="104" width="96" height="72" rx="8" fill="#E63946" stroke="#1F1300" stroke-width="4"/>' +
      '<rect x="286" y="120" width="96" height="8" fill="#1F1300"/>' +
      '<path d="M330 104 V86" stroke="#1F1300" stroke-width="4"/>' +
      '<path d="M300 86 H360 L352 66 H308Z" fill="#FFC400" stroke="#1F1300" stroke-width="3"/>' +
      '<ellipse cx="200" cy="214" rx="140" ry="16" fill="#CFE8D5" opacity=".8"/>';
  },
  post: function(){
    var s = '<rect x="24" y="34" width="176" height="120" rx="10" fill="#FFF3D6" stroke="#1F1300" stroke-width="4"/>';
    var cols = ['#00C2A8','#FFC400','#FF4D8D','#7C4DFF'];
    for (var i=0;i<4;i++) s += '<rect x="' + (40+i*40) + '" y="52" width="24" height="40" rx="4" fill="' + cols[i] + '" stroke="#1F1300" stroke-width="2.5"/>';
    s += '<rect x="40" y="108" width="140" height="30" rx="5" fill="#fff" stroke="#1F1300" stroke-width="2.5"/>' +
      '<path d="M40 108 L110 132 L180 108" fill="none" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="230" y="146" width="96" height="56" rx="8" fill="#E3C08B" stroke="#1F1300" stroke-width="4"/>' +
      '<path d="M230 162 H326 M278 146 V202" stroke="#1F1300" stroke-width="3"/>' +
      '<rect x="250" y="106" width="60" height="40" rx="5" fill="#fff" stroke="#1F1300" stroke-width="3"/>' +
      '<path d="M250 106 L280 128 L310 106" fill="none" stroke="#1F1300" stroke-width="2.5"/>' +
      '<ellipse cx="200" cy="216" rx="150" ry="16" fill="#BFF0E8" opacity=".7"/>';
    return s;
  },
  studio: function(){
    return '<rect x="130" y="16" width="140" height="32" rx="8" fill="#E63946" stroke="#1F1300" stroke-width="3"/>' +
      '<text x="200" y="38" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="Arial">EN EL AIRE</text>' +
      '<rect x="70" y="126" width="260" height="52" rx="12" fill="#F5E6C8" stroke="#1F1300" stroke-width="4"/>' +
      '<path d="M100 178 V202 M300 178 V202" stroke="#1F1300" stroke-width="4"/>' +
      '<rect x="168" y="62" width="14" height="64" rx="4" fill="#3A2A1A"/>' +
      '<circle cx="175" cy="60" r="16" fill="#FFC400" stroke="#1F1300" stroke-width="4"/>' +
      '<path d="M175 44 L150 70 M175 44 L200 70" stroke="#FF4D8D" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="230" y="106" width="60" height="20" rx="6" fill="#3A2A1A" stroke="#1F1300" stroke-width="3"/>' +
      '<circle cx="96" cy="60" r="24" fill="#fff" stroke="#1F1300" stroke-width="4"/>' +
      '<path d="M96 60 V48 M96 60 L106 66" stroke="#1F1300" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="200" cy="216" rx="150" ry="16" fill="#FBD3D6" opacity=".8"/>';
  },
  myroom: function(){
    return '<rect x="246" y="26" width="118" height="86" rx="8" fill="#BFE9FF" stroke="#1F1300" stroke-width="4"/>' +
      '<circle cx="336" cy="48" r="14" fill="#FFC400"/>' +
      '<path d="M305 26 V112 M246 69 H364" stroke="#1F1300" stroke-width="3" fill="none"/>' +
      '<rect x="30" y="140" width="150" height="12" rx="5" fill="#C98A3C" stroke="#1F1300" stroke-width="4"/>' +
      '<path d="M48 152 V198 M162 152 V198" stroke="#1F1300" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="78" y="104" width="54" height="36" rx="6" fill="#fff" stroke="#1F1300" stroke-width="3"/>' +
      '<path d="M78 104 L105 128 L132 104" fill="none" stroke="#1F1300" stroke-width="2.5"/>' +
      '<rect x="228" y="138" width="140" height="46" rx="10" fill="#FFC400" stroke="#1F1300" stroke-width="4"/>' +
      '<rect x="238" y="118" width="56" height="28" rx="10" fill="#FFF" stroke="#1F1300" stroke-width="3"/>' +
      '<ellipse cx="200" cy="214" rx="150" ry="18" fill="#FFE9A8" opacity=".8"/>';
  }
};

var HIVE_LINES = [
  {es:'¡Hola!', ru:'Привет!'},
  {es:'¿Qué tal?', ru:'Как дела?'},
  {es:'Buenos días', ru:'Доброе утро'},
  {es:'¿A dónde vas?', ru:'Куда идёшь?'},
  {es:'¡Vamos juntos!', ru:'Пойдём вместе!'},
  {es:'¡Qué rico huele!', ru:'Как вкусно пахнет!'},
  {es:'Hasta luego', ru:'До скорого!'},
  {es:'¡Qué bonito!', ru:'Как красиво!'},
  {es:'¿Tienes hambre?', ru:'Ты голодная?'},
  {es:'¡Buen provecho!', ru:'Приятного аппетита!'},
  {es:'¿Y tú?', ru:'А ты?'},
  {es:'¡Claro!', ru:'Конечно!'}
];

var HIVE_AT = '';
var HIVE_WALK = [];
var HIVE_TIMERS = [];
var HIVE_ME = {pitch:1.35, rate:1.05};

function hiveStop(){
  for (var i=0;i<HIVE_TIMERS.length;i++) clearTimeout(HIVE_TIMERS[i]);
  HIVE_TIMERS = [];
}

function hiveSceneSvg(r){
  return '<svg class="art" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">' +
    '<rect width="400" height="240" fill="' + r.wall + '"/>' +
    '<rect y="168" width="400" height="72" fill="' + r.floor + '"/>' +
    '<rect y="168" width="400" height="7" fill="rgba(0,0,0,.10)"/>' +
    (HIVE_ART[r.id] ? HIVE_ART[r.id]() : '') + '</svg>';
}

function hiveFig(f, x){
  var isMe = !!f.av;
  var svg = isMe ? avatarSvg(myAv(), 'hive-av') : beeSvg(f.b);
  var tag = isMe ? 'Ты' : (f.b.name || '');
  return '<span class="hfig' + (isMe ? ' me' : '') + (f.walk ? ' walk' : '') + '" data-who="' + (isMe ? 'me' : f.b.id) + '" style="left:' + x + '%">' +
    '<span class="hbub"></span>' +
    '<span class="hpic">' + svg + '</span>' +
    '<span class="hnm">' + esc(tag) + '</span>' +
    '</span>';
}

function hiveResidents(r){
  var list = [];
  if (r.id === 'myroom') {
    if (hasAv()) list.push({av:true});
    return list;
  }
  r.who.forEach(function(w){ var b = beeById(w.id); if (b) list.push({b:b}); });
  HIVE_WALK.forEach(function(id){
    var dup = false;
    list.forEach(function(f){ if (f.b && f.b.id === id) dup = true; });
    var b = beeById(id);
    if (!dup && b) list.push({b:b, walk:true});
  });
  if (hasAv()) list.push({av:true});
  return list;
}

var hiveOpen = '';
function openHive(){
  HIVE_AT = '';
  renderHive();
  screen('hive');
}
function renderHive(){
  var box = $('hiveBody');
  if (!box) return;
  if (hiveOpen) { renderRoom(hiveOpen); return; }
  hiveStop();
  var h = '<div class="house">';
  HIVE_ROOMS.forEach(function(r){
    var figs = '';
    if (r.id === 'myroom') {
      if (hasAv()) figs = hiveFig({av:true}, 50);
    } else {
      var n = Math.min(r.who.length, 3);
      for (var i=0;i<n;i++){
        var b = beeById(r.who[i].id);
        if (b) figs += hiveFig({b:b}, 100*(i+0.5)/n);
      }
    }
    h += '<button class="hroom" type="button" data-room="' + r.id + '" style="--c:' + r.color + '">' +
      '<span class="hscene">' + hiveSceneSvg(r) + '<span class="hfigs">' + figs + '</span></span>' +
      '<span class="hplate"><span class="hico sm">' + hiveIcon(r.icon) + '</span>' +
      '<span class="hptxt"><b>' + esc(r.name) + '</b><i>' + esc(r.sub) + '</i></span></span>' +
      '</button>';
  });
  h += '</div>';
  box.innerHTML = h;
  var btns = box.querySelectorAll('.hroom');
  for (var j=0;j<btns.length;j++) btns[j].onclick = function(){
    hiveGo(this.getAttribute('data-room'));
  };
}

function renderRoom(id){
  var box = $('hiveBody');
  var r = roomById(id);
  if (!r) return;
  hiveStop();
  var list = hiveResidents(r);
  var n = Math.max(list.length, 1);
  var figs = '';
  list.forEach(function(f, i){ figs += hiveFig(f, 100*(i+0.5)/n); });
  var h = '<div class="hroomview" style="--c:' + r.color + '">' +
    '<button class="btn ghost sm hback" type="button">← Весь дом</button>' +
    '<div class="hrhead"><span class="hico">' + hiveIcon(r.icon) + '</span>' +
    '<div><h3>' + esc(r.name) + '</h3><div class="hrsub">' + esc(r.sub) + '</div></div></div>' +
    '<div class="hscene big">' + hiveSceneSvg(r) + '<span class="hfigs">' + figs + '</span></div>' +
    '<p class="hrdesc">' + esc(r.desc) + '</p>';
  if (r.id === 'myroom') {
    if (hasAv()) {
      h += '<p class="hrdesc">Это твоя пчёлка. Она ходит по улью, навещает друзей и болтает с ними по-испански.</p>' +
           '<button class="btn" type="button" id="hiveEditAv">Изменить пчёлку</button> ';
    } else {
      h += '<p class="hrdesc">Комната пока пустая. Создай свою пчёлку — и она поселится здесь.</p>' +
           '<button class="btn" type="button" id="hiveMakeAv">Создать пчёлку</button> ';
    }
  }
  if (list.length) h += '<button class="btn sm" type="button" id="hiveTalk">Поболтать по-испански</button>';
  h += '<div class="hnav">';
  HIVE_ROOMS.forEach(function(t){
    if (t.id === id) return;
    h += '<button class="hnavb" type="button" data-go="' + t.id + '" style="--c:' + t.color + '">→ ' + esc(t.name) + '</button>';
  });
  h += '</div></div>';
  box.innerHTML = h;
  var back = box.querySelector('.hback');
  if (back) back.onclick = function(){ hiveOpen = ''; HIVE_AT = ''; renderHive(); };
  var edit = box.querySelector('#hiveEditAv');
  if (edit) edit.onclick = function(){ openCreate(); };
  var make = box.querySelector('#hiveMakeAv');
  if (make) make.onclick = function(){ openCreate(); };
  var nav = box.querySelectorAll('.hnavb');
  for (var i=0;i<nav.length;i++) nav[i].onclick = function(){ hiveGo(this.getAttribute('data-go')); };
  var talk = box.querySelector('#hiveTalk');
  if (talk) talk.onclick = function(){
    var who = null;
    for (var k=0;k<list.length;k++) if (list[k].b) { who = list[k].b.id; break; }
    if (who) hiveExchange(who);
  };
  var figsEls = box.querySelectorAll('.hfig');
  for (var q=0;q<figsEls.length;q++) figsEls[q].onclick = function(){
    var who = this.getAttribute('data-who');
    if (who === 'me') { var l = HIVE_LINES[0]; hiveSay('me', l.es, l.ru); return; }
    var b = beeById(who);
    if (!b) return;
    hiveSay(who, b.hello, '');
    if (hasAv()) {
      var l2 = HIVE_LINES[Math.floor(Math.random()*HIVE_LINES.length)];
      HIVE_TIMERS.push(setTimeout(function(){ hiveSay('me', l2.es, l2.ru); }, 2200));
    }
  };
  if (r.id !== 'myroom') HIVE_TIMERS.push(setTimeout(function(){ hiveEnterTalk(list); }, 350));
}

function hiveEnterTalk(list){
  var who = null;
  for (var i=0;i<list.length;i++) if (list[i].b) { who = list[i].b.id; break; }
  if (who) hiveExchange(who);
}

function hiveSay(who, es, ru){
  var fig = document.querySelector('.hfig[data-who="' + who + '"]');
  if (!fig) return;
  var b = fig.querySelector('.hbub');
  if (!b) return;
  b.innerHTML = '<b>' + esc(es) + '</b>' + (ru ? '<i>' + esc(ru) + '</i>' : '');
  b.classList.add('on');
  var bee = (who === 'me') ? HIVE_ME : beeById(who);
  speak(es, bee);
  HIVE_TIMERS.push(setTimeout(function(){ b.classList.remove('on'); }, 2600));
}

function hiveExchange(residentId){
  hiveStop();
  var lines = [];
  var me = hasAv();
  var pick = function(){ return HIVE_LINES[Math.floor(Math.random()*HIVE_LINES.length)]; };
  if (me) lines.push({who:'me', es:pick().es, ru:''});
  var a = pick();
  lines.push({who:residentId, es:a.es, ru:a.ru});
  if (me) {
    var b = pick();
    lines.push({who:'me', es:b.es, ru:b.ru});
    var c = pick();
    lines.push({who:residentId, es:c.es, ru:c.ru});
  }
  var t = 0;
  lines.forEach(function(l){
    HIVE_TIMERS.push(setTimeout(function(){ hiveSay(l.who, l.es, l.ru); }, t));
    t += 2400;
  });
}

function hiveGo(id){
  if (!roomById(id)) return;
  hiveStop();
  var target = roomById(id);
  HIVE_WALK = HIVE_WALK.filter(function(wid){
    for (var i=0;i<target.who.length;i++) if (target.who[i].id === wid) return false;
    return true;
  });
  var cur = roomById(HIVE_AT);
  if (cur && cur.id !== id && hasAv()) {
    var cand = [];
    cur.who.forEach(function(w){
      var stays = false;
      for (var i=0;i<target.who.length;i++) if (target.who[i].id === w.id) stays = true;
      if (!stays && HIVE_WALK.indexOf(w.id) < 0) cand.push(w.id);
    });
    if (cand.length && HIVE_WALK.length < 2) HIVE_WALK.push(cand[Math.floor(Math.random()*cand.length)]);
  }
  HIVE_AT = id;
  hiveOpen = id;
  renderHive();
  if (HIVE_WALK.length) {
    HIVE_TIMERS.push(setTimeout(function(){
      var l = HIVE_LINES[4];
      hiveSay(HIVE_WALK[0], l.es, l.ru);
    }, 300));
  }
}

document.addEventListener('DOMContentLoaded', function(){
  var o1 = $('openHive'), o2 = $('openHive2'), hb = $('hiveBack');
  if (o1) o1.onclick = function(){ openHive(); };
  if (o2) o2.onclick = function(){ openHive(); };
  if (hb) hb.onclick = function(){ if (typeof renderHome === 'function') renderHome(); screen('home'); };
});