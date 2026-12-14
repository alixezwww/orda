/*
 * ЧАСТЬ 2: ЛОГИКА (quiz.js)
 * --------------------------------------------------------------
 * Здесь вопросы анкеты и «мозг» приложения: как из ответов
 * получается совет «остаться / уехать и вернуться / уехать»
 * и какие организации из data.js показать.
 *
 * Идея простая — система баллов:
 *   у каждого варианта ответа есть баллы для трёх путей:
 *     stay  - остаться в Караганде (учиться/работать здесь)
 *     ret   - уехать учиться и вернуться с опытом
 *     leave - уехать (это тоже нормальный выбор!)
 *   Складываем баллы всех ответов. Где больше всего — тот путь и советуем.
 *
 * Никаких личных данных: мы не спрашиваем имя, телефон, школу, адрес.
 */

const QUESTIONS = [
  {
    id: 'grade',
    q: { ru: 'В каком ты классе?', kz: 'Нешінші сыныпта оқисың?' },
    options: [
      { v: '9', em: '9️⃣',  t: { ru: '9 класс',  kz: '9-сынып' },  pts: {} },
      { v: '10', em: '🔟', t: { ru: '10 класс', kz: '10-сынып' }, pts: {} },
      { v: '11', em: '🎓', t: { ru: '11 класс', kz: '11-сынып' }, pts: {} }
    ]
  },
  {
    id: 'interest',
    multi: 2, // можно выбрать до 2 вариантов
    q: { ru: 'Что тебе интересно? (до 2 вариантов)', kz: 'Саған не қызық? (2 нұсқаға дейін)' },
    options: Object.keys(TAGS).map(function (k) {
      return { v: k, em: TAGS[k].em, t: TAGS[k], pts: {} };
    })
  },
  {
    id: 'after',
    q: { ru: 'Что ты планируешь после школы?', kz: 'Мектептен кейін не істегің келеді?' },
    options: [
      { v: 'uni', em: '🏛',     t: { ru: 'Поступить в университет', kz: 'Университетке түсу' },   pts: { ret: 1, leave: 1 } },
      { v: 'college', em: '🔧', t: { ru: 'Пойти в колледж',         kz: 'Колледжге бару' },        pts: { stay: 2 } },
      { v: 'work', em: '💼',    t: { ru: 'Сразу работать',          kz: 'Бірден жұмыс істеу' },    pts: { stay: 2 } },
      { v: 'unknown', em: '🤔', t: { ru: 'Пока не знаю',            kz: 'Әлі білмеймін' },         pts: { stay: 1 } }
    ]
  },
  {
    id: 'family',
    q: { ru: 'Насколько тебе важно жить рядом с семьёй?', kz: 'Отбасыңа жақын тұру саған қаншалықты маңызды?' },
    options: [
      { v: 'high', em: '🏠', t: { ru: 'Очень важно',        kz: 'Өте маңызды' },       pts: { stay: 2 } },
      { v: 'mid', em: '⚖️',  t: { ru: 'Важно, но не всегда', kz: 'Маңызды, бірақ әрқашан емес' }, pts: { ret: 2 } },
      { v: 'low', em: '✈️',  t: { ru: 'Не очень важно',     kz: 'Онша маңызды емес' }, pts: { leave: 2 } }
    ]
  },
  {
    id: 'local',
    q: { ru: 'Можно ли в Караганде учиться тому, что тебе нравится?', kz: 'Ұнайтын нәрсеңді Қарағандыда оқуға бола ма?' },
    options: [
      { v: 'yes', em: '✅',     t: { ru: 'Да',                 kz: 'Иә' },          pts: { stay: 2 } },
      { v: 'unknown', em: '🤔', t: { ru: 'Не знаю',            kz: 'Білмеймін' },   pts: { stay: 1, ret: 1 } },
      { v: 'no', em: '❌',      t: { ru: 'Нет, такого здесь нет', kz: 'Жоқ, мұнда ондай жоқ' }, pts: { leave: 2, ret: 1 } }
    ]
  },
  {
    id: 'goal',
    q: { ru: 'Что для тебя важнее через 5 лет?', kz: '5 жылдан кейін саған не маңыздырақ?' },
    options: [
      { v: 'stable', em: '🏡',  t: { ru: 'Стабильная работа рядом с домом', kz: 'Үйге жақын тұрақты жұмыс' }, pts: { stay: 2 } },
      { v: 'exp', em: '🌍',     t: { ru: 'Опыт большого города или другой страны', kz: 'Үлкен қала немесе басқа елдің тәжірибесі' }, pts: { leave: 2, ret: 1 } },
      { v: 'project', em: '🚀', t: { ru: 'Свой проект или бизнес', kz: 'Өз жобам немесе бизнесім' }, pts: { stay: 1, ret: 1 } }
    ]
  },
  {
    id: 'money',
    q: { ru: 'Сможет ли семья помочь деньгами, если учиться в другом городе?', kz: 'Басқа қалада оқысаң, отбасың ақшамен көмектесе ала ма?' },
    options: [
      { v: 'yes', em: '✅',   t: { ru: 'Да',                 kz: 'Иә' },               pts: { leave: 1 } },
      { v: 'grant', em: '🎟', t: { ru: 'Только если будет грант', kz: 'Грант болса ғана' }, pts: { ret: 1, stay: 1 } },
      { v: 'no', em: '❌',    t: { ru: 'Скорее нет',          kz: 'Мүмкін емес' },     pts: { stay: 2 } }
    ]
  },
  {
    id: 'tried',
    q: { ru: 'Ты хоть раз был(а) на встрече, кружке или дне открытых дверей в Караганде по своей теме?',
         kz: 'Өз тақырыбың бойынша Қарағандыда кездесуге, үйірмеге немесе ашық есік күніне болып па едің?' },
    options: [
      { v: 'yes', em: '✅', t: { ru: 'Да',  kz: 'Иә' },  pts: {} },
      { v: 'no', em: '❌',  t: { ru: 'Нет', kz: 'Жоқ' }, pts: {} }
    ]
  }
];

