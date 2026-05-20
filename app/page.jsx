'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import s from './page.module.css'

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const T = {
  ru: {
    login: 'Войти', register: 'Зарегистрироваться', logout: 'Выйти',
    start: 'Начать →', alreadyHave: 'Уже есть аккаунт', welcome: 'Добро пожаловать',
    createAcc: 'Создать аккаунт', joinEdu: 'Присоединяйтесь к EduNova',
    name: 'Имя', email: 'Email', password: 'Пароль', confirmPass: 'Подтвердите пароль',
    namePh: 'Александр Иванов', emailErr: 'Некорректный email', nameErr: 'Введите имя',
    passErr: 'Минимум 6 символов', pass2Err: 'Пароли не совпадают',
    back: '← Назад', noAcc: 'Нет аккаунта? ', hasAcc: 'Уже есть? ',
    heroTitle1: 'Узнай свой уровень.', heroTitle2: 'Учись умнее.',
    heroBadge: '🚀 Умная образовательная платформа',
    heroDesc: 'EduNova анализирует ваши знания через диагностический тест и генерирует персональный учебный маршрут.',
    diagnose: 'Пройти диагностику',
    questions: 'вопросов', levels: 'уровней', personal: 'персонально',
    diagTitle: 'Диагностический тест', diagDesc: '30 вопросов разного типа и сложности точно определят ваши знания',
    routeTitle: 'Личный маршрут', routeDesc: 'Персональный план обучения генерируется сразу после теста',
    analyticsTitle: 'Аналитика прогресса', analyticsDesc: 'Отслеживайте рост знаний в реальном времени с детальной статистикой',
    adaptTitle: 'Адаптивные задания', adaptDesc: 'Задания подстраиваются под ваш уровень автоматически',
    levelsTitle: '6 уровней', levelsDesc: 'От Beginner до Advanced — чёткие критерии для каждой ступени',
    timerTitle: 'Таймер на каждый вопрос', timerDesc: 'Реалистичные условия с ограничением времени на каждый вопрос',
    yourLevel: 'Какой у вас уровень?', knowLevel: 'Узнать мой уровень →',
    home: 'Главная', tests: 'Тесты', route: 'Маршрут', tasks: 'Задания',
    analytics: 'Аналитика', tariffs: 'Тарифы',
    hi: 'Привет', ready: 'Готовы продолжить обучение?', yourLvl: 'Ваш уровень',
    diag: 'Диагностика', pts: 'баллов', retake: 'Пройти снова', modulesInPlan: 'Модулей в плане',
    weeks: 'недель', watch: 'Смотреть', tasksCnt: 'Заданий', adaptive: 'Адаптивные',
    begin: 'Начать', next: 'Следующий', finish: 'Завершить', continue_: 'Следующий',
    skip: 'Пропустить', score: 'Баллы:', answer: 'Ответить',
    chooseType: 'Выбор', inputType: 'Ввод', matchType: 'Сопоставление',
    correct: 'Правильно!', wrong: 'Правильный ответ:', correct2: 'Верно!', pts2: 'баллов',
    clickLeft: 'Кликните левую колонку, затем правую', selected: 'Выбрано:',
    clickRight: '→ кликните правую колонку',
    yourResult: 'Ваш результат', myPlan: '📋 Мой учебный план', toDash: 'Перейти в дашборд',
    personalRoute: 'Персональный маршрут', week: 'недель',
    startLearning: 'Начать обучение →', inProgress: '🔄 В процессе',
    soon: '⏳ Скоро', locked: '🔒 Заблокировано',
    lessonTests: 'Тесты по урокам', checkKnowledge: 'Проверьте знания по каждому разделу',
    repeat: 'Повторить', progress: 'Прогресс по неделям', byCategory: 'По категориям',
    totalResult: 'Общий результат',
    planTitle: 'Учебный маршрут', level_: 'Уровень',
    adaptTasks: 'Адаптивные задания', adaptFor: 'Подобраны специально для',
    done: '✅ Выполнено',
    tariffTitle: 'Тарифы', tariffSub: 'Выберите план, который вам подходит',
    current: 'Текущий план', choosePro: 'Выбрать Pro', chooseUltra: 'Выбрать Ultra',
    chosen: '✅ Выбрано', popular: '🔥 Популярный',
    contactUs: 'Связаться с нами', contactDesc: 'Мы всегда готовы помочь вам',
    address: 'Адрес', phone: 'Телефон', emailC: 'Email',
    addressVal: 'г. Ташкент, ул. Амир Темур, 107Б', phoneVal: '+998 71 123 45 67', emailVal: 'hello@edunova.uz',
    workHours: 'Часы работы', workHoursVal: 'Пн–Пт: 9:00–18:00',
    sendMsg: 'Отправить сообщение', yourName: 'Ваше имя', yourEmail: 'Ваш email',
    message: 'Сообщение', send: 'Отправить', sent: '✅ Сообщение отправлено!',
    payNow: 'Оплатить', payTitle: 'Оплата тарифа', cardNum: 'Номер карты',
    expiry: 'Срок', cvv: 'CVV', pay: 'Оплатить', paySuccess: '✅ Оплата прошла успешно!',
    cancel: 'Отмена', itRoute: 'IT-маршрут', chooseRoute: 'Выбрать маршрут',
    routeLabel: 'Направление обучения',
    wkLabel: 'Неделя',
    testsByDir: 'Тесты по направлениям',
    selectDir: 'Выберите направление и начните тест',
  },
  uz: {
    login: 'Kirish', register: 'Ro\'yxatdan o\'tish', logout: 'Chiqish',
    start: 'Boshlash →', alreadyHave: 'Allaqachon akkaunt bor', welcome: 'Xush kelibsiz',
    createAcc: 'Akkaunt yaratish', joinEdu: 'EduNova\'ga qo\'shiling',
    name: 'Ism', email: 'Email', password: 'Parol', confirmPass: 'Parolni tasdiqlang',
    namePh: 'Abdulloh Karimov', emailErr: 'Noto\'g\'ri email', nameErr: 'Ismni kiriting',
    passErr: 'Kamida 6 ta belgi', pass2Err: 'Parollar mos kelmadi',
    back: '← Orqaga', noAcc: 'Akkaunt yo\'qmi? ', hasAcc: 'Allaqachon bormi? ',
    heroTitle1: 'O\'z darajangizni biling.', heroTitle2: 'Aqlli o\'qing.',
    heroBadge: '🚀 Aqlli ta\'lim platformasi',
    heroDesc: 'EduNova diagnostik test orqali bilimingizni tahlil qiladi va shaxsiy o\'quv yo\'nalishini yaratadi.',
    diagnose: 'Diagnostikadan o\'tish',
    questions: 'savol', levels: 'daraja', personal: 'shaxsiy',
    diagTitle: 'Diagnostik test', diagDesc: '30 ta turli xil savol bilimingizni aniq belgilaydi',
    routeTitle: 'Shaxsiy yo\'nalish', routeDesc: 'Shaxsiy o\'quv rejasi test dan keyin yaratiladi',
    analyticsTitle: 'Taraqqiyot tahlili', analyticsDesc: 'Bilim o\'sishini real vaqtda kuzating',
    adaptTitle: 'Adaptiv topshiriqlar', adaptDesc: 'Topshiriqlar darajangizga avtomatik moslashadi',
    levelsTitle: '6 daraja', levelsDesc: 'Beginnerdan Advancedgacha — har bir bosqich uchun mezonlar',
    timerTitle: 'Har savol uchun taymer', timerDesc: 'Vaqt cheklovi bilan real sharoitlar',
    yourLevel: 'Darajangiz qanday?', knowLevel: 'Darajamni bilish →',
    home: 'Bosh sahifa', tests: 'Testlar', route: 'Yo\'nalish', tasks: 'Topshiriqlar',
    analytics: 'Tahlil', tariffs: 'Tariflar',
    hi: 'Salom', ready: 'O\'qishni davom ettirishga tayyormisiz?', yourLvl: 'Darajangiz',
    diag: 'Diagnostika', pts: 'ball', retake: 'Qayta topshirish', modulesInPlan: 'Rejedagi modullar',
    weeks: 'hafta', watch: 'Ko\'rish', tasksCnt: 'Topshiriqlar', adaptive: 'Adaptiv',
    begin: 'Boshlash', next: 'Keyingi', finish: 'Yakunlash', continue_: 'Keyingi',
    skip: 'O\'tkazib yuborish', score: 'Ball:', answer: 'Javob berish',
    chooseType: 'Tanlov', inputType: 'Kiritish', matchType: 'Moslashtirish',
    correct: 'To\'g\'ri!', wrong: 'To\'g\'ri javob:', correct2: 'To\'g\'ri!', pts2: 'ball',
    clickLeft: 'Chap ustunni bosing, keyin o\'ngni', selected: 'Tanlandi:',
    clickRight: '→ o\'ng ustunni bosing',
    yourResult: 'Natijangiz', myPlan: '📋 O\'quv rejam', toDash: 'Boshqaruv paneliga',
    personalRoute: 'Shaxsiy yo\'nalish', week: 'hafta',
    startLearning: 'O\'qishni boshlash →', inProgress: '🔄 Jarayonda',
    soon: '⏳ Tez kunda', locked: '🔒 Bloklangan',
    lessonTests: 'Dars testlari', checkKnowledge: 'Har bo\'lim bo\'yicha bilimni tekshiring',
    repeat: 'Takrorlash', progress: 'Haftalar bo\'yicha taraqqiyot', byCategory: 'Kategoriyalar bo\'yicha',
    totalResult: 'Umumiy natija',
    planTitle: 'O\'quv yo\'nalishi', level_: 'Daraja',
    adaptTasks: 'Adaptiv topshiriqlar', adaptFor: 'Maxsus tanlangan',
    done: '✅ Bajarildi',
    tariffTitle: 'Tariflar', tariffSub: 'Sizga mos rejani tanlang',
    current: 'Joriy reja', choosePro: 'Pro tanlash', chooseUltra: 'Ultra tanlash',
    chosen: '✅ Tanlandi', popular: '🔥 Mashhur',
    contactUs: 'Biz bilan bog\'laning', contactDesc: 'Sizga yordam berishga doimo tayyormiz',
    address: 'Manzil', phone: 'Telefon', emailC: 'Email',
    addressVal: 'Toshkent sh., Amir Temur ko\'chasi, 107B', phoneVal: '+998 71 123 45 67', emailVal: 'hello@edunova.uz',
    workHours: 'Ish vaqti', workHoursVal: 'Du–Ju: 9:00–18:00',
    sendMsg: 'Xabar yuborish', yourName: 'Ismingiz', yourEmail: 'Emailingiz',
    message: 'Xabar', send: 'Yuborish', sent: '✅ Xabar yuborildi!',
    payNow: 'To\'lash', payTitle: 'Tarifni to\'lash', cardNum: 'Karta raqami',
    expiry: 'Muddat', cvv: 'CVV', pay: 'To\'lash', paySuccess: '✅ To\'lov muvaffaqiyatli!',
    cancel: 'Bekor qilish', itRoute: 'IT yo\'nalishi', chooseRoute: 'Yo\'nalish tanlash',
    routeLabel: 'O\'quv yo\'nalishi',
    wkLabel: 'Hafta',
    testsByDir: 'Yo\'nalishlar bo\'yicha testlar',
    selectDir: 'Yo\'nalish tanlang va testni boshlang',
  },
  en: {
    login: 'Sign In', register: 'Sign Up', logout: 'Sign Out',
    start: 'Get Started →', alreadyHave: 'Already have an account', welcome: 'Welcome back',
    createAcc: 'Create Account', joinEdu: 'Join EduNova',
    name: 'Name', email: 'Email', password: 'Password', confirmPass: 'Confirm Password',
    namePh: 'Alex Johnson', emailErr: 'Invalid email', nameErr: 'Enter your name',
    passErr: 'Minimum 6 characters', pass2Err: 'Passwords do not match',
    back: '← Back', noAcc: 'No account? ', hasAcc: 'Already have one? ',
    heroTitle1: 'Discover your level.', heroTitle2: 'Learn smarter.',
    heroBadge: '🚀 Smart Learning Platform',
    heroDesc: 'EduNova analyses your knowledge through a diagnostic test and generates your personal learning path.',
    diagnose: 'Take Diagnostic Test',
    questions: 'questions', levels: 'levels', personal: '% personal',
    diagTitle: 'Diagnostic Test', diagDesc: '30 varied questions accurately determine your knowledge level',
    routeTitle: 'Personal Path', routeDesc: 'A custom learning plan is generated right after the test',
    analyticsTitle: 'Progress Analytics', analyticsDesc: 'Track knowledge growth in real time with detailed stats',
    adaptTitle: 'Adaptive Tasks', adaptDesc: 'Tasks automatically adapt to your current level',
    levelsTitle: '6 Levels', levelsDesc: 'From Beginner to Advanced — clear criteria for each stage',
    timerTitle: 'Per-question Timer', timerDesc: 'Realistic conditions with a time limit per question',
    yourLevel: 'What\'s your level?', knowLevel: 'Find my level →',
    home: 'Home', tests: 'Tests', route: 'Roadmap', tasks: 'Tasks',
    analytics: 'Analytics', tariffs: 'Pricing',
    hi: 'Hello', ready: 'Ready to continue learning?', yourLvl: 'Your level',
    diag: 'Diagnostic', pts: 'points', retake: 'Retake', modulesInPlan: 'Modules in plan',
    weeks: 'weeks', watch: 'View', tasksCnt: 'Tasks', adaptive: 'Adaptive',
    begin: 'Start', next: 'Next', finish: 'Finish', continue_: 'Next',
    skip: 'Skip', score: 'Score:', answer: 'Submit',
    chooseType: 'Choice', inputType: 'Input', matchType: 'Matching',
    correct: 'Correct!', wrong: 'Correct answer:', correct2: 'Correct!', pts2: 'pts',
    clickLeft: 'Click left column, then right', selected: 'Selected:',
    clickRight: '→ click right column',
    yourResult: 'Your Result', myPlan: '📋 My Learning Plan', toDash: 'Go to Dashboard',
    personalRoute: 'Personal Roadmap', week: 'weeks',
    startLearning: 'Start Learning →', inProgress: '🔄 In Progress',
    soon: '⏳ Coming Soon', locked: '🔒 Locked',
    lessonTests: 'Lesson Tests', checkKnowledge: 'Check your knowledge by section',
    repeat: 'Retry', progress: 'Weekly Progress', byCategory: 'By Category',
    totalResult: 'Overall Result',
    planTitle: 'Learning Roadmap', level_: 'Level',
    adaptTasks: 'Adaptive Tasks', adaptFor: 'Tailored for',
    done: '✅ Completed',
    tariffTitle: 'Pricing', tariffSub: 'Choose the plan that suits you',
    current: 'Current Plan', choosePro: 'Choose Pro', chooseUltra: 'Choose Ultra',
    chosen: '✅ Selected', popular: '🔥 Popular',
    contactUs: 'Contact Us', contactDesc: 'We are always ready to help you',
    address: 'Address', phone: 'Phone', emailC: 'Email',
    addressVal: 'Tashkent, Amir Temur Ave, 107B', phoneVal: '+998 71 123 45 67', emailVal: 'hello@edunova.uz',
    workHours: 'Working Hours', workHoursVal: 'Mon–Fri: 9:00–18:00',
    sendMsg: 'Send Message', yourName: 'Your Name', yourEmail: 'Your Email',
    message: 'Message', send: 'Send', sent: '✅ Message sent!',
    payNow: 'Pay Now', payTitle: 'Plan Payment', cardNum: 'Card Number',
    expiry: 'Expiry', cvv: 'CVV', pay: 'Pay', paySuccess: '✅ Payment successful!',
    cancel: 'Cancel', itRoute: 'IT Roadmap', chooseRoute: 'Choose Roadmap',
    routeLabel: 'Learning Direction',
    wkLabel: 'Week',
    testsByDir: 'Tests by Direction',
    selectDir: 'Select a direction and start the test',
  }
}

