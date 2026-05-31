# フロントエンド / バックエンド連携

> 出典: [../../goals.md](../../goals.md) L116-120

サーバー（apps/api）とクライアント（apps/web）が **別チーム** であっても、スキーマ共有と型安全性を確保したまま並行開発できるようにする。

## 連携方式（採用案）

1. **Zod スキーマを共有パッケージに集約**
   - `packages/shared/src/schemas/` に Zod スキーマと TypeScript 型を定義する。
   - フロント・バックの両方が `packages/shared` を直接 import する。

2. **OpenAPI を `apps/api` から自動生成し、フロントは型と fetch クライアントを自動生成**
   - `apps/api` で `@hono/zod-openapi` を使い、Zod スキーマからエンドポイント定義 + OpenAPI 仕様を同時に書く。
   - `/doc` で OpenAPI JSON を配信する。
   - `apps/web` 側で `openapi-typescript` により型を、`openapi-fetch` によりクライアントを生成する。

## フロー図

```mermaid
flowchart LR
    Shared["packages/shared (Zod schemas)"] --> Api["apps/api (Hono + zod-openapi)"]
    Api -->|"GET /doc (OpenAPI JSON)"| Gen["openapi-typescript"]
    Gen --> Types["apps/web の型"]
    Types --> Web["apps/web (openapi-fetch)"]
    Shared --> Web
    Web -->|"HTTP"| Api
```

## 運用ルール

- API スキーマ変更時は **必ず**:
  1. `packages/shared` または `apps/api` のスキーマを更新
  2. `npm run openapi:gen && npm run openapi:types` を実行
  3. フロント側の型エラーを解消
  4. E2E（[e2e.md](e2e.md)）まで通す
- フロント側で API 型を手書きしない（必ず生成物を使う）。
- バック側でレスポンス型を手書きしない（Zod スキーマから推論する）。

## 関連

- [../tooling/zod.md](../tooling/zod.md)
- [../tooling/playwright.md](../tooling/playwright.md)
- [../../examples/sample-monorepo/](../../examples/sample-monorepo/)
