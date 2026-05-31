# AGENTS.md

このリポジトリで動く **すべての AI エージェント** が従う共通エントリポイントです。
（Cursor 1.0+ / OpenAI Codex / その他汎用エージェントが読み込みます。Cursor 専用ルールは `.cursor/rules/`、Claude Code 専用は `CLAUDE.md`、Cline 専用は `.clinerules/` を参照）

## このリポジトリの目的

複数人で AI 駆動開発をするときに必要な情報を集約した **テンプレート** です。
詳しくは [goals.md](goals.md) を参照してください。

## 必ず読むルール（SSOT）

エージェントは作業開始前に以下をすべて読み込み、内容を順守してください。

- [docs/rules/policy.md](docs/rules/policy.md) — セキュリティ / KISS / 依存最小化 / 変更記録
- [docs/rules/coding.md](docs/rules/coding.md) — 既存コード尊重・重複禁止・Debug 方針
- [docs/rules/testing.md](docs/rules/testing.md) — Kent Beck 準拠 TDD
- [docs/rules/task-completion.md](docs/rules/task-completion.md) — 完了基準（Lint/Test/カバレッジ80%+）
- [docs/rules/e2e.md](docs/rules/e2e.md) — Playwright + OpenAPI 連動
- [docs/rules/frontend-backend.md](docs/rules/frontend-backend.md) — スキーマ共有 / 型安全
- [docs/rules/tips.md](docs/rules/tips.md) — 実行コマンドは CI/CD 仕様 / Pager 不使用
- [docs/rules/doc-workflow.md](docs/rules/doc-workflow.md) — implementation-plan.md 運用

## よく使うコマンド（手順書）

- [docs/commands/save-implementation-plan.md](docs/commands/save-implementation-plan.md) — 実装計画書の事後処理
- [docs/commands/selfcheck.md](docs/commands/selfcheck.md) — タスク完了前のセルフレビュー

## ツール設定方針

- [docs/tooling/vitest.md](docs/tooling/vitest.md)
- [docs/tooling/biome.md](docs/tooling/biome.md)
- [docs/tooling/playwright.md](docs/tooling/playwright.md)
- [docs/tooling/zod.md](docs/tooling/zod.md)
- [docs/tooling/task-runner.md](docs/tooling/task-runner.md)
- [docs/tooling/ci-cd.md](docs/tooling/ci-cd.md)

## サンプル実装

- [examples/sample-monorepo/](examples/sample-monorepo/) — React+Vite+Tailwind / Hono / Zod / Vitest / Playwright / Biome のモノレポ最小サンプル
- [docs/workspace-bootstrap-prompt.md](docs/workspace-bootstrap-prompt.md) — 新規 workspace を立ち上げるときに使うサンプルプロンプト

## 制作意図・変更履歴

- [docs/plans/](docs/plans/) — 設計判断の根拠と過去の計画スナップショット
