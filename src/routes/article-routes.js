import express from "express";
import { createArticle, deleteArticle, getAllArticles } from "../controllers/article-controllers.js";
import { authMiddleware } from "../middlewares/auth-middlewares.js";



export const articleRouter = express.Router();

articleRouter.get("/articles", getAllArticles);
articleRouter.post("/articles", createArticle);
articleRouter.delete("/article/:id", authMiddleware, deleteArticle);