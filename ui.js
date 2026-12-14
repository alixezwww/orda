/*
 * ЧАСТЬ 3: ИНТЕРФЕЙС И ЯЗЫК (ui.js)
 * --------------------------------------------------------------
 * Этот файл рисует все экраны и переключает язык и тему.
 *
 * Вкладки нижнего меню:
 *   home    - главная: 3 теста (остаться/уехать, учёба в Казахстане, учёба в мире), прогресс
 *   stats   - аналитика: зарплаты, безработица, рост отраслей, дефицитные профессии (со сносками)
 *   explore - каталог всех возможностей Караганды (поиск, фильтры, ★)
 *   info    - новости из официальных источников, права подростка на работу, полезные сайты
 *   plan    - мой план: до 3 шагов, дата, напоминание в календарь, награды
 *   weigh   - «взвесить решение»: свои причины остаться / уехать
 * Отдельные экраны: quiz (вопросы), result (совет), done, stats (для команды).
 *
 * ВСЕ данные хранятся только в телефоне (localStorage). Сервера нет.
 * Имя, телефон, школу, геолокацию мы не спрашиваем и не храним.
 */

// ================= 1. ТЕКСТЫ НА ДВУХ ЯЗЫКАХ =================
const T = {
  ru: {
    tagline: 'Остаться, уехать учиться и вернуться — или уехать? Узнай, что реально есть в Караганде, и сделай один настоящий шаг.',
    title: 'Остаться в Караганде или уехать?',
    badge: 'Для 9–11 класса · Караганда',
    start: 'Пройти тест · 15 вопросов', again: 'Пройти тест заново', seeResult: 'Мой последний результат',
    privacy: 'Без регистрации. Мы не спрашиваем имя, телефон и школу. Всё хранится только в твоём телефоне.',
    how: 'Как это работает',
    how1: 'Ответь на 15 вопросов', how2: 'Получи совет', how3: 'Выбери реальное место в Караганде', how4: 'Сходи и отметь шаг',
    orgsCount: 'мест в каталоге', doneCount: 'шагов сделано',
    tabs: { home: 'Главная', stats: 'Аналитика', explore: 'Места', info: 'Новости', plan: 'План', weigh: 'Взвесить' },
    fbH: '⭐ Оцени Orda', fbClear: 'Было ли понятно?', fbStep: 'Сделаешь реальный шаг?', fbRate: 'Оценка', fbSend: 'Отправить отзыв', fbSent: 'Спасибо! Отзыв отправлен анонимно.', fbOffline: 'Нет интернета — отзыв сохранён и отправится позже.',
    fbNote: '🔒 Отзыв анонимный: отправляются только эти ответы. Не пиши имя, телефон и школу. Отправляя, ты соглашаешься передать их команде Orda.',
    fbYes: 'Да', fbPartly: 'Немного', fbNo: 'Нет',
    todoH: '📝 Твой чек-лист подготовки', todoNone: 'Отлично — по ответам ты хорошо подготовлен(а)!',
    anTitle: 'Карагандинская область: какие специалисты нужны?', anBadge: 'Официальная статистика · Карагандинская область', anSub: 'Зарплаты, безработица, рост отраслей и дефицитные профессии. У каждой цифры — период и источник [n].',
    payH: 'Средняя зарплата по отраслям', payNote: 'Отрасли — данные по всему Казахстану, II кв. 2026. Линия — среднее по Карагандинской области за тот же период.', demandH: 'Где области нужны люди', scarceH: 'Дефицитные профессии в области', newSpecH: 'Новые специальности в колледжах (2026)', factsH: 'Факты из реальных событий', srcH: 'Источники', anYou: 'Что это значит для тебя: если тебе интересны техника, энергетика, строительство или медицина — в области таких специалистов ищут. Проверь своё направление в тестах.',
    testsH: '🎯 Ещё два теста: куда поступать', testKz: 'Учёба в Казахстане', testKzSub: '15 вопросов · вузы Караганды, Астаны, Алматы', testWorld: 'Учёба в мире', testWorldSub: '15 вопросов · гранты и бесплатное обучение за рубежом',
    resKzTitle: 'Вузы Казахстана для тебя', resKzSub: 'Подборка по твоим ответам. У каждого вуза — проверенный факт и ссылка. Баллы и гранты меняются каждый год — проверяй на сайте вуза.',
    resWorldTitle: 'Учёба в мире для тебя', resWorldSub: 'Программы и гранты, доступные гражданам Казахстана. Сроки — по официальным сайтам, проверяй их перед подачей.',
    fullSch: '🎟 Грант / стипендия', freeTuition: '🆓 Бесплатное обучение',
    localStep: 'Один шаг в Караганде', localStepSub: 'Решение лучше принимать после разговора с людьми. Сходи сюда и сравни.',
    infoTitle: 'Новости и полезное', infoSub: 'Подборка новостей из официальных источников. У каждой — дата и ссылка. Проверено: ',
    newsH: '📰 Новости Караганды', rightsH: '⚖️ Можно ли мне работать?', rightsSrc: 'Трудовой кодекс РК, статья 31', linksH: '🔗 Полезные сайты', readMore: 'Источник', latest: 'Последние новости', allNews: 'Все новости',
    q: 'Вопрос', of: 'из', next: 'Дальше', back: 'Назад', pick2: 'выбери до 2',
    resultTitle: 'Твой результат',
    paths: {
      stay:  { n: 'Остаться',           h: 'Попробуй свой путь в Караганде', p: 'По твоим ответам, тебе важны семья и стабильность. Проверь на деле, подходит ли тебе то, что есть рядом: сходи в одно из мест ниже.' },
      ret:   { n: 'Уехать и вернуться', h: 'Уехать учиться и вернуться с опытом', p: 'По твоим ответам, тебе важно и развиваться, и быть ближе к дому. Познакомься с местными возможностями уже сейчас, чтобы знать, куда можно вернуться.' },
      leave: { n: 'Уехать',             h: 'Уехать — тоже нормальный выбор', p: 'По твоим ответам, тебе важен опыт другого города. Перед решением поговори с людьми здесь: это поможет понять, куда и зачем ехать.' }
    },
    pctNote: 'Проценты — это доля баллов из твоих ответов, а не прогноз.',
    noExp: 'Ты ещё ни разу не был(а) на встрече по своей теме в Караганде. Значит, решение пока принимается без информации — один реальный шаг это исправит.',
    pickOne: 'Добавь хотя бы один шаг в план:',
    add: '+ В мой план', added: '✓ В плане', full: 'В плане уже 3 шага',
    share: 'Поделиться результатом', shareText: 'Я прошёл(ла) тест Orda: мой путь — ',
    copied: 'Скопировано', saved: 'Добавлено в план',
    source: 'Источник', checked: 'проверено', more: 'Подробнее и что спросить',
    ask: 'Что спросить на встрече:', contact: 'Контакт',
    search: 'Поиск: робототехника, медицина, работа…', all: 'Все', fav: '★ Избранное', nothing: 'Ничего не найдено',
    exploreTitle: 'Возможности Караганды', exploreSub: 'Только реальные организации со ссылкой на источник. ⚠ — что мы ещё не проверили.',
    planTitle: 'Мой план', planEmpty: 'План пока пуст. Пройди тест или выбери место во вкладке «Места».',
    when: 'Когда сделаю', remind: '📅 Напоминание в календарь', msgTitle: 'Готовое сообщение:',
    msg: 'Здравствуйте! Я школьник(ца) {g} класса из Караганды. Мне интересно направление «{i}». Можно ли прийти к вам на день открытых дверей, экскурсию или пробное занятие? Подскажите, пожалуйста, дату. Спасибо!',
    copy: 'Скопировать сообщение', remove: 'Убрать', markDone: 'Я сделал(а) этот шаг',
    badges: 'Награды', bFirst: 'Прошёл тест', bPlan: 'Есть план', bAction: 'Первый шаг', bFav: 'Исследователь', bWeigh: 'Мыслитель', bTriple: '3 шага',
    doneTitle: 'Молодец! Ты сделал(а) реальный шаг 🎉', helped: 'Стало ли понятнее, оставаться или уезжать?',
    yes: 'Да', partly: 'Немного', no: 'Нет', thanks: 'Спасибо! Ответ сохранён анонимно.',
    weighTitle: 'Взвесить решение', weighSub: 'Запиши свои причины остаться и уехать. Поставь важность от 1 до 3. Это видишь только ты.',
    stayCol: '🏡 Остаться', leaveCol: '✈️ Уехать', placeholder: 'Твоя причина, например: семья рядом',
    imp: 'Важность', scaleStay: 'Сейчас перевешивает: остаться', scaleLeave: 'Сейчас перевешивает: уехать', scaleEven: 'Пока поровну',
    weighHint: 'Не хватает информации? Найди место во вкладке «Места» и спроси у людей лично.',
    ideas: 'Частые причины (нажми, если это про тебя):',
    ideasStay: ['Семья и друзья рядом', 'Не нужно платить за жильё', 'Нужная специальность есть здесь', 'Хочу работать в своём регионе'],
    ideasLeave: ['Нужной специальности здесь нет', 'Хочу опыт большого города', 'Хочу учиться за границей', 'Получил(а) грант в другом городе'],
    dark: 'Тема'
  },
  kz: {
    tagline: 'Қалу, оқуға кетіп оралу — әлде кету? Қарағандыда шын мәнінде не бар екенін біліп, бір нақты қадам жаса.',
    title: 'Қарағандыда қалу ма, кету ме?',
    badge: '9–11 сыныпқа · Қарағанды',
    start: 'Тест тапсыру · 15 сұрақ', again: 'Тестті қайта өту', seeResult: 'Соңғы нәтижем',
    privacy: 'Тіркеусіз. Атыңды, телефоныңды, мектебіңді сұрамаймыз. Бәрі тек сенің телефоныңда сақталады.',
    how: 'Бұл қалай жұмыс істейді',
    how1: '15 сұраққа жауап бер', how2: 'Кеңес ал', how3: 'Қарағандыдан нақты орын таңда', how4: 'Барып, қадамды белгіле',
    orgsCount: 'каталогтағы орын', doneCount: 'қадам орындалды',
    tabs: { home: 'Басты', stats: 'Аналитика', explore: 'Орындар', info: 'Жаңалық', plan: 'Жоспар', weigh: 'Салмақта' },
    fbH: '⭐ Orda-ны бағала', fbClear: 'Түсінікті болды ма?', fbStep: 'Нақты қадам жасайсың ба?', fbRate: 'Баға', fbSend: 'Пікір жіберу', fbSent: 'Рахмет! Пікір анонимді жіберілді.', fbOffline: 'Интернет жоқ — пікір сақталды, кейін жіберіледі.',
    fbNote: '🔒 Пікір анонимді: тек осы жауаптар жіберіледі. Атыңды, телефоныңды, мектебіңді жазба. Жіберу арқылы оларды Orda командасына беруге келісесің.',
    fbYes: 'Иә', fbPartly: 'Аздап', fbNo: 'Жоқ',
    todoH: '📝 Сенің дайындық тізімің', todoNone: 'Керемет — жауаптарың бойынша сен жақсы дайынсың!',
    anTitle: 'Қарағанды облысына қандай мамандар керек?', anBadge: 'Ресми статистика · Қарағанды облысы', anSub: 'Жалақы, жұмыссыздық, салалардың өсуі және тапшы мамандықтар. Әр санның кезеңі мен дереккөзі бар [n].',
    payH: 'Салалар бойынша орташа жалақы', payNote: 'Салалар — бүкіл Қазақстан бойынша деректер, 2026 ж. II тоқсан. Сызық — сол кезеңдегі Қарағанды облысы бойынша орташа.', demandH: 'Облысқа қай салада адам керек', scarceH: 'Облыстағы тапшы мамандықтар', newSpecH: 'Колледждердегі жаңа мамандықтар (2026)', factsH: 'Нақты оқиғалардан фактілер', srcH: 'Дереккөздер', anYou: 'Бұл саған не береді: егер саған техника, энергетика, құрылыс немесе медицина қызық болса — облыс мұндай мамандарды іздеуде. Өз бағытыңды тесттерде тексер.',
    testsH: '🎯 Тағы екі тест: қайда түсу керек', testKz: 'Қазақстанда оқу', testKzSub: '15 сұрақ · Қарағанды, Астана, Алматы ЖОО-лары', testWorld: 'Әлемде оқу', testWorldSub: '15 сұрақ · шетелдегі гранттар мен тегін оқу',
    resKzTitle: 'Саған лайық Қазақстан ЖОО-лары', resKzSub: 'Жауаптарың бойынша іріктеме. Әр ЖОО-ның тексерілген фактісі мен сілтемесі бар. Балдар мен гранттар жыл сайын өзгереді — ЖОО сайтынан тексер.',
    resWorldTitle: 'Саған лайық шетелде оқу', resWorldSub: 'Қазақстан азаматтарына қолжетімді бағдарламалар мен гранттар. Мерзімдер ресми сайттардан, тапсырар алдында тексер.',
    fullSch: '🎟 Грант / стипендия', freeTuition: '🆓 Тегін оқу',
    localStep: 'Қарағандыдағы бір қадам', localStepSub: 'Шешімді адамдармен сөйлескеннен кейін қабылдаған дұрыс. Осында барып, салыстыр.',
    infoTitle: 'Жаңалықтар және пайдалы ақпарат', infoSub: 'Ресми дереккөздерден жиналған жаңалықтар. Әрқайсысында күні мен сілтемесі бар. Тексерілді: ',
    newsH: '📰 Қарағанды жаңалықтары', rightsH: '⚖️ Маған жұмыс істеуге бола ма?', rightsSrc: 'ҚР Еңбек кодексі, 31-бап', linksH: '🔗 Пайдалы сайттар', readMore: 'Дереккөз', latest: 'Соңғы жаңалықтар', allNews: 'Барлық жаңалықтар',
    q: 'Сұрақ', of: '/', next: 'Әрі қарай', back: 'Артқа', pick2: '2-ге дейін таңда',
    resultTitle: 'Сенің нәтижең',
    paths: {
      stay:  { n: 'Қалу',         h: 'Өз жолыңды Қарағандыда байқап көр', p: 'Жауаптарыңа қарағанда, саған отбасы мен тұрақтылық маңызды. Жақын жердегі мүмкіндіктер саған сай ма — іс жүзінде тексер: төмендегі орындардың біріне бар.' },
      ret:   { n: 'Кетіп, оралу', h: 'Оқуға кетіп, тәжірибемен оралу', p: 'Жауаптарыңа қарағанда, саған дамыту да, үйге жақын болу да маңызды. Қайда оралуға болатынын білу үшін жергілікті мүмкіндіктермен қазірден таныс.' },
      leave: { n: 'Кету',         h: 'Кету де — қалыпты таңдау', p: 'Жауаптарыңа қарағанда, саған басқа қаланың тәжірибесі маңызды. Шешім алдында мұндағы адамдармен сөйлес: бұл қайда және не үшін бару керегін түсінуге көмектеседі.' }
    },
    pctNote: 'Пайыздар — болжам емес, жауаптарыңнан жиналған ұпайлардың үлесі.',
    noExp: 'Сен Қарағандыда өз тақырыбың бойынша әлі бірде-бір кездесуде болмапсың. Демек, шешім әзірге ақпаратсыз қабылданып жатыр — бір нақты қадам мұны түзетеді.',
    pickOne: 'Жоспарға кемінде бір қадам қос:',
    add: '+ Жоспарыма', added: '✓ Жоспарда', full: 'Жоспарда 3 қадам бар',
    share: 'Нәтижемен бөлісу', shareText: 'Мен Orda тестін тапсырдым: менің жолым — ',
    copied: 'Көшірілді', saved: 'Жоспарға қосылды',
    source: 'Дереккөз', checked: 'тексерілді', more: 'Толығырақ және не сұрау керек',
    ask: 'Кездесуде не сұрау керек:', contact: 'Байланыс',
    search: 'Іздеу: робототехника, медицина, жұмыс…', all: 'Барлығы', fav: '★ Таңдаулы', nothing: 'Ештеңе табылмады',
    exploreTitle: 'Қарағанды мүмкіндіктері', exploreSub: 'Тек дереккөзі бар нақты ұйымдар. ⚠ — әлі тексерілмегені.',
    planTitle: 'Менің жоспарым', planEmpty: 'Жоспар әзірге бос. Тест тапсыр немесе «Орындар» бөлімінен орын таңда.',
    when: 'Қашан істеймін', remind: '📅 Күнтізбеге еске салу', msgTitle: 'Дайын хабарлама:',
    msg: 'Сәлеметсіз бе! Мен Қарағандыдағы {g}-сынып оқушысымын. Маған «{i}» бағыты қызық. Сіздерге ашық есік күніне, экскурсияға немесе сынақ сабаққа келуге бола ма? Күнін айтып жібересіз бе. Рахмет!',
    copy: 'Хабарламаны көшіру', remove: 'Өшіру', markDone: 'Мен бұл қадамды жасадым',
    badges: 'Марапаттар', bFirst: 'Тест өтті', bPlan: 'Жоспар бар', bAction: 'Алғашқы қадам', bFav: 'Зерттеуші', bWeigh: 'Ойшыл', bTriple: '3 қадам',
    doneTitle: 'Жарайсың! Сен нақты қадам жасадың 🎉', helped: 'Қалу немесе кету түсініктірек болды ма?',
    yes: 'Иә', partly: 'Аздап', no: 'Жоқ', thanks: 'Рахмет! Жауап анонимді сақталды.',
    weighTitle: 'Шешімді салмақта', weighSub: 'Қалу және кету себептеріңді жаз. Маңыздылығын 1-ден 3-ке дейін қой. Мұны тек сен көресің.',
    stayCol: '🏡 Қалу', leaveCol: '✈️ Кету', placeholder: 'Өз себебің, мысалы: отбасым жақын',
    imp: 'Маңыздылығы', scaleStay: 'Қазір басым: қалу', scaleLeave: 'Қазір басым: кету', scaleEven: 'Әзірге тең',
    weighHint: 'Ақпарат жетпей ме? «Орындар» бөлімінен орын тауып, адамдардан өзің сұра.',
    ideas: 'Жиі кездесетін себептер (саған қатысты болса, бас):',
    ideasStay: ['Отбасы мен достар жақын', 'Пәтерге ақша төлеудің қажеті жоқ', 'Керекті мамандық осында бар', 'Өз өңірімде жұмыс істегім келеді'],
    ideasLeave: ['Керекті мамандық мұнда жоқ', 'Үлкен қала тәжірибесі керек', 'Шетелде оқығым келеді', 'Басқа қалада грант алдым'],
    dark: 'Тақырып'
  }
};

