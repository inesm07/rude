"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";

export default function ReviewForm({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg border border-terra-300 px-3 py-1.5 text-sm font-semibold text-terra-800 hover:bg-terra-50"
      >
        Avaliar
      </button>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId, rating, comment }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setError(data.error ?? "Erro ao enviar avaliação");
      return;
    }
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="w-full space-y-2 rounded-xl border border-stone-200 bg-stone-50 p-3">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" onClick={() => setRating(n)} aria-label={`${n} estrelas`}>
            <Star
              className={`h-6 w-6 ${
                n <= rating ? "fill-terra-500 text-terra-500" : "text-stone-300"
              }`}
            />
          </button>
        ))}
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
        minLength={5}
        rows={2}
        placeholder="Como correu o treino?"
        className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={busy}
          className="rounded-lg bg-terra-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-terra-800 disabled:opacity-50"
        >
          Publicar
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-lg px-3 py-1.5 text-sm text-stone-500 hover:bg-stone-100"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
