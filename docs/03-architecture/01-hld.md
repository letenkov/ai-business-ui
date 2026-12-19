# Целевая архитектура

[Новая схема семи слоёв](../06-enterprise/architecture.md) согласована 20.12.2026 для единого npm-пакета. Ниже исходная схема двух пилотных адаптеров.

```mermaid
flowchart TD
  T[Semantic tokens and themes] --> C[React primitives]
  C --> L[AppShell and page layout]
  T --> L
  C --> P[Versioned UI package]
  L --> P
  P --> R[Revenue app adapter]
  P --> D[Decision app adapter]
  R --> RA[Revenue API and workflows]
  D --> DA[Decision API and workflows]
```
Однонаправленные зависимости. У каждого consumer свой composition root; данные и авторизация за пределами библиотеки. Визуальный baseline и каталог принадлежат библиотеке. Пакет не вызывает API и не хранит данные. Предложение: ESM JS + .d.ts + отдельные CSS exports; React peer. Публикация после license decision. Для MVP — npm pack и локальная установка вместо преждевременного registry.
