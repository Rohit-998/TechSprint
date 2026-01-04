import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import imageRouter from "./routes/ImageRoutes.js";
import postRouter from "./routes/postRouter.js"; 
import cloudinary from "./config/cloudinary.js";

dotenv.config();
cloudinary;

const app = express();


app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());


app.use("/api/v1/image", imageRouter);

app.use("/api/v1/posts", postRouter);


app.get("/", (req, res) => {
  res.send("Hello from AI Server");
});

 
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});


mongoose
  .connect(process.env.MONOGODB_URL, {})
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));
