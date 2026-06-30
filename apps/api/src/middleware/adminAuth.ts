import type { Request, Response, NextFunction } from "express";
import { env } from "../env.js";
import { fail } from "../lib/responses.js";

export function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const password = req.headers["x-admin-password"];
  
  if (!password || password !== env.ADMIN_PASSWORD) {
    return fail(res, 401, "Unauthorized", "UNAUTHORIZED");
  }
  
  next();
}
