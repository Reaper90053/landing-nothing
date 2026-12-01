# Nothing — Адаптивний лендінг (Лабораторна робота №10)

- **Варіант:** 2 (Nothing Landing Page)
- **Демо (GitHub Pages):** [https://reaper90053.github.io/landing-nothing/](https://reaper90053.github.io/landing-nothing/)
- **Макет Figma:** [Nothing Landing Page (320px / 744px / 1260px)](https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6802-139&p=f&t=hQVrNpGld06iBFlv-0)

---

## Команди запуску та розробки

```bash
# Встановлення залежностей проєкту
npm install

# Запуск локального сервера розробки (Vite)
npm run dev

# Збірка оптимізованої продакшн-версії у папку dist/
npm run build

# Локальний попередній перегляд зібраного проєкту
npm run preview

# Перевірка SCSS-стилів за допомогою Stylelint
npm run lint

# Автоматичне форматування коду через Prettier
npm run format

# Генерація адаптивних зображень (AVIF, WebP, JPG) через Sharp
npm run images
```

---

## Декомпозиція сторінки на BEM-блоки (Завдання 1)

Інтерфейс розбито на незалежні перевикористовувані BEM-компоненти, кожен із яких відповідає за власну зону відповідальності:

- **`c-page`** — кореневий контейнер сторінки, керування плавним скролом та блокуванням прокрутки при відкритому мобільному меню.
- **`c-header`** — верхня панель навігації з логотипом бренду, посиланням на дзвінок та кнопкою виклику меню (`c-header__logo`, `c-header__actions`, `c-header__icon`).
- **`c-menu`** — повноекранне виїзне меню навігації, реалізоване на чистому CSS без JavaScript через псевдоклас `:target` (`c-menu__top`, `c-menu__nav`, `c-menu__list`, `c-menu__link`, `c-menu__phone`, `c-menu__call`).
- **`c-hero`** — головний повноекранний блок (`full-bleed`) з фоновим адаптивним зображенням та акцентним заголовком (`c-hero__bg`, `c-hero__content`, `c-hero__title`).
- **`c-main` / `c-section`** — семантичний контейнер основного контенту та уніфіковані секції з адаптивними вертикальними відступами (`c-section__title`).
- **`c-recommended` / `c-product-card`** — вітрина рекомендованих товарів із картками продуктів (`c-product-card__media`, `c-product-card__img`, `c-product-card__title`, `c-product-card__desc`, `c-product-card__price`).
- **`c-categories` / `c-category`** — секція категорій товарів з асиметричними рядами карток (`c-category__grid`, `c-category__media`, `c-category__img`, `c-category__title`).
- **`c-button`** — універсальна інтерактивна кнопка зі станами наведення та фокусу (`c-button--primary`).
- **`c-banner`** — декоративний повноширинний банер-розділювач із макротекстурою (`c-banner__img`).
- **`c-about`** — інформаційна секція про бренд із двоколонковою розкладкою на планшеті та десктопі (`c-about__title`, `c-about__content`, `c-about__text`).
- **`c-contacts` / `c-field`** — секція зворотного зв'язку з формою та контактними даними компанії (`c-contacts__form`, `c-contacts__info`, `c-contacts__item`, `c-field__input`, `c-field__textarea`).

---

## Архітектура стилів (Завдання 2)

Стилі організовано за методологією **ITCSS (Inverted Triangle CSS)** у 7 послідовних шарів від загальних налаштувань до високоспецифічних утиліт у директорії `src/styles/`:

1. **`1-settings/_tokens.scss`** — дизайн-токени проєкту: SCSS-змінні та CSS Custom Properties для кольорів, типографіки (`Space Grotesk`, `Space Mono`), відступів, контрольних точок (`320px`, `744px`, `1260px`) і параметрів сітки.
2. **`2-tools/_mixins.scss`** — допоміжні міксини та функції: медіа-запити (`respond-to`), адаптивне масштабування шрифтів, стани `:hover` / `:focus-visible`.
3. **`3-generic/_reset.scss`** — скидання стандартних браузерних стилів (`box-sizing: border-box`, обнулення відступів).
4. **`4-elements/_base.scss`** — базове оформлення чистих HTML-тегів (`html`, `body`, `img`, `a`, `button`, `input`, `textarea`) без класів.
5. **`5-objects/_layout.scss`** — об'єкти розкладки без візуального оформлення: центрувальний контейнер `.o-container` та модульна CSS-сітка `.o-grid`.
6. **`6-components/*.scss`** — ізольовані стилі всіх BEM-блоків інтерфейсу (`_page.scss`, `_header.scss`, `_menu.scss`, `_hero.scss`, `_recommended.scss`, `_product-card.scss`, `_categories.scss`, `_category.scss`, `_button.scss`, `_banner.scss`, `_about.scss`, `_contacts.scss`, `_field.scss`).
7. **`7-utilities/_utilities.scss`** — допоміжні утилітарні класи з найвищим пріоритетом (зокрема `.u-visually-hidden` для доступності скрінрідерів).

---

## Параметри сітки та її реалізація (Завдання 3)

Адаптивна розкладка побудована на **CSS Grid** через перевикористовувані об'єкти `.o-container` і `.o-grid` з підтримкою трьох контрольних точок макета:

| Брейкпоінт                | Пристрій |   Кількість колонок    | Міжколонний інтервал (`gap`) | Зовнішні поля (`padding-inline`) | Макс. ширина контейнера |
| :------------------------ | :------- | :--------------------: | :--------------------------: | :------------------------------: | :---------------------: |
| **`320px`** (`< 744px`)   | Mobile   | **2 колонки** (`1fr`)  |            `20px`            |              `20px`              |         `100%`          |
| **`744px`** (`≥ 744px`)   | Tablet   | **6 колонок** (`1fr`)  |            `24px`            |              `72px`              |         `100%`          |
| **`1260px`** (`≥ 1260px`) | Desktop  | **12 колонок** (`1fr`) |            `24px`            |             `120px`              |        `1260px`         |

- **Контейнер (`.o-container`):** центрує контент через `margin-inline: auto`, обмежує максимальну ширину до `1260px` та задає бокові відступи відповідно до поточного брейкпоінта.
- **Сітка (`.o-grid`):** використовує `display: grid` із змінною кількістю колонок (`grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr))`), що автоматично перебудовується з 2 колонок на мобільному на 6 на планшеті та 12 на десктопі без дублювання розмітки.

---

## Перевірка Pixel Perfect (Завдання 5)

Звірка зверстаної сторінки з еталонними фреймами Figma через розширення **PerfectPixel** для всіх трьох контрольних точок:

### Mobile (`320px`)

![Pixel Perfect 320px](docs/pixel-320.png)

### Tablet (`744px`)

![Pixel Perfect 744px](docs/pixel-744.png)

### Desktop (`1260px`)

![Pixel Perfect 1260px](docs/pixel-1260.png)

---

## Валідація та продуктивність (Завдання 6)

### W3C HTML Validator (0 помилок, 0 попереджень)

![W3C Validator](docs/w3c-validator.png)

### PageSpeed Insights — Mobile (97 / 96 / 100 / 100)

![PageSpeed Mobile](docs/pagespeed-mobile.png)

### PageSpeed Insights — Desktop (100 / 96 / 100 / 100)

![PageSpeed Desktop](docs/pagespeed-desktop.png)
