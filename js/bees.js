// Пчёлы-репетиторы сайта «Испанский с пчёлами»

var BEE_TUTORS = [
  {id:'pepi', name:'Пеппи', role:'Торопыга', voice:'звонкий, быстрый', rx:42, ry:46, acc:['scarf'], c:'#FF6FA8', mouth:'smile'},
  {id:'teo', name:'Тео', role:'Мудрая', voice:'низкий, спокойный', rx:50, ry:52, acc:['glasses','sunflower'], mouth:'calm'},
  {id:'lucas', name:'Лукас', role:'Хитрец', voice:'быстрый, насмешливый', rx:44, ry:48, acc:['tshirt'], c:'#2FA36B', text:'¡Hola!', mouth:'smirk'},
  {id:'octavia', name:'Октавия', role:'Болтушка', voice:'весёлый, взахлёб', rx:34, ry:56, base:'#FFE07A', stripes:['#8B5CF6','#22C1C3','#F472B6'], acc:['flowerCrown'], mouth:'open'},
  {id:'diego', name:'Диего', role:'Восторженный', voice:'громкий, звонкий', rx:42, ry:46, acc:['horns','scarf'], c:'#E63946', mouth:'open'},
  {id:'bota', name:'Бота', role:'Пунктуальная', voice:'механический, ровный', rx:44, ry:46, base:'#C9D3DE', dark:'#5A6B7C', acc:['robot'], mouth:'line', robot:true},
  {id:'teresa', name:'Тереза', role:'Терпеливая', voice:'медленный, мягкий', rx:54, ry:42, acc:['glasses','shawl'], c:'#A78BDA', mouth:'smile'},
  {id:'cayetano', name:'Каэтано', role:'Спокойный', voice:'глубокий, как сказка', rx:56, ry:46, wing:0.6, acc:['sombrero','mustache'], mouth:'smile'},
  {id:'javi', name:'Хави', role:'Озорной', voice:'хитрый, игривый', rx:44, ry:46, stripes:['#34D399','#FB923C'], acc:['bow'], c:'#2FA36B', mouth:'grin'},
  {id:'blanca', name:'Бланка', role:'Нежная', voice:'певучий, нараспев', rx:42, ry:46, base:'#FFE9A8', acc:['petals','bow'], c:'#7EC8F0', mouth:'smile'},
  {id:'maria', name:'Мария', role:'Старшая пчела', voice:'вежливый, спокойный', rx:46, ry:44, acc:['hairbun','glasses','shawl'], c:'#C9A27E', mouth:'calm'},
  {id:'carmen', name:'Кармен', role:'Бунтарка', voice:'дерзкий, живой', rx:42, ry:46, acc:['flowerEar','smirk'], c:'#E63946', mouth:'smirk'},
  {id:'rosa', name:'Роса', role:'Садовница', voice:'тёплый, тихий', rx:44, ry:48, acc:['strawHat','hatFlower'], c:'#F472B6', mouth:'smile'},
  {id:'santiago', name:'Сантьяго', role:'Спортсмен', voice:'бодрый, громкий', rx:46, ry:48, acc:['bandana','whistle'], c:'#2F7FE0', mouth:'grin'},
  {id:'joaquin', name:'Хоакин', role:'Повар', voice:'сытый, добродушный', rx:50, ry:50, acc:['chefHat','apron'], mouth:'smile', freckles:true},
  {id:'isabel', name:'Исабель', role:'Танцовщица', voice:'певучий, страстный', rx:44, ry:48, acc:['dress'], c:'#E63950', mouth:'smile'},
  {id:'paloma', name:'Палома', role:'Путешественница', voice:'восторженный, лёгкий', rx:42, ry:46, acc:['panama','straps'], c:'#C58B5A', mouth:'open'}
];

function wingOne(cx, cy, ws, rot){
  var rx = 26*ws, ry = 38*ws;
  return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" transform="rotate('+rot+' '+cx+' '+cy+')" fill="#EAF9FF" stroke="#7CC8EA" stroke-width="3"/>' +
    '<path d="M'+(cx-4)+' '+(cy-ry*0.55)+' Q'+(cx-rx*0.4)+' '+cy+' '+(cx-2)+' '+(cy+ry*0.5)+'" fill="none" stroke="#B7E4F7" stroke-width="2.5"/>';
}

