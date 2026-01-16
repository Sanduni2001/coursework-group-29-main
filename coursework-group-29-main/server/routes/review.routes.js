import express from "express";
import { addReview, getAllReviews } from "../controllers/review.controller.js";

const reviewRouter = express.Router();

reviewRouter.post("/add", addReview); 
reviewRouter.get("/all", getAllReviews); 

export default reviewRouter;