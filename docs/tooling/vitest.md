# Vitest 調整情報

> 出典: [../../goals.md](../../goals.md) L26-37, L64-66

## 基本方針

- Kent Beck 準拠の TDD（[../rules/testing.md](../rules/testing.md)）。
- すべてのテストは **CI と同じコマンド** `npm run test` で実行する（[../rules/tips.md](../rules/tips.md)）。
- カバレッジは **80% 必達 / 100% 目標**（[../rules/task-completion.md](../rules/task-completion.md)）。
- カバレッジ取得は `npx vitest --run --coverage`。

## 推奨 `vitest.config.ts`

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    globals: false,
    include: ["**/*.test.ts", "**/*.test.tsx"],
    exclude: ["**/node_modules/**", "**/dist/**", "**/e2e/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "**/*.test.{ts,tsx}",
        "**/__mocks__/**",
        "**/*.d.ts",
        "**/index.ts",
      ],
    },
  },
});
```

> フロント（apps/web）では `environment: "jsdom"` を別途プロジェクト指定で差し替える。Vitest の workspaces 機能で `apps/*/vitest.config.ts` をルート集約する。

## 推奨 npm scripts（[task-runner.md](task-runner.md) と整合）

```json
{
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "coverage": "vitest run --coverage"
  }
}
```

## アンチパターン

- `vitest.config.ts` に環境差分を直書きする → workspaces または `defineProject` で分割する。
- `test.skip` 長期放置 → `docs/memo/` に理由を残すか、削除する。
- カバレッジ閾値を下げて通す → 原因究明を先に。例外的に下げる場合は `docs/memo/` に記録（[../rules/policy.md](../rules/policy.md)）。
