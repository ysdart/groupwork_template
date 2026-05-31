# examples/sample-monorepo

`docs/rules/` と `docs/tooling/` の方針を体現する **最小サンプルモノレポ**。

## 構成

```text
sample-monorepo/
├── package.json                # npm workspaces + 標準 scripts
├── tsconfig.base.json
├── biome.json
├── vitest.config.ts
├── playwright.config.ts
├── .github/workflows/ci.yml
├── apps/
│   ├── web/                    # React + Vite + Tailwind + openapi-fetch
│   └── api/                    # Hono + @hono/zod-openapi + esbuild
├── packages/
│   └── shared/                 # Zod スキーマ（フロント/バック共有）
└── e2e/                        # Playwright スペック
```

## 立ち上げ

```sh
npm ci
npm run -w apps/api openapi:gen      # OpenAPI JSON を生成
npm run -w apps/web openapi:types    # 型 + クライアントを再生成
npm run dev                          # フロント + バック並列起動
```

## 完了基準コマンド

```sh
npm run check && npm run e2e
```

詳細は [../../docs/rules/task-completion.md](../../docs/rules/task-completion.md) を参照。

## 注意

- 本サンプルは **構成例** であり、実行可能な雛形として最小限のコード骨格のみ持つ。
- 依存パッケージのバージョンは `npm install` 時に **その時点の最新** が入ることを想定（[../../docs/rules/policy.md](../../docs/rules/policy.md) の依存最小化方針）。
- 実プロジェクトで採用する際は ADR（[../../docs/adr/](../../docs/adr/)）に採用理由を残すこと。
