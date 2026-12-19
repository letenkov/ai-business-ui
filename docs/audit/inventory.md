# UI-01 · Каталог по исходникам

Пути относительно frontend/src на [зафиксированных коммитах](README.md). M = Revenue main.tsx, W = Revenue workflow.tsx, D = Decision App.tsx. В колонке «Продукт» остаются и все входные API. Стрелка к примитиву означает только замену представления. В обоих приложениях один HTML entry и локальное состояние React, URL-маршрутизатора нет.

| Источник и узел | Входы и локальное состояние | Продукт | Кандидат в пакет |
|---|---|---|---|
| M428 App | session или выход | смена Login ↔ Workspace | нет |
| M39 Brand | текст и Lucide | выбор знака | Brand(name,icon) |
| M51 Login | enter(session), form token, task | префикс роли, проба dashboard либо jobs с допустимым 404 для ADMIN, обложка | Field, Button, Feedback. LoginLayout отложить |
| M314 Workspace | session, exit, page, period, version, item, saved | tabs по роли, смена месяца, refresh, возврат, уведомление | AppShell, Navigation, PageHeader, account slot |
| M135 Metric, M202 | name/value/Icon | формат RUB, 4 показателя | MetricGrid, MetricCard с явными вариантами |
| M166 Overview | api, period, open, results, q/status/offset, pending/error, task | debounce 250 мс, сброс offset, отмена устаревшего ответа | Filters через композицию Field/Select/Button, Loading/Feedback |
| M209–230 notes/blocks | dashboard, blocks, blockHelp M147 | JSON за период, причины, примеры | ссылка, нативный details в продукте |
| M231–310 findings | truncated, шаг 100, busy, empty, ошибка | запрос finding + breakdown, сверка revisionId и числа источников | Panel, EmptyState, кнопка строки с доступными названиями полей, Pager только после второго случая |
| W18 useTask, W36 Action | run, busy/error, submit(FormData), children | управление Promise, fieldset disabled | Button busy, Feedback, сохранить native submit |
| W53–80 field/identifier/reason | FormData, ключ, textarea | проверка пробелов и причины | Field, Textarea |
| W189 Terms | api, text, draft/extraction | JSON, неоднозначность, предупреждение | Panel, Textarea, Feedback |
| W92 TermReview | api/item/proposal, record/error/retry/saved | сверка цитаты, expectedVersion, already approved/409, повтор | Button, Feedback, цитата |
| W220 Jobs | role/api/period, job, key, active | ZIP до 25 МБ, snapshotId, runs, polling 1 с, 45, статус по ID, корреляция | Panel, File input, Field, Loading/Feedback |
| W337–346 Badge | status → подпись | CANDIDATE warning, REJECTED error, остальные известные success, сейчас неизвестный тоже зелёный | StatusBadge(text,tone), neutral для неизвестного только с одобрением |
| W356 Evidence | api/id/source, fragment, task | раскрытие, lazy fetch, excerpt/locator/hash | details/summary в продукте, Feedback |
| W401 Investigation | api/item, key/result/jobId/active | polling 600 мс до 70 с, stale, revision, evidence_ids | Panel, Button, Feedback |
| W462 Detail | item/role/api/done, decision, key | арифметика, review CONFIRM/REJECT или recovery, IDs и версия | Panel, Badge, Field, Select, Button, layout в продукте |
| D10 App | view, token, selected, error | сохранить токен, open(id) возвращает в registry, карточка под реестром, key=selected | AppShell, Navigation, Feedback, доступ через slot |
| D173 Registry | onOpen/onError, owner, dueBefore, items | ручной refresh, первичная загрузка, пусто, выбор ID | Field, TableRegion + table с кнопкой в ячейке, EmptyState |
| D219 Calendar | onError, on, items | дата 2026-08-05, overdue текстом, нет перехода в карточку | Field, TableRegion, Badge |
| D257 Lessons | onOpen/onError, q/items/searched | до поиска и пустой ответ различны, автор и ревизия | Panel, Field, EmptyState, Button |
| D72 DraftStudio | onOpen/onError, evidenceId/text/card/extraction | источник, extract v1, claims/quote, метаданные модели, JSON.parse, submit → open | Textarea mono, Field, TableRegion, Feedback |
| D136 Similar | onOpen/onError, q/mode/result | semantic/postgres, engine, score, пусто, открытие | Field, Select, Button, Panel |
| D293 DecisionCard | id/onError, card/events/rows/period/review/retrospective/lesson/reviewId | load + audit, approved из событий, версия, альтернативы/гипотезы | Panel, цитата, список |
| D317–359, 376–415 | approve/calculate, unit/value/source, results/lines | обновление истории, reviewId, факты, ошибки, экономия | TableRegion, Field с именами по метрике, Button |
| D416–445 | generateRetrospective/publish, lesson | disabled без reviewId у ретроспективы, наблюдения, объяснения, вопросы, публикация урока и история | Button, Field, список, Feedback |

## Инварианты переходов

- ADMIN → только jobs (Импорт). ANALYST → overview ↔ jobs (Сверка), в CANDIDATE доступно расследование. AUDITOR → overview ↔ jobs (только статус), просмотр доказательств. CONTROLLER → overview ↔ terms, CANDIDATE → решение, CONFIRMED/PARTIALLY_RECOVERED → поступление. Вкладки контролируют видимость. Права проверяет сервер.
- M325–329 очищает item и notice. Период остаётся, Overview перемонтируется при возврате, изменении period/version. Не вводить сохранение фильтров между этими переходами без отдельного решения. На успехе done устанавливает notice после navigate.
- D16–49 смена view не очищает selected, open сбрасывает ошибку. Возвращение в registry монтирует карточку снова. Нельзя перемонтировать рабочую форму при смене темы или терять callback при переходе из Lessons/Similar/Draft.
- Revenue api.ts:1–160 хранит роли, типы, точную работу с денежными строками, extraction/draft, HTTP ошибки, таймаут и заголовки. Decision api.ts:1–162 хранит модели, dm.token в localStorage, запросы, ключи идемпотентности и разбор ошибок. В shared запрещены оба модуля. В Revenue нет отдельной страницы audit, в Decision история встроена в карточку. Визуальный тест не доказывает авторизацию.
