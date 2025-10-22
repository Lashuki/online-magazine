import express from "express";
import { createUser, getAllUsers, loginUser, updateUser} from "../controllers/user-controller.js";
import { createMulterImageConfigs } from "../helpers/multer-config.js";

const userRouter = express.Router();
const upload = createMulterImageConfigs("public/images");
userRouter.get("/users", getAllUsers);
userRouter.post("/users", upload.single("avatar"), createUser);
userRouter.put("/user/:id", updateUser);
userRouter.post("/login", loginUser);

export default userRouter;