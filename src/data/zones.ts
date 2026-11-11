// Зоны клуба. Факты только с fcriverclub.ru: никаких размеров дорожек, количества тренажёров и цен.
import type { ImageMetadata } from 'astro';
import poolIndoor from '../assets/photos/pool-indoor.jpg';
import poolOutdoor from '../assets/photos/pool-outdoor.jpg';
import thermalPool from '../assets/photos/thermal-pool.jpg';
import saltSauna from '../assets/photos/salt-sauna.jpg';
import gymWeights from '../assets/photos/gym-weights.jpg';
import gymCardio from '../assets/photos/gym-cardio.jpg';
import gymTreadmills from '../assets/photos/gym-treadmills.jpg';
import trainer from '../assets/photos/trainer.jpg';
import studio from '../assets/photos/studio.jpg';
import dexbee from '../assets/photos/dexbee.jpg';
import fight from '../assets/photos/fight.jpg';
import pilates from '../assets/photos/pilates.jpg';
import roof from '../assets/photos/roof.jpg';
import lounge from '../assets/photos/lounge.jpg';
import kidsPool from '../assets/photos/kids-pool-1.jpg';

export interface Zone {
  slug: string;
  num: string;
  title: string;
  short: string;
  lead: string;
  points: string[];
  photo: ImageMetadata;
  alt: string;
  gallery: { src: ImageMetadata; alt: string }[];
  href?: string;
}

export const zones: Zone[] = [
  {
    slug: 'pools',
    num: '01',
    title: 'Бассейны',
    short: 'Закрытый и открытый',
    lead: 'Два бассейна для взрослых: закрытый и открытый. Плавайте круглый год, а летом выходите на открытую воду.',
    points: ['Закрытый бассейн', 'Открытый бассейн', 'Рядом термальный комплекс', 'Отдельные 2 бассейна у детского клуба'],
    photo: poolIndoor,
    alt: 'Закрытый бассейн River Club',
    gallery: [
      { src: poolOutdoor, alt: 'Открытый бассейн River Club' },
      { src: poolIndoor, alt: 'Закрытый бассейн River Club' },
    ],
  },
  {
    slug: 'thermal',
    num: '02',
    title: 'Термальный комплекс',
    short: 'SPA и соляная сауна',
    lead: 'Восстановление после тренировки: SPA-комплекс и соляная сауна с панелями из гималайской соли.',
    points: ['Соляная сауна с гималайской солью (с марта 2025)', 'SPA-комплекс', 'Отдых после зала и бассейна'],
    photo: saltSauna,
    alt: 'Соляная сауна с панелями из гималайской соли',
    gallery: [
      { src: thermalPool, alt: 'SPA-зона с подсвеченной водой' },
      { src: saltSauna, alt: 'Соляная сауна' },
    ],
  },
  {
    slug: 'gym',
    num: '03',
    title: 'Тренажёрный зал',
    short: 'HOIST и Precor',
    lead: 'Только премиальные системы тренажёров HOIST и Precor: свободные веса, силовые тренажёры и большая кардиозона.',
    points: ['Тренажёры HOIST и Precor', 'Свободные веса', 'Кардиозона с видом на парк', 'Персональные тренировки'],
    photo: gymWeights,
    alt: 'Зона свободных весов в тренажёрном зале',
    gallery: [
      { src: gymTreadmills, alt: 'Беговые дорожки в кардиозоне' },
      { src: gymCardio, alt: 'Кардиотренажёры у панорамных окон' },
      { src: trainer, alt: 'Тренер помогает на тренажёре' },
    ],
  },
  {
    slug: 'group',
    num: '04',
    title: 'Групповые и сайкл',
    short: 'Своя система тренировок',
    lead: 'Уникальная система групповых тренировок, отдельный зал сайкл и интенсивные тренировки с пульсометрами DexBee.',
    points: ['Популярные направления групповых тренировок', 'Зал сайкл', 'Пульсометры DexBee (с декабря 2024)', 'Запись через приложение River Fitness'],
    photo: studio,
    alt: 'Зал групповых тренировок с панорамными окнами',
    gallery: [
      { src: studio, alt: 'Зал групповых тренировок' },
      { src: dexbee, alt: 'Тренировка с пульсометром' },
    ],
  },
  {
    slug: 'fight',
    num: '05',
    title: 'Бойцовский клуб',
    short: 'Единоборства',
    lead: 'Отдельный бойцовский клуб для тех, кто тренируется в перчатках. Направления и расписание подскажет администратор.',
    points: ['Бойцовский клуб для взрослых', 'Боевое самбо для детей 5–12 лет в River Kids'],
    photo: fight,
    alt: 'Тренировка по боксу',
    gallery: [{ src: fight, alt: 'Тренировка по боксу' }],
  },
  {
    slug: 'yoga',
    num: '06',
    title: 'Йога и пилатес',
    short: 'Для всех уровней',
    lead: 'Студия йоги и пилатеса для всех уровней подготовки: от первого занятия до уверенной практики.',
    points: ['Йога', 'Пилатес', 'Для всех уровней подготовки'],
    photo: pilates,
    alt: 'Занятие пилатесом с кольцами',
    gallery: [{ src: pilates, alt: 'Пилатес в студии' }],
  },
  {
    slug: 'roof',
    num: '07',
    title: 'Крыша',
    short: 'Загар и вечеринки',
    lead: 'На крыше — зона загара и клубных вечеринок. Летом 2025 года обновили пляжную зону с шезлонгами.',
    points: ['Зона загара', 'Шезлонги', 'Клубные вечеринки'],
    photo: roof,
    alt: 'Пляжная зона с шезлонгами на крыше',
    gallery: [
      { src: roof, alt: 'Шезлонги на крыше' },
      { src: lounge, alt: 'Зона отдыха с растениями' },
    ],
  },
  {
    slug: 'kids',
    num: '08',
    title: 'River Kids',
    short: 'Детский клуб, 2 бассейна',
    lead: 'Детский клуб с двумя бассейнами: водные программы, единоборства, танцы и тренировки от 5 лет.',
    points: [],
    photo: kidsPool,
    alt: 'Мама с дочкой в детском бассейне',
    gallery: [],
    href: '/kids/',
  },
];

export const zoneHref = (z: Zone) => z.href ?? `/zones/${z.slug}/`;
