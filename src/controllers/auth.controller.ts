import { Request, Response } from "express";

export function authDebug(req: Request, res: Response) {
  return res.status(200).json({
    message: "Auth controller preparado"
  });
}