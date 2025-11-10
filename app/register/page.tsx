"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterSchema, generatePublicUrl, RegisterInput } from "@/lib/validations/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [publicUrlPreview, setPublicUrlPreview] = useState<string>("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(RegisterSchema),
  });

  // Atualiza preview da URL pública em tempo real
  const businessName = watch("businessName");
  const urlPreview = businessName ? generatePublicUrl(businessName) : "";

  async function onSubmit(data: RegisterInput) {
    setLoading(true);
    setApiError(null);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.status === 201) {
        // Redireciona para login após sucesso
        router.push("/login?registered=1");
      } else if (res.status === 409 && result.error?.email) {
        setApiError(result.error.email[0]);
      } else if (res.status === 409 && result.error?.publicUrl) {
        setApiError(result.error.publicUrl[0]);
      } else if (res.status === 400 && result.error) {
        setApiError("Dados inválidos. Verifique os campos.");
      } else {
        setApiError(result.error || "Erro desconhecido");
      }
    } catch (e) {
      setApiError("Erro de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="flex flex-col items-center justify-center p-8 w-full max-w-md">
        <h1 className="text-3xl font-semibold text-black dark:text-white mb-2">Criar conta de prestador</h1>
        <form className="w-full space-y-4" onSubmit={handleSubmit(onSubmit)} autoComplete="off">
          <div>
            <label className="block text-sm font-medium mb-1">Nome completo</label>
            <input type="text" {...register("name")}
              className="w-full rounded border px-3 py-2 text-black" />
            {errors.name && <span className="text-red-600 text-xs">{errors.name.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" {...register("email")}
              className="w-full rounded border px-3 py-2 text-black" />
            {errors.email && <span className="text-red-600 text-xs">{errors.email.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Telefone <span className="text-zinc-400">(opcional)</span></label>
            <input type="text" {...register("phone")}
              placeholder="(99) 99999-9999"
              className="w-full rounded border px-3 py-2 text-black" />
            {errors.phone && <span className="text-red-600 text-xs">{errors.phone.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Nome do negócio</label>
            <input type="text" {...register("businessName")}
              className="w-full rounded border px-3 py-2 text-black" />
            {errors.businessName && <span className="text-red-600 text-xs">{errors.businessName.message}</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">URL pública</label>
            <input type="text" value={urlPreview} disabled className="w-full rounded border px-3 py-2 bg-zinc-100 text-zinc-500" />
            <span className="text-xs text-zinc-500">Prévia: twagenda.com/{urlPreview}</span>
          </div>
          {apiError && <div className="text-red-600 text-sm">{apiError}</div>}
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition">
            {loading ? "Criando conta..." : "Criar Conta"}
          </button>
        </form>
        <div className="mt-4 text-sm">
          Já tem conta? <a href="/login" className="text-blue-600 underline">Entrar</a>
        </div>
      </main>
    </div>
  );
}