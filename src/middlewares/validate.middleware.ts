import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";
import { AppError } from "@/core/errors/appError";
import { ErrorCodes } from "@/core/errors/errorCodes";

export const validate = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const fields: Record<string, string> = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as string;
        if (field) {
          fields[field] = issue.message;
        }
      });

      throw new AppError(
        ErrorCodes.VALIDATION_INVALID_INPUT,
        "Data yang dikirim tidak valid",
        400,
        fields,
      );
    }

    req.body = result.data;

    next();
  };
};
