# Пакет и выпуск

Пакет 0.1.0 уже собирается локально. См. [проверки](../05-quality/08-ui-04b.md) и [проект политики выпуска](../06-enterprise/release.md). Ниже исходные предположения starter.

Имя предложено: @letenkov/ai-business-ui. Подтвердить scope ownership. Стартовый package.json private=true, без зависимостей: это не готовая React-библиотека. После извлечения компонентов добавить React/ReactDOM peer ranges, reproducible devDependencies + lockfile, build declaration/ESM, exports root/styles/themes, files dist, sideEffects CSS. Не bundle React. Иконки: использовать ReactNode, по необходимости peer lucide-react, без принудительного icon framework.
Проверка tarball: npm pack --dry-run, проверка содержимого/лицензии, npm pack, install exact tarball в двух disposable checkouts и запуск build/tests. Не подключать локальный file:../ в main. SemVer: совместимые добавления minor, исправления patch, breaking changes major (для 0.x отдельно документировать). Registry выбрать после согласования доступов; credentials в CI secrets, не в .npmrc. Выпуск с changelog, tag, утверждением и rollback на предыдущий artifact. Не выполнять npm publish по умолчанию.
