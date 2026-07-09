"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Botões de transição de estado de uma reserva.
// mode "host": confirmar/recusar pendentes. mode "rider": cancelar.
export default function BookingActions({
  bookingId,
  status,
  mode,
}: {
  bookingId: string;
  status: string;
  mode: "host" | "rider";
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function act(action: "confirm" | "decline" | "cancel") {
    setBusy(true);
    setError(null);
    const res = await fetch(`/api/bookings/${bookingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    setBusy(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Erro ao atualizar a reserva");
      return;
    }
    router.refresh();
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {mode === "host" && status === "pending" && (
        <>
          <button
            disabled={busy}
            onClick={() => act("confirm")}
            className="rounded-lg bg-oliva-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-oliva-700 disabled:opacity-50"
          >
            Confirmar
          </button>
          <button
            disabled={busy}
            onClick={() => act("decline")}
            className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-semibold text-stone-700 hover:bg-stone-100 disabled:opacity-50"
          >
            Recusar
          </button>
        </>
      )}
      {mode === "rider" && ["pending", "confirmed"].includes(status) && (
        <button
          disabled={busy}
          onClick={() => act("cancel")}
          className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
        >
          Cancelar
        </button>
      )}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}
