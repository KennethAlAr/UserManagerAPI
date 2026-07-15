import { Router } from "express";
import { 
  createDebugUser,
  getActiveUsers,
  getUserById,
  getUsers,
  getUsersCount,
  getUsersByRole,
  getUserByEmail,
  getInactiveUsers
} from "../controllers/user.controller";

export const debugPrismaRouter = Router();

debugPrismaRouter.get("/users", getUsers);

debugPrismaRouter.get("/users-active", getActiveUsers);

debugPrismaRouter.get("/users-count", getUsersCount);

debugPrismaRouter.get("/users-role/:role", getUsersByRole);

debugPrismaRouter.get("/user-by-email/:email", getUserByEmail);

debugPrismaRouter.get("/users-inactive", getInactiveUsers);

debugPrismaRouter.get("/users/:id", getUserById);

debugPrismaRouter.post("/users", createDebugUser);