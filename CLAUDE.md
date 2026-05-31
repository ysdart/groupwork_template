# CLAUDE.md

Claude Code 用エントリポイント。実体は [AGENTS.md](AGENTS.md) および `docs/rules/` を参照してください。
Claude Code は本ファイルを優先的に読み込むため、共通ルールへのリンクをここに集約しています。

## このリポジトリの目的

複数人で AI 駆動開発をするときに必要な情報を集約したテンプレート。詳細は [goals.md](goals.md)。

## ルール（SSOT を import）

@docs/rules/policy.md
@docs/rules/coding.md
@docs/rules/testing.md
@docs/rules/task-completion.md
@docs/rules/e2e.md
@docs/rules/frontend-backend.md
@docs/rules/tips.md
@docs/rules/doc-workflow.md

## スラッシュコマンド

- `/save-implementation-plan` → [.claude/commands/save-implementation-plan.md](.claude/commands/save-implementation-plan.md)
- `/selfcheck` → [.claude/commands/selfcheck.md](.claude/commands/selfcheck.md)

## ツール設定方針

- [docs/tooling/](docs/tooling/) 配下を参照

## サンプル

- [examples/sample-monorepo/](examples/sample-monorepo/)
- [docs/workspace-bootstrap-prompt.md](docs/workspace-bootstrap-prompt.md)
