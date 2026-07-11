import { Router } from "express";

export const authRouter = Router();

authRouter.get("/debug", (req, res) => {
  return res.status(200).json({
    message: "Auth routes preparadas"
  });
});