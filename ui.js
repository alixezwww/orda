/*
 * ЧАСТЬ 3: ИНТЕРФЕЙС И ЯЗЫК (ui.js)
 * --------------------------------------------------------------
 * Этот файл рисует экраны и переключает язык (қазақша / русский).
 * Экраны по порядку:
 *   1. start    - приветствие и выбор языка
 *   2. question - вопросы анкеты (по одному на экран)
 *   3. result   - совет + 3 реальные организации
 *   4. plan     - мой шаг: что сделать, когда, что спросить
 *   5. done     - «Я сделал(а)!» и вопрос, помог ли шаг
 *
 * Где хранятся данные: только в памяти телефона (localStorage).
 * На сервер ничего не отправляется.
 */

// ---------- Тексты интерфейса на двух языках ----------
const T = {
  ru: {
    title: 'Qadam: твой шаг в Караганде',
    intro: 'Остаться, уехать учиться и вернуться или уехать? Ответь на 8 вопросов — и получи честный совет и один реальный шаг: встречу, пробное занятие или звонок в организацию Караганды.',
    privacy: 'Мы не спрашиваем имя, телефон, школу и не знаем, где ты. Всё хранится только в твоём телефоне.',
    start: 'Начать', next: 'Дальше', back: 'Назад',
    myPlan: 'Мой план',
    step: 'Вопрос',
    resultTitle: 'Наш совет',
    paths: {
      stay:  { h: 'Попробуй свой путь в Караганде', p: 'Судя по ответам, тебе важны семья и стабильность, а нужное есть рядом. Проверь это на деле: сходи в одно место из списка ниже.' },
      ret:   { h: 'Уехать учиться и вернуться с опытом', p: 'Тебе важно и развиваться, и быть рядом с домом. Многие так и делают: учатся в другом городе и возвращаются. Чтобы было куда вернуться, познакомься с местными возможностями уже сейчас.' },
      leave: { h: 'Уехать — тоже нормальный выбор', p: 'Тебе важен опыт другого города, и уехать может быть правильным решением. Но перед отъездом поговори с людьми здесь: они помогут понять, куда ехать и что ты теряешь или получаешь.' }
    },
    noExp: 'Ты ещё ни разу не был(а) на встрече по своей теме в Караганде. Значит, решение пока принимается без информации — один реальный шаг это исправит.',
    pick: 'Выбери ОДИН шаг на эту неделю:',
    choose: 'Выбрать этот шаг',
    source: 'Источник', checked: 'проверено', notChecked: 'Не проверено',
    planTitle: 'Мой шаг',
    when: 'Когда сделаю?',
    ask: 'Что спросить:',
    contact: 'Контакт',
    msgTitle: 'Готовое сообщение (можно скопировать):',
    msg: 'Здравствуйте! Я школьник(ца) {g} класса из Караганды. Мне интересно направление «{i}». Можно ли прийти к вам на день открытых дверей, экскурсию или пробное занятие? Подскажите, пожалуйста, дату. Спасибо!',
    copy: 'Скопировать', copied: 'Скопировано!',
    save: 'Сохранить план',
    did: 'Я сделал(а) этот шаг!',
    restart: 'Пройти заново',
    doneTitle: 'Молодец! Ты сделал(а) реальный шаг.',
    helped: 'Стало ли понятнее, оставаться или уезжать?',
    yes: 'Да', partly: 'Немного', no: 'Нет',
    thanks: 'Спасибо! Ответ сохранён анонимно на этом телефоне.',
    another: 'Выбрать следующий шаг'
  },
  kz: {
    title: 'Qadam: Қарағандыдағы сенің қадамың',
    intro: 'Қалу, оқуға кетіп қайта оралу әлде кету? 8 сұраққа жауап бер — адал кеңес пен бір нақты қадам ал: Қарағандыдағы ұйыммен кездесу, сынақ сабақ немесе қоңырау.',
    privacy: 'Біз атыңды, телефоныңды, мектебіңді сұрамаймыз және қайда екеніңді білмейміз. Бәрі тек сенің телефоныңда сақталады.',
    start: 'Бастау', next: 'Әрі қарай', back: 'Артқа',
    myPlan: 'Менің жоспарым',
    step: 'Сұрақ',
    resultTitle: 'Біздің кеңес',
    paths: {
      stay:  { h: 'Өз жолыңды Қарағандыда байқап көр', p: 'Жауаптарыңа қарағанда, саған отбасы мен тұрақтылық маңызды, ал керегі жақын жерде бар. Оны іс жүзінде тексер: төмендегі тізімнен бір жерге бар.' },
      ret:   { h: 'Оқуға кетіп, тәжірибемен оралу', p: 'Саған дамыту да, үйге жақын болу да маңызды. Көбі солай істейді: басқа қалада оқып, қайта оралады. Оралатын жерің болуы үшін жергілікті мүмкіндіктермен қазірден таныс.' },
      leave: { h: 'Кету де — қалыпты таңдау', p: 'Саған басқа қаланың тәжірибесі маңызды, кету дұрыс шешім болуы мүмкін. Бірақ кетер алдында мұндағы адамдармен сөйлес: олар қайда бару керегін түсінуге көмектеседі.' }
    },
    noExp: 'Сен Қарағандыда өз тақырыбың бойынша әлі бірде-бір кездесуде болмапсың. Демек, шешім әзірге ақпаратсыз қабылданып жатыр — бір нақты қадам мұны түзетеді.',
    pick: 'Осы аптаға БІР қадам таңда:',
    choose: 'Осы қадамды таңдау',
    source: 'Дереккөз', checked: 'тексерілді', notChecked: 'Тексерілмеген',
    planTitle: 'Менің қадамым',
    when: 'Қашан істеймін?',
    ask: 'Не сұрау керек:',
    contact: 'Байланыс',
    msgTitle: 'Дайын хабарлама (көшіруге болады):',
    msg: 'Сәлеметсіз бе! Мен Қарағандыдағы {g}-сынып оқушысымын. Маған «{i}» бағыты қызық. Сіздерге ашық есік күніне, экскурсияға немесе сынақ сабаққа келуге бола ма? Күнін айтып жібересіз бе. Рахмет!',
    copy: 'Көшіру', copied: 'Көшірілді!',
    save: 'Жоспарды сақтау',
    did: 'Мен бұл қадамды жасадым!',
    restart: 'Қайта өту',
    doneTitle: 'Жарайсың! Сен нақты қадам жасадың.',
    helped: 'Қалу немесе кету түсініктірек болды ма?',
    yes: 'Иә', partly: 'Аздап', no: 'Жоқ',
    thanks: 'Рахмет! Жауап осы телефонда анонимді сақталды.',
    another: 'Келесі қадамды таңдау'
  }
};

