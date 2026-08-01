import mongoose from "mongoose";

export const TASK_STATUSES = ["Not started", "In progress", "Completed"] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

const taskSchema = new mongoose.Schema({
  name: String,
  status: { type: String, enum: TASK_STATUSES, required: true },
});
const Task = mongoose.model("Task", taskSchema);
export default Task;
