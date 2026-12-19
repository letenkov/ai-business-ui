# Стратегия тестирования


| Уровень | Что проверять |
|---|---|
| Tokens | Схема, одинаковые ключи тем, contrast, generated CSS drift |
| Unit | Props, native semantics, state variants, event handlers |
| Interaction | Navigation, fields, dialogs, keyboard, loading/error |
| Visual | Deterministic fixtures; screenshots baseline/after at fixed viewport |
| Consumer | Real esbuild & Vite build, npm pack, no duplicate React |
| Product E2E | Существующие сценарии Revenue и Decision без ослабления |
| Accessibility | axe/аналог, manual keyboard, zoom, labels |
| Security | Secret/dependency checks, no raw HTML, API/network-free package |
| Performance | Compare bundle and render baseline, document regressions |
Визуальные тесты фиксируют browser version, fonts, OS, locale, viewport, animations disabled, fixtures and SHA. Любое отличие review; порог не назначать произвольно. Revenue expected unchanged; Decision expected palette/layout change approved.