// ─── DATA ────────────────────────────────────────────────────────────────────
const QUESTIONS = [
  { id:1,  cat:'Логика',     type:'choice', pts:5,  time:30, q:'Продолжите ряд: 2, 4, 8, 16, …', opts:['24','32','28','20'], ans:'32', exp:'Каждое число умножается на 2: 16×2=32.' },
  { id:2,  cat:'Английский', type:'input',  pts:5,  time:25, q:'Переведите на английский: «Привет»', ans:'hello', exp:'"Hello" — стандартное приветствие на английском.' },
  { id:3,  cat:'Математика', type:'choice', pts:5,  time:20, q:'Чему равно 15% от 200?', opts:['25','30','35','20'], ans:'30', exp:'15% от 200 = 200 × 0.15 = 30.' },
  { id:4,  cat:'Наука',      type:'match',  pts:8,  time:60, q:'Сопоставьте планеты с их положением от Солнца:', pairs:[{l:'Меркурий',r:'1-я'},{l:'Земля',r:'3-я'},{l:'Марс',r:'4-я'},{l:'Юпитер',r:'5-я'}] },
  { id:5,  cat:'Логика',     type:'choice', pts:5,  time:25, q:'Если все кошки — животные, и Мурка — кошка, то…', opts:['Мурка — животное','Мурка не животное','Кошки не животные','Нельзя определить'], ans:'Мурка — животное', exp:'Силлогизм: если A⊂B и x∈A, то x∈B.' },
  { id:6,  cat:'IT',         type:'choice', pts:8,  time:30, q:'Что такое HTML?', opts:['Язык программирования','Язык разметки','База данных','Протокол'], ans:'Язык разметки', exp:'HTML (HyperText Markup Language) — язык разметки веб-страниц.' },
  { id:7,  cat:'Математика', type:'input',  pts:8,  time:30, q:'Чему равен √144? (введите число)', ans:'12', exp:'√144 = 12, так как 12² = 144.' },
  { id:8,  cat:'IT',         type:'choice', pts:8,  time:30, q:'Для чего используется CSS?', opts:['Логика сайта','Стилизация','Хранение данных','Запросы к серверу'], ans:'Стилизация', exp:'CSS управляет внешним видом HTML-элементов.' },
  { id:9,  cat:'История',    type:'choice', pts:5,  time:25, q:'В каком году Гагарин полетел в космос?', opts:['1957','1961','1965','1969'], ans:'1961', exp:'Юрий Гагарин совершил первый полёт 12 апреля 1961 года.' },
  { id:10, cat:'Английский', type:'match',  pts:10, time:60, q:'Сопоставьте слова с переводом:', pairs:[{l:'Apple',r:'Яблоко'},{l:'Dog',r:'Собака'},{l:'House',r:'Дом'},{l:'Water',r:'Вода'}] },
  { id:11, cat:'IT',         type:'choice', pts:10, time:35, q:'Что делает console.log() в JavaScript?', opts:['Создаёт переменную','Выводит в консоль','Загружает файл','Удаляет элемент'], ans:'Выводит в консоль', exp:'console.log() выводит данные в консоль браузера.' },
  { id:12, cat:'Математика', type:'input',  pts:10, time:35, q:'Решите: 3x + 6 = 21. x = ?', ans:'5', exp:'3x = 15, x = 5.' },
  { id:13, cat:'Наука',      type:'choice', pts:8,  time:30, q:'Что такое ДНК?', opts:['Белок','Носитель генетической информации','Тип клетки','Витамин'], ans:'Носитель генетической информации', exp:'ДНК хранит генетический код организма.' },
  { id:14, cat:'IT',         type:'choice', pts:10, time:35, q:'Что такое алгоритм?', opts:['Программа','Пошаговая инструкция решения задачи','Тип данных','База данных'], ans:'Пошаговая инструкция решения задачи', exp:'Алгоритм — конечный набор шагов для решения задачи.' },
  { id:15, cat:'Английский', type:'input',  pts:8,  time:30, q:'Прошедшее время глагола "go":', ans:'went', exp:'"Went" — неправильная форма прошедшего времени "go".' },
  { id:16, cat:'Логика',     type:'match',  pts:12, time:60, q:'Сопоставьте логические операции:', pairs:[{l:'AND',r:'Оба истинны'},{l:'OR',r:'Хотя бы один истинен'},{l:'NOT',r:'Инверсия'},{l:'XOR',r:'Только один истинен'}] },
  { id:17, cat:'IT',         type:'choice', pts:12, time:35, q:'Что такое API?', opts:['Вид вируса','Интерфейс программирования приложений','Тип базы данных','Протокол шифрования'], ans:'Интерфейс программирования приложений', exp:'API — способ взаимодействия программ между собой.' },
  { id:18, cat:'Математика', type:'choice', pts:12, time:35, q:'Чему равен log₂(64)?', opts:['4','6','8','16'], ans:'6', exp:'log₂(64) = 6, так как 2⁶ = 64.' },
  { id:19, cat:'IT',         type:'choice', pts:12, time:40, q:'Что такое рекурсия?', opts:['Тип цикла','Функция, вызывающая саму себя','Метод сортировки','Тип переменной'], ans:'Функция, вызывающая саму себя', exp:'Рекурсия — функция, вызывающая себя с изменёнными параметрами.' },
  { id:20, cat:'Наука',      type:'input',  pts:10, time:30, q:'Формула воды (пример: H2O):', ans:'h2o', exp:'H₂O — две молекулы водорода и одна кислорода.' },
  { id:21, cat:'IT',         type:'choice', pts:15, time:40, q:'Сложность бинарного поиска?', opts:['O(n)','O(n²)','O(log n)','O(1)'], ans:'O(log n)', exp:'Бинарный поиск каждый раз делит массив пополам — O(log n).' },
  { id:22, cat:'Английский', type:'match',  pts:12, time:60, q:'Сопоставьте времена в английском:', pairs:[{l:'Present Simple',r:'Настоящее простое'},{l:'Past Perfect',r:'Прошедшее завершённое'},{l:'Future Continuous',r:'Будущее длительное'},{l:'Present Perfect',r:'Настоящее завершённое'}] },
  { id:23, cat:'IT',         type:'choice', pts:15, time:40, q:'Что такое Promise в JavaScript?', opts:['Тип данных','Объект асинхронной операции','Метод массива','CSS-свойство'], ans:'Объект асинхронной операции', exp:'Promise представляет результат асинхронной операции.' },
  { id:24, cat:'Математика', type:'input',  pts:15, time:40, q:'НОД(48, 18) = ?', ans:'6', exp:'НОД(48,18) = 6.' },
  { id:25, cat:'IT',         type:'choice', pts:15, time:40, q:'Что такое замыкание (closure)?', opts:['Тип анимации','Функция с доступом к внешней области видимости','Метод браузера','Тип цикла'], ans:'Функция с доступом к внешней области видимости', exp:'Замыкание запоминает лексическое окружение создания.' },
  { id:26, cat:'Наука',      type:'match',  pts:15, time:60, q:'Сопоставьте элементы с символами:', pairs:[{l:'Железо',r:'Fe'},{l:'Золото',r:'Au'},{l:'Серебро',r:'Ag'},{l:'Натрий',r:'Na'}] },
  { id:27, cat:'IT',         type:'choice', pts:18, time:45, q:'Что такое мемоизация?', opts:['Тип памяти','Кэширование результатов функции','Алгоритм сжатия','Паттерн проектирования'], ans:'Кэширование результатов функции', exp:'Мемоизация сохраняет результаты предыдущих вызовов.' },
  { id:28, cat:'IT',         type:'choice', pts:18, time:45, q:'Что такое Event Loop в JavaScript?', opts:['Тип анимации','Механизм выполнения async-кода','Метод массива','Паттерн'], ans:'Механизм выполнения async-кода', exp:'Event Loop позволяет JS выполнять неблокирующие операции.' },
  { id:29, cat:'IT',         type:'input',  pts:20, time:45, q:'typeof null в JavaScript возвращает:', ans:'object', exp:'typeof null === "object" — исторический баг JavaScript.' },
  { id:30, cat:'IT',         type:'match',  pts:20, time:60, q:'Сопоставьте HTTP-методы:', pairs:[{l:'GET',r:'Получить данные'},{l:'POST',r:'Создать ресурс'},{l:'PUT',r:'Обновить ресурс'},{l:'DELETE',r:'Удалить ресурс'}] },
]

