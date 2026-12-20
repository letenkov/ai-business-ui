# Система дизайн-токенов


В `src/tokens.json` разделены 25 настраиваемых цветов каждой палитры (`themes`), 14 общих цветов статусов (`semanticColors`) и старые имена (`aliases`). Команда `python3 scripts/verify_tokens.py --generate` генерирует проверенные CSS theme files. В коде компонента использовать семантический token, например var(--abu-color-primary). Названия тем не содержат бизнес-логики.

Токены: colors (background, surface, text, muted, border, primary, hover, accent, sidebar, navActive, navText, focus, primarySoft, status pairs); geometry (sidebar, panel radius/padding, control height/radius, gap, main padding, max-width); typography (font family, body, line-height, heading). Dark metric uses sidebar + white and accent; warning/error/success retain semantics. Brand accent is not used as standalone small text on light surface.

Стили темы применяются к .abu-theme[data-theme="..."]. Компоненты с префиксом abu-. Не задавать тему на :root целого документа без решения consumer. Portal/dialog обязан наследовать theme scope. Не использовать первый/последний ребёнок как скрытое правило для семантического оформления: variant=emphasis/normal/warning явен.
