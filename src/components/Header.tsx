import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, CalendarDays, Menu, Phone, Scissors, X } from "lucide-react";
import { ADDRESS, NAV, PHONE, PHONE_HREF } from "../data/site";

type HeaderProps = {
  onBook: () => void;
};

export function Header({ onBook }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV.map((item) => document.querySelector(item.href)).filter(
      (section): section is Element => section !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-42% 0px -52% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const handleBook = () => {
    setMenuOpen(false);
    onBook();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || menuOpen
          ? "border-b border-cream/10 bg-ink/90 backdrop-blur-xl"
          : "border-b border-transparent bg-gradient-to-b from-ink/80 to-transparent"
      }`}
    >
      <div
        className={`hidden overflow-hidden border-b border-cream/[0.06] transition-all duration-500 md:block ${
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="container-site flex h-9 items-center justify-between text-[10px] uppercase tracking-[0.18em] text-stone">
          <div className="flex items-center gap-2.5">
            <span className="h-1 w-1 rounded-full bg-beige" />
            <span>Демонстрационный макет</span>
            <span className="text-stone/60">/</span>
            <span className="text-stone/70">не является официальным сайтом</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="hidden lg:inline">{ADDRESS}</span>
            <a href={PHONE_HREF} className="transition-colors hover:text-cream">
              {PHONE}
            </a>
          </div>
        </div>
      </div>

      <div className="container-site flex h-[70px] items-center justify-between gap-6 lg:h-[78px]">
        <a href="#top" className="group flex shrink-0 items-center gap-3">
          <span className="grid h-10 w-10 place-items-center border border-beige/40 text-beige transition-colors duration-500 group-hover:border-beige group-hover:bg-beige group-hover:text-ink">
            <Scissors size={18} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-[17px] font-medium uppercase leading-none tracking-[0.2em] text-cream sm:text-[19px]">
              ЗЕВС
            </span>
            <span className="mt-1.5 text-[8px] uppercase leading-none tracking-[0.32em] text-stone sm:text-[9px]">
              Barbershop · Копейск
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                active === item.href ? "text-cream" : "text-stone hover:text-cream"
              }`}
            >
              {item.label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-px bg-beige transition-transform duration-500 ${
                  active === item.href ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={PHONE_HREF}
            aria-label={`Позвонить: ${PHONE}`}
            className="hidden h-10 w-10 place-items-center border border-cream/15 text-stone transition-colors hover:border-beige/60 hover:text-beige xl:grid"
          >
            <Phone size={16} strokeWidth={1.5} />
          </a>
          <button
            type="button"
            onClick={onBook}
            className="hidden items-center gap-2 border border-beige bg-beige px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:border-beige-light hover:bg-beige-light sm:inline-flex"
          >
            <CalendarDays size={14} strokeWidth={1.6} aria-hidden="true" />
            Записаться
          </button>
          <button
            type="button"
            onClick={onBook}
            aria-label="Записаться"
            className="grid h-10 w-10 place-items-center border border-beige/60 text-beige transition-colors hover:bg-beige hover:text-ink sm:hidden"
          >
            <CalendarDays size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Открыть меню"
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center border border-cream/15 text-cream transition-colors hover:border-beige/60 hover:text-beige lg:hidden"
          >
            <Menu size={19} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {menuOpen &&
        createPortal(
          <div className="fixed inset-0 z-[70] flex flex-col bg-ink lg:hidden">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -right-24 top-16 font-display text-[38vw] font-semibold uppercase leading-none text-cream/[0.025]">
                М
              </div>
              <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-beige/[0.06] blur-3xl" />
            </div>

            <div className="container-site relative flex h-[70px] shrink-0 items-center justify-between border-b border-cream/10">
              <span className="font-display text-[17px] uppercase tracking-[0.2em]">ЗЕВС</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Закрыть меню"
                autoFocus
                className="grid h-10 w-10 place-items-center border border-cream/15 text-cream transition-colors hover:border-beige hover:text-beige"
              >
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav
              className="no-scrollbar relative flex-1 overflow-y-auto"
              aria-label="Мобильная навигация"
            >
              <div className="container-site flex min-h-full flex-col justify-center py-6">
                <div className="flex flex-col">
                  {NAV.map((item, index) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between border-b border-cream/10 py-5"
                      style={{ animation: `heroUp 0.7s var(--ease-premium) ${index * 70 + 80}ms both` }}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-display text-[10px] tracking-[0.2em] text-beige">0{index + 1}</span>
                        <span className="font-display text-4xl uppercase leading-none text-cream sm:text-5xl">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={22}
                        strokeWidth={1.2}
                        className="text-stone transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-beige"
                      />
                    </a>
                  ))}
                </div>

                <div
                  className="mt-10 flex flex-col gap-5"
                  style={{ animation: `heroUp 0.7s var(--ease-premium) 400ms both` }}
                >
                  <a
                    href={PHONE_HREF}
                    className="flex items-center gap-3 text-lg tracking-wide text-cream transition-colors hover:text-beige"
                  >
                    <Phone size={18} strokeWidth={1.5} className="text-beige" />
                    {PHONE}
                  </a>
                  <p className="max-w-xs text-sm leading-relaxed text-stone">{ADDRESS}</p>
                  <button type="button" onClick={handleBook} className="btn-primary mt-2 w-full">
                    <CalendarDays size={15} strokeWidth={1.6} aria-hidden="true" />
                    Записаться
                  </button>
                </div>
              </div>
            </nav>

            <div className="container-site relative shrink-0 border-t border-cream/10 py-4">
              <p className="text-[9px] uppercase tracking-[0.2em] text-stone/75">
                Демонстрационный макет · цены и данные условные
              </p>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}