// ================= 1б. АНОНИМНЫЙ ОТЗЫВ → GOOGLE ФОРМА =================
// После каждого теста можно отправить отзыв. Он уходит в Google Форму команды,
// а ответы собираются в Google Таблицу — это измерение нашей метрики.
// Отправляем ТОЛЬКО ответы на вопросы отзыва ниже (FB_QUESTIONS).
// Никаких имён, телефонов, школы. entry.* — номера вопросов в форме.
const FEEDBACK = {
  url: 'https://docs.google.com/forms/d/e/1FAIpQLSecX3PyJFa8f-3JU8mMyJa-4KmgbEiSXPAoVcarYaqPI-rVuA/formResponse',
  // номера вопросов формы (entry.XXX), считаны из опубликованной формы
  entry: { easy: '1392515141', learned: '930713318', step: '2026532981', future: '1252286534', recommend: '593948547', improve: '572853980' }
};
// Вопросы отзыва. Значение v отправляется в форму и должно ТОЧНО совпадать с вариантом в Google Форме.
// Вопрос step — главная метрика: сколько человек собираются сделать реальный шаг.
const FB_QUESTIONS = [
  { key: 'easy', q: { ru: 'Насколько легко было пройти тест?', kz: 'Тестті өту қаншалықты оңай болды?' }, options: [
    { v: 'Всё понятно', kz: 'Бәрі түсінікті' }, { v: 'Были трудные места', kz: 'Қиын жерлері болды' }, { v: 'Много непонятного', kz: 'Түсініксіз көп' } ] },
  { key: 'learned', q: { ru: 'Узнал(а) ли ты о возможностях в Караганде, о которых раньше не знал(а)?', kz: 'Бұрын білмеген Қарағандыдағы мүмкіндіктер туралы білдің бе?' }, options: [
    { v: 'Да, несколько', kz: 'Иә, бірнешеуін' }, { v: 'Одну-две', kz: 'Бір-екеуін' }, { v: 'Нет, всё знал(а)', kz: 'Жоқ, бәрін білетінмін' } ] },
  { key: 'step', q: { ru: 'Сделаешь ли ты предложенный шаг в ближайший месяц?', kz: 'Ұсынылған қадамды жақын бір айда жасайсың ба?' }, options: [
    { v: 'Да, уже запланировал(а)', kz: 'Иә, жоспарлап қойдым' }, { v: 'Возможно', kz: 'Мүмкін' }, { v: 'Нет', kz: 'Жоқ' } ] },
  { key: 'future', q: { ru: 'Что ты думаешь сейчас о будущем в Караганде?', kz: 'Қазір Қарағандыдағы болашағың туралы не ойлайсың?' }, options: [
    { v: 'Хочу остаться', kz: 'Қалғым келеді' }, { v: 'Уеду учиться и вернусь', kz: 'Оқуға кетіп, ораламын' }, { v: 'Уеду насовсем', kz: 'Біржола кетемін' }, { v: 'Пока не знаю', kz: 'Әлі білмеймін' } ] },
  { key: 'recommend', q: { ru: 'Порекомендуешь ли Orda другу? (1 — нет, 5 — точно да)', kz: 'Orda-ны досыңа ұсынасың ба? (1 — жоқ, 5 — міндетті түрде)' }, options: [
    { v: '1', kz: '1' }, { v: '2', kz: '2' }, { v: '3', kz: '3' }, { v: '4', kz: '4' }, { v: '5', kz: '5' } ] },
  // «Что улучшить?» в форме — выбор «ничего» или «Другое» со своим текстом (необязательно)
  { key: 'improve', text: true, q: { ru: 'Что улучшить? (необязательно)', kz: 'Нені жақсарту керек? (міндетті емес)' } }
];

