const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'priya@123', // change if needed
    database: 'student_db',
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = pool.promise();