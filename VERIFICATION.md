# Проверки

[1.0.0 · Совместимость, приёмка и откат](docs/05-quality/15-stable.md) · [Проверка навыков](docs/05-quality/14-skills.md)

[DS-05–13 · Проверка пакета 0.2.0](docs/05-quality/13-release.md)

[DS-04 · Независимые темы и совместимость](docs/05-quality/12-ds-04.md)

[DS-03 · Автономные стенды, один архив, два сборщика](docs/05-quality/11-ds-03.md)

[DS-02 · Границы модулей, CSS и npm-архива](docs/05-quality/10-ds-02.md)

[DS-01 · Снимок API, проверка типов, CSS и поведения](docs/05-quality/09-ds-01.md)

[UI-01b · Галерея, матрица 90 экранов и проверка PNG](docs/audit/baseline.md)

[UI-04b · Полный пакет в esbuild и Vite](docs/05-quality/08-ui-04b.md)

[UI-03c · 20 тестов, 132 пары контраста, 39 браузерных сценариев и две сборки](docs/05-quality/07-ui-03c.md)

[UI-03b · 15 тестов, 116 пар контраста, 30 браузерных сценариев и две сборки](docs/05-quality/06-ui-03b.md)

[UI-04a · Один npm-архив, две сборки, строгие импорты CSS и проверка в Chrome](docs/05-quality/05-ui-04a.md)

[UI-03a · React, 88 пар контраста и 30 браузерных сценариев](docs/05-quality/04-ui-03a.md)

## История стартового пакета
- PASS: python3 scripts/verify_tokens.py — 4 темы × 15 выбранных пар контраста; сверка CSS с JSON.
- PASS: Node --check — синтаксис скрипта preview.
- PASS: HTML содержит все сгенерированные CSS и переключатели четырёх тем.
- UI-01/02 · [Проверены Chrome file://, 54 окна, сборки приложений](docs/audit/README.md). Playwright launch не прошёл, PNG не сохранены.
- NOT RUN: React build, consumer integration, visual regression и полный accessibility audit — исходные React-компоненты ещё не извлечены.
