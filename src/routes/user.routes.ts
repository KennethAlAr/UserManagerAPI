import { Router } from "express";
import {
  createUserController,
  deleteUserController,
  getUserByIdController,
  listUsersController,
  reactivateUserController,
  updateUserController
} from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

export const userRouter = Router();
userRouter.use(authMiddleware);

userRouter.get("/", listUsersController);

userRouter.get("/:id", getUserByIdController);

userRouter.post("/", createUserController);

userRouter.patch("/:id", updateUserController);

userRouter.delete("/:id", deleteUserController);

userRouter.patch("/:id/reactivate", reactivateUserController);