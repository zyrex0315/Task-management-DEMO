const express = require('express');
const cors = require('cors');
const { pool, testConnection } = require('./config/database');
const usersRouter = require('./users');
const profilesRouter = require('./profiles');

const app = express();
app.use(cors());
app.use(express.json());

// Test database connection on startup
testConnection();

// Get all tasks
app.get('/tasks', (req, res) => {
  pool.query('SELECT * FROM tasks', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Add a new task
app.post('/tasks', (req, res) => {
  const task = req.body;
  pool.query(
    'INSERT INTO tasks (Task_Subject, Task_Start_Date, Task_Due_Date, Task_Status, Task_Priority, Task_Completion, ResponsibleEmployee) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [
      task.Task_Subject,
      task.Task_Start_Date,
      task.Task_Due_Date,
      task.Task_Status,
      task.Task_Priority,
      task.Task_Completion,
      task.ResponsibleEmployee
    ],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ id: result.insertId, ...task });
    }
  );
});

// Update a task
app.put('/tasks/:id', (req, res) => {
  const id = req.params.id;
  const task = req.body;
  pool.query(
    'UPDATE tasks SET Task_Subject=?, Task_Start_Date=?, Task_Due_Date=?, Task_Status=?, Task_Priority=?, Task_Completion=?, ResponsibleEmployee=? WHERE Task_ID=?',
    [
      task.Task_Subject,
      task.Task_Start_Date,
      task.Task_Due_Date,
      task.Task_Status,
      task.Task_Priority,
      task.Task_Completion,
      task.ResponsibleEmployee,
      id
    ],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ id, ...task });
    }
  );
});

// Delete a task
app.delete('/tasks/:id', (req, res) => {
  const id = req.params.id;
  pool.query('DELETE FROM tasks WHERE Task_ID=?', [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ success: true });
  });
});

app.use('/users', usersRouter);
app.use('/profiles', profilesRouter);

app.listen(5000, () => console.log('Server running on port 5000')); 