// ================= 2. СОСТОЯНИЕ И ХРАНИЛИЩЕ =================
// load/save — короткие функции для работы с памятью телефона
function load(key, def) { try { return JSON.parse(localStorage.getItem('orda_' + key)) || def; } catch (e) { return def; } }
function save(key, val) { localStorage.setItem('orda_' + key, JSON.stringify(val)); }

var lang = load('lang', 'kz');           // язык
var theme = load('theme', 'light');      // тема
var answers = {};                        // ответы текущего теста
var qIndex = 0;                          // номер вопроса
var quizId = 'main';                     // какой тест идёт: main / kz / world
var screen = 'home';                     // текущий экран
var lastScreen = '';                     // предыдущий экран (для анимации)
var filter = { q: '', tag: 'all' };      // фильтр каталога
var app = document.getElementById('app');

function t(key) { return T[lang][key]; }
function L(obj) { return obj[lang] || obj.ru; }
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function orgById(id) { return ORGS.filter(function (o) { return o.id === id; })[0]; }

// Анонимные счётчики: только количество событий, без ответов и без личных данных
function track(ev) { var s = load('stats', {}); s[ev] = (s[ev] || 0) + 1; save('stats', s); }

// Всплывающее сообщение внизу экрана
function toast(text) {
  var d = document.createElement('div'); d.className = 'toast'; d.textContent = text;
  document.body.appendChild(d); setTimeout(function () { d.remove(); }, 1800);
}

