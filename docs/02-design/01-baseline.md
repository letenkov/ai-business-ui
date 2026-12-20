# AS-IS · UI-01 на 19.12.2026

20.12.2026 · Для 1.0.0 локальные HEAD и GitHub main повторно сверены. Revenue `61794a692f067481de5bd22985a1027a4f96f7a2`, Decision `97c0c8e53d99f422e9ef96f6dc95240723200415`. Использованы копии коммитов без незакоммиченных изменений. Ранее принятые 90 PNG сохраняются для миграций.

20.12.2026 · [DS-03](../05-quality/11-ds-03.md) подтверждён в отдельном checkout без пилотов. Дополнительно повторены сборки пилотов на исходных SHA. Рабочие frontend чистые.

20.12.2026 · Для [DS-02](../05-quality/10-ds-02.md) повторно сверены локальные HEAD и GitHub main обоих пилотов. SHA совпадают с UI-01, рабочие frontend чистые. Изменений визуального слоя нет.

20.12.2026 · При подготовке [архитектурной поправки](../06-enterprise/README.md) локальные HEAD и GitHub main обоих приложений повторно сверены. SHA совпадают с UI-01, рабочие frontend чистые. Контрольные снимки относятся к пилотам.

[UI-01b · Галерея, матрица 90 экранов и проверка PNG](../audit/baseline.md)

UI-04b · GitHub main и локальные SHA обоих приложений совпадают с UI-01. [Проверка пакета](../05-quality/08-ui-04b.md).

UI-03c · Локальные SHA и frontend обоих продуктов без изменений. [Проверка компонентов](../05-quality/07-ui-03c.md).

UI-03b · Повторно проверены локальные SHA и чистота frontend обоих продуктов. [Результаты](../05-quality/06-ui-03b.md).

На UI-01 проверены GitHub main и локальные checkout. На UI-04a повторно сверены GitHub main, локальные SHA и чистота frontend, изменений нет. [Контрольные сборки](../05-quality/05-ui-04a.md). Revenue `61794a692f067481de5bd22985a1027a4f96f7a2`, Decision `97c0c8e53d99f422e9ef96f6dc95240723200415`. [Версии, сборки и измерения](../audit/README.md) · [все blob](../audit/tree.md) · [карта CSS](../audit/css.md) · [каталог](../audit/inventory.md).

Revenue recovery-ui 0.1.0, React 19.2.7, TS 6.0.3, esbuild 0.28.2. Decision 0.5.0, React 19.3.1, TS 5.9.3, Vite 7.3.8 по lock. Decision styles.css — system-ui, main 1080px + padding 16px, bar wrap, card radius 6px, без media. При 360px ширина реестра 446px, с карточкой 517px в интерактивной галерее и 529px в контрольной серии. Проверены и локально архивированы 90 PNG на синтетике.

| Параметр | Revenue CSS |
|---|---|
| Background | #f3f6f7 |
| Text | #172e35 |
| Muted | #60737c |
| Ink/sidebar | #102c34 |
| Primary | #00765e |
| Brand accent | #65e4bc |
| Line | #dde5e8 |
| Typography | 15px/1.5 system font; heading 32px |
| Sidebar | 246px; padding 30px 18px |
| Main | 36px vertical, clamp(22px,4vw,72px); max 1560px |
| Panel | radius 16px, padding 26px |
| Buttons/fields | min-height 44px, radius 9px |
| Metric cards | 4 columns; 2 at or below 1220px; first dark |
| Responsive | shell stacks at or below 1000px, compact at or below 740px |
| Active navigation | #22474c; accent foreground |

Глобальные селекторы ограничить при миграции. Сохранить разницу между кнопками находок Revenue и нативными таблицами Decision. До правок приложений завершить съёмку по [матрице](../audit/backlog.md).
