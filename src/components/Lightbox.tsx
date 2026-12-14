import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY } from "../data/site";
import { SafeImage } from "./SafeImage";

type LightboxProps = {
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ index, onClose, onNavigate }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = GALLERY[index];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate((index + 1) % GALLERY.length);
      if (event.key === "ArrowLeft") onNavigate((index - 1 + GALLERY.length) % GALLERY.length);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [index, onClose, onNavigate]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex flex-col bg-ink/95 backdrop-blur-md animate-overlay-in"
      role="dialog"
      aria-modal="true"
      aria-label={`Просмотр фотографии: ${item.caption}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between border-b border-cream/10 px-5 py-4 sm:px-8">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-[11px] tracking-[0.2em] text-beige">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-stone/75">
            / {String(GALLERY.length).padStart(2, "0")}
          </span>
          <span className="ml-2 hidden text-[10px] uppercase tracking-[0.2em] text-stone/75 sm:inline">
            {item.tag}
          </span>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Закрыть просмотр"
          className="grid h-10 w-10 place-items-center border border-cream/15 text-cream transition-colors hover:border-beige hover:text-beige"
        >
          <X size={18} strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center p-4 sm:p-8 lg:p-12">
        <button
          type="button"
          onClick={() => onNavigate((index - 1 + GALLERY.length) % GALLERY.length)}
          aria-label="Предыдущее фото"
          className="absolute left-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-cream/20 bg-ink/60 text-cream backdrop-blur-sm transition-colors hover:border-beige hover:text-beige sm:left-6 lg:left-10"
        >
          <ChevronLeft size={20} strokeWidth={1.4} />
        </button>

        <figure className="flex h-full max-h-full w-full max-w-5xl flex-col items-center justify-center">
          <SafeImage
            key={item.id}
            src={item.src}
            alt={`Демонстрационное изображение: ${item.caption}`}
            className="animate-lightbox-in max-h-[68svh] w-auto max-w-full border border-cream/10 object-contain"
          />
          <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center">
            <span className="font-display text-xl uppercase tracking-wide text-cream">{item.caption}</span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-stone/75">демо-изображение</span>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onNavigate((index + 1) % GALLERY.length)}
          aria-label="Следующее фото"
          className="absolute right-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-cream/20 bg-ink/60 text-cream backdrop-blur-sm transition-colors hover:border-beige hover:text-beige sm:right-6 lg:right-10"
        >
          <ChevronRight size={20} strokeWidth={1.4} />
        </button>
      </div>

      <div className="border-t border-cream/10 px-5 py-3 text-center text-[9px] uppercase tracking-[0.2em] text-stone/40 sm:px-8">
        Используйте стрелки ← → для переключения · Esc — закрыть
      </div>
    </div>
  );
}
