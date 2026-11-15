// Единый источник фактов о клубе. Всё взято с fcriverclub.ru (снято 12.11.2026, см. docs/source/).
// Цен на старом сайте нет: не придумываем, пишем «стоимость уточните у менеджера».

export const SITE_URL = ((import.meta.env.PUBLIC_SITE_URL as string | undefined) || 'https://fcriverclub.ru').replace(/\/$/, '');

// Пока сайт — превью: все страницы закрыты от индексации. Перед запуском поставить false.
export const PREVIEW = true;

// Аналитика со старого сайта (снято с fcriverclub.ru на Тильде, docs/source/home.html):
// Метрика 94603976 (там же подмена номера tag_phono.js: 72-82-92 → 290-30-82), Calltouch mod_id r2kmsp7t.
// На превью выключено. Вебвизор и Google Search Console не подключаем.
export const analytics = { on: !PREVIEW, ym: 94603976, ctMod: 'r2kmsp7t' };

export const site = {
  name: 'River Club',
  fullName: 'Фитнес-клуб River Club',
  tagline: 'Премиальный фитнес-клуб для самых требовательных',
  network: 'сеть фитнес-клубов «Наутилус»',
  city: 'Хабаровск',
  address: {
    street: 'ул. Советская, 1 к4',
    full: '680028, г. Хабаровск, ул. Советская, 1 к4',
    postalCode: '680028',
    locality: 'Хабаровск',
    region: 'Хабаровский край',
  },
  // В исходном HTML старого сайта стоит 72-82-92; после загрузки скрипт подменяет его на +7 (421) 290-30-82
  // (похоже на коллтрекинг). Уточнить у клуба, какой номер показывать: docs/launch-checklist.md.
  phone: { display: '+7 (4212) 72-82-92', href: 'tel:+74212728292' },
  whatsapp: 'https://wa.me/79241015454',
  email: 'river_club@kb.ru',
  hours: { days: 'Пн–Вс', time: '06:30–23:00', note: 'без выходных' },
  socials: {
    vk: 'https://vk.com/riverclubkhv',
  },
  app: {
    name: 'River Fitness App',
    appStore: 'https://apps.apple.com/us/app/river/id1570503479',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.itrack.river359532',
    features: ['Актуальное расписание', 'Быстрая запись и отмена', 'Напоминания о предстоящей тренировке', 'Контроль срока действия абонементов и услуг'],
  },
  kidsSchedule: 'https://drive.google.com/file/d/1Mql2YuWfOS_q6hgwq5GHWnAoN-n6XYoO/view?usp=sharing',
  birthdayTariffs: 'https://drive.google.com/file/d/1x1t0X0ESFdpvDyiTOrAcOduXpbrzrd_u/view?usp=sharing',
  legal: {
    name: 'ООО «Спортинвест»',
    inn: '2724204411',
    kpp: '272401001',
    ogrn: '1152724006247',
    address: '680009, г. Хабаровск, проспект 60-летия Октября, 210, оф. 307',
  },
  mapQuery: 'Хабаровск, Советская улица, 1к4, River Club',
};

// Факты с главной старого сайта («О клубе»), дословно по смыслу
export const facts = [
  '5 000 м² для комфортных занятий',
  '3 этажа фитнеса',
  'Расположение в парковой зоне',
  'Уникальная система групповых тренировок',
  'Выделенная парковка',
  'Зона загара и клубных вечеринок на крыше',
  'Только премиальные тренажёры HOIST и Precor',
  'Закрытый и открытый бассейны',
  'Современная стилизация природных форм',
  'Детский клуб с 2 бассейнами',
];

export const nav = [
  { href: '/zones/', label: 'Зоны' },
  { href: '/kids/', label: 'River Kids' },
  { href: '/trainers/', label: 'Тренеры' },
  { href: '/schedule/', label: 'Расписание' },
  { href: '/price/', label: 'Клубные карты' },
  { href: '/blog/', label: 'Блог' },
  { href: '/contacts/', label: 'Контакты' },
];

// Предложение месяца со старого сайта. После даты until блок сам меняется на нейтральный текст.
export const offer = {
  title: '+60 дней фитнеса в подарок',
  until: '2026-11-15T23:59:59+10:00',
  untilText: 'Предложение действует до 15 ноября. Количество карт ограничено.',
  perks: ['Персональные привилегии', '3 персональные тренировки', '2 гостевых визита', '30 дней заморозки'],
};

export const news = [
  { date: 'Июнь 2025', title: 'Обновили пляжную зону с шезлонгами на крыше' },
  { date: 'Март 2025', title: 'Открыли соляную сауну с панелями из гималайской соли' },
  { date: 'Декабрь 2024', title: 'Запустили интенсивные тренировки с пульсометрами DexBee' },
];
