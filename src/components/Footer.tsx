import { ArrowRight, ArrowUp, ArrowUpRight, MapPin, Phone, Scissors } from "lucide-react";
import { ADDRESS, MAPS_URL, NAV, PHONE, PHONE_HREF, SERVICES } from "../data/site";
import { Reveal } from "./Reveal";

type FooterProps = {
  onBook: () => void;
};

export function Footer({ onBook }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-night">
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-beige/[0.04] blur-3xl" />

      <div className="container-site relative">
        <div className="border-b border-cream/10 py-16 sm:py-20 lg:py-24">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow-line" />
                Следующий шаг
              </p>
              <h2 className="display mt-5 max-w-2xl text-[clamp(2.4rem,5vw,4.5rem)] text-cream">
                Ваш стиль
                <br />
                <span className="text-beige">начинается здесь.</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <button type="button" onClick={onBook} className="btn-primary group">
                  Записаться
                  <ArrowRight
                    size={15}
                    strokeWidth={1.6}
                    className="transition-transform duration-500 group-hover:translate-x-1"
                  />
                </button>
                <a
                  href={PHONE_HREF}
                  className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone transition-colors hover:text-cream"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 transition-colors group-hover:border-beige">
                    <Phone size={15} strokeWidth={1.5} />
                  </span>
                  {PHONE}
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-14">
          <div className="lg:col-span-4">
            <a href="#top" className="group inline-flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center border border-beige/40 text-beige transition-colors duration-500 group-hover:bg-beige group-hover:text-ink">
                <Scissors size={18} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="font-display text-lg uppercase leading-none tracking-[0.2em] text-cream">
                  ЗЕВС
                </span>
                <span className="mt-1.5 text-[8px] uppercase leading-none tracking-[0.3em] text-stone">
                  Barbershop · Копейск
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-[12px] leading-relaxed text-stone/80">
              Мужские стрижки, моделирование бороды и внимание к деталям. Демонстрационный макет для
              презентации владельцу.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 border border-cream/10 px-3 py-1.5">
              <span className="h-1 w-1 rounded-full bg-beige" />
              <span className="text-[8px] uppercase tracking-[0.2em] text-stone/75">Демо-версия</span>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-[9px] uppercase tracking-[0.24em] text-stone/75">Разделы</h3>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[12px] text-stone transition-colors hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#about" className="text-[12px] text-stone transition-colors hover:text-cream">
                  О парикмахерской
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-[12px] text-stone transition-colors hover:text-cream">
                  Отзывы
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[9px] uppercase tracking-[0.24em] text-stone/75">Услуги</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[12px] text-stone transition-colors hover:text-cream"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[9px] uppercase tracking-[0.24em] text-stone/75">Контакты</h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-2.5 text-[12px] leading-relaxed text-stone transition-colors hover:text-cream"
                >
                  <MapPin size={13} strokeWidth={1.5} className="mt-0.5 shrink-0 text-beige/70" />
                  {ADDRESS}
                </a>
              </li>
              <li>
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-2.5 text-[12px] text-stone transition-colors hover:text-cream"
                >
                  <Phone size={13} strokeWidth={1.5} className="shrink-0 text-beige/70" />
                  {PHONE}
                </a>
              </li>
              <li>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.18em] text-beige/80 transition-colors hover:text-beige"
                >
                  Открыть в Яндекс Картах
                  <ArrowUpRight
                    size={12}
                    strokeWidth={1.6}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-cream/10 py-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <p className="text-[10px] leading-relaxed text-stone/75">
              © {new Date().getFullYear()} «ЗЕВС». Демонстрационный макет. Не является официальным
              сайтом.
            </p>
            <p className="text-[10px] leading-relaxed text-stone/75">
              Цены, имена, фотографии и иные сведения приведены в качестве примеров. Изображения:
              {" "}
              <a
                href="https://github.com/letsopencals/template-frisor"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-stone/30 underline-offset-2 transition-colors hover:text-stone/80"
              >
                Frisør template
              </a>
              , MIT.
            </p>
          </div>
          <a
            href="#top"
            aria-label="Наверх"
            className="group inline-flex shrink-0 items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-stone/75 transition-colors hover:text-cream"
          >
            Наверх
            <span className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 transition-colors group-hover:border-beige group-hover:text-beige">
              <ArrowUp size={14} strokeWidth={1.5} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
