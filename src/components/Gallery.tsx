import { useState } from "react";
import { ArrowUpRight, Expand, Plus } from "lucide-react";
import { GALLERY } from "../data/site";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";
import { SafeImage } from "./SafeImage";
import { SectionHeading } from "./SectionHeading";

type GalleryProps = {
  onBook: () => void;
};

export function Gallery({ onBook }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative scroll-mt-20 border-b border-cream/10 py-20 sm:py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          number="03"
          eyebrow="Галерея"
          title={
            <>
              Формы, которые
              <br />
              <span className="text-stone/55">говорят сами.</span>
            </>
          }
          description={
            <>
              Несколько работ крупным планом. Нажмите на фотографию, чтобы рассмотреть детали — от линии
              перехода до финальной текстуры.
            </>
          }
        />

        <div className="grid auto-rows-[38vw] grid-flow-dense grid-cols-2 gap-2.5 sm:auto-rows-[27vw] sm:gap-3 md:grid-cols-4 md:auto-rows-[175px] lg:auto-rows-[205px] lg:gap-4">
          {GALLERY.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 60}
              variant="fade"
              className={`${item.span} min-h-0`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative h-full w-full overflow-hidden border border-cream/10 bg-graphite text-left"
              >
                <span className="sr-only">Открыть фотографию: </span>
                <SafeImage
                  src={item.src}
                  alt={`Демонстрационное изображение: ${item.caption}`}
                  className="h-full w-full object-cover grayscale-[0.55] transition-all duration-[1100ms] ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
                  <span className="text-[8px] uppercase tracking-[0.2em] text-cream/60">{item.tag}</span>
                  <span className="grid h-8 w-8 place-items-center border border-cream/20 bg-ink/30 text-cream/70 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <Expand size={13} strokeWidth={1.5} />
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                  <div>
                    <p className="font-display text-lg uppercase leading-tight tracking-wide text-cream sm:text-xl">
                      {item.caption}
                    </p>
                    <p className="mt-1 text-[8px] uppercase tracking-[0.2em] text-cream/55">демо-изображение</p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.4}
                    className="mb-1 shrink-0 text-beige opacity-0 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-cream/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-[11px] leading-relaxed text-stone/75">
            Изображения приведены для демонстрации и не являются портфолио салона. Перед запуском добавьте
            собственные работы.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/75 transition-colors hover:text-beige"
            >
              <Plus size={14} strokeWidth={1.6} />
              Смотреть все
            </button>
            <button
              type="button"
              onClick={onBook}
              className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:text-beige"
            >
              Хочу так же
              <span className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 transition-colors group-hover:border-beige">
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox index={activeIndex} onClose={() => setActiveIndex(null)} onNavigate={setActiveIndex} />
      )}
    </section>
  );
}
