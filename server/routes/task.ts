import express from "express";
import Task from "../models/task.ts";

const TaskRouter = express.Router();

const VALID_STATUSES = ["Backlog", "Doing", "Done"];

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
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const task = new Task({ name, status });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

TaskRouter.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    if ((err as any).name === "CastError") {
      return res.status(400).json({ message: "Invalid task id" });
    }
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

TaskRouter.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.status(204).end();
  } catch (err) {
    if ((err as any).name === "CastError") {
      return res.status(400).json({ message: "Invalid task id" });
    }
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default TaskRouter;
