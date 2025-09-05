const express = require('express');
const mysql = require('mysql2');
const router = express.Router();

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', 
  database: 'crud_db'
});

// Get profile for a specific user
router.get('/:userId', (req, res) => {
  const userId = req.params.userId;
  db.query('SELECT * FROM profiles WHERE user_id = ?', [userId], (err, results) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    if (results.length === 0) {
      // Return default profile if none exists
      return res.json({
        user_id: userId,
        first_name: '',
        last_name: '',
        prefix: '',
        position: '',
        picture: 'images/employees/default.png',
        birth_date: null,
        hire_date: null,
        notes: '',
        address: ''
      });
    }
    res.json(results[0]);
  });
});

// Create or update profile for a user
router.post('/:userId', (req, res) => {
  const userId = req.params.userId;
  const profile = req.body;
  
  // Check if profile exists
  db.query('SELECT * FROM profiles WHERE user_id = ?', [userId], (err, results) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    
    if (results.length === 0) {
      // Create new profile
      db.query(
        'INSERT INTO profiles (user_id, first_name, last_name, prefix, position, picture, birth_date, hire_date, notes, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          userId,
          profile.first_name || '',
          profile.last_name || '',
          profile.prefix || '',
          profile.position || '',
          profile.picture || 'images/employees/default.png',
          profile.birth_date || null,
          profile.hire_date || null,
          profile.notes || '',
          profile.address || ''
        ],
        (err, result) => {
          if (err) return res.status(500).json({ error: err.sqlMessage });
          res.json({ id: result.insertId, user_id: userId, ...profile });
        }
      );
    } else {
      // Update existing profile
      db.query(
        'UPDATE profiles SET first_name=?, last_name=?, prefix=?, position=?, picture=?, birth_date=?, hire_date=?, notes=?, address=? WHERE user_id=?',
        [
          profile.first_name || '',
          profile.last_name || '',
          profile.prefix || '',
          profile.position || '',
          profile.picture || '',
          profile.birth_date || null,
          profile.hire_date || null,
          profile.notes || '',
          profile.address || '',
          userId
        ],
        (err) => {
          if (err) return res.status(500).json({ error: err.sqlMessage });
          res.json({ user_id: userId, ...profile });
        }
      );
    }
  });
});

// Update profile for a user
router.put('/:userId', (req, res) => {
  const userId = req.params.userId;
  const profile = req.body;
  
  db.query(
    'UPDATE profiles SET first_name=?, last_name=?, prefix=?, position=?, picture=?, birth_date=?, hire_date=?, notes=?, address=? WHERE user_id=?',
    [
      profile.first_name || '',
      profile.last_name || '',
      profile.prefix || '',
      profile.position || '',
      profile.picture || '',
      profile.birth_date || null,
      profile.hire_date || null,
      profile.notes || '',
      profile.address || '',
      userId
    ],
    (err) => {
      if (err) return res.status(500).json({ error: err.sqlMessage });
      res.json({ user_id: userId, ...profile });
    }
  );
});

module.exports = router; 