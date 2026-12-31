// Радио улья — 17 выпусков, по одному на каждую пчелу
var RADIO = [{"bee":"pepi","guest":"teresa","title":"¡Rápido, rápido!","ru":"Быстро, быстро!","desc":"Всё важное за минуту. На столе будильник и кружка нектара.","items":["alarm","mug"],"lines":[["h","¡Hola, hola! ¡Estamos en el aire! ¡Rápido, rápido!","Привет-привет! Мы в эфире! Быстро, быстро!"],["g","Hola, Pepi. Yo voy despacio.","Привет, Пеппи. А я иду медленно."],["h","Teresa, ¿qué haces hoy?","Тереза, что ты делаешь сегодня?"],["g","Tejo una bufanda y tomo té.","Вяжу шарф и пью чай."],["h","¿Una bufanda? ¿En invierno?","Шарф? Зимой?"],["g","Sí. Tengo tiempo. Sin prisa.","Да. У меня есть время. Без спешки."],["h","¡Tiempo! ¡No tengo tiempo! ¡Adiós, adiós!","Время! У меня нет времени! Пока-пока!"]]},{"bee":"teo","guest":"cayetano","title":"Sin prisa","ru":"Без спешки","desc":"Тихие разговоры о важном. Толстая книга, очки и чай.","items":["book","glasses","tea"],"lines":[["h","Hola. Soy Teo. Esto es «Sin prisa».","Привет. Я Тео. Это «Без спешки»."],["g","Buenas, Teo. Soy Cayetano.","Добрый вечер, Тео. Я Каэтано."],["h","Cayetano, ¿qué es lo importante?","Каэтано, что самое важное?"],["g","Un cuento viejo y una vela.","Старая сказка и свеча."],["h","¿Y por qué un cuento viejo?","А почему старая сказка?"],["g","Porque la prisa no cuenta historias.","Потому что спешка не рассказывает историй."],["h","Entonces abrimos el libro. Sin prisa.","Тогда открываем книгу. Без спешки."]]},{"bee":"lucas","guest":"javi","title":"¿Verdad o zumbido?","ru":"Правда или жужжание?","desc":"Правда или жужжание: загадки и подколы. Карты и лупа.","items":["maps","loupe"],"lines":[["h","¡Buenas! Juego nuevo: ¿verdad o zumbido?","Привет! Новая игра: правда или жужжание?"],["g","¡Yo juego! ¡Yo juego!","Я играю! Я играю!"],["h","Las abejas duermen de día.","Пчёлы спят днём."],["g","¡Zumbido! Trabajamos de día.","Жужжание! Мы работаем днём."],["h","Muy bien. Ahora tú, Javi.","Отлично. Теперь ты, Хави."],["g","Lucas estudia los mapas todo el día.","Лукас изучает карты целый день."],["h","¡Zumbido! ... Bueno, un poquito de verdad.","Жужжание! ... Ну, немножко правды."]]},{"bee":"octavia","guest":"diego","title":"La charla","ru":"Болталка","desc":"Болталка без остановки. Открытки, лимонад и микрофон с бантиком.","items":["postcards","lemonade","mic"],"lines":[["h","¡Hola, hola! ¡Cuántas cosas tengo que contar!","Привет-привет! Сколько же мне надо рассказать!"],["g","¡Ah!","Ах!"],["h","Hoy hablé con Rosa, con Blanca y con la reina.","Сегодня я говорила с Росой, с Бланкой и с королевой."],["g","¡Increíble!","Невероятно!"],["h","Y luego te conté todo... ¿o no?","А потом я всё тебе рассказала... или нет?"],["g","Sí, todo. Y luego lo dijiste otra vez.","Да, всё. А потом рассказала ещё раз."],["h","¡Ay! ¡Qué vergüenza! ¡Y qué divertido!","Ой! Как стыдно! И как весело!"]]},{"bee":"diego","guest":"paloma","title":"¡Increíble!","ru":"Невероятно!","desc":"Всё самое удивительное. Подзорная труба и блестящий камешек.","items":["telescope","pebble"],"lines":[["h","¡Hola! ¡Mira lo que encontré! ¡Increíble!","Привет! Смотри, что я нашёл! Невероятно!"],["g","¿Qué es? ¿Un diamante?","Что это? Бриллиант?"],["h","¡Mejor! ¡Una piedra que brilla!","Ещё лучше! Камешек, который блестит!"],["g","¿Y de dónde es?","А он откуда?"],["h","¡Del jardín! ¡Del jardín de al lado!","Из сада! Из соседнего сада!"],["g","Pues a mí me parece una piedra.","А мне кажется, это просто камешек."],["h","¡Una piedra INCREÍBLE! ¡Vamos a enseñarla!","Невероятный камешек! Пойдём покажем!"]]},{"bee":"bota","guest":"santiago","title":"La hora exacta","ru":"Точное время","desc":"Точное время и расписание. Песочные часы и блокнот в клеточку.","items":["hourglass","notebook"],"lines":[["h","Hola. Son las doce y un minuto.","Привет. Сейчас двенадцать часов и одна минута."],["g","¡Bota! ¡Soy Santiago!","Бота! Это Сантьяго!"],["h","Santiago, te dije: a las doce en punto.","Сантьяго, я сказала: ровно в двенадцать."],["g","¡Llegué corriendo!","Я же прибежал!"],["h","Pero llegaste tarde. Lo anoto.","Но ты опоздал. Записываю."],["g","¡Otra vez! ¿Y la próxima vez?","Опять! А в следующий раз?"],["h","A las doce. Sin un segundo más.","В двенадцать. Ни секундой позже."]]},{"bee":"teresa","guest":"pepi","title":"Despacio","ru":"Не спеша","desc":"Медленные сказки и тёплые слова. Вязание и плед.","items":["knit","plaid"],"lines":[["h","Hola... soy Teresa. Aquí hablamos despacio.","Привет... я Тереза. Здесь мы говорим медленно."],["g","¡Teresa, tengo prisa!","Тереза, мне некогда!"],["h","¿Adónde vas, Pepi?","Куда ты, Пеппи?"],["g","¡A hacer mil cosas! ¡Ya!","Сделать тысячу дел! Сейчас!"],["h","Siéntate un momento. Mira tus alas.","Сядь на минутку. Посмотри на свои крылья."],["g","¡Ay... qué calma! ... ¿Y si me quedo?","Ой... как спокойно! ... А что если я останусь?"],["h","Muy bien. Ahora te cuento un cuento.","Вот и хорошо. Теперь расскажу тебе сказку."]]},{"bee":"cayetano","guest":"teo","title":"Cuentos viejos","ru":"Старые сказки","desc":"Старые истории улья. Свеча и старая книга.","items":["candle","book"],"lines":[["h","Buenas noches. Soy Cayetano.","Добрый вечер. Я Каэтано."],["g","Buenas. Soy Teo. ¿Qué libro es ese?","Добрый вечер. Я Тео. Что это за книга?"],["h","Es la historia de nuestro ule.","Это история нашего улья."],["g","¿Y qué dice?","И что там написано?"],["h","Dice que el ule era una sola abeja.","Там написано, что улей был одной пчелой."],["g","¡Una abeja! ¿Y cómo creció?","Одной пчелой! И как он вырос?"],["h","Un cuento cada noche. Escucha.","По сказке каждую ночь. Слушай."]]},{"bee":"javi","guest":"blanca","title":"Travesuras","ru":"Шалости","desc":"Розыгрыши и смешные случаи. Перечница-сюрприз и конфеты.","items":["pepper","candy"],"lines":[["h","¡Buenas! ¿Quién es el mejor de la lechuga?","Привет! Кто тут лучший на грядке?"],["g","¡Javi, no! ¡No traigas la pimienta!","Хави, нет! Не неси перец!"],["h","¿Pimienta? ¿Qué pimienta?","Перец? Какой перец?"],["g","¡La de la miel! ¡Ya la vi!","Тот, что в мёде! Я его видела!"],["h","¡Ja, ja! ¡Era solo un poquito!","Ха-ха! Это же чуть-чуть!"],["g","¡Mi helado de miel! ¡Qué rico!","Моё медовое мороженое! Как вкусно!"],["h","¡Javi, esto no se hace! ... ¿Y qué tal está?","Хави, так не делают! ... Ну и как, вкусно?"]]},{"bee":"blanca","guest":"isabel","title":"Canción para ti","ru":"Песня для тебя","desc":"Песни и нежные слова. Колокольчик и ваза с цветами.","items":["bell","vase"],"lines":[["h","Hola, corazón. Soy Blanca.","Привет, милая. Я Бланка."],["g","¡Hola! Soy Isabel. ¿Cantamos?","Привет! Я Исабель. Спoём?"],["h","Primero un poquito. ¿Te gusta esta?","Сначала чуть-чуть. Эта тебе нравится?"],["g","Me gusta, pero yo bailo.","Нравится, но я танцую."],["h","Bailar y cantar... ¿Por qué no las dos?","Танцевать и петь... Почему не вместе?"],["g","¡Porque una de las dos tiene que ser la primera!","Потому что кто-то из нас должен быть главный!"],["h","¡Ay, Isabel! Bueno... ¡canta conmigo!","Ох, Исабель! Ну... спой вместе со мной!"]]},{"bee":"maria","guest":"carmen","title":"El consejo","ru":"Совет","desc":"Советы старшей пчелы. Очки, салфетка и самовар.","items":["glasses","samovar"],"lines":[["h","Buenos días. Soy María. ¿Dime?","Доброе утро. Я Мария. Слушаю."],["g","María, quiero tocar la guitarra en la noche.","Мария, я хочу играть на гитаре ночью."],["h","¿A qué hora?","Во сколько?"],["g","¡A las once! ¡Y más fuerte!","В одиннадцать! И громче!"],["h","Carmen, en el ule hay reglas.","Кармен, в улье есть правила."],["g","¿Y quién las hizo?","А кто их придумал?"],["h","Yo... Y también las rompo... una vez al mes.","Я... И я же их нарушаю... раз в месяц."]]},{"bee":"carmen","guest":"lucas","title":"Sin reglas","ru":"Без правил","desc":"Музыка и споры. Гитара и красный перец.","items":["guitar","redPeper"],"lines":[["h","¡Hola! Esta es «Sin reglas». ¡Aquí no hay normas!","Привет! Это «Без правил». Здесь нет правил!"],["g","¿Ni una?","Ни одного?"],["h","Ni una. Bueno, una: divertirse.","Ни одного. Ну, одно: веселиться."],["g","Lucas, ¿me prestas tu guitarra?","Лукас, дашь мне гитару?"],["h","¿Para qué?","А зачем?"],["g","Para tocar... ¡una canción sin reglas!","Сыграть... песню без правил!"],["h","¡Me encanta! ... pero solo una vez.","Обожаю! ... но только один раз."]]},{"bee":"rosa","guest":"joaquin","title":"Jardín y miel","ru":"Сад и мёд","desc":"Цветы и мёд. Лейка, ромашки и банка мёда.","items":["watering","daisy","honey"],"lines":[["h","Hola. Soy Rosa. Estamos en el jardín.","Привет. Я Роса. Мы в саду."],["g","¡Y yo con harina hasta las antenas!","А я в муке до самых усиков!"],["h","Joaquín, ¿qué haces con mis flores?","Хоакин, что ты делаешь с моими цветами?"],["g","¡Un pastel de miel! ¿Qué miras?","Медовый пирог! А ты что смотришь?"],["h","¡Miel! ¡Sin mis flores no hay miel!","Мёд! Без моих цветов нет мёда!"],["g","¡Sin mi pastel no hay cena!","А без моего пирога нет ужина!"],["h","Bueno... compartimos.","Ладно... поделимся."]]},{"bee":"santiago","guest":"bota","title":"¡A entrenar!","ru":"На тренировку!","desc":"Зарядка и рекорды. Гантель и свисток.","items":["dumbbell","whistle"],"lines":[["h","¡Hola! ¡Hoy entrenamos! ¡Uno, dos!","Привет! Сегодня тренируемся! Раз, два!"],["g","Yo tengo el cronómetro listo.","У меня секундомер готов."],["h","Bota, ¿cuánto tardé?","Бота, сколько я бежал?"],["g","Un minuto y tres segundos.","Минуту и три секунды."],["h","¡Récord! ¡Nuevo récord!","Рекорд! Новый рекорд!"],["g","No. El récord es un minuto. Llegaste tarde.","Нет. Рекорд — минута. Ты опоздал."],["h","¡Bota! ¡Tú siempre lo estropeas!","Бота! Ты всё всегда портишь!"]]},{"bee":"joaquin","guest":"rosa","title":"La cuchara llena","ru":"Полная ложка","desc":"Сытая ложка, рецепты. Пирог и половник.","items":["pie","ladle"],"lines":[["h","¡Buenas! Soy Joaquín. ¿Hueles eso?","Привет! Я Хоакин. Чувствуешь этот запах?"],["g","Huele a pastel.","Пахнет пирогом."],["h","¡Póngase en la mesa! ... ¿Rosa, pruebas?","Скорей на стол! ... Роса, попробуешь?"],["g","Sí, un poquito. ¿Cuántos pedazos hay?","Да, чуть-чуть. Сколько кусочков?"],["h","Diecisiete.","Семнадцать."],["g","¡Hay diecisiete abejas!","А пчёл семнадцать!"],["h","Por eso corto diecisiete. A las siete en punto.","Поэтому режу на семнадцать. Ровно в семь."]]},{"bee":"isabel","guest":"blanca","title":"¡A bailar!","ru":"Танцевать!","desc":"Танцы и музыка. Кастаньеты и веер.","items":["castanets","fan"],"lines":[["h","¡Hola! Soy Isabel. ¡A bailar!","Привет! Я Исабель. Танцевать!"],["g","¡Yo canto y toco la campana!","А я пою и звоню в колокольчик!"],["h","¡Hoy bailo con castañuelas!","Сегодня я танцую с кастаньетами!"],["g","¿Y qué haces con la silla?","А что ты делаешь со стулом?"],["h","¿Qué silla?","Каким стулом?"],["g","¡La que acaba de caer!","Тем, который только что упал!"],["h","¡Uy! ¡Lo hice a propósito!","Ой! Я это специально!"]]},{"bee":"paloma","guest":"diego","title":"Viento en las alas","ru":"Ветер в крыльях","desc":"Путешествия. Карта, компас и чемоданчик.","items":["map","compass","suitcase"],"lines":[["h","Hola. Soy Paloma. ¡Acabo de volver!","Привет. Я Палома. Я только что вернулась!"],["g","¿De dónde?","Откуда?"],["h","De un viaje muy largo. ¿Ves?","Из очень долгого путешествия. Видишь?"],["g","Una caja pequeña... ¡y huele a mar!","Маленькая коробочка... и пахнет морем!"],["h","Sí, pero no dice de dónde es.","Да, но не написано, откуда она."],["g","¡Un misterio! ¡Increíble!","Загадка! Невероятно!"],["h","Un regalo para ti.","Подарок для тебя."]]},{"bee":"pepi","guest":"lucas","title":"El reloj de Pepi","ru":"Часы Пеппи","desc":"Новый будильник, чашка нектара и очень важный вопрос: сколько минут в часе?","items":["alarm","mug"],"lines":[["h","¡Hola! ¡Estamos en el aire! Hoy tengo un reloj nuevo.","Привет! Мы в эфире! Сегодня у меня новые часы."],["g","¿Y funciona, Pepi?","И они работают, Пеппи?"],["h","¡Claro! Suena a las seis, a las siete y a las ocho.","Конечно! Звенят в шесть, в семь и в восемь."],["g","¿Y a las nueve?","А в девять?"],["h","¡A las nueve ya estoy tres veces tarde!","В девять я уже трижды опоздала!"],["g","Entonces el reloj funciona perfecto.","Значит, часы работают отлично."],["h","¡Rápido, rápido, que se acaba el programa!","Быстро, быстро, передача заканчивается!"]]},{"bee":"teo","guest":"teresa","title":"Té para dos","ru":"Чай на двоих","desc":"Стол с книгой, очками и горячим чаем. Говорим медленно и со вкусом.","items":["book","glasses","tea"],"lines":[["h","Buenas tardes. Hoy hablamos de una cosa muy importante.","Добрый день. Сегодня поговорим об одной очень важной вещи."],["g","¿De qué, Teo?","О чём, Тео?"],["h","Del té. Un té necesita tres minutos... o más.","О чае. Чаю нужно три минуты... или больше."],["g","¿Y si tiene prisa?","А если он торопится?"],["h","El té nunca tiene prisa. Por eso es tan bueno.","Чай никогда не торопится. Поэтому он такой хороший."],["g","Yo tejo mientras esperas.","Я вяжу, пока ты ждёшь."],["h","Perfecto. Sin prisa.","Отлично. Без спешки."]]},{"bee":"lucas","guest":"octavia","title":"Noticias del jardín","ru":"Новости сада","desc":"Блокнот, лупа и карты. Ищем правду среди жужжания.","items":["notebook","loupe","maps"],"lines":[["h","¡Atención, atención! Noticias del jardín.","Внимание, внимание! Новости сада."],["g","¿Qué ha pasado, Lucas?","Что случилось, Лукас?"],["h","Una mariposa nueva ha llegado. ¡Es azul!","Прилетела новая бабочка. Она голубая!"],["g","¿Y es verdad o es un zumbido?","А это правда или жужжание?"],["h","Es verdad. Tengo una foto... bueno, un dibujo.","Это правда. У меня есть фото... ну, рисунок."],["g","Octavia, ¿tu carta también es verdad?","Октавия, твоё письмо тоже правда?"],["h","¡Las noticias son cortas, las cartas son largas!","Новости короткие, письма длинные!"]]},{"bee":"octavia","guest":"diego","title":"Historias para la tarde","ru":"Истории на вечер","desc":"Открытки и лимонад. Рассказываем длинные истории до заката.","items":["postcards","lemonade"],"lines":[["h","Buenas tardes. Hoy traigo una historia larga.","Добрый день. Сегодня у меня длинная история."],["g","¿Cuánto dura, Octavia?","Сколько она длится, Октавия?"],["h","Como cuarenta minutos. Empieza en una playa.","Около сорока минут. Начинается на пляже."],["g","¡Una playa! ¿Y hay piedras?","Пляж! А там есть камни?"],["h","Hay una piedra que brilla de noche.","Там есть камень, который светится ночью."],["g","Eso es mi piedra favorita.","Это мой любимый камень."],["h","¿La guardas para otra historia?","Сохранишь её для другой истории?"]]},{"bee":"diego","guest":"paloma","title":"El faro y el mar","ru":"Маяк и море","desc":"Подзорная труба и камешек. Смотрим вдаль и рассказываем про море.","items":["telescope","pebble"],"lines":[["h","¡Hola! Hoy miramos el mar con la telescopio... perdón, con la lupa.","Привет! Сегодня смотрим на море в телескоп... ой, в подзорную трубу."],["g","Yo veo un barco, Diego.","Я вижу корабль, Диего."],["h","¿Lleva flores o conchas?","На нём цветы или ракушки?"],["g","Lleva una carta para nuestra colmena.","На нём письмо для нашего улья."],["h","¿Y quién la escribe?","А кто её пишет?"],["g","Alguien que vive en un faro.","Кто-то, кто живёт на маяке."],["h","¡Entonces hay otra aventura!","Значит, будет ещё одно приключение!"]]},{"bee":"bota","guest":"santiago","title":"Carrera contra el reloj","ru":"Гонка с часами","desc":"Песочные часы и блокнот. Успеваем всё за одну минуту.","items":["hourglass","notebook"],"lines":[["h","¡Hola! Hoy tenemos exactamente una hora.","Привет! Сегодня у нас ровно час."],["g","¿Una hora? ¡Yo corro en un minuto!","Час? Я пробегаю за минуту!"],["h","Santiago, ¿cuántas flores visitas en un minuto?","Сантьяго, сколько цветов ты успеваешь за минуту?"],["g","Diez. ¡Como mínimo!","Десять. Как минимум!"],["h","Pues hoy visitamos... ¡una!","Значит, сегодня посещаем... один!"],["g","¿Solo una? ¿Por qué?","Только один? Почему?"],["h","Porque hay que olerla bien. Sin prisa.","Потому что надо хорошенько понюхать. Без спешки."]]},{"bee":"teresa","guest":"pepi","title":"Una tarde tranquila","ru":"Тихий вечер","desc":"Вязание, плед и неспешный разговор о спокойствии.","items":["knit","plaid"],"lines":[["h","Buenas tardes. Hoy hace fresco y estoy muy a gusto.","Добрый день. Сегодня прохладно и мне очень уютно."],["g","Teresa, ¿qué haces?","Тереза, что ты делаешь?"],["h","Tejo un plaid para el invierno.","Вяжу плед на зиму."],["g","¿No tienes prisa?","Ты не спешишь?"],["h","No. El plaid necesita muchas vueltas.","Нет. Пледу нужно много рядов."],["g","¡Yo no puedo estar quieta!","А я не могу сидеть на месте!"],["h","Pues siéntate. Te presto un trozo del plaid.","Так сядь. Дам тебе кусочек пледа."]]},{"bee":"cayetano","guest":"maria","title":"El libro y la llama","ru":"Книга и свеча","desc":"Свеча и толстая книга. Читаем так, будто нас слушает вся колония.","items":["candle","book"],"lines":[["h","Buenas noches. Hoy leemos una historia antigua.","Доброй ночи. Сегодня читаем старую историю."],["g","¿La leo contigo, Cayetano?","Почитаю с тобой, Каэтано?"],["h","Sí, María. Pero despacio, como si fuera una receta.","Да, Мария. Но медленно, будто это рецепт."],["g","Una historia también se cocina.","История тоже варится."],["h","Eso mismo digo yo. Aquí, en la página siete...","Именно это я и говорю. Вот на седьмой странице..."],["g","¡Ay! Ya me dormí.","Ой! Я уже уснула."],["h","Entonces la leo mañana. Con calma.","Тогда прочитаю завтра. Спокойно."]]},{"bee":"javi","guest":"blanca","title":"La broma del día","ru":"Шутка дня","desc":"Перец и конфеты. Проверяем, что бывает, если шутить по-сладкому.","items":["pepper","candy"],"lines":[["h","¡Hola! Hoy he traído una sorpresa.","Привет! Сегодня я принёс сюрприз."],["g","¿Es una broma, Javi?","Это шутка, Хави?"],["h","Solo un poco de pimienta. Para el té de Teo.","Только немножко перца. Для чая Тео."],["g","¡Javi! Eso no está bien.","Хави! Это нехорошо."],["h","Vale, vale. La cambio por un caramelo.","Ладно, ладно. Заменю на конфету."],["g","Mucho mejor. Yo toco la campana y tú cantas.","Так лучше. Я звоню в колокольчик, а ты поёшь."],["h","¿Yo canto? ¡Esto sí es una sorpresa!","Я пою? Вот это сюрприз!"]]},{"bee":"blanca","guest":"isabel","title":"Música en la colmena","ru":"Музыка в улье","desc":"Колокольчик и веер. Сегодня вся колония танцует.","items":["bell","fan"],"lines":[["h","¡Buenas tardes! Hoy la colmena tiene música.","Добрый день! Сегодня в улье музыка."],["g","¿Yo puedo bailar, Blanca?","Я могу потанцевать, Бланка?"],["h","¡Claro! Abre tu abanico.","Конечно! Открывай веер."],["g","Con el abanico, el baile es doble.","С веером танец двойной."],["h","Y yo toco tres veces la campana.","А я трижды позвоню в колокольчик."],["g","¿Y las flores?","А цветы?"],["h","Las flores llevan el ritmo con sus pétalos.","Цветы отбивают ритм лепестками."]]},{"bee":"maria","guest":"rosa","title":"El té y los secretos","ru":"Чай и секреты","desc":"Самовар и ваза с цветами. Говорим шёпотом о важном.","items":["samovar","vase"],"lines":[["h","Buenas tardes, Rosa. ¿Un té?","Добрый день, Роза. Чай?"],["g","Gracias, María. ¿Tienes algo dulce?","Спасибо, Мария. У тебя есть что-нибудь сладкое?"],["h","Tengo un secreto que huele a miel.","У меня есть секрет, пахнущий мёдом."],["g","¡Cuéntamelo!","Расскажи!"],["h","El secreto es que el samovar... no tiene secreto.","Секрет в том, что у самовара... нет секрета."],["g","¿Y por qué hablamos tan bajo?","А почему мы говорим так тихо?"],["h","Porque así el té está más rico.","Потому что так чай вкуснее."]]},{"bee":"carmen","guest":"octavia","title":"Baile en el pasillo","ru":"Танцы в коридоре","desc":"Гитара и красный перец. Сегодня поём и танцуем.","items":["guitar","redPeper"],"lines":[["h","¡Hola! Hoy toco la guitarra y bailo.","Привет! Сегодня я играю на гитаре и танцую."],["g","¿Y quién canta, Carmen?","А кто поёт, Кармен?"],["h","Tú, Octavia. Cuanto más largo, mejor.","Ты, Октавия. Чем длиннее, тем лучше."],["g","Entonces habrá una canción de veinte estrofas.","Значит, будет песня из двадцати куплетов."],["h","Y yo bailo veinte veces.","А я танцую двадцать раз."],["g","¿No te cansas?","Ты не устанешь?"],["h","Vale, diez estrofas y un poco de redPeper para el ritmo.","Ладно, десять куплетов и немного красного перца для ритма."]]},{"bee":"rosa","guest":"joaquin","title":"Flores para el postre","ru":"Цветы к десерту","desc":"Лейка и ромашки. Сажаем цветы и печём пирог.","items":["watering","daisy"],"lines":[["h","Buenas tardes, Joaquín. Mira mis rana... ¡digo, mis flores!","Добрый день, Хоакин. Смотри, моя лягушка... тьфу, мои цветы!"],["g","¡Qué bonitas son, Rosa!","Какие красивые, Роза!"],["h","Las riego cada mañana con la regadera.","Я поливаю их каждое утро из лейки."],["g","¿Y para qué sirven?","А для чего они?"],["h","Para adornar tu tarta, por ejemplo.","Например, украшать твой торт."],["g","¡Perfecto! Una tarta de manzana con margaritas.","Отлично! Яблочный торт с ромашками."],["h","¡Yo llevo la miel!","А я принесу мёд!"]]},{"bee":"santiago","guest":"bota","title":"Deporte en el prado","ru":"Спорт на лугу","desc":"Гантель и свисток. Зарядка для крыльев и хорошего настроения.","items":["dumbbell","whistle"],"lines":[["h","¡Atención, atletas! Empieza el entrenamiento.","Внимание, спортсмены! Начинается тренировка."],["g","¿A qué hora empieza, Santiago?","Во сколько начинается, Сантьяго?"],["h","Ahora mismo. ¡Sin reloj!","Прямо сейчас. Без часов!"],["g","¡Qué sorpresa! Yo siempre llego tarde.","Вот сюрприз! Я всегда опаздываю."],["h","Hoy solo hay que volar tres vueltas.","Сегодня надо просто пролететь три круга."],["g","¿Tres? ¡Yo corro!","Три? Я бегу!"],["h","¡Bota! ¡Estamos volando!","Бота! Мы же летаем!"]]},{"bee":"joaquin","guest":"rosa","title":"La cocina de las diez","ru":"Кухня в десять","desc":"Пирог и половник. Готовим по часам, чтобы ничего не убежало.","items":["pie","ladle"],"lines":[["h","Buenas tardes. Hoy cocinamos una tarta.","Добрый день. Сегодня готовим торт."],["g","¿Y yo qué hago, Joaquín?","А что делать мне, Хоакин?"],["h","Mezclas la mezcla con el cucharón.","Мешаешь тесто половником."],["g","¿Cuánto tiempo?","Сколько времени?"],["h","Hasta que el reloj diga diez.","Пока часы не покажут десять."],["g","¿Y si digo once?","А если я скажу одиннадцать?"],["h","Entonces la tarta está doble de rica.","Тогда торт будет вдвое вкуснее."]]},{"bee":"isabel","guest":"carmen","title":"El ritmo del abanico","ru":"Ритм веера","desc":"Кастаньеты и веер. Учимся танцевать и не ронять веер.","items":["castanets","fan"],"lines":[["h","¡Hola! Hoy damos una clase de baile.","Привет! Сегодня у нас урок танцев."],["g","¿Para quién, Isabel?","Для кого, Изабель?"],["h","Para todas las abejas que quieran.","Для всех пчёл, кто захочет."],["g","¿Con castañuelas?","С кастаньетами?"],["h","Sí, Carmen. Tú tocas, yo abro el abanico.","Да, Кармен. Ты играешь, я открываю веер."],["g","Y si se cae el abanico...","А если веер упадёт..."],["h","¡Lo recogemos y seguimos bailando!","Поднимем и продолжим танцевать!"]]},{"bee":"paloma","guest":"diego","title":"El mapa del viaje","ru":"Карта путешествия","desc":"Карта, компас и чемоданчик. Собираемся в путь.","items":["map","compass","suitcase"],"lines":[["h","¡Hola! Hoy preparamos un viaje.","Привет! Сегодня собираемся в путешествие."],["g","¿A dónde vamos, Paloma?","Куда мы едем, Палома?"],["h","Al faro. Primero con el mapa, luego con el barco.","На маяк. Сначала по карте, потом на корабле."],["g","¿Y mi piedra?","А мой камень?"],["h","Tu piedra viene en el maletín.","Твой камень едет в чемоданчике."],["g","¿Y el rumbo?","А курс?"],["h","Aquí tengo la brújula. Norte, sur... ¡y miel!","Вот у меня компас. Север, юг... и мёд!"]]}];

