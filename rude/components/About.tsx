import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section id="sobre" className="relative bg-cream py-28 lg:py-36 overflow-hidden">
      <div className="container-rude">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-14 lg:gap-x-8 items-start">
          {/* Imagem — ocupa a maior parte da grelha e quebra o ritmo com uma margem negativa */}
          <Reveal className="lg:col-span-7 lg:-mt-16">
            <div className="relative aspect-[4/5] lg:aspect-[5/6] w-full">
              <Image
                src="https://picsum.photos/seed/rude-about/1300/1560"
                alt="Sala íntima do restaurante Rude, com mesas de madeira escura e luz quente"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Texto — desloca-se para a direita e para baixo, gerando assimetria */}
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-20">
            <Reveal>
              <p className="eyebrow text-stone">Sobre o Rude</p>
              <h2 className="font-display text-4xl sm:text-5xl text-ink mt-4 leading-[0.95] text-balance">
                Uma mesa íntima,
                <br /> sem encenação.
              </h2>
            </Reveal>

            <Reveal delay={100} className="mt-8 space-y-5 text-[15px] leading-relaxed text-ink/80">
              <p>
                Rude nasceu da vontade de trazer para Viseu a energia dos bares
                de tapas de Madrid e das tascas modernas de Barcelona — espaços
                pequenos, vivos, onde a comida manda e tudo o resto é
                secundário.
              </p>
              <p>
                A sala tem 28 lugares. Não há menu de degustação com doze
                tempos nem teatro à mesa: há brasa de carvalho, produto
                ibérico de origem certificada e uma equipa que prefere servir
                bem em vez de servir muito.
              </p>
            </Reveal>

            <Reveal delay={200} className="mt-10 border-l-2 border-bordeaux pl-6">
              <p className="font-editorial italic text-2xl text-bordeaux leading-snug">
                &ldquo;Não pedimos desculpa pelo nome. Pedimos desculpa só se o
                prato não estiver bom.&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
