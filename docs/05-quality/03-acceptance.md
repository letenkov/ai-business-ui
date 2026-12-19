# Definition of Done и приёмка

[Журнал UI-03c · метрики и таблицы](07-ui-03c.md)

[Журнал UI-03b · формы и состояния](06-ui-03b.md)

[Журнал UI-01/02](../audit/README.md). [Проверки UI-03a](04-ui-03a.md). До миграции остаётся PNG baseline.


- [ ] UI-01 реальный baseline SHA + inventory и скриншоты
- [x] Владелец выбрал тему Decision, одобрил визуальный эталон Revenue
- [ ] Tokens schema/contrast и CSS scope проверены
- [ ] Публичный API компонентов документирован; нет business/network deps
- [x] [UI-04a](05-ui-04a.md) — первый набор компонентов проверен в esbuild и Vite
- [ ] UI-04b — повторить проверку полного пакета в обоих сборщиках
- [ ] Revenue visual diff рассмотрен; текущие сценарии проходят
- [ ] Decision все функции сохранены, новая тема утверждена
- [ ] Клавиатура, focus, labels, 360/768/1440, zoom проверены
- [ ] Test outputs, artifacts, known limitations и rollback documented
- [ ] License, release approval и registry подтверждены
Никакие незапущенные проверки не считать пройденными. По завершении каждого этапа зафиксировать scope, SHA, команды, результаты, ссылки, допущения и открытые вопросы.
