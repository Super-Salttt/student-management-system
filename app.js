import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));


app.use("/students", studentRoutes);


// Routes
app.use("/students", studentRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Student Management API Running 🚀"
  });
});

app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT NOW() AS waktu");
    res.json({
      success: true,
      message: "Database connected!",
      data: rows[0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Database Error",
      error: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`=================================`);
  console.log(` Student Management System`);
  console.log(`=================================`);
  console.log(`Server Running : http://localhost:${PORT}`);
  console.log(`Database : MySQL`);
  console.log(`=================================`);
});