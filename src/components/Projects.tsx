import { featuredProject, personalProjects, workProjects } from "@/data/projects";
import { ButtonLink } from "./Button";
import { ArrowUpRightIcon, BookIcon, GitHubIcon, GlobeIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { Tags } from "./Tags";

const linkIcons = {
  live: GlobeIcon,
  code: GitHubIcon,
  docs: BookIcon,
};

export function Projects() {
  const p = featuredProject;
  return (
    <Section
      id="projects"
      kicker="Projects"
      title="Selected work"
      lead="Backend projects of my own, live and open source, and products I've shipped at work and for clients."
      alt
    >
      <Reveal className="card overflow-hidden">
        <div className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-fg">
                Featured
              </span>
              <span className="text-[13px] text-fg-3">{p.status}</span>
            </div>
            <h3 className="mt-4 font-mono text-2xl font-semibold tracking-tight">{p.name}</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-fg-2">{p.tagline}</p>
            <ul className="mt-6 space-y-4">
              {p.points.map((point) => (
                <li key={point.title} className="relative pl-5 text-[15px] leading-relaxed text-fg-2">
                  <span aria-hidden="true" className="absolute left-0 top-[0.62em] size-1.5 rounded-full bg-accent" />
                  <strong className="font-semibold text-fg">{point.title}</strong> {point.body}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Tags items={p.tags} label="Technologies" />
            </div>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {p.links.map((link, i) => {
                const Icon = linkIcons[link.icon];
                return (
                  <ButtonLink key={link.href} variant={i === 0 ? "primary" : undefined} href={link.href} external>
                    <Icon />
                    {link.label}
                  </ButtonLink>
                );
              })}
            </div>
          </div>
          <div className="border-t border-line bg-bg-alt/60 p-6 sm:p-8 lg:border-l lg:border-t-0">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-fg-3">Invariants it guarantees</h4>
            <ol className="mt-5 space-y-3.5">
              {p.invariants.map((inv, i) => (
                <li key={inv} className="flex gap-3 text-[15px] leading-relaxed text-fg-2">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-line bg-surface font-mono text-xs text-accent-fg">
                    {i + 1}
                  </span>
                  <span>{inv}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-line pt-4 text-sm text-fg-3">{p.invariantsNote}</p>
          </div>
        </div>
      </Reveal>

      {personalProjects.map((project) => (
        <Reveal key={project.name} className="card mt-6 p-6 sm:p-8">
          <span className="text-[13px] text-fg-3">{project.status}</span>
          <h3 className="mt-3 font-mono text-2xl font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-2">{project.tagline}</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 md:gap-x-8">
            {project.points.map((point) => (
              <li key={point.title} className="relative pl-5 text-[15px] leading-relaxed text-fg-2">
                <span aria-hidden="true" className="absolute left-0 top-[0.62em] size-1.5 rounded-full bg-accent" />
                <strong className="font-semibold text-fg">{point.title}</strong> {point.body}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Tags items={project.tags} label="Technologies" />
          </div>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {project.links.map((link, i) => {
              const Icon = linkIcons[link.icon];
              return (
                <ButtonLink key={link.href} variant={i === 0 ? "primary" : undefined} href={link.href} external>
                  <Icon />
                  {link.label}
                </ButtonLink>
              );
            })}
          </div>
        </Reveal>
      ))}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {workProjects.map((project, i) => (
          <Reveal
            key={project.name}
            delay={(i % 2) * 80}
            className="card group flex flex-col p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong sm:p-7"
          >
            <p className="text-[13px] text-fg-3">{project.context}</p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight">{project.name}</h3>
            <p className="mt-1 text-[14.5px] font-medium text-accent-fg">{project.summary}</p>
            <p className="mt-3 flex-1 text-[15px] leading-relaxed text-fg-2">{project.body}</p>
            <div className="mt-5">
              <Tags items={project.tags} label="Technologies" />
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 text-center">
        <a
          href="https://github.com/SazzadfahimSW"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[15px] font-medium text-accent-fg hover:text-accent-hover [&_svg]:size-4"
        >
          More on GitHub
          <ArrowUpRightIcon />
        </a>
      </Reveal>
    </Section>
  );
}
