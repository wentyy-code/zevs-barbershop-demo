import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  number: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({ number, eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <div className="mb-12 lg:mb-16">
      <Reveal>
        <div className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>
          <span className="text-beige">{number}</span>
          <span className="eyebrow-line" />
          <span>{eyebrow}</span>
        </div>
      </Reveal>
      <div
        className={`mt-6 grid gap-6 lg:grid-cols-12 lg:items-end ${
          align === "center" ? "text-center" : ""
        }`}
      >
        <div className={align === "center" ? "lg:col-span-12" : "lg:col-span-8"}>
          <Reveal delay={80}>
            <h2 className="display text-[clamp(2.5rem,5.2vw,4.5rem)] text-cream">{title}</h2>
          </Reveal>
        </div>
        {description && (
          <div className={align === "center" ? "lg:col-span-12" : "lg:col-span-4 lg:pb-2"}>
            <Reveal delay={160}>
              <p
                className={`max-w-md text-sm leading-relaxed text-stone ${
                  align === "center" ? "mx-auto" : "lg:ml-auto"
                }`}
              >
                {description}
              </p>
            </Reveal>
          </div>
        )}
      </div>
    </div>
  );
}
