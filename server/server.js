require('dotenv').config(); // <-- Loads variables from .env into process.env

const express = require('express');
const { Pool } = require('pg');


const app = express();
const PORT = process.env.PORT || 3000;

// Database configuration matching your Docker setup
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT, 10),
});

app.use(express.json());
app.use(express.static('public'));

// Test database connection route
app.get('/api/health', async (req, res) => {
  try {
    const dbResult = await pool.query('SELECT NOW();');
    res.json({ 
      status: 'API is running', 
      db_connection: 'Success', 
      timestamp: dbResult.rows[0].now 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: 'API is running', db_connection: 'Failed', error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