// ================= 3. ГЛАВНАЯ ФУНКЦИЯ ОТРИСОВКИ =================
function go(s) { screen = s; render(); window.scrollTo(0, 0); }

function render() {
  document.body.className = theme === 'dark' ? 'dark' : '';
  document.documentElement.lang = lang === 'kz' ? 'kk' : 'ru';
  // анимация появления — только при переходе на другой экран
  var html = topBar() + '<div class="' + (screen !== lastScreen ? 'fade' : '') + '">';
  lastScreen = screen;
  if (screen === 'home')    html += homeScreen();
  if (screen === 'quiz')    html += quizScreen();
  if (screen === 'result')  html += resultScreen();
  if (screen === 'explore') html += exploreScreen();
  if (screen === 'plan')    html += planScreen();
  if (screen === 'weigh')   html += weighScreen();
  if (screen === 'info')    html += infoScreen();
  if (screen === 'stats')   html += analyticsScreen();
  if (screen === 'resKz')   html += resKzScreen();
  if (screen === 'resWorld') html += resWorldScreen();
  if (screen === 'done')    html += doneScreen();
  html += '</div>';
  app.innerHTML = html;
  renderTabs();
}

function topBar() {
  return '<div class="top"><div class="logo"><i></i>Orda</div><div class="tools">' +
    '<button class="pill ' + (lang === 'kz' ? 'on' : '') + '" onclick="setLang(\'kz\')">ҚАЗ</button>' +
    '<button class="pill ' + (lang === 'ru' ? 'on' : '') + '" onclick="setLang(\'ru\')">РУС</button>' +
    '<button class="pill" aria-label="' + t('dark') + '" onclick="toggleTheme()">' + (theme === 'dark' ? '☀️' : '🌙') + '</button>' +
    '</div></div>';
}
function setLang(l) { lang = l; save('lang', l); render(); }
function toggleTheme() { theme = theme === 'dark' ? 'light' : 'dark'; save('theme', theme); render(); }

// Нижнее меню (не показываем во время теста)
function renderTabs() {
  var nav = document.getElementById('tabs');
  if (screen === 'quiz') { nav.style.display = 'none'; return; }
  nav.style.display = '';
  var items = [['home', '🏠'], ['stats', '📊'], ['explore', '🧭'], ['info', '📰'], ['plan', '✅'], ['weigh', '⚖️']];
  var active = { result: 'home', resKz: 'home', resWorld: 'home', done: 'plan' }[screen] || screen;
  nav.innerHTML = '<div class="in">' + items.map(function (it) {
    return '<button class="' + (active === it[0] ? 'on' : '') + '" onclick="go(\'' + it[0] + '\')"><span>' + it[1] + '</span>' + T[lang].tabs[it[0]] + '</button>';
  }).join('') + '</div>';
}

// ================= 4. ГЛАВНАЯ =================
function homeScreen() {
  var steps = load('steps', []);
  var done = steps.filter(function (s) { return s.done; }).length;
  var last = load('answers', null);
  return '<div class="hero"><span class="badge">📍 ' + t('badge') + '</span>' +
    '<h1>' + t('title') + '</h1>' +
    '<p>' + t('tagline') + '</p>' +
    '<button class="btn light" onclick="startQuiz()">' + (last ? t('again') : t('start')) + ' →</button>' +
    '<div class="sun"></div></div>' +
    (last ? '<button class="btn soft" onclick="answers=load(\'answers\',{});go(\'result\')">📊 ' + t('seeResult') + '</button>' : '') +
    '<div class="grid2">' +
      '<div class="tile" onclick="go(\'explore\')"><span class="ic">🧭</span><b>' + ORGS.length + '</b><span class="small">' + t('orgsCount') + '</span></div>' +
      '<div class="tile" onclick="go(\'plan\')"><span class="ic">✅</span><b>' + done + ' / ' + steps.length + '</b><span class="small">' + t('doneCount') + '</span></div>' +
    '</div>' +
    '<h3>' + t('testsH') + '</h3>' +
    testCard('kz', '🇰🇿', t('testKz'), t('testKzSub')) +
    testCard('world', '🌍', t('testWorld'), t('testWorldSub')) +
    '<h3>' + t('latest') + '</h3>' + NEWS.slice(0, 2).map(newsCard).join('') +
    '<button class="btn soft" onclick="go(\'info\')">📰 ' + t('allNews') + ' →</button>' +
    '<div class="card"><h3>' + t('how') + '</h3>' +
      ['how1', 'how2', 'how3', 'how4'].map(function (k, i) { return '<p>' + ['1️⃣', '2️⃣', '3️⃣', '4️⃣'][i] + ' ' + t(k) + '</p>'; }).join('') +
    '</div>' +
    '<p class="small center">🔒 ' + t('privacy') + '</p>';
}

// ================= 5. ТЕСТЫ =================
// Карточка теста на главной
function testCard(id, em, title, sub) {
  return '<div class="tile testcard" onclick="startQuiz(\'' + id + '\')"><span class="ic">' + em + '</span><div><b>' + title + '</b><span class="small">' + sub + '</span></div><span>→</span></div>';
}
// id: 'main' (остаться/уехать), 'kz' (вузы Казахстана), 'world' (учёба в мире)
function startQuiz(id) {
  quizId = typeof id === 'string' ? id : 'main';
  answers = {}; qIndex = 0; fb = {};
  track(quizId === 'main' ? 'started' : 'started_' + quizId);
  go('quiz');
}
function questions() { return QUIZZES[quizId]; }

