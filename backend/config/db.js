const mysql = require("mysql2");
  process.env.DB_HOST
process.env.DB_USER
process.env.DB_PASSWORD

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "123456", // apna password daalna
  database: "dental_db"
});

db.connect((err) => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("MySQL Connected Successfully 😉");
  }
});

module.exports = db;