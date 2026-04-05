import { z } from "zod";

export const updateCompanySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nama perusahaan tidak boleh kosong")
    .optional(),

  address: z.string().trim().min(1, "Alamat tidak boleh kosong").optional(),

  phone: z.string().trim().min(8, "Nomor telepon tidak valid").optional(),

  email: z.string().trim().email("Format email tidak valid").optional(),

  website: z.string().trim().url("Format website tidak valid").optional(),

  industry: z.string().trim().optional(),
  companySize: z.string().trim().optional(),
  city: z.string().trim().optional(),

  description: z
    .string()
    .trim()
    .max(1000, "Deskripsi terlalu panjang")
    .optional(),
});
