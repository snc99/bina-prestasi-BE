import { z } from "zod";

export const createCompanySchema = z.object({
  name: z.string().min(1, "Nama perusahaan wajib diisi"),
  address: z.string().min(1, "Alamat wajib diisi"),
  phone: z.string().min(8, "Nomor telepon tidak valid"),
  email: z.string().email("Format email tidak valid"),
  website: z.string().url().optional(),
  industry: z.string().optional(),
  companySize: z.string().optional(),
  city: z.string().optional(),
  description: z.string().optional(),
});
