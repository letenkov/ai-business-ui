# Consumer Integration Guide

## Подключение версии 1.0.0

[Инструкция для 1.0.0](../releases/v1.0.0.md) применима после публикации тега. До публикации используйте [0.2.0](https://github.com/letenkov/ai-business-ui/releases/tag/v0.2.0). Установите нужный архив отдельным файлом в vendor, обновите package.json и lockfile. При откате верните все три файла из предыдущего коммита, выполните npm ci, тесты и production-сборку. JSX и CSS при переходе с 0.2.0 остаются прежними.

Проверить происхождение и SHA-256 предоставленного архива, зафиксировать версию и lockfile. Для эксперимента в одноразовой копии использовать `npm install --no-save /path/to/verified.tgz`. Канал поставки — GitHub Releases. Для постоянной установки сохраните [проверенный архив](../releases/v0.2.0.md) в vendor приложения и укажите относительный путь. Не фиксируйте абсолютный путь к локальному checkout.

| Контур | Подтверждено | Граница |
|---|---|---|
| [Независимые стенды DS-03](../05-quality/11-ds-03.md) | esbuild с React 19.2.7 и TS 6.0.3, Vite с React 19.3.1 и TS 5.9.3 | Один tgz, строгие типы, Chrome |
| Revenue, UI-04b | esbuild 0.28.2, TS 6.0.3, React и React DOM 19.2.7 | Синтетическая сборка |
| Decision, UI-04b | Vite 7.3.8, TS 5.9.3, React и React DOM 19.3.1 | Синтетическая сборка |
| Нейтральная проба 20.12 | ESM, React 19.2.7, статическая разметка | Гидратация не проверена |

Оба peer-диапазона сейчас `>=19.2.7 <20`. Согласовать версии React, React DOM и их типов. Используется NoInfer, проверять декларации без skipLibCheck. React 18, CommonJS, альтернативные сборщики, SSR с гидратацией и серверные компоненты не входят в подтверждённую матрицу. Поддержку расширять по результатам независимых стендов.

```tsx
import { Button, Field, Input, Panel } from '@letenkov/ai-business-ui'
import '@letenkov/ai-business-ui/styles.css'
import '@letenkov/ai-business-ui/themes/emerald.css'

export function Search({ onSearch }: { onSearch: (q: string) => void }) {
  return (
    <div className="abu-theme" data-theme="emerald">
      <Panel title="Поиск">
        <form onSubmit={event => {
          event.preventDefault()
          onSearch(String(new FormData(event.currentTarget).get('q') ?? ''))
        }}>
          <Field label="Запрос">{props => <Input {...props} name="q" />}</Field>
          <Button type="submit">Найти</Button>
        </form>
      </Panel>
    </div>
  )
}
```

Приложение выполняет поиск, проверяет права и форматирует данные. Идентификаторы меню сопоставляются с маршрутами в собственном адаптере.

## Внешняя тема без форка

Сохраните [пример Atlas](../../fixtures/shared/atlas.json) как `atlas.json` в приложении. Нужен установленный архив DS-04. В корне приложения выполните команду перед сборкой.

```sh
python3 node_modules/@letenkov/ai-business-ui/tools/abu_theme.py atlas.json src/atlas.css
```

Без второго пути команда только проверяет вход. Для подсказок редактора используйте [JSON Schema](../../tools/theme.schema.json). В версии 1 укажите целое `schemaVersion` со значением 1, свободное имя `name` до 64 символов в нижнем латинском регистре с цифрами и дефисами, нейтральную `base` из [таблицы](../02-design/04-themes.md) и объект `overrides`. Значения цветов имеют формат #RRGGBB, для navHover, accountDivider и panelShadow требуется #RRGGBBAA. Неизвестные ключи, изменение статусов и недостаточный контраст любой из 33 пар останавливают сборку. Подключите команду через `&&`, чтобы ошибка не оставила приложение на старой палитре.

В примере выше сохраните импорт styles.css, замените импорт палитры на `import './atlas.css'` из src и задайте `data-theme="atlas"`. CSS содержит все 39 цветов. Python нужен только при генерации. После обновления пакета пересоберите CSS и проверьте состояния элементов на новых значениях базы. Произвольный CSS вне JSON валидатор не проверяет.

Проверить два корня с разными темами, портал внутри своего корня, отсутствие глобального reset, сохранение фокуса и ввода при переключении, мобильную ширину, ввод с клавиатуры и сборку без дубликата React. При откате вернуть согласованные импорты и data-theme одновременно с версией.
