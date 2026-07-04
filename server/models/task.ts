import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  name: String,
  status: { type: String, enum: ["Backlog", "Doing", "Done"], required: true },
});
const Task = mongoose.model("Task", taskSchema);
export default Task;