// Questions by direction
const DIR_QUESTIONS = {
  IT: QUESTIONS.filter(q => q.cat === 'IT'),
  Математика: QUESTIONS.filter(q => q.cat === 'Математика'),
  Английский: QUESTIONS.filter(q => q.cat === 'Английский'),
  Логика: QUESTIONS.filter(q => q.cat === 'Логика'),
  Наука: QUESTIONS.filter(q => q.cat === 'Наука'),
  История: QUESTIONS.filter(q => q.cat === 'История'),
}

const DIRECTIONS = [
  { id: 'IT', label: 'IT & Программирование', icon: '💻', color: '#6c63ff', desc: 'HTML, CSS, JS, алгоритмы, API' },
  { id: 'Математика', label: 'Математика', icon: '📐', color: '#f59e0b', desc: 'Уравнения, логарифмы, НОД' },
  { id: 'Английский', label: 'Английский язык', icon: '🇬🇧', color: '#10b981', desc: 'Перевод, грамматика, времена' },
  { id: 'Логика', label: 'Логика', icon: '🧠', color: '#a78bfa', desc: 'Паттерны, силлогизмы, операции' },
  { id: 'Наука', label: 'Науки', icon: '🔬', color: '#ec4899', desc: 'Биология, химия, физика' },
  { id: 'История', label: 'История', icon: '🏛️', color: '#ef4444', desc: 'Важные события, даты, факты' },
]

const LEVELS = [
  { name:'Beginner',          min:0,  max:24, emoji:'🌱', color:'#6b7280', desc:'Знания только начинают формироваться. Отличное время начать!' },
  { name:'Elementary',        min:25, max:39, emoji:'📚', color:'#3b82f6', desc:'Есть базовые знания. Нужно укреплять основы.' },
  { name:'Pre-Intermediate',  min:40, max:54, emoji:'⚡', color:'#8b5cf6', desc:'Хорошая база. Пора углублять знания.' },
  { name:'Intermediate',      min:55, max:69, emoji:'🔥', color:'#f59e0b', desc:'Уверенный уровень. Готовы к сложным темам.' },
  { name:'Upper-Intermediate',min:70, max:84, emoji:'🚀', color:'#10b981', desc:'Отличный уровень! Вы почти эксперт.' },
  { name:'Advanced',          min:85, max:100,emoji:'👑', color:'#a78bfa', desc:'Экспертный уровень. Вы мастер своего дела!' },
]

const IT_PLANS = {
  'Beginner':           {weeks:12,modules:[{w:'1-2',t:'Основы HTML',tp:['Теги','Атрибуты','Структура страницы'],c:'#3b82f6'},{w:'3-4',t:'CSS стили',tp:['Селекторы','Flexbox','Grid'],c:'#8b5cf6'},{w:'5-6',t:'JavaScript основы',tp:['Переменные','Функции','DOM'],c:'#ec4899'},{w:'7-8',t:'Git & GitHub',tp:['Коммиты','Ветки','Pull Request'],c:'#f59e0b'},{w:'9-10',t:'React',tp:['Компоненты','State','Хуки'],c:'#10b981'},{w:'11-12',t:'Первый проект',tp:['Портфолио','Деплой','Code Review'],c:'#6c63ff'}]},
  'Elementary':         {weeks:10,modules:[{w:'1-2',t:'JavaScript ES6+',tp:['Стрелки','Деструктуризация','Promise'],c:'#f59e0b'},{w:'3-4',t:'React Ecosystem',tp:['Redux','Router','Context'],c:'#3b82f6'},{w:'5-6',t:'Node.js & API',tp:['Express','REST','БД'],c:'#10b981'},{w:'7-8',t:'TypeScript',tp:['Типы','Интерфейсы','Generic'],c:'#8b5cf6'},{w:'9-10',t:'Full-Stack проект',tp:['Дизайн','Разработка','Деплой'],c:'#ec4899'}]},
  'Pre-Intermediate':   {weeks:8, modules:[{w:'1-2',t:'Продвинутый JS',tp:['Замыкания','Прототипы','Async/Await'],c:'#6c63ff'},{w:'3-4',t:'Паттерны',tp:['Design Patterns','SOLID','DRY'],c:'#3b82f6'},{w:'5-6',t:'Тестирование',tp:['Jest','TDD','E2E'],c:'#10b981'},{w:'7-8',t:'DevOps основы',tp:['Docker','CI/CD','Nginx'],c:'#f59e0b'}]},
  'Intermediate':       {weeks:8, modules:[{w:'1-2',t:'Алгоритмы',tp:['Сложность O(n)','Деревья','ДП'],c:'#ef4444'},{w:'3-4',t:'Системный дизайн',tp:['Масштабирование','Микросервисы','Кэш'],c:'#8b5cf6'},{w:'5-6',t:'DevOps',tp:['Kubernetes','Cloud AWS','Мониторинг'],c:'#3b82f6'},{w:'7-8',t:'Безопасность',tp:['OWASP','JWT/OAuth','Шифрование'],c:'#10b981'}]},
  'Upper-Intermediate': {weeks:6, modules:[{w:'1-2',t:'Distributed Systems',tp:['CAP теорема','Event Sourcing','CQRS'],c:'#6c63ff'},{w:'3-4',t:'ML Intro',tp:['ML основы','Python ML','Нейросети'],c:'#ec4899'},{w:'5-6',t:'Tech Lead',tp:['Архитектура','Code Review','Менторинг'],c:'#f59e0b'}]},
  'Advanced':           {weeks:4, modules:[{w:'1-2',t:'Cutting Edge',tp:['WebAssembly','Edge Computing','AI/LLM'],c:'#6c63ff'},{w:'3-4',t:'Экспертиза',tp:['Open Source','Tech Talks','Книги'],c:'#10b981'}]},
}

const OTHER_PLANS = {
  Английский: {weeks:8,modules:[{w:'1-2',t:'Грамматика A1-A2',tp:['Глаголы','Артикли','Времена'],c:'#10b981'},{w:'3-4',t:'Лексика',tp:['Топ-1000 слов','Фразовые глаголы','Идиомы'],c:'#3b82f6'},{w:'5-6',t:'Разговорная речь',tp:['Диалоги','Произношение','Слушание'],c:'#8b5cf6'},{w:'7-8',t:'Уровень B1',tp:['Чтение','Письмо','Тесты'],c:'#f59e0b'}]},
  Математика: {weeks:8,modules:[{w:'1-2',t:'Алгебра',tp:['Уравнения','Неравенства','Функции'],c:'#f59e0b'},{w:'3-4',t:'Геометрия',tp:['Фигуры','Теоремы','Задачи'],c:'#ec4899'},{w:'5-6',t:'Теория вероятностей',tp:['Вероятность','Комбинаторика','Статистика'],c:'#3b82f6'},{w:'7-8',t:'Высшая математика',tp:['Производные','Интегралы','Матрицы'],c:'#6c63ff'}]},
  Логика: {weeks:6,modules:[{w:'1-2',t:'Основы логики',tp:['Высказывания','Импликация','Кванторы'],c:'#a78bfa'},{w:'3-4',t:'Математическая логика',tp:['Булева алгебра','Таблицы истинности','Нормальные формы'],c:'#6c63ff'},{w:'5-6',t:'Задачи на мышление',tp:['Ребусы','Паттерны','Головоломки'],c:'#8b5cf6'}]},
  Наука: {weeks:10,modules:[{w:'1-2',t:'Физика',tp:['Механика','Электричество','Термодинамика'],c:'#3b82f6'},{w:'3-4',t:'Химия',tp:['Периодическая таблица','Реакции','Органика'],c:'#ec4899'},{w:'5-6',t:'Биология',tp:['Клетка','ДНК','Эволюция'],c:'#10b981'},{w:'7-8',t:'Астрономия',tp:['Солнечная система','Звёзды','Галактики'],c:'#f59e0b'},{w:'9-10',t:'Практикум',tp:['Опыты','Проекты','Исследования'],c:'#8b5cf6'}]},
  История: {weeks:6,modules:[{w:'1-2',t:'Древний мир',tp:['Египет','Греция','Рим'],c:'#ef4444'},{w:'3-4',t:'Средние века',tp:['Феодализм','Крестовые походы','Возрождение'],c:'#f59e0b'},{w:'5-6',t:'Новое время',tp:['Революции','Войны','Современность'],c:'#8b5cf6'}]},
}

const ROUTE_OPTIONS = [
  { id: 'IT', label: 'IT & Программирование', icon: '💻' },
  { id: 'Английский', label: 'Английский язык', icon: '🇬🇧' },
  { id: 'Математика', label: 'Математика', icon: '📐' },
  { id: 'Логика', label: 'Логика', icon: '🧠' },
  { id: 'Наука', label: 'Науки', icon: '🔬' },
  { id: 'История', label: 'История', icon: '🏛️' },
]

function getPlan(routeId, levelName) {
  if (routeId === 'IT') return IT_PLANS[levelName] || IT_PLANS['Beginner']
  return OTHER_PLANS[routeId] || IT_PLANS[levelName] || IT_PLANS['Beginner']
}

function shuffle(arr){ return [...arr].sort(()=>Math.random()-0.5) }
function getLevel(pct){ return LEVELS.find(l=>pct>=l.min&&pct<=l.max)||LEVELS[0] }
function ls(k,v){
  if(typeof window==='undefined') return null
  if(v!==undefined){ try{localStorage.setItem(k,JSON.stringify(v))}catch{}; return v }
  try{ const r=localStorage.getItem(k); return r?JSON.parse(r):null }catch{ return null }
}

// ─── ICONS ───────────────────────────────────────────────────────────────────
const icons = {
  home:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>,
  test:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>,
  chart:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>,
  map:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="1,6 1,22 8,18 16,22 23,18 23,2 16,6 8,2"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>,
  task:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  buy:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
  logout: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16,17 21,12 16,7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  check:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20,6 9,17 4,12"/></svg>,
  close:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  arrow:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>,
  clock:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>,
  sun:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  moon:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  globe:  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
}
function Icon({n}){ return <span className={s.iconWrap}>{icons[n]}</span> }

// ─── ANIMATED BACKGROUND ────────────────────────────────────────────────────
function Orbs({ theme }){
  return(
    <div className={`${s.orbsWrap} ${theme==='light'?s.orbsLight:''}`} aria-hidden>
      <div className={s.orb1}/><div className={s.orb2}/><div className={s.orb3}/>
      <div className={s.orb4}/><div className={s.orb5}/>
      <div className={s.gridBg}/>
      <div className={s.particles}>
        {[...Array(20)].map((_,i)=><div key={i} className={s.particle} style={{'--pi':i,'--pr':`${Math.random()*100}%`,'--pd':`${Math.random()*8}s`,'--ps':`${2+Math.random()*4}s`}}/>)}
      </div>
    </div>
  )
}

function Logo(){
  return(
    <div className={s.logo}>
      <span className={s.logoHex}>⬡</span>
      <span className={s.logoTxt}>EduNova</span>
    </div>
  )
}

