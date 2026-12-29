# Atlas — UX/UI-прототип кошелька

Независимая копия интерактивного фронтенд-прототипа (HTML/CSS/JavaScript). Платежи, остатки, статусы и банковские реквизиты демонстрационные; backend и реальные платежные API не подключены.

## Основные страницы

- [Прототип](./transfi-remittance/)
- [UI Kit](./ui-kit/)
- [Правила проекта](./AGENTS.md)

## Структура

- `transfi-remittance/` — прототип и банковские сценарии.
- `components/`, `ui-kit/` — компоненты и примеры.
- `css/`, `tokens/`, `assets/` — стили, токены и графика.
- `tests/` — автоматизированные проверки.
- `docs/` — архитектура и UI-паттерны.

## Локальный запуск

Из корня репозитория запустите `python3 -m http.server 8000`, затем откройте `http://localhost:8000/transfi-remittance/` или `http://localhost:8000/ui-kit/`.

## Проверки

При установленных Playwright и Chromium:

```bash
python3 tests/bank-qa/smoke.py
python3 tests/bank-qa/source-flows.py
```

Дополнительная проверка: `node tests/bank-parity.mjs` (нужен Playwright для Node.js).

Репозиторий `probablynotabug/atlas` предназначен для частной разработки. GitHub Pages не используется.
