# docs/design

Design Doc（Google Design Docs 形式）の保管庫。

## 命名規則

- `DESIGN-<連番4桁>-<short-kebab-title>.md`
- 例: `DESIGN-0001-frontend-backend-contract.md`

## テンプレート

```md
# Design: <Title>

- Author(s):
- Status: Draft | Review | Approved | Implemented
- Created: YYYY-MM-DD
- Last updated: YYYY-MM-DD

## Objective
（このドキュメントで達成したいこと。1〜3行）

## Background
（前提知識・現状・課題）

## Overview
（解こうとしている問題と、解の高レベル要約）

## Detailed Design
（実際の設計。図・データモデル・API・状態遷移など）

## Alternatives Considered
（検討した代替案と、それを採用しなかった理由）

## Cross-cutting concerns
- Security / Privacy
- Observability（logging / metrics / tracing）
- Performance
- Cost
- Operability

## Open Questions
（未確定事項とその担当者・期限）

## Rollout Plan / Migration
（リリース戦略・マイグレーション手順）
```

## 関連

- [../commands/save-implementation-plan.md](../commands/save-implementation-plan.md)
- [../rules/doc-workflow.md](../rules/doc-workflow.md)