function flowerSvg(cx, cy, r, color, center){
  var s = '';
  for(var i=0;i<5;i++){
    var a = (i*72 - 90) * Math.PI / 180;
    s += '<circle cx="'+(cx + Math.cos(a)*r*0.95).toFixed(1)+'" cy="'+(cy + Math.sin(a)*r*0.95).toFixed(1)+'" r="'+(r*0.62).toFixed(1)+'" fill="'+color+'" stroke="rgba(90,50,20,.25)" stroke-width="1.5"/>';
  }
  return s + '<circle cx="'+cx+'" cy="'+cy+'" r="'+(r*0.5).toFixed(1)+'" fill="'+(center||'#FFD23F')+'"/>';
}

function eyesSvg(b, o){
  var s = '';
  var cy = 67;
  var cols = [88, 112];
  for(var i=0;i<2;i++){
    var cx = cols[i];
    if (b.acc.indexOf('smirk') >= 0) { /* nothing */ }
    s += '<ellipse cx="'+cx+'" cy="'+cy+'" rx="11.5" ry="13" fill="#fff" stroke="'+o+'" stroke-width="2.5"/>';
    s += '<circle cx="'+(cx + (i? -1.5 : 1.5))+'" cy="'+(cy+0.5)+'" r="6" fill="'+(b.robot ? '#22C1C3' : o)+'"/>';
    s += '<circle cx="'+(cx + (i? -3 : 0))+'" cy="'+(cy-2)+'" r="2.2" fill="#fff"/>';
  }
  return s;
}

function mouthSvg(b, o){
  var m = b.mouth || 'smile';
  if (m === 'open') return '<path d="M91 84 Q100 102 109 84 Z" fill="#7A2E3B" stroke="'+o+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M95 92 Q100 97 105 92" stroke="#FF8FA8" stroke-width="3" fill="none" stroke-linecap="round"/>';
  if (m === 'smirk') return '<path d="M90 85 Q101 93 110 82" stroke="'+o+'" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M112 80 Q116 78 118 80" stroke="'+o+'" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  if (m === 'grin') return '<path d="M89 82 Q100 98 111 82 Z" fill="#fff" stroke="'+o+'" stroke-width="2.5" stroke-linejoin="round"/>';
  if (m === 'calm') return '<path d="M93 86 Q100 90 107 86" stroke="'+o+'" stroke-width="3" fill="none" stroke-linecap="round"/>';
  if (m === 'line') return '<rect x="91" y="84" width="18" height="4" rx="2" fill="'+o+'"/>';
  return '<path d="M91 84 Q100 94 109 84" stroke="'+o+'" stroke-width="3" fill="none" stroke-linecap="round"/>';
}

function antennaeSvg(o){
  return '<path d="M87 40 Q80 24 76 15" stroke="'+o+'" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="76" cy="14" r="5" fill="'+o+'"/>' +
         '<path d="M113 40 Q120 24 124 15" stroke="'+o+'" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="124" cy="14" r="5" fill="'+o+'"/>';
}

function bodyOverlay(a, b, o){
  var c = b.c || '#FF6FA8';
  if (a === 'tshirt') {
    return '<rect x="0" y="146" width="200" height="90" fill="'+c+'"/>' +
      '<path d="M84 146 Q100 158 116 146" fill="none" stroke="'+o+'" stroke-width="3"/>' +
      (b.text ? '<text x="100" y="176" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="800" fill="#fff">'+b.text+'</text>' : '');
  }
  if (a === 'dress') {
    var dots = '';
    for (var y=146; y<200; y+=18) {
      for (var x=58; x<150; x+=20) {
        dots += '<circle cx="'+(x + ((y/18)%2 ? 10 : 0))+'" cy="'+y+'" r="4" fill="#fff" opacity=".9"/>';
      }
    }
    return '<rect x="0" y="138" width="200" height="100" fill="'+c+'"/>' + dots +
      '<path d="M52 138 Q100 152 148 138" fill="none" stroke="'+o+'" stroke-width="3"/>';
  }
  if (a === 'apron') {
    return '<path d="M66 150 Q100 142 134 150 L142 200 L58 200 Z" fill="#fff" stroke="'+o+'" stroke-width="2.5"/>' +
      '<path d="M80 150 L80 126" stroke="#fff" stroke-width="7"/><path d="M120 150 L120 126" stroke="#fff" stroke-width="7"/>';
  }
  if (a === 'straps') {
    return '<path d="M78 104 Q66 130 68 160" stroke="#8B5A2B" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M122 104 Q134 130 132 160" stroke="#8B5A2B" stroke-width="7" fill="none" stroke-linecap="round"/>';
  }
  return '';
}

