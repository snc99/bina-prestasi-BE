import { Request, Response } from "express";
import { successResponse } from "@/core/response/response";

import * as companyService from "./company.service";
import { CreateCompanyDTO } from "./dto/create-company.dto";
import { UpdateCompanyDTO } from "./dto/update-company.dto";

export const getAllCompany = async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const search = req.query.search as string | undefined;

  const result = await companyService.getAllCompany(page, search);

  return successResponse(res, result.data, result.message, result.meta);
};

export const getCompanyById = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const { id } = req.params;

  const result = await companyService.getCompanyById(id);

  return successResponse(res, result.data, result.message);
};

export const createCompany = async (
  req: Request<{}, {}, CreateCompanyDTO>,
  res: Response,
) => {
  const file = req.file as Express.Multer.File | undefined;
  const logoUrl = file?.path;

  const result = await companyService.createCompany({
    ...req.body,
    ...(logoUrl && { logoUrl }),
  });

  return successResponse(res, result.data, result.message);
};

export const updateCompany = async (
  req: Request<{ id: string }, {}, UpdateCompanyDTO>,
  res: Response,
) => {
  const { id } = req.params;

  const file = req.file as Express.Multer.File | undefined;
  const logoUrl = file?.path;

  const result = await companyService.updateCompany(id, {
    ...req.body,
    ...(logoUrl && { logoUrl }),
  });

  return successResponse(res, result.data, result.message);
};

export const deleteCompany = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const { id } = req.params;

  const result = await companyService.deleteCompany(id);

  return successResponse(res, result.data, result.message);
};
