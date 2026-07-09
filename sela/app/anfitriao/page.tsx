import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { dateLabel, euros, hourLabel, STATUS_LABELS } from "@/lib/format";
import BookingActions from "@/components/BookingActions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Painel de anfitrião" };

export default async function HostDashboard() {
  const user = await getSessionUser();
  if (!user) redirect("/entrar");

  const facilities = await prisma.facility.findMany({
    where: { hostId: user.id },
    include: {
      bookings: {
        include: { rider: { select: { name: true } } },
        orderBy: [{ date: "asc" }, { startHour: "asc" }],
      },
    },
    orderBy: { createdAt: "asc" },
  });

  const allBookings = facilities.flatMap((f) =>
    f.bookings.map((b) => ({ ...b, facilityName: f.name }))
  );
  const pending = allBookings.filter((b) => b.status === "pending");
  const confirmedPayout = allBookings
    .filter((b) => b.status === "confirmed")
    .reduce((s, b) => s + b.hostPayoutCents, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-bold">Painel de anfitrião</h1>
        <Link
          href="/anfitriao/novo"
          className="rounded-full bg-terra-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-terra-800"
        >
          + Novo anúncio
        </Link>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          ["Instalações", String(facilities.length)],
          ["Pedidos pendentes", String(pending.length)],
          ["Receita confirmada", euros(confirmedPayout)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-stone-200 bg-white p-5">
            <p className="text-sm text-stone-500">{label}</p>
            <p className="mt-1 text-2xl font-bold text-stone-900">{value}</p>
          </div>
        ))}
      </div>

      {facilities.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-stone-300 p-12 text-center">
          <p className="text-stone-600">
            Ainda não tens instalações anunciadas. Publica a primeira em dois minutos.
          </p>
          <Link
            href="/anfitriao/novo"
            className="mt-4 inline-block rounded-full bg-terra-700 px-6 py-2.5 font-semibold text-white hover:bg-terra-800"
          >
            Anunciar instalação
          </Link>
        </div>
      )}

      {pending.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold">Pedidos a aguardar resposta</h2>
          <ul className="mt-3 space-y-3">
            {pending.map((b) => (
              <li
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4"
              >
                <div>
                  <p className="font-semibold">
                    {b.rider.name} · {b.facilityName}
                  </p>
                  <p className="text-sm text-stone-600">
                    {dateLabel(b.date)} · {hourLabel(b.startHour)}–
                    {hourLabel(b.startHour + b.hours)} · {b.horses}{" "}
                    {b.horses === 1 ? "cavalo" : "cavalos"}
                    {b.note ? ` · “${b.note}”` : ""}
                  </p>
                  <p className="mt-1 text-sm font-medium text-stone-800">
                    Recebes {euros(b.hostPayoutCents)}
                  </p>
                </div>
                <BookingActions bookingId={b.id} status={b.status} mode="host" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {facilities.map((f) => (
        <section key={f.id} className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">
              <Link href={`/picadeiros/${f.slug}`} className="hover:text-terra-700">
                {f.name}
              </Link>{" "}
              <span className="text-sm font-normal text-stone-500">
                {euros(f.hourlyCents)}/h · {f.location}
              </span>
            </h2>
          </div>
          {f.bookings.length === 0 ? (
            <p className="mt-2 text-sm text-stone-500">Sem reservas ainda.</p>
          ) : (
            <div className="mt-3 overflow-x-auto rounded-2xl border border-stone-200 bg-white">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-stone-200 text-left text-xs uppercase tracking-wide text-stone-500">
                    <th className="px-4 py-3">Data</th>
                    <th className="px-4 py-3">Horário</th>
                    <th className="px-4 py-3">Cavaleiro</th>
                    <th className="px-4 py-3">Estado</th>
                    <th className="px-4 py-3 text-right">Recebes</th>
                  </tr>
                </thead>
                <tbody>
                  {f.bookings.map((b) => (
                    <tr key={b.id} className="border-b border-stone-100 last:border-0">
                      <td className="px-4 py-3">{dateLabel(b.date)}</td>
                      <td className="px-4 py-3">
                        {hourLabel(b.startHour)}–{hourLabel(b.startHour + b.hours)}
                      </td>
                      <td className="px-4 py-3">{b.rider.name}</td>
                      <td className="px-4 py-3">{STATUS_LABELS[b.status] ?? b.status}</td>
                      <td className="px-4 py-3 text-right font-medium">
                        {euros(b.hostPayoutCents)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
