"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Loader2 } from "lucide-react";
import { euros, hourLabel } from "@/lib/format";
import {
  computePricing,
  MAX_HOURS,
  type Slot,
} from "@/lib/booking";

interface Props {
  facilityId: string;
  hourlyCents: number;
  capacity: number;
  instantBook: boolean;
  isLoggedIn: boolean;
  isOwner: boolean;
}

function addDays(base: Date, days: number): string {
  const d = new Date(base);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export default function BookingWidget({
  facilityId,
  hourlyCents,
  capacity,
  instantBook,
  isLoggedIn,
  isOwner,
}: Props) {
  const router = useRouter();
  const dates = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 14 }, (_, i) => addDays(now, i + 1));
  }, []);

  const [date, setDate] = useState(dates[0]);
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [startHour, setStartHour] = useState<number | null>(null);
  const [hours, setHours] = useState(1);
  const [horses, setHorses] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const loadSlots = useCallback(async () => {
    setSlots(null);
    setStartHour(null);
    const res = await fetch(`/api/facilities/${facilityId}/slots?date=${date}`);
    const data = await res.json();
    setSlots(data.slots ?? []);
  }, [facilityId, date]);

  useEffect(() => {
    loadSlots();
  }, [loadSlots]);

  // Uma duração é válida se todas as horas do intervalo estiverem livres.
  const maxDurationFrom = useMemo(() => {
    if (startHour == null || !slots) return 0;
    let n = 0;
    for (let h = startHour; h < startHour + MAX_HOURS; h++) {
      const slot = slots.find((s) => s.hour === h);
      if (!slot?.available) break;
      n++;
    }
    return n;
  }, [startHour, slots]);

  const effectiveHours = Math.min(hours, Math.max(maxDurationFrom, 1));
  const pricing = computePricing(hourlyCents, effectiveHours);

  async function submit() {
    if (startHour == null) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          facilityId,
          date,
          startHour,
          hours: effectiveHours,
          horses,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Não foi possível criar a reserva");
        loadSlots();
        return;
      }
      setSuccess(
        instantBook
          ? "Reserva confirmada! Vê os detalhes em Reservas."
          : "Pedido enviado! O anfitrião vai confirmar em breve."
      );
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  if (isOwner) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5 text-sm text-stone-600">
        Esta instalação é tua — gere as reservas no painel de anfitrião.
      </div>
    );
  }

  if (success) {
    return (
      <div className="rounded-2xl border border-oliva-300 bg-oliva-50 p-5">
        <p className="font-semibold text-oliva-800">{success}</p>
        <a href="/reservas" className="mt-2 inline-block text-sm font-medium text-oliva-700 underline">
          Ver as minhas reservas →
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <p className="text-lg">
        <span className="font-bold">{euros(hourlyCents)}</span>
        <span className="text-stone-500"> / hora</span>
      </p>

      <div>
        <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-stone-700">
          <CalendarDays className="h-4 w-4" /> Data
        </label>
        <select
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
        >
          {dates.map((d) => (
            <option key={d} value={d}>
              {new Intl.DateTimeFormat("pt-PT", {
                weekday: "long",
                day: "numeric",
                month: "long",
                timeZone: "UTC",
              }).format(new Date(d + "T00:00:00Z"))}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="mb-1.5 text-sm font-medium text-stone-700">Hora de início</p>
        {slots === null ? (
          <p className="flex items-center gap-2 py-2 text-sm text-stone-500">
            <Loader2 className="h-4 w-4 animate-spin" /> A carregar horários…
          </p>
        ) : slots.length === 0 ? (
          <p className="py-2 text-sm text-stone-500">Fechado neste dia.</p>
        ) : (
          <div className="grid grid-cols-4 gap-1.5">
            {slots.map((s) => (
              <button
                key={s.hour}
                disabled={!s.available}
                onClick={() => setStartHour(s.hour)}
                className={`rounded-lg border px-2 py-1.5 text-sm font-medium transition ${
                  startHour === s.hour
                    ? "border-terra-700 bg-terra-700 text-white"
                    : s.available
                      ? "border-stone-300 hover:border-terra-500"
                      : "cursor-not-allowed border-stone-200 bg-stone-100 text-stone-400 line-through"
                }`}
              >
                {hourLabel(s.hour)}
              </button>
            ))}
          </div>
        )}
      </div>

      {startHour != null && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-stone-700">Duração</label>
              <select
                value={effectiveHours}
                onChange={(e) => setHours(parseInt(e.target.value, 10))}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
              >
                {Array.from({ length: maxDurationFrom }, (_, i) => i + 1).map((h) => (
                  <option key={h} value={h}>
                    {h} {h === 1 ? "hora" : "horas"}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-stone-700">Conjuntos</label>
              <select
                value={horses}
                onChange={(e) => setHorses(parseInt(e.target.value, 10))}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
              >
                {Array.from({ length: capacity }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "cavalo" : "cavalos"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1 border-t border-stone-200 pt-3 text-sm">
            <div className="flex justify-between text-stone-600">
              <span>
                {euros(hourlyCents)} × {effectiveHours}h
              </span>
              <span>{euros(pricing.baseCents)}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Taxa de serviço Sela</span>
              <span>{euros(pricing.guestFeeCents)}</span>
            </div>
            <div className="flex justify-between pt-1 font-bold text-stone-900">
              <span>Total</span>
              <span>{euros(pricing.totalCents)}</span>
            </div>
          </div>
        </>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      {isLoggedIn ? (
        <button
          onClick={submit}
          disabled={startHour == null || busy}
          className="w-full rounded-xl bg-terra-700 py-3 font-semibold text-white transition hover:bg-terra-800 disabled:cursor-not-allowed disabled:bg-stone-300"
        >
          {busy ? "A reservar…" : instantBook ? "Reservar agora" : "Pedir reserva"}
        </button>
      ) : (
        <a
          href="/entrar"
          className="block w-full rounded-xl bg-terra-700 py-3 text-center font-semibold text-white hover:bg-terra-800"
        >
          Entrar para reservar
        </a>
      )}

      <p className="text-center text-xs text-stone-400">
        {instantBook
          ? "Confirmação imediata. Cancelamento gratuito até 24h antes."
          : "Só és cobrado quando o anfitrião confirmar."}
      </p>
    </div>
  );
}
