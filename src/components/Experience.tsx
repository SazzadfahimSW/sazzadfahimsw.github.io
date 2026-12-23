import { roles } from "@/data/experience";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function Experience() {
  return (
    <Section
      id="experience"
      kicker="Experience"
      title="Where I've worked"
      lead="Product engineering at ImpleVista BD, including client projects I delivered as part of my ImpleVista role for two Australian customers."
    >
      <ol className="relative space-y-8 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-line md:before:left-[calc(11rem+7px)]">
        {roles.map((role, i) => (
          <Reveal as="li" key={`${role.company}-${role.period}`} delay={i * 60} className="relative grid gap-3 pl-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10 md:pl-0">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1.5 size-[15px] rounded-full border-[3px] border-bg md:left-[11rem] ${
                i === 0 ? "bg-accent ring-4 ring-accent-soft" : "bg-line-strong"
              }`}
            />
            <div className="md:pt-0.5 md:text-right md:pr-2">
              <p className="text-[14.5px] font-semibold text-fg">{role.period}</p>
              <p className="mt-0.5 text-[13.5px] text-fg-3">{role.location}</p>
            </div>
            <article className="card p-6 sm:p-7 md:ml-8">
              <h3 className="text-lg font-semibold tracking-tight">{role.title}</h3>
              <p className="mt-1 text-[15px] font-medium text-fg-2">{role.company}</p>
              <p className="mt-0.5 text-[13.5px] text-fg-3">{role.detail}</p>
              <ul className="mt-4 space-y-2.5">
                {role.highlights.map((h) => (
                  <li key={h} className="relative pl-5 text-[15px] leading-relaxed text-fg-2">
                    <span aria-hidden="true" className="absolute left-0 top-[0.62em] size-1.5 rounded-full bg-fg-3/60" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <Tags items={role.tags} label="Technologies" />
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
