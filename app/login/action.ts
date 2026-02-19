// app/login/action.ts
"use server";

import { createClient } from "@supabase/supabase-js";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { loginSchema, type LoginInput } from "./schema"; // Impor dari file schema

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

export async function loginUser(data: LoginInput) {
  // Validasi ulang di sisi server
  const parsedData = loginSchema.safeParse(data);
  const storedCookies = await cookies();

  if (!parsedData.success) {
    return { error: "Data tidak valid." };
  }

  const { nama, password } = parsedData.data;

  // ... (sisa logika database supabase dan bcrypt sama seperti sebelumnya) ...
  const { data: user, error } = await supabase
    .from("users")
    .select("*")
    .eq("username", nama)
    .single();

  if (error || !user) {
    return { error: "Akun atau Password salah" };
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password);

  if (!isPasswordMatch) {
    return { error: "Akun atau Password salah" };
  }

  // Set cookie
  storedCookies.set("user_session", user.nama, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  return { success: true };
}
