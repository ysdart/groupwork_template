import { serve } from "@hono/node-server";
import { createApp } from "./app.js";

const port = Number(process.env.PORT ?? 8787);
const app = createApp();

serve({ fetch: app.fetch, port }, (info) => {
  // 起動メッセージは pager に詰まらないよう改行で完結させる
  process.stdout.write(`api listening on http://localhost:${info.port}\n`);
});
