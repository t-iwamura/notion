import express from "express";
import Task, { TASK_STATUSES } from "../models/task.ts";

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
    if (!(TASK_STATUSES as readonly string[]).includes(status)) {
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
    const { name, status } = req.body;
    const update: { name?: string; status?: string } = {};

    if (status !== undefined) {
      if (!(TASK_STATUSES as readonly string[]).includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      update.status = status;
    }
    if (name !== undefined) {
      if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({ message: "Invalid name" });
      }
      update.name = name.trim();
    }
    if (Object.keys(update).length === 0) {
      return res.status(400).json({ message: "No fields to update" });
    }

    const task = await Task.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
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
