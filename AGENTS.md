# River Club (fcriverclub.ru)

- Сайт фитнес-клуба River Club (сеть «Наутилус», Хабаровск, ООО «Спортинвест»). Astro 5, статический, без UI-фреймворков и библиотек анимации.
- Перед правкой интерфейса прочитай `DESIGN.md`.
- Факты о клубе меняются только в `src/data/*.ts|json`. Цен на старом сайте нет: не придумывать, писать «стоимость уточните у менеджера».
- Источник контента: `docs/source/` (снято с Тильды 12.11.2026). Тренеры — из прежней версии в репозитории Tipo-Agency/fcriverclub.ru (ветка main).
- Старые адреса Тильды (`/kids`, `/police`, `/kids/tproduct/*`) сохраняются редиректами в `astro.config.mjs`.
- Пока `PREVIEW = true` в `src/data/site.ts`: noindex на всех страницах и `Disallow: /` в robots.
- Превью: `npm run build && npm run serve` → http://localhost:8830. Скриншоты: `node scripts/shots.cjs`.
- Открытые вопросы перед запуском: `docs/launch-checklist.md`.
