# docs/rules

チーム共有ルールの **Single Source of Truth (SSOT)** です。
Cursor / Claude Code / Cline などの各エージェント設定ファイルからは、ここを参照するだけで内容を二重管理しないようにしています。

| ファイル | 内容 | 出典（goals.md 行番号） |
| --- | --- | --- |
| [policy.md](policy.md) | セキュリティ最優先 / KISS / 依存最小化 / 変更記録 | L11-14 |
| [coding.md](coding.md) | 既存コード尊重・重複禁止・Debug方針 | L88-100 |
| [testing.md](testing.md) | Kent Beck 準拠 TDD と Lint/Format 同時実行 | L26-30 |
| [task-completion.md](task-completion.md) | デグレ無し / Lint・Test・カバレッジ80%以上 | L32-37 |
| [e2e.md](e2e.md) | Playwright + OpenAPI→openapi-fetch 連携 | L102-114 |
| [frontend-backend.md](frontend-backend.md) | スキーマ共有と型安全連携 | L116-120 |
| [tips.md](tips.md) | 実行コマンドは CI/CD 仕様、Pager 不使用 | L22-24 |
| [doc-workflow.md](doc-workflow.md) | implementation-plan.md 運用 | L16-20, L39-46 |

## 更新時の注意

- ルールの実体は **このディレクトリのみ**。`.cursor/rules/`・`.clinerules/`・`AGENTS.md`・`CLAUDE.md` は参照のラッパーなので、内容を直接書かない。
- 既存ルールを変更する場合は、変更理由を `docs/memo/` に残す（`policy.md` の方針）。
