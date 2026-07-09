import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { todayStr } from "@/lib/booking";
import { dateLabel, euros, hourLabel, STATUS_LABELS } from "@/lib/format";
import BookingActions from "@/components/BookingActions";
import ReviewForm from "@/components/ReviewForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "As minhas reservas" };

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-oliva-100 text-oliva-800",
  declined: "bg-stone-200 text-stone-600",
  cancelled: "bg-stone-200 text-stone-600",
};

export default async function BookingsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/entrar");

  const bookings = await prisma.booking.findMany({
    where: { riderId: user.id },
    include: {
      facility: { select: { name: true, slug: true, location: true } },
      review: { select: { id: true } },
    },
    orderBy: [{ date: "desc" }, { startHour: "desc" }],
  });

  const today = todayStr();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold">As minhas reservas</h1>

      {bookings.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-stone-300 p-12 text-center">
          <p className="text-stone-600">Ainda não tens reservas.</p>
          <Link
            href="/procurar"
            className="mt-4 inline-block rounded-full bg-terra-700 px-6 py-2.5 font-semibold text-white hover:bg-terra-800"
          >
            Procurar picadeiros
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {bookings.map((b) => {
            const isPastConfirmed = b.status === "confirmed" && b.date <= today;
            return (
              <li key={b.id} className="rounded-2xl border border-stone-200 bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/picadeiros/${b.facility.slug}`}
                      className="font-semibold text-stone-900 hover:text-terra-700"
                    >
                      {b.facility.name}
                    </Link>
                    <p className="text-sm text-stone-500">{b.facility.location}</p>
                    <p className="mt-1.5 text-sm text-stone-700">
                      {dateLabel(b.date)} · {hourLabel(b.startHour)}–
                      {hourLabel(b.startHour + b.hours)} · {b.horses}{" "}
                      {b.horses === 1 ? "cavalo" : "cavalos"}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[b.status] ?? ""}`}
                    >
                      {STATUS_LABELS[b.status] ?? b.status}
                    </span>
                    <p className="mt-2 text-sm font-bold">{euros(b.totalCents)}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <BookingActions bookingId={b.id} status={b.status} mode="rider" />
                  {isPastConfirmed && !b.review && <ReviewForm bookingId={b.id} />}
                  {b.review && (
                    <span className="text-xs text-stone-400">Avaliação enviada ✓</span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
