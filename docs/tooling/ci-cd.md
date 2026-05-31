# CI/CD パイプライン情報

> 出典: [../../goals.md](../../goals.md) L80-82

## 基本方針

- CI は **GitHub Actions** をデフォルトとする。
- ローカルとまったく同じ npm scripts で実行する（[../rules/tips.md](../rules/tips.md)）。
- Pager を使わない（`GIT_PAGER=cat` / `PAGER=cat` を job 環境で設定）。
- 失敗時の調査が可能なように、Playwright / Vitest のレポートをアーティファクトとして保存する。

## ジョブ構成

```mermaid
flowchart LR
    Setup[setup: checkout + node + npm ci] --> Lint[lint: npm run lint]
    Setup --> Test[test: npm run test + coverage]
    Lint --> Build[build: npm run build]
    Test --> Build
    Build --> E2E[e2e: openapi:gen -> openapi:types -> playwright test]
    E2E --> Report[upload-artifact: playwright-report, coverage]
```

| Job | コマンド | 失敗時の扱い |
| --- | --- | --- |
| setup | `npm ci` | 必須。キャッシュは `actions/setup-node@v4` の `cache: "npm"` |
| lint | `npm run lint` | 必須 |
| test | `npm run test && npm run coverage` | 必須。カバレッジ閾値は Vitest 側で強制（[vitest.md](vitest.md)） |
| build | `npm run build` | 必須 |
| e2e | `npm run openapi:gen && npm run openapi:types && npm run e2e` | 必須。`playwright test --reporter=list,html` |

## 推奨 `.github/workflows/ci.yml`（要点）

```yaml
name: CI
on: [pull_request, push]

jobs:
  ci:
    runs-on: ubuntu-latest
    env:
      GIT_PAGER: cat
      PAGER: cat
      CI: "true"
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: "20", cache: "npm" }
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run lint
      - run: npm run test
      - run: npm run coverage
      - run: npm run build
      - run: npm run openapi:gen
      - run: npm run openapi:types
      - run: npm run e2e
      - if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: |
            playwright-report/
            test-results/
            coverage/
```

## CD（任意）

- 本テンプレートは CD まで定義しない（プロジェクト固有性が高いため）。
- 採用時は ADR（[../adr/](../adr/)）に「どの方式でデプロイするか」を残す（例: GitHub Actions + Cloudflare Pages / Workers）。