function headAcc(a, b, o){
  var c = b.c || '#FF6FA8';
  if (a === 'glasses') {
    return '<circle cx="88" cy="67" r="13.5" fill="rgba(255,255,255,.35)" stroke="'+o+'" stroke-width="3"/>' +
      '<circle cx="112" cy="67" r="13.5" fill="rgba(255,255,255,.35)" stroke="'+o+'" stroke-width="3"/>' +
      '<path d="M101 67 Q100 64 99 67" stroke="'+o+'" stroke-width="3" fill="none"/>';
  }
  if (a === 'scarf') {
    return '<path d="M66 95 Q100 112 134 95 L132 111 Q100 127 68 111 Z" fill="'+c+'" stroke="'+o+'" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M126 108 L146 132 L134 140 L120 114 Z" fill="'+c+'" stroke="'+o+'" stroke-width="3" stroke-linejoin="round"/>';
  }
  if (a === 'shawl') {
    return '<path d="M55 95 Q100 118 145 95 L146 112 Q100 136 54 112 Z" fill="'+c+'" stroke="'+o+'" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M62 104 Q100 124 138 104" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3"/>' +
      '<path d="M100 108 L100 128" stroke="rgba(255,255,255,.55)" stroke-width="3"/>';
  }
  if (a === 'cap') {
    return '<path d="M68 48 Q100 16 132 48 L132 56 Q100 44 68 56 Z" fill="'+c+'" stroke="'+o+'" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M130 50 Q156 52 160 64 Q142 62 126 58 Z" fill="'+c+'" stroke="'+o+'" stroke-width="3" stroke-linejoin="round"/>';
  }
  if (a === 'sombrero') {
    return '<ellipse cx="100" cy="42" rx="58" ry="14" fill="#E0A33C" stroke="'+o+'" stroke-width="3.5"/>' +
      '<path d="M76 42 Q78 16 100 16 Q122 16 124 42 Z" fill="#EAB955" stroke="'+o+'" stroke-width="3.5"/>' +
      '<path d="M79 34 Q100 28 121 34" fill="none" stroke="#B5651D" stroke-width="6"/>';
  }
  if (a === 'strawHat') {
    return '<ellipse cx="100" cy="42" rx="48" ry="11" fill="#E9D39B" stroke="'+o+'" stroke-width="3.5"/>' +
      '<path d="M74 42 Q76 20 100 20 Q124 20 126 42 Z" fill="#F2E2B5" stroke="'+o+'" stroke-width="3.5"/>' +
      '<path d="M78 34 Q100 29 122 34" fill="none" stroke="'+c+'" stroke-width="6"/>';
  }
  if (a === 'hatFlower') {
    return flowerSvg(126, 32, 9, '#F472B6', '#FFD23F');
  }
  if (a === 'panama') {
    return '<ellipse cx="100" cy="43" rx="46" ry="9" fill="#F2E0B8" stroke="'+o+'" stroke-width="3.5"/>' +
      '<path d="M76 43 Q76 20 100 20 Q124 20 124 43 Z" fill="#FAEDCE" stroke="'+o+'" stroke-width="3.5"/>' +
      '<path d="M78 36 Q100 31 122 36" fill="none" stroke="'+c+'" stroke-width="6"/>';
  }
  if (a === 'chefHat') {
    return '<g fill="#fff" stroke="'+o+'" stroke-width="3"><circle cx="76" cy="30" r="15"/><circle cx="100" cy="20" r="18"/><circle cx="124" cy="30" r="15"/><rect x="70" y="34" width="60" height="20" rx="8"/></g>';
  }
  if (a === 'bandana') {
    return '<path d="M67 52 Q100 34 133 52 L133 62 Q100 46 67 62 Z" fill="'+c+'" stroke="'+o+'" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M130 58 L148 68 L138 74 L126 64 Z" fill="'+c+'" stroke="'+o+'" stroke-width="3"/>';
  }
  if (a === 'bow') {
    return '<path d="M100 102 L78 88 L78 118 Z" fill="'+c+'" stroke="'+o+'" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M100 102 L122 88 L122 118 Z" fill="'+c+'" stroke="'+o+'" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="102" r="7" fill="'+c+'" stroke="'+o+'" stroke-width="3"/>';
  }
  if (a === 'horns') {
    return '<path d="M80 40 L82 18 L92 38 Z" fill="#FFE7A8" stroke="'+o+'" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M120 40 L118 18 L108 38 Z" fill="#FFE7A8" stroke="'+o+'" stroke-width="3" stroke-linejoin="round"/>';
  }
  if (a === 'mustache') {
    return '<path d="M92 88 Q82 82 76 88" stroke="'+o+'" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M108 88 Q118 82 124 88" stroke="'+o+'" stroke-width="4" fill="none" stroke-linecap="round"/>';
  }
  if (a === 'hairbun') {
    return '<path d="M69 56 Q76 28 100 28 Q124 28 131 56 Q100 42 69 56 Z" fill="#D8D0C6" stroke="'+o+'" stroke-width="3"/>' +
      '<circle cx="100" cy="22" r="13" fill="#D8D0C6" stroke="'+o+'" stroke-width="3"/>' +
      '<path d="M88 22 Q100 14 112 22" fill="none" stroke="#B8AEA2" stroke-width="3"/>';
  }
  if (a === 'flowerEar') {
    return flowerSvg(127, 42, 12, c, '#FFD23F') +
      '<path d="M118 52 Q110 58 112 66" stroke="#2E7D5B" stroke-width="5" fill="none" stroke-linecap="round"/>';
  }
  if (a === 'flowerCrown') {
    return flowerSvg(74, 38, 9, '#F472B6', '#FFD23F') + flowerSvg(100, 28, 10, '#FFD23F', '#F472B6') + flowerSvg(126, 38, 9, '#8B5CF6', '#FFD23F');
  }
  if (a === 'sunflower') {
    return flowerSvg(154, 98, 15, '#FFC93C', '#8B5A2B') +
      '<path d="M154 116 L154 134" stroke="#2E7D5B" stroke-width="5" fill="none"/>';
  }
  if (a === 'petals') {
    var p = '';
    for (var i=0;i<8;i++){
      var a2 = (i*45) * Math.PI/180;
      p += '<ellipse cx="'+(100+Math.cos(a2)*30).toFixed(1)+'" cy="'+(104+Math.sin(a2)*14).toFixed(1)+'" rx="12" ry="9" transform="rotate('+(i*45)+' '+(100+Math.cos(a2)*30).toFixed(1)+' '+(104+Math.sin(a2)*14).toFixed(1)+')" fill="#FFC2DE" stroke="'+o+'" stroke-width="2"/>';
    }
    return p;
  }
  if (a === 'whistle') {
    return '<path d="M84 104 Q100 128 116 104" stroke="#FFD23F" stroke-width="3" fill="none"/>' +
      '<circle cx="100" cy="130" r="8" fill="#FFB800" stroke="'+o+'" stroke-width="3"/>';
  }
  if (a === 'robot') {
    return '<path d="M100 36 L100 16" stroke="'+o+'" stroke-width="3.5" stroke-linecap="round"/><circle cx="100" cy="13" r="6" fill="#FFD23F" stroke="'+o+'" stroke-width="2.5"/>' +
      '<circle cx="66" cy="70" r="5" fill="#9AA9B8" stroke="'+o+'" stroke-width="2"/><circle cx="134" cy="70" r="5" fill="#9AA9B8" stroke="'+o+'" stroke-width="2"/>' +
      '<path d="M70 92 L130 92" stroke="'+o+'" stroke-width="2" opacity=".35"/>';
  }
  return '';
}

