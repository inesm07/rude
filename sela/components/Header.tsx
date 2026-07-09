import Link from "next/link";
import { getSessionUser } from "@/lib/session";
import LogoutButton from "./LogoutButton";

export default async function Header() {
  const user = await getSessionUser();

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-display text-2xl font-bold tracking-tight text-terra-800">
          Sela<span className="text-oliva-600">.</span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4 text-sm">
          <Link href="/procurar" className="rounded-full px-3 py-2 font-medium text-stone-700 hover:bg-stone-100">
            Procurar picadeiros
          </Link>
          <Link
            href="/anfitriao/novo"
            className="hidden rounded-full px-3 py-2 font-medium text-stone-700 hover:bg-stone-100 sm:block"
          >
            Anuncia o teu picadeiro
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              <Link href="/reservas" className="rounded-full px-3 py-2 font-medium text-stone-700 hover:bg-stone-100">
                Reservas
              </Link>
              {user.role === "host" && (
                <Link href="/anfitriao" className="rounded-full px-3 py-2 font-medium text-stone-700 hover:bg-stone-100">
                  Painel
                </Link>
              )}
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full bg-terra-700 font-semibold text-white"
                title={user.name}
              >
                {user.name.charAt(0).toUpperCase()}
              </span>
              <LogoutButton />
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/entrar" className="rounded-full px-3 py-2 font-medium text-stone-700 hover:bg-stone-100">
                Entrar
              </Link>
              <Link
                href="/registar"
                className="rounded-full bg-terra-700 px-4 py-2 font-semibold text-white hover:bg-terra-800"
              >
                Registar
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
