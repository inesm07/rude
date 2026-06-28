import Reveal from "@/components/Reveal";
import { menuCategories } from "@/lib/data";

export default function MenuSection() {
  return (
    <section id="menu" className="bg-cream py-28 lg:py-36">
      <div className="container-rude">
        <Reveal className="max-w-2xl mb-16 lg:mb-20">
          <p className="eyebrow text-stone">Menu</p>
          <h2 className="font-display text-4xl sm:text-5xl text-ink mt-4 leading-[0.95]">
            Uma seleção, não um catálogo
          </h2>
          <p className="mt-5 text-[15px] text-ink/70 leading-relaxed">
            O menu muda com o mercado. Esta é uma amostra fiel ao que costuma
            estar à mesa — a carta completa, com a lista de vinhos, está
            disponível no restaurante e por pedido.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-16">
          {menuCategories.map((category, i) => (
            <Reveal key={category.id} delay={(i % 2) * 80}>
              <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-4 mb-7">
                <h3 className="font-display text-2xl sm:text-[28px] uppercase tracking-wide text-ink">
                  {category.title}
                </h3>
                {category.note && (
                  <span className="eyebrow text-stone whitespace-nowrap">
                    {category.note}
                  </span>
                )}
              </div>

              <ul className="space-y-7">
                {category.items.map((item) => (
                  <li key={item.name} className="group">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-lg sm:text-xl text-ink transition-colors group-hover:text-bordeaux">
                        {item.name}
                      </span>
                      <span
                        aria-hidden
                        className="flex-1 border-b border-dotted border-ink/25 translate-y-[-5px]"
                      />
                      <span className="font-body text-sm text-ink/70 whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-ink/55 leading-relaxed max-w-md">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-ink/15 pt-10">
          <p className="font-editorial italic text-xl text-ink/80 max-w-md">
            Carta de vinhos com mais de 80 referências ibéricas, por pedir à
            mesa.
          </p>
          <a
            href="#reservas"
            className="inline-flex items-center justify-center bg-ink text-cream px-8 py-4 text-xs uppercase tracking-widest2 transition-colors duration-300 hover:bg-bordeaux"
          >
            Reservar Mesa
          </a>
        </Reveal>
      </div>
    </section>
  );
}
