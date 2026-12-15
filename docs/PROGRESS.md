# Zapis KG 2.0 · 15 декабря 2026

Ветка codex/zapis-kg-rebuild от 16fe772. Фаза 01 TESTED локально. Выкладка не проводилась.

- 6a73dae — reminders.service.ts и phase20-notifications.test.ts используют одинаковое время для месячного лимита.
- dfd3061 — scripts/gate.mjs, scripts/test-database.*, scripts/setup-local.mjs, package.json, тесты и их подготовка, README, CI и production Compose. Базу разработки не сбрасывали.
- Контрольная точка — [инвентаризация](audit/INITIAL_AUDIT.md), [результаты](quality/TEST_RESULTS.md), [решения](DECISIONS.md), [ограничения](BLOCKERS.md), [план](MASTER_PLAN.md), [очередь](TASK_QUEUE.md) и [продолжение](NEXT_TASK.md).

Существующий каталог artifacts/ сохранён вне Git. Тестовый контейнер удалён, локальные серверы остановлены.

## Фаза 02 · TESTED

Ветка codex/zapis-kg-rebuild. [Архитектура](audit/ARCHITECTURE_AUDIT.md), [защита](audit/SECURITY_AUDIT.md), [165 операций](audit/ROUTES.md). Исправлены блокировки, конкурентные статусы, атомарность удаления и маскирование URL. Полный локальный прогон прошёл. Следующий шаг — миграции.

## Фаза 03 · Миграции и восстановление

Новая версия 28 проверена в изолированном PostgreSQL. [Стратегия](architecture/DATABASE_SCHEMA.md). 239 серверных и 28 браузерных проверок прошли. Dev оставлена на версии 27.

## Фаза 04 · Исследование интерфейсов

[Девять источников](design/REFERENCE_ANALYSIS.md) проверены в Chromium. Совпадение домена и ниши зафиксировано в [проверке запуска](legal/COMMERCIAL_LAUNCH_CHECKLIST.md).

## Фаза 05 · Фирменный знак и материалы

Внедрены [векторный знак и словесное начертание](brand/BRAND_GUIDELINES.md), иконки, карточка публикации и баннер. Проверены 16 сочетаний страниц и размеров, полный локальный прогон прошёл. Домен не подключён.
