import { expect, test } from "@playwright/test";

test.describe("smoke", () => {
  test("ホームが表示され、新規 Todo を追加できる", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { name: "Sample Todos" })).toBeVisible();

    await page.getByPlaceholder("new todo").fill("first todo");
    await page.getByRole("button", { name: "Add" }).click();

    await expect(page.getByText("first todo")).toBeVisible();
  });
});
