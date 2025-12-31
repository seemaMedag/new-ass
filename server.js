const express = require('express');
const { MongoClient } = require('mongodb');  // Use native driver
const cors = require('cors');
const mysql = require('mysql2');  // For MySQL
const productRoutes = require('./routes/Product');
const authRoutes = require('./routes/auth');
const orderRoutes = require('./routes/Order');
const weatherRoutes = require('./routes/weather');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection (native driver)
const mongoUri = 'mongodb://127.0.0.1:27017'
const client = new MongoClient(mongoUri, {
  serverSelectionTimeoutMS: 5000,  // Timeout for connection issues
});

let db;  // Global db reference

async function connectDB() {
  try {
    await client.connect();
    db = client.db('meanapp');  // Database name
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);  // Exit if DB fails
  }
}

// MySQL connection (for users)
const mysqlConnection = mysql.createConnection({
  host: 'localhost',
  user: 'root',  // Your MySQL username
  password: '',  // Your MySQL password
  database: 'meanapp'  // Ensure this DB exists
});

mysqlConnection.connect((err) => {
  if (err) {
    console.error('MySQL connection error:', err);
    process.exit(1);
  } else {
    console.log('MySQL connected');
  }
});

// Make db and mysqlConnection available to routes
app.use((req, res, next) => {
  req.db = db;
  req.mysqlConnection = mysqlConnection;
  next();
});

// Routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/weather', weatherRoutes);

// Start server after DB connections
connectDB().then(() => {
  app.listen(3000, () => console.log('Server running on port 3000'));
});