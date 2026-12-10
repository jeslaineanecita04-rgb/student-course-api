
const express = require("express");

const app = express();
app.use(express.json());

let courses = [
  { id: 1, name: "Information Technology", code: "IT101", description: "Introduction to Information Technology" },
  { id: 2, name: "Computer Science", code: "CS101", description: "Introduction to Computer Science" },
  { id: 3, name: "Information Systems", code: "IS101", description: "Introduction to Information Systems" },
  { id: 4, name: "Web Development", code: "WD101", description: "Fundamentals of Web Development" },
  { id: 5, name: "Database Management", code: "DB101", description: "Introduction to Database Management" }
];

// HEALTH CHECK
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Student Course API is running"
  });
});

// GET ALL COURSES
app.get("/api/courses", (req, res) => {
  res.json(courses);
});

// GET COURSE BY ID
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

// CREATE COURSE
app.post("/api/courses", (req, res) => {
  const { name, code, description } = req.body;

  if (!name || !code || !description) {
    return res.status(400).json({
      error: "Name, code, and description are required"
    });
  }

  const newCourse = {
    id: courses.length
      ? Math.max(...courses.map(c => c.id)) + 1
      : 1,
    name,
    code,
    description
  };

  courses.push(newCourse);

  res.status(201).json(newCourse);
});

// UPDATE COURSE
app.put("/api/courses/:id", (req, res) => {
  const course = courses.find(
    c => c.id === Number(req.params.id)
  );

  if (!course) {
    return res.status(404).json({
      error: "Course not found"
    });
  }

  const { name, code, description } = req.body;

  if (!name || !code || !description) {
    return res.status(400).json({
      error: "Name, code, and description are required"
    });
  }

  course.name = name;
  course.code = code;
  course.description = description;

  res.json(course);
});

// DELETE COURSE
app.delete("/api/courses/:id", (req, res) => {
  const index = courses.findIndex(
    c => c.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      error: "Course not found"
    });
  }

  const deletedCourse = courses.splice(index, 1)[0];

  res.json({
    message: "Course deleted successfully",
    course: deletedCourse
  });
});

// INVALID ROUTE
app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log('Server running on port $ {PORT}');
});
