"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AMENITY_LABELS, DISCIPLINE_LABELS } from "@/lib/format";

const WEEKDAYS = [
  [1, "Seg"],
  [2, "Ter"],
  [3, "Qua"],
  [4, "Qui"],
  [5, "Sex"],
  [6, "Sáb"],
  [0, "Dom"],
] as const;

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

export default function NewFacilityForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    kind: "exterior",
    disciplines: [] as string[],
    description: "",
    location: "",
    region: "",
    arena: "",
    hourlyEuros: 25,
    capacity: 2,
    amenities: [] as string[],
    openHour: 8,
    closeHour: 20,
    openDays: [0, 1, 2, 3, 4, 5, 6] as number[],
    instantBook: false,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await fetch("/api/facilities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setError(data.error ?? "Erro ao criar o anúncio");
      return;
    }
    router.push(`/picadeiros/${data.facility.slug}`);
    router.refresh();
  }

  const input =
    "w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm";
  const label = "mb-1.5 block text-sm font-medium text-stone-700";
  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1.5 text-sm transition ${
      active
        ? "border-terra-700 bg-terra-700 text-white"
        : "border-stone-300 text-stone-700 hover:border-stone-500"
    }`;

  return (
    <form onSubmit={submit} className="space-y-6">
      <div>
        <label htmlFor="name" className={label}>Nome da instalação</label>
        <input id="name" required minLength={3} className={input}
          placeholder="Picadeiro da Quinta do Vale"
          value={form.name} onChange={(e) => set("name", e.target.value)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="location" className={label}>Localidade</label>
          <input id="location" required className={input} placeholder="Golegã, Santarém"
            value={form.location} onChange={(e) => set("location", e.target.value)} />
        </div>
        <div>
          <label htmlFor="region" className={label}>Região</label>
          <input id="region" required className={input} placeholder="Ribatejo"
            value={form.region} onChange={(e) => set("region", e.target.value)} />
        </div>
      </div>

      <div>
        <span className={label}>Tipo</span>
        <div className="flex gap-2">
          {(["coberto", "exterior", "misto"] as const).map((k) => (
            <button key={k} type="button" className={chip(form.kind === k)}
              onClick={() => set("kind", k)}>
              {k === "coberto" ? "Coberto" : k === "exterior" ? "Exterior" : "Misto"}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="arena" className={label}>Pista (dimensões e piso)</label>
        <input id="arena" required minLength={3} className={input}
          placeholder="20x60 m, areia de sílica com fibra"
          value={form.arena} onChange={(e) => set("arena", e.target.value)} />
      </div>

      <div>
        <span className={label}>Disciplinas (escolhe pelo menos uma)</span>
        <div className="flex flex-wrap gap-2">
          {Object.entries(DISCIPLINE_LABELS).map(([key, name]) => (
            <button key={key} type="button" className={chip(form.disciplines.includes(key))}
              onClick={() => set("disciplines", toggle(form.disciplines, key))}>
              {name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className={label}>Comodidades</span>
        <div className="flex flex-wrap gap-2">
          {Object.entries(AMENITY_LABELS).map(([key, name]) => (
            <button key={key} type="button" className={chip(form.amenities.includes(key))}
              onClick={() => set("amenities", toggle(form.amenities, key))}>
              {name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="description" className={label}>Descrição</label>
        <textarea id="description" required minLength={30} rows={4} className={input}
          placeholder="Conta aos cavaleiros o que torna a tua instalação especial: piso, envolvente, regras…"
          value={form.description} onChange={(e) => set("description", e.target.value)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="price" className={label}>Preço por hora (€)</label>
          <input id="price" type="number" min={5} max={500} required className={input}
            value={form.hourlyEuros}
            onChange={(e) => set("hourlyEuros", Number(e.target.value))} />
        </div>
        <div>
          <label htmlFor="capacity" className={label}>Conjuntos em simultâneo</label>
          <input id="capacity" type="number" min={1} max={20} required className={input}
            value={form.capacity}
            onChange={(e) => set("capacity", Number(e.target.value))} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label htmlFor="open" className={label}>Abre</label>
            <input id="open" type="number" min={0} max={22} required className={input}
              value={form.openHour}
              onChange={(e) => set("openHour", Number(e.target.value))} />
          </div>
          <div>
            <label htmlFor="close" className={label}>Fecha</label>
            <input id="close" type="number" min={1} max={24} required className={input}
              value={form.closeHour}
              onChange={(e) => set("closeHour", Number(e.target.value))} />
          </div>
        </div>
      </div>

      <div>
        <span className={label}>Dias abertos</span>
        <div className="flex flex-wrap gap-2">
          {WEEKDAYS.map(([day, name]) => (
            <button key={day} type="button" className={chip(form.openDays.includes(day))}
              onClick={() => set("openDays", toggle(form.openDays, day))}>
              {name}
            </button>
          ))}
        </div>
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-stone-200 p-4">
        <input
          type="checkbox"
          checked={form.instantBook}
          onChange={(e) => set("instantBook", e.target.checked)}
          className="mt-1 h-4 w-4"
        />
        <span>
          <span className="block text-sm font-semibold text-stone-800">Reserva imediata</span>
          <span className="block text-sm text-stone-500">
            As reservas são confirmadas automaticamente, sem aprovação manual. Anúncios com
            reserva imediata recebem em média mais pedidos.
          </span>
        </span>
      </label>

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-xl bg-terra-700 py-3.5 font-semibold text-white hover:bg-terra-800 disabled:opacity-50"
      >
        {busy ? "A publicar…" : "Publicar anúncio"}
      </button>
    </form>
  );
}
