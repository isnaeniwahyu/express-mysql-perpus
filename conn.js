const db = require('mysql8');

db.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "db_perpustakaan"
});

module.exports = db;