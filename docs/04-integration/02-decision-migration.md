# Миграция AI Decision Memory


1. Зафиксировать baseline UI и реальные сценарии (App.tsx, api, styles, маршруты/состояние). Не предполагать совпадение API Revenue.
2. Согласовать тему Decision; адаптировать product branding и пункты sidebar: Реестр, Календарь, Уроки, Новый черновик, Похожие. Проверить актуальность по исходникам.
3. Сохранить token-handling/security и все callbacks, API errors, selected decision. Не переносить Revenue login или финансовые статусы.
4. Обернуть в AppShell, перенести заголовок и адаптировать реестр, карточку, календарь, Lessons, DraftStudio, Similar с существующими данными. KPI только если доступны из реальных данных; не выдумывать показатели.
5. Проверить все доступные workflows, создание/сохранение/просмотр решений, review, retrospective и audit при наличии, ошибки/empty/long text, mobile. Vite build сохранить.
6. Сравнить скриншоты с Revenue по геометрии, с Decision baseline по функциям. Другая палитра ожидаема. Не менять backend.