var RD_KEY = 'sb_radio_v1';
var rdDone = {};
try { rdDone = JSON.parse(localStorage.getItem(RD_KEY) || '{}') || {}; } catch (e) { rdDone = {}; }
function rdSave(){ try { localStorage.setItem(RD_KEY, JSON.stringify(rdDone)); } catch (e) {} }

var RD_ICON = {
 alarm:'<circle cx="16" cy="18" r="9" fill="#FFC400" stroke="#1F1300" stroke-width="1.8"/><path d="M16 18V13M16 18l3.5 2" fill="none" stroke="#1F1300" stroke-width="1.8" stroke-linecap="round"/><path d="M7 9l3-3M25 9l-3-3" fill="none" stroke="#1F1300" stroke-width="1.8" stroke-linecap="round"/>',
 mug:'<path d="M7 10h16v11a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5Z" fill="#FFC400" stroke="#1F1300" stroke-width="1.8"/><path d="M23 13h3a3 3 0 0 1 0 6h-3" fill="none" stroke="#1F1300" stroke-width="1.8"/>',
 book:'<rect x="6" y="5" width="20" height="22" rx="3" fill="#7C4DFF" stroke="#1F1300" stroke-width="1.8"/><path d="M10 11h12M10 16h12M10 21h8" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
 glasses:'<circle cx="10" cy="17" r="6" fill="none" stroke="#1F1300" stroke-width="1.8"/><circle cx="22" cy="17" r="6" fill="none" stroke="#1F1300" stroke-width="1.8"/><path d="M16 16h0M16 15c1-2 3-2 4-1M4 13l3 2M28 13l-3 2" fill="none" stroke="#1F1300" stroke-width="1.8" stroke-linecap="round"/>',
 tea:'<path d="M7 13h16v10a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5Z" fill="#FFE9A8" stroke="#1F1300" stroke-width="1.8"/><path d="M12 9c0-2 2-2 2-4M18 9c0-2 2-2 2-4" fill="none" stroke="#FF7A00" stroke-width="1.8" stroke-linecap="round"/>',
 maps:'<path d="M5 9l7-3 8 3 7-3v18l-7 3-8-3-7 3Z" fill="#DFF3FF" stroke="#1F1300" stroke-width="1.8"/><path d="M12 6v18M20 9v18" fill="none" stroke="#1F1300" stroke-width="1.5"/>',
 map:'<path d="M5 9l7-3 8 3 7-3v18l-7 3-8-3-7 3Z" fill="#DFF3FF" stroke="#1F1300" stroke-width="1.8"/><path d="M12 6v18M20 9v18" fill="none" stroke="#1F1300" stroke-width="1.5"/>',
 loupe:'<circle cx="14" cy="14" r="8" fill="#E8F4FF" stroke="#1F1300" stroke-width="2"/><path d="M20 20l7 7" fill="none" stroke="#1F1300" stroke-width="2.4" stroke-linecap="round"/>',
 postcards:'<rect x="4" y="8" width="20" height="15" rx="2" fill="#FFB7D5" stroke="#1F1300" stroke-width="1.8" transform="rotate(-8 16 16)"/><rect x="9" y="10" width="20" height="15" rx="2" fill="#fff" stroke="#1F1300" stroke-width="1.8"/><path d="M13 15h12M13 19h8" fill="none" stroke="#1F1300" stroke-width="1.5" stroke-linecap="round"/>',
 lemonade:'<path d="M9 7h14l-2 21H11Z" fill="#FFF3B0" stroke="#1F1300" stroke-width="1.8"/><path d="M17 12l6-8" fill="none" stroke="#FF4D8D" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="4" r="1.6" fill="#FF4D8D"/>',
 mic:'<rect x="12" y="4" width="8" height="14" rx="4" fill="#7C4DFF" stroke="#1F1300" stroke-width="1.8"/><path d="M8 16a8 8 0 0 0 16 0M16 24v4" fill="none" stroke="#1F1300" stroke-width="1.8" stroke-linecap="round"/>',
 telescope:'<path d="M4 18l18-11 3 5-18 11Z" fill="#FFC400" stroke="#1F1300" stroke-width="1.8"/><path d="M11 20l-3 8M16 17l3 6" fill="none" stroke="#1F1300" stroke-width="1.8" stroke-linecap="round"/>',
 pebble:'<ellipse cx="16" cy="18" rx="11" ry="8" fill="#BFE3FF" stroke="#1F1300" stroke-width="1.8" transform="rotate(-14 16 18)"/><path d="M11 15c2-2 5-2 7-1" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
 hourglass:'<path d="M8 4h16M8 28h16" fill="none" stroke="#1F1300" stroke-width="2" stroke-linecap="round"/><path d="M10 5c0 6 6 8 6 11 0-3 6-5 6-11ZM10 27c0-6 6-8 6-11 0 3 6 5 6 11Z" fill="#FFE9A8" stroke="#1F1300" stroke-width="1.8"/>',
 notebook:'<rect x="7" y="4" width="19" height="24" rx="2" fill="#fff" stroke="#1F1300" stroke-width="1.8"/><path d="M7 10h19M7 16h19M7 22h19M12 8v18" fill="none" stroke="#BFE3FF" stroke-width="1.2"/><circle cx="7" cy="9" r="1.2" fill="#1F1300"/><circle cx="7" cy="16" r="1.2" fill="#1F1300"/><circle cx="7" cy="23" r="1.2" fill="#1F1300"/>',
 knit:'<circle cx="15" cy="17" r="10" fill="#A78BDA" stroke="#1F1300" stroke-width="1.8"/><path d="M8 12c4 3 10 5 16 6M7 18c5 2 10 3 15 2" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M24 20l5 8" fill="none" stroke="#1F1300" stroke-width="2" stroke-linecap="round"/>',
 plaid:'<rect x="4" y="9" width="24" height="17" rx="4" fill="#FFB7D5" stroke="#1F1300" stroke-width="1.8"/><path d="M4 15h24M4 20h24M11 9v17M21 9v17" fill="none" stroke="#fff" stroke-width="1.4" opacity=".8"/>',
 candle:'<rect x="12" y="13" width="9" height="15" rx="2" fill="#FFE9A8" stroke="#1F1300" stroke-width="1.8"/><path d="M16 13c-3-2-2-5 0-8 2 3 3 6 0 8Z" fill="#FF7A00" stroke="#1F1300" stroke-width="1.4"/><path d="M8 28h17" fill="none" stroke="#1F1300" stroke-width="2" stroke-linecap="round"/>',
 pepper:'<path d="M11 12h10l1 13a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3Z" fill="#D9D9D9" stroke="#1F1300" stroke-width="1.8"/><circle cx="14" cy="9" r="1.2" fill="#1F1300"/><circle cx="18" cy="9" r="1.2" fill="#1F1300"/><circle cx="16" cy="6" r="1.2" fill="#1F1300"/>',
 redPeper:'<path d="M10 12c6-3 14-2 15 5 1 8-6 11-12 9-5-2-7-10-3-14Z" fill="#FF3B30" stroke="#1F1300" stroke-width="1.8"/><path d="M16 9c0-2 2-3 4-3" fill="none" stroke="#22C55E" stroke-width="2.2" stroke-linecap="round"/>',
 candy:'<circle cx="16" cy="16" r="7" fill="#FF4D8D" stroke="#1F1300" stroke-width="1.8"/><path d="M9 16l-5-4v8ZM23 16l5-4v8Z" fill="#FFC400" stroke="#1F1300" stroke-width="1.8"/>',
 bell:'<path d="M7 22c2-2 2-5 2-8a7 7 0 0 1 14 0c0 3 0 6 2 8Z" fill="#FFC400" stroke="#1F1300" stroke-width="1.8"/><circle cx="16" cy="26" r="3" fill="#FF7A00" stroke="#1F1300" stroke-width="1.6"/><circle cx="16" cy="4" r="2" fill="#FFC400" stroke="#1F1300" stroke-width="1.6"/>',
 vase:'<path d="M11 12h10l2 10a5 5 0 0 1-5 6h-4a5 5 0 0 1-5-6Z" fill="#7EC8F0" stroke="#1F1300" stroke-width="1.8"/><path d="M16 12V7M8 6c4 1 6 3 8 6M24 6c-4 1-6 3-8 6" fill="none" stroke="#22C55E" stroke-width="1.8" stroke-linecap="round"/><circle cx="16" cy="5" r="3" fill="#FF4D8D" stroke="#1F1300" stroke-width="1.4"/><circle cx="8" cy="4" r="2.6" fill="#FFB7D5" stroke="#1F1300" stroke-width="1.3"/><circle cx="24" cy="4" r="2.6" fill="#FFB7D5" stroke="#1F1300" stroke-width="1.3"/>',
 samovar:'<path d="M10 10h12v12a6 6 0 0 1-6 6 6 6 0 0 1-6-6Z" fill="#FFC400" stroke="#1F1300" stroke-width="1.8"/><path d="M22 13h4a3 3 0 0 1 0 6h-4" fill="none" stroke="#1F1300" stroke-width="1.8"/><path d="M9 28h14M16 4v6" fill="none" stroke="#1F1300" stroke-width="1.8" stroke-linecap="round"/>',
 guitar:'<path d="M17 8l9-5 4 3-6 8Z" fill="#FF7A00" stroke="#1F1300" stroke-width="1.8"/><circle cx="13" cy="20" r="9" fill="#FFC400" stroke="#1F1300" stroke-width="1.8"/><circle cx="13" cy="20" r="3" fill="#1F1300"/><path d="M18 14l6-7" fill="none" stroke="#1F1300" stroke-width="2"/>',
 watering:'<path d="M9 13h11l2 10a4 4 0 0 1-4 5h-7a4 4 0 0 1-4-5Z" fill="#00C2A8" stroke="#1F1300" stroke-width="1.8"/><path d="M9 16L3 12M20 15l6-4" fill="none" stroke="#1F1300" stroke-width="1.8" stroke-linecap="round"/><circle cx="27" cy="10" r="1.4" fill="#7EC8F0"/><circle cx="29" cy="15" r="1.4" fill="#7EC8F0"/>',
 daisy:'<g fill="#fff" stroke="#1F1300" stroke-width="1.5"><ellipse cx="16" cy="8" rx="4" ry="6"/><ellipse cx="24" cy="16" rx="6" ry="4"/><ellipse cx="16" cy="24" rx="4" ry="6"/><ellipse cx="8" cy="16" rx="6" ry="4"/></g><circle cx="16" cy="16" r="5" fill="#FFC400" stroke="#1F1300" stroke-width="1.6"/>',
 honey:'<path d="M10 11h12v13a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4Z" fill="#FFC400" stroke="#1F1300" stroke-width="1.8"/><rect x="9" y="6" width="14" height="5" rx="2" fill="#FF7A00" stroke="#1F1300" stroke-width="1.8"/><path d="M13 17c2 2 4 2 6 0" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
 pie:'<path d="M5 20c0-6 5-11 11-11s11 5 11 11Z" fill="#E9C08A" stroke="#1F1300" stroke-width="1.8"/><path d="M16 9l4 4M16 9l-4 4" fill="none" stroke="#B98450" stroke-width="1.8"/><path d="M4 20h24v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" fill="#FFB7D5" stroke="#1F1300" stroke-width="1.8"/>',
 ladle:'<path d="M8 18a6 6 0 0 0 12 0Z" fill="#C9D3DE" stroke="#1F1300" stroke-width="1.8"/><path d="M20 17l8-9" fill="none" stroke="#1F1300" stroke-width="2.2" stroke-linecap="round"/><path d="M14 18v7" fill="none" stroke="#1F1300" stroke-width="1.8"/>',
 dumbbell:'<rect x="11" y="13" width="10" height="6" rx="2" fill="#C9D3DE" stroke="#1F1300" stroke-width="1.8"/><rect x="4" y="8" width="7" height="16" rx="3" fill="#FF3B30" stroke="#1F1300" stroke-width="1.8"/><rect x="21" y="8" width="7" height="16" rx="3" fill="#FF3B30" stroke="#1F1300" stroke-width="1.8"/>',
 whistle:'<path d="M6 12h14a6 6 0 0 1 0 12h-2A12 12 0 0 1 6 12Z" fill="#FFC400" stroke="#1F1300" stroke-width="1.8"/><circle cx="20" cy="18" r="2" fill="#1F1300"/><path d="M25 9l3 3" fill="none" stroke="#1F1300" stroke-width="1.8" stroke-linecap="round"/>',
 castanets:'<ellipse cx="11" cy="18" rx="7" ry="10" fill="#B5651D" stroke="#1F1300" stroke-width="1.8" transform="rotate(-20 11 18)"/><ellipse cx="21" cy="18" rx="7" ry="10" fill="#E9A05A" stroke="#1F1300" stroke-width="1.8" transform="rotate(20 21 18)"/>',
 fan:'<path d="M16 26A14 14 0 0 1 4 12l24 4Z" fill="#FFB7D5" stroke="#1F1300" stroke-width="1.8"/><path d="M16 26L8 9M16 26l6-13" fill="none" stroke="#1F1300" stroke-width="1.2"/>',
 compass:'<circle cx="16" cy="16" r="12" fill="#fff" stroke="#1F1300" stroke-width="1.8"/><path d="M21 11l-3 8-8 3 3-8Z" fill="#FF3B30" stroke="#1F1300" stroke-width="1.4"/>',
 suitcase:'<rect x="4" y="11" width="24" height="16" rx="3" fill="#FF7A00" stroke="#1F1300" stroke-width="1.8"/><path d="M12 11V8a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M4 19h24" fill="none" stroke="#1F1300" stroke-width="1.8"/>',
 tables:'<rect x="5" y="13" width="22" height="5" rx="2" fill="#E9C08A" stroke="#1F1300" stroke-width="1.8"/><path d="M8 29c0-4 2-6 3-6M24 29c0-4-2-6-3-6M14 18v3h4v-3" fill="none" stroke="#1F1300" stroke-width="1.8" stroke-linecap="round"/>'
};
var RD_LABEL = {
 alarm:'будильник', mug:'кружка нектара', book:'толстая книга', glasses:'очки', tea:'чай',
 maps:'карты', map:'карта', loupe:'лупа', postcards:'открытки', lemonade:'лимонад', mic:'микрофон с бантиком',
 telescope:'подзорная труба', pebble:'блестящий камешек', hourglass:'песочные часы', notebook:'блокнот в клеточку',
 knit:'вязание', plaid:'плед', candle:'свеча', pepper:'перечница', redPeper:'красный перец', candy:'конфеты',
 bell:'колокольчик', vase:'ваза с цветами', samovar:'самовáр', guitar:'гитара', watering:'лейка', daisy:'ромашки',
 honey:'банка мёда', pie:'пирог', ladle:'половник', dumbbell:'гантель', whistle:'свисток', castanets:'кастаньеты',
 fan:'веер', compass:'компас', suitcase:'чемоданчик', tables:'столик'
};

