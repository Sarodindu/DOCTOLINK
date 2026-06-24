const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection pool
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'yourpassword',
  database: 'healthsync',
  waitForConnections: true,
  connectionLimit: 10,
});

// Test DB connection
db.getConnection((err, conn) => {
  if (err) console.error('DB connection failed:', err);
  else console.log('MySQL connected');
  conn.release();
});

// ---------- API ROUTES ----------
// Get user profile
app.get('/api/profile', (req, res) => {
  db.query('SELECT * FROM users WHERE id = 1', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
});

// Update user profile
app.put('/api/profile', (req, res) => {
  const { name, age, blood_group, allergies, phone } = req.body;
  db.query('UPDATE users SET name=?, age=?, blood_group=?, allergies=?, phone=? WHERE id=1',
    [name, age, blood_group, allergies, phone], (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Profile updated' });
    });
});

// Get all prescriptions
app.get('/api/prescriptions', (req, res) => {
  db.query('SELECT * FROM prescriptions ORDER BY date DESC', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Add a new prescription
app.post('/api/prescriptions', (req, res) => {
  const { date, doctor, medicine, dosage } = req.body;
  db.query('INSERT INTO prescriptions (date, doctor, medicine, dosage) VALUES (?,?,?,?)',
    [date, doctor, medicine, dosage], (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ id: result.insertId });
    });
});

// Get all beds
app.get('/api/beds', (req, res) => {
  db.query('SELECT * FROM beds', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Book a bed (update availability)
app.post('/api/book-bed/:id', (req, res) => {
  const bedId = req.params.id;
  db.query('UPDATE beds SET available = false WHERE id = ? AND available = true', [bedId], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Bed booked' });
  });
});

// Get all doctors
app.get('/api/doctors', (req, res) => {
  db.query('SELECT * FROM doctors', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

app.listen(5000, () => console.log('Server running on port 5000'));