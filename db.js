const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Shyam123@123',
    database: 'portfolio'
});

db.connect(err => {
    if(err) console.log('DB connection error:', err);
    else console.log('DB connected successfully');
});

module.exports = db;
