# Public API Specification

[Эталон DS-01](../../test/api/public-api.json) · [Порядок проверки и обновления](../05-quality/09-ds-01.md)

**Решение от 20.12.2026.** При переходе к семи слоям сохраняем все 17 компонентов, их публичные имена и действующие импорты. Каждый этап внутренней реорганизации должен сохранять совместимость с кодом потребителей.

## Проверенный контракт 0.1.0, локальный private-пакет

ESM-импорт из `@letenkov/ai-business-ui`. Публичные CSS-пути относительно имени пакета — `/styles.css`, `/themes/emerald.css`, `/themes/indigo.css`, `/themes/slate.css`, `/themes/plum.css`, `/themes/revenue.css`, `/themes/decision-indigo.css`, `/themes/decision-slate.css`, `/themes/decision-plum.css`. База содержит геометрию, типографику и классы. Палитра применяется к `.abu-theme[data-theme="<имя файла без .css>"]`. Импортов CommonJS, JSON, внутренних файлов dist и отдельных точек входа компонентов контракт не предусматривает.

Каждая функция экспортирует соответствующий тип с суффиксом Props. Дополнительные типы — NavItem<K>, FieldControlProps и Tone. K extends string. Ниже ? означает необязательный prop, node — ReactNode. Точные TS-сигнатуры текущей версии доступны в исходниках и в декларациях архива.

| Экспорт | Props и поведение |
|---|---|
| [Button](../../src/index.tsx) | Нативные button props и ref. type по умолчанию button, variant primary или secondary, busy? блокирует нажатия, busyLabel? по умолчанию «Обработка…» |
| Navigation | navigation — readonly NavItem<K>[] с id: K, label: string, icon?: node. activeId: NoInfer<K>, onNavigate(id: K), navigationLabel? по умолчанию «Основная навигация». Выбор контролирует потребитель |
| AppShell | NavigationProps<K> плюс brand, children и account? типа node. Создаёт main и aside. Не вкладывать второй main |
| Brand | name: string, icon?: node. Иконка декоративная |
| Panel | children: node, title?: string, actions?: node. Заголовок h2 именует section |
| PageHeader | title: string для h1, subtitle? и actions? типа node |
| [Field](../../src/fields.tsx) | label: string, id?, description?, error?, aria-describedby? — строки. children(control: FieldControlProps) возвращает node, передаёт id, aria-describedby и aria-invalid контролу |
| Input, Select, Textarea | Нативные props с ref для соответствующего элемента. Textarea дополнительно mono?: boolean |
| [Feedback](../../src/feedback.tsx) | tone: Tone, announce: alert, status или off, children: node. off снимает live-роль |
| Loading | label: string, role=status |
| EmptyState | title: string, description?: string, icon? и action? типа node |
| [MetricGrid](../../src/data-display.tsx) | children: node. Сетка из четырёх или двух колонок |
| MetricCard | label: string, value: node, icon?: node, variant? normal по умолчанию, emphasis или warning. Значение готовит клиент |
| StatusBadge | text: string и tone: Tone. Статус выражен текстом |
| TableRegion | label: string, children: node. Фокусируемая область прокрутки. Нативную таблицу, заголовки и действия предоставляет приложение |

Tone = neutral | success | warning | error | info. При локализации передавать свой navigationLabel, busyLabel и все видимые строки. Для доменных enum потребитель использует собственное отображение в text и tone. Поддерживаемые версии и ограничения — в [руководстве](integration.md).

## Предлагаемая стабилизация

Снять эталон с генерируемых деклараций и API package.json. Проверять типы и реэкспорты, включая вспомогательные типы, значения по умолчанию, роли, события, управление фокусом и доступные имена. Зафиксировать список `--abu-size-*`, `--abu-type-*`, `--abu-color-*` из base.css и текущих тем в версионируемой схеме. Оболочка темы, названия документированных переменных и CSS-пути публичны. Остальные CSS-классы, порядок вложенных div, имена файлов и тестовые локаторы внутренние. Изменения разметки всё равно проходят визуальную и клавиатурную проверку.

Нейтральные имена тем согласованы в UI-ADR-013. В локальной сборке DS-04 к исходным путям добавлены четыре нейтральных. [CLI и схема v1](integration.md#внешняя-тема-без-форка) поставляются в tools для этапа сборки. Файл dist/tokens.json внутренний. Новые слоты и Patterns рассматриваются отдельно.
