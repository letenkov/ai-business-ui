# Инструкция для потребителей

[Подключение текущей версии](../06-enterprise/integration.md) и [старт нового приложения](../06-enterprise/bootstrap.md). Ниже исходные правила пилотов.

Перед интеграцией read README/AGENTS библиотеки, resolve exact version. Для разработки — локальный tarball, в main — закреплённый опубликованный артефакт после согласования.
Import theme + base CSS; применить .abu-theme data-theme; передать slots для бренда, account, navigation, actions. В product code держать маршрутизацию, запросы, role checks и mapping статусов. Для новых общих компонентов сначала issue с примерами двух потребителей. Не форкать shared CSS для изменения цвета; добавить тему с согласованным token set. Проверить build, tests, keyboard, small viewport, visual baseline. Откат — предыдущая версия и минимальный adapter revert.
