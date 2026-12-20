# Definition of Done и приёмка

[DS-04](../05-quality/12-ds-04.md) проверен локально. Все четыре старых имени сохранены. Внешняя тема Atlas прошла проверку в Chrome с Vite и esbuild.

- [x] [DS-03 · Два автономных стенда и проверка в обычном Chrome](11-ds-03.md)
- [x] [Прогон Playwright в CI для 0.2.0](https://github.com/letenkov/ai-business-ui/actions/runs/50621146218)
- [Приёмка стабильного контракта 1.0.0](15-stable.md)

- [x] [DS-02 · Локальные проверки архитектуры](10-ds-02.md)
- [x] Первый прогон DS-02 в [GitHub Actions № 50597104321](https://github.com/letenkov/ai-business-ui/actions/runs/50597104321) прошёл

- [x] [DS-01 · Публичный контракт, SemVer и политика обратной совместимости](09-ds-01.md)

Здесь отслеживается приёмка пилотов. Независимые критерии библиотеки зафиксированы в [backlog DS](../06-enterprise/roadmap.md).

[Журнал UI-03c · метрики и таблицы](07-ui-03c.md)

[Журнал UI-03b · формы и состояния](06-ui-03b.md)

[Журнал UI-01/02](../audit/README.md). [Проверки UI-03a](04-ui-03a.md). Исходная серия PNG проверена. Оставшиеся сценарии перечислены в [матрице](../audit/backlog.md).


- [x] UI-01 реальный baseline SHA + inventory и [90 исходных PNG](../audit/baseline.md)
- [x] Владелец выбрал тему Decision, одобрил визуальный эталон Revenue
- [x] Tokens schema/contrast и CSS scope проверены в библиотеке
- [x] [Публичный API компонентов](08-ui-04b.md) документирован; нет business/network deps
- [x] [UI-04a](05-ui-04a.md) — первый набор компонентов проверен в esbuild и Vite
- [x] [UI-04b](08-ui-04b.md) — полный пакет проверен в обоих сборщиках
- [ ] Revenue visual diff рассмотрен; текущие сценарии проходят
- [ ] Decision все функции сохранены, новая тема утверждена
- [ ] Клавиатура, focus, labels, 360/768/1440, zoom проверены
- [ ] Test outputs, artifacts, known limitations и rollback documented
- [x] Лицензия Apache-2.0 и канал GitHub Releases согласованы. Выпуск 0.2.0 подтверждён
Никакие незапущенные проверки не считать пройденными. По завершении каждого этапа зафиксировать scope, SHA, команды, результаты, ссылки, допущения и открытые вопросы.
