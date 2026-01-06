const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'fakhrizan_automotive',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test database connection
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    connection.release();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  }
}

// ============ API ROUTES ============

// GET - Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Fakhrizan Automotive API is running' });
});

// GET - All certifications
app.get('/api/certifications', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM certifications ORDER BY year ASC');
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching certifications:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch certifications'
    });
  }
});

// POST - Create new consultation request
app.post('/api/consultations', async (req, res) => {
  try {
    const { client_name, phone, car_make, car_model, service_type, message } = req.body;

    // Validation
    if (!client_name || !phone || !service_type) {
      return res.status(400).json({
        success: false,
        message: 'Name, phone, and service type are required'
      });
    }

    const [result] = await pool.query(
      `INSERT INTO consultations (client_name, phone, car_make, car_model, service_type, message) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [client_name, phone, car_make || null, car_model || null, service_type, message || null]
    );

    res.status(201).json({
      success: true,
      message: 'Consultation request submitted successfully',
      data: {
        id: result.insertId,
        client_name,
        service_type
      }
    });
  } catch (error) {
    console.error('Error creating consultation:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit consultation request'
    });
  }
});

// GET - All consultations (admin)
app.get('/api/consultations', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM consultations ORDER BY created_at DESC'
    );
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Error fetching consultations:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch consultations'
    });
  }
});

// PATCH - Update consultation status
app.patch('/api/consultations/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pending', 'contacted', 'completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value'
      });
    }

    const [result] = await pool.query(
      'UPDATE consultations SET status = ? WHERE id = ?',
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Consultation not found'
      });
    }

    res.json({
      success: true,
      message: 'Consultation status updated'
    });
  } catch (error) {
    console.error('Error updating consultation:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update consultation'
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚗 Fakhrizan Automotive API running on port ${PORT}`);
  testConnection();
});
