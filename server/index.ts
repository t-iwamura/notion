import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import TaskRouter from "./routes/task.ts";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use("/api/tasks", TaskRouter);

mongoose
  .connect("mongodb://127.0.0.1:27017/notion")
  .then(() => {
    console.log("Connected to notion database");
    app.listen(PORT, () => {
      console.log(`Backend app listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error connecting to database", err);
    process.exit(1);
  });
