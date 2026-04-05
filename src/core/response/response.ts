import { Response } from "express";

export const successResponse = (
  res: Response,
  data: any,
  message: string,
  meta?: any,
) => {
  const response: any = {
    success: true,
    message,
    data,
  };

  if (meta) {
    response.meta = meta;
  }

  return res.json(response);
};
