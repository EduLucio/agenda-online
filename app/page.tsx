import Link from "next/link";
import { Calendar } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center justify-center p-8 text-center">
        {/* Ícone da aplicação */}
        <div className="mb-6">
          <Calendar 
            size={64} 
            className="text-blue-600 dark:text-blue-400"
          />
        </div>

        {/* Nome do projeto */}
        <h1 className="mb-4 text-4xl font-bold text-black dark:text-white">
          Twagenda
        </h1>

        {/* Frase de propósito */}
        <p className="mb-8 text-lg text-zinc-600 dark:text-zinc-400 max-w-md">
          Agendamentos simples. Faturamento previsível.
        </p>

        {/* Botões de navegação */}
        <div className="flex flex-col gap-4 w-full max-w-xs sm:flex-row sm:max-w-md">
          <Link
            href="/login"
            className="flex h-12 items-center justify-center rounded-full bg-blue-600 px-6 text-white font-medium transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            Entrar
          </Link>
          <Link
            href="/register"
            className="flex h-12 items-center justify-center rounded-full border border-blue-600 px-6 text-blue-600 font-medium transition-colors hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-950"
          >
            Criar conta
          </Link>
        </div>
      </main>
    </div>
  );
}
