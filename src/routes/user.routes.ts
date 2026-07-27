import { Router } from "express";
import {
  createUserController,
  deleteUserController,
  getCurrentUser,
  getUserByIdController,
  listUsersController,
  reactivateUserController,
  updateUserController
} from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { Role } from "@prisma/client";
import {
  requireRole,
  requireSelfOrAdmin
} from "../middlewares/role.middleware";

export const userRouter = Router();

userRouter.use(authMiddleware);

userRouter.get("/me", getCurrentUser);

userRouter.get("/", requireRole(Role.ADMIN), listUsersController);

userRouter.get("/:id", requireSelfOrAdmin, getUserByIdController);

userRouter.post("/", requireRole(Role.ADMIN), createUserController);

userRouter.patch("/:id", requireSelfOrAdmin, updateUserController);

userRouter.delete("/:id", requireRole(Role.ADMIN), deleteUserController);

userRouter.patch("/:id/reactivate", requireRole(Role.ADMIN), reactivateUserController);