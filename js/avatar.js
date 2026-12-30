// Пчёлка-аватар игрока: форма тела, цвет, полоски, улыбка, крылья, аксессуары
var AV_DEF = {body:'round', color:'#FFC93C', stripe:'#3A2A1A', mouth:'smile', wings:'round', wingColor:'#EAF9FF', acc:[]};

var AV_BODIES = [
  {id:'round', name:'Круглая', rx:46, ry:50},
  {id:'slim', name:'Стройная', rx:34, ry:56},
  {id:'chubby', name:'Пухлая', rx:58, ry:46}
];
var AV_COLORS = ['#FFC93C','#FFE07A','#FFA45B','#FF8FA8','#FFD6E8','#8FD3F4','#A5E07A','#C7B6F2','#F5F0E6'];
var AV_STRIPES = ['#3A2A1A','#8B5A2B','#FF4D8D','#7C4DFF','#00B8D9','#22A06B','#E63946','#FFFFFF'];
var AV_MOUTHS = [
  {id:'smile', name:'Улыбка'},
  {id:'grin', name:'До ушей'},
  {id:'open', name:'Восторг'},
  {id:'calm', name:'Спокойная'}
];
var AV_WINGS = [
  {id:'round', name:'Круглые'},
  {id:'long', name:'Длинные'},
  {id:'heart', name:'Сердечком'},
  {id:'butterfly', name:'Бабочкины'},
  {id:'small', name:'Маленькие'}
];
var AV_WINGCOLORS = [
  {c:'#EAF9FF', s:'#7CC8EA', v:'#B7E4F7', name:'Голубые'},
  {c:'#FFE3F0', s:'#F08BB8', v:'#FFC2DC', name:'Розовые'},
  {c:'#FFF4C2', s:'#E0BC4E', v:'#F2DE96', name:'Лимонные'},
  {c:'#E9E1FF', s:'#A48BE0', v:'#CFC2F5', name:'Сиреневые'}
];
var AV_ACC = [
  {id:'bow', name:'Бантик', price:0},
  {id:'glasses', name:'Очки', price:0},
  {id:'scarf', name:'Шарфик', price:30},
  {id:'cap', name:'Кепочка', price:35},
  {id:'flowerEar', name:'Цветочек за ушком', price:35},
  {id:'bandana', name:'Бандана', price:40},
  {id:'mustache', name:'Усики', price:40},
  {id:'hatFlower', name:'Шляпка с цветком', price:45},
  {id:'tshirt', name:'Футболочка', price:50},
  {id:'straps', name:'Лямочки', price:50},
  {id:'whistle', name:'Свисток', price:50},
  {id:'sunflower', name:'Подсолнух', price:55},
  {id:'horns', name:'Рожки', price:60},
  {id:'petals', name:'Лепестки', price:65},
  {id:'shawl', name:'Шаль', price:70},
  {id:'strawHat', name:'Соломенная шляпа', price:70},
  {id:'hairbun', name:'Пучок', price:70},
  {id:'apron', name:'Фартук', price:75},
  {id:'flowerCrown', name:'Венок', price:80},
  {id:'sombrero', name:'Сомбреро', price:85},
  {id:'panama', name:'Панама', price:85},
  {id:'chefHat', name:'Поварской колпак', price:95},
  {id:'dress', name:'Платьице', price:110}
];

function avWingColor(c){
  for (var i=0;i<AV_WINGCOLORS.length;i++) if (AV_WINGCOLORS[i].c === c) return AV_WINGCOLORS[i];
  return AV_WINGCOLORS[0];
}

