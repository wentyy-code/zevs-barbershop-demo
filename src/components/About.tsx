import { Check, Quote } from "lucide-react";
import { Reveal } from "./Reveal";
import { SafeImage } from "./SafeImage";

const PRINCIPLES = [
  {
    number: "01",
    title: "Сначала — разговор",
    text: "Обсуждаем форму, длину и укладку до первого движения ножницами.",
  },
  {
    number: "02",
    title: "Точность в деталях",
    text: "Чистые контуры, аккуратные переходы и финальная проверка результата.",
  },
  {
    number: "03",
    title: "Комфорт без спешки",
    text: "Спокойный темп, понятные объяснения и внимание к вашему времени.",
  },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden border-b border-cream/10 bg-night py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[480px] w-[480px] rounded-full bg-beige/[0.045] blur-3xl" />
      <div className="container-site relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:mx-0">
              <div className="absolute -left-3 -top-3 h-full w-full border border-beige/25" aria-hidden="true" />
              <div className="relative overflow-hidden border border-cream/10 bg-graphite">
                <SafeImage
                  src={`${import.meta.env.BASE_URL}images/about-detail.jpg`}
                  alt="Демонстрационное изображение: детали работы в мужской парикмахерской"
                  className="aspect-[4/5] w-full object-cover grayscale-[0.5] transition-all duration-1000 hover:scale-[1.02] hover:grayscale-0"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 border border-cream/20 bg-ink/50 px-2.5 py-1 text-[8px] uppercase tracking-[0.2em] text-cream/60 backdrop-blur-sm">
                  демо-фото
                </span>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <p className="max-w-[180px] text-[10px] uppercase leading-relaxed tracking-[0.18em] text-cream/65">
                    Внимание к деталям — от контура до последнего штриха
                  </p>
                  <Quote size={24} strokeWidth={1} className="shrink-0 text-beige/70" />
                </div>
              </div>

              <div className="absolute -bottom-10 -right-4 hidden w-[52%] overflow-hidden border-[6px] border-night bg-graphite shadow-2xl sm:block lg:-right-10">
                <SafeImage
                  src={`${import.meta.env.BASE_URL}images/detail.jpg`}
                  alt="Демонстрационное изображение: атмосферная деталь барбершопа"
                  className="aspect-[4/3] w-full object-cover grayscale-[0.45]"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:pl-4">
            <Reveal>
              <div className="eyebrow">
                <span className="text-beige">04</span>
                <span className="eyebrow-line" />
                <span>О парикмахерской</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="display mt-6 text-[clamp(2.4rem,4.6vw,4rem)] text-cream">
                Подход,
                <br />
                <span className="text-stone/55">в котором нет случайного.</span>
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <div className="mt-8 max-w-xl space-y-5 text-[14px] leading-[1.85] text-stone">
                <p>
                  «Зевс» — барбершоп, где в центре внимания остаётесь вы. Хорошая стрижка начинается
                  с разговора: мы слушаем, задаём вопросы и учитываем структуру волос, черты лица и то, как
                  вы привыкли укладываться.
                </p>
                <p>
                  В работе мы опираемся на профессиональные инструменты и время для деталей — от чистых
                  контуров до финальной укладки. Атмосфера спокойная и собранная: без спешки, лишнего шума и
                  навязчивых ритуалов.
                </p>
                <p>
                  Качество для нас — это предсказуемый результат, комфорт в кресле и желание вернуться
                  снова.
                </p>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-10 grid gap-px border border-cream/10 bg-cream/10 sm:grid-cols-3">
                {PRINCIPLES.map((principle) => (
                  <div key={principle.number} className="bg-night p-5">
                    <span className="font-display text-[11px] tracking-[0.2em] text-beige">{principle.number}</span>
                    <h3 className="mt-3 flex items-start gap-2 font-display text-base uppercase leading-snug tracking-wide text-cream">
                      <Check size={13} strokeWidth={1.5} className="mt-1 shrink-0 text-beige/80" />
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-[12px] leading-relaxed text-stone/75">{principle.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={280}>
              <p className="mt-6 text-[10px] leading-relaxed text-stone/75">
                Изображения и описания приведены для презентации макета. Исторические сведения о компании
                намеренно не добавлены.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
