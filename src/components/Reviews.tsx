import { Quote, Star, UserRound } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function PlaceholderReview({ index }: { index: number }) {
  return (
    <div className="relative flex h-full flex-col justify-between border border-dashed border-cream/15 bg-night/60 p-6 sm:p-7">
      <span className="absolute right-4 top-4 text-[8px] uppercase tracking-[0.2em] text-stone/75">
        демо-блок
      </span>

      <div>
        <div className="flex items-center gap-1 text-beige/30" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, starIndex) => (
            <Star key={starIndex} size={13} strokeWidth={1.2} />
          ))}
        </div>
        <Quote size={26} strokeWidth={1} className="mt-6 text-beige/35" aria-hidden="true" />
        <div className="mt-5 space-y-2.5" aria-hidden="true">
          <div className="h-1.5 w-[92%] bg-cream/[0.07]" />
          <div className="h-1.5 w-[78%] bg-cream/[0.06]" />
          <div className="h-1.5 w-[85%] bg-cream/[0.05]" />
          <div className="h-1.5 w-[54%] bg-cream/[0.04]" />
        </div>
        <p className="mt-7 text-[11px] uppercase tracking-[0.18em] text-stone/75">
          Место для отзыва гостя {index}
        </p>
      </div>

      <div className="mt-8 flex items-center gap-3 border-t border-cream/[0.07] pt-5">
        <span className="grid h-9 w-9 place-items-center rounded-full border border-cream/10 bg-graphite text-stone/75">
          <UserRound size={15} strokeWidth={1.4} />
        </span>
        <div className="flex-1" aria-hidden="true">
          <div className="h-1.5 w-24 bg-cream/[0.08]" />
          <div className="mt-2 h-1.5 w-16 bg-cream/[0.04]" />
        </div>
      </div>
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="relative scroll-mt-20 border-b border-cream/10 py-20 sm:py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          number="05"
          eyebrow="Отзывы"
          title={
            <>
              Настоящие слова
              <br />
              <span className="text-stone/55">появятся здесь.</span>
            </>
          }
          description={
            <>
              Мы не придумываем отзывы и не подписываем их чужими именами. Этот раздел подготовлен под
              реальные впечатления гостей после запуска сайта.
            </>
          }
        />

        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden border border-beige/25 bg-gradient-to-br from-graphite via-night to-ink p-7 sm:p-9">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-beige/[0.07] blur-2xl" />
              <Quote size={44} strokeWidth={0.9} className="relative text-beige/60" aria-hidden="true" />
              <div className="relative mt-12">
                <p className="display text-[clamp(1.9rem,3.3vw,2.7rem)] leading-[1.02] text-cream">
                  Здесь будет
                  <br />
                  реальный отзыв
                  <br />
                  <span className="text-beige">вашего гостя.</span>
                </p>
                <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-stone">
                  После запуска в этот блок можно подключить проверенные отзывы из 2ГИС, Яндекс Карт или
                  собственной анкеты — без выдуманных историй и постановочных цитат.
                </p>
              </div>
              <div className="relative mt-10 flex items-center gap-2.5 border-t border-cream/10 pt-5">
                <span className="h-1.5 w-1.5 rounded-full bg-beige" />
                <span className="text-[9px] uppercase tracking-[0.2em] text-stone/75">
                  Визуальная заглушка · не отзыв
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <Reveal delay={80}>
              <PlaceholderReview index={1} />
            </Reveal>
            <Reveal delay={160}>
              <PlaceholderReview index={2} />
            </Reveal>
          </div>
        </div>

        <Reveal delay={100}>
          <p className="mt-6 border-t border-cream/10 pt-5 text-[10px] leading-relaxed text-stone/75">
            Раздел является демонстрационной заглушкой. Все карточки пустые: реальные отзывы, имена и оценки
            не публиковались.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
