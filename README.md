# UA Cyber Reference

Довідник українського кіберзаконодавства та стандартів — аналог [csf.tools](https://csf.tools),
але для нормативної бази України: закони, НД ТЗІ / стандарти Держспецзв'язку, суміжні
міжнародні стандарти (ISO/IEC 27001 тощо) та перехресні посилання між ними.

## Стек

React + TypeScript + Vite, react-router. Дані — локальні YAML-файли, без бекенду.

## Розробка

```bash
npm install
npm run dev
```

## Модель даних

Формат даних сумісний зі схемою бібліотек [CISO Assistant](https://github.com/intuitem/ciso-assistant-community)
(`backend/library/libraries/*.yaml` у тому проєкті) — щоб фреймворки можна було
обмінювати між проєктами без конвертації.

- `src/data/frameworks/*.yaml` — документи (закон/стандарт) як плаский список
  `requirement_nodes` з `urn`/`parent_urn`/`depth`/`ref_id`. На їх основі застосунок
  сам будує дерево розділів для навігації.
- `src/data/mappings/*.yaml` — `requirement_mapping_sets`: перехресні посилання
  між різними документами (`source_requirement_urn` → `target_requirement_urn`,
  `relationship`). Відображаються в обидва боки.

Схема — у `src/lib/ciso-schema.ts`. Кілька полів — локальне розширення поза
стандартною схемою CISO Assistant (позначені в коментарях): `short_name`,
`doc_number`, `source_url`, `license_note` та `content_status` на рівні розділу:

- `official` — дослівний офіційний текст
- `summary` — стислий виклад, не дослівна цитата
- `title-only` — лише назва/ідентифікатор (напр. через авторське право ISO)
- `todo` — заглушка, контент ще не наповнено

## Деплой

Статичний білд (`npm run build` → `dist/`) розгортається на Cloudflare Pages,
автоматично з push у гілку `main`.
