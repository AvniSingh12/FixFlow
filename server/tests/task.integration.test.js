const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const { test } = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

const Task = require("../models/Task");

// Load the existing root .env file
dotenv.config({
  path: path.join(__dirname, "../../.env"),
});

test("MongoDB should save, retrieve, and delete a task", async () => {
  assert.ok(
    process.env.MONGODB_URI,
    "MONGODB_URI is missing from the .env file"
  );

  try {
    // Connect to MongoDB Atlas
    await mongoose.connect(process.env.MONGODB_URI);

    // Create a unique test task
    const testTask = await Task.create({
      title: `Integration Test ${Date.now()}`,
      description: "Testing real MongoDB persistence",
      status: "Pending",
      priority: "High",
      category: "Testing",
    });

    assert.ok(testTask._id, "Task should have a MongoDB ID");

    // Retrieve the task from MongoDB
    const savedTask = await Task.findById(testTask._id);

    assert.ok(savedTask, "Task should exist in MongoDB");
    assert.equal(savedTask.title, testTask.title);
    assert.equal(savedTask.status, "Pending");

    const updatedTitle = `${testTask.title} Updated`;
    const updatedTask = await Task.findByIdAndUpdate(
      testTask._id,
      {
        title: updatedTitle,
        status: "Completed",
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    assert.ok(updatedTask, "Task should be updated in MongoDB");

    const persistedTask = await Task.findById(testTask._id);

    assert.ok(persistedTask, "Updated task should exist in MongoDB");
    assert.equal(persistedTask.title, updatedTitle);
    assert.equal(persistedTask.status, "Completed");

    // Delete the test task
    await Task.findByIdAndDelete(testTask._id);

    // Confirm deletion
    const deletedTask = await Task.findById(testTask._id);

    assert.equal(deletedTask, null);
  } finally {
    // Always close the database connection
    await mongoose.disconnect();
  }
});
