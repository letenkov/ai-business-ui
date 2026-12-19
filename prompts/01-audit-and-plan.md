# UI-01 / UI-02 — audit and plan
Ты — Frontend Architect. Изучи этот репозиторий, AGENTS.md и docs. Исходный эталон https://github.com/letenkov/ai-revenue-recovery-starter, второй consumer https://github.com/letenkov/ai-decision-memory-starter.
1. Зафиксируй актуальные commit SHA, package.json/lockfiles, frontend tree, all CSS, components, routes, states, dependencies. Используй read-only checkouts.
2. Запусти оба приложения на синтетике, если среда позволяет. Сними baseline 360/768/1440 и все важные роли/сценарии. Если не можешь — укажи причину и не выдавай preview за скриншот.
3. Составь таблицу component inventory: source file/line, props/state, shared vs product, proposed abstraction. Сопоставь все CSS tokens, включая responsive и states. Подтверди или скорректируй baseline docs.
4. Проверь предложенные темы в preview и реальных mockups, contrast. Дай владельцу выбор Indigo/Slate/Plum и зафиксируй решение.
5. Спроектируй публичный API, ESM/declaration/CSS exports, peer deps, тестовую стратегию и поэтапный backlog. Проверь official docs/compatibility для существующих версий Vite/esbuild/React/TS, без необоснованного обновления.
6. Подготовь отчёт, ADR, риски, оценку трудоёмкости, rollback и критерии приёмки. Не меняй исходные приложения и не публикуй пакет. Остановись на согласовании плана.
