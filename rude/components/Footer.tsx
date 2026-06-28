import { siteConfig } from "@/lib/data";

const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#especialidades", label: "Especialidades" },
  { href: "#menu", label: "Menu" },
  { href: "#galeria", label: "Galeria" },
  { href: "#reservas", label: "Reservas" },
  { href: "#contactos", label: "Contactos" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream pt-20 pb-8">
      <div className="container-rude">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16 border-b border-cream/10">
          <div>
            <p className="font-display text-3xl leading-none">RUDE</p>
            <p className="mt-4 text-sm text-cream/60 leading-relaxed max-w-[220px]">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <p className="eyebrow text-sand mb-5">Navegação</p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/70 hover:text-cream transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-sand mb-5">Contactos</p>
            <ul className="space-y-2.5 text-sm text-cream/70">
              <li>{siteConfig.address.line1}</li>
              <li>{siteConfig.address.line2}</li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className="hover:text-cream transition-colors">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-cream transition-colors">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-sand mb-5">Horário</p>
            <ul className="space-y-2.5 text-sm text-cream/70">
              {siteConfig.hours.map((h) => (
                <li key={h.days} className="flex flex-col">
                  <span className="text-cream/85">{h.days}</span>
                  <span className="text-cream/55">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/40">
          <p>
            © {year} Rude · {siteConfig.locality}, Portugal
          </p>
          <p>Política de Privacidade · Termos de Utilização</p>
        </div>
      </div>
    </footer>
  );
}
