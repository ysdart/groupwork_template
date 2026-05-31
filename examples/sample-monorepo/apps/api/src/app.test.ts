import { describe, expect, it } from "vitest";
import { createApp } from "./app.js";

describe("createApp", () => {
  it("GET /todos が空配列を返す", async () => {
    const app = createApp();
    const res = await app.request("/todos");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual([]);
  });

  it("POST /todos が作成した Todo を返す", async () => {
    const app = createApp();
    const res = await app.request("/todos", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: "first" }),
    });
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.title).toBe("first");
    expect(body.done).toBe(false);
  });

  it("GET /doc で OpenAPI JSON を返す", async () => {
    const app = createApp();
    const res = await app.request("/doc");
    const body = await res.json();
    expect(body.openapi).toBe("3.1.0");
    expect(body.paths["/todos"]).toBeDefined();
  });
});
