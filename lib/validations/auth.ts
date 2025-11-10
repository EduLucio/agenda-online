import { z } from "zod";

export const RegisterSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").max(100, "Nome muito longo"),
  email: z.string().email("Email inválido").toLowerCase(),
  phone: z.string().regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, "Telefone inválido").optional(),
  businessName: z.string().min(2, "Nome do negócio obrigatório").max(100, "Nome muito longo"),
});

export type RegisterInput = z.infer<typeof RegisterSchema>;

// Função utilitária para gerar slug/URL pública
export function generatePublicUrl(businessName: string) {
  return businessName
    .normalize("NFD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .toLowerCase();
}
