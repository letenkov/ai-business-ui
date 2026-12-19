# Проверка стартового пакета
- PASS: python3 scripts/verify_tokens.py — 4 темы × 15 выбранных пар контраста; сверка CSS с JSON.
- PASS: Node --check — синтаксис скрипта preview.
- PASS: HTML содержит все сгенерированные CSS и переключатели четырёх тем.
- UI-01/02 · [Проверены Chrome file://, 54 окна, сборки приложений](docs/audit/README.md). Playwright launch не прошёл, PNG не сохранены.
- NOT RUN: React build, consumer integration, visual regression и полный accessibility audit — исходные React-компоненты ещё не извлечены.
