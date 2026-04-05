import { Request, Response, NextFunction } from "express";
import { AppError } from "./appError";
import { ErrorCodes } from "./errorCodes";

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      error: {
        code: err.code,
        ...(err.details && { details: err.details }),
      },
    });
  }

  console.error(err);

  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: {
      code: ErrorCodes.SYS_INTERNAL_ERROR,
    },
  });
};
