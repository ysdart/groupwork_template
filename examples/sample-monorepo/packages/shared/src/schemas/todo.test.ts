import { describe, expect, it } from "vitest";
import { CreateTodoInputSchema, TodoSchema } from "./todo.js";

describe("TodoSchema", () => {
  it("有効な Todo を受理する", () => {
    const ok = TodoSchema.safeParse({
      id: "11111111-1111-1111-1111-111111111111",
      title: "buy milk",
      done: false,
      createdAt: new Date().toISOString(),
    });
    expect(ok.success).toBe(true);
  });

  it("空タイトルを拒否する", () => {
    const ng = TodoSchema.safeParse({
      id: "11111111-1111-1111-1111-111111111111",
      title: "",
      done: false,
      createdAt: new Date().toISOString(),
    });
    expect(ng.success).toBe(false);
  });
});

describe("CreateTodoInputSchema", () => {
  it("title のみを必須とする", () => {
    const ok = CreateTodoInputSchema.safeParse({ title: "task" });
    expect(ok.success).toBe(true);
  });
});
