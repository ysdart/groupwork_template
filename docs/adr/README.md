# docs/adr

Architecture Decision Record（Michael Nygard 形式）の保管庫。

## 命名規則

- `ADR-<連番4桁>-<short-kebab-title>.md`
- 例: `ADR-0001-use-hono-and-zod-openapi.md`

## テンプレート

```md
# ADR-NNNN: <Title>

- Status: Accepted | Proposed | Deprecated | Superseded by ADR-XXXX
- Date: YYYY-MM-DD
- Authors: <name(s)>

## Context
（なぜこの決定が必要だったか。背景と制約）

## Decision
（採用した決定。能動態で簡潔に）

## Consequences
（決定により得られるもの／失われるもの／今後の負債）
```

## 関連

- [../commands/save-implementation-plan.md](../commands/save-implementation-plan.md)
- [../rules/doc-workflow.md](../rules/doc-workflow.md)
