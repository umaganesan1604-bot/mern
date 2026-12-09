
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser"; 
import aiRouter from "./route/aiRouter.js";


const app = express();
app.use(cors({
  origin:process.env.CLIENT_URL,//"http://localhost:5173",//process.env.CLIENT_URL,
  credentials:true
}));

// Read JSON data
app.use(express.json());
//api
app.use("/api/ai",aiRouter);
//read cookies
app.use(cookieParser());

// Security headers
app.use(helmet());

// Student API routes
app.use("/api/students", studentRouter);

app.get("/api/student", (req,res) => {
  res.status(200).json({
    message: "Student API is running"
  });
});

app.get("/health",(req,res)=>{
  res.status(200).json({
    success:true,
    message:"Backend is running"
  });
});

// Error handler
app.use(errorHandler);

export default app;
