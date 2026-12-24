# Комплект 21 — GitHub Pages

Статическая версия сайта ООО «Комплект 21» для GitHub Pages.

Формы обратной связи нет: на Pages нет `POST /api/consult`. Кнопки «Связаться» и «Запросить информацию» ведут в [раздел контактов](https://komplekt-21.ru/#kontakty). Телефоны, почта и карта остаются.

Сайт организации: `https://komplekt-21.ru/`

## Сборка

```bash
npm ci
npm run build
```

Готовые файлы появляются в `githubpages/`. Публикация идёт через GitHub Actions: workflow `.github/workflows/pages.yml`. В репозитории включите **Settings → Pages → Source: GitHub Actions**.
