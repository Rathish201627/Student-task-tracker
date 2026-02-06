const express = require("express");
const app = express();

app.use(express.json());

// Serve static files (HTML, CSS, JS)
app.use(express.static('.'));

// Temporary database (array)
let tasks = [];

// Serve the main page
app.get("/", (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// Add a task
app.post("/tasks", (req, res) => {
  const task = {
    id: Date.now(),
    title: req.body.title,
    completed: false
  };
  tasks.push(task);
  res.json(task);
});

// Get all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Mark task as completed
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: true } : t
  );
  res.json({ message: "Task completed" });
});

// Delete a task
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  tasks = tasks.filter(t => t.id !== id);
  res.json({ message: "Task deleted" });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
