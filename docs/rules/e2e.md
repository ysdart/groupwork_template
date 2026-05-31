# E2E テスト（Playwright）

> 出典: [../../goals.md](../../goals.md) L102-114

## 基本方針

- すべてのコードの **作成・修正・削除** 時に、主要なユーザーフローを Playwright で E2E 検証する。
- E2E は **すべての Unit Test が完了した後** の最終チェックとする。
- 失敗時は **スクリーンショットと動画を自動保存** する（Playwright の `trace: 'on-first-retry'` 等で有効化）。

## 実行順序

E2E を実行する際は **必ず** 以下の順で行う:

1. `/doc` エンドポイントの **OpenAPI JSON を生成**（Hono + zod-openapi で `app.doc('/doc', ...)`）
2. `openapi-typescript` で型を更新
3. `openapi-fetch` クライアントの再生成
4. サーバー（apps/api）とフロント（apps/web）を起動
5. `npx playwright test` を実行

npm script 例:

```sh
npm run openapi:gen     # 1
npm run openapi:types   # 2 + 3
npm run dev             # 4（並列起動）
npm run e2e             # 5
```

詳細は [../tooling/playwright.md](../tooling/playwright.md) / [../tooling/task-runner.md](../tooling/task-runner.md)。

## テストデータの取り扱い

- テストデータは **毎回リセット可能** にし、他テストと状態を共有しない（テスト間で副作用を残さない）。
- DB を使う場合は seed → run → teardown を1テストスイートごとに完結させる。

## CI

- CI では `playwright test --reporter=list,html` を **必須** とする。
- HTML レポート（`playwright-report/`）と失敗時の trace/screenshot/video をアーティファクトとしてアップロードする。

## 関連

- [testing.md](testing.md)
- [frontend-backend.md](frontend-backend.md)
- [../tooling/playwright.md](../tooling/playwright.md)
