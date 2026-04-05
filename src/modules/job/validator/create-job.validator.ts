import { z } from "zod";

const JobTypeEnum = z.enum([
  "FULL_TIME",
  "PART_TIME",
  "CONTRACT",
  "INTERNSHIP",
]);

export const createJobSchema = z
  .object({
    companyId: z
      .string()
      .min(1, "companyId wajib diisi")
      .uuid("companyId harus yang valid"),

    title: z
      .string()
      .trim()
      .min(1, "Title wajib diisi")
      .min(3, "Title minimal 3 karakter")
      .max(100),

    description: z
      .string()
      .trim()
      .min(1, "Deskripsi wajib diisi")
      .min(10, "Deskripsi minimal 10 karakter"),

    requirements: z
      .string()
      .trim()
      .min(1, "Requirements wajib diisi")
      .min(5, "Requirements minimal 5 karakter"),

    placement: z
      .string()
      .trim()
      .min(1, "Placement wajib diisi")
      .min(2, "Placement minimal 2 karakter"),

    type: JobTypeEnum.or(
      z.string().refine(() => false, {
        message: "Tipe pekerjaan tidak valid",
      }),
    ),

    deadline: z
      .string()
      .min(1, "Deadline wajib diisi")
      .refine((val) => !isNaN(Date.parse(val)), {
        message: "Format tanggal tidak valid",
      })
      .transform((val) => new Date(val))
      .refine((date) => date > new Date(), {
        message: "Deadline harus di masa depan",
      }),

    // OPTIONAL
    contractDurationMonths: z.coerce
      .number()
      .int("Harus angka bulat")
      .positive("Harus lebih dari 0")
      .optional(),

    vacancies: z.coerce
      .number()
      .int("Harus angka bulat")
      .positive("Minimal 1")
      .optional(),

    // WAJIB tapi default []
    allowedMajors: z
      .array(z.string().trim().min(1, "Jurusan tidak boleh kosong"))
      .default([]),
  })
  .superRefine((data, ctx) => {
    if (data.deadline <= new Date()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Deadline harus di masa depan",
        path: ["deadline"],
      });
    }
  });
