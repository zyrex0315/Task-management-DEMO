const express = require('express');
const bcrypt = require('bcryptjs');
const { pool } = require('./config/database');
const router = express.Router();

// Register a new user
router.post('/register', async (req, res) => {
  const { username, password, email } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    pool.query(
      'INSERT INTO users (username, password, email) VALUES (?, ?, ?)',
      [username, hashedPassword, email],
      (err, result) => {
        if (err) {
          console.error('Registration error:', err);
          return res.status(500).json({ error: err.sqlMessage || 'Database error' });
        }
        res.json({ id: result.insertId, username, email });
      }
    );
  } catch (err) {
    console.error('Hashing error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  pool.query('SELECT * FROM users WHERE username = ?', [username], async (err, results) => {
    if (err) {
      console.error('Login error:', err);
      return res.status(500).json({ error: err.sqlMessage || 'Database error' });
    }
    if (results.length === 0) return res.status(401).json({ error: 'Invalid credentials' });
    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });
    res.json({ id: user.id, username: user.username, email: user.email });
  });
});

// List all users (for admin/testing)
router.get('/', (req, res) => {
  pool.query('SELECT id, username, email, created_at FROM users', (err, results) => {
    if (err) {
      console.error('User list error:', err);
      return res.status(500).json({ error: err.sqlMessage || 'Database error' });
    }
    res.json(results);
  });
});

module.exports = router; 