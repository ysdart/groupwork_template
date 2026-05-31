# docs/commands

エージェントが実行する **再利用可能な手順書** の SSOT。

| コマンド | 内容 |
| --- | --- |
| [save-implementation-plan.md](save-implementation-plan.md) | `implementation-plan.md` の事後ドキュメント化（prompt 退避 / ADR / Design Doc 作成 / 元ファイル削除） |
| [selfcheck.md](selfcheck.md) | タスク完了前のセルフレビュー |

## エージェント別の呼び出し方

- **Claude Code**: `.claude/commands/<name>.md` がスラッシュコマンドとして呼び出す。
- **Cursor / Cline / その他**: `AGENTS.md` / `CLAUDE.md` / `.cursor/rules/70-doc-workflow.mdc` などからこのディレクトリに誘導される。
