import { ArrowDown, ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { ADDRESS, PHONE, PHONE_HREF } from "../data/site";
import { SafeImage } from "./SafeImage";

type HeroProps = {
  onBook: () => void;
  onServices: () => void;
  onGallery: () => void;
};

export function Hero({ onBook, onServices, onGallery }: HeroProps) {
  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <SafeImage
          src={`${import.meta.env.BASE_URL}images/hero.jpg`}
          alt="Демонстрационное изображение: атмосфера барбершопа"
          className="hero-image h-full w-full object-cover object-[62%_center] lg:object-[center_38%]"
          style={{ filter: "grayscale(0.38) contrast(1.06) brightness(0.68)" }}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/25 lg:via-ink/65 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(201,168,124,0.12),transparent_55%)]" />
      </div>

      <div className="container-site relative z-10 flex min-h-[100svh] flex-col justify-end pb-8 pt-32 sm:pb-10 sm:pt-40 lg:pb-12">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9 xl:col-span-8">
            <div className="hero-up flex items-center gap-4" style={{ animationDelay: "120ms" }}>
              <span className="h-px w-10 bg-beige" />
              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-cream/70 sm:text-[11px]">
                Барбершоп · Копейск
              </span>
            </div>

            <h1 className="display mt-6 text-[clamp(2.7rem,8.9vw,8.4rem)] text-cream sm:mt-7">
              <span className="hero-up block" style={{ animationDelay: "220ms" }}>
                Твой стиль<span className="text-beige">.</span>
              </span>
              <span className="hero-up block" style={{ animationDelay: "330ms" }}>
                Твои правила<span className="text-beige">.</span>
              </span>
            </h1>

            <p
              className="hero-up mt-7 max-w-md text-[15px] leading-relaxed text-stone sm:text-base"
              style={{ animationDelay: "450ms" }}
            >
              Мужские стрижки, индивидуальный подход и внимание к&nbsp;деталям.
            </p>

            <div
              className="hero-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
              style={{ animationDelay: "560ms" }}
            >
              <button type="button" onClick={onServices} className="btn-primary group w-full sm:w-auto">
                Выбрать услугу
                <ArrowDown
                  size={15}
                  strokeWidth={1.7}
                  className="transition-transform duration-500 group-hover:translate-y-0.5"
                />
              </button>
              <button
                type="button"
                onClick={onGallery}
                className="group inline-flex items-center justify-center gap-3 px-2 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream/75 transition-colors hover:text-beige sm:justify-start"
              >
                Смотреть работы
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </div>

          <div
            className="hero-up hidden lg:col-span-3 lg:block xl:col-span-4"
            style={{ animationDelay: "700ms" }}
          >
            <div className="ml-auto max-w-[220px] border-l border-cream/15 pl-6">
              <p className="text-[10px] uppercase tracking-[0.24em] text-stone/75">Запись</p>
              <p className="mt-2 text-sm leading-relaxed text-cream/80">
                Оставьте заявку на сайте или позвоните — подберём удобное время.
              </p>
              <button
                type="button"
                onClick={onBook}
                className="link-underline mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-beige"
              >
                Записаться <ArrowUpRight size={13} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/15 pt-6 sm:mt-16 lg:mt-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="text-[9px] uppercase tracking-[0.24em] text-stone/75">Адрес</p>
              <a
                href="#contacts"
                className="mt-2 inline-flex items-center gap-2 text-sm text-cream/85 transition-colors hover:text-beige"
              >
                {ADDRESS}
                <ArrowUpRight size={13} strokeWidth={1.5} />
              </a>
            </div>
            <div className="lg:col-span-3">
              <p className="text-[9px] uppercase tracking-[0.24em] text-stone/75">Телефон</p>
              <a
                href={PHONE_HREF}
                className="mt-2 inline-flex items-center gap-2 text-sm text-cream/85 transition-colors hover:text-beige"
              >
                <Phone size={13} strokeWidth={1.5} />
                {PHONE}
              </a>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 lg:text-right">
              <p className="text-[9px] uppercase leading-relaxed tracking-[0.2em] text-stone/75">
                Демонстрационный макет
                <br className="hidden sm:block" /> цены и данные условные
              </p>
            </div>
            <div className="hidden justify-end lg:col-span-1 lg:flex">
              <a
                href="#services"
                aria-label="Прокрутить к услугам"
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream/70 transition-colors hover:border-beige hover:text-beige"
              >
                <ArrowDown size={17} strokeWidth={1.4} className="animate-scroll-hint" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 xl:flex xl:flex-col xl:items-center xl:gap-5">
        <span className="h-16 w-px bg-gradient-to-b from-transparent to-cream/25" />
        <span className="text-[9px] uppercase tracking-[0.36em] text-cream/65 [writing-mode:vertical-rl]">
          Барбершоп · ул. Калинина, 15
        </span>
        <ArrowRight size={13} strokeWidth={1.2} className="rotate-90 text-beige/70" />
      </div>
    </section>
  );
}
