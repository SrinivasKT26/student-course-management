const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db');
const path = require('path');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Add Student
app.post('/addStudent', (req, res) => {
  const { name, email } = req.body;
  db.query('INSERT INTO students (name, email) VALUES (?, ?)', [name, email], (err) => {
    if (err) res.send('Error adding student');
    else res.redirect('/index.html');
  });
});

// Add Course
app.post('/addCourse', (req, res) => {
  const { title, instructor } = req.body;
  db.query('INSERT INTO courses (title, instructor) VALUES (?, ?)', [title, instructor], (err) => {
    if (err) res.send('Error adding course');
    else res.redirect('/index.html');
  });
});

// Enroll Student
app.post('/enroll', (req, res) => {
  const { student_id, course_id } = req.body;
  db.query('INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)', [student_id, course_id], (err) => {
    if (err) res.send('Error enrolling student');
    else res.redirect('/index.html');
  });
});

// Fetch Enrollments
app.get('/enrollments', (req, res) => {
  const sql = `
    SELECT s.name AS student, c.title AS course
    FROM enrollments e
    JOIN students s ON e.student_id = s.id
    JOIN courses c ON e.course_id = c.id;
  `;
  db.query(sql, (err, results) => {
    if (err) res.send('Error fetching enrollments');
    else res.json(results);
  });
});

const PORT = 4000;
app.listen(PORT, () => console.log(`🌐 Server running on http://localhost:${PORT}`));

