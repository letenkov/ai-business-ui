# CI/quality gates


Для starter: python3 scripts/verify_tokens.py. Для будущей React библиотеки: lockfile install, typecheck, lint, unit, build, accessibility, screenshots, npm pack and consumer smoke. После согласования инструментария добавить workflow с pinned actions и минимумом permissions. CI не публикует пакет по умолчанию. Проверять artifact contents and license, secret scan, dependency scanning. Никаких production данных/screenshots. При ошибке остановить этап. Скриншот diff не заменяет проверку функциональности. Полный regression в consumer PR, не один только package unit test.
