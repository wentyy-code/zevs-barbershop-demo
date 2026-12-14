import { ArrowUpRight } from "lucide-react";
import { MASTERS } from "../data/site";
import { Reveal } from "./Reveal";
import { SafeImage } from "./SafeImage";
import { SectionHeading } from "./SectionHeading";

type MastersProps = {
  onBook: (masterId?: string) => void;
};

export function Masters({ onBook }: MastersProps) {
  return (
    <section id="masters" className="relative scroll-mt-20 border-b border-cream/10 py-20 sm:py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          number="02"
          eyebrow="Мастера"
          title={
            <>
              Руки, которым
              <br />
              <span className="text-stone/55">доверяют форму.</span>
            </>
          }
          description={
            <>
              У каждого мастера свой почерк. Выберите специализацию — или доверьтесь нашему выбору при записи.
            </>
          }
        />

        <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6">
          {MASTERS.map((master, index) => (
            <Reveal key={master.id} delay={index * 100}>
              <article className="group">
                <div className="relative overflow-hidden border border-cream/10 bg-graphite">
                  <SafeImage
                    src={master.image}
                    alt={`Демонстрационное фото мастера: ${master.name}`}
                    className="aspect-[4/5] w-full object-cover grayscale-[0.7] transition-all duration-[1100ms] ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                    style={{ objectPosition: master.position }}
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/20" />

                  <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
                    <span className="font-display text-[11px] tracking-[0.2em] text-cream/60">
                      0{index + 1}
                    </span>
                    <span className="border border-cream/20 bg-ink/40 px-2 py-1 text-[8px] uppercase tracking-[0.18em] text-cream/55 backdrop-blur-sm">
                      фото — демо
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.22em] text-beige">{master.role} · демо-имя</p>
                      <h3 className="mt-1.5 font-display text-3xl uppercase leading-none text-cream">
                        {master.name}
                      </h3>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/25 text-cream/75 transition-all duration-500 group-hover:border-beige group-hover:bg-beige group-hover:text-ink">
                      <ArrowUpRight size={16} strokeWidth={1.5} />
                    </span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-6 border-b border-cream/10 py-5">
                  <p className="max-w-[240px] text-[13px] leading-relaxed text-stone">{master.specialization}</p>
                  <button
                    type="button"
                    onClick={() => onBook(master.id)}
                    className="group/btn inline-flex shrink-0 items-center gap-2 pt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-cream/80 transition-colors hover:text-beige"
                  >
                    Записаться
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.6}
                      className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                    />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 text-[11px] leading-relaxed text-stone/75">
            * Имена, фотографии и специализации мастеров приведены в качестве примера. Перед публикацией
            замените их на данные вашей команды.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
