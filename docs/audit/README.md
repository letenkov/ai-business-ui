# AI Business UI · Аудит UI-01 / UI-02 · 19.12.2026

[UI-01b · Галерея, матрица 90 экранов и проверка PNG](baseline.md)

**Исторический отчёт UI-01/02.** Решение владельца и текущие проверки см. в [UI-03a](../05-quality/04-ui-03a.md). Сохранить Revenue как эталон, проверить первый срез AppShell + Button + Panel в обоих сборщиках до массового извлечения. Для Decision рекомендована Indigo. До миграции остаются PNG baseline и согласование изменений фокуса. Исходники приложений, JSON и темы не менялись.

| Материалы | Назначение |
|---|---|
| [Дерево и blob SHA](tree.md) · [Инвентаризация](inventory.md) | Версии, строки, роли, состояния, границы |
| [Стили](css.md) · [Токены](tokens.md) · [Контраст](contrast.md) | Геометрия, цвета, состояния, исключения |
| [Макет реестра](registry.html) · [Preview](../../preview/index.html) | Открыть локально для решения D01 |
| [HLD](../03-architecture/01-hld.md) · [API и поставка](../03-architecture/02-lld.md) · [ADR](../03-architecture/04-adr.md) | Целевая архитектура и совместимость |
| [Backlog](backlog.md) | PR, трудоёмкость, матрица приёмки, откат |

## Зафиксированная база

GitHub main проверен через GitHub fetch_commit(main). В обоих случаях совпали HEAD, локальный origin/main и GitHub. Все три blob из исходного baseline совпали. Внешние изменения вне frontend исключены из сборок и сохранены. AI Business UI — starter 0.1.0 private, без .git.

