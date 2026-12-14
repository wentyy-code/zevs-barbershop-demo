import { ArrowUpRight, Clock } from "lucide-react";
import { SERVICES, type Service } from "../data/site";
import { Reveal } from "./Reveal";
import { SafeImage } from "./SafeImage";
import { SectionHeading } from "./SectionHeading";

type ServicesProps = {
  onBook: (serviceId?: string) => void;
};

function DemoPrice({ price, size = "text-xl" }: { price: string; size?: string }) {
  return (
    <span className="flex flex-col items-start gap-1">
      <span className={`font-display ${size} leading-none text-cream`}>{price}</span>
      <span className="text-[8px] uppercase tracking-[0.2em] text-stone/75">демо-цена</span>
    </span>
  );
}

function ServiceRow({ service, index, onBook }: { service: Service; index: number; onBook: (id: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onBook(service.id)}
      className="group relative flex w-full flex-1 flex-col justify-between gap-4 border border-cream/10 bg-night/80 p-5 text-left transition-all duration-500 hover:border-beige/40 hover:bg-graphite sm:flex-row sm:items-center sm:gap-6 sm:p-6 lg:p-7"
    >
      <span className="sr-only">Записаться на услугу: </span>
      <span className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-beige transition-transform duration-500 group-hover:scale-y-100" />
      <div className="flex min-w-0 items-start gap-4 sm:gap-5">
        <span className="mt-1 font-display text-[11px] tracking-[0.18em] text-beige/80">
          {String(index).padStart(2, "0")}
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-xl uppercase leading-tight tracking-wide text-cream transition-colors group-hover:text-beige-light sm:text-2xl">
            {service.name}
          </h3>
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-stone">{service.description}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.18em] text-stone/75">
            <Clock size={11} strokeWidth={1.5} />
            {service.duration}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-5 pl-7 sm:justify-end sm:pl-0">
        <DemoPrice price={service.price} />
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/15 text-stone transition-all duration-500 group-hover:border-beige group-hover:bg-beige group-hover:text-ink">
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </span>
      </div>
    </button>
  );
}

export function Services({ onBook }: ServicesProps) {
  const featured = SERVICES.find((service) => service.featured) ?? SERVICES[0];
  const rest = SERVICES.filter((service) => service.id !== featured.id);

  return (
    <section id="services" className="relative scroll-mt-20 border-b border-cream/10 py-20 sm:py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          number="01"
          eyebrow="Услуги"
          title={
            <>
              Точная работа
              <br />
              <span className="text-stone/55">с характером.</span>
            </>
          }
          description={
            <>
              От короткой формы машинкой до комплексного образа с бородой. Всё начинается с разговора о том,
              что вам подходит.
            </>
          }
        />

        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <button
              type="button"
              onClick={() => onBook(featured.id)}
              className="group relative flex h-full min-h-[460px] w-full flex-col justify-end overflow-hidden border border-cream/10 p-6 text-left sm:min-h-[520px] sm:p-8 lg:min-h-full"
            >
              <span className="sr-only">Записаться на услугу: </span>
              <SafeImage
                src={`${import.meta.env.BASE_URL}images/craft.jpg`}
                alt="Демонстрационное изображение: работа барбера над мужской стрижкой"
                className="absolute inset-0 h-full w-full object-cover object-[center_35%] grayscale-[0.55] transition-all duration-[1200ms] ease-out group-hover:scale-[1.035] group-hover:grayscale-0"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/50 to-transparent" />

              <div className="relative flex items-start justify-between">
                <span className="text-[10px] uppercase tracking-[0.22em] text-cream/55">01 / Основная услуга</span>
                <span className="border border-beige/40 bg-ink/40 px-2.5 py-1 text-[8px] uppercase tracking-[0.2em] text-beige backdrop-blur-sm">
                  демо
                </span>
              </div>

              <div className="relative mt-auto pt-28">
                <h3 className="font-display text-4xl uppercase leading-none text-cream sm:text-5xl">
                  {featured.name}
                </h3>
                <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-cream/65">{featured.description}</p>
                <div className="mt-7 flex items-end justify-between gap-4 border-t border-cream/15 pt-5">
                  <div className="flex items-center gap-5">
                    <span className="flex flex-col gap-1">
                      <span className="font-display text-2xl leading-none text-cream">{featured.price}</span>
                      <span className="text-[8px] uppercase tracking-[0.2em] text-cream/60">демо-цена</span>
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-cream/60">
                      <Clock size={12} strokeWidth={1.5} />
                      {featured.duration}
                    </span>
                  </div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-beige/60 text-beige transition-all duration-500 group-hover:bg-beige group-hover:text-ink">
                    <ArrowUpRight size={18} strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </button>
          </Reveal>

          <div className="flex flex-col gap-4 lg:col-span-7">
            {rest.map((service, index) => (
              <Reveal key={service.id} delay={80 + index * 60} className="flex flex-1">
                <ServiceRow service={service} index={index + 2} onBook={onBook} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-cream/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[11px] leading-relaxed text-stone/75">
            * Все цены, длительность и описания приведены для демонстрации. Актуальную стоимость уточняйте
            у администратора.
          </p>
          <button
            type="button"
            onClick={() => onBook()}
            className="group inline-flex shrink-0 items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream transition-colors hover:text-beige"
          >
            Записаться на удобное время
            <span className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 transition-colors group-hover:border-beige">
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
