import express from "express";
import Task from "../models/task.ts";

const TaskRouter = express.Router();

TaskRouter.get("/", async (_req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

TaskRouter.post("/", async (req, res) => {
  try {
    const { name, status } = req.body;
    const task = new Task({ name, status });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default TaskRouter;
