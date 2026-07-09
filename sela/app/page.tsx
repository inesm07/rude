import Link from "next/link";
import { Search, CalendarCheck, ShieldCheck, Coins } from "lucide-react";
import { prisma } from "@/lib/db";
import FacilityCard from "@/components/FacilityCard";

export const dynamic = "force-dynamic";

async function featuredFacilities() {
  const facilities = await prisma.facility.findMany({
    where: { published: true },
    include: { reviews: { select: { rating: true } } },
    orderBy: { createdAt: "asc" },
    take: 6,
  });
  return facilities.map((f) => ({
    slug: f.slug,
    name: f.name,
    kind: f.kind,
    location: f.location,
    hourlyCents: f.hourlyCents,
    imageSeed: f.imageSeed,
    instantBook: f.instantBook,
    reviewCount: f.reviews.length,
    avgRating: f.reviews.length
      ? f.reviews.reduce((s, r) => s + r.rating, 0) / f.reviews.length
      : 0,
  }));
}

export default async function HomePage() {
  const facilities = await featuredFacilities();

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-terra-100 via-terra-50 to-stone-50">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:py-28">
          <p className="mb-4 inline-block rounded-full border border-terra-300 bg-white px-4 py-1.5 text-sm font-medium text-terra-800">
            O marketplace de instalações equestres
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-stone-900 sm:text-6xl">
            Qualquer picadeiro,
            <br />
            <span className="text-terra-700">à tua hora.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-stone-600">
            Reserva picadeiros cobertos, pistas de obstáculos e campos de treino
            privados, à hora e sem telefonemas. E se tens uma instalação parada,
            transforma-a em receita.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/procurar"
              className="inline-flex items-center gap-2 rounded-full bg-terra-700 px-7 py-3.5 font-semibold text-white shadow-md transition hover:bg-terra-800"
            >
              <Search className="h-5 w-5" /> Procurar picadeiros
            </Link>
            <Link
              href="/anfitriao/novo"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-7 py-3.5 font-semibold text-stone-800 transition hover:border-stone-500"
            >
              Anuncia o teu picadeiro
            </Link>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl font-bold text-stone-900">Como funciona</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: Search,
              title: "Encontra",
              text: "Filtra por disciplina, tipo de pista e preço. Vê piso, dimensões, comodidades e avaliações reais de outros cavaleiros.",
            },
            {
              icon: CalendarCheck,
              title: "Reserva à hora",
              text: "Escolhe o dia e o horário livre no calendário. Instalações com reserva imediata confirmam na hora.",
            },
            {
              icon: ShieldCheck,
              title: "Treina protegido",
              text: "Pagamento seguro na plataforma e reserva com condições claras — o anfitrião só recebe depois da tua sessão.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-stone-200 bg-white p-6">
              <Icon className="h-8 w-8 text-terra-700" />
              <h3 className="mt-3 text-lg font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Destaques */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="font-display text-3xl font-bold text-stone-900">
            Instalações em destaque
          </h2>
          <Link href="/procurar" className="text-sm font-semibold text-terra-700 hover:underline">
            Ver todas →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f) => (
            <FacilityCard key={f.slug} facility={f} />
          ))}
        </div>
      </section>

      {/* CTA anfitrião */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-3xl bg-oliva-800 px-8 py-12 text-center text-white sm:px-16">
          <Coins className="mx-auto h-10 w-10 text-oliva-200" />
          <h2 className="mt-4 font-display text-3xl font-bold">
            O teu picadeiro está vazio 80% do dia.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-oliva-100">
            Uma instalação a 25 €/hora com 15 horas reservadas por semana gera
            mais de 1.500 € por mês. Tu defines o horário, os preços e as regras;
            a Sela trata das reservas e dos pagamentos.
          </p>
          <Link
            href="/anfitriao/novo"
            className="mt-6 inline-block rounded-full bg-white px-7 py-3.5 font-semibold text-oliva-900 transition hover:bg-oliva-100"
          >
            Começar a anunciar
          </Link>
        </div>
      </section>
    </div>
  );
}
