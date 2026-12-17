import { certifications, education, publication } from "@/data/credentials";
import { ArrowUpRightIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const label = "text-xs font-semibold uppercase tracking-wider text-fg-3";

export function Credentials() {
  return (
    <Section id="credentials" kicker="Credentials" title="Certifications, education and research">
      <div className="grid gap-5 lg:grid-cols-3">
        <Reveal className="card p-6 sm:p-7">
          <p className={label}>Certifications</p>
          <ul className="mt-4 space-y-4">
            {certifications.map((c) => (
              <li key={c.name}>
                <h3 className="font-semibold tracking-tight">{c.name}</h3>
                <p className="mt-0.5 text-sm text-fg-3">{c.detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={70} className="card p-6 sm:p-7">
          <p className={label}>Education</p>
          <h3 className="mt-4 font-semibold tracking-tight">{education.degree}</h3>
          <p className="mt-0.5 text-sm text-fg-3">
            {education.school} · {education.detail}
          </p>
          <p className="mt-4 text-sm text-fg-2">{education.extra}</p>
        </Reveal>
        <Reveal delay={140} className="card p-6 sm:p-7">
          <p className={label}>Publication</p>
          <h3 className="mt-4 font-semibold leading-snug tracking-tight">{publication.title}</h3>
          <p className="mt-1 text-sm text-fg-3">{publication.venue}</p>
          <a
            href={publication.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-fg hover:text-accent-hover [&_svg]:size-4"
          >
            Read the paper
            <ArrowUpRightIcon />
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
