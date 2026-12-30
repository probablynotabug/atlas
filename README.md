# Atlas — финальный экспериментальный UX/UI-прототип alt.vu

Рабочий проект для дальнейшего редизайна. Перенесён **AS IS** из двух исходных веток: экспериментальный прототип `experiment/withdraw-route` (SHA `1ff67c5ed2eeee66b9d32afb296bb64eaba47f54`) и единая дизайн-система `work/design-system` (SHA `0f8e7fd2d38b32bcbd9ca69656e7e77728b86d66`). Изменены только пути к объединённым локальным зависимостям, чтобы Atlas не зависел от старой публикации. Данные и операции демонстрационные.

## Открыть

- [Главный интерактивный прототип](https://probablynotabug.github.io/atlas/transfi-remittance/)
- [Эксперимент: вывод USDT](https://probablynotabug.github.io/atlas/transfi-remittance/?experiment=withdraw&mode=usdt)
- [Эксперимент: вывод USDC](https://probablynotabug.github.io/atlas/transfi-remittance/?experiment=withdraw&mode=usdc)
- [Эксперимент: перевод ALT.VU](https://probablynotabug.github.io/atlas/transfi-remittance/?experiment=withdraw&mode=altvu)
- [Банковские экраны](https://probablynotabug.github.io/atlas/transfi-remittance/legacy.html)
- [Единый UI Kit](https://probablynotabug.github.io/atlas/ui-kit/)
- [Экспериментальные компоненты](https://probablynotabug.github.io/atlas/ui-kit/#g-experiments)
- [Образцы экранов](https://probablynotabug.github.io/atlas/ui-kit/screens.html)
- [Токены и текстовые стили](https://probablynotabug.github.io/atlas/ui-kit/styles.html)
- [QA-режим](https://probablynotabug.github.io/atlas/transfi-remittance/?qa=1)

Опубликованные страницы основного экспериментального прототипа и UI Kit проверены через независимый веб-доступ. Функциональные сценарии проверены GitHub Actions Playwright: запуск 52694611566 (успешно). Попиксельное AS-IS сравнение со старым эталоном отслеживается отдельно в GitHub Actions; исходная публикация содержит собственные 404 и ошибки JavaScript.

## Единственная рабочая структура

- `transfi-remittance/index.html` — основной экспериментальный кошелёк, вывод USDT/USDC и ALT.VU.
- `transfi-remittance/legacy.html` — банковские потоки SEPA/SWIFT и общие экраны.
- `transfi-remittance/withdraw-route-experiment.js` и `.css` — экспериментальная композиция «Откуда → Куда».
- `transfi-remittance/preview-interactions.js` — загрузчик, `canonical-preview-interactions.js` — единый движок из дизайн-системы.
- `transfi-remittance/bank-ui-components.js`, `bank-selector-flags.js`, `route-card.js`, `bank-prototype-base.css` — общие элементы банковских и криптовалютных сценариев.
- `css/alt-vu-wallet.css`, `css/design-system.css`, `tokens/tokens.css` — канонические стили и токены.
- `ui-kit/`, `components/`, `showcase/`, `assets/` — единственная библиотека, галереи и ресурсы.
- `tests/`, `docs/` — проверочные сценарии и правила.

Не создавать новые копии прототипа и конкурирующие библиотеки. Исторические сборки `preview/` удалены. Исходный репозиторий остаётся только историческим эталоном, без зависимости во время выполнения.

## Локальный запуск и проверки

```bash
python3 -m http.server 8000
```

Открыть `http://localhost:8000/transfi-remittance/` и `http://localhost:8000/ui-kit/`.

```bash
python3 tests/bank-qa/smoke.py
python3 tests/bank-qa/source-flows.py
python3 tests/withdraw-route-smoke.py
node tests/bank-parity.mjs
python3 tests/method-sheet-parity.py
```

Проверять 390/430/1440 px, обе темы, UI Kit, JS-консоль и сетевые запросы. GitHub Pages использует уже настроенную публикацию ветки `main`; приватность и Pages-настройки этим переносом не меняются.

Правила работы: [AGENTS.md](./AGENTS.md). Продуктовые правила: [docs/APP_ARCHITECTURE.md](./docs/APP_ARCHITECTURE.md). UI-паттерны: [docs/UI_PATTERNS.md](./docs/UI_PATTERNS.md).
