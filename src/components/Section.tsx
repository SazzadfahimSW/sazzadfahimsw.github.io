import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  kicker: string;
  title: string;
  lead?: string;
  alt?: boolean;
  children: ReactNode;
};

export function Section({ id, kicker, title, lead, alt = false, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`border-t border-line py-20 sm:py-24 ${alt ? "bg-bg-alt" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mb-10 max-w-2xl sm:mb-12">
          <p className="kicker">{kicker}</p>
          <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold tracking-tight sm:text-[2.1rem]">
            {title}
          </h2>
          {lead ? <p className="mt-4 text-[17px] leading-relaxed text-fg-2">{lead}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