- [Revenue](https://github.com/letenkov/ai-revenue-recovery-starter/tree/61794a692f067481de5bd22985a1027a4f96f7a2/frontend) — `61794a692f067481de5bd22985a1027a4f96f7a2`, локальная feat/5-5-expanded-demo-data, 17.12.2026. В корне был неотслеживаемый документ.
- [Decision](https://github.com/letenkov/ai-decision-memory-starter/tree/97c0c8e53d99f422e9ef96f6dc95240723200415/frontend) — `97c0c8e53d99f422e9ef96f6dc95240723200415`, main, 19.12.2026. Локальные правки CHANGELOG, STATUS, docs/04-ai/evals.md.

Оба npm lockfile v3. Прямые установленные версии совпали с lock. Полные графы доступны через закреплённые ссылки выше. Транзитивные пакеты по integrity заново не устанавливали.

| frontend | Runtime | Dev dependencies |
|---|---|---|
| recovery-ui 0.1.0 | react и react-dom 19.2.7, lucide-react 0.577.0 | @types/react 19.2.17, @types/react-dom 19.2.3, ajv 8.18.0, ajv-formats 3.0.1, esbuild 0.28.2, playwright-core 1.63.0, typescript 6.0.3. Все точные |
| decision-memory-frontend 0.5.0 | react и react-dom ^19.1.0 → 19.3.1 | @types/react и @types/react-dom ^19.1.0 → 19.3.4 и 19.3.0, @vitejs/plugin-react ^5.0.0 → 5.2.0, typescript ^5.9.0 → 5.9.3, vite ^7.1.0 → 7.3.8 |

Общее — ESM, ES2022, ESNext, strict, bundler, react-jsx, noEmit. Revenue разрешает расширения TS и отключает noUncheckedSideEffectImports. Decision использует isolatedModules, verbatimModuleSyntax, skipLibCheck, proxy /api. Сохранять текущие версии. [Сверка с документацией](../03-architecture/02-lld.md).

## Журнал проверки

macOS 27.4, Node 26.15.0, npm 11.21.3. Временные каталоги через git archive HEAD frontend, локальная копия установленного node_modules, без рабочих dist, .env и запуска серверов продуктов.

| Проба | Наблюдение |
|---|---|
| Revenue npm run build | tsc + esbuild прошли. JS 244503, CSS 8617, HTML 340 байт |
| Revenue npm test | 4/4 — RUB, draft/version, headers/conflict, abstention |
| Decision npm run build | tsc --noEmit + vite build прошли. JS 239155, CSS 989, HTML 403 байта. В package.json нет test |
| python3 scripts/verify_tokens.py | 4 × 15 пар, совпадение generated CSS и ключей |
| Локальный Chrome | В preview переключены Revenue → Indigo → Slate Blue → Plum → Revenue, проверены pressed и смена заголовков. В макете registry.html переключены все три темы. Это макеты |
| [Галерея](gallery.py) | 54/54 окна сообщили размеры документа. Фактические production bundles внутри локальных srcdoc, синтетические fetch и пустое хранилище, без backend. Это проверка рендера, не сквозной UAT |

### Результаты реальных frontend на синтетике

Высота 900 CSS px. Установленный Chrome 159.0.8154.110, macOS, lang=ru, системные шрифты. Измеряли documentElement.scrollWidth в каждом iframe после появления контрольного узла, загрузки шрифтов и двух кадров. DPR, браузерная локаль и фактический fallback шрифта в первом запуске не фиксировались. Точные входы D-01, C-01 и состояния — в gallery.py.

| Экран | 360 | 768 | 1440 |
|---|---:|---:|---:|
| Revenue вход, ADMIN импорт | 360 | 768 | 1440 |
| ANALYST и AUDITOR по три экрана — сводка, задания по роли, деталь | 360 | 768 | 1440 |
| CONTROLLER сводка, тарифы, решение, поступление | 360 | 768 | 1440 |
| Decision календарь, уроки, черновик, похожие | 360 | 768 | 1440 |
| Decision реестр | **446** | 768 | 1440 |
| Decision реестр с карточкой | **517** | 768 | 1440 |

При 360 в реестре видна только часть последнего столбца. Дефект воспроизведён до миграции. Равная ширина не гарантирует доступность каждого дочернего элемента. D207 tr onClick без клавиатурного действия, D153–159 и D385–393 поля без явных имён, D33–37 только active, D39 ошибка без live region. D176–202 при первом запросе сразу отображает пустое состояние. Не менять логику запросов в рамках стилизации. Различение loading и empty требует отдельного согласования состояния в адаптере. D26–32 ввод токена открытый, использовать только изолированное пустое хранилище и синтетику при съёмке.

### Воспроизведение и незакрытые проверки

Из корня UI, при тех же checkout и установленных зависимостях. Галерея содержит локальные сборки, не включать её в пакет или Git.

```sh
tmp=$(mktemp -d)
for name in ai-revenue-recovery-starter ai-decision-memory-starter; do
  src="../$name"
  git -C "$src" rev-parse HEAD # сверить с таблицей выше
  mkdir "$tmp/$name"
  git -C "$src" archive HEAD frontend | tar -xf - -C "$tmp/$name"
  cp -R "$src/frontend/node_modules" "$tmp/$name/frontend/"
  (cd "$tmp/$name/frontend" && npm run build)
done
rev="$tmp/ai-revenue-recovery-starter/frontend"
dec="$tmp/ai-decision-memory-starter/frontend"
(cd "$rev" && npm test)
python3 scripts/verify_tokens.py
python3 docs/audit/gallery.py "$rev/dist" "$dec/dist"
# Открыть test-results/gallery.html в Chrome, дождаться «Готово 54».
node docs/audit/capture.cjs "$rev"
```

**PNG не сохранены.** Playwright channel chrome завершался при launch (Target page, context or browser has been closed). Bind 127.0.0.1 запрещён средой. Через file:// в обычном Chrome удалось проверить галерею и визуально осмотреть снимок реестра 360 в сеансе. Экспорт серии PNG через capture.cjs не прошёл запуск браузера. Скрипт предназначен для 54 кадров первого экрана, DPR 1, ru-RU, offline, animations disabled. До изменений получить серию в отдельной среде и расширить по [матрице](backlog.md). Первый успешный запуск зафиксировать вместе с SHA, шрифтами и OS. Для diff повторить те же условия и контрольные состояния, обновить локаторы галереи при изменении DOM.

Не запускались Compose, backend, реальные операции записи, проверка RBAC, axe, zoom, полный обход клавиатурой, другие браузеры, визуальный diff и интеграция пакета. UI-01 остаётся открытым по PNG. UI-02 ожидает выбора владельца. Переход к UI-03 не выполнялся.
