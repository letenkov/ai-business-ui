# Changelog

## Unreleased · DS-04

- Добавлены CSS-пути emerald, indigo, slate и plum с сохранением прежних имён. Общие цвета статусов отделены от палитр. В архив входят схема и инструмент сборки внешней темы для Python 3.

## Unreleased · DS-03

- Добавлены независимые тестовые проекты esbuild и Vite, установка общего архива и браузерная проверка четырёх тем. Пилотные проверки выполняются отдельно.

## Unreleased · DS-02

- В npm test добавлены проверки архитектуры, содержимого npm-архива и изоляции стилей. Отдельная команда npm run check:architecture. Подготовлен workflow для GitHub Actions.

## Unreleased · DS-01

- Утверждены [SemVer](docs/06-enterprise/versioning.md) и [политика обратной совместимости](docs/06-enterprise/compatibility.md).
- В npm test добавлено сравнение публичного API с эталоном и проверка изменений типов, путей тем и подписей элементов управления. Публичный API не изменён.

## Unreleased · UI-04b

- Каталог API, проверка 17 экспортов и переключения четырёх тем в обеих сборках.

## Unreleased · UI-03c

- MetricGrid, MetricCard, StatusBadge и TableRegion.
- Горизонтальная прокрутка до сфокусированного элемента таблицы, проверка 39 вариантов интерфейса.

## Unreleased · UI-03b

- Brand, PageHeader, Field, Input, Select, Textarea, Feedback, Loading и EmptyState.
- Каталог форм и проверка состояний в двух сборках.

## Unreleased · UI-04a

- Добавлены декларации CSS для строгого разрешения импортов в TypeScript 5.9 и 6.0.
- Добавлена проверка одного npm-архива в изолированных копиях Revenue и Decision.

## Unreleased · UI-03a

- AppShell, Navigation, Button, Panel. ESM, декларации, отдельные CSS темы.
- Контраст фокуса и границ, тесты DOM и локальный каталог.

## 0.1.0 — starter (draft)

- Project documentation and migration prompts.
- Revenue baseline tokens and three Decision themes.
- Interactive HTML preview and token checks.
- No extracted React library or production integration yet.
