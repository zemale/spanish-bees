// Уроки сайта «Испанский с пчёлами»
var LESSONS = [
  {
    id:'saludos', title:'Приветствия', emoji:'👋', color:'#FF4D8D',
    lecture:'Пчёлы здороваются с самого утра: утром говорят Buenos días, днём — Buenas tardes. А когда улетают по делам, говорят Adiós или Hasta luego. Попробуй повторить вслух!',
    words:[
      {es:'¡Hola!', ru:'Привет!'},
      {es:'Buenos días', ru:'Доброе утро'},
      {es:'Buenas tardes', ru:'Добрый день'},
      {es:'Adiós', ru:'Пока'},
      {es:'Hasta luego', ru:'До скорого'}
    ],
    steps:[
      {bee:'¡Hola! ¿Qué tal?', ru:'Привет! Как дела?', opts:['¡Bien, gracias!','Adiós','Tres'], ok:0},
      {bee:'¿Me saludas? ¡Dime hola!', ru:'Поздоровайся в ответ!', opts:['¡Hola!','Gracias','Por favor'], ok:0},
      {bee:'Son las once de la mañana. ¿Cómo saludas?', ru:'Сейчас 11 утра. Как поздороваешься?', opts:['Buenos días','Buenas noches','Adiós'], ok:0},
      {bee:'Ya me voy. ¡Hasta luego!', ru:'Я улетаю. Что скажешь на прощание?', opts:['¡Hasta luego!','¡Buenos días!','Uno'], ok:0}
    ]
  },
  {
    id:'numeros', title:'Числа 1–10', emoji:'🔢', color:'#FFC400',
    lecture:'Считаем мёд ложками: uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez. Учи нараспев, как песню — так запоминается быстрее всего.',
    words:[
      {es:'uno', ru:'один'},{es:'dos', ru:'два'},{es:'tres', ru:'три'},{es:'cuatro', ru:'четыре'},
      {es:'cinco', ru:'пять'},{es:'seis', ru:'шесть'},{es:'siete', ru:'семь'},{es:'ocho', ru:'восемь'},
      {es:'nueve', ru:'девять'},{es:'diez', ru:'десять'}
    ],
    steps:[
      {bee:'¿Cuántas flores hay? 🌸🌸🌸', ru:'Сколько цветов?', opts:['Dos','Tres','Cinco'], ok:1},
      {bee:'Dame cuatro panales, por favor.', ru:'Дай мне четыре соты — выбери число', opts:['Dos','Cuatro','Seis'], ok:1},
      {bee:'¿Cuánto es tres más dos?', ru:'Сколько будет три плюс два?', opts:['Cinco','Cuatro','Uno'], ok:0},
      {bee:'Seguimos contando: ocho, nueve...', ru:'Продолжи счёт: восемь, девять...', opts:['Diez','Siete','Dos'], ok:0}
    ]
  },
  {
    id:'comida', title:'Еда', emoji:'🍎', color:'#FF7A00',
    lecture:'Самое вкусное: pan (хлеб), queso (сыр), manzana (яблоко), leche (молоко) и, конечно, agua (вода). Захочешь есть — скажи Quiero... и добавь слово.',
    words:[
      {es:'pan', ru:'хлеб'},{es:'agua', ru:'вода'},{es:'manzana', ru:'яблоко'},{es:'queso', ru:'сыр'},{es:'leche', ru:'молоко'}
    ],
    steps:[
      {bee:'Tengo hambre. Quiero pan y queso. ¿Y tú?', ru:'Я проголодалась. Скажи: «Хочу яблоко»', opts:['Quiero una manzana','Adiós, manzana','Soy verde'], ok:0},
      {bee:'¿Qué bebes: agua o leche?', ru:'Что ты пьёшь? Ответь: «Воду, пожалуйста»', opts:['Agua, por favor','Pan, por favor','Gracias'], ok:0},
      {bee:'Mira, es una manzana. ¿Qué es manzana?', ru:'Что значит manzana?', opts:['Яблоко','Молоко','Сыр'], ok:0}
    ]
  },
  {
    id:'animales', title:'Животные', emoji:'🐝', color:'#22C55E',
    lecture:'Мы — abejas, пчёлы! А ещё на лугу живут gatos (коты), perros (собаки) и pájaros (птицы). Чтобы сказать «это кот», говори Es un gato.',
    words:[
      {es:'abeja', ru:'пчела'},{es:'gato', ru:'кот'},{es:'perro', ru:'собака'},{es:'pájaro', ru:'птица'}
    ],
    steps:[
      {bee:'Soy una abeja 🐝. ¿Y qué es esto? 🐱', ru:'А это кто?', opts:['Es un gato','Es una abeja','Es pan'], ok:0},
      {bee:'Tengo un perro en casa. ¿Qué es perro?', ru:'Что значит perro?', opts:['Собака','Кошка','Птица'], ok:0},
      {bee:'¿Te gustan los gatos?', ru:'Тебе нравятся коты? Ответь: «Да, мне нравятся коты»', opts:['Sí, me gustan los gatos','Adiós, gato','Tengo dos'], ok:0}
    ]
  },
  {
    id:'familia', title:'Семья', emoji:'👨‍👩‍👧', color:'#7C4DFF',
    lecture:'В улье у каждой пчелы целая семья: mamá (мама), papá (папа), hermana (сестра), hermano (брат), abuela (бабушка) и abuelo (дедушка). Скажи, кто живёт у тебя дома!',
    words:[
      {es:'mamá', ru:'мама'},{es:'papá', ru:'папа'},{es:'hermana', ru:'сестра'},{es:'hermano', ru:'брат'},
      {es:'abuela', ru:'бабушка'},{es:'abuelo', ru:'дедушка'}
    ],
    steps:[
      {bee:'Esta es mi mamá. ¿Quién es?', ru:'Это моя мама. Кто это?', opts:['Mi mamá','Mi hermano','Un gato'], ok:0},
      {bee:'Tengo una hermana. ¿Qué es hermana?', ru:'Что значит hermana?', opts:['Сестра','Брат','Бабушка'], ok:0},
      {bee:'Mi abuela cocina muy bien. ¿Y tu abuela?', ru:'Скажи: «Моя бабушка»', opts:['Mi abuela','Mi gato','Mi pan'], ok:0}
    ]
  },
  {
    id:'colores', title:'Цвета', emoji:'🎨', color:'#E11D48',
    lecture:'Мир пчёл яркий: rojo (красный), amarillo (жёлтый), verde (зелёный), azul (синий), blanco (белый) и negro (чёрный). Найди вокруг себя пять жёлтых вещей — и запомнишь слово amarillo навсегда!',
    words:[
      {es:'rojo', ru:'красный'},{es:'amarillo', ru:'жёлтый'},{es:'verde', ru:'зелёный'},
      {es:'azul', ru:'синий'},{es:'blanco', ru:'белый'},{es:'negro', ru:'чёрный'}
    ],
    steps:[
      {bee:'¿De qué color es el sol? ☀️', ru:'Какого цвета солнце?', opts:['Amarillo','Azul','Negro'], ok:0},
      {bee:'La manzana es...', ru:'Яблоко — ...', opts:['Roja','Azul','Blanco'], ok:0},
      {bee:'¿Qué es verde?', ru:'Что значит verde?', opts:['Зелёный','Красный','Белый'], ok:0}
    ]
  },
  {
    id:'ciudad', title:'В городе', emoji:'🏙️', color:'#0EA5E9',
    lecture:'Пчела летит над городом: внизу casa (дом), escuela (школа), tienda (магазин), parque (парк) и calle (улица). Чтобы сказать «в магазине», добавь en: en la tienda.',
    words:[
      {es:'casa', ru:'дом'},{es:'escuela', ru:'школа'},{es:'tienda', ru:'магазин'},{es:'parque', ru:'парк'},{es:'calle', ru:'улица'}
    ],
    steps:[
      {bee:'¿Dónde compras pan?', ru:'Где покупают хлеб?', opts:['En la tienda','En el parque','Adiós'], ok:0},
      {bee:'Vamos a la escuela. ¿Qué es escuela?', ru:'Что значит escuela?', opts:['Школа','Дом','Улица'], ok:0},
      {bee:'¿Dónde juegas con amigos?', ru:'Где ты играешь с друзьями?', opts:['En el parque','En la casa','En la leche'], ok:0}
    ]
  },
  {
    id:'tiempo', title:'Погода', emoji:'🌤️', color:'#00C2A8',
    lecture:'Пчёлы любят sunny weather: sol (солнце), lluvia (дождь), viento (ветер), frío (холодно) и calor (жарко). Если тебе жарко — скажи Tengo calor, если холодно — Tengo frío.',
    words:[
      {es:'sol', ru:'солнце'},{es:'lluvia', ru:'дождь'},{es:'viento', ru:'ветер'},{es:'frío', ru:'холодно'},{es:'calor', ru:'жарко'}
    ],
    steps:[
      {bee:'¡Mira, el sol! ¿Qué tiempo hace?', ru:'Солнце! Какая погода?', opts:['Hace sol','Hace frío','Tengo hambre'], ok:0},
      {bee:'Llueve mucho. ¿Qué es lluvia?', ru:'Что значит lluvia?', opts:['Дождь','Солнце','Ветер'], ok:0},
      {bee:'Hoy hace calor. ¿Tienes calor?', ru:'Тебе жарко? Скажи: «Мне жарко»', opts:['Tengo calor','Tengo frío','Tengo un gato'], ok:0}
    ]
  },
  {
    id:'cortesia', title:'Вежливые слова', emoji:'🙏', color:'#F472B6',
    lecture:'Вежливой пчеле везде улыбаются: por favor (пожалуйста), gracias (спасибо), de nada (не за что), perdón (прости). А ещё есть выражение lo siento — «мне жаль».',
    words:[
      {es:'por favor', ru:'пожалуйста'},{es:'gracias', ru:'спасибо'},{es:'de nada', ru:'не за что'},
      {es:'perdón', ru:'прости'},{es:'lo siento', ru:'мне жаль'}
    ],
    steps:[
      {bee:'¿Me das agua? Pide por favor.', ru:'Попроси воду вежливо', opts:['Agua, por favor','Agua, adiós','Agua, muy bien'], ok:0},
      {bee:'Te doy un panal de miel. ¿Qué dices?', ru:'Я дарю тебе соту мёда. Что скажешь?', opts:['¡Gracias!','¡Tres!','¡Adiós!'], ok:0},
      {bee:'Я случайно толкнула... Скажи «прости»', ru:'', opts:['Perdón','Gracias','Leche'], ok:0}
    ]
  },
  {
    id:'preguntas', title:'Вопросы', emoji:'❓', color:'#FF3B30',
    lecture:'Один вопрос — и разговор уже начался: ¿Qué? (что?), ¿Quién? (кто?), ¿Dónde? (где?), ¿Cuándo? (когда?), ¿Cómo? (как?), ¿Cuánto? (сколько?). В испанском вопрос начинается с перевёрнутого ¿ — не забудь его!',
    words:[
      {es:'¿Qué?', ru:'что?'},{es:'¿Quién?', ru:'кто?'},{es:'¿Dónde?', ru:'где?'},
      {es:'¿Cuándo?', ru:'когда?'},{es:'¿Cómo?', ru:'как?'},{es:'¿Cuánto?', ru:'сколько?'}
    ],
    steps:[
      {bee:'¿Dónde vives?', ru:'Где ты живёшь? Ответь: «Я живу в Москве»', opts:['Vivo en Moscú','Adiós','Quiero pan'], ok:0},
      {bee:'¿Qué es esto? 🍞', ru:'Что это?', opts:['Es pan','Es un gato','De nada'], ok:0},
      {bee:'«¿Cuándo?» — это «когда». А как спросить «где?»', ru:'', opts:['¿Dónde?','¿Cuándo?','¿Quién?'], ok:0}
    ]
  },
  {
    id:'verbos', title:'Хочу и люблю', emoji:'🧡', color:'#F59E0B',
    lecture:'Три волшебных слова помогают сказать почти всё: tengo (у меня есть), quiero (хочу) и me gusta (мне нравится). А есть ещё soy (я — кто-то) и estoy (я — где-то).',
    words:[
      {es:'soy', ru:'я (это...)'},{es:'estoy', ru:'я нахожусь'},{es:'tengo', ru:'у меня есть'},
      {es:'quiero', ru:'хочу'},{es:'me gusta', ru:'мне нравится'}
    ],
    steps:[
      {bee:'¿Qué tienes?', ru:'Что у тебя есть?', opts:['Tengo pan','Soy pan','Estoy gato'], ok:0},
      {bee:'¿Qué quieres?', ru:'Чего ты хочешь?', opts:['Quiero agua','Soy agua','Tengo adiós'], ok:0},
      {bee:'¿Te gusta el español?', ru:'Тебе нравится испанский?', opts:['¡Sí, me gusta!','¡Adiós!','Tres'], ok:0}
    ]
  },
  {
    id:'viaje', title:'В путешествие', emoji:'✈️', color:'#8B5CF6',
    lecture:'Собираемся в дорогу! С нами летят maleta (чемодан), billete (билет), avión (самолёт), playa (пляж) и слово vamos — «едем/давайте». ¡Vamos a la playa!',
    words:[
      {es:'maleta', ru:'чемодан'},{es:'billete', ru:'билет'},{es:'avión', ru:'самолёт'},
      {es:'playa', ru:'пляж'},{es:'¡Vamos!', ru:'Давайте! / Едем!'}
    ],
    steps:[
      {bee:'¡Vamos a viajar! ¿Qué es maleta?', ru:'Что значит maleta?', opts:['Чемодан','Билет','Пляж'], ok:0},
      {bee:'Compré un billete. ¿Cómo dices «у меня есть билет»?', ru:'', opts:['Tengo un billete','Soy un avión','Quiero playa'], ok:0},
      {bee:'¿Vamos a la playa?', ru:'Едем на пляж?', opts:['¡Vamos!','Adiós, pan','Tres'], ok:0}
    ]
  },
{
    id:'numeros2', title:'Числа 11–100', emoji:'🔢', color:'#FFC400',
    lecture:'Считаем дальше! После diez идут once (11), doce (12), trece (13), catorce (14), quince (15). Дальше: dieciséis, diecisiete, dieciocho, diecinueve, veinte. А «сто» — cien. ¡Vamos a contar!',
    words:[
      {es:'once', ru:'одиннадцать'},{es:'doce', ru:'двенадцать'},{es:'quince', ru:'пятнадцать'},
      {es:'veinte', ru:'двадцать'},{es:'cien', ru:'сто'}
    ],
    steps:[
      {bee:'Tengo once flores. ¿Qué número es once?', ru:'У меня одиннадцать цветов. Какое это число?', opts:['11','12','15'], ok:0},
      {bee:'Doce abejas bailan. ¿Cuántas son?', ru:'Двенадцать пчёл танцуют. Сколько их?', opts:['10','12','20'], ok:1},
      {bee:'Veinte panales en la colmena. ¿Qué número es veinte?', ru:'Двадцать сот в улье. Какое это число?', opts:['12','20','100'], ok:1},
      {bee:'¿Cómo se dice «сто» по-испански?', ru:'Как по-испански будет «сто»?', opts:['Cien','Diez','Cinco'], ok:0}
    ]
  },
  {
    id:'escuela', title:'Школа', emoji:'🎒', color:'#0EA5E9',
    lecture:'Утром пчёлы летят в escuela (школа). Там есть libro (книга), lápiz (карандаш), mesa (стол) и silla (стул). Учительница — la profesora. ¿Qué hay en tu mochila?',
    words:[
      {es:'libro', ru:'книга'},{es:'lápiz', ru:'карандаш'},{es:'mesa', ru:'стол'},
      {es:'silla', ru:'стул'},{es:'escuela', ru:'школа'}
    ],
    steps:[
      {bee:'¿Qué es libro?', ru:'Что значит libro?', opts:['Книга','Ручка','Стол'], ok:0},
      {bee:'Escribo con un lápiz. ¿Qué es lápiz?', ru:'Я пишу карандашом. Что такое lápiz?', opts:['Карандаш','Книга','Стул'], ok:0},
      {bee:'¿Dónde estudias?', ru:'Где ты учишься?', opts:['En la escuela','En la playa','En la sopa'], ok:0},
      {bee:'La profesora escribe en la pizarra. ¿Quién es?', ru:'Учительница пишет на доске. Кто это?', opts:['La profesora','El gato','El pan'], ok:0}
    ]
  },
  {
    id:'cuerpo', title:'Тело', emoji:'🖐', color:'#FF7A00',
    lecture:'У пчёл тоже есть cuerpo (тело): cabeza (голова), ojos (глаза), крылья (alas). А у тебя — mano (рука), pie (нога), nariz (нос). ¡Toca tu cabeza!',
    words:[
      {es:'cabeza', ru:'голова'},{es:'mano', ru:'рука'},{es:'pie', ru:'нога'},
      {es:'ojos', ru:'глаза'},{es:'nariz', ru:'нос'}
    ],
    steps:[
      {bee:'¿Qué es cabeza?', ru:'Что такое cabeza?', opts:['Голова','Рука','Нога'], ok:0},
      {bee:'Toca tu mano. ¿Qué es mano?', ru:'Что такое mano?', opts:['Рука','Голова','Нос'], ok:0},
      {bee:'Tengo dos ojos. ¿Qué son ojos?', ru:'Что такое ojos?', opts:['Глаза','Уши','Ноги'], ok:0},
      {bee:'¿Con qué hueles las flores?', ru:'Чем ты чувствуешь запах цветов?', opts:['Con la nariz','Con el pie','Con la mano'], ok:0}
    ]
  },
  {
    id:'ropa', title:'Одежда', emoji:'👕', color:'#FF4D8D',
    lecture:'Пчёлам тоже нравится наряд! camisa (рубашка), vestido (платье), zapatos (туфли), sombrero (шляпа), bufanda (шарф). ¿Qué ropa te gusta?',
    words:[
      {es:'camisa', ru:'рубашка'},{es:'vestido', ru:'платье'},{es:'zapatos', ru:'туфли'},
      {es:'sombrero', ru:'шляпа'},{es:'bufanda', ru:'шарф'}
    ],
    steps:[
      {bee:'¿Qué es camisa?', ru:'Что такое camisa?', opts:['Рубашка','Платье','Шляпа'], ok:0},
      {bee:'Hoy llevo un vestido amarillo. ¿Qué es vestido?', ru:'Сегодня на мне жёлтое платье. Что такое vestido?', opts:['Платье','Шарф','Туфли'], ok:0},
      {bee:'En invierno necesito una bufanda. ¿Qué es bufanda?', ru:'Зимой мне нужен шарф. Что такое bufanda?', opts:['Шарф','Шляпа','Рубашка'], ok:0},
      {bee:'¿Qué te pones en los pies?', ru:'Что ты надеваешь на ноги?', opts:['Los zapatos','El sombrero','La bufanda'], ok:0}
    ]
  },
  {
    id:'casa', title:'Дом', emoji:'🏠', color:'#22C55E',
    lecture:'Вот улей, а вот и твой дом: casa (дом), puerta (дверь), ventana (окно), cocina (кухня), cama (кровать). ¿Cómo es tu casa?',
    words:[
      {es:'casa', ru:'дом'},{es:'puerta', ru:'дверь'},{es:'ventana', ru:'окно'},
      {es:'cocina', ru:'кухня'},{es:'cama', ru:'кровать'}
    ],
    steps:[
      {bee:'¿Qué es ventana?', ru:'Что такое ventana?', opts:['Окно','Дверь','Кровать'], ok:0},
      {bee:'Abro la puerta. ¿Qué es puerta?', ru:'Я открываю дверь. Что такое puerta?', opts:['Дверь','Окно','Кухня'], ok:0},
      {bee:'Mamá cocina en la cocina. ¿Dónde cocina?', ru:'Мама готовит на кухне. Где она готовит?', opts:['En la cocina','En la cama','En la ventana'], ok:0},
      {bee:'¿Dónde duermes?', ru:'Где ты спишь?', opts:['En la cama','En la cocina','En la puerta'], ok:0}
    ]
  },
  {
    id:'cafe', title:'В кафе', emoji:'☕', color:'#C98A00',
    lecture:'Заходим в кафе! Тут говорят: «Quiero un café, por favor» (хочу кофе, пожалуйста), просят la cuenta (счёт) и хвалят: ¡delicioso! (вкусно).',
    words:[
      {es:'café', ru:'кофе'},{es:'té', ru:'чай'},{es:'cuenta', ru:'счёт'},
      {es:'delicioso', ru:'вкусный'},{es:'quiero', ru:'хочу'}
    ],
    steps:[
      {bee:'¿Qué quieres beber?', ru:'Что ты хочешь выпить?', opts:['Un café, por favor','Una silla','Una puerta'], ok:0},
      {bee:'¿Qué es la cuenta?', ru:'Что такое la cuenta?', opts:['Счёт','Кафе','Чай'], ok:0},
      {bee:'La pizza está... ¡deliciosa!', ru:'Пицца... Как сказать «вкусная»?', opts:['Deliciosa','Muerta','Ventana'], ok:0},
      {bee:'Camarero, la cuenta, por favor. ¿A quién llamas?', ru:'Официант, счёт, пожалуйста. Кого ты зовёшь?', opts:['Al camarero','A la ventana','Al pie'], ok:0}
    ]
  },
  {
    id:'deporte', title:'Спорт', emoji:'⚽', color:'#00C2A8',
    lecture:'Пчёлы любят deporte (спорт): correr (бегать), fútbol (футбол), nadar (плавать), balón (мяч), ganar (побеждать). ¡A entrenar!',
    words:[
      {es:'deporte', ru:'спорт'},{es:'fútbol', ru:'футбол'},{es:'correr', ru:'бегать'},
      {es:'nadar', ru:'плавать'},{es:'ganar', ru:'побеждать'}
    ],
    steps:[
      {bee:'¿Qué es fútbol?', ru:'Что такое fútbol?', opts:['Футбол','Плавание','Бег'], ok:0},
      {bee:'Me gusta nadar en el agua. ¿Qué es nadar?', ru:'Что такое nadar?', opts:['Плавать','Бегать','Побеждать'], ok:0},
      {bee:'Quiero jugar con el balón. ¿Qué es balón?', ru:'Что такое balón?', opts:['Мяч','Спорт','Бег'], ok:0},
      {bee:'¡Soy la primera! ¿Qué hago?', ru:'Я первая! Что я делаю?', opts:['Gano','Nado','Canto'], ok:0}
    ]
  },
  {
    id:'fiesta', title:'Праздники', emoji:'🎉', color:'#7C4DFF',
    lecture:'В улье fiesta (праздник)! cumpleaños (день рождения), regalo (подарок), torta (торт), globos (шарики). ¡Feliz cumpleaños!',
    words:[
      {es:'fiesta', ru:'праздник'},{es:'cumpleaños', ru:'день рождения'},{es:'regalo', ru:'подарок'},
      {es:'torta', ru:'торт'},{es:'globos', ru:'шарики'}
    ],
    steps:[
      {bee:'¿Qué es cumpleaños?', ru:'Что такое cumpleaños?', opts:['День рождения','Праздник','Подарок'], ok:0},
      {bee:'Te doy un regalo. ¿Qué es regalo?', ru:'Что такое regalo?', opts:['Подарок','Торт','Шарик'], ok:0},
      {bee:'¡Cuántos globos! Son de colores. ¿Qué es globos?', ru:'Что такое globos?', opts:['Шарики','Торт','Подарки'], ok:0},
      {bee:'¿Cómo felicitas a una amiga?', ru:'Как ты поздравишь подругу?', opts:['¡Feliz cumpleaños!','¡Adiós!','Tres'], ok:0}
    ]
  },
  {
    id:'profesiones', title:'Профессии', emoji:'👩‍⚕️', color:'#FF3B30',
    lecture:'Кем быть? médico (врач), maestro (учитель), cocinero (повар), pintor (художник), bombero (пожарный). ¿Y quién quieres ser tú?',
    words:[
      {es:'médico', ru:'врач'},{es:'maestro', ru:'учитель'},{es:'cocinero', ru:'повар'},
      {es:'pintor', ru:'художник'},{es:'bombero', ru:'пожарный'}
    ],
    steps:[
      {bee:'¿Qué es médico?', ru:'Что такое médico?', opts:['Врач','Учитель','Повар'], ok:0},
      {bee:'El cocinero cocina. ¿Qué es cocinero?', ru:'Что такое cocinero?', opts:['Повар','Художник','Пожарный'], ok:0},
      {bee:'Pinta cuadros. ¿Quién es?', ru:'Он рисует картины. Кто он?', opts:['El pintor','El médico','El maestro'], ok:0},
      {bee:'¿Quién quieres ser?', ru:'Кем ты хочешь стать?', opts:['Quiero ser médico','Quiero ser pan','Tengo hambre'], ok:0}
    ]
  },
  {
    id:'transporte', title:'Транспорт', emoji:'🚌', color:'#F59E0B',
    lecture:'Пора в путь! coche (машина), autobús (автобус), tren (поезд), bici (велосипед), avión (самолёт). ¿En qué viajas?',
    words:[
      {es:'coche', ru:'машина'},{es:'autobús', ru:'автобус'},{es:'tren', ru:'поезд'},
      {es:'bici', ru:'велосипед'},{es:'avión', ru:'самолёт'}
    ],
    steps:[
      {bee:'¿Qué es autobús?', ru:'Что такое autobús?', opts:['Автобус','Поезд','Машина'], ok:0},
      {bee:'Voy en tren a Madrid. ¿Qué es tren?', ru:'Что такое tren?', opts:['Поезд','Самолёт','Велосипед'], ok:0},
      {bee:'En la ciudad voy en bici. ¿Qué es bici?', ru:'Что такое bici?', opts:['Велосипед','Машина','Автобус'], ok:0},
      {bee:'¿En qué vuelas?', ru:'На чём ты летаешь?', opts:['En avión','En tren','En coche'], ok:0}
    ]
  }
];
