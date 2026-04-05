import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { Portal } from "@prisma/client";
import { redis } from "@/config/redis";
import { AppError } from "@/core/errors/appError";
import { ErrorCodes } from "@/core/errors/errorCodes";

interface JwtPayload {
  userId: string;
  portal: Portal;
  role?: string;
}

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError(ErrorCodes.AUTH_UNAUTHORIZED, "Unauthorized", 401);
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      throw new AppError(ErrorCodes.AUTH_UNAUTHORIZED, "Unauthorized", 401);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;

    const sessionKey = `session:${decoded.userId}:${decoded.portal}`;
    const storedToken = await redis.get(sessionKey);

    if (!storedToken || storedToken !== token) {
      throw new AppError(
        ErrorCodes.AUTH_UNAUTHORIZED,
        "Session tidak valid",
        401,
      );
    }

    req.user = decoded;

    next();
  } catch (error: any) {
    if (error.name === "TokenExpiredError") {
      return next(
        new AppError(ErrorCodes.AUTH_TOKEN_EXPIRED, "Token sudah expired", 401),
      );
    }

    if (error.name === "JsonWebTokenError") {
      return next(
        new AppError(ErrorCodes.AUTH_INVALID_TOKEN, "Token tidak valid", 401),
      );
    }

    return next(error);
  }
};
