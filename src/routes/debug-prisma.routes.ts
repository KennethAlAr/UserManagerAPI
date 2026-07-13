import { Router } from "express";
import { 
  createDebugUser,
  getActiveUsers,
  getUserById,
  getUsers,
  getUsersCount,
  getUsersByRole
 } from "../controllers/user.controller";

export const debugPrismaRouter = Router();

debugPrismaRouter.get("/users", getUsers);

debugPrismaRouter.get("/users-active", getActiveUsers);

debugPrismaRouter.get("/users-count", getUsersCount);

debugPrismaRouter.get("/users-role/:role", getUsersByRole);

debugPrismaRouter.get("/users/:id", getUserById);

debugPrismaRouter.post("/users", createDebugUser);