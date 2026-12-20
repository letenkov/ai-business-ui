# AI Business UI · самостоятельная корпоративная дизайн-система

**Поправка от 20.12.2026 · согласованы все шесть пунктов.** Эталон реализации до начала DS-01 зафиксирован на [3323f15](https://github.com/letenkov/ai-business-ui/commit/3323f15e1d6438b5654994831488c51337ef0a7a). Новые имена путей, команды проверок и инструменты ниже обозначают проектные решения, если явно не указан действующий контракт.

## Решения владельца

1. **Согласовано 20.12.2026.** AI Business UI развивается как самостоятельная Enterprise Design System для корпоративных React/TypeScript-приложений. Revenue Recovery и Decision Memory — первые потребители и источники первоначальных визуальных требований.
2. **Согласовано 20.12.2026.** [Семь логических слоёв](architecture.md) в едином npm-пакете `@letenkov/ai-business-ui` (UI-ADR-012).
3. **Согласовано 20.12.2026.** Сохраняем [все 17 компонентов](api.md), их публичные имена и действующие импорты. Внутреннюю структуру меняем поэтапно с сохранением обратной совместимости.
4. **Согласовано 20.12.2026.** [Независимые темы](../02-design/04-themes.md) с обратной совместимостью, внешними палитрами, автоматической проверкой токенов и контраста, общей семантикой статусов (UI-ADR-013).
5. **Согласовано 20.12.2026.** [План DS-01–13 и порядок реализации](roadmap.md).
6. **Согласовано 20.12.2026.** [Сборка и выпуск](release.md) опираются на собственные проверки дизайн-системы. Доступ к репозиториям потребителей не обязателен. Миграции Revenue Recovery и Decision Memory выполняются как отдельные проекты после согласования каждого из них (UI-ADR-014).

[DS-01](../05-quality/09-ds-01.md) завершён 20.12.2026. Миграции UI-05/06 не начаты.

## Комплект документов

| Задача | Документы |
|---|---|
| Оценить изменения | [Gap Analysis 1–17](gap.md) · [ADR-011–016](adr.md) |
| Определить продукт | [Product Vision](vision.md) · [Architecture Principles и целевая архитектура](architecture.md) · [Product Roadmap и backlog](roadmap.md) |
| Разработать компонент | [Public API Specification](api.md) · [Component Development Guide](development.md) · [Component Request Process](requests.md) · [Dependency Policy](dependencies.md) |
| Выпустить версию | [Versioning Policy](versioning.md) · [Release Management](release.md) · [Backward Compatibility Policy](compatibility.md) |
| Подключить систему | [Consumer Integration Guide](integration.md) · [New Application Bootstrap Guide](bootstrap.md) · [AI Agent Integration Guide](agents.md) |

[Исходный план](../audit/backlog.md), [история ADR](../03-architecture/04-adr.md), [результаты сборок](../05-quality/08-ui-04b.md) и [PNG потребителей](../audit/baseline.md) сохраняют значение для первых интеграций.
