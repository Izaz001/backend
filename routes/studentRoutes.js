// routes/studentRoutes.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// CREATE student
router.post("/students", (req, res) => {
  const { name, email, phone } = req.body;
  const sql = "INSERT INTO students (name, email, phone) VALUES (?, ?, ?)";
  db.query(sql, [name, email, phone], (err, result) => {
    if (err) throw err;
    res.json({ message: "Student created", id: result.insertId });
  });
});

// READ all students
router.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// READ single student
router.get("/students/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM students WHERE id = ?", [id], (err, result) => {
    if (err) throw err;
    res.json(result[0]);
  });
});

// UPDATE student
router.put("/students/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, phone } = req.body;
  const sql = "UPDATE students SET name=?, email=?, phone=? WHERE id=?";
  db.query(sql, [name, email, phone, id], (err) => {
    if (err) throw err;
    res.json({ message: "Student updated" });
  });
});

// DELETE student
router.delete("/students/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM students WHERE id = ?", [id], (err) => {
    if (err) throw err;
    res.json({ message: "Student deleted" });
  });
});

module.exports = router;
