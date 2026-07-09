"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"rider" | "host">("rider");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await fetch(`/api/auth/${mode === "login" ? "login" : "register"}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        mode === "login" ? { email, password } : { name, email, password, role }
      ),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) {
      setError(data.error ?? "Algo correu mal");
      return;
    }
    router.push(data.role === "host" ? "/anfitriao" : "/procurar");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {mode === "register" && (
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-stone-700">
            Nome
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            minLength={2}
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5"
            placeholder="Maria Cavaleiro"
          />
        </div>
      )}

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-stone-700">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded-lg border border-stone-300 px-3 py-2.5"
          placeholder="tu@exemplo.pt"
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-stone-700">
          Palavra-passe
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={mode === "register" ? 8 : 1}
          className="w-full rounded-lg border border-stone-300 px-3 py-2.5"
          placeholder={mode === "register" ? "8+ caracteres" : "••••••••"}
        />
      </div>

      {mode === "register" && (
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              ["rider", "Sou cavaleiro", "Quero reservar instalações"],
              ["host", "Sou anfitrião", "Quero rentabilizar o meu picadeiro"],
            ] as const
          ).map(([value, title, sub]) => (
            <button
              key={value}
              type="button"
              onClick={() => setRole(value)}
              className={`rounded-xl border p-3 text-left transition ${
                role === value
                  ? "border-terra-700 bg-terra-50 ring-1 ring-terra-700"
                  : "border-stone-300 hover:border-stone-400"
              }`}
            >
              <span className="block text-sm font-semibold">{title}</span>
              <span className="block text-xs text-stone-500">{sub}</span>
            </button>
          ))}
        </div>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-xl bg-terra-700 py-3 font-semibold text-white hover:bg-terra-800 disabled:opacity-50"
      >
        {busy ? "Aguarda…" : mode === "login" ? "Entrar" : "Criar conta"}
      </button>
    </form>
  );
}
