import { ArrowUpRight, Clock, Info, MapPin, Navigation, Phone } from "lucide-react";
import { ADDRESS, MAPS_URL, PHONE, PHONE_HREF } from "../data/site";
import { Reveal } from "./Reveal";

function MapPlaceholder() {
  return (
    <div
      className="relative min-h-[420px] overflow-hidden border border-cream/10 bg-[#0c0c0e] sm:min-h-[480px] lg:min-h-full"
      role="img"
      aria-label="Стилизованная карта-заглушка: ул. Калинина, 15, Копейск"
    >
      <svg
        viewBox="0 0 800 640"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="rgba(242,239,232,0.045)" strokeWidth="0.6" />
          </pattern>
          <linearGradient id="map-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#141416" />
            <stop offset="100%" stopColor="#0a0a0b" />
          </linearGradient>
        </defs>

        <rect width="800" height="640" fill="url(#map-glow)" />
        <rect width="800" height="640" fill="url(#map-grid)" />

        <g fill="#141417" stroke="rgba(242,239,232,0.055)" strokeWidth="1">
          <rect x="38" y="44" width="122" height="86" />
          <rect x="186" y="44" width="96" height="86" />
          <rect x="314" y="44" width="150" height="86" />
          <rect x="500" y="44" width="116" height="86" />
          <rect x="644" y="44" width="128" height="86" />
          <rect x="38" y="172" width="122" height="134" />
          <rect x="186" y="172" width="96" height="62" />
          <rect x="314" y="172" width="150" height="134" />
          <rect x="500" y="172" width="116" height="62" />
          <rect x="644" y="172" width="128" height="134" />
          <rect x="38" y="350" width="122" height="100" />
          <rect x="186" y="350" width="96" height="100" />
          <rect x="314" y="350" width="150" height="100" />
          <rect x="500" y="350" width="116" height="100" />
          <rect x="644" y="350" width="128" height="100" />
          <rect x="38" y="494" width="122" height="106" />
          <rect x="186" y="494" width="96" height="106" />
          <rect x="314" y="494" width="150" height="106" />
          <rect x="500" y="494" width="116" height="106" />
          <rect x="644" y="494" width="128" height="106" />
        </g>

        <g fill="none" stroke="#26262a" strokeLinecap="square">
          <path d="M-40 470 840 210" strokeWidth="30" />
          <path d="M120 -40 360 680" strokeWidth="18" />
          <path d="M620 -40 520 680" strokeWidth="14" />
          <path d="M-40 152 840 152" strokeWidth="12" />
          <path d="M-40 332 840 332" strokeWidth="10" />
          <path d="M-40 622 840 622" strokeWidth="10" />
        </g>

        <g fill="none" stroke="rgba(201,168,124,0.4)" strokeWidth="1.4">
          <path d="M-40 470 840 210" strokeDasharray="14 10" />
        </g>

        <g fill="rgba(242,239,232,0.2)" fontFamily="Manrope, sans-serif" fontSize="11" letterSpacing="4">
          <text x="52" y="138">ЦЕНТР</text>
          <text x="604" y="580">КОПЕЙСК</text>
        </g>
        <text
          x="470"
          y="260"
          fill="rgba(201,168,124,0.55)"
          fontFamily="Manrope, sans-serif"
          fontSize="10"
          letterSpacing="3"
          transform="rotate(-15.5 470 260)"
        >
          ПР. ЛЕНИНА
        </text>

        <g fill="none" stroke="rgba(242,239,232,0.08)">
          <circle cx="494" cy="346" r="70" />
          <circle cx="494" cy="346" r="130" />
          <circle cx="494" cy="346" r="190" />
        </g>
        <g stroke="rgba(201,168,124,0.55)" strokeWidth="1.5">
          <path d="M494 320v52M468 346h52" />
        </g>
      </svg>

      <span className="absolute left-4 top-4 border border-cream/15 bg-ink/70 px-3 py-1.5 text-[8px] uppercase tracking-[0.2em] text-stone backdrop-blur-sm">
        Схема · демо
      </span>

      <div className="absolute left-[62%] top-[54%] -translate-x-1/2 -translate-y-1/2">
        <div className="relative grid h-14 w-14 place-items-center border border-beige/70 bg-ink/90 shadow-[0_0_40px_rgba(201,168,124,0.18)] backdrop-blur-sm">
          <span className="animate-pin-pulse absolute inset-0 border border-beige/40" />
          <MapPin size={22} strokeWidth={1.5} className="text-beige" />
        </div>
        <span className="mx-auto mt-2 block w-max border border-cream/15 bg-ink/85 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-cream/80 backdrop-blur-sm">
          Калинина, 15
        </span>
      </div>

      <div className="absolute inset-x-4 bottom-4 flex flex-col gap-4 border border-cream/10 bg-ink/85 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <p className="text-[8px] uppercase tracking-[0.2em] text-stone/75">Адрес</p>
          <p className="mt-1.5 text-sm text-cream">{ADDRESS}</p>
        </div>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-beige transition-colors hover:text-beige-light"
        >
          Открыть в Яндекс Картах
          <ArrowUpRight
            size={13}
            strokeWidth={1.6}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </div>
  );
}

export function Contacts() {
  return (
    <section id="contacts" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-0 h-[460px] w-[460px] rounded-full bg-beige/[0.035] blur-3xl" />
      <div className="container-site relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="eyebrow">
                <span className="text-beige">06</span>
                <span className="eyebrow-line" />
                <span>Контакты</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="display mt-6 text-[clamp(2.6rem,5vw,4.4rem)] text-cream">
                Ждём вас
                <br />
                <span className="text-stone/55">на Калинина, 15.</span>
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-9 space-y-6">
                <div className="flex items-start gap-4 border-b border-cream/10 pb-6">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center border border-cream/15 text-beige">
                    <MapPin size={16} strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-stone/75">Адрес</p>
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 block text-[15px] text-cream transition-colors hover:text-beige"
                    >
                      {ADDRESS}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-b border-cream/10 pb-6">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center border border-cream/15 text-beige">
                    <Phone size={16} strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-stone/75">Телефон</p>
                    <a
                      href={PHONE_HREF}
                      className="mt-1.5 block font-display text-2xl tracking-wide text-cream transition-colors hover:text-beige sm:text-3xl"
                    >
                      {PHONE}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center border border-cream/15 text-beige">
                    <Clock size={16} strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-stone/75">График работы</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-stone">
                      Уточняйте актуальные часы по телефону — в демо-макете график не указан.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={PHONE_HREF} className="btn-primary group w-full sm:w-auto">
                  <Phone size={15} strokeWidth={1.6} />
                  Позвонить
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary group w-full sm:w-auto"
                >
                  <Navigation size={15} strokeWidth={1.5} />
                  Построить маршрут
                </a>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-7 flex items-start gap-3 border border-cream/10 bg-night p-4">
                <Info size={14} strokeWidth={1.5} className="mt-0.5 shrink-0 text-beige/80" />
                <p className="text-[10px] leading-relaxed text-stone/75">
                  Демонстрационный макет. Перед публикацией проверьте адрес, телефон и график работы.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:col-span-7">
            <MapPlaceholder />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
