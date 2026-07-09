import { notFound } from "next/navigation";
import { Check, MapPin, Ruler, Users } from "lucide-react";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import FacilityArt from "@/components/FacilityArt";
import BookingWidget from "@/components/BookingWidget";
import Stars from "@/components/Stars";
import {
  AMENITY_LABELS,
  DISCIPLINE_LABELS,
  KIND_LABELS,
  dateLabel,
  hourLabel,
} from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function FacilityPage({
  params,
}: {
  params: { slug: string };
}) {
  const [facility, user] = await Promise.all([
    prisma.facility.findUnique({
      where: { slug: params.slug },
      include: {
        host: { select: { id: true, name: true } },
        reviews: {
          include: { author: { select: { name: true } } },
          orderBy: { createdAt: "desc" },
        },
      },
    }),
    getSessionUser(),
  ]);

  if (!facility || !facility.published) notFound();

  const avgRating = facility.reviews.length
    ? facility.reviews.reduce((s, r) => s + r.rating, 0) / facility.reviews.length
    : 0;
  const openDays = facility.openDays.split(",").map((d) => parseInt(d, 10));
  const dayNames = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="overflow-hidden rounded-3xl">
        <FacilityArt seed={facility.imageSeed} wide className="aspect-[26/9] w-full" />
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-3xl font-bold text-stone-900">
              {facility.name}
            </h1>
            <Stars rating={avgRating} count={facility.reviews.length} />
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-stone-600">
            <MapPin className="h-4 w-4" />
            {facility.location} · {KIND_LABELS[facility.kind] ?? facility.kind}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 rounded-2xl border border-stone-200 bg-white p-5 text-sm">
            <span className="flex items-center gap-2">
              <Ruler className="h-4 w-4 text-terra-700" /> {facility.arena}
            </span>
            <span className="flex items-center gap-2">
              <Users className="h-4 w-4 text-terra-700" />
              Até {facility.capacity} conjuntos em simultâneo
            </span>
            <span className="text-stone-600">
              {hourLabel(facility.openHour)}–{hourLabel(facility.closeHour)} ·{" "}
              {openDays.length === 7
                ? "todos os dias"
                : openDays
                    .slice()
                    .sort((a, b) => a - b)
                    .map((d) => dayNames[d])
                    .join(", ")}
            </span>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-semibold">Disciplinas</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {facility.disciplines.split(",").filter(Boolean).map((d) => (
                <span
                  key={d}
                  className="rounded-full bg-terra-100 px-3 py-1 text-sm font-medium text-terra-800"
                >
                  {DISCIPLINE_LABELS[d] ?? d}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h2 className="text-lg font-semibold">Sobre esta instalação</h2>
            <p className="mt-2 whitespace-pre-line leading-relaxed text-stone-700">
              {facility.description}
            </p>
            <p className="mt-3 text-sm text-stone-500">
              Anfitrião: <span className="font-medium text-stone-700">{facility.host.name}</span>
            </p>
          </div>

          {facility.amenities && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold">Comodidades</h2>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {facility.amenities.split(",").filter(Boolean).map((a) => (
                  <li key={a} className="flex items-center gap-2 text-sm text-stone-700">
                    <Check className="h-4 w-4 text-oliva-600" />
                    {AMENITY_LABELS[a] ?? a}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10">
            <h2 className="text-lg font-semibold">
              Avaliações {facility.reviews.length > 0 && `(${facility.reviews.length})`}
            </h2>
            {facility.reviews.length === 0 ? (
              <p className="mt-2 text-sm text-stone-500">
                Ainda sem avaliações — sê o primeiro a treinar aqui.
              </p>
            ) : (
              <ul className="mt-4 space-y-4">
                {facility.reviews.map((r) => (
                  <li key={r.id} className="rounded-2xl border border-stone-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{r.author.name}</span>
                      <Stars rating={r.rating} count={1} />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">{r.comment}</p>
                    <p className="mt-2 text-xs text-stone-400">
                      {dateLabel(r.createdAt.toISOString().slice(0, 10))}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <BookingWidget
            facilityId={facility.id}
            hourlyCents={facility.hourlyCents}
            capacity={facility.capacity}
            instantBook={facility.instantBook}
            isLoggedIn={!!user}
            isOwner={user?.id === facility.host.id}
          />
        </aside>
      </div>
    </div>
  );
}
