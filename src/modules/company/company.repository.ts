import { prisma } from "@/prisma/prisma";
import { CreateCompanyDTO } from "./dto/create-company.dto";
import { UpdateCompanyDTO } from "./dto/update-company.dto";

export const findAllCompany = async (page: number, search?: string) => {
  const limit = 7;
  const skip = (page - 1) * limit;

  const where = search
    ? {
        name: {
          contains: search,
          mode: "insensitive" as const,
        },
      }
    : undefined;

  const [companies, total] = await Promise.all([
    prisma.company.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        name: "asc",
      },
    }),

    prisma.company.count({
      where,
    }),
  ]);

  return {
    companies,
    total,
    limit,
  };
};

export const findCompanyById = async (id: string) => {
  return prisma.company.findUnique({
    where: { id },
  });
};

export const createCompany = async (data: CreateCompanyDTO) => {
  return prisma.company.create({
    data,
  });
};

export const updateCompany = async (id: string, data: UpdateCompanyDTO) => {
  return prisma.company.update({
    where: { id },
    data,
  });
};

export const countCompanyJobs = async (companyId: string) => {
  return prisma.job.count({
    where: { companyId },
  });
};

export const deleteCompany = async (id: string) => {
  return prisma.company.delete({
    where: { id },
  });
};
