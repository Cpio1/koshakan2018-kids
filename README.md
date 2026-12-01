# ЖШС «Қошақан-2018» бөбекжай балабақшасы — сайт

Одностраничный двуязычный (KZ / RU) сайт детского сада в стиле «Солнечная поляна»: дети, цветы, радуга, облака и зелёные холмы.
Next.js (App Router) + React + TypeScript + Tailwind CSS, статический экспорт —
работает на GitHub Pages, Vercel и любом статическом хостинге.

## Запуск

```bash
npm install        # первая установка (в CI используется npm ci)
npm run dev        # http://localhost:3000
npm run build      # статическая сборка в папку out/
npm run preview    # просмотр собранной папки out/ на http://localhost:4173
npm run typecheck  # проверка TypeScript
```

Требуется Node.js 20 или новее.

## Где менять содержимое

| Что | Файл |
| --- | --- |
| Название, адрес, телефон, Instagram, режим работы, группы, приёмы пищи | `data/kindergarten.ts` |
| Все тексты интерфейса на казахском и русском | `data/translations.ts` |
| Документы (ссылки Google Drive, Облако Mail.ru, PDF) | `data/documents.ts` |
| Настройки галереи | `data/gallery.ts` |

Казахский язык — основной (по умолчанию), выбор языка сохраняется в `localStorage`.

### Фотографии галереи

Положите файлы `.jpg`, `.jpeg`, `.png` или `.webp` в `public/images/gallery/` и запустите
`npm run dev` или `npm run build`. Скрипт `scripts/prepare-assets.mjs` сам создаст список фото
и уменьшенные WebP-копии. Порядок — по имени файла (`01.jpg`, `02.jpg`, …).
Подписи можно задать в `public/images/gallery/captions.json`:

```json
{ "01.jpg": { "kz": "Мерекелік ертеңгілік", "ru": "Праздничный утренник" } }
```

Пока фотографий нет, в разделе показывается временная композиция со ссылкой на Instagram.
Галерея остаётся компактной при любом количестве фото (страницы по 6 фото на десктопе и по 4 на телефоне).

### Главное фото первого экрана

Положите реальную фотографию детского сада в `public/images/main/` с именем
`main-page.jpg` (или `.jpeg`, `.png`, `.webp`) и пересоберите сайт — она заменит иллюстрацию
на первом экране, а облака, цветы и бабочки останутся вокруг рамки. Фото показывается целиком, в исходном качестве и с исходными пропорциями.

### Документы

Откройте `data/documents.ts` и добавьте объект с публичной ссылкой — карточка появится автоматически:

```ts
{ id: "charter", title: { kz: "Жарғы", ru: "Устав" }, type: "gdrive", url: "https://drive.google.com/..." }
```

PDF-файлы можно положить в `public/documents/` и указать `url: "/documents/file.pdf"`, `type: "pdf"`.
Документы с пустой ссылкой не показываются, поэтому неработающих кнопок не будет.

## Публикация

### GitHub Pages

1. Загрузите проект в репозиторий GitHub (ветка `main`).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Каждый push в `main` запускает `.github/workflows/deploy.yml`: `npm ci` → `npm run build` → публикация папки `out/`.

Префикс пути (`/<имя-репозитория>`) workflow берёт из `actions/configure-pages` автоматически —
название репозитория в коде не прописано. При подключении собственного домена
(Settings → Pages → Custom domain) префикс становится пустым, и сайт работает из корня домена.
Файл `.nojekyll` добавляется в `out/` при сборке.

Ручная сборка под GitHub Pages с префиксом:

```bash
NEXT_PUBLIC_BASE_PATH=/имя-репозитория npm run build
```

### Vercel

Импортируйте репозиторий — настройки по умолчанию подходят (Framework: Next.js, команда `npm run build`).
Переменные окружения не нужны.

### Обычный хостинг

Выполните `npm run build` и загрузите содержимое папки `out/` в корень сайта.

## Структура

```
app/            layout.tsx (шрифты, SEO), page.tsx, globals.css, icon.png, apple-icon.png
components/     Header, MobileMenu, Hero, About, Groups, Nutrition, Activities,
                Gallery, Documents, Contacts, Footer, Decorations, LanguageSwitcher
  header/       логотип, подсветка активного раздела
  hero/         HeroScene — иллюстрация луга / главное фото
  groups/       DesktopGroups, MobileGroups, GroupArt
  gallery/      DesktopGallery, MobileGallery, Lightbox
  ui/           кнопки, заголовки разделов, плавное появление, иконки соцсетей
data/           kindergarten.ts, translations.ts, gallery.ts, documents.ts
lib/            basePath для файлов, плавная прокрутка, блокировка прокрутки
public/images/  main/ kids/ decorations/ groups/ nutrition/ activities/ documents/ contacts/ gallery/
scripts/        prepare-assets.mjs (галерея и главное фото), postbuild.mjs (.nojekyll)
```

Десктопная и мобильная вёрстка — отдельные композиции (`DesktopHero` / `MobileHero`,
`DesktopGroups` / `MobileGroups`, `DesktopGallery` / `MobileGallery`, шапка и мобильное меню);
данные и переводы общие. Сайт работает только в светлой теме (`color-scheme: light`).

## Иллюстрации и шрифты

- **Мультяшные дети** — готовые иллюстрации [Openclipart](https://openclipart.org) (лицензия CC0,
  в основном автор oksmith), папка `public/images/kids/`. Источник каждого файла указан в
  `public/images/CREDITS.md`.
- **Цветы, бабочки, облака, игрушки, фрукты** — готовые 3D-изображения
  [Microsoft Fluent](https://github.com/microsoft/fluentui-emoji), лицензия MIT
  (`public/images/LICENSE-fluentui-emoji.txt`), подключены как файлы изображений.
- Все изображения хранятся локально в формате WebP. Изображения, созданные ИИ, не используются.
  SVG применяется только для фона: холмы, волны, радуга-дуга, солнечные лучи.
- В логотипе и значке сайта — улыбающееся солнышко (Microsoft Fluent).
- Шрифты (локально, через Fontsource, лицензия SIL OFL): **Balsamiq Sans** — заголовки,
  **Nunito** — основной текст, **Pangolin** — рукописные акценты. Все поддерживают
  казахские буквы Ә Ғ Қ Ң Ө Ұ Ү І Һ.
- Иллюстрации фруктов в разделе «Питание» декоративные и не являются меню детского сада.
