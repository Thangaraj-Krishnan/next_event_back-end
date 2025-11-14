import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import registerRoutes from "./routes/register.js";
import { db } from "./models/index.js";

dotenv.config();

const { sequelize } = db;
const { PORT = 5000 } = process.env;

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) =>
  res.json({ ok: true, message: "Registration API (Sequelize)" })
);

app.get("/api/health", async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({ success: true, message: "Server and DB healthy ✅" });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Database connection failed ❌",
      error: error.message,
    });
  }
});

app.use("/api/register", registerRoutes);

app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

(async () => {
  try {
    await sequelize.sync({ alter: true });
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  } catch (error) {
    console.error("Failed to start server:", error);
  }
})();
