# Documentation ワークフロー

> 出典: [../../goals.md](../../goals.md) L16-20, L39-46

## implementation-plan.md の運用

- 大きめのタスクは、まずリポジトリ直下に `implementation-plan.md` を作成し、計画ベースで進める。
- 実装中・実装後は、ファイルと実装の差分を見て **`implementation-plan.md` を最新化** する。
  - 「計画と異なる判断をした箇所」「省略した箇所」「追加が必要になった箇所」をその場で反映する。
- 完了時は **`save-implementation-plan`** コマンドで事後処理を行うことを推奨する。
  - 手順は [../commands/save-implementation-plan.md](../commands/save-implementation-plan.md) を参照。

## ファイル配置の責務

| ディレクトリ | 役割 |
| --- | --- |
| [../plans/](../plans/) | 制作意図／設計判断根拠としての計画スナップショット保管庫 |
| [../prompt/](../prompt/) | `save-implementation-plan` 後の `implementation_plan_yyyymmddhhmmss.md` 退避先 |
| [../adr/](../adr/) | Michael Nygard 形式 ADR（採用判断の確定記録） |
| [../design/](../design/) | Google Design Docs 形式 Design Doc（システム設計の説明） |
| [../memo/](../memo/) | ライブラリ変更・コメントアウト・処理削除などの**変更理由**メモ |

## ドキュメント更新の原則

- ルールやコマンドの変更は、まず本 SSOT（`docs/rules/` / `docs/commands/`）を直接編集する。
- 各エージェント用のラッパー（`.cursor/rules/` / `.clinerules/` / `CLAUDE.md` / `AGENTS.md`）は参照のみ。重複して書かない。
