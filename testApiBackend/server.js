const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Import routes
const dashboardRoutes = require("./routes/dashboard.routes");
const mailboxRoutes = require("./routes/mailbox.routes");
const taskRoutes = require("./routes/task.routes");
const caseRoutes = require("./routes/case.routes");

// Register routes
app.use("/api/dashboard/stats", dashboardRoutes);
app.use("/api/dashboard/mailboxes", mailboxRoutes);
app.use("/api/dashboard/my-tasks", taskRoutes);
app.use("/api/cases", caseRoutes);
app.use("/api/cases", caseRoutes);
app.use("/api/cases", caseRoutes);
// Temporary in-memory data
let users = [
  { id: 1, name: "John", email: "john@gmail.com" },
  { id: 2, name: "Alice", email: "alice@gmail.com" }
];

// GET all users
app.get("/api/users", (req, res) => {
  res.status(200).json({
    success: true,
    data: users
  });
});

// GET user by ID
app.get("/api/users/:id", (req, res) => {
  const user = users.find(
    (u) => u.id === Number(req.params.id)
  );

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  res.status(200).json({
    success: true,
    data: user
  });
});

// POST create user
app.post("/api/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Name and email are required"
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});