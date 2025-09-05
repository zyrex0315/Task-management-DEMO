const mysql = require('mysql2');

// Database configuration for WAMP server
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '', // Default WAMP MySQL password is empty
  database: 'crud_db',
  port: 3306, // Default MySQL port
  charset: 'utf8mb4',
  timezone: '+00:00'
};

// Create connection pool for better performance
const pool = mysql.createPool({
  ...dbConfig,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Create a promise wrapper for the pool
const promisePool = pool.promise();

// Test the connection
const testConnection = async () => {
  try {
    const connection = await promisePool.getConnection();
    console.log('✅ Database connected successfully!');
    connection.release();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.log('Please make sure:');
    console.log('1. WAMP server is running');
    console.log('2. MySQL service is started');
    console.log('3. Database "crud_db" exists');
    console.log('4. User "root" has proper permissions');
  }
};

module.exports = {
  pool,
  promisePool,
  testConnection,
  dbConfig
}; 