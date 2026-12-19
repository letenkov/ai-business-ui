# Каталог компонентов и границы ответственности

[Инвентаризация обоих приложений по файлам и строкам](../audit/inventory.md). При расхождениях использовать [уточнённый контракт](../03-architecture/02-lld.md).


| Component | Baseline | Предложенный контракт |
|---|---|---|
| AppShell | Workspace shell | brand, navigation, account, children; no routing |
| Brand | Brand | name, icon |
| Sidebar/Nav | tabs buttons | items {id,label,icon}, activeId,onNavigate |
| PageHeader | Workspace header | title, subtitle?, actions? |
| MetricCard | Metric | label,value,icon,variant |
| MetricGrid | metrics | children, responsive 4/2 |
| Panel | panel | title?, actions?, children |
| Button | primary/secondary | native button props + variant,busy |
| Field | label/input | label, id, description, error, children |
| StatusBadge | Badge | text, tone neutral/success/warning/error/info |
| List/Table | row/head | data + column rendering, stable keys; table semantics |
| EmptyState | empty | title, description?, icon?, action? |
| Feedback | role alert/status | error/success/info; distinguish live announcements |
| LoginLayout | welcome/cover | brand, title, description, form slot |
| Dialog | not verified reusable | defer, focus trap and return focus |

Revenue: amounts, status mappings, approval, blocked reasons, jobs and evidence remain in Revenue. Decision: decisions, alternatives, assumptions, reviews, calendar, lessons, API token handling remain in Decision. Shared components never decide permission, format currency by domain rules or fetch data. No generic mandatory component abstraction for a one-off screen.
