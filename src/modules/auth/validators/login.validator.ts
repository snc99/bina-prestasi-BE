import { z } from "zod";

const portals = ["ADMIN", "BKK", "PSB"] as const;

export const loginSchema = z.object({
  username: z.string().min(1, "Username wajib diisi"),
  password: z.string().min(6, "Password minimal 6 karakter"),
  portal: z.string().refine((val) => portals.includes(val as any), {
    message: "Portal tidak valid",
  }),
});
