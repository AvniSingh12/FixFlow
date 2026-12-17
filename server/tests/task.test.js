
const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const { app } = require("../server");
const Task = require("../models/Task");

// 1. Health check
test("GET / should return API health status", async () => {
  const response = await request(app).get("/");

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.message, "FixFlow API is running!");
});

// 2. Fetch all tasks
test("GET /api/tasks should return all tasks", async (t) => {
  t.mock.method(Task, "find", () => ({
    sort: async () => [
      {
        _id: "test123",
        title: "Test task",
        status: "Pending",
        priority: "Medium",
      },
    ],
  }));

  const response = await request(app).get("/api/tasks");

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.count, 1);
  assert.equal(response.body.data[0].title, "Test task");
});

test("GET /api/tasks should escape regex special characters in search", async (t) => {
  const escapedSearch = "\\[\\.\\*\\(";

  t.mock.method(Task, "find", (filter) => {
    assert.deepEqual(filter, {
      $or: [
        { title: { $regex: escapedSearch, $options: "i" } },
        { description: { $regex: escapedSearch, $options: "i" } },
      ],
    });

    return { sort: async () => [] };
  });

  const response = await request(app)
    .get("/api/tasks")
    .query({ search: "[.*(" });

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.count, 0);
});

// 3. Create a task
test("POST /api/tasks should create a task", async (t) => {
  t.mock.method(Task, "create", async (taskData) => ({
    _id: "newtask123",
    ...taskData,
  }));

  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "Automated test task",
      description: "Created using Supertest",
      status: "Pending",
      priority: "High",
      category: "Testing",
    });

  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.title, "Automated test task");
});

// 4. Reject an empty task title
test("POST /api/tasks should reject an empty title", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "   ",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Task title is required");
});

// 5. Update a task
test("PUT /api/tasks/:id should update a task", async (t) => {
  const taskId = "507f1f77bcf86cd799439011";

  t.mock.method(
    Task,
    "findByIdAndUpdate",
    async (receivedId, updates, options) => {
      assert.equal(receivedId, taskId);
      assert.deepEqual(updates, {
        title: "Updated test task",
        status: "Completed",
      });
      assert.deepEqual(options, { new: true, runValidators: true });

      return {
        _id: taskId,
        title: "Updated test task",
        status: "Completed",
      };
    }
  );

  const response = await request(app)
    .put(`/api/tasks/${taskId}`)
    .send({
      title: "Updated test task",
      status: "Completed",
    });

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.title, "Updated test task");
});

test("PUT /api/tasks/:id should reject an empty update body", async () => {
  const taskId = "507f1f77bcf86cd799439011";
  const response = await request(app)
    .put(`/api/tasks/${taskId}`)
    .send({});

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "No valid update fields supplied");
});

test("PUT /api/tasks/:id should reject a missing update body", async () => {
  const taskId = "507f1f77bcf86cd799439011";
  const response = await request(app).put(`/api/tasks/${taskId}`);

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "No valid update fields supplied");
});

test("PUT /api/tasks/:id should reject unsupported update fields", async () => {
  const taskId = "507f1f77bcf86cd799439011";
  const response = await request(app)
    .put(`/api/tasks/${taskId}`)
    .send({ unsupported: "value" });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "No valid update fields supplied");
});

// 6. Reject an invalid task ID
test("PUT /api/tasks/:id should reject an invalid ID", async () => {
  const response = await request(app)
    .put("/api/tasks/invalid-id")
    .send({
      title: "Updated task",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Invalid task ID");
});

// 7. Delete a task
test("DELETE /api/tasks/:id should delete a task", async (t) => {
  const taskId = "507f1f77bcf86cd799439011";

  t.mock.method(Task, "findByIdAndDelete", async () => ({
    _id: taskId,
  }));

  const response = await request(app).delete(
    `/api/tasks/${taskId}`
  );

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.message, "Task deleted successfully");
});

// 8. Return 404 for an unknown route
test("Unknown routes should return 404", async () => {
  const response = await request(app).get("/unknown-route");

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Route not found");
});
test("POST /api/tasks should reject a non-string title", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: 12345,
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.message, "Task title is required");
});