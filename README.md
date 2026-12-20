# AI Business UI

AI Business UI — самостоятельная корпоративная дизайн-система для React и TypeScript. В пакете доступны 17 компонентов, семантические токены, четыре палитры и интерактивный каталог. [Revenue Recovery](https://github.com/letenkov/ai-revenue-recovery-starter) и [Decision Memory](https://github.com/letenkov/ai-decision-memory-starter) — первые целевые потребители и источники визуальных требований.

20.12.2026 утверждены [шесть архитектурных решений](docs/06-enterprise/README.md) и [дорожная карта DS-01–13](docs/06-enterprise/roadmap.md). При переходе к [семи слоям](docs/06-enterprise/architecture.md) сохраняем все 17 компонентов и действующие импорты. [Независимые темы](docs/02-design/04-themes.md) доступны локально. В репозитории есть Storybook, Playground, шаблон приложения и Agent Skills. См. [анализ 17 требований](docs/06-enterprise/gap.md).

Сборка и выпуск дизайн-системы должны опираться на собственные проверки. Миграции Revenue Recovery и Decision Memory выделены в отдельные проекты и требуют отдельного согласования.

[Публичный API](docs/06-enterprise/api.md) · [Интеграция и собственная палитра](docs/06-enterprise/integration.md) · [Руководство для агентов](docs/06-enterprise/agents.md)

Для новых проектов используйте `emerald`, `indigo`, `slate` или `plum`. Старые имена сохранены. Для [сборки своей темы из JSON](docs/06-enterprise/integration.md#внешняя-тема-без-форка) и тестов нужен Python 3. Для использования готового CSS достаточно обычного импорта.

## Установка в проект

Для React и React DOM >=19.2.7 и <20 с поддержкой ESM и CSS. Скачайте архив и SHA256SUMS одного выпуска из [GitHub Releases](https://github.com/letenkov/ai-business-ui/releases). Поместите оба файла в vendor проекта. Проверьте сумму по доверенному отчёту выпуска.

```sh
(cd vendor && shasum -a 256 -c SHA256SUMS)
npm install ./vendor/letenkov-ai-business-ui-1.0.0.tgz
npm ls react react-dom
```

Сохраните архив, package.json и lockfile вместе. Пример импорта ниже. Для нового приложения см. [генератор Vite](docs/06-enterprise/bootstrap.md).

## Локальный запуск

```sh
npm ci
npm test
npm run story
npm run playground
```

Откройте [Playground](playground/dist/index.html) для проверки пяти сценариев без сети. [Storybook](catalog/README.md) устанавливается отдельно.

Открыть [интерактивный пример](stories/index.html) после сборки. Можно переключать меню из одного, двух и пяти разделов, сравнивать четыре темы, проверять ввод, ошибки, загрузку и пустое состояние. [Проверка геометрии](test-results/geometry.html) генерируется той же командой. Для сравнения палитр без установки зависимостей доступен [статический preview](preview/index.html).

Проверено на Node 26.15.0 и npm 11.21.3. Для проверки и генерации токенов нужен Python 3. После изменения src/tokens.json выполнить `npm run tokens:generate` и `npm test`. Команда `npm run build` создаёт ESM, декларации и CSS в dist. React и react-dom предоставляет потребитель.

В npm test входит [проверка архитектуры](docs/05-quality/10-ds-02.md). Для отдельного запуска используйте `npm run check:architecture`. Репозитории потребителей для неё не нужны.

## Автономные проверки поставки

`npm run test:fixtures` собирает пакет и устанавливает один архив в два временных проекта Vite и esbuild. Соседние репозитории не требуются. Нужен доступ к npm или заполненный кеш. Проверки типов, CSS и единственной копии React обязательны. Для ручной проверки открыть `test-results/release/smoke.html` в Chrome и дождаться PASS у обоих сборщиков.

Для автоматической проверки в установленном Chrome выполнить `npm run test:fixtures -- --browser`. [Результаты и ограничения DS-03](docs/05-quality/11-ds-03.md).

Отдельная команда `npm run test:consumers` проверяет изолированные копии Revenue и Decision. Нужны соседние checkout с SHA из аудита и заполненный кеш npm. Открыть `test-results/pilots/smoke.html`. Исторические результаты UI-04b сохраняются отдельно.

## Подключение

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

[Каталог API и проверка UI-04b](docs/05-quality/08-ui-04b.md) · [Метрики, статусы и таблицы UI-03c](docs/05-quality/07-ui-03c.md) · [Формы и состояния UI-03b](docs/05-quality/06-ui-03b.md) · [API и журнал UI-03a](docs/05-quality/04-ui-03a.md) · [Аудит](docs/audit/README.md) · [План пилотных миграций](docs/audit/backlog.md) · [ADR](docs/03-architecture/04-adr.md)

Версия 1.0.0 сохраняет публичный API 0.2.0. Для отката восстановите предыдущий архив, package.json и lockfile, затем выполните npm ci и повторите тесты. Лицензия [Apache-2.0](LICENSE). Публикация в registry и миграции приложений выполняются отдельно.
