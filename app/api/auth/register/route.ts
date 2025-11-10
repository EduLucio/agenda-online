import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { RegisterSchema, generatePublicUrl } from "@/lib/validations/auth";
import { randomBytes } from "crypto";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const parsed = RegisterSchema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const { name, email, phone, businessName } = parsed.data;

    // Verifica duplicidade de email
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: { email: ["Email já cadastrado"] } }, { status: 409 });
    }

    // Gera slug/URL pública
    let publicUrl = generatePublicUrl(businessName);
    let urlExists = await prisma.provider.findUnique({ where: { publicUrl } });
    if (urlExists) {
      // Adiciona hash curto ao final
      const hash = randomBytes(3).toString("hex");
      publicUrl = `${publicUrl}-${hash}`;
    }

    // Cria usuário e provider em transação
    const result = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name,
          email,
          phone,
          role: "PROVIDER",
        },
      });
      const provider = await tx.provider.create({
        data: {
          userId: user.id,
          businessName,
          name,
          publicUrl,
        },
      });
      return { user, provider };
    });

    return NextResponse.json({ success: true, publicUrl }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 });
  }
}
