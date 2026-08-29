"use strict";

/**
 * A tiny in-memory task store. Kept separate from the HTTP layer so it can be
 * unit tested in isolation and swapped for a real database later.
 */
class TaskStore {
  constructor() {
    this._tasks = new Map();
    this._nextId = 1;
  }

  list() {
    return Array.from(this._tasks.values()).sort((a, b) => a.id - b.id);
  }

  get(id) {
    return this._tasks.get(Number(id)) || null;
  }

  create(title) {
    const trimmed = typeof title === "string" ? title.trim() : "";
    if (!trimmed) {
      throw new ValidationError("title is required");
    }
    const task = {
      id: this._nextId++,
      title: trimmed,
      done: false,
      createdAt: new Date().toISOString(),
    };
    this._tasks.set(task.id, task);
    return task;
  }

  update(id, patch) {
    const task = this.get(id);
    if (!task) {
      return null;
    }
    if (patch.title !== undefined) {
      const trimmed = typeof patch.title === "string" ? patch.title.trim() : "";
      if (!trimmed) {
        throw new ValidationError("title cannot be empty");
      }
      task.title = trimmed;
    }
    if (patch.done !== undefined) {
      task.done = Boolean(patch.done);
    }
    this._tasks.set(task.id, task);
    return task;
  }

  remove(id) {
    return this._tasks.delete(Number(id));
  }

  clear() {
    this._tasks.clear();
    this._nextId = 1;
  }
}

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

module.exports = { TaskStore, ValidationError };
