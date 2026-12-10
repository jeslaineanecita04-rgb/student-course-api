const express = require("express");

const app = express();
app.use(express.json());

const courses = [
  { id: 1, name: "Information Technology", code: "IT101" },
  { id: 2, name: "Computer Science", code: "CS101" },
  { id: 3, name: "Information Systems", code: "IS101" }
];

// 1. Health endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Student Course API is running"
  });
});

// 2. Course list endpoint
app.get("/api/courses", (req, res) => {
  res.json(courses);
});

// 3. Single course endpoint
app.get("/api/courses/:id", (req, res) => {
  const course = courses.find(
    c => c.id === Number(req.params.id)
  );

  if (!course) {
    return res.status(404).json({
      error: "Course not found"
    });
  }

  res.json(course);
});

// 4. Invalid course endpoint
app.get("/api/invalid-course", (req, res) => {
  res.status(404).json({
    error: "Invalid course endpoint"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(Server running on port ${PORT});
});