function quizScreen() {
  var q = questions()[qIndex];
  var chosen = [].concat(answers[q.id] || []);
  var html = '<p class="small">' + t('q') + ' ' + (qIndex + 1) + ' ' + t('of') + ' ' + questions().length + (q.multi ? ' · ' + t('pick2') : '') + '</p>' +
    '<div class="progress"><div style="width:' + Math.round((qIndex + 1) / questions().length * 100) + '%"></div></div>' +
    '<h2>' + L(q.q) + '</h2>';
  q.options.forEach(function (opt) {
    var on = chosen.indexOf(opt.v) !== -1 ? ' on' : '';
    html += '<button class="opt' + on + '" onclick="choose(\'' + q.id + '\',\'' + opt.v + '\')"><span class="em">' + (opt.em || '•') + '</span>' + L(opt.t) + '</button>';
  });
  html += '<div class="row"><button class="btn soft" onclick="prevQ()">← ' + t('back') + '</button>';
  if (q.multi) html += '<button class="btn" ' + (chosen.length ? '' : 'disabled') + ' onclick="nextQ()">' + t('next') + ' →</button>';
  return html + '</div>';
}

function choose(qid, v) {
  var q = questions()[qIndex];
  if (q.multi) {
    var arr = [].concat(answers[qid] || []);
    var i = arr.indexOf(v);
    if (i !== -1) arr.splice(i, 1);                 // убрать, если уже выбран
    else if (arr.length < q.multi) arr.push(v);     // добавить, если есть место
    answers[qid] = arr; render();
  } else {
    answers[qid] = v;
    render();
    setTimeout(nextQ, 150); // маленькая пауза, чтобы было видно выбор
  }
}
function prevQ() { if (qIndex === 0) go('home'); else { qIndex--; render(); } }
function nextQ() {
  qIndex++;
  if (qIndex >= questions().length) {
    if (quizId === 'main') { track('finished'); save('answers', answers); go('result'); }
    else { track('finished_' + quizId); go(quizId === 'kz' ? 'resKz' : 'resWorld'); }
  }
  else render();
}

// ================= 6. РЕЗУЛЬТАТ =================
function resultScreen() {
  var r = calcResult(answers);
  var P = T[lang].paths;
  var html = '<h1>' + t('resultTitle') + '</h1>' +
    '<div class="verdict ' + r.path + '"><h2>' + P[r.path].h + '</h2><p>' + P[r.path].p + '</p></div>' +
    '<div class="card paths">' + ['stay', 'ret', 'leave'].map(function (k) {
      return '<div class="pbar"><div class="lbl"><span>' + P[k].n + '</span><b>' + r.percent[k] + '%</b></div>' +
        '<div class="track"><div class="fill" style="width:' + r.percent[k] + '%;background:var(--' + k + ')"></div></div></div>';
    }).join('') + '<p class="small">' + t('pctNote') + '</p></div>';
  if (r.noExperience) html += '<p class="warnbox">💡 ' + t('noExp') + '</p>';
  html += todoBlock(QUIZZES.main, answers);
  html += '<h3>' + t('pickOne') + '</h3>';
  r.orgs.forEach(function (org) { html += orgCard(org, true); });
  html += feedbackBlock('main', T.ru.paths[r.path].n);
  html += '<button class="btn ghost" onclick="shareResult(\'' + r.path + '\')">📤 ' + t('share') + '</button>' +
    '<button class="btn soft" onclick="startQuiz()">↻ ' + t('again') + '</button>';
  return html;
}

// Поделиться: только путь и ссылка, без личных данных
function shareResult(path) {
  var text = t('shareText') + T[lang].paths[path].n + '. ';
  var url = location.origin + location.pathname;
  if (navigator.share) navigator.share({ title: 'Orda', text: text, url: url }).catch(function () {});
  else copyText(text + url);
}
function copyText(s) {
  var ta = document.createElement('textarea'); ta.value = s; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); toast(t('copied')); } catch (e) {}
  ta.remove();
}

// ================= 6б. РЕЗУЛЬТАТЫ ТЕСТОВ «КАЗАХСТАН» И «МИР» =================
function uniCard(u) {
  if (u.local) return orgCard(orgById(u.id), true); // вуз Караганды — обычная карточка с шагом
  return '<div class="card org"><div class="head"><div class="av">' + u.icon + '</div><div style="flex:1">' +
    '<h3>' + esc(L(u.name)) + '</h3><div class="tags"><span class="tag type">📍 ' + L(CITIES[u.city]) + '</span>' +
    u.tags.slice(0, 3).map(function (k) { return '<span class="tag">' + TAGS[k].em + ' ' + L(TAGS[k]) + '</span>'; }).join('') + '</div></div></div>' +
    '<p>✔ ' + esc(L(u.fact)) + '</p>' +
    '<p class="small">🌐 ' + esc(u.site) + ' · 🔗 <a href="' + esc(u.source) + '" target="_blank" rel="noopener">' + t('source') + '</a></p></div>';
}
function abroadCard(p) {
  return '<div class="card org"><div class="head"><div class="av">' + p.icon + '</div><div style="flex:1"><h3>' + esc(L(p.name)) + '</h3>' +
    '<div class="tags"><span class="tag type">' + (p.money === 'full' ? t('fullSch') : t('freeTuition')) + '</span></div></div></div>' +
    '<p>' + esc(L(p.what)) + '</p><div class="action">📅 ' + esc(L(p.when)) + '</div>' +
    '<p class="small">🔗 <a href="' + esc(p.source) + '" target="_blank" rel="noopener">' + t('source') + '</a> · ' + t('checked') + ' 14.12.2026</p></div>';
}
// ---------- Блок отзыва ----------
var fb = {};  // ответы отзыва: { clear, step, rating, test, result }
function feedbackBlock(test, result) {
  if (!FEEDBACK.entry.step) return ''; // форма ещё не настроена — блок не показываем
  fb.test = test; fb.result = result;
  if (fb.sent === test + result) return '<div class="card center"><p>' + t('fbSent') + '</p></div>';
  var ready = FB_QUESTIONS.every(function (q) { return q.text || fb[q.key]; }); // текст — необязательный
  return '<div class="card" id="fbbox"><h3>' + t('fbH') + '</h3>' + FB_QUESTIONS.map(function (q) {
    var head = '<p class="small"><b>' + L(q.q) + '</b></p>';
    if (q.text) return head + '<textarea id="fbtext" rows="2" maxlength="300" oninput="fb.improve=this.value">' + esc(fb.improve || '') + '</textarea>';
    return head + '<div class="tags">' + q.options.map(function (o, i) {
      var label = lang === 'kz' ? o.kz : o.v;
      return '<button class="chip ' + (fb[q.key] === o.v ? 'on' : '') + '" onclick="fbSet(\'' + q.key + '\',' + i + ')">' + esc(label) + '</button>';
    }).join('') + '</div>';
  }).join('') +
    '<button class="btn" ' + (ready ? '' : 'disabled') + ' onclick="fbSend()">📨 ' + t('fbSend') + '</button>' +
    '<p class="small">' + t('fbNote') + '</p></div>';
}
function fbSet(key, i) {
  var q = FB_QUESTIONS.filter(function (x) { return x.key === key; })[0];
  fb[key] = q.options[i].v; var y = window.scrollY; render(); window.scrollTo(0, y); }

