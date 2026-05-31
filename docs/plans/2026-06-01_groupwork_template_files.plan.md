---
name: groupwork template files
created_at: 2026-06-01
source: c:\Users\yasuw\.cursor\plans\groupwork_template_files_2126255a.plan.md
overview: 複数人でのAI駆動開発を支援するため、ルール本体は`docs/rules/`に一元化し、Cursor / Claude Code / Cline 各エージェントからは参照のみさせる構成で、ルール・コマンド・ツール調整・Ignoreテンプレ・モノレポサンプル一式を整備する。
todos:
  - id: rules_body
    content: docs/rules/ にルール本体（policy / coding / testing / task-completion / e2e / frontend-backend / tips / doc-workflow）を作成
  - id: agent_wrappers
    content: AGENTS.md / CLAUDE.md / .cursor/rules/*.mdc / .clinerules/*.md を docs/rules/* 参照形式で作成
  - id: commands
    content: docs/commands/save-implementation-plan.md と selfcheck.md、および .claude/commands/ のラッパーを作成
  - id: doc_dirs
    content: docs/adr, docs/design, docs/prompt, docs/memo を .gitkeep + 目的説明READMEで作成
  - id: tooling_docs
    content: docs/tooling/ に vitest / biome / playwright / zod / task-runner / ci-cd の調整情報を作成
  - id: ignore_templates
    content: ignore-templates/ に gitignore / claudeignore / clineignore の .template を作成
  - id: bootstrap_prompt
    content: docs/workspace-bootstrap-prompt.md を作成
  - id: sample_monorepo
    content: examples/sample-monorepo/ に React+Vite+Tailwind / Hono+esbuild / packages/shared(Zod) / GitHub Actions / Biome / Vitest / Playwright 設定一式を作成
  - id: readme
    content: ルートREADME.md でテンプレ全体の使い方と各ファイルへの導線を整備
---

# groupwork_template 必要ファイル群 計画

> 本ファイルは制作意図および今後の変更意図判断の根拠として保管している計画書のスナップショットです。
> 原本: `c:\Users\yasuw\.cursor\plans\groupwork_template_files_2126255a.plan.md`
> 関連: [../../goals.md](../../goals.md)

## 設計方針

- ルール本体は [docs/rules/](../rules/) に **Single Source of Truth** として配置し、各エージェント設定ファイルからはリンク参照のみ行う（重複・乖離を防ぐ）。
- `goals.md` の「# 必要ファイル」14項目を、ルール／コマンド／ツール調整／Ignoreテンプレ／サンプルモノレポの5カテゴリに整理する。
- 技術スタック: React + Vite + TailwindCSS / Hono / TypeScript / Biome / Vitest / Playwright / Zod / esbuild、npm workspaces。

## 全体ディレクトリ構成（追加分のみ）

```text
groupwork_template/
├── README.md                            # テンプレ全体の使い方
├── AGENTS.md                            # 汎用エージェント向けエントリ（Cursor 1.0+も読む）
├── CLAUDE.md                            # Claude Code 向けエントリ
├── .cursor/rules/*.mdc                  # Cursor 用ルール（本体はdocs参照）
├── .clinerules/*.md                     # Cline 用ルール（本体はdocs参照）
├── .claude/commands/*.md                # Claude スラッシュコマンド
├── docs/
│   ├── plans/                           # 本ファイル含む計画スナップショット保管
│   ├── rules/                           # ルール本体（SSOT）
│   ├── commands/                        # 手順書（save-implementation-plan / selfcheck）
│   ├── tooling/                         # Vitest/Biome/Playwright/Zod/CI/CD/task-runner調整情報
│   ├── workspace-bootstrap-prompt.md    # workspace生成用サンプルプロンプト
│   ├── adr/   design/   prompt/   memo/ # save-implementation-plan の格納先
├── ignore-templates/                    # Ignore系の原型
└── examples/sample-monorepo/            # workspaceサンプル（モノレポ）
```

## 1. ルール本体（[docs/rules/](../rules/)）

`goals.md` の各セクションを 1ファイル = 1関心ごと に分割。

- [docs/rules/policy.md](../rules/policy.md) — セキュリティ最優先 / KISS / コメント・削除・ライブラリ変更時は `docs/memo` 記録 / 依存最小化（`goals.md` L11-14）
- [docs/rules/coding.md](../rules/coding.md) — 既存コード尊重・重複禁止、ライブラリ導入時のライセンス確認、Git Commit は明示依頼時のみ、Debug は1観点ごと（L88-100）
- [docs/rules/testing.md](../rules/testing.md) — Kent Beck TDD、`npm run test` 常時通過、Formatter/Linter 同時通過（L26-30）
- [docs/rules/task-completion.md](../rules/task-completion.md) — デグレ無し / Format・Lint・Test 一貫成功 / カバレッジ 80%必達100%目標 / `npx vitest --run --coverage`（L32-37）
- [docs/rules/e2e.md](../rules/e2e.md) — Playwright 主要フロー、OpenAPI生成→openapi-typescript→openapi-fetch 再生成、`playwright test --reporter=list,html` CI 必須（L102-114）
- [docs/rules/frontend-backend.md](../rules/frontend-backend.md) — スキーマ共有と型安全のための連携方式（L116-120、Hono+Zod+OpenAPI で具体化）
- [docs/rules/tips.md](../rules/tips.md) — 実行コマンドは CI/CD 仕様、Pager 不使用（L22-24）
- [docs/rules/doc-workflow.md](../rules/doc-workflow.md) — implementation-plan.md 運用と `save-implementation-plan` 推奨（L16-20）

## 2. エージェント別ルール参照（薄いラッパー）

各エージェントの設定ファイル形式に合わせて作成し、本体は `docs/rules/*` を参照する。

- [AGENTS.md](../../AGENTS.md) — プロジェクト概要 + `docs/rules/*` への参照リスト（Cursor 1.0+ / OpenAI Codex 等が読む共通ファイル）
- `.cursor/rules/00-policy.mdc` ほか `10-coding.mdc` / `20-testing.mdc` / `30-task-completion.mdc` / `40-e2e.mdc` / `50-frontend-backend.mdc` — フロントマター `alwaysApply: true` を付けて `@docs/rules/xxx.md` を参照
- [CLAUDE.md](../../CLAUDE.md) — Claude Code 用エントリ、`docs/rules/*.md` を `@` インポート
- `.clinerules/00-policy.md` ほか同等の md 群 — Cline 用、内容は `docs/rules/*` の転載または参照

サンプル（Cursor mdc）:

```mdc
---
description: チーム共通ポリシー
alwaysApply: true
---
@docs/rules/policy.md
```

## 3. コマンド系（[docs/commands/](../commands/) + `.claude/commands/`）

`goals.md` L39-46, L48-54 をコマンド化。

- [docs/commands/save-implementation-plan.md](../commands/save-implementation-plan.md) — 手順本体: ① `implementation-plan.md` を `docs/prompt/implementation_plan_yyyymmddhhmmss.md` へ退避、② Michael Nygard 形式 ADR を `docs/adr` へ、③ Google Design Docs 形式 Design Doc を `docs/design` へ、④ 元ファイル削除
- [docs/commands/selfcheck.md](../commands/selfcheck.md) — 要件・設計レビュー、npm script 動作、カバレッジ 80%、デグレ無しの再実行、未完了時の合意プロセス
- `.claude/commands/save-implementation-plan.md` / `.claude/commands/selfcheck.md` — Claude Code のスラッシュコマンドとして `docs/commands/*` を呼ぶ薄いラッパー

`docs/{adr,design,prompt,memo}/` は `.gitkeep` + README で目的を明示しておく（`memo` は policy のコメント変更記録先）。

## 4. ツール調整情報（[docs/tooling/](../tooling/)）

`goals.md` L64-86 の各項目を 1ファイルずつ。

- [docs/tooling/vitest.md](../tooling/vitest.md) — Kent Beck 準拠方針、`vitest.config.ts` 推奨設定、カバレッジ閾値 80%
- [docs/tooling/biome.md](../tooling/biome.md) — `biome.json` の formatter/linter 方針、import 整列、推奨ルールセット
- [docs/tooling/playwright.md](../tooling/playwright.md) — テストデータリセット方針、失敗時 screenshot/video 自動保存、CI レポーター
- [docs/tooling/zod.md](../tooling/zod.md) — 型安全方針、`@hono/zod-openapi` でのフロント/バック共有
- [docs/tooling/task-runner.md](../tooling/task-runner.md) — npm scripts 一覧（`test` / `lint` / `format` / `coverage` / `e2e` / `openapi:gen` / `openapi:types`）
- [docs/tooling/ci-cd.md](../tooling/ci-cd.md) — GitHub Actions の job 構成、Pager 不使用、CI 必須コマンド一覧

## 5. Ignoreテンプレート（[ignore-templates/](../../ignore-templates/)）

`goals.md` L56-58。原型としてサフィックス `.template` で配置（誤適用防止）。

- `ignore-templates/gitignore.template` — Node/TS/Vite/Playwright artifacts/Biome cache/coverage
- `ignore-templates/claudeignore.template` — `.env*`, `node_modules`, `dist`, `playwright-report`, `coverage`, secrets 系
- `ignore-templates/clineignore.template` — 同様

## 6. workspace 生成プロンプト & サンプル

- [docs/workspace-bootstrap-prompt.md](../workspace-bootstrap-prompt.md) — フォルダ構成・技術スタック・初期 npm scripts をエージェントに渡すサンプルプロンプト（`goals.md` L60-62）
- [examples/sample-monorepo/](../../examples/sample-monorepo/) — モノレポ実物（`goals.md` L122-124）

サンプルモノレポ構成:

```text
examples/sample-monorepo/
├── package.json                # npm workspaces, scripts (test/lint/format/e2e/coverage/openapi:*)
├── tsconfig.base.json
├── biome.json
├── vitest.config.ts
├── playwright.config.ts
├── .github/workflows/ci.yml    # lint -> test+coverage -> build -> e2e
├── apps/
│   ├── web/                    # React + Vite + Tailwind + openapi-fetch
│   │   ├── vite.config.ts
│   │   ├── tailwind.config.ts
│   │   └── src/
│   └── api/                    # Hono + @hono/zod-openapi + esbuild
│       ├── build.mjs           # esbuild 設定
│       └── src/
└── packages/
    └── shared/                 # Zod スキーマ共有（フロント/バックで型を一元管理）
        └── src/schemas/
```

## 7. データフロー（フロント/バック連携の参考図）

```mermaid
flowchart LR
    Shared["packages/shared (Zod schemas)"] --> Api["apps/api (Hono + zod-openapi)"]
    Api -->|"/doc OpenAPI JSON"| Gen["openapi-typescript"]
    Gen --> Types["apps/web 型"]
    Types --> Web["apps/web (openapi-fetch)"]
    Shared --> Web
    Web -->|"HTTP"| Api
```

## 8. 既存資産の扱い

- `goals.md` / `llms.txt` / `llms-full.txt` はそのまま残置（`llms.txt` は L76-78 の通り参考用）。
- `README.md` 冒頭から `goals.md` と `docs/rules/` へ導線を張る。

## 9. 想定外として確認したい点

- パッケージマネージャ: `goals.md` の `npm run test` 記載に合わせ **npm workspaces** で計画。pnpm 希望なら差し替え可能。
- `frontend-backend.md` L119-120 の `1. hogehoge / 2. fugafuga` は **Hono + zod-openapi → openapi-typescript/openapi-fetch** で具体化する想定。別案があれば差し替え可能。

## 10. 変更履歴

- 2026-06-01: 初版（goals.md L5-124 を 5カテゴリに整理）
