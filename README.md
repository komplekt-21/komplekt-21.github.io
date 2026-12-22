# Комплект 21 — GitHub Pages

Статическая версия сайта ООО «Комплект 21» для GitHub Pages.

Форма обратной связи скрыта: на Pages нет `POST /api/consult`. Телефоны, почта и карта остаются.

Сайт организации: `https://komplekt-21.github.io/`

## Сборка

```bash
npm ci
npm run build
```

Готовые файлы появляются в `githubpages/`. Публикация идёт через GitHub Actions: workflow `.github/workflows/pages.yml`. В репозитории включите **Settings → Pages → Source: GitHub Actions**.