// ---------- Состояние приложения ----------
var lang = localStorage.getItem('qadam_lang') || 'kz'; // по умолчанию казахский
var answers = {};
var qIndex = 0;
var app = document.getElementById('app');

// Короткая функция: текст на текущем языке
function t(key) { return T[lang][key]; }
function L(obj) { return obj[lang] || obj.ru; } // для объектов { ru, kz } из data.js

// Защита от «поломки» страницы спецсимволами в тексте
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

// ---------- Анонимная статистика (только на этом телефоне) ----------
// Считаем только количество событий, без ответов и без личных данных.
function track(event) {
  var s = JSON.parse(localStorage.getItem('qadam_stats') || '{}');
  s[event] = (s[event] || 0) + 1;
  localStorage.setItem('qadam_stats', JSON.stringify(s));
}

// ---------- Переключатель языка (сверху на каждом экране) ----------
function langBar() {
  return '<div class="lang">' +
    '<button class="' + (lang === 'kz' ? 'on' : '') + '" onclick="setLang(\'kz\')">Қазақша</button>' +
    '<button class="' + (lang === 'ru' ? 'on' : '') + '" onclick="setLang(\'ru\')">Русский</button>' +
    '</div>';
}
function setLang(l) {
  lang = l;
  localStorage.setItem('qadam_lang', l);
  document.documentElement.lang = l === 'kz' ? 'kk' : 'ru';
  render(currentScreen);
}

