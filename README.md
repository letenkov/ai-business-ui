# AI Business UI

[![Версия 1.0.0](https://img.shields.io/badge/release-v1.0.0-00765e)](https://github.com/letenkov/ai-business-ui/releases/tag/v1.0.0)
[![Проверки main](https://github.com/letenkov/ai-business-ui/actions/workflows/architecture.yml/badge.svg?branch=main)](https://github.com/letenkov/ai-business-ui/actions/workflows/architecture.yml)
[![Apache 2.0](https://img.shields.io/badge/license-Apache--2.0-245a98)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-172d46)](package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6)](tsconfig.json)

Дизайн-система для корпоративных приложений на React и TypeScript. Из 17 компонентов можно собрать рабочее пространство с навигацией, формами, показателями и таблицами. Приложение передаёт данные и обработчики событий, управляет маршрутами и правами доступа.

[Посмотреть примеры](#примеры-интерфейсов) · [Установить пакет](#установка-в-приложение) · [Создать приложение](#новое-приложение) · [Открыть документацию](docs/06-enterprise/README.md)

## Примеры интерфейсов

| CRM · поиск клиентов | Финансы · показатели и операции |
|:---:|:---:|
| [![Список клиентов с поиском и статусами](docs/screenshots/crm.png)](docs/screenshots/crm.png) | [![Показатели и таблица операций за месяц](docs/screenshots/finance.png)](docs/screenshots/finance.png) |

### Запуск Playground

В терминале из корня репозитория выполните команды ниже. Сборка проверена на Node.js 26.15.1 и npm 11.21.3. Для работы с токенами и запуска тестов нужен Python 3.

```sh
npm ci
npm run playground
```

Откройте локальный файл `playground/dist/index.html` в браузере. На macOS достаточно команды `open playground/dist/index.html`. После сборки Playground работает без сервера и сети.

| Сценарий | Что попробовать |
|---|---|
| [CRM](docs/screenshots/crm.png) | Найдите «Бюро Парус», откройте карточку и вернитесь к списку с клавиатуры. |
| [HR](docs/screenshots/hr.png) | Очистите поле «Подразделение» и попробуйте сохранить форму. |
| [Финансы](docs/screenshots/finance.png) | Смените период и сравните показатели с таблицей операций. |
| [Документы](docs/screenshots/documents.png) | Выберите вторую версию документа и передайте её на согласование. |
| [Склад](docs/screenshots/warehouse.png) | Отфильтруйте остатки по артикулу и откройте карточку товара. |

В панели над примером выберите палитру, ширину экрана (360, 768, 1440 px или по ширине окна) и состояние (данные, загрузка, пусто, ошибка). Все данные синтетические. [Снимки пяти экранов](docs/screenshots) сделаны при ширине 768 px в [CI для 1.0.0](https://github.com/letenkov/ai-business-ui/actions/runs/50647843255).

### Каталог Storybook

В каталоге 34 истории для 17 компонентов. Запустите из корня после `npm ci`. У каталога свои зависимости.

```sh
npm run build
cd catalog
npm install
npm run dev
```

Откройте [localhost:6006](http://localhost:6006). Сравните Default и Alternative, измените параметры в Controls и проверьте доступность во вкладке Accessibility. [Сборка и автоматическая проверка каталога](catalog/README.md).

Для быстрого сравнения палитр откройте локальный файл `preview/index.html` без установки зависимостей. Команда `npm run story` из корня собирает отдельный пример навигации и форм в `stories/index.html` и проверку геометрии в `test-results/geometry.html`.

## Установка в приложение

**Стабильный выпуск — [v1.0.0](https://github.com/letenkov/ai-business-ui/releases/tag/v1.0.0).** Пакет распространяется через GitHub Releases. В архив входят ESM, типы TypeScript, стили, темы и инструменты для своей палитры. Playground, Storybook, шаблон приложения и навыки агентов доступны в репозитории.

Установите одинаковые версии React и React DOM в диапазоне `>=19.2.7 <20`. Сборщик должен поддерживать ESM и импорт CSS. [Для 1.0.0 проверены Vite, esbuild и Chrome](https://github.com/letenkov/ai-business-ui/actions/runs/50648360666). Поддержка SSR и полная RTL-вёрстка в эту проверку не входят.

Из корня вашего приложения скачайте архив и контрольную сумму одного выпуска. В примере для macOS и Linux используется `shasum`. При ошибке проверки остановите установку.

```sh
(
  set -e
  base=https://github.com/letenkov/ai-business-ui/releases/download/v1.0.0
  archive=letenkov-ai-business-ui-1.0.0.tgz
  mkdir -p vendor
  curl -fsSL "$base/$archive" -o "vendor/$archive"
  curl -fsSL "$base/SHA256SUMS" -o vendor/SHA256SUMS
  (cd vendor && shasum -a 256 -c SHA256SUMS)
  npm install "./vendor/$archive"
  npm ls react react-dom
)
```

Сохраните архив в `vendor/` вместе с изменениями `package.json` и lockfile. Для повторной установки через `npm ci` нужен тот же файл по тому же пути.

### Пример экрана

Сначала подключите базовый CSS, затем палитру. Значение `data-theme` на корневом элементе должно совпадать с именем импортированной темы.

```tsx
import { useState } from 'react'
import { AppShell, Button, Panel } from '@letenkov/ai-business-ui'
import '@letenkov/ai-business-ui/styles.css'
import '@letenkov/ai-business-ui/themes/indigo.css'

const items = [{ id: 'list', label: 'Реестр' }, { id: 'dates', label: 'Календарь' }] as const

export function Example({ refresh }: { refresh: () => void }) {
  const [page, setPage] = useState<(typeof items)[number]['id']>('list')
  return (
    <div className="abu-theme" data-theme="indigo">
      <AppShell brand="Рабочее пространство" navigation={items} activeId={page} onNavigate={setPage}>
        <h1>{page === 'list' ? 'Реестр' : 'Календарь'}</h1>
        <Panel title="Записи" actions={<Button onClick={refresh}>Обновить</Button>}>
          Содержимое раздела
        </Panel>
      </AppShell>
    </div>
  )
}
```

## Компоненты

| Задача | Публичные компоненты |
|---|---|
| Собрать каркас и меню | `AppShell`, `Brand`, `Navigation` |
| Оформить страницу и секции | `PageHeader`, `Panel` |
| Создать форму | `Field`, `Input`, `Select`, `Textarea`, `Button` |
| Показать данные | `MetricGrid`, `MetricCard`, `TableRegion`, `StatusBadge` |
| Объяснить состояние экрана | `Loading`, `EmptyState`, `Feedback` |

[Публичный API](docs/06-enterprise/api.md) · [Примеры в Storybook](catalog) · [Запрос компонента](docs/06-enterprise/requests.md)

## Цветовые темы

![Четыре палитры с цветами боковой панели, основной кнопки, акцента и фона](docs/screenshots/palettes.svg)

Для переключения тем импортируйте CSS каждой нужной палитры один раз и меняйте `data-theme` на контейнере `.abu-theme`. Цвета ошибок, предупреждений и успешных действий общие для всех брендов. [Прежние имена палитр](docs/02-design/04-themes.md) сохраняются для совместимости.

Чтобы собрать собственную тему, сохраните [пример Atlas](fixtures/shared/atlas.json) как `atlas.json` в корне приложения с установленным пакетом. Выполните команду и подключите `src/atlas.css` после базовых стилей с `data-theme="atlas"`.

```sh
python3 node_modules/@letenkov/ai-business-ui/tools/abu_theme.py atlas.json src/atlas.css
```

[Дизайн-токены](docs/02-design/02-design-tokens.md) · [Настройка темы и проверка контраста](docs/06-enterprise/integration.md#внешняя-тема-без-форка)

## Новое приложение

Из корня репозитория дизайн-системы передайте генератору путь к **новому** каталогу, проверенный архив и начальную тему (`emerald` или `indigo`). Замените путь к архиву на свой.

```sh
node scripts/bootstrap.mjs ../north /path/to/vendor/letenkov-ai-business-ui-1.0.0.tgz emerald
cd ../north
npm ci
npm test
npm run build
npm run dev
```

[Генератор и шаблон Vite](docs/06-enterprise/bootstrap.md) · [Подключение в существующий проект](docs/06-enterprise/integration.md)

## Работа с AI-агентами

Выберите [навык для своего агента](docs/06-enterprise/agents.md) и укажите в задаче версию библиотеки, сборщик и ожидаемое поведение экрана.

| Навык | Для какой задачи |
|---|---|
| [abu-bootstrap](skills/abu-bootstrap/SKILL.md) | Создать приложение из шаблона |
| [abu-integrate](skills/abu-integrate/SKILL.md) | Подключить библиотеку и собрать экран |
| [abu-theme](skills/abu-theme/SKILL.md) | Добавить фирменную палитру |
| [abu-review](skills/abu-review/SKILL.md) | Проверить изменения интерфейса |
| [abu-component](skills/abu-component/SKILL.md) | Подготовить расширение библиотеки |

## Архитектура и разработка

[Целевая архитектура](docs/06-enterprise/architecture.md) описывает семь слоёв — Foundations, Primitives, Components, Layouts, Patterns, Templates и Themes. Компоненты получают данные через props, дочерние элементы и callbacks. Бизнес-правила, сетевые запросы и авторизация остаются в приложении.

Запускайте проверки из корня репозитория после `npm ci`.

| Команда | Что проверяет или создаёт |
|---|---|
| `npm run build` | ESM, декларации TypeScript и CSS в `dist/` |
| `npm test` | Тесты пакета, публичного API и границ архитектуры |
| `npm run check:architecture` | Только архитектурные ограничения |
| `npm run tokens:generate` | Обновляет CSS после изменения `src/tokens.json`. Затем выполните `npm test` |
| `npm run test:fixtures` | Установку одного архива в изолированные проекты Vite и esbuild |
| `npm run test:fixtures -- --browser` | Те же проверки с установленным Chrome |

Для стендов нужен доступ к npm или заполненный кеш. Ручная проверка — откройте `test-results/release/smoke.html` после `test:fixtures`. Оба сборщика должны показать PASS.

Отдельная команда `npm run test:consumers` работает с копиями [Revenue Recovery](https://github.com/letenkov/ai-revenue-recovery-starter) и [Decision Memory](https://github.com/letenkov/ai-decision-memory-starter). Только для неё нужны соседние репозитории на [зафиксированных коммитах](docs/02-design/01-baseline.md) и кеш npm. Результат доступен локально в `test-results/pilots/smoke.html`.

## Выпуски и поддержка

Версия 1.0.0 сохраняет публичный API 0.2.0. Для обновления замените архив и обновите зависимость и lockfile вместе. Для отката восстановите предыдущий архив, `package.json` и lockfile, выполните `npm ci` и повторите тесты и сборку.

- [Изменения](CHANGELOG.md) · [Версионирование](docs/06-enterprise/versioning.md) · [Обратная совместимость](docs/06-enterprise/compatibility.md) · [Выпуск](docs/06-enterprise/release.md)
- [Разработка компонентов](docs/06-enterprise/development.md) · [Архитектурные решения](docs/06-enterprise/adr.md) · [План развития](docs/06-enterprise/roadmap.md)
- [Аудит пилотных приложений](docs/audit/README.md) · [План миграций](docs/audit/backlog.md)

Лицензия [Apache-2.0](LICENSE). © 2026 Eugene Letenkov.
