import Image from "next/image";
import { Instagram } from "lucide-react";
import Reveal from "@/components/Reveal";
import { galleryImages, siteConfig } from "@/lib/data";

const SPAN_CLASSES = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-2 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
];

export default function Gallery() {
  return (
    <section id="galeria" className="bg-ink py-28 lg:py-36">
      <div className="container-rude">
        <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14 lg:mb-20">
          <div>
            <p className="eyebrow text-sand">Galeria</p>
            <h2 className="font-display text-4xl sm:text-5xl text-cream mt-4 leading-[0.95]">
              Dentro do Rude
            </h2>
          </div>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest2 text-cream/80 hover:text-bordeaux transition-colors"
          >
            <Instagram size={15} strokeWidth={1.5} />
            Seguir {siteConfig.instagram}
          </a>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[170px] sm:auto-rows-[200px] lg:auto-rows-[225px] gap-3 lg:gap-4">
          {galleryImages.map((img, i) => (
            <Reveal
              key={img.src}
              delay={(i % 4) * 70}
              className={`relative overflow-hidden group ${SPAN_CLASSES[i % SPAN_CLASSES.length]}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-[1100ms] ease-editorial group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-bordeaux/0 group-hover:bg-bordeaux/10 transition-colors duration-500" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
