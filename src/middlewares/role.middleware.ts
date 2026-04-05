import { Request, Response, NextFunction } from "express";
import { AppError } from "@/core/errors/appError";
import { ErrorCodes } from "@/core/errors/errorCodes";

export const roleGuard =
  (...allowedRoles: string[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !req.user.role) {
      throw new AppError(ErrorCodes.AUTH_UNAUTHORIZED, "Unauthorized", 401);
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new AppError(ErrorCodes.AUTH_FORBIDDEN, "Akses ditolak", 403);
    }

    next();
  };
