
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cors from "cors";

const app = express();
app.use(cors({
  origin:"http://localhost:5173"
}));

// Read JSON data
app.use(express.json());

// Security headers
app.use(helmet());

// Student API routes
app.use("/api/student", studentRouter);

app.get("/api/student", (req, res) => {
  res.send("Student API is running");
});

// Error handler
app.use(errorHandler);

export default app;
