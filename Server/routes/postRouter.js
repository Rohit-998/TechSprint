import express from "express";
import * as dotenv from "dotenv";


import User from "../models/UserModel.js";
import cloudinary from "../config/cloudinary.js";

dotenv.config();

const postRouter = express.Router();

cloudinary
postRouter.get("/", async (req, res) => {
  try {
    const posts = await User.find({});
  
    res.status(200).json({ success: true, data: posts });
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ success: false, message: "Unable to fetch posts." });
  }
});

postRouter.post("/", async (req, res) => {
  try {
    const { name, prompt, photo } = req.body;

    if (!name || !prompt || !photo) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields." });
    }

    const photoUrl = await cloudinary.uploader.upload(photo);

    const newPost = await User.create({
      name,
      prompt,
      photo: photoUrl.secure_url,
    });

    res.status(201).json({ success: true, data: newPost });
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).json({ success: false, message: "Unable to create post." });
  }
});

export default postRouter;
