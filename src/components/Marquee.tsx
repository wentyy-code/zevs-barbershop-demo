const ITEMS = [
  "Мужские стрижки",
  "Моделирование бороды",
  "Индивидуальный подход",
  "Внимание к деталям",
  "Копейск",
];

export function Marquee() {
  return (
    <div className="marquee-wrap relative overflow-hidden border-y border-cream/10 bg-night py-4 sm:py-5" aria-hidden="true">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-night to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-night to-transparent sm:w-32" />
      <div className="flex w-max animate-marquee">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center">
            {ITEMS.map((item) => (
              <span key={`${group}-${item}`} className="flex items-center">
                <span className="px-6 font-display text-lg uppercase tracking-[0.18em] text-cream/55 sm:px-10 sm:text-2xl">
                  {item}
                </span>
                <span className="text-sm text-beige/80">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
