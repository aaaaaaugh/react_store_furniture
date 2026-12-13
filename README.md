# Лён & Дуб — интернет-магазин мебели (React)

Многостраничный сайт магазина мебели в Москве на React + Vite.

**Опубликованный сайт:** https://aaaaaaugh.github.io/kr1-html-css-shop/

## Возможности

- три страницы: главная, каталог, контакты (React Router, адреса вида `/#/catalog`);
- каталог с рабочим фильтром: категория (все / популярные / новинки), цена «от» и «до», только избранное;
- избранное с счётчиком в шапке (сохраняется в `localStorage`);
- переключатель светлой и тёмной темы (сохраняется, учитывает системную тему);
- кнопка «Наверх»;
- модальное окно заявки с проверкой полей и уведомлением об отправке;
- адаптивная вёрстка, БЭМ-именование классов, CSS-переменные.

## Структура проекта

```
index.html              — HTML-шаблон приложения
src/
  main.jsx              — точка входа, провайдеры и роутер
  App.jsx               — шапка, страницы, подвал
  styles.css            — стили сайта
  pages/                — Home, Catalog, Contacts, NotFound
  components/           — Header, Footer, ProductCard, OrderDialog, BackToTop, ScrollManager
  context/              — тема, избранное, окно заявки
  hooks/                — useLocalStorage, usePageTitle
  data/                 — товары, преимущества, контакты магазина
  assets/images/        — фотографии
.github/workflows/      — автоматическая публикация на GitHub Pages
```

## Как изменить содержимое

- **Товары** — `src/data/products.js` (название, цена, описание, фото, категории).
- **Фотографии** — положите файл в `src/assets/images/` и подключите его в `products.js`.
- **Телефон, e-mail, адрес** — `src/data/site.js`.
- **Тексты преимуществ** — `src/data/features.js`.

## Запуск на компьютере

Нужен Node.js 18 или новее.

```bash
npm install
npm run dev      # режим разработки: http://localhost:5173
npm run build    # production-сборка в папку dist
npm run preview  # предпросмотр сборки
```

## Публикация на GitHub Pages

1. В репозитории откройте **Settings → Pages**.
2. В поле **Source** выберите **GitHub Actions**.
3. Отправьте изменения в ветку `main` — workflow `.github/workflows/deploy.yml` соберёт сайт и опубликует его.
