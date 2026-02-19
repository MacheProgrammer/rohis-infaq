// app/login/schema.ts
import { z } from "zod";

export const loginSchema = z.object({
  nama: z.string().min(1, { message: "Nama wajib diisi" }),
  password: z.string().min(6, { message: "Password minimal 6 karakter" }),
});

export type LoginInput = z.infer<typeof loginSchema>;