// Отправка в Google Форму. mode 'no-cors' — ответ формы мы не читаем, только отправляем.
function fbPost(item) {
  var body = new URLSearchParams();
  Object.keys(FEEDBACK.entry).forEach(function (k) {
    if (k === 'improve') return;
    if (FEEDBACK.entry[k] && item[k]) body.append('entry.' + FEEDBACK.entry[k], item[k]);
  });
  // «Что улучшить?»: пусто → вариант «ничего», иначе вариант «Другое» с текстом
  var id = 'entry.' + FEEDBACK.entry.improve;
  if (item.improve && item.improve.trim()) { body.append(id, '__other_option__'); body.append(id + '.other_option_response', item.improve.trim()); }
  else body.append(id, 'ничего');
  return fetch(FEEDBACK.url, { method: 'POST', mode: 'no-cors', body: body });
}
function fbSend() {
  var item = {};
  Object.keys(FEEDBACK.entry).forEach(function (k) { item[k] = fb[k] || ''; });
  track('feedback_' + fb.test);
  fbPost(item).then(function () { toast(t('fbSent')); }).catch(function () {
    var q = load('fbqueue', []); q.push(item); save('fbqueue', q); toast(t('fbOffline')); // нет сети — отправим потом
  });
  fb = { sent: fb.test + fb.result, test: fb.test, result: fb.result };
  var y = window.scrollY; render(); window.scrollTo(0, y);
}
// При запуске пробуем отправить отзывы, которые не ушли из-за интернета
function fbFlush() {
  var q = load('fbqueue', []); if (!q.length || !navigator.onLine) return;
  save('fbqueue', []);
  q.forEach(function (item) { fbPost(item).catch(function () { var r = load('fbqueue', []); r.push(item); save('fbqueue', r); }); });
}

// Чек-лист подготовки из ответов «нет / не знаю» (см. collectTodos в quiz.js)
function todoBlock(qs, a) {
  var todos = collectTodos(qs, a);
  return '<div class="card"><h3>' + t('todoH') + '</h3>' + (todos.length
    ? '<ol>' + todos.map(function (x) { return '<li>' + esc(L(x)) + '</li>'; }).join('') + '</ol>'
    : '<p>' + t('todoNone') + '</p>') + '</div>';
}
function localStepBlock(ids) {
  return '<h3>📍 ' + t('localStep') + '</h3><p class="small">' + t('localStepSub') + '</p>' +
    ids.map(function (id) { return orgCard(orgById(id), true); }).join('');
}
function resKzScreen() {
  var list = calcKz(answers);
  return '<h1>🇰🇿 ' + t('resKzTitle') + '</h1><p class="small">' + t('resKzSub') + '</p>' +
    list.map(uniCard).join('') +
    todoBlock(QUIZ_KZ, answers) +
    localStepBlock(['kartu']) +
    feedbackBlock('kz', list.map(function (u) { return u.id; }).join(', ')) +
    '<button class="btn soft" onclick="startQuiz(\'kz\')">↻ ' + t('again') + '</button>';
}
function resWorldScreen() {
  var list = calcWorld(answers);
  return '<h1>🌍 ' + t('resWorldTitle') + '</h1><p class="small">' + t('resWorldSub') + '</p>' +
    list.map(abroadCard).join('') +
    todoBlock(QUIZ_WORLD, answers) +
    localStepBlock(['yrc']) +
    feedbackBlock('world', list.map(function (p) { return p.id; }).join(', ')) +
    '<button class="btn soft" onclick="startQuiz(\'world\')">↻ ' + t('again') + '</button>';
}

// ================= 7. КАРТОЧКА ОРГАНИЗАЦИИ =================
function orgCard(org, showAdd) {
  var favs = load('fav', []);
  var inPlan = load('steps', []).some(function (s) { return s.org === org.id; });
  var isFav = favs.indexOf(org.id) !== -1;
  return '<div class="card org"><div class="head"><div class="av">' + org.icon + '</div><div style="flex:1">' +
    '<h3>' + esc(L(org.name)) + '</h3>' +
    '<div class="tags"><span class="tag type">' + TYPES[org.path].em + ' ' + L(TYPES[org.path]) + '</span>' +
      org.tags.slice(0, 3).map(function (k) { return '<span class="tag">' + TAGS[k].em + ' ' + L(TAGS[k]) + '</span>'; }).join('') + '</div>' +
    '</div><button class="star ' + (isFav ? 'on' : '') + '" onclick="toggleFav(\'' + org.id + '\')" aria-label="fav">' + (isFav ? '★' : '☆') + '</button></div>' +
    '<p>' + esc(L(org.what)) + '</p>' +
    '<div class="action">👉 ' + esc(L(org.action)) + '</div>' +
    '<details><summary>' + t('more') + '</summary>' +
      '<p class="small"><b>' + t('ask') + '</b></p><ol class="small">' + L(org.ask).map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ol>' +
      '<p class="small">📞 ' + t('contact') + ': ' + esc(org.contact) + '</p>' +
      '<p class="small">🔗 ' + t('source') + ': <a href="' + esc(org.source) + '" target="_blank" rel="noopener">' + t('checked') + ' ' + org.checked + '</a></p>' +
      (org.note ? '<p class="note">⚠ ' + esc(L(org.note)) + '</p>' : '') +
    '</details>' +
    (showAdd ? '<button class="btn sm ' + (inPlan ? 'ok' : '') + '" onclick="addStep(\'' + org.id + '\')">' + (inPlan ? t('added') : t('add')) + '</button>' : '') +
    '</div>';
}

function toggleFav(id) {
  var f = load('fav', []); var i = f.indexOf(id);
  if (i === -1) f.push(id); else f.splice(i, 1);
  save('fav', f); render();
}

// ================= 8. КАТАЛОГ «МЕСТА» =================
function filteredOrgs() {
  var favs = load('fav', []);
  var q = filter.q.toLowerCase();
  var f = filter.tag;
  return ORGS.filter(function (o) {
    if (f === 'fav' && favs.indexOf(o.id) === -1) return false;
    if (f.indexOf('type:') === 0 && o.path !== f.slice(5)) return false;
    if (f.indexOf('tag:') === 0 && o.tags.indexOf(f.slice(4)) === -1) return false;
    if (!q) return true;
    // ищем по названию, описанию и действию на обоих языках
    return (o.name.ru + o.name.kz + o.what.ru + o.what.kz + o.action.ru + o.action.kz).toLowerCase().indexOf(q) !== -1;
  });
}
function listHtml() {
  var list = filteredOrgs();
  return list.length ? list.map(function (o) { return orgCard(o, true); }).join('') : '<p class="center muted">' + t('nothing') + '</p>';
}
function exploreScreen() {
  var chips = [['all', t('all')], ['fav', t('fav')]]
    .concat(Object.keys(TYPES).map(function (k) { return ['type:' + k, TYPES[k].em + ' ' + L(TYPES[k])]; }))
    .concat(Object.keys(TAGS).map(function (k) { return ['tag:' + k, TAGS[k].em + ' ' + L(TAGS[k])]; }));
  return '<h1>' + t('exploreTitle') + '</h1><p class="small">' + t('exploreSub') + '</p>' +
    '<input class="search" placeholder="' + t('search') + '" value="' + esc(filter.q) + '" oninput="filter.q=this.value;refreshList()">' +
    '<div class="chips">' + chips.map(function (c) {
      return '<button class="chip ' + (filter.tag === c[0] ? 'on' : '') + '" onclick="filter.tag=\'' + c[0] + '\';render()">' + c[1] + '</button>';
    }).join('') + '</div>' +
    '<div id="list">' + listHtml() + '</div>';
}
// При вводе в поиск перерисовываем только список, чтобы не пропадала клавиатура
function refreshList() { document.getElementById('list').innerHTML = listHtml(); }

