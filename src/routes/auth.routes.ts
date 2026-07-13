import { Router } from "express";
import { authDebug } from "../controllers/auth.controller"

export const authRouter = Router();

authRouter.get("/debug", authDebug);