// ---------- Экраны ----------
var currentScreen = 'start';
function render(screen) {
  currentScreen = screen;
  var html = langBar();
  if (screen === 'start')    html += startScreen();
  if (screen === 'question') html += questionScreen();
  if (screen === 'result')   html += resultScreen();
  if (screen === 'plan')     html += planScreen();
  if (screen === 'done')     html += doneScreen();
  app.innerHTML = html;
  window.scrollTo(0, 0);
}

function startScreen() {
  var plan = localStorage.getItem('qadam_plan');
  return '<h1>' + t('title') + '</h1>' +
    '<p>' + t('intro') + '</p>' +
    '<p class="small">🔒 ' + t('privacy') + '</p>' +
    '<button class="big" onclick="startQuiz()">' + t('start') + '</button>' +
    (plan ? '<button class="big ghost" onclick="render(\'plan\')">' + t('myPlan') + '</button>' : '');
}

function startQuiz() {
  answers = {}; qIndex = 0;
  track('started');
  render('question');
}

function questionScreen() {
  var q = QUESTIONS[qIndex];
  var chosen = [].concat(answers[q.id] || []);
  var html = '<p class="small">' + t('step') + ' ' + (qIndex + 1) + ' / ' + QUESTIONS.length + '</p>' +
    '<div class="bar"><div style="width:' + Math.round(qIndex / QUESTIONS.length * 100) + '%"></div></div>' +
    '<h2>' + L(q.q) + '</h2>';
  q.options.forEach(function (opt) {
    var on = chosen.indexOf(opt.v) !== -1 ? ' on' : '';
    html += '<button class="opt' + on + '" onclick="choose(\'' + q.id + '\',\'' + opt.v + '\')">' + L(opt.t) + '</button>';
  });
  html += '<div class="row">';
  if (qIndex > 0) html += '<button class="ghost" onclick="qIndex--;render(\'question\')">' + t('back') + '</button>';
  // кнопка «Дальше» нужна только для вопроса с несколькими ответами
  if (q.multi) html += '<button ' + (chosen.length ? '' : 'disabled') + ' onclick="nextQ()">' + t('next') + '</button>';
  html += '</div>';
  return html;
}

function choose(qid, v) {
  var q = QUESTIONS[qIndex];
  if (q.multi) {
    var arr = [].concat(answers[qid] || []);
    var i = arr.indexOf(v);
    if (i !== -1) arr.splice(i, 1);            // убрать, если уже выбран
    else if (arr.length < q.multi) arr.push(v); // добавить, если есть место
    answers[qid] = arr;
    render('question');
  } else {
    answers[qid] = v;
    nextQ();
  }
}

function nextQ() {
  qIndex++;
  if (qIndex >= QUESTIONS.length) { track('finished'); render('result'); }
  else render('question');
}

var lastResult = null;
function resultScreen() {
  lastResult = calcResult(answers);
  var p = T[lang].paths[lastResult.path];
  var html = '<h1>' + t('resultTitle') + '</h1>' +
    '<div class="card hero"><h2>' + p.h + '</h2><p>' + p.p + '</p></div>';
  if (lastResult.noExperience) html += '<p class="warn">' + t('noExp') + '</p>';
  html += '<h3>' + t('pick') + '</h3>';
  lastResult.orgs.forEach(function (org) { html += orgCard(org, true); });
  html += '<button class="ghost" onclick="startQuiz()">' + t('restart') + '</button>';
  return html;
}

function orgCard(org, withButton) {
  return '<div class="card">' +
    '<h3>' + esc(L(org.name)) + '</h3>' +
    '<p>' + esc(L(org.what)) + '</p>' +
    '<p><b>→ ' + esc(L(org.action)) + '</b></p>' +
    '<p class="small">' + t('contact') + ': ' + esc(org.contact) + '</p>' +
    '<p class="small">' + t('source') + ': <a href="' + esc(org.source) + '" target="_blank" rel="noopener">' + t('checked') + ' ' + org.checked + '</a>' +
    (org.note ? '<br>⚠ ' + t('notChecked') + ': ' + esc(L(org.note)) : '') + '</p>' +
    (withButton ? '<button onclick="pickOrg(\'' + org.id + '\')">' + t('choose') + '</button>' : '') +
    '</div>';
}