// ─── LANG + THEME CONTROLS ───────────────────────────────────────────────────
function LangThemeControls({ lang, setLang, theme, setTheme }) {
  const [langOpen, setLangOpen] = useState(false)
  const langs = [{ id:'ru', label:'RU', flag:'🇷🇺' },{ id:'uz', label:'UZ', flag:'🇺🇿' },{ id:'en', label:'EN', flag:'🇬🇧' }]
  const cur = langs.find(l=>l.id===lang)
  return (
    <div className={s.controls}>
      <button className={s.themeBtn} onClick={()=>setTheme(t=>t==='dark'?'light':'dark')} title="Toggle theme">
        <Icon n={theme==='dark'?'sun':'moon'}/>
      </button>
      <div className={s.langWrap}>
        <button className={s.langBtn} onClick={()=>setLangOpen(o=>!o)}>
          <Icon n="globe"/> {cur?.flag} {cur?.label}
        </button>
        {langOpen&&(
          <div className={s.langDrop}>
            {langs.map(l=>(
              <button key={l.id} className={`${s.langOpt} ${lang===l.id?s.langOptOn:''}`} onClick={()=>{setLang(l.id);setLangOpen(false)}}>
                {l.flag} {l.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── PAYMENT MODAL ───────────────────────────────────────────────────────────
function PayModal({ plan, t, onClose, onSuccess }) {
  const [card, setCard] = useState('')
  const [exp, setExp] = useState('')
  const [cvv, setCvv] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const formatCard = v => v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()
  const formatExp = v => { const d=v.replace(/\D/g,'').slice(0,4); return d.length>2?d.slice(0,2)+'/'+d.slice(2):d }

  const pay = async () => {
    if(card.replace(/\s/g,'').length<16||exp.length<5||cvv.length<3) return
    setLoading(true)
    await new Promise(r=>setTimeout(r,1500))
    setLoading(false); setDone(true)
    setTimeout(()=>{ onSuccess(plan.id); onClose() }, 1500)
  }

  return (
    <div className={s.modal} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className={s.modalCard}>
        <div className={s.modalHead}>
          <div>
            <h2 className={s.modalTitle}>{t.payTitle}</h2>
            <p className={s.modalSub}>{plan.name} — {plan.price} {plan.cur}</p>
          </div>
          <button className={s.modalClose} onClick={onClose}>✕</button>
        </div>
        {done ? (
          <div className={s.paySuccess}>{t.paySuccess}</div>
        ) : (
          <div className={s.payForm}>
            <Field label={t.cardNum}>
              <input className={s.inp} placeholder="0000 0000 0000 0000" value={card} onChange={e=>setCard(formatCard(e.target.value))} maxLength={19}/>
            </Field>
            <div className={s.payRow}>
              <Field label={t.expiry}>
                <input className={s.inp} placeholder="MM/YY" value={exp} onChange={e=>setExp(formatExp(e.target.value))} maxLength={5}/>
              </Field>
              <Field label={t.cvv}>
                <input className={s.inp} placeholder="•••" value={cvv} onChange={e=>setCvv(e.target.value.replace(/\D/g,'').slice(0,3))} maxLength={3}/>
              </Field>
            </div>
            <div className={s.payBtns}>
              <button className={s.ghostBtn} onClick={onClose}>{t.cancel}</button>
              <button className={s.bigBtn} onClick={pay} disabled={loading}>
                {loading?<span className={s.spin}/>:`${t.pay} ${plan.price} ${plan.cur}`}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// AUTH SCREEN
// ═══════════════════════════════════════════════════════════════════════════════
function AuthScreen({ onAuth, lang, setLang, theme, setTheme }){
  const t = T[lang]
  const [view,setView]=useState('landing')
  const [tab,setTab]=useState('login')
  const [form,setForm]=useState({name:'',email:'',pass:'',pass2:''})
  const [errs,setErrs]=useState({})
  const [loading,setLoading]=useState(false)

  const setF=(k,v)=>{ setForm(f=>({...f,[k]:v})); setErrs(e=>({...e,[k]:''})) }

  const validate=()=>{
    const e={}
    if(tab==='register'&&!form.name.trim()) e.name=t.nameErr
    if(!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) e.email=t.emailErr
    if(form.pass.length<6) e.pass=t.passErr
    if(tab==='register'&&form.pass!==form.pass2) e.pass2=t.pass2Err
    return e
  }

  const submit=async()=>{
    const e=validate()
    if(Object.keys(e).length){setErrs(e);return}
    setLoading(true)
    await new Promise(r=>setTimeout(r,1100))
    onAuth({name:form.name||form.email.split('@')[0],email:form.email,joinedAt:Date.now()})
  }

  if(view==='landing') return(
    <div className={`${s.landing} ${theme==='light'?s.landingLight:''}`}>
      <Orbs theme={theme}/>
      <nav className={s.nav}>
        <Logo/>
        <div className={s.navR}>
          <LangThemeControls lang={lang} setLang={setLang} theme={theme} setTheme={setTheme}/>
          <button className={s.navBtn} onClick={()=>{setView('auth');setTab('login')}}>{t.login}</button>
          <button className={s.navPrimary} onClick={()=>{setView('auth');setTab('register')}}>{t.start}</button>
        </div>
      </nav>

      <section className={s.hero}>
        <div className={s.heroBadge}>{t.heroBadge}</div>
        <h1 className={s.heroH1}>
          {t.heroTitle1}<br/>
          <span className={s.heroGrad}>{t.heroTitle2}</span>
        </h1>
        <p className={s.heroP}>{t.heroDesc}</p>
        <div className={s.heroCtas}>
          <button className={s.bigBtn} onClick={()=>{setView('auth');setTab('register')}}>
            {t.diagnose} <Icon n="arrow"/>
          </button>
          <button className={s.ghostBtn} onClick={()=>{setView('auth');setTab('login')}}>
            {t.alreadyHave}
          </button>
        </div>
        <div className={s.heroStats}>
          {[['30',t.questions],['6',t.levels],['100%',t.personal]].map(([n,l])=>(
            <div key={l} className={s.heroStat}>
              <span className={s.heroN}>{n}</span>
              <span className={s.heroL}>{l}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={s.feats}>
        {[
          {i:'🧠',t:t.diagTitle,d:t.diagDesc},
          {i:'🗺️',t:t.routeTitle,d:t.routeDesc},
          {i:'📊',t:t.analyticsTitle,d:t.analyticsDesc},
          {i:'⚡',t:t.adaptTitle,d:t.adaptDesc},
          {i:'🏆',t:t.levelsTitle,d:t.levelsDesc},
          {i:'⏱️',t:t.timerTitle,d:t.timerDesc},
        ].map(f=>(
          <div key={f.t} className={s.featCard}>
            <span className={s.featI}>{f.i}</span>
            <strong className={s.featT}>{f.t}</strong>
            <p className={s.featD}>{f.d}</p>
          </div>
        ))}
      </section>

      <section className={s.levSec}>
        <h2 className={s.secH}>{t.yourLevel}</h2>
        <div className={s.levRow}>
          {LEVELS.map((lv,i)=>(
            <div key={lv.name} className={s.levChip} style={{'--c':lv.color,'--d':`${i*.09}s`}}>
              {lv.emoji} {lv.name}
            </div>
          ))}
        </div>
        <button className={s.bigBtn} style={{marginTop:36}} onClick={()=>{setView('auth');setTab('register')}}>
          {t.knowLevel}
        </button>
      </section>
    </div>
  )

  return(
    <div className={`${s.authPage} ${theme==='light'?s.authPageLight:''}`}>
      <Orbs theme={theme}/>
      <div className={s.authTopBar}>
        <button className={s.backBtn} onClick={()=>setView('landing')}>{t.back}</button>
        <LangThemeControls lang={lang} setLang={setLang} theme={theme} setTheme={setTheme}/>
      </div>
      <div className={s.authCard}>
        <Logo/>
        <h2 className={s.authH}>{tab==='login'?t.welcome:t.createAcc}</h2>
        <p className={s.authSub}>{tab==='login'?t.login:t.joinEdu}</p>
        <div className={s.authFs}>
          {tab==='register'&&(
            <Field label={t.name} err={errs.name}>
              <input className={`${s.inp} ${errs.name?s.inpE:''}`} placeholder={t.namePh} value={form.name} onChange={e=>setF('name',e.target.value)}/>
            </Field>
          )}
          <Field label={t.email} err={errs.email}>
            <input className={`${s.inp} ${errs.email?s.inpE:''}`} type="email" placeholder="you@example.com" value={form.email} onChange={e=>setF('email',e.target.value)}/>
          </Field>
          <Field label={t.password} err={errs.pass}>
            <input className={`${s.inp} ${errs.pass?s.inpE:''}`} type="password" placeholder="••••••••" value={form.pass} onChange={e=>setF('pass',e.target.value)}/>
          </Field>
          {tab==='register'&&(
            <Field label={t.confirmPass} err={errs.pass2}>
              <input className={`${s.inp} ${errs.pass2?s.inpE:''}`} type="password" placeholder="••••••••" value={form.pass2} onChange={e=>setF('pass2',e.target.value)}/>
            </Field>
          )}
          <button className={s.submitBtn} onClick={submit} disabled={loading}>
            {loading?<span className={s.spin}/>:tab==='login'?t.login:t.register}
          </button>
          <p className={s.switchP}>
            {tab==='login'?t.noAcc:t.hasAcc}
            <button className={s.switchLink} onClick={()=>{setTab(tt=>tt==='login'?'register':'login');setErrs({})}}>
              {tab==='login'?t.register:t.login}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

function Field({label,err,children}){
  return(
    <div className={s.field}>
      <label className={s.lbl}>{label}</label>
      {children}
      {err&&<span className={s.errTxt}>{err}</span>}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// DIAGNOSTIC TEST
// ═══════════════════════════════════════════════════════════════════════════════
const TOTAL_SECS = 25 * 60

function DiagTest({ onDone, theme }){
  const [qs]        = useState(()=>shuffle(QUESTIONS).slice(0,30))
  const [idx,setIdx]= useState(0)
  const [answers,setAnswers]=useState({})
  const [totalTime,setTotalTime]=useState(TOTAL_SECS)
  const [qTime,setQTime]=useState(0)
  const [phase,setPhase]=useState('q')
  const [inputV,setInputV]=useState('')
  const [matchSel,setMatchSel]=useState(null)
  const [matchDone,setMatchDone]=useState({})
  const tRef=useRef(null); const qRef=useRef(null)

  const q=qs[idx]

  useEffect(()=>{
    tRef.current=setInterval(()=>{
      setTotalTime(t=>{
        if(t<=1){ clearInterval(tRef.current); doFinish(); return 0 }
        return t-1
      })
    },1000)
    return()=>clearInterval(tRef.current)
  },[])

  useEffect(()=>{
    if(!q) return
    setQTime(q.time)
    clearInterval(qRef.current)
    if(phase==='q'){
      qRef.current=setInterval(()=>{
        setQTime(t=>{
          if(t<=1){ clearInterval(qRef.current); doSkip(); return 0 }
          return t-1
        })
      },1000)
    }
    return()=>clearInterval(qRef.current)
  },[idx,phase])

  const record=(val,ok,pts)=>{
    clearInterval(qRef.current)
    setAnswers(a=>({...a,[q.id]:{val,ok,pts}}))
    setPhase('fb')
  }

  const doSkip=()=>{ if(!answers[q?.id]) record(null,false,0); goNext() }

  const goNext=()=>{
    setPhase('q'); setInputV(''); setMatchSel(null); setMatchDone({})
    if(idx+1>=qs.length) doFinish()
    else setIdx(i=>i+1)
  }

  const doFinish=useCallback(()=>{
    clearInterval(tRef.current); clearInterval(qRef.current)
    const maxPts=QUESTIONS.reduce((s,q)=>s+q.pts,0)
    const scored=Object.values(answers).reduce((s,a)=>s+a.pts,0)
    const pct=Math.round((scored/maxPts)*100)
    onDone({answers,scored,totalPts:maxPts,pct,level:getLevel(pct)})
  },[answers])

  const fmtTime=sec=>`${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`

  const ans=answers[q?.id]
  const danger=totalTime<120

  const handleMatchClick=(side,val)=>{
    if(ans) return
    if(side==='left'){ setMatchSel(val); return }
    if(!matchSel) return
    const ok=!!q.pairs.find(p=>p.l===matchSel&&p.r===val)
    const newDone={...matchDone,[matchSel]:{r:val,ok}}
    setMatchDone(newDone); setMatchSel(null)
    if(Object.keys(newDone).length===q.pairs.length){
      const correctN=Object.values(newDone).filter(v=>v.ok).length
      record(newDone,correctN===q.pairs.length,Math.round(q.pts*correctN/q.pairs.length))
    }
  }

  if(!q) return null
  const scored=Object.values(answers).reduce((s,a)=>s+a.pts,0)
  const qPct=qTime/q.time

  return(
    <div className={`${s.testPage} ${theme==='light'?s.testPageLight:''}`}>
      <Orbs theme={theme}/>
      <header className={s.testHdr}>
        <Logo/>
        <div className={s.testProg}>
          <span className={s.testProgTxt}>{idx+1} / {qs.length}</span>
          <div className={s.testProgBar}><div className={s.testProgFill} style={{width:`${((idx+1)/qs.length)*100}%`}}/></div>
        </div>
        <div className={s.testTimers}>
          <div className={`${s.globalT} ${danger?s.tDanger:''}`}>
            <Icon n="clock"/> {fmtTime(totalTime)}
          </div>
          <div className={s.qTimerWrap}>
            <div className={s.qTimerFill} style={{width:`${qPct*100}%`,background:qTime<8?'var(--red)':qTime<15?'var(--yellow)':'var(--accent)'}}/>
            <span className={s.qTimerTxt}>{qTime}с</span>
          </div>
        </div>
      </header>

      <div className={s.testBody}>
        <div className={s.qCard} key={idx}>
          <div className={s.qTop}>
            <span className={s.qCat}>{q.cat}</span>
            <span className={s.qTypeBadge}>{q.type==='choice'?'Выбор':q.type==='input'?'Ввод':'Сопоставление'}</span>
            <span className={s.qPts}>+{q.pts} пт</span>
          </div>
          <h2 className={s.qQ}>{q.q}</h2>

          {q.type==='choice'&&(
            <div className={s.opts}>
              {shuffle(q.opts).map((opt,oi)=>{
                let cls=s.opt
                if(ans){
                  if(opt===q.ans) cls=`${s.opt} ${s.optOk}`
                  else if(opt===ans.val&&!ans.ok) cls=`${s.opt} ${s.optBad}`
                  else cls=`${s.opt} ${s.optDim}`
                }
                return(
                  <button key={opt} className={cls} onClick={()=>!ans&&record(opt,opt===q.ans,opt===q.ans?q.pts:0)} disabled={!!ans}>
                    <span className={s.optL}>{String.fromCharCode(65+oi)}</span>
                    <span className={s.optTxt}>{opt}</span>
                    {ans&&opt===q.ans&&<span className={s.optMark} style={{color:'var(--green)'}}><Icon n="check"/></span>}
                    {ans&&opt===ans.val&&!ans.ok&&<span className={s.optMark} style={{color:'var(--red)'}}><Icon n="close"/></span>}
                  </button>
                )
              })}
            </div>
          )}

          {q.type==='input'&&(
            <div className={s.inputArea}>
              <div className={s.inputRow}>
                <input
                  className={`${s.qInp} ${ans?(ans.ok?s.qInpOk:s.qInpBad):''}`}
                  placeholder="Введите ваш ответ..."
                  value={ans?String(ans.val??''):inputV}
                  onChange={e=>setInputV(e.target.value)}
                  onKeyDown={e=>{ if(e.key==='Enter'&&!ans){ const ok=inputV.toLowerCase().trim()===q.ans.toLowerCase(); record(inputV,ok,ok?q.pts:0) } }}
                  disabled={!!ans} autoFocus
                />
                {!ans&&<button className={s.inpBtn} onClick={()=>{ const ok=inputV.toLowerCase().trim()===q.ans.toLowerCase(); record(inputV,ok,ok?q.pts:0) }}>Ответить</button>}
              </div>
              {ans&&(<div className={`${s.inpFb} ${ans.ok?s.fbOk:s.fbBad}`}>{ans.ok?<><Icon n="check"/> Правильно!</>:<><Icon n="close"/> Правильный ответ: <strong>{q.ans}</strong></>}</div>)}
            </div>
          )}

          {q.type==='match'&&(
            <div className={s.matchArea}>
              <div className={s.matchCols}>
                <div className={s.matchCol}>
                  {q.pairs.map(p=>{
                    const d=matchDone[p.l]
                    return(
                      <button key={p.l} className={`${s.matchItem} ${matchSel===p.l?s.matchSel:''} ${d?(d.ok?s.matchItemOk:s.matchItemBad):''}`} onClick={()=>handleMatchClick('left',p.l)} disabled={!!ans||!!d}>
                        {p.l}{d&&<span style={{marginLeft:'auto'}}>{d.ok?<Icon n="check"/>:<Icon n="close"/>}</span>}
                      </button>
                    )
                  })}
                </div>
                <div className={s.matchMid}>{q.pairs.map((_,i)=><div key={i} className={s.matchLine}>↔</div>)}</div>
                <div className={s.matchCol}>
                  {(()=>{
                    const rights=shuffle(q.pairs.map(p=>p.r))
                    return rights.map(r=>{
                      const matched=Object.entries(matchDone).find(([,v])=>v.r===r)
                      return(<button key={r} className={`${s.matchItem} ${matched?(matched[1].ok?s.matchItemOk:s.matchItemBad):matchSel?s.matchHov:''}`} onClick={()=>handleMatchClick('right',r)} disabled={!!ans||!!matched}>{r}</button>)
                    })
                  })()}
                </div>
              </div>
              {!ans&&<p className={s.matchHint}>{matchSel?`Выбрано: «${matchSel}» → кликните правую колонку`:'Кликните левую колонку, затем правую'}</p>}
            </div>
          )}

          {ans&&q.exp&&(
            <div className={`${s.expBox} ${ans.ok?s.expOk:s.expBad}`}>
              <strong>{ans.ok?`✅ Верно! +${ans.pts} баллов`:`❌ Неверно. +0 баллов`}</strong>
              <p>{q.exp}</p>
            </div>
          )}
        </div>

        <div className={s.testFoot}>
          <div className={s.testScoreRow}><span>Баллы:</span><strong style={{color:'var(--accent2)',fontSize:20}}>{scored}</strong></div>
          <div className={s.testBtns}>
            {!ans&&<button className={s.skipBtn} onClick={doSkip}>Пропустить</button>}
            {ans&&(<button className={s.nextBtn} onClick={goNext}>{idx+1<qs.length?'Следующий':'Завершить'} <Icon n="arrow"/></button>)}
          </div>
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// RESULTS
// ═══════════════════════════════════════════════════════════════════════════════
function Results({result,onContinue,theme,t}){
  const {scored,totalPts,pct,level}=result
  const plan=IT_PLANS[level.name]||IT_PLANS['Beginner']
  const [showPlan,setShowPlan]=useState(false)
  const [anim,setAnim]=useState(0)

  useEffect(()=>{
    let v=0
    const step=()=>{ v+=1.5; if(v>=pct){setAnim(pct);return} setAnim(Math.round(v)); requestAnimationFrame(step) }
    setTimeout(()=>requestAnimationFrame(step),500)
  },[])

  const circ=2*Math.PI*68

  return(
    <div className={`${s.resPage} ${theme==='light'?s.resPageLight:''}`}>
      <Orbs theme={theme}/>
      <div className={s.resCard}>
        <div className={s.resTop}>
          <div className={s.resEmoji}>{level.emoji}</div>
          <h1 className={s.resLevel} style={{color:level.color}}>{level.name}</h1>
          <p className={s.resDesc}>{level.desc}</p>
        </div>
        <div className={s.resCircle}>
          <svg width="160" height="160" viewBox="0 0 160 160">
            <circle cx="80" cy="80" r="68" fill="none" stroke="var(--surface2)" strokeWidth="10"/>
            <circle cx="80" cy="80" r="68" fill="none" stroke={level.color} strokeWidth="10" strokeDasharray={circ} strokeDashoffset={circ*(1-anim/100)} strokeLinecap="round" style={{transform:'rotate(-90deg)',transformOrigin:'80px 80px'}}/>
            <text x="80" y="74" textAnchor="middle" fill="var(--text1)" fontSize="26" fontWeight="800" fontFamily="Syne,sans-serif">{anim}%</text>
            <text x="80" y="96" textAnchor="middle" fill="var(--text3)" fontSize="12">{scored}/{totalPts} пт</text>
          </svg>
        </div>
        <div className={s.resLevels}>
          {LEVELS.map(lv=>(
            <div key={lv.name} className={`${s.resLev} ${lv.name===level.name?s.resLevOn:''}`} style={{'--c':lv.color}}>
              <span>{lv.emoji}</span><span>{lv.name}</span>
            </div>
          ))}
        </div>
        <div className={s.resCtas}>
          <button className={s.bigBtn} onClick={()=>setShowPlan(true)}>{t.myPlan}</button>
          <button className={s.ghostBtn} onClick={onContinue}>{t.toDash}</button>
        </div>
      </div>

      {showPlan&&(
        <div className={s.modal} onClick={e=>e.target===e.currentTarget&&setShowPlan(false)}>
          <div className={s.modalCard}>
            <div className={s.modalHead}>
              <div>
                <h2 className={s.modalTitle}>{t.personalRoute}</h2>
                <p className={s.modalSub}>{level.name} · {plan.weeks} {t.week}</p>
              </div>
              <button className={s.modalClose} onClick={()=>setShowPlan(false)}>✕</button>
            </div>
            <div className={s.planMods}>
              {plan.modules.map((m,i)=>(
                <div key={i} className={s.planMod} style={{'--mc':m.c,'--mi':`${i*.06}s`}}>
                  <div className={s.planModWk}>{t.wkLabel} {m.w}</div>
                  <div className={s.planModT}>{m.t}</div>
                  <div className={s.planTps}>{m.tp.map(tp=><span key={tp} className={s.planTp}>{tp}</span>)}</div>
                </div>
              ))}
            </div>
            <button className={s.bigBtn} style={{width:'100%',marginTop:20}} onClick={()=>{setShowPlan(false);onContinue()}}>{t.startLearning}</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════════
function Dashboard({user,result,onLogout,onRetake,lang,setLang,theme,setTheme}){
  const t = T[lang]
  const [pg,setPg]=useState('home')
  const [activeRoute, setActiveRoute] = useState('IT')
  const level=result?.level||LEVELS[0]
  const plan=getPlan(activeRoute, level.name)

  const nav=[
    {id:'home',   l:t.home,     ic:'home' },
    {id:'test',   l:t.tests,    ic:'test' },
    {id:'plan',   l:t.route,    ic:'map'  },
    {id:'tasks',  l:t.tasks,    ic:'task' },
    {id:'stats',  l:t.analytics,ic:'chart'},
    {id:'tariff', l:t.tariffs,  ic:'buy'  },
  ]

  return(
    <div className={`${s.dashWrap} ${theme==='light'?s.dashLight:''}`}>
      <Orbs theme={theme}/>
      <aside className={s.sb}>
        <div className={s.sbTop}>
          <Logo/>
          <nav className={s.sbNav}>
            {nav.map(n=>(
              <button key={n.id} className={`${s.sbItem} ${pg===n.id?s.sbOn:''}`} onClick={()=>setPg(n.id)}>
                <Icon n={n.ic}/> {n.l}
              </button>
            ))}
          </nav>
        </div>
        <div className={s.sbFoot}>
          <div className={s.sbUser}>
            <div className={s.sbAv}>{user.name[0].toUpperCase()}</div>
            <div>
              <div className={s.sbName}>{user.name}</div>
              <div className={s.sbLv} style={{color:level.color}}>{level.emoji} {level.name}</div>
            </div>
          </div>
          <div className={s.sbControls}>
            <LangThemeControls lang={lang} setLang={setLang} theme={theme} setTheme={setTheme}/>
          </div>
          <button className={s.sbLogout} onClick={onLogout}><Icon n="logout"/> {t.logout}</button>
        </div>
      </aside>

      <main className={s.dashMain}>
        {pg==='home'   &&<PageHome   user={user} level={level} plan={plan} result={result} go={setPg} onRetake={onRetake} t={t} activeRoute={activeRoute} setActiveRoute={setActiveRoute}/>}
        {pg==='test'   &&<PageTests  level={level} t={t}/>}
        {pg==='plan'   &&<PagePlan   plan={plan} level={level} t={t} activeRoute={activeRoute} setActiveRoute={setActiveRoute}/>}
        {pg==='tasks'  &&<PageTasks  level={level} t={t}/>}
        {pg==='stats'  &&<PageStats  result={result} level={level} t={t}/>}
        {pg==='tariff' &&<PageTariff t={t}/>}
      </main>
    </div>
  )
}

// ─── HOME ────────────────────────────────────────────────────────────────────
function PageHome({user,level,plan,result,go,onRetake,t,activeRoute,setActiveRoute}){
  const pct=result?.pct||0
  const scored=result?.scored||0
  const maxPts=result?.totalPts||1
  const nextLvIdx=Math.min(LEVELS.findIndex(l=>l.name===level.name)+1,5)
  const [routeOpen, setRouteOpen] = useState(false)

  return(
    <div className={s.pg}>
      <div className={s.pgHead}>
        <div>
          <h1 className={s.pgH1}>{t.hi}, {user.name}! 👋</h1>
          <p className={s.pgSub}>{t.ready}</p>
        </div>
        <div className={s.lvBadge} style={{borderColor:level.color+'55',background:level.color+'12'}}>
          <span style={{fontSize:26}}>{level.emoji}</span>
          <div>
            <div style={{fontWeight:700,color:'var(--text1)'}}>{level.name}</div>
            <div style={{color:'var(--text3)',fontSize:12}}>{t.yourLvl}</div>
          </div>
        </div>
      </div>

      <div className={s.cards}>
        {[
          {i:'🧠',t:t.diag,v:`${pct}%`,sub:`${scored}/${maxPts} ${t.pts}`,cb:t.retake,a:onRetake,vc:level.color},
          {i:'📚',tt:t.modulesInPlan,v:plan.modules.length,sub:`${plan.weeks} ${t.weeks}`,cb:t.watch,a:()=>go('plan')},
          {i:'⚡',tt:t.tasksCnt,v:5,sub:t.adaptive,cb:t.begin,a:()=>go('tasks')},
          {i:'🏆',tt:t.next||'Следующий',v:LEVELS[nextLvIdx].name,sub:level.name==='Advanced'?'Max!':'Keep going!',cb:t.analytics,a:()=>go('stats')},
        ].map((c,ci)=>(
          <div key={ci} className={s.card}>
            <div className={s.cardI}>{c.i}</div>
            <div className={s.cardT}>{c.t||c.tt}</div>
            <div className={s.cardV} style={{color:c.vc||'var(--accent2)'}}>{c.v}</div>
            <div className={s.cardS}>{c.sub}</div>
            <button className={s.cardBtn} onClick={c.a}>{c.cb}</button>
          </div>
        ))}
      </div>

      <div className={s.modSection}>
        <div className={s.modSectionHead}>
          <h2 className={s.secH2}>{t.planTitle} — {ROUTE_OPTIONS.find(r=>r.id===activeRoute)?.icon} {ROUTE_OPTIONS.find(r=>r.id===activeRoute)?.label}</h2>
          <div className={s.routePickWrap}>
            <button className={s.routePickBtn} onClick={()=>setRouteOpen(o=>!o)}>
              {t.chooseRoute} ▾
            </button>
            {routeOpen&&(
              <div className={s.routeDrop}>
                {ROUTE_OPTIONS.map(ro=>(
                  <button key={ro.id} className={`${s.routeDropItem} ${activeRoute===ro.id?s.routeDropOn:''}`} onClick={()=>{setActiveRoute(ro.id);setRouteOpen(false)}}>
                    {ro.icon} {ro.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className={s.modGrid}>
          {plan.modules.map((m,i)=>(
            <div key={i} className={s.modCard} style={{'--mc':m.c,'--d':`${i*.06}s`}}>
              <div className={s.modWk}>{t.wkLabel} {m.w}</div>
              <div className={s.modT}>{m.t}</div>
              <div className={s.modTps}>{m.tp.map(tp=><span key={tp} className={s.modTp}>{tp}</span>)}</div>
              <div className={s.modProg}>
                <div className={s.modProgBar}><div className={s.modProgFill} style={{width:`${i===0?65:i===1?30:0}%`,background:m.c}}/></div>
                <span style={{color:'var(--text3)',fontSize:12}}>{i===0?'65%':i===1?'30%':'0%'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── TESTS ───────────────────────────────────────────────────────────────────
function PageTests({level, t}){
  const [selectedDir, setSelectedDir] = useState(null)
  const [active,setActive]=useState(null)
  const [mq,setMq]=useState([])
  const [mi,setMi]=useState(0)
  const [ma,setMa]=useState({})
  const [done,setDone]=useState(false)
  const [iv,setIv]=useState('')
  const [matchSel, setMatchSel] = useState(null)
  const [matchDone, setMatchDone] = useState({})

  const startDir = (dir) => {
    setSelectedDir(dir)
  }

  const start=(lesson)=>{
    const pool = DIR_QUESTIONS[selectedDir?.id] || QUESTIONS.filter(q=>lesson.cats.some(c=>q.cat===c))
    setMq(shuffle(pool).slice(0,Math.min(lesson.n,pool.length)))
    setMi(0);setMa({});setDone(false);setIv('');setActive(lesson);setMatchSel(null);setMatchDone({})
  }

  const mAns=(id,val,ok,pts)=>setMa(a=>({...a,[id]:{val,ok,pts}}))
  const cur=mq[mi]

  const handleMatchClick=(side,val)=>{
    if(ma[cur?.id]) return
    if(side==='left'){ setMatchSel(val); return }
    if(!matchSel) return
    const ok=!!cur.pairs.find(p=>p.l===matchSel&&p.r===val)
    const newDone={...matchDone,[matchSel]:{r:val,ok}}
    setMatchDone(newDone); setMatchSel(null)
    if(Object.keys(newDone).length===cur.pairs.length){
      const correctN=Object.values(newDone).filter(v=>v.ok).length
      mAns(cur.id,newDone,correctN===cur.pairs.length,Math.round(cur.pts*correctN/cur.pairs.length))
    }
  }

  if(active&&!done) return(
    <div className={s.pg}>
      <div className={s.miniHdr}>
        <button className={s.backBtn2} onClick={()=>setActive(null)}>← {t.back||'Назад'}</button>
        <h2 style={{fontFamily:'var(--ff-d)',fontWeight:700,color:'var(--text1)'}}>{selectedDir?.icon} {active.t}</h2>
        <span className={s.miniProg}>{mi+1}/{mq.length}</span>
      </div>
      {cur&&(
        <div className={s.qCard} key={mi}>
          <div className={s.qTop}><span className={s.qCat}>{cur.cat}</span><span className={s.qPts}>+{cur.pts}</span></div>
          <h2 className={s.qQ}>{cur.q}</h2>
          {cur.type==='choice'&&(
            <div className={s.opts}>
              {shuffle(cur.opts).map((opt,oi)=>{
                const a=ma[cur.id];let cls=s.opt
                if(a){if(opt===cur.ans)cls=`${s.opt} ${s.optOk}`;else if(opt===a.val&&!a.ok)cls=`${s.opt} ${s.optBad}`;else cls=`${s.opt} ${s.optDim}`}
                return(<button key={opt} className={cls} onClick={()=>!a&&mAns(cur.id,opt,opt===cur.ans,opt===cur.ans?cur.pts:0)} disabled={!!a}>
                  <span className={s.optL}>{String.fromCharCode(65+oi)}</span>
                  <span className={s.optTxt}>{opt}</span>
                  {a&&opt===cur.ans&&<span style={{marginLeft:'auto',color:'var(--green)'}}><Icon n="check"/></span>}
                  {a&&opt===a.val&&!a.ok&&<span style={{marginLeft:'auto',color:'var(--red)'}}><Icon n="close"/></span>}
                </button>)
              })}
            </div>
          )}
          {cur.type==='input'&&(
            <div className={s.inputArea}>
              <div className={s.inputRow}>
                <input className={`${s.qInp} ${ma[cur.id]?(ma[cur.id].ok?s.qInpOk:s.qInpBad):''}`}
                  placeholder="Введите ответ..." value={ma[cur.id]?String(ma[cur.id].val??''):iv}
                  onChange={e=>setIv(e.target.value)}
                  onKeyDown={e=>{ if(e.key==='Enter'&&!ma[cur.id]){const ok=iv.toLowerCase().trim()===cur.ans.toLowerCase();mAns(cur.id,iv,ok,ok?cur.pts:0)} }}
                  disabled={!!ma[cur.id]}/>
                {!ma[cur.id]&&<button className={s.inpBtn} onClick={()=>{const ok=iv.toLowerCase().trim()===cur.ans.toLowerCase();mAns(cur.id,iv,ok,ok?cur.pts:0)}}>OK</button>}
              </div>
              {ma[cur.id]&&<div className={`${s.inpFb} ${ma[cur.id].ok?s.fbOk:s.fbBad}`}>{ma[cur.id].ok?<><Icon n="check"/> Верно!</>:<><Icon n="close"/> Ответ: <strong>{cur.ans}</strong></>}</div>}
            </div>
          )}
          {cur.type==='match'&&(
            <div className={s.matchArea}>
              <div className={s.matchCols}>
                <div className={s.matchCol}>
                  {cur.pairs.map(p=>{
                    const d=matchDone[p.l]
                    return(<button key={p.l} className={`${s.matchItem} ${matchSel===p.l?s.matchSel:''} ${d?(d.ok?s.matchItemOk:s.matchItemBad):''}`} onClick={()=>handleMatchClick('left',p.l)} disabled={!!ma[cur.id]||!!d}>{p.l}{d&&<span style={{marginLeft:'auto'}}>{d.ok?<Icon n="check"/>:<Icon n="close"/>}</span>}</button>)
                  })}
                </div>
                <div className={s.matchMid}>{cur.pairs.map((_,i)=><div key={i} className={s.matchLine}>↔</div>)}</div>
                <div className={s.matchCol}>
                  {shuffle(cur.pairs.map(p=>p.r)).map(r=>{
                    const matched=Object.entries(matchDone).find(([,v])=>v.r===r)
                    return(<button key={r} className={`${s.matchItem} ${matched?(matched[1].ok?s.matchItemOk:s.matchItemBad):matchSel?s.matchHov:''}`} onClick={()=>handleMatchClick('right',r)} disabled={!!ma[cur.id]||!!matched}>{r}</button>)
                  })}
                </div>
              </div>
              {!ma[cur.id]&&<p className={s.matchHint}>{matchSel?`Выбрано: «${matchSel}» → кликните правую`:'Кликните левую колонку, затем правую'}</p>}
            </div>
          )}
          {ma[cur.id]&&cur.exp&&<div className={`${s.expBox} ${ma[cur.id].ok?s.expOk:s.expBad}`}><strong>{ma[cur.id].ok?`✅ +${cur.pts}`:'❌ +0'}</strong><p>{cur.exp}</p></div>}
          <div className={s.testFoot}>
            <div className={s.testScoreRow}>Баллы: <strong style={{color:'var(--accent2)'}}>{Object.values(ma).reduce((s,a)=>s+(a.pts||0),0)}</strong></div>
            {ma[cur.id]&&<button className={s.nextBtn} onClick={()=>{setIv('');setMatchSel(null);setMatchDone({});if(mi+1>=mq.length)setDone(true);else setMi(i=>i+1)}}>{mi+1<mq.length?'Дальше':'Завершить'}<Icon n="arrow"/></button>}
          </div>
        </div>
      )}
    </div>
  )

  if(active&&done){
    const tot=Object.values(ma).reduce((s,a)=>s+(a.pts||0),0)
    const max=mq.reduce((s,q)=>s+q.pts,0)
    const pct=Math.round((tot/max)*100)
    return(
      <div className={s.pg}>
        <div className={s.miniRes}>
          <div style={{fontSize:72}}>{pct>=70?'🎉':'📚'}</div>
          <h2 style={{fontFamily:'var(--ff-d)',fontWeight:800,fontSize:28,color:'var(--text1)'}}>{selectedDir?.icon} {active.t}</h2>
          <div style={{fontSize:48,fontWeight:800,color:pct>=70?'var(--green)':'var(--yellow)',fontFamily:'var(--ff-d)'}}>{pct}%</div>
          <p style={{color:'var(--text2)'}}>{tot}/{max} баллов · {pct>=80?'Отлично!':pct>=60?'Хороший результат':'Повторите материал'}</p>
          <div style={{display:'flex',gap:12,marginTop:24,justifyContent:'center',flexWrap:'wrap'}}>
            <button className={s.bigBtn} onClick={()=>start(active)}>Пройти снова</button>
            <button className={s.ghostBtn} onClick={()=>setActive(null)}>К тестам</button>
          </div>
        </div>
      </div>
    )
  }

  // Direction selection
  if (!selectedDir) return (
    <div className={s.pg}>
      <h1 className={s.pgH1}>{t.testsByDir}</h1>
      <p className={s.pgSub}>{t.selectDir}</p>
      <div className={s.dirGrid}>
        {DIRECTIONS.map(dir => (
          <button key={dir.id} className={s.dirCard} style={{'--dc':dir.color}} onClick={()=>startDir(dir)}>
            <span className={s.dirIcon}>{dir.icon}</span>
            <span className={s.dirLabel}>{dir.label}</span>
            <span className={s.dirDesc}>{dir.desc}</span>
            <span className={s.dirCount}>{DIR_QUESTIONS[dir.id]?.length || 0} вопросов</span>
          </button>
        ))}
      </div>
    </div>
  )

  // Lessons for selected direction
  const dirLessons = [
    {id:1,t:`${selectedDir.label}: Основы`,d:`Базовые вопросы по ${selectedDir.label.toLowerCase()}`,cats:[selectedDir.id],n:5,ok:false,sc:0},
    {id:2,t:`${selectedDir.label}: Средний`,d:'Вопросы среднего уровня',cats:[selectedDir.id],n:5,ok:false,sc:0},
    {id:3,t:`${selectedDir.label}: Продвинутый`,d:'Сложные вопросы',cats:[selectedDir.id],n:Math.min(5,DIR_QUESTIONS[selectedDir.id]?.length||5),ok:false,sc:0},
  ]

  return(
    <div className={s.pg}>
      <div className={s.miniHdr}>
        <button className={s.backBtn2} onClick={()=>setSelectedDir(null)}>← Направления</button>
        <h2 style={{fontFamily:'var(--ff-d)',fontWeight:700,color:'var(--text1)'}}>{selectedDir.icon} {selectedDir.label}</h2>
      </div>
      <div className={s.testList}>
        {dirLessons.map(ls=>(
          <div key={ls.id} className={s.testRow}>
            <div>
              <div className={s.testRowT}>{ls.t}</div>
              <div className={s.testRowD}>{ls.d} · {ls.n} вопросов</div>
            </div>
            <button className={s.bigBtn} style={{padding:'10px 20px',fontSize:14}} onClick={()=>start(ls)}>
              {t.begin}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── PLAN ────────────────────────────────────────────────────────────────────
function PagePlan({plan,level,t,activeRoute,setActiveRoute}){
  const [routeOpen, setRouteOpen] = useState(false)
  return(
    <div className={s.pg}>
      <div className={s.planHead}>
        <div>
          <h1 className={s.pgH1}>{t.planTitle}</h1>
          <p className={s.pgSub}>{t.level_} {level.name} · {plan.weeks} {t.weeks}</p>
        </div>
        <div className={s.routePickWrap}>
          <button className={s.routePickBtn} onClick={()=>setRouteOpen(o=>!o)}>
            {ROUTE_OPTIONS.find(r=>r.id===activeRoute)?.icon} {ROUTE_OPTIONS.find(r=>r.id===activeRoute)?.label} ▾
          </button>
          {routeOpen&&(
            <div className={s.routeDrop}>
              {ROUTE_OPTIONS.map(ro=>(
                <button key={ro.id} className={`${s.routeDropItem} ${activeRoute===ro.id?s.routeDropOn:''}`} onClick={()=>{setActiveRoute(ro.id);setRouteOpen(false)}}>
                  {ro.icon} {ro.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className={s.timeline}>
        {plan.modules.map((m,i)=>(
          <div key={i} className={s.tlItem} style={{'--mc':m.c,'--d':`${i*.07}s`}}>
            <div className={s.tlDot}/>
            {i<plan.modules.length-1&&<div className={s.tlLine}/>}
            <div className={s.tlCard}>
              <div className={s.tlWk}>{t.wkLabel} {m.w}</div>
              <div className={s.tlT}>{m.t}</div>
              <div className={s.planTps}>{m.tp.map(tp=><span key={tp} className={s.planTp}>{tp}</span>)}</div>
              <div className={s.tlSt}>{i===0?t.inProgress:i===1?t.soon:t.locked}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── TASKS ───────────────────────────────────────────────────────────────────
function PageTasks({level, t}){
  const [activeTask, setActiveTask] = useState(null)
  const [taskQ, setTaskQ] = useState([])
  const [taskI, setTaskI] = useState(0)
  const [taskA, setTaskA] = useState({})
  const [taskDone, setTaskDone] = useState(false)
  const [iv, setIv] = useState('')

  const tasks=[
    {id:1,ic:'⚡',t:'5 задач на алгоритмы IT',diff:'Ваш уровень',pts:30,cats:['IT']},
    {id:2,ic:'📖',t:'Теория: замыкания JS',diff:'Теория IT',pts:10,cats:['IT']},
    {id:3,ic:'💻',t:'HTTP методы — мини-тест',diff:'Ваш уровень',pts:20,cats:['IT']},
    {id:4,ic:'🎯',t:'Логические задачи',diff:'Логика',pts:25,cats:['Логика']},
    {id:5,ic:'🌍',t:'Переводы с английского',diff:'Английский',pts:15,cats:['Английский']},
  ]
  const [done,setDone]=useState({})

  const startTask = (task) => {
    const pool = QUESTIONS.filter(q=>task.cats.some(c=>q.cat===c))
    setTaskQ(shuffle(pool).slice(0,5))
    setTaskI(0); setTaskA({}); setTaskDone(false); setIv(''); setActiveTask(task)
  }

  const cur = taskQ[taskI]
  const tAns = (id,val,ok,pts) => setTaskA(a=>({...a,[id]:{val,ok,pts}}))

  if (activeTask && !taskDone) return (
    <div className={s.pg}>
      <div className={s.miniHdr}>
        <button className={s.backBtn2} onClick={()=>setActiveTask(null)}>← Назад</button>
        <h2 style={{fontFamily:'var(--ff-d)',fontWeight:700,color:'var(--text1)'}}>{activeTask.ic} {activeTask.t}</h2>
        <span className={s.miniProg}>{taskI+1}/{taskQ.length}</span>
      </div>
      {cur && (
        <div className={s.qCard} key={taskI}>
          <div className={s.qTop}><span className={s.qCat}>{cur.cat}</span><span className={s.qPts}>+{cur.pts}</span></div>
          <h2 className={s.qQ}>{cur.q}</h2>
          {cur.type==='choice'&&(
            <div className={s.opts}>
              {shuffle(cur.opts).map((opt,oi)=>{
                const a=taskA[cur.id];let cls=s.opt
                if(a){if(opt===cur.ans)cls=`${s.opt} ${s.optOk}`;else if(opt===a.val&&!a.ok)cls=`${s.opt} ${s.optBad}`;else cls=`${s.opt} ${s.optDim}`}
                return(<button key={opt} className={cls} onClick={()=>!a&&tAns(cur.id,opt,opt===cur.ans,opt===cur.ans?cur.pts:0)} disabled={!!a}>
                  <span className={s.optL}>{String.fromCharCode(65+oi)}</span><span className={s.optTxt}>{opt}</span>
                  {a&&opt===cur.ans&&<span style={{marginLeft:'auto',color:'var(--green)'}}><Icon n="check"/></span>}
                  {a&&opt===a.val&&!a.ok&&<span style={{marginLeft:'auto',color:'var(--red)'}}><Icon n="close"/></span>}
                </button>)
              })}
            </div>
          )}
          {cur.type==='input'&&(
            <div className={s.inputArea}>
              <div className={s.inputRow}>
                <input className={`${s.qInp} ${taskA[cur.id]?(taskA[cur.id].ok?s.qInpOk:s.qInpBad):''}`} placeholder="Введите ответ..." value={taskA[cur.id]?String(taskA[cur.id].val??''):iv} onChange={e=>setIv(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!taskA[cur.id]){const ok=iv.toLowerCase().trim()===cur.ans.toLowerCase();tAns(cur.id,iv,ok,ok?cur.pts:0)}}} disabled={!!taskA[cur.id]}/>
                {!taskA[cur.id]&&<button className={s.inpBtn} onClick={()=>{const ok=iv.toLowerCase().trim()===cur.ans.toLowerCase();tAns(cur.id,iv,ok,ok?cur.pts:0)}}>OK</button>}
              </div>
              {taskA[cur.id]&&<div className={`${s.inpFb} ${taskA[cur.id].ok?s.fbOk:s.fbBad}`}>{taskA[cur.id].ok?<><Icon n="check"/> Верно!</>:<><Icon n="close"/> Ответ: <strong>{cur.ans}</strong></>}</div>}
            </div>
          )}
          {taskA[cur.id]&&cur.exp&&<div className={`${s.expBox} ${taskA[cur.id].ok?s.expOk:s.expBad}`}><strong>{taskA[cur.id].ok?`✅ +${cur.pts}`:'❌ +0'}</strong><p>{cur.exp}</p></div>}
          <div className={s.testFoot}>
            <div className={s.testScoreRow}>Баллы: <strong style={{color:'var(--accent2)'}}>{Object.values(taskA).reduce((s,a)=>s+(a.pts||0),0)}</strong></div>
            {taskA[cur.id]&&<button className={s.nextBtn} onClick={()=>{setIv('');if(taskI+1>=taskQ.length)setTaskDone(true);else setTaskI(i=>i+1)}}>{taskI+1<taskQ.length?'Дальше':'Завершить'}<Icon n="arrow"/></button>}
          </div>
        </div>
      )}
    </div>
  )

  if (activeTask && taskDone) {
    const tot=Object.values(taskA).reduce((s,a)=>s+(a.pts||0),0)
    const max=taskQ.reduce((s,q)=>s+q.pts,0)
    const pct=Math.round((tot/max)*100)
    return (
      <div className={s.pg}>
        <div className={s.miniRes}>
          <div style={{fontSize:72}}>{pct>=70?'🎉':'📚'}</div>
          <h2 style={{fontFamily:'var(--ff-d)',fontWeight:800,fontSize:28,color:'var(--text1)'}}>{activeTask.ic} {activeTask.t}</h2>
          <div style={{fontSize:48,fontWeight:800,color:pct>=70?'var(--green)':'var(--yellow)',fontFamily:'var(--ff-d)'}}>{pct}%</div>
          <p style={{color:'var(--text2)'}}>{tot}/{max} баллов · {pct>=80?'Отлично!':pct>=60?'Хорошо':'Повторите материал'}</p>
          <div style={{display:'flex',gap:12,marginTop:24,justifyContent:'center',flexWrap:'wrap'}}>
            <button className={s.bigBtn} onClick={()=>startTask(activeTask)}>Пройти снова</button>
            <button className={s.ghostBtn} onClick={()=>{setActiveTask(null);setDone(d=>({...d,[activeTask.id]:true}))}}>К заданиям</button>
          </div>
        </div>
      </div>
    )
  }

  return(
    <div className={s.pg}>
      <h1 className={s.pgH1}>{t.adaptTasks}</h1>
      <p className={s.pgSub}>{t.adaptFor} {level.name}</p>
      <div className={s.taskList}>
        {tasks.map(task=>(
          <div key={task.id} className={`${s.taskRow} ${done[task.id]?s.taskRowDone:''}`}>
            <div className={s.taskIco}>{task.ic}</div>
            <div style={{flex:1}}>
              <div className={s.taskT}>{task.t}</div>
              <div className={s.taskMeta}>{task.diff} · +{task.pts} баллов</div>
            </div>
            <button className={s.bigBtn} style={{padding:'10px 22px',fontSize:14}} onClick={()=>startTask(task)}>
              {done[task.id]?t.repeat||'Повторить':t.begin}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── ANALYTICS ───────────────────────────────────────────────────────────────
function PageStats({result,level,t}){
  const pct=result?.pct||0
  const cats=['IT','Логика','Математика','Английский','История','Наука']
  const catScores={'IT':72,'Логика':65,'Математика':58,'Английский':80,'История':70,'Наука':55}
  const weeks=['Нед 1','Нед 2','Нед 3','Нед 4','Нед 5','Нед 6']
  const progW=[15,28,42,55,63,pct]

  return(
    <div className={s.pg}>
      <h1 className={s.pgH1}>{t.analytics}</h1>
      <p className={s.pgSub}>{t.byCategory}</p>
      <div className={s.statsGrid}>
        <div className={s.statCard}>
          <h3 className={s.statCardH}>{t.totalResult}</h3>
          <div className={s.bigScore} style={{color:level.color}}>{pct}%</div>
          <div style={{color:'var(--text3)',marginBottom:16}}>{result?.scored||0} / {result?.totalPts||0} баллов</div>
          <div className={s.levelBar}><div className={s.levelBarFill} style={{width:`${pct}%`,background:level.color}}/></div>
          <div className={s.levelBarLbl}><span>0</span><span style={{color:level.color,fontWeight:700}}>{level.emoji} {level.name}</span><span>100</span></div>
        </div>
        <div className={s.statCard}>
          <h3 className={s.statCardH}>{t.byCategory}</h3>
          {cats.map(c=>(
            <div key={c} className={s.catRow}>
              <span className={s.catN}>{c}</span>
              <div className={s.catB}><div className={s.catBFill} style={{width:`${catScores[c]}%`,background:level.color}}/></div>
              <span className={s.catPct}>{catScores[c]}%</span>
            </div>
          ))}
        </div>
        <div className={s.statCard} style={{gridColumn:'1/-1'}}>
          <h3 className={s.statCardH}>{t.progress}</h3>
          <div className={s.barChart}>
            {weeks.map((w,i)=>(
              <div key={w} className={s.barCol}>
                <div className={s.barColInner}><div className={s.bar} style={{height:`${progW[i]}%`,background:`linear-gradient(0deg,${level.color},${level.color}99)`}}/></div>
                <div className={s.barLbl}>{w}</div>
                <div className={s.barVal}>{progW[i]}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── TARIFF ──────────────────────────────────────────────────────────────────
function PageTariff({t}){
  const [chosen,setChosen]=useState(null)
  const [payPlan,setPayPlan]=useState(null)
  const [showContact,setShowContact]=useState(false)
  const [contactForm,setContactForm]=useState({name:'',email:'',msg:''})
  const [contactSent,setContactSent]=useState(false)

  const plans=[
    {id:'free', name:'Free',  price:'0',    cur:'₽/мес',feats:['Диагностический тест','Базовый план','5 заданий в день'],bad:['Неограниченные тесты','AI-ментор','Сертификат'],cta:t.current,dis:true},
    {id:'pro',  name:'Pro',   price:'990',  cur:'₽/мес',feats:['Всё из Free','Неограниченные тесты','Подробная аналитика','Приоритетная поддержка','Загрузка офлайн'],bad:['AI-ментор','Сертификат'],cta:t.choosePro,hot:true},
    {id:'ultra',name:'Ultra', price:'2490', cur:'₽/мес',feats:['Всё из Pro','AI-ментор 24/7','Персональный куратор','Сертификат об окончании','Офлайн-доступ','Карьерный трекер'],bad:[],cta:t.chooseUltra},
  ]

  const sendContact = async () => {
    await new Promise(r=>setTimeout(r,800))
    setContactSent(true)
  }

  return(
    <div className={s.pg}>
      <h1 className={s.pgH1}>{t.tariffTitle}</h1>
      <p className={s.pgSub}>{t.tariffSub}</p>
      <div className={s.tariffGrid}>
        {plans.map(p=>(
          <div key={p.id} className={`${s.tariffCard} ${p.hot?s.tariffHot:''} ${chosen===p.id?s.tariffOn:''}`}>
            {p.hot&&<div className={s.tariffBadge}>{t.popular}</div>}
            <div className={s.tariffName}>{p.name}</div>
            <div className={s.tariffPrice}>{p.price}<span className={s.tariffCur}> {p.cur}</span></div>
            <ul className={s.tariffFs}>
              {p.feats.map(f=><li key={f} className={s.tariffF}><span style={{color:'var(--green)'}}>✓</span> {f}</li>)}
              {p.bad.map(f=><li key={f} className={`${s.tariffF} ${s.tariffFOff}`}><span style={{color:'var(--text3)'}}>✗</span> {f}</li>)}
            </ul>
            <button
              className={p.dis?s.ghostBtn:s.bigBtn}
              style={{width:'100%'}}
              disabled={p.dis}
              onClick={()=>{ if(!p.dis){ if(chosen===p.id){setChosen(null)}else{setPayPlan(p)} } }}
            >
              {chosen===p.id?t.chosen:p.cta}
            </button>
          </div>
        ))}
      </div>

      {/* Contact section */}
      <div className={s.contactSection}>
        <button className={s.contactToggle} onClick={()=>setShowContact(o=>!o)}>
          💬 {t.contactUs} {showContact?'▲':'▼'}
        </button>
        {showContact&&(
          <div className={s.contactCard}>
            <div className={s.contactInfo}>
              <h3 className={s.contactH}>{t.contactUs}</h3>
              <p style={{color:'var(--text3)',marginBottom:20}}>{t.contactDesc}</p>
              <div className={s.contactItem}><span className={s.contactIcon}>📍</span><div><div className={s.contactLabel}>{t.address}</div><div className={s.contactVal}>{t.addressVal}</div></div></div>
              <div className={s.contactItem}><span className={s.contactIcon}>📞</span><div><div className={s.contactLabel}>{t.phone}</div><div className={s.contactVal}>{t.phoneVal}</div></div></div>
              <div className={s.contactItem}><span className={s.contactIcon}>✉️</span><div><div className={s.contactLabel}>{t.emailC}</div><div className={s.contactVal}>{t.emailVal}</div></div></div>
              <div className={s.contactItem}><span className={s.contactIcon}>🕐</span><div><div className={s.contactLabel}>{t.workHours}</div><div className={s.contactVal}>{t.workHoursVal}</div></div></div>
            </div>
            <div className={s.contactForm}>
              <h3 className={s.contactH}>{t.sendMsg}</h3>
              {contactSent?(
                <div className={s.sentMsg}>{t.sent}</div>
              ):(
                <>
                  <Field label={t.yourName}>
                    <input className={s.inp} value={contactForm.name} onChange={e=>setContactForm(f=>({...f,name:e.target.value}))} placeholder={t.yourName}/>
                  </Field>
                  <Field label={t.yourEmail}>
                    <input className={s.inp} type="email" value={contactForm.email} onChange={e=>setContactForm(f=>({...f,email:e.target.value}))} placeholder="you@example.com"/>
                  </Field>
                  <Field label={t.message}>
                    <textarea className={`${s.inp} ${s.textarea}`} value={contactForm.msg} onChange={e=>setContactForm(f=>({...f,msg:e.target.value}))} placeholder={t.message} rows={4}/>
                  </Field>
                  <button className={s.bigBtn} style={{width:'100%',marginTop:8}} onClick={sendContact}>{t.send}</button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {payPlan&&(
        <PayModal plan={payPlan} t={t} onClose={()=>setPayPlan(null)} onSuccess={(id)=>{setChosen(id);setPayPlan(null)}}/>
      )}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT
// ═══════════════════════════════════════════════════════════════════════════════
export default function EduNova(){
  const [screen,setScreen]=useState('loading')
  const [user,setUser]=useState(null)
  const [result,setResult]=useState(null)
  const [lang, setLang] = useState('ru')
  const [theme, setTheme] = useState('dark')
  const t = T[lang]

  useEffect(()=>{
    const u=ls('en_u'); const r=ls('en_r')
    const savedLang=ls('en_lang'); const savedTheme=ls('en_theme')
    if(savedLang) setLang(savedLang)
    if(savedTheme) setTheme(savedTheme)
    if(u){ setUser(u); setResult(r); setScreen('dash') }
    else setScreen('auth')
  },[])

  useEffect(()=>{ ls('en_lang',lang) },[lang])
  useEffect(()=>{ ls('en_theme',theme) },[theme])

  // Apply theme to body
  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme)
  },[theme])

  const doAuth=(u)=>{ ls('en_u',u); setUser(u); setScreen('test') }
  const doTestDone=(r)=>{ ls('en_r',r); setResult(r); setScreen('results') }
  const doContinue=()=>setScreen('dash')
  const doLogout=()=>{ ls('en_u',null); ls('en_r',null); setUser(null); setResult(null); setScreen('auth') }
  const doRetake=()=>setScreen('test')

  if(screen==='loading') return(
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',background:'#07080f',flexDirection:'column',gap:16}}>
      <div style={{fontSize:52,animation:'spin 1s linear infinite',display:'inline-block'}}>⬡</div>
      <div style={{color:'#6c63ff',fontFamily:'sans-serif',fontSize:18,fontWeight:700}}>EduNova</div>
    </div>
  )

  return(
    <>
      {screen==='auth'    &&<AuthScreen onAuth={doAuth} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme}/>}
      {screen==='test'    &&<DiagTest   onDone={doTestDone} theme={theme}/>}
      {screen==='results' &&result&&<Results result={result} onContinue={doContinue} theme={theme} t={t}/>}
      {screen==='dash'    &&user  &&<Dashboard user={user} result={result} onLogout={doLogout} onRetake={doRetake} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme}/>}
    </>
  )
}