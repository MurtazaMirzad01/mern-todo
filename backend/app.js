import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

//middleware
app.use(cors());
app.use(express.json());

//import routes
import todoRouter from "./routes/todoRoutes.js";
//route declarition
app.use("/api/todos", todoRouter);

//test route
app.get('/', (req, res)=>{
    res.send("API is running ...")
});

export default app;