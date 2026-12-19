# Миграция Revenue Recovery


1. Зафиксировать checkout SHA, package lock, реальный DOM и скриншоты desktop/mobile login/overview/terms/jobs/detail по четырём ролям на синтетике.
2. Вынести цвета и геометрию в Revenue theme без изменений layout. Сопоставить ВСЕ исходные literals, включая hover, login gradient, SVG stroke, status, focus.
3. Извлечь AppShell/Brand/PageHeader и простые primitives. Отдельно проверить responsive, обратную навигацию и сохранение состояния.
4. Подключить tarball/версию пакета; заменить по одному экрану без копирования api.ts/workflow.tsx в библиотеку.
5. Перепроверить import, term approval, reconciliation, findings/evidence, review/recovery, audit, investigation и export; прогнать существующие тесты и сборку; сохранить сравнительные скриншоты и список допускаемых различий.
Rollback: вернуть adapter dependency и компонентные изменения в отдельном PR. Схема БД/API/roles unchanged.
