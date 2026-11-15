// Рубрики блога и фото статей (поле image — ключ фото клуба).
import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

export const rubrics: Record<string, { name: string; lead: string; zone?: string }> = {
  bassejn: { name: 'Бассейн', lead: 'Как научиться плавать, техника, тренировки в воде и плавание для здоровья.', zone: '/zones/pools/' },
  termy: { name: 'Термы и сауна', lead: 'Соляная сауна, спа и восстановление после тренировок: польза и правила.', zone: '/zones/thermal/' },
  zal: { name: 'Тренажёрный зал', lead: 'Программы, техника упражнений, кардио и силовые для новичков и опытных.', zone: '/zones/gym/' },
  gruppovye: { name: 'Групповые и сайкл', lead: 'Как выбрать групповые тренировки, сайкл, функциональный тренинг и растяжка.', zone: '/zones/group/' },
  edinoborstva: { name: 'Единоборства', lead: 'Бокс и единоборства для взрослых и детей: с чего начать.', zone: '/zones/fight/' },
  yoga: { name: 'Йога и пилатес', lead: 'Йога и пилатес для начинающих: гибкость, осанка и дыхание.', zone: '/zones/yoga/' },
  deti: { name: 'Детям', lead: 'Плавание, секции и развитие детей: советы родителям.', zone: '/kids/' },
  zdorove: { name: 'Питание и здоровье', lead: 'Питание, сон, восстановление и привычки, которые помогают тренироваться.' },
  klub: { name: 'Клуб и Хабаровск', lead: 'Как выбрать фитнес-клуб в Хабаровске и что входит в премиальный фитнес.' },
};

const juicy = import.meta.glob<{ default: ImageMetadata }>('../assets/juicy/*.jpg', { eager: true });
const orig = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });
export const photoByKey = (key: string): ImageMetadata =>
  (juicy[`../assets/juicy/${key}.jpg`] ?? orig[`../assets/photos/${key}.jpg`] ?? juicy['../assets/juicy/pool-indoor.jpg']).default;

// Обложка статьи: фото из набора рубрики, чтобы карточки не повторялись (выбор по slug стабилен)
const POOL: Record<string, string[]> = {
  bassejn: ['pool-indoor', 'pool-outdoor', 'thermal-pool', 'kids-pool-3'],
  termy: ['salt-sauna', 'thermal-pool', 'lounge', 'pool-indoor'],
  zal: ['gym-weights', 'gym-treadmills', 'gym-cardio', 'trainer'],
  gruppovye: ['studio', 'gym-cardio', 'pilates', 'gym-treadmills'],
  edinoborstva: ['fight', 'trainer', 'gym-weights'],
  yoga: ['pilates', 'studio', 'lounge'],
  deti: ['kids-pool-1', 'kids-pool-2', 'kids-pool-3', 'kids-pool-4', 'kids-pool-5'],
  zdorove: ['lounge', 'gym-treadmills', 'pool-outdoor', 'pilates', 'roof'],
  klub: ['lounge', 'roof', 'pool-outdoor', 'gym-treadmills', 'thermal-pool', 'pool-indoor'],
};
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export const coverOf = (p: { id: string; data: { rubric: string } }): ImageMetadata => {
  const pool = POOL[p.data.rubric] ?? POOL.klub;
  return photoByKey(pool[hash(p.id) % pool.length]);
};

export type Post = CollectionEntry<'blog'>;
export async function posts(): Promise<Post[]> {
  return (await getCollection('blog')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export const fmtDate = (d: Date) => d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
// сколько минут читать (≈180 слов в минуту)
export const readMin = (body = '') => Math.max(2, Math.round(body.split(/\s+/).length / 180));
