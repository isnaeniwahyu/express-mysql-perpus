const mysql = require('mysql8');

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "db_perpustakaan"
});

module.exports = db;