import express from "express";
import cors from "cors";

import studentRoutes from "./routes/studentRoutes";

const app = express();

// Middlewares
app.use(cors());

app.use(express.json());

// Routes
app.use("/api", studentRoutes);

// Default Route
app.get("/", (_req, res) => {
  res.send("API Running");
});

export default app;