"use strict";

const request = require("supertest");
const { createApp } = require("../src/app");
const { TaskStore } = require("../src/store");

describe("API", () => {
  let app;

  beforeEach(() => {
    app = createApp(new TaskStore());
  });

  test("GET /api/health returns ok", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test("full task lifecycle", async () => {
    // Empty at first.
    let res = await request(app).get("/api/tasks");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);

    // Create.
    res = await request(app).post("/api/tasks").send({ title: "Write tests" });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ title: "Write tests", done: false });
    const id = res.body.id;

    // List reflects creation.
    res = await request(app).get("/api/tasks");
    expect(res.body).toHaveLength(1);

    // Toggle done.
    res = await request(app).patch(`/api/tasks/${id}`).send({ done: true });
    expect(res.status).toBe(200);
    expect(res.body.done).toBe(true);

    // Delete.
    res = await request(app).delete(`/api/tasks/${id}`);
    expect(res.status).toBe(204);

    res = await request(app).get("/api/tasks");
    expect(res.body).toEqual([]);
  });

  test("POST rejects empty title with 400", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "  " });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  test("PATCH/DELETE unknown id returns 404", async () => {
    expect((await request(app).patch("/api/tasks/999").send({ done: true })).status).toBe(404);
    expect((await request(app).delete("/api/tasks/999")).status).toBe(404);
  });
});
