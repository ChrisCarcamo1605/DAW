import { Router } from "express";
import { getUsers } from "../services/userService.js";

export const userRouter = new Router();

userRouter.get("/", getUsers);

export default userRouter;
