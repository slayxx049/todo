const { test, expect } = require("@playwright/test");

test("the deployed To Do interface loads", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));

  await page.goto("/");
  await expect(page).toHaveTitle("To Do");
  await expect(page.locator(".smart-lists")).toBeVisible();
  await expect(page.locator('[data-list="My Day"]')).toBeVisible();
  await expect(page.locator('[data-list="Tasks"]')).toBeVisible();
  await expect(page.locator("#newTaskInput")).toBeVisible();
  await expect(page.locator("#addTaskForm button[type='submit']")).toBeVisible();

  expect(pageErrors, "unexpected browser JavaScript errors").toEqual([]);
});

test("a temporary task can be created, opened, edited, completed, and deleted", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));

  await page.goto("/");
  await expect(page.locator("#newTaskInput")).toBeVisible();

  // Each test gets a fresh Playwright browser context and isolated local storage.
  const originalTitle = `Playwright temporary task ${Date.now()}`;
  const editedTitle = `${originalTitle} edited`;

  await page.locator("#newTaskInput").fill(originalTitle);
  await page.locator("#addTaskForm button[type='submit']").click();

  let taskRow = page.locator(".task-row").filter({ hasText: originalTitle });
  await expect(taskRow).toBeVisible();
  await taskRow.click();

  const detailsTitle = page.locator("#detailTitle");
  await expect(detailsTitle).toHaveValue(originalTitle);
  await detailsTitle.fill(editedTitle);
  await detailsTitle.blur();

  taskRow = page.locator(".task-row").filter({ hasText: editedTitle });
  await expect(taskRow).toBeVisible();

  // Confirm that the edit survives a full page reload.
  await page.reload();
  taskRow = page.locator("#taskList .task-row").filter({ hasText: editedTitle });
  await expect(taskRow).toBeVisible();
  await taskRow.click();
  await expect(page.locator("#detailTitle")).toHaveValue(editedTitle);

  // Complete the task through the task-details control.
  await page.locator("#detailComplete").check();
  const completedRow = page.locator("#completedTasks .task-row").filter({ hasText: editedTitle });
  await expect(completedRow).toBeVisible();

  // Delete only the uniquely named temporary task created by this test.
  await expect(page.locator("#deleteTask")).toBeVisible();
  await page.locator("#deleteTask").click();
  await expect(page.locator("#taskList .task-row").filter({ hasText: editedTitle })).toHaveCount(0);
  await expect(page.locator("#completedTasks .task-row").filter({ hasText: editedTitle })).toHaveCount(0);

  expect(pageErrors, "unexpected browser JavaScript errors").toEqual([]);
});
