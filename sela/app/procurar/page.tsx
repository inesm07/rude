import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import FacilityCard from "@/components/FacilityCard";
import { DISCIPLINE_LABELS, KIND_LABELS } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Procurar picadeiros" };

interface SearchParams {
  q?: string;
  disciplina?: string;
  tipo?: string;
  max?: string;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const q = searchParams.q?.trim() ?? "";
  const disciplina = searchParams.disciplina ?? "";
  const tipo = searchParams.tipo ?? "";
  const max = parseInt(searchParams.max ?? "", 10);

  const facilities = await prisma.facility.findMany({
    where: {
      published: true,
      ...(tipo ? { kind: tipo } : {}),
      ...(disciplina ? { disciplines: { contains: disciplina } } : {}),
      ...(Number.isFinite(max) && max > 0 ? { hourlyCents: { lte: max * 100 } } : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q } },
              { location: { contains: q } },
              { region: { contains: q } },
            ],
          }
        : {}),
    },
    include: { reviews: { select: { rating: true } } },
    orderBy: { createdAt: "asc" },
  });

  const cards = facilities.map((f) => ({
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

  const select =
    "rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm";

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold">Procurar picadeiros</h1>

      <form method="GET" className="mt-6 flex flex-wrap items-end gap-3 rounded-2xl border border-stone-200 bg-white p-4">
        <div className="min-w-48 flex-1">
          <label htmlFor="q" className="mb-1 block text-xs font-medium text-stone-500">
            Onde?
          </label>
          <input
            id="q"
            name="q"
            defaultValue={q}
            placeholder="Localidade ou região"
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="disciplina" className="mb-1 block text-xs font-medium text-stone-500">
            Disciplina
          </label>
          <select id="disciplina" name="disciplina" defaultValue={disciplina} className={select}>
            <option value="">Todas</option>
            {Object.entries(DISCIPLINE_LABELS).map(([key, name]) => (
              <option key={key} value={key}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tipo" className="mb-1 block text-xs font-medium text-stone-500">
            Tipo
          </label>
          <select id="tipo" name="tipo" defaultValue={tipo} className={select}>
            <option value="">Todos</option>
            {Object.entries(KIND_LABELS).map(([key, name]) => (
              <option key={key} value={key}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="max" className="mb-1 block text-xs font-medium text-stone-500">
            Preço máx. (€/h)
          </label>
          <input
            id="max"
            name="max"
            type="number"
            min={0}
            defaultValue={searchParams.max ?? ""}
            placeholder="—"
            className="w-24 rounded-lg border border-stone-300 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-terra-700 px-5 py-2 text-sm font-semibold text-white hover:bg-terra-800"
        >
          Filtrar
        </button>
      </form>

      <p className="mt-6 text-sm text-stone-500">
        {cards.length} {cards.length === 1 ? "instalação encontrada" : "instalações encontradas"}
      </p>

      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((f) => (
          <FacilityCard key={f.slug} facility={f} />
        ))}
      </div>

      {cards.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-stone-300 p-12 text-center text-stone-500">
          Nenhuma instalação corresponde aos filtros. Tenta alargar a pesquisa.
        </div>
      )}
    </div>
  );
}
