import { z } from "zod";

const JobTypeEnum = z.enum([
  "FULL_TIME",
  "PART_TIME",
  "CONTRACT",
  "INTERNSHIP",
]);

const JobStatusEnum = z.enum(["DRAFT", "PUBLISHED", "CLOSED"]);

export const updateJobSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, "Title tidak boleh kosong")
      .min(3, "Title minimal 3 karakter")
      .max(100)
      .optional(),

    description: z
      .string()
      .trim()
      .min(1, "Deskripsi tidak boleh kosong")
      .min(10, "Deskripsi minimal 10 karakter")
      .optional(),

    requirements: z
      .string()
      .trim()
      .min(1, "Requirements tidak boleh kosong")
      .min(5, "Requirements minimal 5 karakter")
      .optional(),

    placement: z
      .string()
      .trim()
      .min(1, "Placement tidak boleh kosong")
      .min(2, "Placement minimal 2 karakter")
      .optional(),

    // 🔥 FIX ENUM (custom message)
    type: JobTypeEnum.or(
      z.string().refine(() => false, {
        message: "Tipe pekerjaan tidak valid",
      }),
    ).optional(),

    // 🔥 FIX DEADLINE (no coerce)
    deadline: z
      .string()
      .min(1, "Deadline tidak boleh kosong")
      .refine((val) => !isNaN(Date.parse(val)), {
        message: "Format tanggal tidak valid",
      })
      .transform((val) => new Date(val))
      .optional(),

    // 🔥 FIX NUMBER (pakai coerce)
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

    allowedMajors: z
      .array(z.string().trim().min(1, "Jurusan tidak boleh kosong"))
      .optional(),

    // 🔥 STATUS ENUM FIX
    status: JobStatusEnum.or(
      z.string().refine(() => false, {
        message: "Status tidak valid",
      }),
    ).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.deadline && data.deadline <= new Date()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Deadline harus di masa depan",
        path: ["deadline"],
      });
    }
  });

export type UpdateJobInput = z.infer<typeof updateJobSchema>;