// ================= 9. ПЛАН =================
// Шаг плана: { org: 'kartu', date: '2026-12-20', done: false }. Не больше 3 шагов.
function addStep(id) {
  var steps = load('steps', []);
  if (steps.some(function (s) { return s.org === id; })) { go('plan'); return; }
  if (steps.length >= 3) { toast(t('full')); return; }
  steps.push({ org: id, date: '', done: false });
  save('steps', steps); track('planned'); toast(t('saved'));
  render();
}

function planScreen() {
  var steps = load('steps', []);
  var html = '<h1>' + t('planTitle') + '</h1>';
  if (!steps.length) html += '<div class="card center"><p style="font-size:2.5rem;margin:0">🗺</p><p>' + t('planEmpty') + '</p>' +
    '<button class="btn" onclick="startQuiz()">' + t('start') + '</button><button class="btn ghost" onclick="go(\'explore\')">🧭 ' + t('tabs').explore + '</button></div>';
  var a = load('answers', {});
  var interest = [].concat(a.interest || [])[0];
  steps.forEach(function (s, i) {
    var org = orgById(s.org); if (!org) return;
    var msg = t('msg').replace('{g}', a.grade || '…').replace('{i}', interest ? L(TAGS[interest]) : '…');
    html += '<div class="card"><div class="step">' +
      '<button class="check ' + (s.done ? 'on' : '') + '" onclick="toggleDone(' + i + ')">' + (s.done ? '✓' : '') + '</button>' +
      '<div style="flex:1;min-width:0"><h3 class="' + (s.done ? 'done-text' : '') + '" style="margin:2px 0 4px">' + org.icon + ' ' + esc(L(org.name)) + '</h3>' +
      '<div class="action">👉 ' + esc(L(org.action)) + '</div>' +
      '<label>' + t('when') + '<input type="date" value="' + esc(s.date) + '" onchange="setDate(' + i + ',this.value)"></label>' +
      (s.date ? '<button class="btn sm soft" onclick="calendar(' + i + ')">' + t('remind') + '</button>' : '') +
      '<details><summary>' + t('ask') + '</summary><ol class="small">' + L(org.ask).map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ol>' +
        '<p class="small">📞 ' + esc(org.contact) + '</p>' +
        '<p class="small"><b>' + t('msgTitle') + '</b></p><p class="small">' + esc(msg) + '</p>' +
        '<button class="btn sm soft" onclick="copyMsg(' + i + ')">📋 ' + t('copy') + '</button></details>' +
      // кнопки друг под другом, чтобы не вылезали за край на узком экране
      (s.done ? '' : '<button class="btn sm ok" onclick="toggleDone(' + i + ')">✓ ' + t('markDone') + '</button>') +
      '<button class="btn sm soft" onclick="removeStep(' + i + ')">' + t('remove') + '</button>' +
      '</div></div></div>';
  });
  html += '<h3>🏆 ' + t('badges') + '</h3>' + badgesHtml();
  return html;
}

function copyMsg(i) {
  var a = load('answers', {}); var interest = [].concat(a.interest || [])[0];
  copyText(t('msg').replace('{g}', a.grade || '…').replace('{i}', interest ? L(TAGS[interest]) : '…'));
}
function setDate(i, v) { var s = load('steps', []); s[i].date = v; save('steps', s); render(); }
function removeStep(i) { var s = load('steps', []); s.splice(i, 1); save('steps', s); render(); }
function toggleDone(i) {
  var s = load('steps', []); s[i].done = !s[i].done; save('steps', s);
  if (s[i].done) { track('done'); go('done'); } else render();
}

// Напоминание: создаём файл календаря .ics прямо в телефоне (без интернета)
function calendar(i) {
  var s = load('steps', [])[i]; var org = orgById(s.org);
  var d = s.date.replace(/-/g, '');
  var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Orda//KZ', 'BEGIN:VEVENT',
    'UID:' + d + '-' + org.id + '@orda', 'DTSTAMP:' + d + 'T090000Z',
    'DTSTART;VALUE=DATE:' + d, 'SUMMARY:Orda: ' + L(org.name), 'DESCRIPTION:' + L(org.action), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = 'orda-' + org.id + '.ics'; a.click();
}

// Награды считаются из того, что уже есть в памяти телефона
function badgesHtml() {
  var steps = load('steps', []);
  var done = steps.filter(function (s) { return s.done; }).length;
  var w = load('weigh', { stay: [], leave: [] });
  var list = [
    ['🧩', t('bFirst'), !!load('answers', null)],
    ['🗺', t('bPlan'), steps.length > 0],
    ['🚶', t('bAction'), done > 0],
    ['⭐', t('bFav'), load('fav', []).length >= 3],
    ['🧠', t('bWeigh'), w.stay.length + w.leave.length >= 4],
    ['🏅', t('bTriple'), done >= 3]
  ];
  return '<div class="badges">' + list.map(function (b) {
    return '<div class="bdg ' + (b[2] ? 'on' : '') + '"><span>' + b[0] + '</span>' + b[1] + '</div>';
  }).join('') + '</div>';
}

function doneScreen() {
  return '<div class="card center"><p style="font-size:3rem;margin:0">🎉</p><h2>' + t('doneTitle') + '</h2>' +
    '<p>' + t('helped') + '</p><div id="fb" class="row">' +
    ['yes', 'partly', 'no'].map(function (v) { return '<button class="btn soft" onclick="feedback(\'' + v + '\')">' + t(v) + '</button>'; }).join('') +
    '</div></div><button class="btn" onclick="go(\'plan\')">✅ ' + t('tabs').plan + '</button>' +
    '<h3>🏆 ' + t('badges') + '</h3>' + badgesHtml();
}
function feedback(v) { track('helped_' + v); document.getElementById('fb').innerHTML = '<p>' + t('thanks') + '</p>'; }

