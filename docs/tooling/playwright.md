# Playwright 調整情報

> 出典: [../../goals.md](../../goals.md) L102-114

## 基本方針

- すべての主要ユーザーフローを E2E で検証する（[../rules/e2e.md](../rules/e2e.md)）。
- テストデータは **毎回リセット可能** にし、テスト間で状態を共有しない。
- 失敗時はスクリーンショット・動画・trace を自動保存する。
- CI では `playwright test --reporter=list,html` を必須化する。

## 推奨 `playwright.config.ts`

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? [["list"], ["html"]] : "list",
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:5173",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: [
    {
      command: "npm run -w apps/api dev",
      port: 8787,
      reuseExistingServer: !process.env.CI,
    },
    {
      command: "npm run -w apps/web dev",
      port: 5173,
      reuseExistingServer: !process.env.CI,
    },
  ],
});
```

## 推奨 npm scripts（[task-runner.md](task-runner.md) と整合）

```json
{
  "scripts": {
    "e2e": "playwright test",
    "e2e:report": "playwright show-report",
    "e2e:install": "playwright install --with-deps"
  }
}
```

## テストデータリセットの実装例

- API 側に `POST /test/reset` のような **テスト環境専用エンドポイント** を `NODE_ENV !== "production"` でガードして用意し、各 `test.beforeEach` で呼ぶ。
- DB を直に触る場合は、各テストで `BEGIN; ... ROLLBACK` するか、テスト用 schema を `setup` / `teardown` で再生成する。

## CI でのアーティファクト

- `playwright-report/`（HTML レポート）
- `test-results/`（trace, video, screenshot）

これらを GitHub Actions の `actions/upload-artifact` で保存する（[ci-cd.md](ci-cd.md)）。