/*
 * Считает результат по ответам.
 * answers — объект вида { grade: '10', interest: ['it','eng'], after: 'uni', ... }
 * Возвращает: { path: 'stay'|'ret'|'leave', scores: {...}, orgs: [...] }
 */
function calcResult(answers) {
  var scores = { stay: 0, ret: 0, leave: 0 };

  // 1. Складываем баллы каждого ответа
  QUESTIONS.forEach(function (q) {
    var chosen = [].concat(answers[q.id] || []); // всегда массив
    q.options.forEach(function (opt) {
      if (chosen.indexOf(opt.v) !== -1) {
        for (var key in opt.pts) scores[key] += opt.pts[key];
      }
    });
  });

  // 2. Выбираем путь с самым большим баллом (при ничьей: stay > ret > leave)
  var path = 'stay';
  if (scores.ret > scores[path]) path = 'ret';
  if (scores.leave > scores[path]) path = 'leave';

  // 3. Подбираем организации: каждой даём «рейтинг совпадения»
  var interests = [].concat(answers.interest || []);
  // для каждого пути — какие типы возможностей полезнее
  var goodTypes = {
    stay:  ['study', 'skills', 'work'],
    ret:   ['skills', 'study', 'help'],
    leave: ['help', 'skills', 'study'] // даже если уезжаешь — сначала поговори с людьми здесь
  }[path];

  var ranked = ORGS.map(function (org) {
    var match = 0;
    interests.forEach(function (t) { if (org.tags.indexOf(t) !== -1) match += 3; });
    var typeIndex = goodTypes.indexOf(org.path);
    if (typeIndex !== -1) match += 3 - typeIndex;     // 3, 2 или 1 балл
    if (answers.grade === '9' && org.id === 'polytech') match += 2; // после 9 класса колледж — реальный вариант
    if (answers.after === 'college' && org.id === 'polytech') match += 3;
    if (answers.after === 'work' && org.path === 'work') match += 2;
    return { org: org, match: match };
  });

  ranked.sort(function (a, b) { return b.match - a.match; });

  // 4. Проценты для диаграммы (сколько «веса» у каждого пути)
  var total = scores.stay + scores.ret + scores.leave || 1;
  var percent = {
    stay:  Math.round(scores.stay / total * 100),
    ret:   Math.round(scores.ret / total * 100),
    leave: Math.round(scores.leave / total * 100)
  };

  return {
    path: path,
    percent: percent,
    scores: scores,
    noExperience: answers.tried === 'no',
    orgs: ranked.slice(0, 3).map(function (r) { return r.org; }),
    match: ranked // весь список с баллами совпадения (для каталога «подходит тебе»)
  };
}

/* ================================================================
 * ТЕСТ 2: «УЧЁБА В КАЗАХСТАНЕ»
 * Подбирает вузы Казахстана (в т.ч. Караганды) из UNIS_KZ.
 * ================================================================ */
