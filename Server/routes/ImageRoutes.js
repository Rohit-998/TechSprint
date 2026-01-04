import { Router } from "express";
import { generateImage } from "../controllers/ImageController.js";



const imageRouter = Router();
imageRouter.post("/generate",generateImage);
export default imageRouter;