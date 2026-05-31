# groupwork_template

複数人で **AI 駆動開発** を行うときに必要な情報を集約したテンプレートリポジトリ。
目的は [goals.md](goals.md) を参照。

## このリポジトリの構成

```text
.
├── goals.md                       # 最終目標と必要ファイル一覧（出発点）
├── README.md                      # （このファイル）
├── AGENTS.md                      # 汎用 AI エージェント共通エントリ
├── CLAUDE.md                      # Claude Code 用エントリ
├── llms.txt / llms-full.txt       # 参考用
│
├── .cursor/rules/                 # Cursor 用ルール（本体は docs/rules/ を参照）
├── .clinerules/                   # Cline 用ルール（同上）
├── .claude/commands/              # Claude Code 用スラッシュコマンド
│
├── docs/
│   ├── plans/                     # 制作意図・計画スナップショット保管
│   ├── rules/                     # チーム共有ルール本体（SSOT）
│   ├── commands/                  # 再利用手順書（save-implementation-plan / selfcheck）
│   ├── tooling/                   # Vitest / Biome / Playwright / Zod / Task Runner / CI-CD
│   ├── workspace-bootstrap-prompt.md  # 新規 workspace 立ち上げ用プロンプト
│   ├── adr/                       # ADR（Michael Nygard 形式）
│   ├── design/                    # Design Doc（Google 形式）
│   ├── prompt/                    # implementation-plan.md の時刻付き退避
│   └── memo/                      # ライブラリ変更・削除・例外などの変更理由メモ
│
├── ignore-templates/              # .gitignore / .claudeignore / .clineignore / .cursorignore の原型
└── examples/
    └── sample-monorepo/           # React+Vite+Tailwind / Hono+Zod+esbuild / Playwright のサンプル
```

## 使い方

### 1. ルールを把握する

エージェントもヒトも、まず以下を順に読む:

1. [goals.md](goals.md) — 何を作りたいか
2. [AGENTS.md](AGENTS.md) — 全エージェント共通エントリ
3. [docs/rules/README.md](docs/rules/README.md) — ルール本体の索引
4. [docs/commands/README.md](docs/commands/README.md) — よく使う手順書
5. [docs/tooling/README.md](docs/tooling/README.md) — ツール設定方針

### 2. 新規プロジェクトを立ち上げる

1. 本テンプレートをコピー（または fork）する。
2. [ignore-templates/README.md](ignore-templates/README.md) に従って ignore ファイルを設置する。
3. [docs/workspace-bootstrap-prompt.md](docs/workspace-bootstrap-prompt.md) のプロンプトを AI エージェントに渡す。
4. 生成後は [examples/sample-monorepo/](examples/sample-monorepo/) と同等の構成・スクリプトが揃う想定。

### 3. 既存プロジェクトに組み込む

- [docs/rules/](docs/rules/) を SSOT として参照させ、各エージェントのラッパーだけを既存リポジトリに導入する。
- ルールの追加・変更は **必ず `docs/rules/` を直接編集** する（`.cursor/rules/` などの転載先は更新不要）。

## 設計上のポイント

- **ルールの SSOT 化**: [docs/rules/](docs/rules/) のみが本体。各 AI エージェント（Cursor / Claude Code / Cline）の設定ファイルは参照のラッパー。
- **制作意図の保存**: [docs/plans/](docs/plans/) に計画スナップショットを残し、後から「なぜこうしたか」を追える。
- **完了基準の明確化**: [docs/rules/task-completion.md](docs/rules/task-completion.md) と [docs/commands/selfcheck.md](docs/commands/selfcheck.md) で「完了」を機械的に判定可能にする。
- **フロント/バック連携の型安全**: [docs/rules/frontend-backend.md](docs/rules/frontend-backend.md) と [docs/tooling/zod.md](docs/tooling/zod.md) に従い、Zod を SSOT に OpenAPI 経由で型を自動生成。

## ライセンス

未定。プロジェクトで採用する際に決定して本ファイルに追記すること。