// Сохраняем план: только id организации, дату, класс и интерес. Без имени!
function pickOrg(id) {
  var plan = {
    org: id,
    date: '',
    grade: answers.grade || '',
    interest: [].concat(answers.interest || [])[0] || '',
    path: lastResult ? lastResult.path : ''
  };
  localStorage.setItem('qadam_plan', JSON.stringify(plan));
  track('planned');
  render('plan');
}

function getPlan() { return JSON.parse(localStorage.getItem('qadam_plan') || 'null'); }

function planScreen() {
  var plan = getPlan();
  if (!plan) return startScreen();
  var org = ORGS.filter(function (o) { return o.id === plan.org; })[0];
  var interestName = plan.interest && TAGS[plan.interest] ? L(TAGS[plan.interest]) : '';
  var msg = t('msg').replace('{g}', plan.grade || '…').replace('{i}', interestName || '…');
  var html = '<h1>' + t('planTitle') + '</h1>' + orgCard(org, false) +
    '<label>' + t('when') + '<input type="date" id="date" value="' + esc(plan.date) + '" onchange="saveDate(this.value)"></label>' +
    '<h3>' + t('ask') + '</h3><ol>';
  L(org.ask).forEach(function (a) { html += '<li>' + esc(a) + '</li>'; });
  html += '</ol><p class="small">' + t('msgTitle') + '</p>' +
    '<textarea id="msg" rows="5" readonly>' + esc(msg) + '</textarea>' +
    '<button class="ghost" onclick="copyMsg(this)">' + t('copy') + '</button>' +
    '<button class="big" onclick="didIt()">' + t('did') + '</button>' +
    '<button class="ghost" onclick="startQuiz()">' + t('restart') + '</button>';
  return html;
}

function saveDate(v) {
  var plan = getPlan(); plan.date = v;
  localStorage.setItem('qadam_plan', JSON.stringify(plan));
}

function copyMsg(btn) {
  var box = document.getElementById('msg');
  box.select();
  try { document.execCommand('copy'); btn.textContent = t('copied'); } catch (e) { /* старые телефоны: выделенный текст можно скопировать вручную */ }
}

function didIt() { track('done'); render('done'); }

function doneScreen() {
  return '<h1>🎉</h1><h2>' + t('doneTitle') + '</h2>' +
    '<p>' + t('helped') + '</p>' +
    '<div id="fb">' +
    '<button class="opt" onclick="feedback(\'yes\')">' + t('yes') + '</button>' +
    '<button class="opt" onclick="feedback(\'partly\')">' + t('partly') + '</button>' +
    '<button class="opt" onclick="feedback(\'no\')">' + t('no') + '</button></div>' +
    '<button class="ghost" onclick="startQuiz()">' + t('another') + '</button>';
}

function feedback(v) {
  track('helped_' + v);
  document.getElementById('fb').innerHTML = '<p>' + t('thanks') + '</p>';
}

// ---------- Скрытый экран для команды: /#stats ----------
// Показывает анонимные счётчики с этого телефона (для журнала тестирования).
function statsScreen() {
  var s = JSON.parse(localStorage.getItem('qadam_stats') || '{}');
  app.innerHTML = '<h1>Stats (этот телефон)</h1><pre>' + esc(JSON.stringify(s, null, 2)) + '</pre>' +
    '<p class="small">started — начали анкету, finished — дошли до совета, planned — выбрали шаг, done — сделали шаг, helped_* — ответ «стало ли понятнее».</p>' +
    '<button onclick="localStorage.removeItem(\'qadam_stats\');statsScreen()">Обнулить</button>' +
    '<button class="ghost" onclick="location.hash=\'\';render(\'start\')">←</button>';
}

// ---------- Запуск ----------
document.documentElement.lang = lang === 'kz' ? 'kk' : 'ru';
if (location.hash === '#stats') statsScreen(); else render('start');

// Офлайн-режим: после первого открытия приложение работает без интернета
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(function () {});
}
