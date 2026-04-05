import { AppError } from "@/core/errors/appError";
import * as companyRepository from "./company.repository";
import { CreateCompanyDTO } from "./dto/create-company.dto";
import { UpdateCompanyDTO } from "./dto/update-company.dto";
import { ErrorCodes } from "@/core/errors/errorCodes";

export const getAllCompany = async (page: number, search?: string) => {
  const result = await companyRepository.findAllCompany(page, search);

  const totalPages = Math.ceil(result.total / result.limit);

  return {
    data: result.companies,
    meta: {
      page,
      limit: result.limit,
      total: result.total,
      totalPages,
    },
    message: "Daftar perusahaan berhasil diambil.",
  };
};

export const getCompanyById = async (id: string) => {
  const company = await companyRepository.findCompanyById(id);

  if (!company) {
    throw new AppError(
      ErrorCodes.COMPANY_NOT_FOUND,
      "Perusahaan yang dimaksud tidak ditemukan.",
      404,
    );
  }

  return {
    data: company,
    message: "Detail perusahaan berhasil ditemukan.",
  };
};

export const createCompany = async (data: CreateCompanyDTO) => {
  const company = await companyRepository.createCompany(data);

  return {
    data: company,
    message: "Perusahaan berhasil ditambahkan ke dalam sistem.",
  };
};

export const updateCompany = async (id: string, data: UpdateCompanyDTO) => {
  const company = await companyRepository.findCompanyById(id);

  if (!company) {
    throw new AppError(
      ErrorCodes.COMPANY_NOT_FOUND,
      "Perusahaan yang dimaksud tidak ditemukan.",
      404,
    );
  }

  const filteredData = Object.fromEntries(
    Object.entries(data).filter(([_, value]) => value !== undefined),
  );

  const hasChanges = Object.keys(filteredData).some((key) => {
    return (
      filteredData[key as keyof UpdateCompanyDTO] !==
      company[key as keyof typeof company]
    );
  });

  if (!hasChanges) {
    return {
      data: company,
      message: "Tidak ada perubahan yang dilakukan pada data perusahaan.",
    };
  }

  const updatedCompany = await companyRepository.updateCompany(
    id,
    filteredData,
  );

  return {
    data: updatedCompany,
    message: "Data perusahaan berhasil diperbarui.",
  };
};

export const deleteCompany = async (id: string) => {
  const company = await companyRepository.findCompanyById(id);

  if (!company) {
    throw new AppError(
      ErrorCodes.COMPANY_NOT_FOUND,
      "Perusahaan yang dimaksud tidak ditemukan.",
      404,
    );
  }

  const jobCount = await companyRepository.countCompanyJobs(id);

  if (jobCount > 0) {
    throw new AppError(
      ErrorCodes.COMPANY_HAS_JOBS,
      "Perusahaan tidak dapat dihapus karena masih memiliki lowongan pekerjaan.",
      400,
    );
  }

  await companyRepository.deleteCompany(id);

  return {
    data: null,
    message: "Perusahaan berhasil dihapus dari sistem.",
  };
};
