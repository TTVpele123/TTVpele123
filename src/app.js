"use strict";

const path = require("path");
const express = require("express");
const { TaskStore, ValidationError } = require("./store");

/**
 * Build an Express app around a task store. Exported separately from the
 * server bootstrap so tests can mount it without binding a port.
 */
function createApp(store = new TaskStore()) {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
  });

  app.get("/api/tasks", (_req, res) => {
    res.json(store.list());
  });

  app.post("/api/tasks", (req, res) => {
    try {
      const task = store.create(req.body && req.body.title);
      res.status(201).json(task);
    } catch (err) {
      handleError(res, err);
    }
  });

  app.patch("/api/tasks/:id", (req, res) => {
    try {
      const task = store.update(req.params.id, req.body || {});
      if (!task) {
        return res.status(404).json({ error: "task not found" });
      }
      res.json(task);
    } catch (err) {
      handleError(res, err);
    }
  });

  app.delete("/api/tasks/:id", (req, res) => {
    const removed = store.remove(req.params.id);
    if (!removed) {
      return res.status(404).json({ error: "task not found" });
    }
    res.status(204).end();
  });

  app.use(express.static(path.join(__dirname, "..", "public")));

  return app;
}

function handleError(res, err) {
  if (err instanceof ValidationError) {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  return res.status(500).json({ error: "internal server error" });
}

module.exports = { createApp };
