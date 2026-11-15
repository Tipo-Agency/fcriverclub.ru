// Данные главной (бежево-зелёная тема). Факты только с fcriverclub.ru: см. site.ts и zones.ts.
// Фото — сочная цветокоррекция исходников (scripts/juicy.py → src/assets/juicy/).
import type { ImageMetadata } from 'astro';
import poolIndoor from '../assets/juicy/pool-indoor.jpg';
import poolOutdoor from '../assets/juicy/pool-outdoor.jpg';
import thermal from '../assets/juicy/thermal-pool.jpg';
import sauna from '../assets/juicy/salt-sauna.jpg';
import weights from '../assets/juicy/gym-weights.jpg';
import treadmills from '../assets/juicy/gym-treadmills.jpg';
import studio from '../assets/juicy/studio.jpg';
import fight from '../assets/juicy/fight.jpg';
import pilates from '../assets/juicy/pilates.jpg';
import roof from '../assets/juicy/roof.jpg';
import kids1 from '../assets/juicy/kids-pool-1.jpg';
import kids2 from '../assets/juicy/kids-pool-2.jpg';
import kids3 from '../assets/juicy/kids-pool-3.jpg';
import kids5 from '../assets/juicy/kids-pool-5.jpg';
import lounge from '../assets/juicy/lounge.jpg';

export const photos = { poolIndoor, poolOutdoor, thermal, sauna, weights, treadmills, studio, fight, pilates, roof, kids1, kids2, kids3, kids5, lounge };

// Уровни клуба снизу вверх. Это схема уровней, а не поэтажный план (раскладку по этажам уточнить у клуба).
export interface Level { id: string; n: string; name: string; text: string; tags: string[]; photo: ImageMetadata; alt: string; href: string }
export const levels: Level[] = [
  { id: 'park', n: '01', name: 'Парк', text: 'Клуб стоит в парковой зоне. Во дворе открытый бассейн, рядом своя парковка.', tags: ['Парковая зона', 'Открытый бассейн', 'Выделенная парковка'], photo: poolOutdoor, alt: 'Открытый бассейн во дворе River Club', href: '/contacts/' },
  { id: 'kids', n: '02', name: 'River Kids', text: 'Детский клуб с двумя своими бассейнами и программами от 5 лет.', tags: ['2 детских бассейна', 'Водные программы', 'Единоборства', 'Танцы'], photo: kids2, alt: 'Тренер учит ребёнка плавать в бассейне River Kids', href: '/kids/' },
  { id: 'water', n: '03', name: 'Вода и термы', text: 'Закрытый бассейн, спа-бассейн и соляная сауна с панелями из гималайской соли.', tags: ['Закрытый бассейн', 'Спа-бассейн', 'Соляная сауна'], photo: thermal, alt: 'Спа-бассейн термального комплекса', href: '/zones/thermal/' },
  { id: 'fit', n: '04', name: 'Фитнес', text: 'Три этажа тренировок: зал HOIST и Precor, кардио, групповые, сайкл, йога и пилатес, бойцовский клуб.', tags: ['HOIST и Precor', 'Кардио', 'Сайкл', 'Йога и пилатес', 'Бойцовский клуб'], photo: treadmills, alt: 'Кардиозона с беговыми дорожками у окон', href: '/zones/gym/' },
  { id: 'roof', n: '05', name: 'Крыша', text: 'Зона загара с шезлонгами и место для клубных вечеринок.', tags: ['Зона загара', 'Шезлонги', 'Клубные вечеринки'], photo: roof, alt: 'Шезлонги на крыше River Club', href: '/zones/roof/' },
];

// Зоны для сот: slug совпадает с zones.ts (ссылка ведёт на страницу зоны)
export const combs = [
  { slug: 'pools', title: 'Бассейны', short: 'Закрытый и открытый', photo: poolIndoor },
  { slug: 'thermal', title: 'Термы', short: 'Спа-бассейн и соляная сауна', photo: sauna },
  { slug: 'gym', title: 'Тренажёрный зал', short: 'Только HOIST и Precor', photo: weights },
  { slug: 'group', title: 'Групповые и сайкл', short: 'Своя система тренировок', photo: studio },
  { slug: 'kids', title: 'River Kids', short: 'Детский клуб, 2 бассейна', photo: kids5 },
  { slug: 'yoga', title: 'Йога и пилатес', short: 'Для всех уровней', photo: pilates },
  { slug: 'fight', title: 'Бойцовский клуб', short: 'Единоборства', photo: fight },
  { slug: 'roof', title: 'Крыша', short: 'Загар и вечеринки', photo: roof },
];

export const numbers = [
  { v: 5000, text: '5 000', unit: 'м²', label: 'для занятий' },
  { v: 3, text: '3', unit: '', label: 'этажа фитнеса' },
  { v: 2, text: '2', unit: '', label: 'бассейна: закрытый и открытый' },
  { v: 0, text: '06:30', unit: '', label: 'открываемся каждый день, до 23:00' },
];