function beeSvg(b){
  var o = b.dark || '#3A2A1A';
  var rx = b.rx || 46, ry = b.ry || 50;
  var ws = b.wing || 1;
  var clip = 'bclip-' + b.id;
  var acc = b.acc || [];

  var wings = '<g opacity=".95">' + wingOne(100 - 33*ws, 84, ws, -24) + wingOne(100 + 33*ws, 84, ws, 24) + '</g>';

  var arms = '<ellipse cx="'+(100 - rx - 2)+'" cy="130" rx="10" ry="7" fill="'+(b.base||'#FFC93C')+'" stroke="'+o+'" stroke-width="3"/>' +
             '<ellipse cx="'+(100 + rx + 2)+'" cy="130" rx="10" ry="7" fill="'+(b.base||'#FFC93C')+'" stroke="'+o+'" stroke-width="3"/>';

  var stripes = b.stripes || [o];
  var bands = '';
  var ys = [100, 130, 160];
  for (var i=0;i<3;i++){
    bands += '<rect x="0" y="'+ys[i]+'" width="200" height="15" fill="'+stripes[i % stripes.length]+'" transform="rotate(-8 100 128)"/>';
  }

  var overlay = '';
  for (var j=0;j<acc.length;j++) overlay += bodyOverlay(acc[j], b, o);

  var body = '<g clip-path="url(#'+clip+')">' +
      '<rect x="0" y="0" width="200" height="220" fill="'+(b.base||'#FFC93C')+'"/>' + bands + overlay +
    '</g>' +
    '<ellipse cx="100" cy="128" rx="'+rx+'" ry="'+ry+'" fill="none" stroke="'+o+'" stroke-width="3.5"/>' +
    '<ellipse cx="84" cy="112" rx="15" ry="22" fill="#fff" opacity=".22"/>';

  var head = '<circle cx="100" cy="67" r="33" fill="'+(b.base||'#FFC93C')+'" stroke="'+o+'" stroke-width="3.5"/>';

  var face = eyesSvg(b, o) +
    '<ellipse cx="73" cy="80" rx="7" ry="4.5" fill="#FF8FA8" opacity=".55"/>' +
    '<ellipse cx="127" cy="80" rx="7" ry="4.5" fill="#FF8FA8" opacity=".55"/>' +
    mouthSvg(b, o);

  var headAccs = '';
  var bodyAccs = [];
  for (var k=0;k<acc.length;k++){
    if (acc[k] === 'robot') headAccs += headAcc(acc[k], b, o);
    else headAccs += headAcc(acc[k], b, o);
  }

  var ant = b.robot ? '' : antennaeSvg(o);

  return '<svg viewBox="0 0 200 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+(b.name||'')+'">' +
    '<defs><clipPath id="'+clip+'"><ellipse cx="100" cy="128" rx="'+rx+'" ry="'+ry+'"/></clipPath></defs>' +
    wings + arms + body + ant + head + face + headAccs +
    '</svg>';
}

