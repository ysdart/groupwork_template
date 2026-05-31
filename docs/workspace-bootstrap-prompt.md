# Workspace 生成用 サンプルプロンプト

> 出典: [../goals.md](../goals.md) L60-62

新規プロジェクトを立ち上げる際に、AI エージェントへ渡す **初期プロンプトのサンプル** です。
本テンプレート（groupwork_template）のルールとサンプルモノレポを下敷きにします。

## 使い方

1. 本テンプレートを新規リポジトリにコピー（または fork）する。
2. `ignore-templates/*.template` から `.gitignore` / `.claudeignore` / `.clineignore` / `.cursorignore` を作成する（[../ignore-templates/README.md](../ignore-templates/README.md)）。
3. 下記プロンプトを AI エージェント（Cursor / Claude Code / Cline）に投入する。
4. エージェントは `AGENTS.md` / `CLAUDE.md` / `.cursor/rules/` / `.clinerules/` を経由して `docs/rules/` を読み込み、本プロンプトを実行する。

## プロンプト本体

```text
あなたはこのリポジトリの初期化担当エージェントです。
リポジトリ直下の AGENTS.md と docs/rules/ をすべて読み込み、その内容を順守してください。

## ゴール
examples/sample-monorepo/ と同等のモノレポ構成を、リポジトリ直下に新規生成してください。

## 技術スタック（固定）
- パッケージマネージャ: npm workspaces
- 言語: TypeScript（strict）
- フロントエンド: React + Vite + TailwindCSS
- バックエンド: Hono + @hono/zod-openapi、ビルドは esbuild
- スキーマ: Zod を packages/shared に集約
- フロント/バック連携: /doc から openapi-typescript で型生成 + openapi-fetch
- テスト: Vitest（カバレッジ 80% 必達 / 100% 目標）
- E2E: Playwright（reporter=list,html、trace=on-first-retry）
- Linter/Formatter: Biome
- CI: GitHub Actions（lint -> test+coverage -> build -> openapi:* -> e2e）

## ディレクトリ構成（生成対象）
- apps/web   : React + Vite + Tailwind + openapi-fetch
- apps/api   : Hono + @hono/zod-openapi + esbuild
- packages/shared : Zod スキーマ
- .github/workflows/ci.yml
- biome.json / vitest.config.ts / playwright.config.ts / tsconfig.base.json
- package.json（npm workspaces。標準 scripts は docs/tooling/task-runner.md と一致させる）

## 必ず満たすこと
- docs/rules/policy.md（セキュリティ最優先 / KISS / 依存最小化 / 変更記録）
- docs/rules/coding.md（既存コード尊重・重複禁止）
- docs/rules/testing.md（Kent Beck 準拠 TDD、npm run test 常時 green）
- docs/rules/task-completion.md（Format/Lint/Test/Coverage 80%+ / E2E）
- docs/rules/e2e.md（openapi:gen -> openapi:types -> playwright test の順）
- docs/rules/frontend-backend.md（Zod を SSOT に、型を手書きしない）
- docs/rules/tips.md（CI/CD と同じコマンド、Pager 不使用）
- docs/rules/doc-workflow.md（implementation-plan.md 運用）

## 実装手順
1. まず implementation-plan.md を作成し、上記をブレイクダウンする
2. ユーザーに計画を提示し、合意を得る
3. 合意後にファイルを生成する（コミットは明示依頼があるまで行わない）
4. すべての npm scripts が動作することを実行で確認する
5. docs/commands/selfcheck.md を通過させる
6. 完了したら docs/commands/save-implementation-plan.md を実行する

## 出力するべきもの
- 生成したファイル一覧
- npm scripts の実行結果（test / coverage / lint / e2e）
- カバレッジの実測値
- selfcheck の結果（completed フォーマット）
```

## バリエーション

- **既存リポジトリへの組み込み**: 「新規生成」ではなく「既存構成を docs/rules/ に整合させる差分提示」に書き換える。
- **フロントだけ／バックだけ生成**: 不要な workspace を「対象外」と明記する。

## 関連

- [tooling/task-runner.md](tooling/task-runner.md) — npm scripts の標準セット
- [tooling/ci-cd.md](tooling/ci-cd.md) — GitHub Actions の構成
- [../examples/sample-monorepo/](../examples/sample-monorepo/) — 生成物の正解例
