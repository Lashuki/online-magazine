import express from "express";
import { articleRouter } from "./routes/article-routes.js";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import connectToDatabase from "./config/database.js";
import userRouter from "./routes/user-router.js";

dotenv.config();
connectToDatabase()

const app = express();

app.use(cors());

app.use(bodyParser.json())

app.use("/images", express.static("public/images"))

app.use("/api", articleRouter);
app.use("/api", userRouter);

app.listen(4444);
