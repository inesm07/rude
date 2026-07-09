import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/session";
import NewFacilityForm from "@/components/NewFacilityForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Anunciar instalação" };

export default async function NewFacilityPage() {
  const user = await getSessionUser();
  if (!user) redirect("/entrar");

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold">Anuncia a tua instalação</h1>
      <p className="mt-2 text-stone-600">
        Publica o teu picadeiro, pista ou campo de treino e começa a receber
        reservas. Tu controlas o horário, o preço e as regras.
      </p>
      <div className="mt-8">
        <NewFacilityForm />
      </div>
    </div>
  );
}
