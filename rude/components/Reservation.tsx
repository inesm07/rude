import { Phone, Mail, Instagram } from "lucide-react";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/data";

export default function Reservation() {
  return (
    <section
      id="reservas"
      className="relative bg-bordeaux py-28 lg:py-36 overflow-hidden"
    >
      {/* Marca de água tipográfica — o nome da casa como textura, não como ruído */}
      <p
        aria-hidden
        className="pointer-events-none select-none absolute -bottom-10 left-1/2 -translate-x-1/2 font-display text-[34vw] leading-none text-cream/[0.04] whitespace-nowrap"
      >
        RUDE
      </p>

      <div className="container-rude relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-sand">Reservas</p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-cream mt-4 leading-[0.9]">
              A mesa certa,
              <br /> à hora certa.
            </h2>
            <p className="mt-6 max-w-md text-[15px] text-cream/75 leading-relaxed">
              Aceitamos reservas até às 22h00 no próprio dia. Para grupos a
              partir de 8 pessoas, contacte-nos com 48 horas de antecedência.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center gap-2 bg-cream text-ink px-8 py-4 text-xs uppercase tracking-widest2 transition-colors duration-300 hover:bg-ink hover:text-cream"
              >
                <Phone size={15} strokeWidth={1.5} />
                Ligar Agora
              </a>
              <a
                href={`mailto:${siteConfig.email}?subject=Reserva%20de%20mesa`}
                className="inline-flex items-center gap-2 border border-cream/50 text-cream px-8 py-4 text-xs uppercase tracking-widest2 transition-colors duration-300 hover:border-cream hover:bg-cream/10"
              >
                <Mail size={15} strokeWidth={1.5} />
                Enviar Email
              </a>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-cream/25 pt-6">
              <p className="eyebrow text-sand mb-4">Horário</p>
              <ul className="space-y-2.5">
                {siteConfig.hours.map((h) => (
                  <li
                    key={h.days}
                    className="flex justify-between gap-4 text-sm text-cream/85"
                  >
                    <span>{h.days}</span>
                    <span className="text-cream/60 text-right">{h.time}</span>
                  </li>
                ))}
              </ul>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 text-xs uppercase tracking-widest2 text-cream/70 hover:text-cream transition-colors"
              >
                <Instagram size={14} strokeWidth={1.5} />
                Ou reserve por mensagem direta
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
