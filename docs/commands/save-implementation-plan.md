# Command: save-implementation-plan

> 出典: [../../goals.md](../../goals.md) L39-46

`implementation-plan.md` を使ってタスクが完了したあとに実施する **事後ドキュメント化** 手順です。

## 目的

- 一時ファイルである `implementation-plan.md` を時刻付きで保管する
- 設計判断を ADR（Architecture Decision Record）として残す
- 仕様の説明を Design Doc として残す
- 作業中ファイルをリポジトリから削除し、状態をクリーンにする

## 前提

- リポジトリ直下に `implementation-plan.md` が存在し、実装と一致するように最新化されていること（[../rules/doc-workflow.md](../rules/doc-workflow.md)）。

## 手順

### 1. `implementation-plan.md` を時刻付きで `docs/prompt/` へ退避

- 退避先: `docs/prompt/implementation_plan_<YYYYMMDDhhmmss>.md`
- `<YYYYMMDDhhmmss>` はローカル時刻ベース（タイムゾーンを明記しておくのが望ましい）。

例:

```sh
mv implementation-plan.md "docs/prompt/implementation_plan_$(date +%Y%m%d%H%M%S).md"
```

> ※ `mv` 後、コミットしないと「削除」の意味にならないので注意。コミット要否は別途依頼に従う。

### 2. ADR を `docs/adr/` に作成（Michael Nygard 形式）

ファイル名: `docs/adr/ADR-<連番4桁>-<short-title>.md`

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

### 3. Design Doc を `docs/design/` に作成（Google Design Docs 形式）

ファイル名: `docs/design/DESIGN-<連番4桁>-<short-title>.md`

```md
# Design: <Title>

- Author(s):
- Status: Draft | Review | Approved | Implemented
- Created: YYYY-MM-DD
- Last updated: YYYY-MM-DD

## Objective
## Background
## Overview
## Detailed Design
## Alternatives Considered
## Cross-cutting concerns (Security / Privacy / Observability / Performance / Cost)
## Open Questions
## Rollout Plan / Migration
```

### 4. 元の `implementation-plan.md` を削除

手順1の `mv` 時点で物理的には消えているはずだが、誤って残っていた場合は明示的に削除する。

```sh
rm -f implementation-plan.md
```

## 完了条件

- `docs/prompt/implementation_plan_<...>.md` が存在する
- `docs/adr/ADR-XXXX-*.md` と `docs/design/DESIGN-XXXX-*.md` が追加されている
- リポジトリ直下に `implementation-plan.md` が残っていない
- [selfcheck.md](selfcheck.md) を通過している