function interestOptions() {
  return Object.keys(TAGS).map(function (k) { return { v: k, em: TAGS[k].em, t: TAGS[k], pts: {} }; });
}
const QUIZ_KZ = [
  { id: 'interest', multi: 2, q: { ru: 'Какое направление тебе интересно? (до 2)', kz: 'Қай бағыт саған қызық? (2-ге дейін)' }, options: interestOptions() },
  { id: 'city', q: { ru: 'Где хочешь учиться?', kz: 'Қай жерде оқығың келеді?' }, options: [
    { v: 'krg', em: '🏠', t: { ru: 'В Караганде', kz: 'Қарағандыда' } },
    { v: 'ast', em: '🏙', t: { ru: 'В Астане', kz: 'Астанада' } },
    { v: 'ala', em: '⛰', t: { ru: 'В Алматы', kz: 'Алматыда' } },
    { v: 'any', em: '🗺', t: { ru: 'Без разницы', kz: 'Маңызды емес' } } ] },
  { id: 'rank', q: { ru: 'Насколько важен рейтинг вуза?', kz: 'ЖОО рейтингі қаншалықты маңызды?' }, options: [
    { v: 'high', em: '🏆', t: { ru: 'Очень важен', kz: 'Өте маңызды' } },
    { v: 'low', em: '🙂', t: { ru: 'Важнее направление', kz: 'Бағыт маңыздырақ' } } ] },
  { id: 'family', q: { ru: 'Готов(а) жить отдельно от семьи?', kz: 'Отбасынан бөлек тұруға дайынсың ба?' }, options: [
    { v: 'yes', em: '✅', t: { ru: 'Да', kz: 'Иә' } },
    { v: 'no', em: '🏠', t: { ru: 'Пока нет', kz: 'Әзірге жоқ' } } ] }
];

function calcKz(a) {
  var interests = [].concat(a.interest || []);
  var ranked = UNIS_KZ.map(function (u) {
    var s = 0;
    interests.forEach(function (t) { if (u.tags.indexOf(t) !== -1) s += 3; });
    if (a.city === u.city) s += 3;                       // нужный город
    if (a.family === 'no' && u.city === 'krg') s += 3;    // не готов уезжать — Караганда
    if (a.rank === 'high' && u.source && u.source.indexOf('astanatimes') !== -1) s += 1; // есть место в QS
    if (a.rank === 'high' && (u.id === 'nu' || u.id === 'satbayev')) s += 1;
    return { u: u, s: s };
  }).sort(function (x, y) { return y.s - x.s; });
  // Всегда показываем хотя бы один вариант в Караганде — для сравнения
  var top = ranked.slice(0, 3).map(function (r) { return r.u; });
  if (!top.some(function (u) { return u.local; })) {
    top.push(ranked.filter(function (r) { return r.u.local; })[0].u);
  }
  return top;
}

/* ================================================================
 * ТЕСТ 3: «УЧЁБА В МИРЕ»
 * Подбирает программы и стипендии из ABROAD.
 * ================================================================ */
const QUIZ_WORLD = [
  { id: 'lang', q: { ru: 'Готов(а) учить новый язык страны (корейский, турецкий, немецкий…)?', kz: 'Елдің жаңа тілін (корей, түрік, неміс…) үйренуге дайынсың ба?' }, options: [
    { v: 'local', em: '🗣', t: { ru: 'Да, готов(а)', kz: 'Иә, дайынмын' } },
    { v: 'en', em: '🇬🇧', t: { ru: 'Хочу учиться на английском', kz: 'Ағылшынша оқығым келеді' } } ] },
  { id: 'grades', q: { ru: 'Какие у тебя оценки?', kz: 'Бағаларың қандай?' }, options: [
    { v: 'high', em: '🌟', t: { ru: 'Отличные (средний балл 80%+)', kz: 'Өте жақсы (орташа балл 80%+)' } },
    { v: 'mid', em: '👍', t: { ru: 'Хорошие, но не отличные', kz: 'Жақсы, бірақ өте жақсы емес' } } ] },
  { id: 'money', q: { ru: 'Сможет ли семья оплачивать жильё и еду за рубежом?', kz: 'Отбасың шетелде тұру мен тамаққа төлей ала ма?' }, options: [
    { v: 'yes', em: '💳', t: { ru: 'Да', kz: 'Иә' } },
    { v: 'no', em: '🎟', t: { ru: 'Нет, нужна полная стипендия', kz: 'Жоқ, толық стипендия керек' } } ] },
  { id: 'region', q: { ru: 'Куда тянет больше?', kz: 'Қай жаққа көбірек тартады?' }, options: [
    { v: 'europe', em: '🏰', t: { ru: 'Европа', kz: 'Еуропа' } },
    { v: 'asia', em: '🏯', t: { ru: 'Азия и Турция', kz: 'Азия және Түркия' } },
    { v: 'any', em: '🌍', t: { ru: 'Без разницы', kz: 'Маңызды емес' } } ] }
];

function calcWorld(a) {
  return ABROAD.map(function (p) {
    var s = 0;
    if (p.lang.indexOf(a.lang) !== -1) s += 3;
    if (a.money === 'no' && p.money === 'full') s += 3;   // нужна полная стипендия
    if (a.money === 'yes' && p.money === 'free') s += 2;  // бесплатное обучение, жильё за свой счёт
    if (a.grades === 'mid' && p.grades === 'high') s -= 2; // строгие требования к оценкам
    if (a.region === p.region) s += 2;
    return { p: p, s: s };
  }).sort(function (x, y) { return y.s - x.s; }).slice(0, 3).map(function (r) { return r.p; });
}

// Все тесты в одном месте: id теста → его вопросы
const QUIZZES = { main: QUESTIONS, kz: QUIZ_KZ, world: QUIZ_WORLD };
