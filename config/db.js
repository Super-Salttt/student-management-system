import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'student_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

console.log("MySQL Pool Connected");
export default db;