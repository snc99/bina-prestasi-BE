import { Request, Response } from "express";
import { successResponse } from "@/core/response/response";

import * as authService from "./auth.service";

export const login = async (req: Request, res: Response) => {
  const result = await authService.login(req.body);

  return successResponse(res, result, "Login berhasil");
};

export const me = async (req: Request, res: Response) => {
  const result = await authService.me(req.user!.userId, req.user!.portal);

  return successResponse(res, result, "User profile berhasil diambil");
};

export const logout = async (req: Request, res: Response) => {
  await authService.logout(req.user!.userId, req.user!.portal);

  return successResponse(res, null, "Logout berhasil");
};
