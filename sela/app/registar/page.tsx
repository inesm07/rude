import type { Metadata } from "next";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Registar" };

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-3xl font-bold">Cria a tua conta</h1>
      <p className="mt-2 text-stone-600">
        Junta-te à comunidade que está a abrir os picadeiros de Portugal.
      </p>
      <div className="mt-8">
        <AuthForm mode="register" />
      </div>
      <p className="mt-6 text-center text-sm text-stone-500">
        Já tens conta?{" "}
        <Link href="/entrar" className="font-semibold text-terra-700 hover:underline">
          Entrar
        </Link>
      </p>
    </div>
  );
}
