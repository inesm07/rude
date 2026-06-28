import Image from "next/image";
import Reveal from "@/components/Reveal";
import { specialties } from "@/lib/data";

function SpecialtyCard({
  name,
  description,
  image,
  alt,
  aspect = "aspect-[4/5]",
  priority = false,
}: {
  name: string;
  description: string;
  image: string;
  alt: string;
  aspect?: string;
  priority?: boolean;
}) {
  return (
    <div className="group relative overflow-hidden">
      <div className={`relative ${aspect} w-full`}>
        <Image
          src={image}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1100ms] ease-editorial group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
        <h3 className="font-display text-2xl lg:text-3xl text-cream leading-none">
          {name}
        </h3>
        <p className="mt-2 text-sm text-cream/80 leading-relaxed max-w-xs">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Specialties() {
  const [pulpo, jamon, arroz, santiago] = specialties;

  return (
    <section id="especialidades" className="bg-ink py-28 lg:py-36">
      <div className="container-rude">
        <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14 lg:mb-20">
          <div>
            <p className="eyebrow text-sand">Especialidades</p>
            <h2 className="font-display text-4xl sm:text-5xl text-cream mt-4 leading-[0.95]">
              O que define a mesa
            </h2>
          </div>
          <p className="max-w-sm text-sm text-cream/60 leading-relaxed">
            Quatro pratos que resumem a casa: brasa, mar, açafrão e a doçaria
            tradicional espanhola, sem adaptações desnecessárias.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <SpecialtyCard
              name={pulpo.name}
              description={pulpo.description}
              image={pulpo.image}
              alt={pulpo.alt}
              aspect="aspect-[4/5] lg:aspect-[3/4]"
              priority
            />
          </Reveal>

          <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-8">
            <Reveal delay={100}>
              <SpecialtyCard
                name={jamon.name}
                description={jamon.description}
                image={jamon.image}
                alt={jamon.alt}
                aspect="aspect-[16/11]"
              />
            </Reveal>
            <Reveal delay={200}>
              <SpecialtyCard
                name={arroz.name}
                description={arroz.description}
                image={arroz.image}
                alt={arroz.alt}
                aspect="aspect-[16/11]"
              />
            </Reveal>
          </div>
        </div>

        {/* Banner final em destaque — o doce da casa, tratado como fecho editorial */}
        <Reveal delay={150} className="mt-16 lg:mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-cream/10 pt-14 lg:pt-16">
            <div className="lg:col-span-5">
              <div className="relative aspect-[5/4] w-full overflow-hidden">
                <Image
                  src={santiago.image}
                  alt={santiago.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover transition-transform duration-[1100ms] ease-editorial hover:scale-[1.04]"
                />
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="eyebrow text-sand">Doçaria da casa</p>
              <h3 className="font-display text-3xl sm:text-4xl text-cream mt-3 leading-none">
                {santiago.name}
              </h3>
              <p className="mt-4 text-sm text-cream/70 leading-relaxed max-w-md">
                {santiago.description} Receita tradicional galega, servida
                como deve ser: simples, justa e sem floreados.
              </p>
              <a
                href="#menu"
                className="inline-flex items-center gap-3 mt-6 text-xs uppercase tracking-widest2 text-cream/90 hover:text-bordeaux transition-colors"
              >
                Ver menu completo
                <span className="h-px w-8 bg-current" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
