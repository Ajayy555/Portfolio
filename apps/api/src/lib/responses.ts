import type { Response } from "express";
import type { ApiResponse } from "@portfolio/types";

export function ok<T>(res: Response, data: T) {
  const payload: ApiResponse<T> = { data, error: null };
  return res.json(payload);
}

export function fail(res: Response, status: number, message: string, code?: string) {
  return res.status(status).json({
    data: null,
    error: {
      message,
      code
    }
  });
}
