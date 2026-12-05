import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

const app = express();

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });

app.use(cors());
app.use(express.json());

const todoSchema = new mongoose.Schema({
  taskName: {
    type: "String",
    required: true,
  },
  description: {
    type: "String",
    required: true,
  },
  taskstatus: {
    type: "String",
    required: true,
  },
});

const Todo = mongoose.model("Todo", todoSchema);

app.get("/api/tasks", async (req, res) => {
  try {
    const tasks = await Todo.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/api/tasks", async (req, res) => {
  try {
    const task = await Todo.create(req.body);
    console.log("Task created:", task);
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.put("/api/tasks/:id", async (req, res) => {
  try {
    const task = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // This option returns the updated document
    });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete("/api/tasks/:_id", async (req, res) => {
  try {
    const task = await Todo.findByIdAndDelete(req.params._id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.get("/", (req, res) => {
  res.send("Server is ready!");
});

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
    app.listen(5000, () => {
      console.log("Server started at http://localhost:5000");
    });
  } catch (err) {
    console.error("Unable to start server:", err);
    process.exitCode = 1;
  }
}

startServer();
