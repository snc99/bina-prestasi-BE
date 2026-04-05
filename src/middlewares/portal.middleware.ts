import { Request, Response, NextFunction } from "express";
import { Portal } from "@prisma/client";
import { AppError } from "@/core/errors/appError";
import { ErrorCodes } from "@/core/errors/errorCodes";

export const portalGuard =
  (...allowedPortals: Portal[]) =>
  (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !req.user.portal) {
      throw new AppError(ErrorCodes.AUTH_UNAUTHORIZED, "Unauthorized", 401);
    }

    if (!allowedPortals.includes(req.user.portal)) {
      throw new AppError(
        ErrorCodes.AUTH_FORBIDDEN,
        "Portal tidak diizinkan",
        403,
      );
    }

    next();
  };
