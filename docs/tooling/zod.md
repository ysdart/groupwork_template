# Zod 運用方針

> 出典: [../../goals.md](../../goals.md) L84-86, L116-120

## 基本方針

- **Single Source of Truth は Zod スキーマ**。TypeScript の型は `z.infer<typeof Schema>` で派生させ、二重定義を禁じる。
- フロント・バック・テストすべてが、同じスキーマパッケージ（`packages/shared`）を参照する。
- 外部入力（HTTP リクエスト、環境変数、ファイル、外部 API レスポンス）は **必ず Zod で検証** してから内部処理に渡す（[../rules/policy.md](../rules/policy.md) のセキュリティ最優先と整合）。

## ディレクトリ配置（モノレポ）

```text
packages/shared/
└── src/
    └── schemas/
        ├── user.ts          # z.object({ ... })
        ├── todo.ts
        └── index.ts         # export * from "./user"; etc.
```

## API 定義（Hono + zod-openapi）

```ts
import { OpenAPIHono, createRoute } from "@hono/zod-openapi";
import { UserSchema } from "@repo/shared/schemas";

const app = new OpenAPIHono();

const getUser = createRoute({
  method: "get",
  path: "/users/{id}",
  request: { params: z.object({ id: z.string().uuid() }) },
  responses: {
    200: { content: { "application/json": { schema: UserSchema } }, description: "OK" },
  },
});

app.openapi(getUser, (c) => {
  // c.req.valid("param") で型付きパラメータ取得
  // ...
});

app.doc("/doc", { openapi: "3.1.0", info: { title: "API", version: "1.0.0" } });
```

## クライアント側（openapi-typescript + openapi-fetch）

```sh
# /doc の OpenAPI JSON から型を生成
npx openapi-typescript http://localhost:8787/doc -o apps/web/src/api/schema.gen.ts
```

```ts
import createClient from "openapi-fetch";
import type { paths } from "./schema.gen";

export const api = createClient<paths>({ baseUrl: import.meta.env.VITE_API_BASE });

const { data, error } = await api.GET("/users/{id}", { params: { path: { id } } });
```

## 環境変数の検証例

```ts
import { z } from "zod";

const EnvSchema = z.object({
  DATABASE_URL: z.string().url(),
  PORT: z.coerce.number().int().positive().default(8787),
});

export const env = EnvSchema.parse(process.env);
```

## アンチパターン

- スキーマと TypeScript 型を別々に定義してずれる → `z.infer` のみ使用。
- API レスポンスを `any` で受け取って画面で都度型アサーション → 自動生成された `paths` 型 + Zod 再検証を使う。
- フロント側でレスポンスを **Zod 再検証しない** → クリティカルな箇所では必ず再検証（特に金額・権限まわり）。