// ================= 10. ВЗВЕСИТЬ РЕШЕНИЕ =================
// Пользователь пишет свои причины. Хранится: { stay: [{t:'текст', w:2}], leave: [...] }
function weighScreen() {
  var w = load('weigh', { stay: [], leave: [] });
  var sum = function (arr) { return arr.reduce(function (a, b) { return a + b.w; }, 0); };
  var s = sum(w.stay), l = sum(w.leave);
  var pct = s + l ? Math.round(s / (s + l) * 100) : 50;
  var verdict = s === l ? t('scaleEven') : (s > l ? t('scaleStay') : t('scaleLeave'));
  function col(side, title, ideas) {
    return '<div class="wcol"><h3>' + title + ' · ' + sum(w[side]) + '</h3>' +
      w[side].map(function (it, i) {
        return '<div class="witem"><span>' + esc(it.t) + ' <b>' + '●'.repeat(it.w) + '</b></span><button onclick="delItem(\'' + side + '\',' + i + ')">✕</button></div>';
      }).join('') +
      '<p class="small">' + t('ideas') + '</p><div class="tags">' + ideas.map(function (x, i) {
        return '<button class="tag" onclick="addIdea(\'' + side + '\',' + i + ')">+ ' + esc(x) + '</button>';
      }).join('') + '</div></div>';
  }
  return '<h1>' + t('weighTitle') + '</h1><p class="small">' + t('weighSub') + '</p>' +
    '<div class="card"><b>' + verdict + '</b><div class="scale"><div style="width:' + pct + '%"></div></div>' +
    '<div class="row small"><span>🏡 ' + pct + '%</span><span style="text-align:right">✈️ ' + (100 - pct) + '%</span></div></div>' +
    '<div class="card"><input id="witem" maxlength="60" placeholder="' + t('placeholder') + '">' +
      '<label>' + t('imp') + ': <select id="wimp"><option>1</option><option selected>2</option><option>3</option></select></label>' +
      '<div class="row"><button class="btn sm" style="background:var(--stay)" onclick="addFromInput(\'stay\')">+ ' + t('stayCol') + '</button>' +
      '<button class="btn sm" style="background:var(--leave)" onclick="addFromInput(\'leave\')">+ ' + t('leaveCol') + '</button></div></div>' +
    '<div class="weigh">' + col('stay', t('stayCol'), T[lang].ideasStay) + col('leave', t('leaveCol'), T[lang].ideasLeave) + '</div>' +
    '<p class="warnbox">💡 ' + t('weighHint') + '</p>';
}
function addItem(side, text, weight) {
  if (!text) return;
  var w = load('weigh', { stay: [], leave: [] });
  w[side].push({ t: text.slice(0, 60), w: weight }); save('weigh', w); render();
}
function addIdea(side, i) { addItem(side, T[lang][side === 'stay' ? 'ideasStay' : 'ideasLeave'][i], 2); }
function addFromInput(side) {
  addItem(side, document.getElementById('witem').value.trim(), +document.getElementById('wimp').value);
}
function delItem(side, i) { var w = load('weigh', { stay: [], leave: [] }); w[side].splice(i, 1); save('weigh', w); render(); }

// ================= 10б. НОВОСТИ И ПОЛЕЗНОЕ =================
// Данные берутся из data.js: NEWS, RIGHTS, LINKS
function fmtDate(d) { var p = d.split('-'); return p[2] + '.' + p[1] + '.' + p[0]; }
function newsCard(n) {
  return '<a class="card news" href="' + esc(n.url) + '" target="_blank" rel="noopener">' +
    '<span class="small">' + fmtDate(n.date) + ' · ' + esc(n.src) + '</span>' +
    '<h3>' + esc(L(n.t)) + '</h3><p>' + esc(L(n.s)) + '</p><span class="small link">' + t('readMore') + ' ↗</span></a>';
}
function infoScreen() {
  return '<h1>' + t('infoTitle') + '</h1><p class="small">' + t('infoSub') + fmtDate(NEWS_CHECKED) + '</p>' +
    '<h3>' + t('rightsH') + '</h3><div class="card">' + RIGHTS.items.map(function (r) {
      return '<div class="right"><b class="age">' + r.age + '</b><span>' + esc(L(r)) + '</span></div>';
    }).join('') + '<p class="small">🔗 <a href="' + RIGHTS.url + '" target="_blank" rel="noopener">' + t('rightsSrc') + '</a></p></div>' +
    '<h3>' + t('newsH') + '</h3>' + NEWS.map(newsCard).join('') +
    '<h3>' + t('linksH') + '</h3><div class="card">' + LINKS.map(function (l) {
      return '<p><a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + l.em + ' ' + esc(L(l)) + ' ↗</a></p>';
    }).join('') + '</div>';
}

// ================= 10в. АНАЛИТИКА =================
// Данные: KPI, SECTOR_PAY, DEMAND, SCARCE, NEW_SPEC, FACTS, SOURCES из data.js
function sup(n) { return '<sup><a href="#src' + n + '" onclick="event.preventDefault();document.getElementById(\'src' + n + '\').scrollIntoView()">[' + n + ']</a></sup>'; }
function money(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₸'; }
function analyticsScreen() {
  var max = SECTOR_PAY.items[0].value;
  var regPct = Math.round(SECTOR_PAY.region.value / max * 100);
  return '<div class="anhead"><span class="badge2">● ' + t('anBadge') + '</span><h1>' + t('anTitle') + '</h1><p class="small">' + t('anSub') + '</p></div>' +
    '<div class="grid2">' + KPI.map(function (k) {
      return '<div class="tile kpi"><span class="ic">' + k.em + '</span><b>' + k.value + '</b><span>' + L(k) + '</span><span class="small">' + L(k.per) + sup(k.src) + '</span></div>';
    }).join('') + '</div>' +
    '<div class="card"><h3>' + t('payH') + sup(SECTOR_PAY.src) + '</h3>' +
      SECTOR_PAY.items.map(function (it) {
        return '<div class="pbar"><div class="lbl"><span>' + it.em + ' ' + L(it) + '</span><b>' + money(it.value) + '</b></div>' +
          '<div class="track rel"><div class="fill" style="width:' + Math.round(it.value / max * 100) + '%;background:linear-gradient(90deg,var(--brand),var(--brand2))"></div><i class="mark" style="left:' + regPct + '%"></i></div></div>';
      }).join('') +
      '<p class="small">┃ ' + L(SECTOR_PAY.region) + ': <b>' + money(SECTOR_PAY.region.value) + '</b></p><p class="small">' + t('payNote') + '</p></div>' +
    '<h3>' + t('demandH') + '</h3>' + DEMAND.map(function (d) {
      return '<div class="card org"><div class="head"><div class="av">' + d.em + '</div><div><h3>' + L(d.h) + sup(d.src) + '</h3><p class="small" style="color:var(--text)">' + L(d.p) + '</p></div></div></div>';
    }).join('') +
    '<div class="card"><h3>' + t('scarceH') + sup(SCARCE.src) + '</h3><div class="tags">' + SCARCE[lang].map(function (x) { return '<span class="tag big">' + x + '</span>'; }).join('') + '</div></div>' +
    '<div class="card"><h3>' + t('newSpecH') + sup(NEW_SPEC.src) + '</h3><div class="tags">' + NEW_SPEC[lang].map(function (x) { return '<span class="tag type big">' + x + '</span>'; }).join('') + '</div></div>' +
    '<h3>' + t('factsH') + '</h3>' + FACTS.map(function (f) { return '<div class="card"><p>' + f.em + ' ' + L(f) + sup(f.src) + '</p></div>'; }).join('') +
    '<p class="warnbox">💡 ' + t('anYou') + '</p>' +
    '<h3>' + t('srcH') + '</h3><div class="card small">' + SOURCES.map(function (x) {
      return '<p id="src' + x.n + '">[' + x.n + '] <a href="' + x.url + '" target="_blank" rel="noopener">' + L(x) + ' ↗</a></p>';
    }).join('') + '</div>';
}

// ================= 11. СКРЫТЫЙ ЭКРАН ДЛЯ КОМАНДЫ: адрес/#stats =================
function statsScreen() {
  document.getElementById('tabs').style.display = 'none';
  app.innerHTML = '<h1>Stats</h1><pre>' + esc(JSON.stringify(load('stats', {}), null, 2)) + '</pre>' +
    '<p class="small">started — начали тест, finished — дошли до совета, planned — добавили шаг, done — отметили шаг сделанным, helped_* — «стало ли понятнее». Метрика = done / finished.</p>' +
    '<button class="btn soft" onclick="localStorage.removeItem(\'orda_stats\');statsScreen()">Reset</button>' +
    '<button class="btn" onclick="location.hash=\'\';go(\'home\')">←</button>';
}

// ================= 12. ЗАПУСК =================
fbFlush();
if (location.hash === '#stats') statsScreen(); else render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
