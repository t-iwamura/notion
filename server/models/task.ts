import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({ name: String, status: String });
const Task = mongoose.model("Task", taskSchema);
export default Task;
