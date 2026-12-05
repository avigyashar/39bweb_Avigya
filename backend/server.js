import authRoutes from "./src/routes/authRoute.js";
import express from "express";
import studentsRoutes from "./src/routes/studentRoute.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { initDb } from "./config/initdb.js";

const app = express();
const PORT = 8000;

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.send("backend says hello");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Server is healthy" });
});

app.use("/api/students", studentsRoutes);
app.use("/api/auth", authRoutes);

app.get("/api/about", (req, res) => {
  res.json({ project: "class", version: "v1.1.0" });
});

app.use(notFound);

// Connect database before starting server
initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server started on ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database initialization failed:", error);
    process.exit(1);
  });
