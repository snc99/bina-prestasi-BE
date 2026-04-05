import { Request, Response } from "express";
import { successResponse } from "@/core/response/response";

import * as jobService from "./job.service";
import { CreateJobDTO } from "./dto/create-job.dto";
import { UpdateJobDTO } from "./dto/update-job.dto";

export const getAllJob = async (req: Request, res: Response) => {
  const page = Number(req.query.page) || 1;
  const search = req.query.search as string | undefined;

  const type = req.query.type as string | undefined;
  const status = req.query.status as string | undefined;
  const placement = req.query.placement as string | undefined;

  const result = await jobService.getAllJob({
    page,
    search,
    type,
    status,
    placement,
  });

  return successResponse(res, result.data, result.message, result.meta);
};

export const getJobById = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const { id } = req.params;

  const result = await jobService.getJobById(id);

  return successResponse(res, result.data, result.message);
};

export const createJob = async (
  req: Request<{}, {}, CreateJobDTO>,
  res: Response,
) => {
  const result = await jobService.createJob(req.body);

  return successResponse(res, result.data, result.message);
};

export const updateJob = async (
  req: Request<{ id: string }, {}, UpdateJobDTO>,
  res: Response,
) => {
  const { id } = req.params;

  const result = await jobService.updateJob(id, req.body);

  return successResponse(res, result.data, result.message);
};

export const deleteJob = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  const { id } = req.params;

  const result = await jobService.deleteJob(id);

  return successResponse(res, result.data, result.message);
};
