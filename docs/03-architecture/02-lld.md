# LLD — проектный интерфейс

[Реализованный API 0.1.0](../06-enterprise/api.md) и [предложенные границы модулей](../06-enterprise/architecture.md). Ниже первоначальный эскиз до UI-03.

Предлагаемые директории после UI-03:
```text
src/
  tokens.json
  themes/
  components/{button,field,panel,metric,badge,feedback,table}/
  layouts/{AppShell,PageHeader,LoginLayout}/
  index.ts
stories/
test/
```
Предварительный публичный API (проверить на двух потребителях):
```tsx
import { AppShell, Panel, MetricCard, Button } from '@letenkov/ai-business-ui';
import '@letenkov/ai-business-ui/styles.css';
import '@letenkov/ai-business-ui/themes/decision-indigo.css';
<AppShell brand={brand} navigation={items} activeId={page}
  onNavigate={navigate} account={account}>
  <Panel><MetricCard label="Решения" value={count} /></Panel>
</AppShell>
```
Consumer wrapper .abu-theme data-theme=decision-indigo необходим; реальные props определяются на UI-03. Рендер props/slots для индивидуальных действий. Тестировать native event forwarding, accessibility names, controlled fields, SSR-safe import (если требуется). Не хранить session, business role, router, currency formatter в UI package.

## UI-02 · Контракт для review 19.12.2026

Предложение уточняет пример выше. Зависимости направлены от consumer adapter к публичным компонентам, далее к CSS и токенам. Сборка без runtime-провайдера темы. Корень темы задаёт consumer, он же владеет единственным main через AppShell (не оборачивать в существующий main Decision). Навигация контролируемая. Слоты не получают session. Портал монтировать внутри theme root. Смена data-theme не меняет key.

```ts
import type { ReactNode, ComponentPropsWithRef } from 'react'
type Slot = ReactNode
type NavItem<K extends string> = { id: K; label: string; icon?: Slot }
type NavigationProps<K extends string> = {
  navigation: readonly NavItem<K>[]; activeId: K; onNavigate: (id: K) => void
}
type AppShellProps<K extends string> = NavigationProps<K> & {
  brand: Slot; account?: Slot; children: Slot
}
type BrandProps = { name: string; icon?: Slot }
type PageHeaderProps = { title: string; subtitle?: Slot; actions?: Slot }
type PanelProps = { title?: string; actions?: Slot; children: Slot }
type ButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: 'primary' | 'secondary'; busy?: boolean
}
type FieldProps = {
  id: string; label: string; description?: string; error?: string
  children: (props: {id: string; 'aria-describedby'?: string; 'aria-invalid'?: boolean}) => Slot
}
type Control<T extends 'input'|'textarea'|'select'> = ComponentPropsWithRef<T>
type MetricGridProps = { children: Slot }
type MetricCardProps = { label: string; value: Slot; icon?: Slot; variant?: 'normal'|'warning'|'emphasis' }
type Tone = 'neutral'|'success'|'warning'|'error'|'info'
type StatusBadgeProps = { text: string; tone: Tone }
type FeedbackProps = { tone: Tone; announce: 'alert'|'status'|'off'; children: Slot }
type EmptyStateProps = { title: string; description?: Slot; action?: Slot; icon?: Slot }
type LoadingProps = { label: string }
type TableRegionProps = { label: string; children: Slot }
```

- Именованные экспорты без суффикса Props и соответствующие типы. Input, Textarea, Select реализуют Control с нативными ref, name, value/defaultValue, required, file, month, date, events. Field связывает label/htmlFor, подсказку и ошибку, объединяет ID. Декоративные иконки скрыты, у icon-only кнопки обязательно доступное имя.
- Button по умолчанию type=button. Во всех Action/Login явно type=submit. disabled = disabled || busy с aria-busy и видимым текстом ожидания. Один источник объявления на операцию. Навигация — nav с именем, кнопки, aria-current=page только у активной. PageHeader даёт h1, Panel с заголовком h2.
- TableRegion даёт подписанный контейнер с overflow-x:auto, доступом с клавиатуры и видимым фокусом. Владелец передаёт table с caption, scope, tbody, стабильными ключами, кнопками и полями. Отложить общий data grid, Pager и Dialog. Кнопки находок не превращать в кликабельные tr.
- Поэтапно убрать конфликты с R :root/*/aside/fieldset/nav button и D main/section/button/table. Сначала изолировать legacy на ещё не перенесённых узлах в приложении, затем сравнить computed styles, затем удалить лишние правила. В пакете только .abu-* и scoped descendants, локальный border-box, без reset. Для nested scope проверить независимые темы.

### Артефакт UI-04

```json
{
  "name": "@letenkov/ai-business-ui",
  "private": true,
  "type": "module",
  "files": ["dist"],
  "sideEffects": ["**/*.css"],
  "peerDependencies": { "react": ">=19.2.7 <20", "react-dom": ">=19.2.7 <20" },
  "exports": {
    ".": { "types": "./dist/index.d.ts", "import": "./dist/index.js" },
    "./styles.css": "./dist/styles.css",
    "./themes/revenue.css": "./dist/themes/revenue.css",
    "./themes/decision-indigo.css": "./dist/themes/decision-indigo.css",
    "./themes/decision-slate.css": "./dist/themes/decision-slate.css",
    "./themes/decision-plum.css": "./dist/themes/decision-plum.css"
  }
}
```

Это фрагмент будущего манифеста. Нижняя граница взята по меньшему установленному React. Диапазон Decision ^19.1.0 допускает более старую установку, поддержка ниже 19.2.7 требует отдельного прогона. React и DOM одной версии в каждом приложении. Иконки через слот. Dev-зависимости библиотеки закрепить lockfile. Предлагаю выпускать декларации TS 5.9.3 с declaration/emitDeclarationOnly и проверять в TS 6.0.3. JS через esbuild ESM target es2022, jsx automatic, external react, react-dom и подмодули включая jsx-runtime. В финальном bundle потребителя React разрешает сам потребитель.

styles.css включает base.css и именные правила. Далее один явный theme import. Для строгого разрешения side-effect imports добавить к каждому CSS export условие types с соответствующей пустой декларацией и default с CSS, если требуется в строгом smoke. В обоих проектах проверить npm ls react react-dom, граф сборки, один runtime, отсутствие React в пакете, computed styles после minify, hook render и смену темы без потери ввода. Протестировать strict fixture с skipLibCheck=false помимо штатной сборки Decision.

### Проверка совместимости

- [Vite 7](https://v7.vite.dev/guide/) требует Node 20.19+ в линии 20 либо 22.12+. engines установленного 7.3.8 совпадает. В Decision сохранить plugin-react и proxy /api, TypeScript проверяется отдельно до Vite.
- [esbuild external](https://esbuild.github.io/api/#external) и [CSS loader](https://esbuild.github.io/content-types/#css) позволяют оставить peer за пределами библиотеки. В Revenue проверить выход именно app.css рядом с app.js и link в index.html.
- [React Duplicate React](https://react.dev/warnings/invalid-hook-call-warning) обосновывает peer и проверку разрешения модуля. [TS module resolution](https://www.typescriptlang.org/docs/handbook/modules/reference.html#bundler) и [TS 6.0](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html) — сохранить явные bundler, ESNext и react-jsx, проверять declarations с двумя наборами типов. Справочники описывают механизм. Свидетельство для локальных версий — [сборки без пакета](../audit/README.md).
