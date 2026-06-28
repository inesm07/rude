import { MapPin, Phone, Mail, Instagram, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contactos" className="bg-cream py-28 lg:py-36">
      <div className="container-rude">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-stone">Contactos</p>
            <h2 className="font-display text-4xl sm:text-5xl text-ink mt-4 leading-[0.95]">
              Venha conhecer-nos
            </h2>

            <ul className="mt-10 space-y-7">
              <li className="flex gap-4">
                <MapPin size={20} strokeWidth={1.5} className="text-bordeaux shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-ink/90">{siteConfig.address.line1}</p>
                  <p className="text-sm text-ink/60">{siteConfig.address.line2}</p>
                  <a
                    href={siteConfig.mapsLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 text-xs uppercase tracking-widest2 text-ink/70 hover:text-bordeaux transition-colors"
                  >
                    Como chegar
                    <ArrowUpRight size={13} strokeWidth={1.5} />
                  </a>
                </div>
              </li>

              <li className="flex gap-4">
                <Phone size={20} strokeWidth={1.5} className="text-bordeaux shrink-0 mt-0.5" />
                <a href={`tel:${siteConfig.phone}`} className="text-sm text-ink/90 hover:text-bordeaux transition-colors">
                  {siteConfig.phoneDisplay}
                </a>
              </li>

              <li className="flex gap-4">
                <Mail size={20} strokeWidth={1.5} className="text-bordeaux shrink-0 mt-0.5" />
                <a href={`mailto:${siteConfig.email}`} className="text-sm text-ink/90 hover:text-bordeaux transition-colors">
                  {siteConfig.email}
                </a>
              </li>

              <li className="flex gap-4">
                <Instagram size={20} strokeWidth={1.5} className="text-bordeaux shrink-0 mt-0.5" />
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink/90 hover:text-bordeaux transition-colors"
                >
                  {siteConfig.instagram}
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[360px] w-full overflow-hidden border border-ink/10">
              <iframe
                src={siteConfig.mapsEmbedUrl}
                title={`Localização do restaurante ${siteConfig.name} em ${siteConfig.locality}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full grayscale-[15%] contrast-[1.05]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