// Голос, характер и цвет карточки для интерфейса
var BEE_STYLE = {
  pepi:{color:'#FF4D8D', pitch:1.55, rate:1.18, hello:'¡Hola! Soy Pepi. ¡Vamos, vamos!', start:'Быстро-быстро начинаем!', praise:'¡Sí! ¡Rapidito y bien!', oops:'¡Casi! Otra vez, rápido.', praiseRu:'Да! Быстро и верно!', oopsRu:'Почти! Ещё раз, быстро.'},
  teo:{color:'#F5A300', pitch:0.85, rate:0.88, hello:'Hola. Soy Teo. Con calma.', start:'Сядем поудобнее и всё разберём.', praise:'Muy bien. Con calma.', oops:'Sin prisa. Prueba otra vez.', praiseRu:'Очень хорошо. Спокойно.', oopsRu:'Не спеши. Попробуй ещё раз.'},
  lucas:{color:'#22A06B', pitch:1.05, rate:1.12, hello:'¡Buenas! Soy Lucas.', start:'Ну что, посмотрим, на что ты способна.', praise:'¡Ja! ¡Correcto!', oops:'Casi, casi. Piensa.', praiseRu:'Ха! Правильно!', oopsRu:'Почти. Думай!'},
  octavia:{color:'#8B5CF6', pitch:1.5, rate:1.25, hello:'¡Holaaa! Soy Octavia, ¡qué alegría!', start:'Ой, как интересно! Начинаем!', praise:'¡Bravo! ¡Genial!', oops:'¡Ay! Otra vez, ¡venga!', praiseRu:'Браво! Отлично!', oopsRu:'Ой! Давай ещё разок!'},
  diego:{color:'#FF3B30', pitch:1.45, rate:1.18, hello:'¡Hola! Soy Diego. ¡Increíble!', start:'¡Vamos! Это будет невероятно!', praise:'¡Increíble! ¡Perfecto!', oops:'¡Casi! Otra vez, ¡más!', praiseRu:'Невероятно! Просто огонь!', oopsRu:'Почти! Ещё раз, смелее!'},
  bota:{color:'#00B8D9', pitch:0.9, rate:1.0, hello:'Hola. Soy Bota. Programa iniciado.', start:'Урок запущен. Внимание на экран.', praise:'Correcto. Cero errores.', oops:'Error. Inténtalo de nuevo.', praiseRu:'Верно. Ноль ошибок.', oopsRu:'Ошибка. Попробуй снова.'},
  teresa:{color:'#A78BDA', pitch:1.15, rate:0.78, hello:'Hola... Soy Teresa. Sin prisa.', start:'Не спеши... начнём потихоньку.', praise:'Muy bien... despacito.', oops:'No pasa nada... otra vez.', praiseRu:'Очень хорошо... не торопись.', oopsRu:'Ничего... попробуй ещё раз.'},
  cayetano:{color:'#2F7FE0', pitch:0.65, rate:0.8, hello:'¡Hola! Soy Cayetano.', start:'Слушай сказку испанских слов...', praise:'Correcto. Como un cuento.', oops:'No pasa nada. Otra vez.', praiseRu:'Верно. Как в сказке.', oopsRu:'Не беда. Ещё разок.'},
  javi:{color:'#22C55E', pitch:1.3, rate:1.1, hello:'¡Hola, hola! Soy Javi.', start:'Хи-хи, сейчас пошалим со словами!', praise:'¡Eres muy lista!', oops:'¡Ja! Casi. Otra vez.', praiseRu:'Умница! Правильно!', oopsRu:'Ага, попался! Ещё раз.'},
  blanca:{color:'#38BDF8', pitch:1.35, rate:0.92, hello:'¡Hola, corazón! Soy Blanca.', start:'Тихо-тихо, моя хорошая, начнём.', praise:'¡Qué bonito! Muy bien.', oops:'No te preocupes. Prueba otra vez.', praiseRu:'Как красиво! Верно.', oopsRu:'Не расстраивайся, попробуй ещё.'},
  maria:{color:'#D97706', pitch:1.05, rate:0.85, hello:'Buenos días. Soy María. Encantada.', start:'Пожалуйста, не волнуйся. Начнём спокойно.', praise:'Muy bien. Estoy orgullosa.', oops:'No pasa nada, cariño. Otra vez.', praiseRu:'Очень хорошо. Я горжусь.', oopsRu:'Ничего страшного, милая. Ещё раз.'},
  carmen:{color:'#E11D48', pitch:1.25, rate:1.12, hello:'¡Eh, hola! Soy Carmen.', start:'Правила? Какие правила! Просто говори!', praise:'¡Eso es! ¡Correcto!', oops:'No. Vamos otra vez.', praiseRu:'Вот это по-нашему! Правильно.', oopsRu:'Не-а. Давай по-новому!'},
  rosa:{color:'#F472B6', pitch:1.3, rate:0.88, hello:'Hola... Soy Rosa.', start:'Как цветочек, слово раскроется.', praise:'¡Como una flor! Muy bien.', oops:'No pasa nada. Otra vez.', praiseRu:'Как цветочек расцвёл! Верно.', oopsRu:'Ничего, попробуй ещё.'},
  santiago:{color:'#2563EB', pitch:1.25, rate:1.15, hello:'¡Hola! ¡Soy Santiago! ¡Vamos!', start:'Разминка окончена! Вперёд!', praise:'¡Vamos! ¡Estás en forma!', oops:'¡Casi! ¡Otro intento!', praiseRu:'Давай! Ты в отличной форме!', oopsRu:'Мимо! Ещё подход!'},
  joaquin:{color:'#F59E0B', pitch:0.95, rate:0.92, hello:'¡Hola! Soy Joaquín. ¡Qué rico!', start:'Сперва разогреем аппетит словами!', praise:'¡Muy rico! ¡Bien hecho!', oops:'Casi. Otra vez, con calma.', praiseRu:'Вкусно! То есть верно!', oopsRu:'Чуть не то! Давай ещё раз.'},
  isabel:{color:'#DB2777', pitch:1.3, rate:1.05, hello:'¡Hola! Soy Isabel. ¡Olé!', start:'Споём это слово? Начинаем!', praise:'¡Olé! ¡Correcto!', oops:'No pasa nada. ¡Otra vez con fuego!', praiseRu:'Оле! Правильно!', oopsRu:'Не беда! Ещё раз, с огоньком!'},
  paloma:{color:'#0EA5E9', pitch:1.45, rate:1.1, hello:'¡Hola! Soy Paloma. ¡Vamos a viajar!', start:'Собираем чемодан! Едем учить!', praise:'¡Genial! ¡Seguimos viajando!', oops:'¡Ay, no! Otra vez.', praiseRu:'Отлично! Летим дальше!', oopsRu:'Ой, не туда! Ещё разок!'}
};
BEE_TUTORS.forEach(function(b){
  var e = BEE_STYLE[b.id] || {};
  for (var k in e) b[k] = e[k];
  if (!b.color) b.color = '#FFB800';
});
