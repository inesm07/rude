import Image from "next/image";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-ink"
    >
      <Image
        src="https://picsum.photos/seed/rude-hero/1920/2400"
        alt="Sala do restaurante Rude iluminada, mesa preparada com pratos espanhóis"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Camada de leitura: preto profundo a bordeaux, para garantir contraste com o tipo */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
      <div className="absolute inset-0 bg-bordeaux/10 mix-blend-multiply" />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="container-rude pt-32 lg:pt-36">
          <p className="eyebrow text-cream/80 animate-fadeIn">
            Restaurante Espanhol · Viseu
          </p>
        </div>

        <div className="px-2 sm:px-4 lg:px-6">
          <h1
            className="font-display text-cream leading-[0.82] tracking-tight select-none animate-fadeUp"
            style={{ fontSize: "clamp(5.5rem, 22vw, 17rem)" }}
          >
            RUDE
          </h1>
        </div>

        <div className="container-rude pb-14 lg:pb-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <div className="max-w-md">
              <div className="h-px w-16 bg-sand/70 mb-5 animate-lineGrow origin-left" />
              <p className="font-editorial italic text-2xl sm:text-3xl text-cream/95 animate-fadeUp" style={{ animationDelay: "150ms" }}>
                Cozinha espanhola. Sem rodeios.
              </p>
              <p className="mt-4 text-sm text-cream/70 leading-relaxed animate-fadeUp" style={{ animationDelay: "250ms" }}>
                Brasa, produto ibérico e uma sala íntima no coração de Viseu —
                a alma dos bares de Madrid e Barcelona.
              </p>
            </div>

            <div className="flex items-center gap-8 animate-fadeUp" style={{ animationDelay: "300ms" }}>
              <a
                href="#reservas"
                className="inline-flex items-center justify-center bg-bordeaux text-cream px-8 py-4 text-xs uppercase tracking-widest2 transition-colors duration-300 hover:bg-cream hover:text-ink"
              >
                Reservar Mesa
              </a>
              <a
                href="#sobre"
                aria-label="Descer para a secção Sobre"
                className="hidden sm:flex flex-col items-center gap-2 text-cream/70 hover:text-cream transition-colors"
              >
                <span className="eyebrow [writing-mode:vertical-rl] tracking-widest2">
                  Deslizar
                </span>
                <ArrowDown size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