function rdBee(id){
  for (var i = 0; i < BEE_TUTORS.length; i++) if (BEE_TUTORS[i].id === id) return BEE_TUTORS[i];
  return BEE_TUTORS[0];
}
function rdItem(it){
  var ic = RD_ICON[it] || RD_ICON.pebble;
  return '<span class="rditem"><svg viewBox="0 0 32 32" aria-hidden="true">' + ic + '</svg><span>' + esc(RD_LABEL[it] || '') + '</span></span>';
}
function rdCard(i){
  var s = RADIO[i], b = rdBee(s.bee);
  var done = rdDone[s.bee] ? '<span class="stdone">слушали</span>' : '';
  return '<button class="stcard" type="button" data-rd="' + i + '">' +
    '<span class="start">' + beeSvg(b) + '</span>' +
    '<span class="sttxt"><b>' + esc(s.title) + '</b><i>' + esc(s.ru) + '</i>' +
    '<span class="stbee">' + esc(b.name) + ' · гость — ' + esc(rdBee(s.guest).name) + ' ' + done + '</span></span></button>';
}
function openRadio(){
  var box = $('radioList');
  if (!box) return;
  rdStopAll();
  var h = '';
  for (var i = 0; i < RADIO.length; i++) h += rdCard(i);
  box.innerHTML = h;
  screen('radio');
  var cs = box.querySelectorAll('.stcard');
  for (var k = 0; k < cs.length; k++) {
    cs[k].onclick = function(){ openShow(parseInt(this.getAttribute('data-rd'), 10)); };
  }
  var vw = $('showView');
  if (vw) vw.style.display = 'none';
  box.style.display = 'block';
}
var rdQueue = [], rdPos = 0, rdTimeout = null, rdBusy = false;
function rdPlayUi(on){
  var pb = $('rdPlayAll');
  if (!pb) return;
  pb.classList.toggle('playing', !!on);
  pb.textContent = on ? 'Играет…' : 'Смотреть программу';
}
function rdStopAll(){
  rdQueue = []; rdPos = 0; rdBusy = false;
  if (rdTimeout) { clearTimeout(rdTimeout); rdTimeout = null; }
  try { stopAudio(); } catch (e) {}
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  rdPlayUi(false);
  var els = document.querySelectorAll('.rdline.on');
  for (var i = 0; i < els.length; i++) els[i].classList.remove('on');
}
function rdNext(){
  if (!rdPlayingSafe()) return;
  if (rdPos >= rdQueue.length) { rdStopAll(); return; }
  var it = rdQueue[rdPos++];
  var b = rdBee(it.bee);
  var prev = document.querySelectorAll('.rdline.on');
  for (var i = 0; i < prev.length; i++) prev[i].classList.remove('on');
  var cur = document.querySelector('.rdline[data-i="' + it.i + '"]');
  if (cur) cur.classList.add('on');
  var go = function(){ rdTimeout = setTimeout(rdNext, 320); };
  try {
    var src = audioSrc(it.txt, b);
    if (src) {
      var a = new Audio(src);
      curAudio = a;
      a.onended = go;
      var pr = a.play();
      if (pr && pr.catch) pr.catch(go);
      return;
    }
    if (!window.speechSynthesis) { go(); return; }
    var u = new SpeechSynthesisUtterance(String(it.txt).replace(/[¡¿]/g, ''));
    var v = pickVoice(b);
    if (v) { u.voice = v; u.lang = v.lang || 'es-ES'; } else { u.lang = 'es-ES'; }
    u.pitch = (b && b.pitch) || 1.1;
    u.rate = 0.95;
    u.onend = go;
    window.speechSynthesis.speak(u);
  } catch (e) { go(); }
}
function rdPlayingSafe(){ return rdBusy; }
function rdPlayAll(s){
  try { if (!S.sound) { S.sound = true; save(); syncSoundBtn(); } } catch (e) {}
  rdStopAll();
  rdBusy = true;
  rdQueue = [];
  for (var i = 0; i < s.lines.length; i++) {
    rdQueue.push({ txt: s.lines[i][1], bee: (s.lines[i][0] === 'h' ? s.bee : s.guest), i: i });
  }
  rdPos = 0;
  rdPlayUi(true);
  rdDone[s.bee] = 1; rdSave();
  rdNext();
}
function openShow(i){
  var s = RADIO[i], host = rdBee(s.bee), guest = rdBee(s.guest);
  rdStopAll();
  var box = $('showView');
  var h = '<div class="sttop"><button class="btn ghost sm" id="rdBack" type="button">← Все программы</button></div>';
  h += '<div class="sthead"><span class="start big">' + beeSvg(host) + '</span><div class="sthtxt"><h2>' + esc(s.title) + '</h2><div class="stsub">' + esc(s.ru) + ' · ведёт ' + esc(host.name) + '</div></div></div>';
  h += '<div class="rdscene">' +
    '<div class="rdside"><div class="rdbee">' + beeSvg(host) + '</div><span class="rdwho">' + esc(host.name) + '</span>' +
    '<div class="rdtable">' + s.items.map(rdItem).join('') + '</div></div>' +
    '<div class="rdside guest"><div class="rdbee">' + beeSvg(guest) + '</div><span class="rdwho">' + esc(guest.name) + '</span><span class="rdrole">В гостях</span></div>' +
    '</div>';
  h += '<div class="rdintro">' + esc(s.desc) + '</div>';
  h += '<div class="stlines">';
  for (var j = 0; j < s.lines.length; j++) {
    var who = (s.lines[j][0] === 'h') ? host : guest;
    h += '<div class="rdline" data-i="' + j + '">' +
      '<button class="rdes" type="button"><span class="rdname">' + esc(who.name) + '</span>' + esc(s.lines[j][1]) + '</button>' +
      '<div class="stru">' + esc(s.lines[j][2]) + '</div>' +
      '<button class="sttr" type="button">перевод</button></div>';
  }
  h += '</div>';
  h += '<div class="stlisten"><button class="btn sm" id="rdPlayAll" type="button">Смотреть программу</button><button class="btn ghost sm" id="rdStop" type="button">Стоп</button></div>';
  box.innerHTML = h;
  box.style.display = 'block';
  $('radioList').style.display = 'none';
  $('rdBack').onclick = function(){ rdStopAll(); box.style.display = 'none'; $('radioList').style.display = 'block'; };
  var ls = box.querySelectorAll('.rdline');
  for (var a = 0; a < ls.length; a++) {
    (function(el){
      var idx = parseInt(el.getAttribute('data-i'), 10);
      el.querySelector('.sttr').onclick = function(){
        el.classList.toggle('open');
        this.textContent = el.classList.contains('open') ? 'скрыть перевод' : 'перевод';
      };
      el.querySelector('.rdes').onclick = function(){
        rdStopAll();
        var who = (s.lines[idx][0] === 'h') ? host : guest;
        try { if (!S.sound) { S.sound = true; save(); syncSoundBtn(); } } catch (e) {}
        speak(s.lines[idx][1], who);
      };
    })(ls[a]);
  }
  $('rdPlayAll').onclick = function(){ rdPlayAll(s); };
  $('rdStop').onclick = rdStopAll;
  try { window.scrollTo(0, 0); } catch (e) {}
}
document.addEventListener('DOMContentLoaded', function(){
  var o1 = $('openRadio'), o2 = $('openRadio2'), o3 = $('radioBack');
  if (o1) o1.onclick = function(){ openRadio(); };
  if (o2) o2.onclick = function(){ openRadio(); };
  if (o3) o3.onclick = function(){ screen('home'); };
});

