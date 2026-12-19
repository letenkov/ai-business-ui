# Риски и открытые решения


| Риск | Контроль |
|---|---|
| Визуальный дрейф Revenue | Пин SHA, эталонные скриншоты, разбор diff |
| Переусложнение библиотеки | Извлечение только доказанно общих компонентов |
| React duplicate | peerDependencies, external, npm ls и smoke |
| CSS collision | Prefix abu-, переменные с --abu-, scope .abu-theme |
| Несовместимый TS или сборщик | Consumer smoke в esbuild и Vite |
| Ухудшение доступности | Клавиатура, contrast, screen reader, mobile |
| Потеря функций Decision | Инвентаризация всех flows и сценарии до/после |
| Публикация чужих данных | Синтетика, проверка license/registry, review |

Открытые решения: D01 тема Decision (Indigo рекомендована); D02 registry и видимость (частный локальный tarball для начала); D03 лицензия и права; D04 версия React/TS/tooling после совместимости; D05 нужен ли Storybook на первом релизе; D06 целевые браузеры и visual diff policy. Не блокируют аудит, блокируют соответственно миграцию темы, публикацию или релиз.
