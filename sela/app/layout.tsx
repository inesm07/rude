import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: {
    default: "Sela — Qualquer picadeiro, à tua hora",
    template: "%s · Sela",
  },
  description:
    "O marketplace de instalações equestres. Reserva picadeiros, pistas de obstáculos e boxes à hora, ou rentabiliza a tua instalação.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT">
      <body>
        <Header />
        <main className="min-h-[70vh]">{children}</main>
        <footer className="mt-16 border-t border-stone-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-stone-500">
            <p className="font-display text-lg font-bold text-terra-800">
              Sela<span className="text-oliva-600">.</span>
            </p>
            <p className="mt-1">
              O marketplace de instalações equestres — MVP de demonstração.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
