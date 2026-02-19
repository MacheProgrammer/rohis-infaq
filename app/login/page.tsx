// app/login/page.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "./action"; // Impor Server Action
import { loginSchema, type LoginInput } from "./schema"; // Impor Zod Schema

export default function LoginPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      nama: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setServerError(null);
    const result = await loginUser(data);

    if (result?.error) {
      setServerError(result.error);
    } else if (result?.success) {
      router.push("/");
      router.refresh();
    }
  };

  return (
    // Gunakan bg-background dan text-foreground agar responsif terhadap tema
    <div className="bg-background text-foreground flex min-h-screen items-center justify-center">
      {/* Gunakan bg-card dan text-card-foreground untuk kotak form */}
      <div className="bg-card text-card-foreground border-border w-full max-w-md rounded-lg border p-8 shadow-sm">
        <h1 className="mb-6 text-center text-2xl font-bold">Masuk Akun</h1>

        {serverError && (
          <div className="text-destructive-foreground bg-destructive mb-4 rounded-md p-3 text-sm font-medium">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Nama</label>
            <input
              type="text"
              {...register("nama")}
              // Gunakan border-input, bg-transparent, dan ring-ring untuk styling input
              className="border-input focus:ring-ring rounded-md border bg-transparent px-3 py-2 transition-all focus:border-transparent focus:ring-2 focus:outline-none"
              disabled={isSubmitting}
            />
            {errors.nama && (
              <span className="text-destructive text-xs font-medium">
                {errors.nama.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Password</label>
            <input
              type="password"
              {...register("password")}
              className="border-input focus:ring-ring rounded-md border bg-transparent px-3 py-2 transition-all focus:border-transparent focus:ring-2 focus:outline-none"
              disabled={isSubmitting}
            />
            {errors.password && (
              <span className="text-destructive text-xs font-medium">
                {errors.password.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            // Gunakan bg-primary dan text-primary-foreground untuk tombol utama
            className="bg-primary text-primary-foreground mt-4 flex items-center justify-center rounded-md px-4 py-2 transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Memproses..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
