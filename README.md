# Arch Rules

Модульная библиотека архитектурных контрактов. Текущая версия — [VERSION](VERSION); история — [CHANGELOG](CHANGELOG.md).

## Использование

- [Общая политика](policy.md): приоритеты, стадии, идентичность, отклонения и SemVer.
- [Composition Root](catalog.json): явный состав модулей и реестр выданных номеров.
- [Машиночитаемый индекс](index.json): метаданные всех AP-ID, путь к каждому каноническому документу.
- [Навигация](arch-rules.md): прежние заголовки и ссылки на полные тексты; генерируемая страница.

Правило хранится ровно в одном Markdown-файле в своём тематическом модуле. Frontmatter содержит JSON (валидное подмножество YAML); тело сохраняет оригинальные требования. Все 68 AP-ID доступны. Статусы active / archived / reserved; архив сохраняет полный текст. Классификация: module, priority, minStage, applicability, facets, status, kind, appliesWhen. `kind` — основной тип знания: principle, technology-preference, technology-practice, verification-practice. `appliesWhen` — краткое описание ситуации, в которой стоит проверить применимость правила. Зарезервированные записи не имеют этих полей. Технологические defaults сохраняют прежнюю обязательность. Discovery metadata помогает находить правила; применимость определяется требованиями и контекстом проекта.

## Модули

- [modularity](rules/modularity)
- [contracts](rules/contracts)
- [data](rules/data)
- [reliability](rules/reliability)
- [security](rules/security)
- [operations](rules/operations)
- [frontend](rules/frontend)
- [design-system](rules/design-system)
- [verification](rules/verification)
- [stack](rules/stack)
- [reserved](rules/reserved)

## Агенты

Закрепить Git SHA, прочитать policy.md, catalog.json и index.json в одной ревизии; оценить применимость всех активных записей, затем прочитать полные тексты выбранных и нерешённых AP. Записать основания исключений и stage threshold. Архивные ссылки разрешаются явно, без автоматической подстановки преемников. Исторический монолит доступен по прежней закреплённой ревизии. Методика применения правил и оркестрация принадлежат [Arch Loop](https://github.com/VanDalkvist/arch-loop); три скилла применения правил доступны для самостоятельного вызова из этого репозитория. Отклонения фиксируются в project-owned policy. Delivery и CI принадлежат проекту.

## Локальная проверка (Node.js, без зависимостей)

```sh
node scripts/catalog.mjs check
node scripts/catalog.mjs resolve AP-020
node scripts/catalog.mjs generate
node scripts/catalog.mjs select mvp decisions.json
```

Decisions JSON: `{"AP-020":{"status":"include","reason":"affected composition boundary"}}`. Пропущенные активные ID остаются unresolved; селектор только группирует уже принятые решения и показывает порог стадии. `ready` означает заполненность решений о применимости; `mode` описывает базовый порог, а `priority`, реальный риск и project-owned policy определяют силу требования и допустимость отклонения. Для исходной миграции дополнительно `node scripts/catalog.mjs check /path/to/old-arch-rules.md` проверяет точную parity с прежним монолитом. Для новой редакции выполнить `node scripts/catalog.mjs check --previous /path/to/previous-catalog` для проверки неизменности ранее выданных ID, зарезервированных записей и полных архивных тел. При добавлении правила обновить lastIssued и его канонический файл, затем generate/check. Версия меняется в VERSION и CHANGELOG.
