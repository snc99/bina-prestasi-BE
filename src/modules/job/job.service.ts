import { AppError } from "@/core/errors/appError";
import { ErrorCodes } from "@/core/errors/errorCodes";

import * as jobRepository from "./job.repository";
import { CreateJobDTO } from "./dto/create-job.dto";

interface GetAllJobParams {
  page: number;
  search?: string;
  type?: string;
  status?: string;
  placement?: string;
}

export const getAllJob = async (params: GetAllJobParams) => {
  const { page, search, type, status, placement } = params;

  const result = await jobRepository.findAllJob({
    page,
    search,
    type,
    status,
    placement,
  });

  const totalPages = Math.ceil(result.total / result.limit);

  return {
    data: result.jobs,
    meta: {
      page,
      limit: result.limit,
      total: result.total,
      totalPages,
    },
    message: "Daftar lowongan berhasil diambil.",
  };
};

export const getJobById = async (id: string) => {
  const job = await jobRepository.findJobById(id);

  if (!job) {
    throw new AppError(
      ErrorCodes.JOB_NOT_FOUND,
      "Lowongan tidak ditemukan.",
      404,
    );
  }

  return {
    data: job,
    message: "Detail lowongan berhasil ditemukan.",
  };
};

export const createJob = async (data: CreateJobDTO) => {
  if (data.deadline <= new Date()) {
    throw new AppError(
      ErrorCodes.JOB_INVALID_DEADLINE,
      "Deadline harus di masa depan.",
      400,
    );
  }

  const job = await jobRepository.createJob({
    ...data,
    allowedMajors: data.allowedMajors ?? [],
  });

  return {
    data: job,
    message: "Lowongan berhasil dibuat.",
  };
};

export const updateJob = async (id: string, data: any) => {
  // cek job exists
  const existingJob = await jobRepository.findJobById(id);

  if (!existingJob) {
    throw new AppError(
      ErrorCodes.JOB_NOT_FOUND,
      "Lowongan tidak ditemukan.",
      404,
    );
  }

  if (Object.keys(data).length === 0) {
    return {
      data: existingJob,
      message: "Tidak ada perubahan data.",
    };
  }

  if (data.deadline && data.deadline <= new Date()) {
    throw new AppError(
      ErrorCodes.JOB_INVALID_DEADLINE,
      "Deadline harus di masa depan.",
      400,
    );
  }

  const updatedJob = await jobRepository.updateJob(id, {
    ...data,
    ...(data.allowedMajors && {
      allowedMajors: data.allowedMajors,
    }),
  });

  return {
    data: updatedJob,
    message: "Lowongan berhasil diperbarui.",
  };
};

export const deleteJob = async (id: string) => {
  const existingJob = await jobRepository.findJobById(id);

  if (!existingJob) {
    throw new AppError(
      ErrorCodes.JOB_NOT_FOUND,
      "Lowongan tidak ditemukan.",
      404,
    );
  }

  await jobRepository.deleteJob(id);

  return {
    data: null,
    message: "Lowongan berhasil dihapus.",
  };
};
