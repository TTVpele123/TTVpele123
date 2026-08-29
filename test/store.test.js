"use strict";

const { TaskStore, ValidationError } = require("../src/store");

describe("TaskStore", () => {
  let store;

  beforeEach(() => {
    store = new TaskStore();
  });

  test("starts empty", () => {
    expect(store.list()).toEqual([]);
  });

  test("creates a task with defaults", () => {
    const task = store.create("Buy milk");
    expect(task).toMatchObject({ id: 1, title: "Buy milk", done: false });
    expect(typeof task.createdAt).toBe("string");
    expect(store.list()).toHaveLength(1);
  });

  test("trims titles and rejects empty ones", () => {
    expect(store.create("  spaced  ").title).toBe("spaced");
    expect(() => store.create("   ")).toThrow(ValidationError);
    expect(() => store.create("")).toThrow(ValidationError);
  });

  test("assigns incrementing ids", () => {
    const a = store.create("a");
    const b = store.create("b");
    expect(b.id).toBe(a.id + 1);
  });

  test("updates done state and title", () => {
    const task = store.create("a");
    expect(store.update(task.id, { done: true }).done).toBe(true);
    expect(store.update(task.id, { title: "renamed" }).title).toBe("renamed");
  });

  test("rejects empty title on update", () => {
    const task = store.create("a");
    expect(() => store.update(task.id, { title: "  " })).toThrow(ValidationError);
  });

  test("returns null when updating a missing task", () => {
    expect(store.update(999, { done: true })).toBeNull();
  });

  test("removes tasks", () => {
    const task = store.create("a");
    expect(store.remove(task.id)).toBe(true);
    expect(store.remove(task.id)).toBe(false);
    expect(store.list()).toHaveLength(0);
  });
});
