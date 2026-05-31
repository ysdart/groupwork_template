# タスクランナー（npm scripts）

> 出典: [../../goals.md](../../goals.md) L72-74

## 基本方針

- **タスクは npm scripts に集約** する。Makefile / shell スクリプトに散逸させない。
- **CI と同じ名前** で叩けるようにする（[../rules/tips.md](../rules/tips.md)）。
- 1 script = 1 責務。複合タスクは `&&` または `npm-run-all` で組み合わせる。

## 標準スクリプト

ルートの `package.json` に最低限以下を揃える（モノレポは `-w <workspace>` で展開）。

| script | 目的 | 実体 |
| --- | --- | --- |
| `dev` | 開発サーバー（フロント + バック並列） | `concurrently npm:dev:*` |
| `dev:api` | バック単独 | `npm -w apps/api run dev` |
| `dev:web` | フロント単独 | `npm -w apps/web run dev` |
| `build` | 本番ビルド | `npm -w apps/api run build && npm -w apps/web run build` |
| `lint` | Linter | `biome lint .` |
| `format` | Formatter（書き換え） | `biome format --write .` |
| `check` | Format + Lint + Test + Coverage を一括 | `npm run format && npm run lint && npm run test && npm run coverage` |
| `test` | Vitest 単発実行 | `vitest run` |
| `test:watch` | Vitest watch | `vitest` |
| `coverage` | カバレッジ取得 | `vitest run --coverage` |
| `e2e` | Playwright 実行 | `playwright test` |
| `e2e:install` | Playwright ブラウザ導入 | `playwright install --with-deps` |
| `openapi:gen` | API の OpenAPI JSON 生成 | `npm -w apps/api run openapi:gen` |
| `openapi:types` | フロント側型 + クライアント再生成 | `npm -w apps/web run openapi:types` |

## 完了基準ワンライナー

タスク完了前は以下で一発確認できるようにしておく:

```sh
npm run check && npm run e2e
```

これが green であれば [../rules/task-completion.md](../rules/task-completion.md) を満たす（カバレッジ閾値は `vitest.config.ts` で強制）。

## アンチパターン

- 同じ責務の script を `lint:fix` / `format:fix` / `lint-fix` のように **命名揺れ** で複数定義する → 1つに統一。
- CI 専用の `ci:test` のような script を増やす → `test` に統合し、CI 差分は環境変数で吸収。
