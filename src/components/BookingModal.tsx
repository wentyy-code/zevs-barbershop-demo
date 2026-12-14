import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  Info,
  Phone,
  Scissors,
  UserRound,
  X,
} from "lucide-react";
import { MASTERS, PHONE, PHONE_HREF, SERVICES, TIME_SLOTS } from "../data/site";

type BookingModalProps = {
  open: boolean;
  initialServiceId?: string;
  initialMasterId?: string;
  onClose: () => void;
};

type Errors = {
  date?: string;
  time?: string;
  name?: string;
  phone?: string;
};

function localToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function formatDate(value: string) {
  if (!value) return "";
  return new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${value}T12:00:00`),
  );
}

function formatPhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
  if (!digits.startsWith("7")) digits = `7${digits}`;
  digits = digits.slice(0, 11);

  let result = "+7";
  if (digits.length > 1) result += ` (${digits.slice(1, 4)}`;
  if (digits.length >= 5) result += `) ${digits.slice(4, 7)}`;
  if (digits.length >= 8) result += `-${digits.slice(7, 9)}`;
  if (digits.length >= 10) result += `-${digits.slice(9, 11)}`;
  return result;
}

export function BookingModal({ open, initialServiceId, initialMasterId, onClose }: BookingModalProps) {
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [masterId, setMasterId] = useState("any");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLSelectElement>(null);

  const service = SERVICES.find((item) => item.id === serviceId) ?? SERVICES[0];
  const master = MASTERS.find((item) => item.id === masterId);
  const minDate = localToday();

  useEffect(() => {
    if (!open) return;

    setServiceId(
      initialServiceId && SERVICES.some((item) => item.id === initialServiceId)
        ? initialServiceId
        : SERVICES[0].id,
    );
    setMasterId(
      initialMasterId && MASTERS.some((item) => item.id === initialMasterId)
        ? initialMasterId
        : "any",
    );
    setDate("");
    setTime("");
    setName("");
    setPhone("");
    setErrors({});
    setSubmitted(false);

    const previousOverflow = document.body.style.overflow;
    const previousActive = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => firstFieldRef.current?.focus(), 120);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      previousActive?.focus();
    };
  }, [open, initialServiceId, initialMasterId]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Errors = {};

    if (!date) nextErrors.date = "Выберите дату";
    if (!time) nextErrors.time = "Выберите время";
    if (name.trim().length < 2) nextErrors.name = "Укажите имя";
    if (phone.replace(/\D/g, "").length < 11) nextErrors.phone = "Укажите номер телефона";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/80 p-0 backdrop-blur-sm animate-overlay-in sm:items-center sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="animate-modal-in relative flex max-h-[94svh] w-full max-w-2xl flex-col overflow-y-auto border border-cream/15 bg-night shadow-2xl sm:max-h-[90svh]"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-cream/10 bg-night/95 p-5 backdrop-blur-md sm:p-7">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-1 w-1 rounded-full bg-beige" />
              <span className="text-[9px] uppercase tracking-[0.24em] text-stone/75">
                Онлайн-запись · демо
              </span>
            </div>
            <h2 id="booking-title" className="display mt-3 text-3xl uppercase text-cream sm:text-4xl">
              {submitted ? "Заявка готова" : "Записаться"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть форму записи"
            className="grid h-10 w-10 shrink-0 place-items-center border border-cream/15 text-cream transition-colors hover:border-beige hover:text-beige"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        {submitted ? (
          <div className="p-5 sm:p-7">
            <div className="flex items-start gap-4 border border-beige/25 bg-beige/[0.04] p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-beige/50 text-beige">
                <Check size={18} strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-sm text-cream">Демонстрационная заявка сформирована.</p>
                <p className="mt-2 text-[11px] leading-relaxed text-stone/70">
                  Данные никуда не отправлены и не сохранены. Это макет формы для презентации — для реальной
                  записи позвоните в парикмахерскую.
                </p>
              </div>
            </div>

            <dl className="mt-6 divide-y divide-cream/10 border-y border-cream/10">
              <div className="flex items-start justify-between gap-6 py-4">
                <dt className="text-[9px] uppercase tracking-[0.2em] text-stone/75">Услуга</dt>
                <dd className="text-right text-[13px] text-cream">
                  {service.name}
                  <span className="ml-2 text-stone/75">{service.price} · демо</span>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-6 py-4">
                <dt className="text-[9px] uppercase tracking-[0.2em] text-stone/75">Мастер</dt>
                <dd className="text-right text-[13px] text-cream">{master ? master.name : "Любой мастер"}</dd>
              </div>
              <div className="flex items-start justify-between gap-6 py-4">
                <dt className="text-[9px] uppercase tracking-[0.2em] text-stone/75">Дата и время</dt>
                <dd className="text-right text-[13px] text-cream">
                  {formatDate(date)}
                  <br />
                  {time}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-6 py-4">
                <dt className="text-[9px] uppercase tracking-[0.2em] text-stone/75">Гость</dt>
                <dd className="text-right text-[13px] text-cream">
                  {name.trim()}
                  <br />
                  <span className="text-stone/75">{phone}</span>
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={PHONE_HREF} className="btn-primary group flex-1">
                <Phone size={15} strokeWidth={1.6} />
                Позвонить
              </a>
              <button type="button" onClick={onClose} className="btn-secondary flex-1">
                Закрыть
              </button>
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 w-full text-[9px] uppercase tracking-[0.18em] text-stone/75 transition-colors hover:text-beige"
            >
              Изменить данные
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 sm:p-7" noValidate>
            <div className="mb-6 flex items-start gap-3 border border-cream/10 bg-ink px-4 py-3.5">
              <Info size={14} strokeWidth={1.5} className="mt-0.5 shrink-0 text-beige/80" />
              <p className="text-[10px] leading-relaxed text-stone/75">
                Демонстрационная форма. Данные не отправляются и не сохраняются. Цены и доступные слоты —
                пример.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-service"
                  className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-stone/75"
                >
                  Услуга
                </label>
                <div className="relative">
                  <select
                    ref={firstFieldRef}
                    id="booking-service"
                    value={serviceId}
                    onChange={(event) => setServiceId(event.target.value)}
                    className="field appearance-none pr-10"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} — {item.price}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    strokeWidth={1.5}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-stone"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-master"
                  className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-stone/75"
                >
                  Мастер
                </label>
                <div className="relative">
                  <select
                    id="booking-master"
                    value={masterId}
                    onChange={(event) => setMasterId(event.target.value)}
                    className="field appearance-none pr-10"
                  >
                    <option value="any">Любой мастер</option>
                    {MASTERS.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} — {item.role.toLowerCase()}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    strokeWidth={1.5}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-stone"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="booking-date"
                className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-stone/75"
              >
                Дата
              </label>
              <div className="relative">
                <input
                  id="booking-date"
                  type="date"
                  min={minDate}
                  value={date}
                  onChange={(event) => {
                    setDate(event.target.value);
                    setErrors((prev) => ({ ...prev, date: undefined }));
                  }}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? "booking-date-error" : undefined}
                  className="field [color-scheme:dark]"
                />
                <CalendarDays
                  size={15}
                  strokeWidth={1.5}
                  className="pointer-events-none absolute right-9 top-1/2 -translate-y-1/2 text-stone/75"
                />
              </div>
              {errors.date && (
                <p id="booking-date-error" className="mt-2 text-[10px] text-[#dfa391]">
                  {errors.date}
                </p>
              )}
            </div>

            <fieldset className="mt-5" aria-describedby={errors.time ? "booking-time-error" : undefined}>
              <legend className="mb-2 flex w-full items-center justify-between text-[9px] uppercase tracking-[0.2em] text-stone/75">
                <span>Удобное время</span>
                <span className="inline-flex items-center gap-1.5 text-[8px] normal-case tracking-normal text-stone/75">
                  <Clock size={10} strokeWidth={1.5} />
                  демо-слоты
                </span>
              </legend>
              <div className="grid grid-cols-4 gap-2" role="group" aria-label="Выберите время">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setTime(slot);
                      setErrors((prev) => ({ ...prev, time: undefined }));
                    }}
                    className={`border px-1 py-2.5 text-[11px] tracking-wide transition-all duration-300 ${
                      time === slot
                        ? "border-beige bg-beige text-ink"
                        : "border-cream/15 bg-ink text-stone hover:border-cream/40 hover:text-cream"
                    }`}
                    aria-pressed={time === slot}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              {errors.time && (
                <p id="booking-time-error" className="mt-2 text-[10px] text-[#dfa391]">
                  {errors.time}
                </p>
              )}
            </fieldset>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-stone/75"
                >
                  Имя
                </label>
                <div className="relative">
                  <UserRound
                    size={15}
                    strokeWidth={1.5}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone/75"
                  />
                  <input
                    id="booking-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Как к вам обращаться"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "booking-name-error" : undefined}
                    className="field pl-11"
                  />
                </div>
                {errors.name && (
                  <p id="booking-name-error" className="mt-2 text-[10px] text-[#dfa391]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-stone/75"
                >
                  Телефон
                </label>
                <div className="relative">
                  <Phone
                    size={15}
                    strokeWidth={1.5}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone/75"
                  />
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+7 (___) ___-__-__"
                    value={phone}
                    onChange={(event) => {
                      setPhone(formatPhone(event.target.value));
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "booking-phone-error" : undefined}
                    className="field pl-11"
                  />
                </div>
                {errors.phone && (
                  <p id="booking-phone-error" className="mt-2 text-[10px] text-[#dfa391]">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-cream/10 pt-5">
              <div className="hidden items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-stone/75 sm:flex">
                <Scissors size={13} strokeWidth={1.5} className="text-beige/60" />
                ЗЕВС
              </div>
              <button type="submit" className="btn-primary ml-auto w-full sm:w-auto">
                Отправить заявку
              </button>
            </div>
            <p className="mt-3 text-center text-[9px] leading-relaxed text-stone/75 sm:text-right">
              Нажимая кнопку, вы подтверждаете, что это демонстрационная форма. Реальная запись — по телефону{" "}
              <a href={PHONE_HREF} className="text-stone/75 underline underline-offset-2 hover:text-beige">
                {PHONE}
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
