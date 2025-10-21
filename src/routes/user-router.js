import express from "express";
import { createUser, getAllUsers, loginUser, updateUser} from "../controllers/user-controller.js";

const userRouter = express.Router();
userRouter.get("/users", getAllUsers);
userRouter.post("/users", createUser);
userRouter.put("/user/:id", updateUser);
userRouter.post("/login", loginUser);

export default userRouter;