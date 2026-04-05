import { prisma } from "@/prisma/prisma";
import { JobType, JobStatus } from "@prisma/client";
import { CreateJobDTO } from "./dto/create-job.dto";

export const findAllJob = async (params: {
  page: number;
  search?: string;
  type?: string;
  status?: string;
  placement?: string;
}) => {
  const { page, search, type, status, placement } = params;

  const limit = 7;
  const skip = (page - 1) * limit;

  const where = {
    ...(search && {
      title: {
        contains: search,
        mode: "insensitive" as const,
      },
    }),

    ...(type && { type: type as JobType }),
    ...(status && { status: status as JobStatus }),

    ...(placement && {
      placement: {
        contains: placement,
        mode: "insensitive" as const,
      },
    }),
  };

  const [jobs, total] = await Promise.all([
    prisma.job.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        postedAt: "desc",
      },
      include: {
        company: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    }),
    prisma.job.count({ where }),
  ]);

  return {
    jobs,
    total,
    limit,
  };
};

export const findJobById = async (id: string) => {
  return prisma.job.findUnique({
    where: { id },
    include: {
      company: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
};

export const createJob = async (data: CreateJobDTO) => {
  return prisma.job.create({
    data,
    include: {
      company: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
};

export const updateJob = async (id: string, data: any) => {
  return prisma.job.update({
    where: { id },
    data,
    include: {
      company: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
};

export const deleteJob = async (id: string) => {
  return prisma.job.delete({
    where: { id },
  });
};
