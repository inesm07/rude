import type { Metadata } from "next";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-3xl font-bold">Bem-vindo de volta</h1>
      <p className="mt-2 text-stone-600">Entra para reservar ou gerir as tuas instalações.</p>
      <div className="mt-8">
        <AuthForm mode="login" />
      </div>
      <p className="mt-6 text-center text-sm text-stone-500">
        Ainda não tens conta?{" "}
        <Link href="/registar" className="font-semibold text-terra-700 hover:underline">
          Regista-te
        </Link>
      </p>
    </div>
  );
}
