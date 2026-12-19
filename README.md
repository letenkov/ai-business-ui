# AI Business UI

Общие React-компоненты для корпоративных приложений. В пакете доступны оболочка и навигация, заголовки, панели, кнопки, поля форм, сообщения, метрики, статусы и контейнер таблицы. [Revenue Recovery](https://github.com/letenkov/ai-revenue-recovery-starter) задаёт визуальный эталон. Для [Decision Memory](https://github.com/letenkov/ai-decision-memory-starter) выбрана тема Indigo.

## Локальный запуск

```sh
npm ci
npm test
npm run story
```

Открыть [интерактивный пример](stories/index.html) после сборки. Можно переключать меню из одного, двух и пяти разделов, сравнивать четыре темы, проверять ввод, ошибки, загрузку и пустое состояние. [Проверка геометрии](test-results/geometry.html) генерируется той же командой. Для сравнения палитр без установки зависимостей доступен [статический preview](preview/index.html).

Проверено на Node 26.15.0 и npm 11.21.3. Для проверки и генерации токенов нужен Python 3. После изменения src/tokens.json выполнить `npm run tokens:generate` и `npm test`. Команда `npm run build` создаёт ESM, декларации и CSS в dist. React и react-dom предоставляет потребитель.

Для проверки архива в изолированных копиях обоих приложений выполнить `npm run test:consumers` и открыть `test-results/ui-04b/smoke.html`. Нужны соседние checkout с SHA из аудита и заполненный кеш npm.

## Подключение

```tsx
import { useState } from 'react'
import { AppShell, Button, Panel } from '@letenkov/ai-business-ui'
import '@letenkov/ai-business-ui/styles.css'
import '@letenkov/ai-business-ui/themes/decision-indigo.css'

const items = [{ id: 'list', label: 'Реестр' }, { id: 'dates', label: 'Календарь' }] as const

export function Example({ refresh }: { refresh: () => void }) {
  const [page, setPage] = useState<(typeof items)[number]['id']>('list')
  return (
    <div className="abu-theme" data-theme="decision-indigo">
      <AppShell brand="Память решений" navigation={items} activeId={page} onNavigate={setPage}>
        <h1>{page === 'list' ? 'Реестр' : 'Календарь'}</h1>
        <Panel title="Решения" actions={<Button onClick={refresh}>Обновить</Button>}>
          Содержимое раздела
        </Panel>
      </AppShell>
    </div>
  )
}
```

[Каталог API и проверка UI-04b](docs/05-quality/08-ui-04b.md) · [Метрики, статусы и таблицы UI-03c](docs/05-quality/07-ui-03c.md) · [Формы и состояния UI-03b](docs/05-quality/06-ui-03b.md) · [API и журнал UI-03a](docs/05-quality/04-ui-03a.md) · [Аудит](docs/audit/README.md) · [План миграции](docs/audit/backlog.md) · [ADR](docs/03-architecture/04-adr.md)

Версия 0.1.0 локальная. Публикация, лицензия и миграция продуктов требуют отдельного решения.