function avWings(shape, wc){
  var col = avWingColor(wc);
  var f = col.c, s = col.s, v = col.v;
  var L = '', R = '';
  if (shape === 'long') {
    var one = '<ellipse cx="0" cy="0" rx="15" ry="50" fill="'+f+'" stroke="'+s+'" stroke-width="3"/>' +
      '<path d="M0 -40 Q-5 0 0 40" fill="none" stroke="'+v+'" stroke-width="2.5"/>';
    L = '<g transform="translate(76,76) rotate(-16)">' + one + '</g>';
    R = '<g transform="translate(124,76) rotate(16)">' + one + '</g>';
  } else if (shape === 'heart') {
    var h = '<path d="M0 -18 C-8 -34 -34 -28 -34 -8 C-34 10 -10 26 0 40 C10 26 34 10 34 -8 C34 -28 8 -34 0 -18 Z" fill="'+f+'" stroke="'+s+'" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-2 -8 Q-10 6 -2 22" fill="none" stroke="'+v+'" stroke-width="2.5" stroke-linecap="round"/>';
    L = '<g transform="translate(72,88) rotate(-28)">' + h + '</g>';
    R = '<g transform="translate(128,88) rotate(28)">' + h + '</g>';
  } else if (shape === 'butterfly') {
    var bf = '<path d="M0 -4 C-12 -34 -44 -38 -46 -14 C-47 2 -22 8 0 2 Z" fill="'+f+'" stroke="'+s+'" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M0 0 C-18 8 -34 24 -20 32 C-8 38 0 20 0 8 Z" fill="'+f+'" stroke="'+s+'" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="-26" cy="-16" r="6" fill="'+v+'"/><circle cx="-16" cy="16" r="4" fill="'+v+'"/>';
    L = '<g transform="translate(74,88) rotate(-18)">' + bf + '</g>';
    R = '<g transform="translate(126,88) rotate(18) scale(-1,1)">' + bf + '</g>';
  } else if (shape === 'small') {
    var sm = '<ellipse cx="0" cy="0" rx="17" ry="24" fill="'+f+'" stroke="'+s+'" stroke-width="3"/>' +
      '<path d="M-2 -14 Q-6 0 -1 14" fill="none" stroke="'+v+'" stroke-width="2"/>';
    L = '<g transform="translate(68,96) rotate(-34)">' + sm + '</g>';
    R = '<g transform="translate(132,96) rotate(34)">' + sm + '</g>';
  } else {
    var rd = '<ellipse cx="0" cy="0" rx="26" ry="38" fill="'+f+'" stroke="'+s+'" stroke-width="3"/>' +
      '<path d="M-4 -21 Q-10 0 -2 19" fill="none" stroke="'+v+'" stroke-width="2.5"/>';
    L = '<g transform="translate(67,84) rotate(-24)">' + rd + '</g>';
    R = '<g transform="translate(133,84) rotate(24)">' + rd + '</g>';
  }
  return '<g opacity=".95">' + L + R + '</g>';
}

var AV_N = 0;
function avatarSvg(av, tag){
  av = av || AV_DEF;
  var rx = 46, ry = 50;
  for (var i=0;i<AV_BODIES.length;i++) if (AV_BODIES[i].id === av.body) { rx = AV_BODIES[i].rx; ry = AV_BODIES[i].ry; }
  var o = '#3A2A1A';
  var clip = 'avc-' + (tag || ('n' + (++AV_N)));
  var acc = av.acc || [];
  var fake = {id:'av', acc:acc, mouth:av.mouth || 'smile', base:av.color || '#FFC93C', dark:o, c:'#FF6FA8', rx:rx, ry:ry};

  var bands = '';
  var ys = [100, 130, 160];
  for (var k=0;k<3;k++) bands += '<rect x="0" y="'+ys[k]+'" width="200" height="15" fill="'+(av.stripe || o)+'" transform="rotate(-8 100 128)"/>';
  var overlay = '';
  for (var j=0;j<acc.length;j++) overlay += bodyOverlay(acc[j], fake, o);

  var body = '<g clip-path="url(#'+clip+')">' +
      '<rect x="0" y="0" width="200" height="220" fill="'+(av.color || '#FFC93C')+'"/>' + bands + overlay + '</g>' +
    '<ellipse cx="100" cy="128" rx="'+rx+'" ry="'+ry+'" fill="none" stroke="'+o+'" stroke-width="3.5"/>' +
    '<ellipse cx="84" cy="112" rx="15" ry="22" fill="#fff" opacity=".22"/>';

  var arms = '<ellipse cx="'+(100 - rx - 2)+'" cy="130" rx="10" ry="7" fill="'+(av.color || '#FFC93C')+'" stroke="'+o+'" stroke-width="3"/>' +
             '<ellipse cx="'+(100 + rx + 2)+'" cy="130" rx="10" ry="7" fill="'+(av.color || '#FFC93C')+'" stroke="'+o+'" stroke-width="3"/>';

  var head = '<circle cx="100" cy="67" r="33" fill="'+(av.color || '#FFC93C')+'" stroke="'+o+'" stroke-width="3.5"/>';
  var face = eyesSvg(fake, o) +
    '<ellipse cx="73" cy="80" rx="7" ry="4.5" fill="#FF8FA8" opacity=".55"/>' +
    '<ellipse cx="127" cy="80" rx="7" ry="4.5" fill="#FF8FA8" opacity=".55"/>' +
    mouthSvg(fake, o);
  var headAccs = '';
  for (var m=0;m<acc.length;m++) headAccs += headAcc(acc[m], fake, o);

  return '<svg viewBox="0 0 200 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Моя пчёлка">' +
    '<defs><clipPath id="'+clip+'"><ellipse cx="100" cy="128" rx="'+rx+'" ry="'+ry+'"/></clipPath></defs>' +
    avWings(av.wings || 'round', av.wingColor) + arms + body + antennaeSvg(o) + head + face + headAccs +
    '</svg>';
}
