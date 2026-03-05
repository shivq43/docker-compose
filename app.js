const express = require("express");
const mysql = require("mysql2");

const app = express();

let db;

function connectDB() {
  db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: "root",
    password: "root",
    database: "testdb"
  });

  db.connect((err) => {
    if (err) {
      console.log("MySQL not ready, retrying in 5 seconds...");
      setTimeout(connectDB, 5000);
    } else {
      console.log("Connected to MySQL");
    }
  });
}

connectDB();

app.get("/", (req, res) => {
  db.query("SELECT NOW() as time", (err, result) => {
    if (err) return res.send("DB Error");
    res.send("DB Time: " + result[0].time);
  });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});